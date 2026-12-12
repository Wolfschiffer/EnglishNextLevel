const test = require('node:test');
const assert = require('node:assert/strict');
const { create } = require('../js/audio-session.js');

test('iPhone requests playback only on interaction and preserves microphone capture', () => {
  const audioSession = { type: 'auto' };
  const session = create({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)', audioSession });
  assert.equal(audioSession.type, 'auto');
  assert.equal(session.playback(), true);
  assert.equal(audioSession.type, 'playback');
  assert.equal(session.beginCapture(), true);
  assert.equal(audioSession.type, 'play-and-record');
  session.playback();
  assert.equal(audioSession.type, 'play-and-record');
  session.endCapture();
  assert.equal(audioSession.type, 'playback');
});

test('unsupported or non-iOS browsers are left unchanged', () => {
  const audioSession = { type: 'auto' };
  const desktop = create({ userAgent: 'Mozilla/5.0 Chrome', audioSession });
  assert.equal(desktop.playback(), false);
  assert.equal(desktop.beginCapture(), false);
  assert.equal(audioSession.type, 'auto');
  assert.equal(create({ userAgent: 'iPhone' }).playback(), false);
  const unavailable = create({ userAgent: 'iPhone', audioSession: { set type(_) { throw new Error('unsupported'); } } });
  assert.doesNotThrow(() => unavailable.playback());
});
