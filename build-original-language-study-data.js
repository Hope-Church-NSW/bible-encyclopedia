const fs = require('fs');
const path = require('path');
const os = require('os');
const { Readable } = require('stream');
const { pipeline } = require('stream/promises');

const ROOT = __dirname;
const OUTPUT_ROOT = path.join(ROOT, 'assets', 'original-language-study');
const LEXICON_ROOT = path.join(ROOT, 'assets', 'original-language-lexicon');
const CACHE_ROOT = path.join(os.tmpdir(), 'bible-encyclopedia-stepbible-source');
const REPOSITORY_URL = 'https://raw.githubusercontent.com/STEPBible/STEPBible-Data/master/';
const LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/';
const ATTRIBUTION_URL = 'https://github.com/STEPBible/STEPBible-Data';
const bookKeys = [
  '01-gen','02-Exodus','03-Leviticus','04-Numbers','05-Deut','06-Joshua','07-Judges','08-Ruth','09-1-Samuel','10-2-Samuel','11-1-Kings','12-2-Kings','13-1-Chronicles','14-2-Chronicles','15-Ezra','16-Nehmiah','17-Esther','18-Job','19-Psalms','20-Proverbs','21-Ecclesiastes','22-Sos','23-Isiah','24-Jeremiah','25-Lamentations','26-Ezekiel','27-Daniel','28-Hosea','29-Joel','30-Amos','31-Obadiah','32-Jonah','33-Micah','34-Nahum','35-Habakuk','36-Zephaniah','37-Haggai','38-Zechariah','39-Malachi',
  '40-Matthew','41-Mark','42-Luke','43-John','44-Acts','45-Romans','46-1-Corinthians','47-2-Corinthians','48-Galatians','49-Ephesians','50-Philipians','51-Colossians','52-1-thessalonians','53-2-thessalonians','54-1-Timothy','55-2-Timothy','56-Titus','57-Phillemon','58-Hebrews','59-James','60-1-peter','61-2pet','62-1-John','63-2-John','64-3-John','65-Jude','66-Revelation'
];
const referenceBooks = [
  'Gen','Exo','Lev','Num','Deu','Jos','Jdg','Rut','1Sa','2Sa','1Ki','2Ki','1Ch','2Ch','Ezr','Neh','Est','Job','Psa','Pro','Ecc','Sng','Isa','Jer','Lam','Ezk','Dan','Hos','Jol','Amo','Oba','Jon','Mic','Nam','Hab','Zep','Hag','Zec','Mal',
  'Mat','Mrk','Luk','Jhn','Act','Rom','1Co','2Co','Gal','Eph','Php','Col','1Th','2Th','1Ti','2Ti','Tit','Phm','Heb','Jas','1Pe','2Pe','1Jn','2Jn','3Jn','Jud','Rev'
];
const referenceToBook = Object.fromEntries(referenceBooks.map((book, index) => [book, bookKeys[index]]));
const sourceFiles = [
  ['Lexicons/TBESH - Translators Brief lexicon of Extended Strongs for Hebrew - STEPBible.org CC BY.txt', 'TBESH_'],
  ['Lexicons/TBESG - Translators Brief lexicon of Extended Strongs for Greek - STEPBible.org CC BY.txt', 'TBESG_'],
  ['Morphology codes/TEHMC - Translators Expansion of Hebrew Morphology Codes - STEPBible.org CC BY.txt', 'TEHMC_'],
  ['Morphology codes/TEGMC - Translators Expansion of Greek Morphhology Codes - STEPBible.org CC BY.txt', 'TEGMC_'],
  ['Translators Amalgamated OT+NT/TAHOT Gen-Deu - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt', 'TAHOT_Gen-Deu_'],
  ['Translators Amalgamated OT+NT/TAHOT Jos-Est - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt', 'TAHOT_Jos-Est_'],
  ['Translators Amalgamated OT+NT/TAHOT Job-Sng - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt', 'TAHOT_Job-Sng_'],
  ['Translators Amalgamated OT+NT/TAHOT Isa-Mal - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt', 'TAHOT_Isa-Mal_'],
  ['Translators Amalgamated OT+NT/TAGNT Mat-Jhn - Translators Amalgamated Greek NT - STEPBible.org CC-BY.txt', 'TAGNT_Mat-Jhn_'],
  ['Translators Amalgamated OT+NT/TAGNT Act-Rev - Translators Amalgamated Greek NT - STEPBible.org CC-BY.txt', 'TAGNT_Act-Rev_']
];

