import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { readEditions } from './editions.mjs';

test('only indexes editions matching the current source, structure and links', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'indexed-editions-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dir = path.join(root, 'translations/sample');
  const body = '## Heading\n[Example](https://example.org)\n[Section](#heading)';
  const source = '---\ntitle: Test\n---\n' + body;
  const translated = '## Titre\n[Exemple](https://example.org)\n[Section](#titre)';
  const hash = (value) => createHash('sha256').update(value).digest('hex');
  const read = () => readEditions(root, 'sample', source, body, () => {});
  assert.equal(read(), undefined);
  fs.mkdirSync(dir, { recursive: true });
  const editions = {};
  for (const locale of ['de', 'es', 'fr', 'it', 'pt', 'tr', 'zh', 'ko', 'ru', 'hi', 'ja']) {
    editions[locale] = { title: 'Titre', intro: 'Résumé', tags: ['Guide'] };
    const heading = { zh: '开始使用', ko: '시작하기', ru: 'Начало', hi: 'शुरुआत', ja: 'はじめに' }[locale] ?? 'Titre';
    fs.writeFileSync(path.join(dir, locale + '.md'), translated.replace('Titre', heading).replace('#titre', '#' + heading.toLowerCase()));
  }
  const metadata = JSON.stringify({ sourceHash: hash(source), editions });
  fs.writeFileSync(path.join(dir, 'metadata.json'), metadata);
  const indexed = read();
  assert.equal(indexed.fr.bodyHash, hash(translated));
  assert.deepEqual(Object.keys(indexed), Object.keys(editions));
  const legacy = Object.fromEntries(Object.entries(editions).filter(([locale]) => !['zh', 'ko', 'ru', 'hi', 'ja'].includes(locale)));
  const write = (value) => fs.writeFileSync(path.join(dir, 'metadata.json'), JSON.stringify({ sourceHash: hash(source), editions: value }));
  const tenEditions = { ...editions };
  delete tenEditions.ja;
  write(tenEditions);
  assert.deepEqual(Object.keys(read()), Object.keys(tenEditions));
  const nineEditions = { ...tenEditions };
  delete nineEditions.hi;
  write(nineEditions);
  assert.deepEqual(Object.keys(read()), Object.keys(nineEditions));
  write({ ...legacy, hi: editions.hi });
  assert.throws(read, /missing translated title, intro or tags for zh/);
  write({ ...nineEditions, ja: editions.ja });
  assert.throws(read, /missing translated title, intro or tags for hi/);
  write(legacy);
  assert.deepEqual(Object.keys(read()), Object.keys(legacy));
  write({ ...legacy, zh: editions.zh });
  assert.throws(read, /missing translated title, intro or tags for ko/);
  write(editions);
  assert.throws(() => readEditions(root, 'sample', source + '!', body, () => {}), /current English source/);
  fs.writeFileSync(path.join(dir, 'fr.md'), translated.replace('.org', '.com'));
  assert.throws(read, /link destinations/);
  fs.unlinkSync(path.join(dir, 'fr.md'));
  assert.throws(read, /fr\.md/);
});
