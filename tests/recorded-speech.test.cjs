const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function harness({ failPack = false, deferred = false } = {}) {
  const sources = [], gains = [], calls = [];
  let release;
  const context = {
    state: 'running', destination: {},
    decodeAudioData: async () => ({ decoded: true }),
    createGain() { const node = { gain: { value: 0 }, connect() {}, disconnect() {} }; gains.push(node); return node; },
    createBufferSource() {
      const node = { playbackRate: {}, connect() {}, disconnect() {}, stop() { this.stopped = true; },
        start(...args) { this.started = args; } };
      sources.push(node); return node;
    }
  };
  const window = { AudioContext: function () {}, EnglishNextLevelEffectsContext: {
    primeFromUserGesture() { calls.push('prime'); }, getContext() { calls.push('context'); return context; }
  } };
  const fetch = async url => {
    if (url.endsWith('manifest.json')) return { ok: true, json: async () => ({ dog: ['0000.mp3', 2, 3] }) };
    if (failPack) throw new Error('network');
    if (deferred) await new Promise(resolve => { release = resolve; });
    return { ok: true, arrayBuffer: async () => new ArrayBuffer(4) };
  };
  const code = fs.readFileSync('js/recorded-speech.js', 'utf8');
  vm.runInNewContext(code, { window, navigator: { userAgent: 'iPhone' }, fetch, console });
  return { window, context, sources, gains, calls, release: () => release() };
}

test('recorded speech uses the effects context, correct segment, volume and speed', async () => {
  const h = harness();
  await h.window.EnglishNextLevelRecordedSpeech.preload('en-US');
  let ended = false;
  assert.equal(h.window.EnglishNextLevelRecordedSpeech.play('dog', { lang: 'en-US', rate: .8, volume: .4, onEnd() { ended = true; } }), true);
  assert.deepEqual(h.calls, ['prime', 'context']);
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(h.sources[0].started, [0, 2, 1]);
  assert.equal(h.sources[0].playbackRate.value, .8);
  assert.equal(h.gains[0].gain.value, .4);
  h.sources[0].onended();
  assert.equal(ended, true);
});

test('stopping a pending fetch prevents a stale word from playing', async () => {
  const h = harness({ deferred: true });
  await h.window.EnglishNextLevelRecordedSpeech.preload('en-US');
  h.window.EnglishNextLevelRecordedSpeech.play('dog');
  await new Promise(resolve => setImmediate(resolve));
  h.window.EnglishNextLevelRecordedSpeech.stop();
  h.release();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(h.sources.length, 0);
});

test('an audio download failure calls onError rather than onEnd', async () => {
  const h = harness({ failPack: true });
  await h.window.EnglishNextLevelRecordedSpeech.preload('en-US');
  let ended = false, failed = false;
  h.window.EnglishNextLevelRecordedSpeech.play('dog', { onEnd() { ended = true; }, onError() { failed = true; } });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(failed, true);
  assert.equal(ended, false);
});
