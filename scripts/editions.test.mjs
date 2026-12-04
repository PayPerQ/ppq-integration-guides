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
  const body = '## Heading\n[Example](https://example.org)';
  const source = '---\ntitle: Test\n---\n' + body;
  const translated = '## Titre\n[Exemple](https://example.org)';
  const hash = (value) => createHash('sha256').update(value).digest('hex');
  const read = () => readEditions(root, 'sample', source, body, () => {});
  assert.equal(read(), undefined);
  fs.mkdirSync(dir, { recursive: true });
  const editions = {};
  for (const locale of ['de', 'es', 'fr', 'it', 'pt', 'tr']) {
    editions[locale] = { title: 'Titre', intro: 'Résumé', tags: ['Guide'] };
    fs.writeFileSync(path.join(dir, locale + '.md'), translated);
  }
  const metadata = JSON.stringify({ sourceHash: hash(source), editions });
  fs.writeFileSync(path.join(dir, 'metadata.json'), metadata);
  assert.equal(read().fr.bodyHash, hash(translated));
  assert.throws(() => readEditions(root, 'sample', source + '!', body, () => {}), /current English source/);
  fs.writeFileSync(path.join(dir, 'fr.md'), translated.replace('.org', '.com'));
  assert.throws(read, /link destinations/);
  fs.unlinkSync(path.join(dir, 'fr.md'));
  assert.throws(read, /fr\.md/);
});
