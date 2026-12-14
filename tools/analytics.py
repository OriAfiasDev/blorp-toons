#!/usr/bin/env python3
"""Blorp Toons analytics: keeps per-video performance history and turns it into a scoreboard.

Metricool's Free plan only keeps 30 days of data, so this repo is the long-term memory.
Stdlib only.

Usage
  python3 tools/analytics.py ingest data/metrics/YYYY-MM-DD.json   # append snapshots from a raw pull
  python3 tools/analytics.py report                                 # rewrite data/SCOREBOARD.md
  python3 tools/analytics.py selftest                               # run on synthetic data, touch nothing

Raw pull format (what the run saves from the Metricool tools, verbatim responses):
  {
    "pulledAt": "2026-12-12T09:50:00+02:00",
    "videosAll":    {"metrics": [...YTVV ids...], "response": {"rows": [...]}},   # optional
    "videosPublishedInRange": {"metrics": [...YTVP ids...], "response": {"rows": [...]}},
    "evolution":    {"metrics": [...YTEV ids...], "response": {"rows": [...]}},
    "trafficSource":{"metrics": ["YTTS01","YTTS02"], "response": {"rows": [...]}},
    "scheduledPosts": {"response": <getScheduledPosts response>},   # used to map YouTube ids to episodes
    "zernioPosts":  [...]                                            # optional, same purpose
  }
"""
import json, os, re, sys, statistics, datetime as dt

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOG = os.path.join(ROOT, 'data', 'log.json')
HIST = os.path.join(ROOT, 'data', 'history.json')
CHAN = os.path.join(ROOT, 'data', 'channel_history.json')
BOARD = os.path.join(ROOT, 'data', 'SCOREBOARD.md')

# Metricool field ids -> our names. YTVP = videos published in range, YTVV = all videos.
FIELD = {}
for pre in ('YTVP', 'YTVV'):
    FIELD.update({f'{pre}02': 'publishedAt', f'{pre}04': 'videoId', f'{pre}05': 'url', f'{pre}06': 'views',
                  f'{pre}07': 'watchMinutes', f'{pre}08': 'avgViewDuration', f'{pre}09': 'likes',
                  f'{pre}10': 'dislikes', f'{pre}11': 'comments', f'{pre}12': 'shares', f'{pre}17': 'title'})
EVO = {'YTEV01': 'subscribers', 'YTEV02': 'videoViews', 'YTEV04': 'videos', 'YTEV05': 'gained', 'YTEV06': 'lost',
       'YTEV13': 'publishedVideoViews', 'YTEV19': 'publishedVideoShares'}
NUM = {'views', 'watchMinutes', 'avgViewDuration', 'likes', 'dislikes', 'comments', 'shares'}
AGES = (24, 72, 168)  # hours: day 1, day 3, day 7


def load(p, default):
    return json.load(open(p)) if os.path.exists(p) else default


def save(p, obj):
    with open(p, 'w') as f:
        json.dump(obj, f, indent=1, ensure_ascii=False)
        f.write('\n')


def num(v):
    if v in (None, '', 'null'):
        return None
    try:
        return float(v)
    except (TypeError, ValueError):
        return None


def parse_ts(s):
    """Metricool gives 'YYYYMMDDHHMMSS' (UTC) or 'YYYYMMDD'; also accept ISO."""
    if s is None:
        return None
    s = str(s)
    if re.fullmatch(r'\d{14}', s):
        return dt.datetime.strptime(s, '%Y%m%d%H%M%S').replace(tzinfo=dt.timezone.utc)
    if re.fullmatch(r'\d{8}', s):
        return dt.datetime.strptime(s, '%Y%m%d').replace(tzinfo=dt.timezone.utc)
    try:
        d = dt.datetime.fromisoformat(s.replace('Z', '+00:00'))
        return d if d.tzinfo else d.replace(tzinfo=dt.timezone.utc)
    except ValueError:
        return None


