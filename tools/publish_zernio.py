#!/usr/bin/env python3
"""Publish Blorp Toons Shorts through Zernio (free tier: 2 accounts, no monthly post cap, full REST API).

Zernio's own Google app is verified, so videos go out public. A Google Cloud project of our own would
lock every API upload to private until YouTube's compliance audit passes; that is why we use Zernio.

Auth: the API key is never stored in the repo. Either
  - the run's cloud environment injects it as a network secret for host zernio.com
    (header `Authorization`, value `Bearer <key>`): then this script sends no auth header, or
  - it is in the environment variable ZERNIO_API_KEY.

Usage
  python3 tools/publish_zernio.py check                         # can we reach Zernio, which YouTube account id?
  python3 tools/publish_zernio.py post ep06 --sha <commit> --at 2026-12-20T23:00:00 --media-url <media.zernio.com url> [--thumb thumbs/ep06.png --thumb-url <url>] [--dry-run]
  python3 tools/publish_zernio.py post c01 --sha <commit> --at 2026-12-19T15:00:00 --thumb thumbs/c01.jpg --dry-run   # long-form show
  python3 tools/publish_zernio.py posts                          # recent posts with status and YouTube URL
  python3 tools/publish_zernio.py lint ep07                      # title/description/tags rules (STRATEGY.md section 4)
  python3 tools/publish_zernio.py playlists-todo [--max 8]       # published videos missing from their playlists
  python3 tools/publish_zernio.py meta ep01 [--playlist all] [--refresh] [--title "..."] [--thumb thumbs/ep01.jpg --sha <commit>]
                                                                 # prints call_operation arguments for createYouTubeVideoEdit
  python3 tools/publish_zernio.py record-yt ep06 --video-id lX3XEeYlS_4   # a Zernio post went live
  python3 tools/publish_zernio.py record-meta ep01 [--playlist all] [--refresh] [--title "..."]   # after Zernio accepted it

Through the Zernio connector the run calls create_post / call_operation itself with the printed bodies; this
script builds the bodies and keeps data/log.json in step.
"""
import argparse, datetime, json, os, re, sys, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(ROOT, 'data', 'config.json')))
API = CFG['zernio']['apiBase']
REPO_CDN = 'https://cdn.jsdelivr.net/gh/OriAfiasDev/blorp-toons@{sha}/{path}'


def call(method, path, body=None):
    req = urllib.request.Request(API + path, method=method)
    req.add_header('Content-Type', 'application/json')
    req.add_header('User-Agent', 'blorp-toons-publisher')
    key = os.environ.get('ZERNIO_API_KEY')
    if key:
        req.add_header('Authorization', f'Bearer {key}')
    data = json.dumps(body).encode() if body is not None else None
    try:
        with urllib.request.urlopen(req, data=data, timeout=120) as r:
            return r.status, json.loads(r.read() or b'{}')
    except urllib.error.HTTPError as e:
        txt = e.read().decode(errors='replace')[:2000]
        try:
            return e.code, json.loads(txt)
        except ValueError:
            return e.code, {'error': txt}
    except urllib.error.URLError as e:
        return 0, {'error': f'network: {e.reason} (is zernio.com allowed in this environment?)'}


def log_entries():
    p = os.path.join(ROOT, 'data', 'log.json')
    return p, json.load(open(p))


META = CFG.get('metadata', {})
PLAYLISTS = CFG['zernio'].get('playlists', {})


def is_long(e):
    return e.get('kind') == 'long' or e['id'].startswith('c') or e['id'].startswith('lf')


def series_key(e):
    """The one series playlist a video belongs to (besides 'all'). Explicit e['playlist'] wins."""
    if e.get('playlist'):
        return e['playlist']
    if e['id'].startswith('lf'):
        return 'episodes'   # original 16:9 episodes
    if is_long(e):
        return 'shows'      # weekly compilation
    sub, focus, topic = (e.get('subNiche') or ''), (e.get('focus') or ''), (e.get('topic') or '')
    if sub.startswith('seasonal') or 'holiday' in sub or 'winter' in sub or 'snow' in sub:
        return 'holidays'
    if sub.startswith('sibling') or focus in ('bo', 'pip+bo', 'bo+pip'):
        return 'siblings'
    if sub.startswith('school') or topic == 'school' or 'homework' in sub:
        return 'school'
    if focus.startswith('mochi') or sub.startswith('cat'):
        return 'mochi'
    return 'pip'


def wanted_playlists(e):
    return [series_key(e), 'all']


