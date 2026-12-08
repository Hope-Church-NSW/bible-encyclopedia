const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.join(__dirname, 'dist');
const studyRoot = 'assets/original-language-study';
const lexiconRoot = 'assets/original-language-lexicon';
const wordRoot = 'assets/original-language-words';
const offlineManifest = JSON.parse(fs.readFileSync(path.join(root, 'offline-assets.json'), 'utf8'));
const mimeTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

function assertOfflineAsset(relativePath) {
  assert.ok(offlineManifest.assets.includes(relativePath), `${relativePath} must be listed for offline use`);
  assert.ok(fs.existsSync(path.join(root, relativePath)), `${relativePath} must be copied into dist`);
}

function startServer() {
  const server = http.createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
    const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const filePath = path.resolve(root, relativePath);
    if (!filePath.startsWith(`${root}${path.sep}`)) {
      response.writeHead(403).end();
      return;
    }
    fs.readFile(filePath, (error, content) => {
      if (error) {
        response.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
        return;
      }
      response.writeHead(200, {
        'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream'
      });
      response.end(content);
    });
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

function readJson(relativePath) {
  assertOfflineAsset(relativePath);
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), 'utf8'));
}

function morphologyOverride(details, index, sourceWord) {
  return details[index]?.[1] || sourceWord[2];
}

