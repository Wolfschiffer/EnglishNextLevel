// Verify every enumerated word has a playable pack and valid timestamps.
const fs = require('fs');
const path = require('path');
const texts = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const root = process.argv[3];
let errors = 0;
for (const [locale, words] of Object.entries(texts)) {
  if (process.argv[4] && locale !== process.argv[4]) continue;
  const folder = path.join(root, locale);
  const manifest = JSON.parse(fs.readFileSync(path.join(folder, 'manifest.json'), 'utf8'));
  for (const word of words) {
    const entry = manifest[word];
    if (!entry || !fs.existsSync(path.join(folder, entry[0])) || !(entry[1] >= 0 && entry[2] > entry[1])) {
      console.error('Missing or invalid:', locale, word, entry); errors++;
    }
  }
  console.log(locale, words.length, 'verified');
}
if (errors) process.exitCode = 1;
