const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const firebaseStub = fs.readFileSync(path.join(__dirname, 'fixtures/firebase-sdk-stub.js'), 'utf8');

async function enter(page) {
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.hostname === '127.0.0.1') return route.continue();
    if (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/13.0.0/'))
      return route.fulfill({ status: 200, contentType: 'text/javascript', body: firebaseStub });
    return route.abort();
  });
  await page.goto('./');
  await page.getByRole('button', { name: 'Continue as Guest' }).click();
  await page.evaluate(() => {
    window.__voiceCalls = [];
    window.EnglishNextLevelRecordedSpeech.play = (text, opts) => {
      window.__voiceCalls.push({ text, lang: opts.lang });
      if (opts.onEnd) setTimeout(opts.onEnd, 10);
      return true;
    };
  });
}

test('Numbers and Words ask for recorded pronunciation', async ({ page }) => {
  await enter(page);
  await page.getByRole('button', { name: 'Open Words' }).click();
  await page.locator('#simple-verbs-btn').click();
  await page.locator('#simple-verbs-submenu [data-words-mode="verbs1"]').click();
  await page.locator('input[name="vocab-word-order"][value="in-order"]').check();
  await page.locator('#vocab-start-btn').click();
  await page.locator('#english-words-list .english-item').first().click();
  await expect.poll(() => page.evaluate(() => window.__voiceCalls.length)).toBeGreaterThan(0);
  const first = await page.evaluate(() => window.__voiceCalls[0]);
  expect(first.lang).toBe('en-US');
  expect(first.text).toBeTruthy();
  await page.locator('#back-to-category-from-vocab').click();
  await page.locator('#back-to-category-from-words').click();
  await page.locator('#back-to-category-from-words').click();
  await page.getByRole('button', { name: 'Open Numbers' }).click();
  await page.locator('#numbers-menu-container [data-numbers-mode="numbers"]').click();
  await page.evaluate(() => { window.__voiceCalls = []; });
  await page.locator('#start-game-btn').click();
  await expect.poll(() => page.evaluate(() => window.__voiceCalls.length)).toBeGreaterThan(0);
});

test('Kids and Topics Match Pairs ask for recorded pronunciation', async ({ page }) => {
  await enter(page);
  await page.getByRole('button', { name: 'Open Kids' }).click();
  await page.locator('#kids-topics-grid [data-kids-topic="animals"]').click();
  await page.locator('#topic-picture-memory-grid button').first().click();
  await expect.poll(() => page.evaluate(() => window.__voiceCalls.length)).toBeGreaterThan(0);
  await page.locator('#back-from-topic-memory').click();
  await page.locator('#back-to-category-from-kids').click();
  await page.getByRole('button', { name: 'Open Topics' }).click();
  await page.locator('#topics-grid [data-topic-id="kitchen"]').click();
  await page.locator('#topic-level-container [data-topic-level="common"]').click();
  await page.locator('#topic-game-menu-container [data-topic-game="match"]').click();
  await page.locator('#topic-match-start-btn').click();
  await page.evaluate(() => { window.__voiceCalls = []; });
  await page.locator('#topic-match-grid .topic-match-card[data-language="en"]').first().click();
  await expect.poll(() => page.evaluate(() => window.__voiceCalls.length)).toBeGreaterThan(0);
});

test('Topics Speak routes its pronunciation through the recorded player', async ({ page }) => {
  await page.addInitScript(() => {
    window.__recognitionStarts = 0;
    class StubRecognition { start() { window.__recognitionStarts++; } abort() {} stop() {} }
    window.SpeechRecognition = StubRecognition;
    window.webkitSpeechRecognition = StubRecognition;
  });
  await enter(page);
  await page.getByRole('button', { name: 'Open Topics' }).click();
  await page.locator('#topics-grid [data-topic-id="kitchen"]').click();
  await page.locator('#topic-level-container [data-topic-level="common"]').click();
  await page.locator('#topic-game-menu-container [data-topic-game="speak"]').click();
  await page.locator('#topic-speak-start-btn').click();
  await page.locator('#topic-speak-audio').evaluate(button => button.click());
  await expect.poll(() => page.evaluate(() => window.__voiceCalls.length)).toBeGreaterThan(0);
});
