const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('iPhone uses the requested recorded word and respects voice controls', async () => {
  const source = fs.readFileSync('js/recorded-speech.js', 'utf8');
  const created = [];
  class Audio {
    constructor() { this.currentTime = 0; created.push(this); }
    play() { this.played = true; return Promise.resolve(); }
    pause() { this.paused = true; }
  }
  const window = { EnglishNextLevelAudioSession: { playback() {} } };
  const ctx = vm.createContext({ window, document: { addEventListener() {} }, navigator: { userAgent: 'iPhone', platform: 'iPhone' }, Audio, console, setTimeout, clearTimeout,
    fetch: async () => ({ ok: true, json: async () => ({ dog: ['0000.mp3', 2, 3] }) }) });
  vm.runInContext(source, ctx);
  await window.EnglishNextLevelRecordedSpeech.preload('en-US');
  let ended = false;
  assert.equal(window.EnglishNextLevelRecordedSpeech.play('dog', { lang: 'en-US', volume: .4, rate: .8, onEnd() { ended = true; } }), true);
  assert.match(created[0].src, /0000\.mp3$/);
  assert.equal(created[0].muted, true);
  created[0].onloadedmetadata();
  assert.equal(created[0].currentTime, 2);
  created[0].onseeked();
  assert.equal(created[0].muted, false);
  assert.equal(created[0].volume, .4);
  assert.equal(created[0].playbackRate, .8);
  created[0].currentTime = 3;
  created[0].ontimeupdate();
  assert.equal(ended, true);
  assert.equal(created[0].paused, true);
});

test('iPhone uses a gain node when HTML media volume is not adjustable', async () => {
  const source = fs.readFileSync('js/recorded-speech.js', 'utf8');
  const node = { gain: { value: 1 }, connect() {} };
  class AudioContext {
    createGain() { return node; }
    createMediaElementSource() { return { connect() {} }; }
    resume() { return Promise.resolve(); }
  }
  class Audio { play() { return Promise.resolve(); } pause() {} }
  const window = { AudioContext };
  const ctx = vm.createContext({ window, document: { addEventListener() {} }, navigator: { userAgent: 'iPhone' }, Audio, console, setTimeout, clearTimeout,
    fetch: async () => ({ ok: true, json: async () => ({ cat: ['0000.mp3', 0, 1] }) }) });
  vm.runInContext(source, ctx);
  await window.EnglishNextLevelRecordedSpeech.preload('en-US');
  assert.equal(window.EnglishNextLevelRecordedSpeech.play('cat', { volume: .25 }), true);
  assert.equal(node.gain.value, .25);
  window.EnglishNextLevelRecordedSpeech.stop();
});

test('a playback error is reported instead of being mistaken for completion', async () => {
  const source = fs.readFileSync('js/recorded-speech.js', 'utf8');
  let player;
  class Audio { constructor() { player = this; } play() { return Promise.resolve(); } pause() {} }
  const window = {};
  const ctx = vm.createContext({ window, document: { addEventListener() {} }, navigator: { userAgent: 'iPhone' }, Audio, console, setTimeout, clearTimeout,
    fetch: async () => ({ ok: true, json: async () => ({ cat: ['0000.mp3', 0, 1] }) }) });
  vm.runInContext(source, ctx);
  await window.EnglishNextLevelRecordedSpeech.preload('en-US');
  let ended = false, failed = false;
  window.EnglishNextLevelRecordedSpeech.play('cat', { onEnd() { ended = true; }, onError() { failed = true; } });
  player.onerror();
  assert.equal(failed, true);
  assert.equal(ended, false);
});
