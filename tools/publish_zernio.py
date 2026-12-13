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
  python3 tools/publish_zernio.py post ep06 --sha <commit> --at 2026-12-20T23:00:00 [--thumb thumbs/ep06.png] [--dry-run]
  python3 tools/publish_zernio.py posts                          # recent posts with status and YouTube URL
"""
import argparse, json, os, sys, urllib.request, urllib.error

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


def payload(e, sha, at, thumb, account):
    media = {'type': 'video', 'url': REPO_CDN.format(sha=sha, path=f"videos/{e['id']}.mp4")}
    if thumb:
        media['thumbnail'] = REPO_CDN.format(sha=sha, path=thumb)
    title = e['title'] if e['title'].endswith('#shorts') else f"{e['title']} #shorts"
    return {
        'content': e.get('description', ''),
        'tags': e.get('tags', [])[:15],
        'mediaItems': [media],
        # The Zernio MCP create_post takes platform fields as platformOptions (REST docs call them
        # platformSpecificData) and refuses profileId on a post with platforms (2026-12-13).
        'platforms': [{'platform': 'youtube', 'accountId': account, 'platformOptions': {
            'title': title[:100], 'visibility': 'public', 'madeForKids': True,
            'containsSyntheticMedia': False, 'categoryId': '23'}}],
        'externalId': e['id'],
        'scheduledFor': at,
        'timezone': CFG['timezone'],
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('cmd', choices=['check', 'post', 'posts', 'record'])
    ap.add_argument('ep', nargs='?')
    ap.add_argument('--sha'); ap.add_argument('--at'); ap.add_argument('--thumb'); ap.add_argument('--dry-run', action='store_true'); ap.add_argument('--post-id')
    a = ap.parse_args()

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
    body = payload(e, a.sha, a.at, a.thumb, account or '<accountId>')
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
              'mediaUrl': body['mediaItems'][0]['url']})
    if a.thumb:
        e['thumbnail'] = a.thumb
    json.dump(log, open(p, 'w'), indent=1, ensure_ascii=False)
    open(p, 'a').write('\n')


if __name__ == '__main__':
    main()
