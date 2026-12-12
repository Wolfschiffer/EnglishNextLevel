// Smoke-check actual MP3 playback in Chromium with an iPhone user agent.
const { chromium, webkit } = require('@playwright/test');
(async () => {
  const browser = process.argv.includes('--webkit')
    ? await webkit.launch({ headless: true })
    : await chromium.launch({ headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1' });
  await page.goto('http://127.0.0.1:4189/');
  const result = await page.evaluate(async () => {
    const Context = window.AudioContext || window.webkitAudioContext;
    let analyser;
    if (Context) {
      const originalGain = Context.prototype.createGain;
      Context.prototype.createGain = function () {
        const gain = originalGain.call(this);
        analyser = this.createAnalyser();
        gain.connect(analyser);
        return gain;
      };
    }
    const results = {};
    for (const locale of ['en-US', 'es-ES', 'it-IT', 'fr-FR']) {
      const manifest = await window.EnglishNextLevelRecordedSpeech.preload(locale);
      const all = Object.entries(manifest);
      const samples = [all[0], all[all.length - 1]];
      results[locale] = [];
      for (const [text] of samples) results[locale].push(await new Promise(resolve => {
        let peak = 0;
        const probe = setInterval(() => {
          if (!analyser) return;
          const data = new Uint8Array(analyser.frequencyBinCount);
          analyser.getByteTimeDomainData(data);
          for (const value of data) peak = Math.max(peak, Math.abs(value - 128));
        }, 20);
        const done = (value) => { clearTimeout(timer); clearInterval(probe); resolve(value); };
        const timer = setTimeout(() => done('timeout'), 12000);
        const accepted = window.EnglishNextLevelRecordedSpeech.play(text, { lang: locale, onEnd() { done(!Context ? 'ended-unmeasured' : peak > 1 ? 'audible-signal' : 'silent'); }, onError(error) { done(`error: ${error?.name}: ${error?.message}`); } });
        if (!accepted) done('missing');
      }));
    }
    return results;
  });
  console.log(result);
  await browser.close();
  if (Object.values(result).some(items => items.length !== 2 || items.some(x => !['audible-signal', 'ended-unmeasured'].includes(x)))) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