function safeText(value) {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeStrong(value) {
  const match = String(value || '').match(/^([HG])(\d+)/);
  return match ? `${match[1]}${Number(match[2])}` : '';
}

function normalizeWord(value) {
  return String(value || '')
    .replace(/\([^)]*\)/g, '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');
}

function parseReference(value) {
  const match = value.match(/^([A-Za-z0-9]+)\.(\d+)\.(\d+)#(\d+)=/);
  if (!match || !referenceToBook[match[1]]) return null;
  return {
    book: referenceToBook[match[1]],
    key: `${referenceToBook[match[1]]}:${Number(match[2])}:${Number(match[3])}`,
    wordNumber: Number(match[4])
  };
}

async function downloadFile(url, target) {
  const response = await fetch(url, { headers: { 'User-Agent': 'BibleEncyclopediaStudyDataBuilder' } });
  if (!response.ok || !response.body) {
    throw new Error(`Unable to download licensed source data (${response.status}): ${url}`);
  }
  await pipeline(Readable.fromWeb(response.body), fs.createWriteStream(target));
}

async function resolveSourceFiles(sourceDirectory) {
  const explicitDirectory = sourceDirectory
    ? path.resolve(sourceDirectory)
    : CACHE_ROOT;
  fs.mkdirSync(explicitDirectory, { recursive: true });
  const available = fs.readdirSync(explicitDirectory);
  const resolved = [];
  for (const [relativeUrl, prefix] of sourceFiles) {
    const cached = available.find(file => file.startsWith(prefix));
    if (cached) {
      resolved.push(path.join(explicitDirectory, cached));
      continue;
    }
    if (sourceDirectory) {
      throw new Error(`Missing source file beginning with ${prefix} in ${explicitDirectory}`);
    }
    const filename = relativeUrl.split('/').pop().replace(/[^A-Za-z0-9._-]/g, '_');
    const target = path.join(explicitDirectory, filename);
    const url = `${REPOSITORY_URL}${relativeUrl.split('/').map(encodeURIComponent).join('/')}`;
    await downloadFile(url, target);
    resolved.push(target);
  }
  return resolved;
}

function parseLexicon(file, language) {
  const entries = new Map();
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const fields = line.split('\t');
    if (!/^[HG]\d+$/.test(fields[0] || '')) continue;
    const dStrong = (fields[1] || '').match(/^([HG]\d+[A-Z]?)/)?.[1];
    if (!dStrong) continue;
    const entry = {
      strong: fields[0],
      dstrong: dStrong,
      language,
      lemma: safeText(fields[3] || ''),
      transliteration: safeText(fields[4] || ''),
      lexical_morphology: safeText(fields[5] || ''),
      gloss: safeText(fields[6] || '')
    };
    if (!entry.lemma && !entry.gloss) continue;
    const existing = entries.get(dStrong);
    if (!existing) entries.set(dStrong, entry);
    else {
      if (!existing.gloss && entry.gloss) existing.gloss = entry.gloss;
      if (!existing.lemma && entry.lemma) existing.lemma = entry.lemma;
    }
  }
  return entries;
}

function parseMorphology(file) {
  const result = {};
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const [code, description] = line.split('\t');
    if (!code || !description || !description.includes('Function=')) continue;
    result[code.trim()] = safeText(description);
  }
  return result;
}

function addTaggedRecord(target, reference, record) {
  if (!reference || !record.strong) return;
  const verses = target[reference.book];
  if (!verses[reference.key]) verses[reference.key] = [];
  verses[reference.key].push({ ...record, word_number: reference.wordNumber });
}

function parseHebrewTagged(files) {
  const result = Object.fromEntries(bookKeys.slice(0, 39).map(book => [book, {}]));
  for (const file of files) {
    if (!path.basename(file).startsWith('TAHOT_')) continue;
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const reference = parseReference(line);
      if (!reference) continue;
      const fields = line.split('\t');
      const rootStrong = (fields[4] || '').match(/\{([HG]\d+[A-Z]?)/)?.[1] || fields[8] || '';
      addTaggedRecord(result, reference, {
        strong: rootStrong || fields[8] || '',
        root_strong: rootStrong,
        morphology_code: fields[5] || '',
        source_word: fields[1] || '',
      });
    }
  }
  return result;
}