def norm_title(t):
    t = re.sub(r'#\w+', '', t or '')
    t = re.sub(r'[^a-z0-9 ]+', ' ', t.lower())
    return ' '.join(t.split())


def rows_to_dicts(block, mapping):
    if not block:
        return []
    metrics = block.get('metrics', [])
    rows = (block.get('response') or {}).get('rows', [])
    out = []
    for r in rows:
        d = {}
        for i, m in enumerate(metrics):
            if i < len(r):
                d[mapping.get(m, m)] = r[i]
        if len(r) > len(metrics):  # evolution rows carry the date as a trailing column
            d['_date'] = r[-1]
        out.append(d)
    return out


def map_ids_from_posts(raw):
    """youtube video id -> {title, publishedAt} from scheduler responses."""
    ids = {}
    sp = (raw.get('scheduledPosts') or {}).get('response') or {}
    for p in sp.get('data', []):
        title = (p.get('youtubeData') or {}).get('title')
        for prov in p.get('providers', []):
            if prov.get('network') == 'youtube' and prov.get('id'):
                pd = p.get('publicationDate') or {}
                ids[prov['id']] = {'title': title, 'metricoolPostId': p.get('id'), 'status': prov.get('status'),
                                   'url': prov.get('publicUrl'), 'local': pd.get('dateTime'), 'tz': pd.get('timezone')}
    for p in raw.get('zernioPosts') or []:
        if p.get('youtubeId'):
            ids[p['youtubeId']] = {'title': p.get('title'), 'zernioPostId': p.get('id'), 'status': p.get('status'),
                                   'url': p.get('url')}
    return ids


def ingest(path):
    raw = json.load(open(path))
    pulled = parse_ts(raw.get('pulledAt')) or dt.datetime.now(dt.timezone.utc)
    log = load(LOG, [])
    hist = load(HIST, {})
    by_id = {e.get('youtubeId'): e for e in log if e.get('youtubeId')}
    by_title = {norm_title(e['title']): e for e in log}
    by_metricool = {e.get('metricoolPostId'): e for e in log if e.get('metricoolPostId')}

    # 1. learn YouTube ids from the scheduler (published posts carry the id)
    for vid, info in map_ids_from_posts(raw).items():
        e = by_metricool.get(info.get('metricoolPostId')) or by_title.get(norm_title(info.get('title')))
        if e and info.get('status') == 'PUBLISHED':
            e['youtubeId'] = vid
            e['youtubeUrl'] = info.get('url') or f'https://www.youtube.com/shorts/{vid}'
            e['status'] = 'published'
            by_id[vid] = e

    # 2. per-video snapshots
    videos = rows_to_dicts(raw.get('videosAll'), FIELD) or rows_to_dicts(raw.get('videosPublishedInRange'), FIELD)
    seen, added, unmatched = set(), 0, []
    for v in videos:
        vid = v.get('videoId')
        if vid in seen:
            continue
        seen.add(vid)
        e = by_id.get(vid) or by_title.get(norm_title(v.get('title')))
        if not e:
            unmatched.append(v.get('title'))
            continue
        if vid and not e.get('youtubeId'):
            e['youtubeId'] = vid
            e['youtubeUrl'] = f'https://www.youtube.com/shorts/{vid}'
        if e.get('status') in ('scheduled', 'rendered'):
            e['status'] = 'published'
        pub = parse_ts(v.get('publishedAt'))
        if pub:
            e['publishedAt'] = pub.isoformat()
        if v.get('title'):
            e['liveTitle'] = v['title']
        vals = {k: num(v.get(k)) for k in NUM}
        if all(x is None for x in vals.values()):
            continue  # YouTube Analytics lags 2-3 days; a row of nulls is "not yet", not zero
        snap = {'at': pulled.isoformat(), **{k: x for k, x in vals.items() if x is not None}}
        if pub:
            snap['ageHours'] = round((pulled - pub).total_seconds() / 3600, 1)
        if vals['avgViewDuration'] is not None and e.get('duration'):
            snap['retention'] = round(vals['avgViewDuration'] / e['duration'], 3)
        lst = hist.setdefault(e['id'], [])
        lst[:] = [s for s in lst if s['at'][:13] != snap['at'][:13]]  # one snapshot per hour max
        lst.append(snap)
        lst.sort(key=lambda s: s['at'])
        added += 1

    # 3. channel evolution, one row per day (later pulls overwrite: data gets filled in late)
    chan = load(CHAN, {})
    for r in rows_to_dicts(raw.get('evolution'), EVO):
        day = str(r.pop('_date', ''))[:8]
        if not day:
            continue
        cur = chan.setdefault(day, {})
        for k, x in r.items():
            if num(x) is not None:
                cur[k] = num(x)
    chan = dict(sorted(chan.items()))

    traffic = rows_to_dicts(raw.get('trafficSource'), {'YTTS01': 'source', 'YTTS02': 'traffic'})
    if traffic:
        chan.setdefault('_traffic', {})[pulled.date().isoformat()] = {t['source']: num(t['traffic']) for t in traffic}

    save(LOG, log)
    save(HIST, hist)
    save(CHAN, chan)
    print(f'ingest: {added} video snapshots, {len(unmatched)} unmatched {unmatched if unmatched else ""}'.rstrip())