def playlist_url(key):
    pid = (PLAYLISTS.get(key) or {}).get('id')
    return f'https://www.youtube.com/playlist?list={pid}' if pid else None


def full_title(e, title=None):
    t = (title or e['title']).replace('#shorts', '').strip()
    if is_long(e):
        return t[:100]
    if e.get('titleSuffix') and META.get('titleSuffix') and META['titleSuffix'].strip(' |') not in t:
        t = t + META['titleSuffix']
    return f'{t} #shorts'[:100]


def full_description(e):
    """Story overview first (search reads the start), chapters for long-form, the series, then the channel line."""
    parts = [e.get('description', '').strip()]
    if is_long(e) and e.get('chapters'):
        parts.append('\n'.join(e['chapters']))
    key = series_key(e)
    pl = PLAYLISTS.get(key) or {}
    if pl.get('title'):
        url = playlist_url(key)
        parts.append(f"More like this: {pl['title']}" + (f"\n{url}" if url else ''))
    if META.get('descriptionFooter'):
        parts.append(META['descriptionFooter'])
    return '\n\n'.join(p for p in parts if p)[:4900]


def fit_tags(tags):
    """YouTube allows 500 characters of tags in all (a tag with a space counts 2 more for its quotes)."""
    out, n = [], 0
    for t in tags:
        t = t.strip()
        cost = len(t) + (2 if ' ' in t else 0) + (1 if out else 0)
        if t and t.lower() not in (x.lower() for x in out) and n + cost <= 480:
            out.append(t); n += cost
    return out


def lint(e, title=None):
    """Words that read as unsafe to kids-content filters, and basic length rules. Returns a list of problems."""
    probs = []
    text = ' '.join([full_title(e, title), e.get('description', ''), ' '.join(e.get('tags', []))]).lower()
    for w in META.get('riskyWords', []):
        if re.search(r'(?<![a-z])' + re.escape(w.lower()) + r'(?![a-z])', text):
            probs.append(f'risky word "{w}"')
    if len(full_title(e, title)) > 100:
        probs.append('title over 100 characters')
    if len((e.get('description') or '').split()) < 12:
        probs.append('description under 12 words: write a 2-3 sentence story overview (STRATEGY.md section 4)')
    if sum(len(t) for t in fit_tags(e.get('tags', []))) < 250:
        probs.append('tags under 250 characters: mix broad, series and story tags (STRATEGY.md section 4)')
    if is_long(e) and not e.get('chapters'):
        probs.append('long-form without chapters (copy them from qa/<id>.txt)')
    return probs