function parseGreekTagged(files) {
  const result = Object.fromEntries(bookKeys.slice(39).map(book => [book, {}]));
  for (const file of files) {
    if (!path.basename(file).startsWith('TAGNT_')) continue;
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const reference = parseReference(line);
      if (!reference) continue;
      const fields = line.split('\t');
      if (!(fields[5] || '').includes('Byz')) continue;
      const strong = (fields[3] || '').match(/^([HG]\d+[A-Z]?)(?:=|$)/)?.[1];
      const simpleStrong = fields[11] || '';
      const morph = (fields[3] || '').split('=')[1] || '';
      addTaggedRecord(result, reference, {
        strong: strong || simpleStrong,
        root_strong: '',
        morphology_code: morph,
        source_word: (fields[1] || '').replace(/\s*\([^)]*\)/, '')
      });
    }
  }
  return result;
}

function recordWeight(source, tagged) {
  const sameStrong = normalizeStrong(source[1]) &&
    normalizeStrong(source[1]) === normalizeStrong(tagged.strong);
  const sameWord = normalizeWord(source[0]) &&
    normalizeWord(source[0]) === normalizeWord(tagged.source_word);
  if (!sameStrong && !sameWord) return 0;
  return (sameStrong ? 2 : 0) + (sameWord ? 2 : 0);
}

function alignRecords(sourceWords, taggedWords) {
  const sourceCount = sourceWords.length;
  const taggedCount = taggedWords.length;
  const prefix = Array.from({ length: sourceCount + 1 }, () => new Uint16Array(taggedCount + 1));
  for (let i = 0; i < sourceCount; i += 1) {
    for (let j = 0; j < taggedCount; j += 1) {
      const weight = recordWeight(sourceWords[i], taggedWords[j]);
      prefix[i + 1][j + 1] = Math.max(
        prefix[i][j + 1],
        prefix[i + 1][j],
        weight ? prefix[i][j] + weight : 0
      );
    }
  }
  const suffix = Array.from({ length: sourceCount + 1 }, () => new Uint16Array(taggedCount + 1));
  for (let i = sourceCount - 1; i >= 0; i -= 1) {
    for (let j = taggedCount - 1; j >= 0; j -= 1) {
      const weight = recordWeight(sourceWords[i], taggedWords[j]);
      suffix[i][j] = Math.max(
        suffix[i + 1][j],
        suffix[i][j + 1],
        weight ? suffix[i + 1][j + 1] + weight : 0
      );
    }
  }
  const best = suffix[0][0];
  const candidatesBySource = Array.from({ length: sourceCount }, () => []);
  const candidatesByTagged = Array.from({ length: taggedCount }, () => []);
  for (let i = 0; i < sourceCount; i += 1) {
    for (let j = 0; j < taggedCount; j += 1) {
      const weight = recordWeight(sourceWords[i], taggedWords[j]);
      if (weight && prefix[i][j] + weight + suffix[i + 1][j + 1] === best) {
        candidatesBySource[i].push(j);
        candidatesByTagged[j].push(i);
      }
    }
  }
  const matches = [];
  for (let i = 0; i < sourceCount; i += 1) {
    if (candidatesBySource[i].length !== 1) continue;
    const j = candidatesBySource[i][0];
    if (candidatesByTagged[j].length === 1) matches.push([i, j]);
  }
  return matches;
}

