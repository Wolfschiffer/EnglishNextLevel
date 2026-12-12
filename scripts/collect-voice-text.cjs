// Enumerate the words actually used by each course for offline voice generation.
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '..');
const context = vm.createContext({ window: {}, console });
function run(file) { vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file }); }
for (const file of ['js/words-data.js','js/game-content-data.js','js/game-content-localization.js','js/numbers-data.js','js/number-word-localization.js']) run(file);
const scripts = fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/src="(js\/topics\/data\/[^"?]+\.js)/g);
for (const match of scripts) run(match[1]);
run('js/topics/picture-memory-data.js');
run('js/topics/topics-data.js');
const w = context.window;
const locales = ['en-US','es-ES','it-IT','fr-FR'];
const result = {};
for (const locale of locales) {
  const texts = new Set();
  const add = x => { if (typeof x === 'string' && x.trim()) texts.add(x.trim()); };
  for (const topic of Object.values(w.TOPICS_DATA)) {
    const localized = w.EnglishNextLevelGameContent.localizeTopic(topic, locale);
    for (const level of Object.values(localized.levels || {})) for (const vol of level.volumes || []) for (const word of vol.words || []) add(word.english);
  }
  for (const mode of Object.values(w.EnglishNextLevelVocabularyGameModes)) {
    const localized = w.EnglishNextLevelGameContent.localizeVerbSet(mode.data, locale, mode.type);
    for (const word of localized) { add(word.english); if (locale === 'en-US' && mode.type === 'past') add(word.portuguese === 'read' ? 'red' : word.portuguese); }
  }
  const data = w.ENL_GAME_CONTENT_DATA;
  for (const section of ['terms','verbsPresent','verbsPast']) for (const value of Object.values(data[section]?.[locale] || {})) add(value);
  for (const deck of Object.values(w.ENL_PICTURE_MEMORY_DATA.decks)) for (const word of deck) add(locale === 'en-US' ? word.english : word.translations[locale]);
  const pool = Object.values(w.EnglishNextLevelNumbersData.gameData).flat();
  const numbers = new Map(pool.map(item => [item.value, item.word]));
  for (let n = 1; n <= 9999; n++) {
    const english = numbers.get(n);
    if (!english) throw new Error(`Missing English number ${n}`);
    add(w.EnglishNextLevelNumberWords.format(n, locale, english));
  }
  if (locale === 'en-US') add('was, were');
  result[locale] = [...texts];
  console.error(locale, texts.size);
}
fs.writeFileSync(process.argv[2], JSON.stringify(result));
