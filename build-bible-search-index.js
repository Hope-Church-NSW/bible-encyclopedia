const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const WORDS_ROOT = path.join(ROOT, 'assets', 'original-language-words');
const STUDY_ROOT = path.join(ROOT, 'assets', 'original-language-study');
const LEXICON_ROOT = path.join(ROOT, 'assets', 'original-language-lexicon');
const OUTPUT = path.join(ROOT, 'assets', 'bible-search-index.json');

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function normalizeStrong(value) {
  const match = String(value || '').match(/^([HG])(\d+)/);
  return match ? `${match[1]}${match[2].padStart(4, '0')}` : '';
}

function appendUnique(map, key, reference) {
  if (!key) return;
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(reference);
}

function main() {
  const wordFiles = fs.readdirSync(WORDS_ROOT)
    .filter((file) => file.endsWith('.json'))
    .sort();
  const studyFiles = new Set(fs.readdirSync(STUDY_ROOT));
  const strongReferences = new Map();
  const morphologyReferences = new Map();

  for (const file of wordFiles) {
    const words = readJson(path.join(WORDS_ROOT, file));
    const study = studyFiles.has(file)
      ? readJson(path.join(STUDY_ROOT, file))
      : { verses: {} };
    for (const [reference, verseWords] of Object.entries(words.verses || {})) {
      if (!Array.isArray(verseWords)) continue;
      const details = Array.isArray(study.verses?.[reference]) ? study.verses[reference] : [];
      verseWords.forEach((word, index) => {
        if (!Array.isArray(word) || word.length < 2) return;
        const detail = details[index];
        const strong = normalizeStrong(Array.isArray(detail) && detail[0] ? detail[0] : word[1]);
        appendUnique(strongReferences, strong, reference);
        const morphology = String(
          Array.isArray(detail) && detail[1] ? detail[1] : word[2] || ''
        ).trim();
        morphology.split('/').filter(Boolean).forEach((code) => {
          appendUnique(morphologyReferences, code, reference);
        });
      });
    }
  }

  const lexiconEntries = new Map();
  for (const file of fs.readdirSync(LEXICON_ROOT).filter((name) => name.endsWith('.json')).sort()) {
    const lexicon = readJson(path.join(LEXICON_ROOT, file));
    for (const entry of Object.values(lexicon.entries || {})) {
      const strong = normalizeStrong(entry.strong);
      if (!strong || lexiconEntries.has(strong)) continue;
      lexiconEntries.set(strong, {
        strong,
        dstrong: String(entry.dstrong || strong),
        language: String(entry.language || ''),
        lemma: String(entry.lemma || ''),
        transliteration: String(entry.transliteration || ''),
        morphology: String(entry.lexical_morphology || ''),
        gloss: String(entry.gloss || '')
      });
    }
  }

  const morphologySource = readJson(path.join(STUDY_ROOT, 'morphology-codes.json'));
  const morphologyDefinitions = { ...morphologySource.hebrew, ...morphologySource.greek };
  const index = {
    schema_version: 1,
    generated_at: new Date().toISOString(),
    source: {
      words: 'Westminster Leningrad Codex / Byzantine Greek New Testament',
      lexicon: 'STEP Bible and Tyndale House Cambridge, CC BY 4.0',
      morphology: 'STEP Bible morphology codes, CC BY 4.0'
    },
    strong: Object.fromEntries([...strongReferences]
      .filter(([strong]) => lexiconEntries.has(strong))
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([strong, references]) => [
        strong,
        {
          ...lexiconEntries.get(strong),
          references: [...references]
        }
      ])),
    morphology: Object.fromEntries([...morphologyReferences]
      .filter(([code]) => Boolean(morphologyDefinitions[code]))
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([code, references]) => [
        code,
        { code, description: morphologyDefinitions[code], references: [...references] }
      ]))
  };

  fs.writeFileSync(OUTPUT, `${JSON.stringify(index)}\n`, 'utf8');
  console.log(JSON.stringify({
    strongEntries: Object.keys(index.strong).length,
    morphologyEntries: Object.keys(index.morphology).length,
    output: path.relative(ROOT, OUTPUT).replace(/\\/g, '/'),
    bytes: fs.statSync(OUTPUT).size
  }));
}

main();
