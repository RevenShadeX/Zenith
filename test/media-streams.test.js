'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { classifyMediaUrl } = require('../media');

test('classifies HLS and DASH stream URLs', () => {
  assert.equal(classifyMediaUrl('https://cdn.example.test/movie/master.m3u8?token=abc').provider, 'hls');
  assert.equal(classifyMediaUrl('https://cdn.example.test/movie/manifest.mpd').provider, 'dash');
});

test('keeps supported direct files and official embeds', () => {
  assert.equal(classifyMediaUrl('https://cdn.example.test/movie.mp4').provider, 'direct_video');
  assert.equal(classifyMediaUrl('https://youtu.be/abcdefghijk').provider, 'youtube');
  assert.equal(classifyMediaUrl('https://vimeo.com/123456789').provider, 'vimeo');
});

test('rejects arbitrary pages and insecure URLs', () => {
  assert.throws(() => classifyMediaUrl('https://example.test/watch/movie'), /cannot play this URL/i);
  assert.throws(() => classifyMediaUrl('http://cdn.example.test/movie.mp4'), /cannot play this URL/i);
});
