// Runs before every build (package.json "prebuild"). Each language is loaded on its own
// (src/i18n/index.ts), with no English fallback bundle, so a key that exists in English but is
// missing in Spanish or Chinese would show up on the page as the raw key. Fail the build instead.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = join(dirname(dirname(fileURLToPath(import.meta.url))), 'src');
const OTHER_LANGS = ['es', 'zh'];

function* englishFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* englishFiles(path);
    else if (dir.endsWith('translations') && name.endsWith('.en.json')) yield path;
  }
}

function keys(value, prefix = '') {
  if (value === null || typeof value !== 'object') return [prefix];
  return Object.entries(value).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

const problems = [];
for (const enFile of englishFiles(SRC)) {
  const enKeys = keys(JSON.parse(readFileSync(enFile, 'utf-8')));
  for (const lang of OTHER_LANGS) {
    const file = enFile.replace(/\.en\.json$/, `.${lang}.json`);
    let other;
    try {
      other = new Set(keys(JSON.parse(readFileSync(file, 'utf-8'))));
    } catch (err) {
      problems.push(`${file}: ${err.code === 'ENOENT' ? 'missing file' : err.message}`);
      continue;
    }
    const missing = enKeys.filter((k) => !other.has(k));
    if (missing.length) problems.push(`${file}: missing ${missing.join(', ')}`);
  }
}

if (problems.length) {
  console.error(`Translations incomplete:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('translations: es and zh have every English key');