# ---------------------------------------------------------------- report

def views_at(snaps, hours):
    """Views at a given age, linear between snapshots, starting from 0 views at publish.
    None if the video is not that old yet."""
    pts = [(0.0, 0.0)] + [(s['ageHours'], s['views']) for s in snaps if 'ageHours' in s and 'views' in s]
    pts.sort()
    if len(pts) < 2 or pts[-1][0] < hours:
        return None
    for (h0, v0), (h1, v1) in zip(pts, pts[1:]):
        if h0 <= hours <= h1:
            return v0 if h1 == h0 else v0 + (v1 - v0) * (hours - h0) / (h1 - h0)
    return None


def bucket_len(d):
    if d is None:
        return '?'
    return '<15s' if d < 15 else ('15-22s' if d <= 22 else '>22s')


def slot_of(e):
    s = e.get('scheduledFor') or e.get('publishedAt')
    d = parse_ts(s)
    if not d:
        return '?'
    local = d.astimezone(dt.timezone(dt.timedelta(hours=2)))
    return ('weekend' if local.weekday() >= 5 else 'weekday') + f'-{local.hour:02d}h'


DIMENSIONS = ('format', 'topic', 'subNiche', 'focus', 'hookType', 'titlePattern', 'titleSuffix', 'kind', 'playlist', 'lengthBucket', 'slot')


def rows_for_report():
    log = load(LOG, [])
    hist = load(HIST, {})
    rows = []
    for e in log:
        snaps = hist.get(e['id'], [])
        last = snaps[-1] if snaps else {}
        r = {'id': e['id'], 'title': e['title'], 'status': e.get('status'), 'duration': e.get('duration'),
             'format': e.get('format'), 'topic': e.get('topic'), 'subNiche': e.get('subNiche'),
             'focus': e.get('focus'), 'hookType': e.get('hookType'), 'titlePattern': e.get('titlePattern'),
             'lengthBucket': bucket_len(e.get('duration')), 'slot': slot_of(e),
             'titleSuffix': 'yes' if e.get('titleSuffix') else 'no', 'kind': e.get('kind', 'short'), 'playlist': e.get('playlist'),
             'age': last.get('ageHours'), 'views': last.get('views'), 'retention': last.get('retention'),
             'likes': last.get('likes'), 'shares': last.get('shares')}
        for h in AGES:
            r[f'v{h}'] = views_at(snaps, h)
        v = r['views'] or 0
        r['likeRate'] = (r['likes'] or 0) / v * 100 if v else None
        r['shareRate'] = (r['shares'] or 0) / v * 100 if v else None
        rows.append(r)
    return rows


