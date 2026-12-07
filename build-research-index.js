const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const OUTPUT = path.join(ROOT, 'assets', 'research-index.json');
const SUPPORT_INDEX = path.join(ROOT, 'commentary-support-index.json');
const EXCLUDED_PAGES = new Set([
  'ask-ai.html',
  'encyclopedia-audit.html',
  'encyclopedia-validator.html',
  'study-input-template.html',
  'research-workspace.html'
]);

function decodeHtml(value) {
  return value
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(x[0-9a-f]+|\d+);/gi, (_, code) => {
      const point = code[0].toLowerCase() === 'x'
        ? Number.parseInt(code.slice(1), 16)
        : Number.parseInt(code, 10);
      return Number.isFinite(point) && point >= 0 && point <= 0x10ffff
        ? String.fromCodePoint(point)
        : '';
    });
}

function readTranslationMap(pageName, language) {
  if (language === 'ar') return {};
  const directory = language === 'en'
    ? 'project-translations-pages'
    : `project-translations-pages-${language}`;
  const file = path.join(ROOT, 'assets', directory, pageName.replace(/\.html$/i, '.json'));
  if (!fs.existsSync(file)) return {};
  const translations = JSON.parse(fs.readFileSync(file, 'utf8'));
  return translations && typeof translations === 'object' && !Array.isArray(translations)
    ? translations
    : {};
}

function textFromHtml(html, translationMap) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let visibleMarkup = mainMatch ? mainMatch[1] : html;
  visibleMarkup = visibleMarkup
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');

  const fragments = [];
  for (const match of visibleMarkup.matchAll(/>([^<]+)</g)) {
    const sourceText = decodeHtml(match[1]).replace(/\s+/g, ' ').trim();
    if (!sourceText) continue;
    const translated = translationMap[sourceText];
    fragments.push(typeof translated === 'string' ? translated : sourceText);
  }
  return fragments.join(' ').replace(/\s+/g, ' ').trim();
}

function extractTitle(html, pageName, translationMap) {
  const match = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const sourceTitle = match ? decodeHtml(match[1]).replace(/\s+/g, ' ').trim() : pageName;
  const translated = translationMap[sourceTitle];
  return typeof translated === 'string' && translated.trim() ? translated.trim() : sourceTitle;
}

function buildPages() {
  const files = fs.readdirSync(ROOT)
    .filter((name) => /\.html$/i.test(name) && !EXCLUDED_PAGES.has(name))
    .sort();
  return files.flatMap((name) => {
    const html = fs.readFileSync(path.join(ROOT, name), 'utf8');
    const title = {};
    const text = {};
    for (const language of ['ar', 'en', 'es', 'fr']) {
      const translations = readTranslationMap(name, language);
      title[language] = extractTitle(html, name, translations);
      text[language] = textFromHtml(html, translations);
    }
    if (text.ar.length < 80) return [];
    return [{ path: name, title, text }];
  });
}

function toText(value) {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(toText).filter(Boolean).join(' ');
  if (value && typeof value === 'object') return Object.values(value).map(toText).filter(Boolean).join(' ');
  return '';
}

function buildEvidence() {
  const source = JSON.parse(fs.readFileSync(SUPPORT_INDEX, 'utf8'));
  const records = Object.values(source.records || {}).map((record) => ({
    id: String(record.id || ''),
    type: String(record.type || ''),
    title: String(record.title || ''),
    content: toText(record.content),
    sourceFile: String(record.source_file || ''),
    sourceStatus: String(record.source_status || ''),
    references: Array.isArray(record.references)
      ? record.references.map((reference) => ({
        relation: String(reference.relation || ''),
        text: String(reference.text || '')
      })).filter((reference) => reference.text)
      : []
  })).filter((record) => record.id && record.title);

  const verseGroups = Object.entries(source.verses || {}).flatMap(([reference, links]) => {
    const recordIds = [...new Set((Array.isArray(links) ? links : [])
      .filter((link) => link.scope === 'verse_or_passage' && typeof link.record_id === 'string')
      .map((link) => link.record_id))];
    return recordIds.length > 1 ? [{ reference, recordIds }] : [];
  });

  return { records, verseGroups };
}

function main() {
  const index = {
    schemaVersion: 1,
    pages: buildPages(),
    ...buildEvidence()
  };
  fs.writeFileSync(OUTPUT, `${JSON.stringify(index)}\n`, 'utf8');
  console.log(JSON.stringify({
    pages: index.pages.length,
    evidenceRecords: index.records.length,
    sharedVerseGroups: index.verseGroups.length,
    output: path.relative(ROOT, OUTPUT).replace(/\\/g, '/'),
    bytes: fs.statSync(OUTPUT).size
  }));
}

main();