function chunkNumber(strong) {
  const digits = String(strong || '').match(/^[HG](\d+)/)?.[1];
  return digits ? Math.floor(Number(digits) / 1000) : null;
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value)}\n`, 'utf8');
}

function buildLexiconAssets(lexicons) {
  fs.mkdirSync(LEXICON_ROOT, { recursive: true });
  const chunks = new Map();
  const strongIndex = new Map();
  for (const entry of lexicons.values()) {
    const group = entry.language === 'Hebrew' ? 'hebrew' : 'greek';
    const bucket = chunkNumber(entry.dstrong);
    if (bucket === null) continue;
    const filename = `${group}-${bucket}.json`;
    if (!chunks.has(filename)) chunks.set(filename, {});
    chunks.get(filename)[entry.dstrong] = entry;
    const simpleStrong = entry.strong;
    if (!strongIndex.has(simpleStrong)) strongIndex.set(simpleStrong, new Set());
    strongIndex.get(simpleStrong).add(entry.dstrong);
  }
  for (const [filename, entries] of chunks) {
    const byStrong = {};
    for (const entry of Object.values(entries)) {
      if (!byStrong[entry.strong]) byStrong[entry.strong] = [];
      byStrong[entry.strong].push(entry.dstrong);
    }
    writeJson(path.join(LEXICON_ROOT, filename), {
      schema_version: 1,
      attribution: 'STEP Bible and Tyndale House Cambridge',
      license: 'CC BY 4.0',
      license_url: LICENSE_URL,
      source_url: ATTRIBUTION_URL,
      changes: 'Reformatted for offline lookup; only Strong identifiers, lemma, transliteration, lexical morphology, and short gloss are included. The Meaning definition column is intentionally excluded.',
      entries,
      by_strong: byStrong
    });
  }
  return { entries: lexicons.size, chunks: chunks.size, strongIndex: strongIndex.size };
}

function createStudyAssets(taggedWords) {
  const summary = { tagged_records: 0, matched_words: 0, unmatched_tagged_words: 0 };
  fs.mkdirSync(OUTPUT_ROOT, { recursive: true });
  for (const book of bookKeys) {
    const sourceFile = path.join(ROOT, 'assets', 'original-language-words', `${book}.json`);
    const sourceData = JSON.parse(fs.readFileSync(sourceFile, 'utf8'));
    const verses = {};
    const taggedVerses = taggedWords[book] || {};
    summary.tagged_records += Object.values(taggedVerses).reduce((total, words) => total + words.length, 0);
    for (const [verseKey, words] of Object.entries(sourceData.verses)) {
      const candidates = taggedVerses[verseKey] || [];
      if (!candidates.length) continue;
      const matched = alignRecords(words, candidates);
      summary.matched_words += matched.length;
      summary.unmatched_tagged_words += candidates.length - matched.length;
      const details = new Array(words.length).fill(null);
      for (const [sourceIndex, taggedIndex] of matched) {
        const tagged = candidates[taggedIndex];
        const lexiconStrong = tagged.strong === words[sourceIndex][1] ? '' : tagged.strong;
        const morphologyCode = tagged.morphology_code === words[sourceIndex][2]
          ? ''
          : (tagged.morphology_code || '');
        if (lexiconStrong || morphologyCode) details[sourceIndex] = [lexiconStrong, morphologyCode];
      }
      if (details.some(Boolean)) verses[verseKey] = details;
    }
    writeJson(path.join(OUTPUT_ROOT, `${book}.json`), {
      schema_version: 1,
      book,
      attribution: 'STEP Bible and Tyndale House Cambridge',
      license: 'CC BY 4.0',
      license_url: LICENSE_URL,
      source_url: ATTRIBUTION_URL,
      changes: 'Aligned only where Strong identifiers or normalized source words uniquely match the local public-domain text; ambiguous positions are omitted.',
      fields: ['lexicon_strong_override', 'morphology_code_override'],
      verses
    });
  }
  return summary;
}

async function main() {
  const sourceDirectoryArgument = process.argv.indexOf('--source-dir');
  const sourceDirectory = sourceDirectoryArgument >= 0 ? process.argv[sourceDirectoryArgument + 1] : '';
  const files = await resolveSourceFiles(sourceDirectory);
  const sourceByPrefix = Object.fromEntries(sourceFiles.map(([, prefix], index) => [prefix, files[index]]));
  const hebrewLexicon = parseLexicon(sourceByPrefix.TBESH_, 'Hebrew');
  const greekLexicon = parseLexicon(sourceByPrefix.TBESG_, 'Greek');
  const lexicons = new Map([...hebrewLexicon, ...greekLexicon]);
  const taggedHebrew = parseHebrewTagged(files);
  const taggedGreek = parseGreekTagged(files);
  const morphology = {
    schema_version: 1,
    attribution: 'STEP Bible and Tyndale House Cambridge',
    license: 'CC BY 4.0',
    license_url: LICENSE_URL,
    source_url: ATTRIBUTION_URL,
    changes: 'Reformatted morphology-code explanations for offline lookup.',
    hebrew: parseMorphology(sourceByPrefix.TEHMC_),
    greek: parseMorphology(sourceByPrefix.TEGMC_)
  };
  const lexiconSummary = buildLexiconAssets(lexicons);
  const studySummary = createStudyAssets(Object.fromEntries(bookKeys.map(book => [book, {
    ...(taggedHebrew[book] || {}),
    ...(taggedGreek[book] || {})
  }])));
  writeJson(path.join(OUTPUT_ROOT, 'morphology-codes.json'), morphology);
  console.log(JSON.stringify({ lexicon: lexiconSummary, study: studySummary, morphology: { hebrew: Object.keys(morphology.hebrew).length, greek: Object.keys(morphology.greek).length } }));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
