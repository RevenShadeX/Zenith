'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { classifyMediaUrl, UNSUPPORTED_MEDIA_MESSAGE } = require('../media');
test('classifies direct video links with signed query strings', () => {
  for (const ext of ['mp4','webm','ogv']) assert.equal(classifyMediaUrl(`https://cdn.example/video.${ext}?token=abc`).provider,'direct_video');
});
test('classifies HLS and DASH manifests', () => {
  assert.equal(classifyMediaUrl('https://cdn.example/live/master.m3u8?token=x').provider,'hls');
  assert.equal(classifyMediaUrl('https://cdn.example/movie/manifest.mpd?token=x').provider,'dash');
});
test('classifies supported YouTube and Vimeo URLs', () => {
  assert.equal(classifyMediaUrl('https://youtu.be/abcdefghijk').provider,'youtube');
  assert.equal(classifyMediaUrl('https://www.youtube.com/watch?v=abcdefghijk').provider,'youtube');
  assert.equal(classifyMediaUrl('https://vimeo.com/123456789').provider,'vimeo');
  assert.equal(classifyMediaUrl('https://player.vimeo.com/video/123456789').provider,'vimeo');
});
test('rejects insecure, credentialed, malformed, and unsupported links', () => {
  for (const value of ['http://cdn.example/movie.mp4','javascript:alert(1)','https://user:pass@cdn.example/movie.mp4','https://cdn.example/movie.m4s','https://cdn.example/movie','not a URL']) assert.throws(() => classifyMediaUrl(value), { message: UNSUPPORTED_MEDIA_MESSAGE });
});
test('rejects malformed supported-provider URLs', () => {
  assert.throws(() => classifyMediaUrl('https://youtube.com/watch?v=bad'), { message: UNSUPPORTED_MEDIA_MESSAGE });
  assert.throws(() => classifyMediaUrl('https://vimeo.com/not-a-number'), { message: UNSUPPORTED_MEDIA_MESSAGE });
});