def classify(rows):
    """Index = views at 72 h / channel median views at 72 h. Needs at least 3 videos with a 72 h value."""
    base = [r['v72'] for r in rows if r['v72'] is not None]
    med72 = statistics.median(base) if len(base) >= 3 else None
    rets = [r['retention'] for r in rows if r['retention'] is not None]
    medret = statistics.median(rets) if rets else None
    for r in rows:
        r['index'] = (r['v72'] / med72) if (med72 and r['v72'] is not None) else None
        if r['index'] is None:
            r['verdict'] = 'too early' if r['status'] == 'published' else (r['status'] or '')
        elif r['index'] >= 2 and (medret is None or (r['retention'] or 0) >= medret):
            r['verdict'] = 'WINNER'
        elif r['index'] >= 1.3:
            r['verdict'] = 'promising'
        elif r['index'] <= 0.5:
            r['verdict'] = 'flop'
        else:
            r['verdict'] = 'average'
    return med72, medret


def fmt(x, pct=False, d=0):
    if x is None:
        return '·'
    return f'{x * 100:.0f}%' if pct else (f'{x:,.{d}f}')


def report():
    rows = rows_for_report()
    med72, medret = classify(rows)
    chan = load(CHAN, {})
    days = [k for k in chan if not k.startswith('_')]
    subs = next((chan[d]['subscribers'] for d in reversed(days) if 'subscribers' in chan[d]), None)
    last7 = days[-7:]
    v7 = sum(chan[d].get('videoViews', 0) or 0 for d in last7)
    g7 = sum(chan[d].get('gained', 0) or 0 for d in last7)
    out = [f'# Scoreboard (generated {dt.date.today().isoformat()} by `tools/analytics.py report`, do not edit)', '',
           f'**Channel:** {fmt(subs)} subscribers · last 7 days with data: {fmt(v7)} views, +{fmt(g7)} subscribers'
           + (f' ({g7 / v7 * 1000:.1f} subs per 1k views)' if v7 else ''), '',
           f'Median views at 72 h: {fmt(med72)} · median retention: {fmt(medret, pct=True)}. '
           'Index = a video\'s views at 72 h ÷ that median (needs 3+ videos that are 72 h old). '
           'WINNER = index ≥ 2 with retention at or above median; flop = index ≤ 0.5.', '',
           '| id | title | fmt | sub-niche | len | age h | views | @24h | @72h | @7d | retention | likes/100 | shares/100 | index | verdict |',
           '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|']
    for r in rows:
        out.append(f"| {r['id']} | {r['title']} | {r['format']} | {r['subNiche'] or '·'} | {fmt(r['duration'], d=0)}s | "
                   f"{fmt(r['age'])} | {fmt(r['views'])} | {fmt(r['v24'])} | {fmt(r['v72'])} | {fmt(r['v168'])} | "
                   f"{fmt(r['retention'], pct=True)} | {fmt(r['likeRate'], d=1)} | {fmt(r['shareRate'], d=1)} | "
                   f"{fmt(r['index'], d=2)} | {r['verdict']} |")
    out += ['', '## By dimension (mean index, n = videos with an index)', '']
    any_dim = False
    for dim in DIMENSIONS:
        groups = {}
        for r in rows:
            if r['index'] is not None:
                groups.setdefault(r.get(dim) or '?', []).append(r)
        if not groups:
            continue
        any_dim = True
        parts = []
        for k, g in sorted(groups.items(), key=lambda kv: -statistics.mean(x['index'] for x in kv[1])):
            rr = [x['retention'] for x in g if x['retention'] is not None]
            parts.append(f"{k} {statistics.mean(x['index'] for x in g):.2f} (n={len(g)}"
                         + (f", ret {statistics.mean(rr) * 100:.0f}%" if rr else '') + ')')
        out.append(f'- **{dim}:** ' + ' · '.join(parts))
    if not any_dim:
        out.append('- Not enough data yet (needs 3+ videos with 72 h of data).')
    tr = chan.get('_traffic', {})
    if tr:
        # Discovery check (data/STRATEGY.md section 7): is YouTube starting to push us beyond the Shorts feed?
        def shares(d):
            tot = sum(v or 0 for v in d.values())
            return {s: (v or 0) / tot for s, v in d.items()} if tot else {}
        keys = sorted(tr)
        k = keys[-1]
        out += ['', f'## Traffic sources ({k})', '', ', '.join(f'{s}: {fmt(v)}' for s, v in sorted(tr[k].items(), key=lambda x: -(x[1] or 0)))]
        now = shares(tr[k])
        if now:
            ref = next((x for x in keys if x <= (dt.date.fromisoformat(k) - dt.timedelta(days=28)).isoformat()), keys[0])
            old_ = shares(tr[ref])
            out += ['', f'Share of views by source, {k} vs {ref}: ' + ', '.join(
                f"{s} {now[s] * 100:.0f}%" + (f" (was {old_.get(s, 0) * 100:.0f}%)" if ref != k else '')
                for s in sorted(now, key=lambda x: -now[x]))]
            non_feed = sum(v for s, v in now.items() if 'SHORT' not in s.upper())
            out.append(f'Views from outside the Shorts feed: {non_feed * 100:.0f}% (goal: rising month over month).')
    open(BOARD, 'w').write('\n'.join(out) + '\n')
    print(f'report: {BOARD} ({len(rows)} videos)')


