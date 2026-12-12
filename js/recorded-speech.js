// Play recorded speech through the same iPhone audio output as game effects.
(function (root) {
  const locales = ['en-US', 'es-ES', 'it-IT', 'fr-FR'];
  const manifests = new Map();
  const pendingManifests = new Map();
  const buffers = new Map();
  let active = null;
  let activeGain = null;
  let generation = 0;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function preload(locale) {
    if (!locales.includes(locale)) return Promise.resolve(null);
    if (!pendingManifests.has(locale)) {
      pendingManifests.set(locale, fetch(`audio/voice/${locale}/manifest.json`).then(response => {
        if (!response.ok) throw new Error(`Voice manifest unavailable: ${locale}`);
        return response.json();
      }).then(data => { manifests.set(locale, data); return data; }).catch(error => {
        pendingManifests.delete(locale);
        console.warn(error);
        return null;
      }));
    }
    return pendingManifests.get(locale);
  }

  function stop() {
    generation++;
    if (active) {
      const old = active;
      active = null;
      old.onended = null;
      try { old.stop(); } catch (_) { /* already stopped */ }
      old.disconnect();
      activeGain?.disconnect();
      activeGain = null;
    }
  }

  async function loadBuffer(context, locale, file) {
    const key = `${locale}/${file}`;
    if (buffers.has(key)) {
      const cached = buffers.get(key);
      buffers.delete(key);
      buffers.set(key, cached);
      return cached;
    }
    const promise = fetch(`audio/voice/${key}`).then(response => {
      if (!response.ok) throw new Error(`Voice pack unavailable: ${key}`);
      return response.arrayBuffer();
    }).then(bytes => context.decodeAudioData(bytes));
    buffers.set(key, promise);
    while (buffers.size > 3) buffers.delete(buffers.keys().next().value);
    try { return await promise; }
    catch (error) { buffers.delete(key); throw error; }
  }

  function play(text, opts = {}) {
    if (!isIOS || !(root.AudioContext || root.webkitAudioContext)) return false;
    const phrase = String(text || '').trim();
    const locale = opts.lang || 'en-US';
    if (!phrase || !locales.includes(locale)) return false;
    const engine = root.EnglishNextLevelEffectsContext;
    if (!engine) return false;
    stop();
    const token = generation;
    let context;
    try {
      // Runs synchronously inside the player's tap when one is available.
      engine.primeFromUserGesture();
      context = engine.getContext();
      if (!context) return false;
    } catch (error) {
      console.warn('Recorded voice output could not be prepared:', error);
      return false;
    }

    (async () => {
      const manifest = manifests.get(locale) || await preload(locale);
      if (token !== generation) return;
      const entry = manifest?.[phrase];
      if (!entry) throw new Error(`Recorded voice missing for ${locale}: ${phrase}`);
      const [file, begin, end] = entry;
      const buffer = await loadBuffer(context, locale, file);
      if (token !== generation) return;
      if (context.state !== 'running') await context.resume();
      if (token !== generation) return;
      const source = context.createBufferSource();
      const gain = context.createGain();
      source.buffer = buffer;
      source.playbackRate.value = Math.max(.5, Math.min(1.5, opts.rate ?? 1));
      gain.gain.value = Math.max(0, Math.min(1, opts.volume ?? 1));
      source.connect(gain);
      gain.connect(context.destination);
      active = source;
      activeGain = gain;
      source.onended = () => {
        if (active !== source) return;
        active = null;
        activeGain = null;
        source.disconnect();
        gain.disconnect();
        opts.onEnd?.();
      };
      source.start(0, begin, end - begin);
    })().catch(error => {
      if (token !== generation) return;
      console.warn('Recorded pronunciation failed:', error);
      opts.onError?.(error);
    });
    return true;
  }

  if (isIOS) locales.forEach(preload);
  root.EnglishNextLevelRecordedSpeech = { play, stop, preload };
})(window);