def payload(e, sha, at, thumb, account, media_url=None, thumb_url=None):
    # Since 2026-12-22 media must be uploaded into Zernio (media.zernio.com): jsDelivr started answering Zernio
    # with HTTP 429 and two posts failed. --media-url/--thumb-url carry those URLs; jsDelivr stays only as a fallback.
    media = {'type': 'video', 'url': media_url or REPO_CDN.format(sha=sha, path=f"videos/{e['id']}.mp4")}
    if thumb_url or thumb:
        media['thumbnail'] = thumb_url or REPO_CDN.format(sha=sha, path=thumb)
    title = full_title(e)
    opts = {'title': title, 'visibility': 'public', 'madeForKids': True, 'containsSyntheticMedia': False,
            'categoryId': META.get('categoryLong', '1') if is_long(e) else META.get('categoryShort', '23')}
    pid = (PLAYLISTS.get(series_key(e)) or {}).get('id')
    if pid:
        opts['playlistId'] = pid      # series playlist at upload; 'all' follows through playlists-todo
    return {
        'content': full_description(e),
        'tags': fit_tags(e.get('tags', [])),
        'mediaItems': [media],
        # The Zernio MCP create_post takes platform fields as platformOptions (REST docs call them
        # platformSpecificData) and refuses profileId on a post with platforms (2026-12-13).
        'platforms': [{'platform': 'youtube', 'accountId': account, 'platformOptions': opts}],
        'externalId': e['id'],
        'scheduledFor': at,
        'timezone': CFG['timezone'],
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('cmd', choices=['check', 'post', 'posts', 'record', 'lint', 'playlists-todo', 'meta', 'record-meta', 'record-yt'])
    ap.add_argument('ep', nargs='?')
    ap.add_argument('--sha'); ap.add_argument('--at'); ap.add_argument('--thumb'); ap.add_argument('--dry-run', action='store_true'); ap.add_argument('--post-id')
    ap.add_argument('--media-url'); ap.add_argument('--thumb-url')
    ap.add_argument('--playlist'); ap.add_argument('--refresh', action='store_true'); ap.add_argument('--title'); ap.add_argument('--max', type=int, default=8); ap.add_argument('--video-id')
    a = ap.parse_args()

    if a.cmd == 'lint':
        p, log = log_entries()
        e = next((x for x in log if x['id'] == a.ep), None) or sys.exit(f'{a.ep} is not in data/log.json')
        probs = lint(e, a.title)
        print(json.dumps({'title': full_title(e, a.title), 'problems': probs}, indent=1, ensure_ascii=False))
        sys.exit(1 if probs else 0)

    if a.cmd == 'record-yt':
        # a Zernio post went live: store YouTube's video id (get_post -> platforms[0].platformPostId)
        p, log = log_entries()
        e = next((x for x in log if x['id'] == a.ep), None) or sys.exit(f'{a.ep} is not in data/log.json')
        if not a.video_id:
            sys.exit('record-yt needs --video-id')
        e.update({'youtubeId': a.video_id, 'youtubeUrl': f'https://www.youtube.com/watch?v={a.video_id}', 'status': 'published'})
        json.dump(log, open(p, 'w'), indent=1, ensure_ascii=False)
        open(p, 'a').write('\n')
        print(f'recorded {a.ep} -> {a.video_id}')
        return

    if a.cmd == 'playlists-todo':
        p, log = log_entries()
        todo = []
        for e in log:
            if not e.get('youtubeId'):
                continue
            for k in wanted_playlists(e):
                if k not in e.get('inPlaylists', []) and (PLAYLISTS.get(k) or {}).get('id'):
                    todo.append({'id': e['id'], 'playlist': k})
        missing = sorted({k for e in log if e.get('youtubeId') for k in wanted_playlists(e) if not (PLAYLISTS.get(k) or {}).get('id')})
        print(json.dumps({'todo': todo[:a.max], 'more': max(0, len(todo) - a.max), 'playlistsWithoutId': missing}, indent=1))
        return

    if a.cmd in ('meta', 'record-meta'):
        p, log = log_entries()
        e = next((x for x in log if x['id'] == a.ep), None) or sys.exit(f'{a.ep} is not in data/log.json')
        if not e.get('youtubeId'):
            sys.exit(f'{a.ep} has no youtubeId yet (not published, or analytics.py ingest has not filled it)')
        # Zernio v2 createYouTubeVideoEdit (checked live 2026-12-14): path accountId + videoId, body
        # {content: <description>, platformOptions: {tags, categoryId, madeForKids, title, playlistId, ...}}.
        # Works for videos uploaded outside Zernio too (ep01-ep05 came from Metricool). Answers a job: get_job.
        opts = {'madeForKids': True}
        body = {}
        if a.playlist:
            pid = (PLAYLISTS.get(a.playlist) or {}).get('id') or sys.exit(f'playlist {a.playlist} has no id in data/config.json')
            opts['playlistId'] = pid
        if a.title:
            opts['title'] = full_title(e, a.title)
        if a.refresh:
            if lint(e, a.title):
                sys.exit('fix these first: ' + '; '.join(lint(e, a.title)))
            body['content'] = full_description(e)
            opts.update({'tags': fit_tags(e.get('tags', [])),
                         'categoryId': META.get('categoryLong', '1') if is_long(e) else META.get('categoryShort', '23')})
        if a.thumb or a.thumb_url:
            # createYouTubeVideoEdit takes thumbnailUrl (not thumbnail). Pass a Zernio-hosted URL (RUNBOOK 7.3a) with --thumb-url;
            # jsDelivr (--sha) is only a fallback. YouTube answers 403 until the channel may set custom thumbnails.
            opts['thumbnailUrl'] = a.thumb_url or REPO_CDN.format(sha=a.sha or sys.exit('--thumb needs --thumb-url or --sha'), path=a.thumb)
        if not (a.playlist or a.title or a.refresh or a.thumb or a.thumb_url):
            sys.exit('nothing to change: pass --playlist, --title, --refresh or --thumb')
        body['platformOptions'] = opts
        if a.cmd == 'meta':
            day = datetime.date.today().strftime('%Y%m%d')
            key = f"blorp-meta-{e['id']}-{a.playlist or ''}{'-t' if a.title else ''}{'-r' if a.refresh else ''}{'-th' if (a.thumb or a.thumb_url) else ''}-{day}"
            print(json.dumps({'operation_id': 'createYouTubeVideoEdit', 'arguments': {
                'accountId': CFG['zernio']['youtubeAccountId'], 'videoId': e['youtubeId'], 'idempotencyKey': key, 'body': body}},
                             indent=1, ensure_ascii=False))
            return
        now = datetime.datetime.now().isoformat(timespec='minutes')
        if a.playlist:
            e.setdefault('inPlaylists', [])
            if a.playlist not in e['inPlaylists']:
                e['inPlaylists'].append(a.playlist)
        if a.title:
            e.setdefault('titleHistory', []).append({'at': now, 'from': e.get('liveTitle') or e['title'], 'to': body['title']})
            e['liveTitle'] = body['title']
        if a.refresh:
            e['metaRefreshedAt'] = now
        if a.thumb:
            e['thumbnail'] = a.thumb
            e['customThumbAt'] = now
        json.dump(log, open(p, 'w'), indent=1, ensure_ascii=False)
        open(p, 'a').write('\n')
        print(f'recorded {a.ep}')
        return

    if a.cmd == 'check':
        code, body = call('GET', '/accounts')
        accts = body.get('accounts', body.get('data', body)) if isinstance(body, dict) else body
        yt = [x for x in (accts if isinstance(accts, list) else []) if str(x.get('platform', '')).lower() == 'youtube']
        print(json.dumps({'http': code, 'youtubeAccounts': [{'id': x.get('_id') or x.get('id'),
                          'name': x.get('displayName') or x.get('username') or x.get('name')} for x in yt],
                          'raw': body if code != 200 else None}, indent=1, ensure_ascii=False))
        sys.exit(0 if code == 200 and yt else 1)

    if a.cmd == 'posts':
        code, body = call('GET', '/posts?limit=50')
        print(json.dumps(body, indent=1, ensure_ascii=False)[:20000])
        sys.exit(0 if code == 200 else 1)

    # post / record
    if not (a.ep and a.sha and a.at):
        sys.exit('post and record need: epNN --sha <commit> --at YYYY-MM-DDTHH:MM:SS')
    account = CFG['zernio'].get('youtubeAccountId')
    if not account and not a.dry_run and a.cmd == 'post':
        sys.exit('data/config.json zernio.youtubeAccountId is empty: run `check` first and store the id')
    p, log = log_entries()
    e = next((x for x in log if x['id'] == a.ep), None)
    if not e:
        sys.exit(f'{a.ep} is not in data/log.json')
    if e.get('status') in ('scheduled', 'published'):
        sys.exit(f'{a.ep} is already {e["status"]}; refusing to post twice')
    m = re.fullmatch(r'ep(\d+)', e['id'])
    if m and int(m.group(1)) >= 7 and 'titleSuffix' not in e:
        e['titleSuffix'] = int(m.group(1)) % 2 == 0      # H10: even episodes carry the search suffix
    if a.cmd == 'post' and not a.media_url:
        print('warning: no --media-url; jsDelivr links failed with 429 on Dec 21 (upload into Zernio first, RUNBOOK 7)', file=sys.stderr)
    body = payload(e, a.sha, a.at, a.thumb, account or '<accountId>', a.media_url, a.thumb_url)
    probs = lint(e)
    if probs and a.cmd == 'post':
        print('lint: ' + '; '.join(probs), file=sys.stderr)
        if any(x.startswith('risky word') for x in probs) and not a.dry_run:
            sys.exit('refusing to post with a risky word; reword the title, description or tags')
    if a.cmd == 'record':
        # The post was created through the Zernio connector (MCP); store it in the log.
        if not a.post_id:
            sys.exit('record needs --post-id <Zernio post id>')
        resp = {'post': {'_id': a.post_id}}
        code = 201
    elif a.dry_run:
        print(json.dumps(body, indent=1, ensure_ascii=False))
        return
    else:
        code, resp = call('POST', '/posts', body)
    print(json.dumps({'http': code, 'response': resp}, indent=1, ensure_ascii=False)[:5000])
    if code not in (200, 201):
        sys.exit(1)
    post = resp.get('post', resp)
    e.update({'status': 'scheduled', 'publisher': 'zernio', 'scheduledFor': a.at, 'zernioPostId': post.get('_id') or post.get('id'),
              'mediaUrl': body['mediaItems'][0]['url'], 'playlist': series_key(e)})
    if body['platforms'][0]['platformOptions'].get('playlistId'):
        e.setdefault('inPlaylists', [])
        if series_key(e) not in e['inPlaylists']:
            e['inPlaylists'].append(series_key(e))
    if a.thumb:
        e['thumbnail'] = a.thumb
    json.dump(log, open(p, 'w'), indent=1, ensure_ascii=False)
    open(p, 'a').write('\n')


if __name__ == '__main__':
    main()