def selftest():
    import tempfile, shutil
    global LOG, HIST, CHAN, BOARD
    tmp = tempfile.mkdtemp()
    try:
        LOG, HIST, CHAN, BOARD = (os.path.join(tmp, n) for n in ('log.json', 'history.json', 'channel.json', 'board.md'))
        log = [{'id': f'ep{i:02d}', 'title': t, 'duration': d, 'format': f, 'topic': 'x', 'subNiche': s, 'status': 'scheduled',
                'metricoolPostId': 100 + i, 'scheduledFor': f'2026-12-{8 + i:02d}T23:00:00+02:00'}
               for i, (t, d, f, s) in enumerate([('Alpha 😭', 20, 'F1', 'gaming'), ('Beta 📝', 24, 'F2', 'school'),
                                                ('Gamma 🐱', 12, 'F4', 'cat'), ('Delta', 18, 'F1', 'gaming')], 1)]
        save(LOG, log)
        posts = {'data': [{'id': 100 + i, 'youtubeData': {'title': e['title'] + ' #shorts'},
                           'providers': [{'network': 'youtube', 'id': f'YT{i}', 'status': 'PUBLISHED'}]}
                          for i, e in enumerate(log, 1)]}
        for day, mult in ((12, 1), (15, 3)):
            vids = [[f'202612{8 + i:02d}210000', f'YT{i}', e['title'] + ' #shorts', str(v * mult), '1', str(e['duration'] * r), '3', '1']
                    for i, (e, v, r) in enumerate(zip(log, (50, 20, 400, 10), (0.7, 0.5, 1.2, 0.4)), 1)]
            raw = {'pulledAt': f'2026-12-{day}T12:00:00+02:00', 'scheduledPosts': {'response': posts},
                   'videosPublishedInRange': {'metrics': ['YTVP02', 'YTVP04', 'YTVP17', 'YTVP06', 'YTVP07', 'YTVP08', 'YTVP09', 'YTVP12'],
                                              'response': {'rows': vids}},
                   'evolution': {'metrics': ['YTEV01', 'YTEV02', 'YTEV05'], 'response': {'rows': [['10', '500', '3', f'202612{day}']]}}}
            p = os.path.join(tmp, f'raw{day}.json'); save(p, raw); ingest(p)
        report()
        txt = open(BOARD).read()
        assert 'WINNER' in txt and 'flop' in txt, txt
        print(txt)
        print('selftest ok')
    finally:
        shutil.rmtree(tmp)


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'ingest' and len(sys.argv) > 2:
        ingest(sys.argv[2])
    elif cmd == 'report':
        report()
    elif cmd == 'selftest':
        selftest()
    else:
        print(__doc__)
        sys.exit(1)