async function main() {
  const studyFiles = fs.readdirSync(path.join(root, studyRoot)).filter((file) => file.endsWith('.json')).sort();
  assert.equal(studyFiles.length, 67, 'Study assets should include one morphology lookup and 66 per-book files');
  const lexiconFiles = fs.readdirSync(path.join(root, lexiconRoot)).filter((file) => file.endsWith('.json')).sort();
  assert.ok(lexiconFiles.length >= 10, 'Lexicon should be split into small on-demand chunks');

  const morphology = readJson(`${studyRoot}/morphology-codes.json`);
  assert.ok(Object.keys(morphology.hebrew).length > 100);
  assert.ok(Object.keys(morphology.greek).length > 100);

  let matchedWordCount = 0;
  for (const bookFile of studyFiles.filter((file) => file !== 'morphology-codes.json')) {
    const book = path.basename(bookFile, '.json');
    const study = readJson(`${studyRoot}/${bookFile}`);
    const source = readJson(`${wordRoot}/${book}.json`);
    assert.equal(study.book, book);
    assert.equal(study.license, 'CC BY 4.0');
    for (const [verseKey, details] of Object.entries(study.verses)) {
      assert.ok(verseKey.startsWith(`${book}:`), `${verseKey} must belong to ${book}`);
      const sourceWords = source.verses[verseKey];
      assert.ok(Array.isArray(sourceWords), `${verseKey} must exist in the source word data`);
      assert.ok(Array.isArray(details) && details.length === sourceWords.length, `${verseKey} must preserve word positions`);
      details.forEach((detail, index) => {
        if (detail === null) return;
        assert.ok(
          Array.isArray(detail) &&
          detail.length === 2 &&
          detail.every((value) => typeof value === 'string'),
          `${verseKey} contains malformed study data at word ${index + 1}`
        );
        if (detail[0]) {
          assert.match(detail[0], /^[HG]\d+[A-Z]?$/, `${verseKey} contains an invalid lexicon Strong ID`);
        }
        if (morphologyOverride(details, index, sourceWords[index])) matchedWordCount += 1;
      });
    }
  }
  assert.ok(matchedWordCount > 300000, 'Verified word-level morphology should cover most tagged Bible words');

  const genesisWords = readJson(`${wordRoot}/01-gen.json`).verses['01-gen:1:1'];
  const genesisStudy = readJson(`${studyRoot}/01-gen.json`).verses['01-gen:1:1'];
  assert.deepEqual(genesisStudy[0], ['H7225G', '']);
  assert.equal(morphologyOverride(genesisStudy, 1, genesisWords[1]), 'HVqp3ms');
  const hebrewLexicon = readJson(`${lexiconRoot}/hebrew-7.json`);
  assert.equal(hebrewLexicon.entries.H7225G.lemma, 'רֵאשִׁית');
  assert.equal(hebrewLexicon.entries.H7225G.transliteration, 're.shit');
  assert.equal(hebrewLexicon.entries.H7225G.gloss, 'first: beginning');
  assert.equal(hebrewLexicon.entries.H7225G.meaning, undefined, 'Restricted dictionary definitions must not be included');
  assert.equal(hebrewLexicon.license, 'CC BY 4.0');

  const johnWords = readJson(`${wordRoot}/43-John.json`).verses['43-John:1:1'];
  const johnStudy = readJson(`${studyRoot}/43-John.json`).verses['43-John:1:1'];
  assert.equal(morphologyOverride(johnStudy, 2, johnWords[2]), 'V-IAI-3S');
  const greekLexicon = readJson(`${lexiconRoot}/greek-1.json`);
  assert.equal(greekLexicon.entries.G1722.lemma, 'ἐν');
  assert.equal(greekLexicon.entries.G1722.transliteration, 'en');
  assert.equal(greekLexicon.entries.G1722.gloss, 'in/on/among');
  assert.equal(greekLexicon.entries.G1722.meaning, undefined, 'Restricted dictionary definitions must not be included');

  const server = await startServer();
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      serviceWorkers: 'block',
      viewport: { width: 390, height: 844 }
    });
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    await page.addInitScript(() => localStorage.setItem('bibleAppLanguage', 'ar'));
    const address = server.address();
    await page.goto(`http://127.0.0.1:${address.port}/bible.html?book=01-gen&chapter=1&verse=1&feature=language`);
    const content = page.locator('#originalLanguageContent');
    await content.getByText('re.shit', { exact: false }).waitFor({ state: 'visible', timeout: 30000 });
    const genesisText = await content.textContent();
    assert.equal(
      await content.locator('.language-original').evaluate((element) => getComputedStyle(element).fontSize),
      '26px'
    );
    assert.equal(
      await content.locator('.language-label').filter({ hasText: 'دراسة مفردات المصدر' }).evaluate((element) => getComputedStyle(element).fontSize),
      '18px'
    );
    assert.equal(
      await content.locator('.language-meaning-note').first().evaluate((element) => getComputedStyle(element).fontSize),
      '16px'
    );
    assert.equal(
      await content.locator('.original-word-metadata').first().evaluate((element) => getComputedStyle(element).fontSize),
      '16px'
    );
    assert.equal(
      await content.locator('.original-language-glosses').evaluate((element) => getComputedStyle(element).fontSize),
      '18px'
    );
    assert.equal(
      await content.locator('.original-word-text[lang="he"]').first().evaluate((element) => getComputedStyle(element).color),
      'rgb(242, 214, 117)'
    );
    const originalTextColor = await content.locator('.language-original').evaluate((element) => getComputedStyle(element).color);
    assert.equal(originalTextColor, 'rgb(255, 255, 255)');
    assert.equal(
      await content.locator('.language-arabic').evaluate((element) => getComputedStyle(element).color),
      originalTextColor
    );
    for (const selector of [
      '.language-original',
      '.language-label',
      '.original-word-text',
      '.language-meaning-note',
      '.language-source',
      '.original-word-metadata',
      '.original-word-gloss',
      '.original-language-glosses'
    ]) {
      const style = await content.locator(selector).first().evaluate((element) => ({
        fontWeight: getComputedStyle(element).fontWeight
      }));
      assert.equal(style.fontWeight, '400', `${selector} should use a regular font weight`);
    }
    assert.match(genesisText, /H7225/);
    assert.match(genesisText, /first: beginning/);
    assert.match(genesisText, /HVqp3ms/);
    assert.match(genesisText, /التصريف|الزمن\/الجانب/);
    assert.match(genesisText, /المقابلات المعجمية/);
    assert.match(genesisText, /محاذاة/);
    assert.doesNotMatch(genesisText, /تعذر تحميل بيانات المعجم المحلي/);

    await page.locator('#originalLanguageModal .close-modal').click();
    await page.evaluate(() => {
      openVerse('43-John', 1, 1);
      verseFeature('language');
    });
    await content.getByText('in/on/among', { exact: false }).first().waitFor({ state: 'visible', timeout: 30000 });
    const johnText = await content.textContent();
    assert.match(johnText, /ἐν/);
    assert.match(johnText, /V-IAI-3S/);
    assert.match(johnText, /N-DSF/);
    assert.equal(
      await content.locator('.original-word-text[lang="el"]').first().evaluate((element) => getComputedStyle(element).color),
      'rgb(244, 247, 251)'
    );
    const firstCard = page.locator('#originalLanguageContent .original-word-card').first();
    const bounds = await firstCard.boundingBox();
    assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= 390, 'Lexical cards should fit a phone viewport');
    assert.deepEqual(pageErrors, []);

    await context.close();
    console.log(`PASS: ${matchedWordCount} word-level morphology annotations, licensed lexicons, offline assets, Hebrew/Greek UI, and mobile layout`);
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
