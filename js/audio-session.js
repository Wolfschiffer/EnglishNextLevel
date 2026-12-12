// Request media playback on iOS where WebKit exposes the Audio Session API.
// Keep recording-capable audio active while the Speak microphone is in use.
(function (root, factory) {
  const api = factory(root.navigator || {});
  if (typeof module === 'object' && module.exports) module.exports = { create: factory };
  root.EnglishNextLevelAudioSession = api;
})(typeof window !== 'undefined' ? window : globalThis, (navigator) => {
  let capturing = false;
  const ios = /iPad|iPhone|iPod/i.test(navigator.userAgent || '') ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function requestType(type) {
    if (!ios || !navigator.audioSession) return false;
    try {
      navigator.audioSession.type = type;
      return navigator.audioSession.type === type;
    } catch (_) {
      return false;
    }
  }

  return Object.freeze({
    playback: () => requestType(capturing ? 'play-and-record' : 'playback'),
    beginCapture: () => { capturing = true; return requestType('play-and-record'); },
    endCapture: () => { capturing = false; return requestType('playback'); }
  });
});
