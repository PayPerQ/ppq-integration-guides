import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const originalLocales = ['de', 'es', 'fr', 'it', 'pt', 'tr'];
const expandedLocales = [...originalLocales, 'zh', 'ko', 'ru'];
const hindiLocales = [...expandedLocales, 'hi'];
const currentLocales = [...hindiLocales, 'ja'];

const hash = (text) => createHash('sha256').update(text).digest('hex');
const hasText = (text) => typeof text === 'string' && text.trim().length > 0;

function references(markdown, pattern) {
  return [...markdown.matchAll(pattern)].map((m) => m[1]).sort();
}

export function readEditions(root, slug, source, sourceBody, checkProse) {
  const dir = path.join(root, 'translations', slug);
  if (!fs.existsSync(dir)) return undefined;
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'metadata.json'), 'utf8'));
  if (manifest.sourceHash !== hash(source)) throw new Error('translations do not match the current English source');
  const editions = {};
  const declared = Object.keys(manifest.editions ?? {}).filter((locale) => currentLocales.includes(locale));
  const locales = [originalLocales, expandedLocales, hindiLocales, currentLocales].find((group) =>
    declared.every((locale) => group.includes(locale)));
  for (const locale of locales) {
    const meta = manifest.editions?.[locale];
    if (!hasText(meta?.title) || !hasText(meta.intro) || !Array.isArray(meta.tags) || !meta.tags.length || !meta.tags.every(hasText)) {
      throw new Error(`missing translated title, intro or tags for ${locale}`);
    }
    const body = fs.readFileSync(path.join(dir, locale + '.md'), 'utf8');
    if (!body.trim() || body.trim() === sourceBody.trim()) throw new Error(`missing translated body for ${locale}`);
    checkProse(body, body, (message) => { throw new Error(`${locale}: ${message}`); });
    const requirements = [
      ['code blocks', /^(```[^\n]*\n[\s\S]*?^```[ \t]*$)/gm],
      ['link destinations', /\]\(\s*<?(?!#)([^\s)>]+)/g],
      ['in-page links', /\]\((#)[^)]+\)/g],
      ['heading levels', /^(#{1,6})\s+/gm],
    ];
    for (const [label, pattern] of requirements) {
      if (JSON.stringify(references(sourceBody, pattern)) !== JSON.stringify(references(body, pattern))) {
        throw new Error(`${label} differ from the English source in ${locale}`);
      }
    }
    const headings = new Set([...body.matchAll(/^#{2,3} (.+)$/gm)].map((match) =>
      match[1].toLowerCase().replace(!originalLocales.includes(locale) ? /[^\p{L}\p{M}\p{N}_\s-]/gu : /[^\w\s-]/g, '').trim().replace(/\s+/g, '-')));
    for (const [, target] of body.matchAll(/\]\(#([^)]+)\)/g)) {
      if (!headings.has(target)) throw new Error(`missing section target #${target} in ${locale}`);
    }
    editions[locale] = { title: meta.title, intro: meta.intro, tags: meta.tags, bodyHash: hash(body) };
  }
  return editions;
}
