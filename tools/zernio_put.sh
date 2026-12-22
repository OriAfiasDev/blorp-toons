#!/bin/bash
# Upload a local file to a Zernio presigned upload URL (from create_media_upload).
# Usage: tools/zernio_put.sh <file> '<uploadUrl>'
# Then call complete_media_upload with the upload id, and use the returned media.zernio.com URL in mediaItems.
# Why: jsDelivr started answering Zernio with HTTP 429 (Dec 21), so posts failed with "Failed to fetch video source".
set -e
f="$1"; url="$2"
case "$f" in *.mp4) ct=video/mp4;; *.jpg|*.jpeg) ct=image/jpeg;; *.png) ct=image/png;; *) ct=application/octet-stream;; esac
code=$(curl -s -o /dev/null -w "%{http_code}" -X PUT -H "Content-Type: $ct" --data-binary @"$f" "$url")
echo "$f -> HTTP $code"; [ "$code" = 200 ]
