// Recorded speech lets iOS play pronunciation as media instead of system speech.
(function (root) {
  const locales = ['en-US', 'es-ES', 'it-IT', 'fr-FR'];
  const manifests = new Map();
  const requests = new Map();
  let active = null;
  let player = null;
  let context = null;
  let gain = null;
  let endTimer = null;
  let serial = 0;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function preload(locale) {
    if (!locales.includes(locale)) return Promise.resolve(null);
    if (!requests.has(locale)) requests.set(locale, fetch(`audio/voice/${locale}/manifest.json`).then(r => {
      if (!r.ok) throw new Error(`Voice manifest unavailable: ${locale}`);
      return r.json();
    }).then(data => { manifests.set(locale, data); return data; }).catch(error => {
      requests.delete(locale);
      console.warn(error);
      return null;
    }));
    return requests.get(locale);
  }
  function stop() {
    serial++;
    clearTimeout(endTimer);
    endTimer = null;
    if (active) { active.pause(); active = null; }
  }
  function ensurePlayer() {
    if (player) return player;
    player = new Audio();
    try {
      const AudioContext = root.AudioContext || root.webkitAudioContext;
      if (AudioContext) {
        context = new AudioContext();
        gain = context.createGain();
        context.createMediaElementSource(player).connect(gain);
        gain.connect(context.destination);
      }
    } catch (error) {
      console.warn('Voice volume control unavailable:', error);
      gain = null;
    }
    return player;
  }
  function prime() {
    if (!isIOS || player) return;
    ensurePlayer();
    player.src = 'data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
    root.EnglishNextLevelAudioSession?.playback();
    context?.resume?.().catch(() => {});
    player.play().catch(() => {});
  }
  function play(text, opts = {}) {
    const locale = opts.lang || 'en-US';
    const entry = manifests.get(locale)?.[String(text || '').trim()];
    if (!isIOS) return false;
    if (!entry) { preload(locale); return false; }
    stop();
    const token = serial;
    const [file, begin, end] = entry;
    const audio = ensurePlayer();
    audio.src = `audio/voice/${locale}/${file}`;
    // Avoid relying on media fragments: some WebKit builds URL-encode '#t'.
    // Keep output muted until the requested segment is reached.
    audio.muted = begin > 0;
    active = audio;
    const volume = Math.max(0, Math.min(1, opts.volume ?? 1));
    if (gain) { gain.gain.value = volume; audio.volume = 1; }
    else audio.volume = volume;
    audio.playbackRate = Math.max(.5, Math.min(1.5, opts.rate ?? 1));
    let done = false;
    const finish = (error = null) => {
      if (done) return;
      done = true;
      clearTimeout(endTimer);
      endTimer = null;
      audio.pause();
      if (active === audio) active = null;
      if (error) opts.onError?.(error);
      else opts.onEnd?.();
    };
    const scheduleEnd = () => {
      clearTimeout(endTimer);
      if (audio.paused || audio.readyState < 2) return;
      const remaining = Math.max(0, end - audio.currentTime);
      endTimer = setTimeout(() => finish(), remaining / audio.playbackRate * 1000);
    };
    audio.onloadedmetadata = () => {
      if (begin > 0 && Math.abs(audio.currentTime - begin) > .05) audio.currentTime = begin;
      else audio.muted = false;
    };
    audio.onplaying = () => {
      if (begin > 0 && audio.currentTime < begin - .05) audio.currentTime = begin;
      else { audio.muted = false; scheduleEnd(); }
    };
    audio.onseeked = () => { audio.muted = false; scheduleEnd(); };
    audio.onwaiting = () => clearTimeout(endTimer);
    audio.ontimeupdate = () => { if (audio.currentTime >= end) finish(); };
    audio.onended = () => finish();
    audio.onerror = () => { if (token === serial) finish(new Error(`Recorded voice could not be loaded (media error ${audio.error?.code || 'unknown'})`)); };
    root.EnglishNextLevelAudioSession?.playback();
    context?.resume?.().catch(() => {});
    audio.play().catch(error => { console.warn('Recorded pronunciation failed:', error); if (token === serial) finish(error); });
    return true;
  }
  if (isIOS) {
    locales.forEach(preload);
    ['pointerdown', 'touchend', 'keydown', 'click'].forEach(event =>
      document.addEventListener(event, prime, { once: true, capture: true }));
  }
  root.EnglishNextLevelRecordedSpeech = { play, stop, preload };
})(window);
