const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.join(__dirname, 'dist');
const offlineManifest = JSON.parse(fs.readFileSync(path.join(root, 'offline-assets.json'), 'utf8'));
const wordAssetRoot = 'assets/original-language-words';
const mimeTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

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

function readWordData(book) {
  const file = `${book}.json`;
  const relativePath = `${wordAssetRoot}/${file}`;
  assert.ok(offlineManifest.assets.includes(relativePath), `${relativePath} must be included in the offline asset manifest`);
  const data = JSON.parse(fs.readFileSync(path.join(root, wordAssetRoot, file), 'utf8'));
  assert.equal(data.schema_version, 1);
  assert.equal(data.book, book);
  assert.deepEqual(data.fields, ['original_word', 'strong_number', 'morphology_code']);
  return data;
}

async function main() {
  const bookFiles = fs.readdirSync(path.join(root, wordAssetRoot)).filter((file) => file.endsWith('.json')).sort();
  assert.equal(bookFiles.length, 66, 'Word data should be split into one asset per Bible book');
  for (const file of bookFiles) {
    const book = path.basename(file, '.json');
    const data = readWordData(book);
    for (const [key, words] of Object.entries(data.verses)) {
      assert.ok(key.startsWith(`${book}:`), `${key} must belong to ${book}`);
      assert.ok(Array.isArray(words), `${key} must have a word array`);
      for (const word of words) {
        assert.ok(
          Array.isArray(word) &&
          word.length === 3 &&
          word.every((value) => typeof value === 'string') &&
          word[0].length > 0,
          `${key} contains an invalid word annotation`
        );
        if (word[1]) assert.match(word[1], /^[HG]\d+$/, `${key} contains an invalid Strong number`);
      }
    }
  }

  const genesis = readWordData('01-gen');
  const genesisFirst = genesis.verses['01-gen:1:1'][0];
  assert.deepEqual(genesisFirst, ['בְּרֵאשִׁ֖ית', 'H7225', 'HR/Ncfsa']);
  const john = readWordData('43-John');
  assert.deepEqual(john.verses['43-John:1:1'][0], ['Ἐν', 'G1722', '']);

  const server = await startServer();
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    const requestedBooks = [];
    await page.route(`**/${wordAssetRoot}/*.json`, async (route) => {
      requestedBooks.push(path.basename(new URL(route.request().url()).pathname));
      await route.continue();
    });
    await page.addInitScript(() => localStorage.setItem('bibleAppLanguage', 'ar'));
    const address = server.address();
    await page.goto(`http://127.0.0.1:${address.port}/bible.html?book=01-gen&chapter=1&verse=1&feature=language`);
    const wordCards = page.locator('#originalLanguageContent .original-word-card');
    await wordCards.first().waitFor({ state: 'visible', timeout: 30000 });
    assert.match(await wordCards.first().textContent(), /בְּרֵאשִׁ֖ית/);
    assert.match(await wordCards.first().textContent(), /H7225/);
    assert.match(await wordCards.first().textContent(), /HR\/Ncfsa/);
    assert.match(await page.locator('#originalLanguageContent').textContent(), /لا تعني هذه القائمة محاذاةً مع كلمات الترجمة/);

    await page.locator('#originalLanguageModal .close-modal').click();
    await page.evaluate(() => {
      openVerse('01-gen', 1, 2);
      verseFeature('language');
    });
    await wordCards.first().waitFor({ state: 'visible', timeout: 30000 });
    assert.deepEqual(requestedBooks, ['01-gen.json'], 'Word data should be cached for another verse in the same book');

    await page.locator('#originalLanguageModal .close-modal').click();
    await page.evaluate(() => {
      openVerse('43-John', 1, 1);
      verseFeature('language');
    });
    await wordCards.first().waitFor({ state: 'visible', timeout: 30000 });
    assert.match(await wordCards.first().textContent(), /Ἐν/);
    assert.match(await wordCards.first().textContent(), /G1722/);
    assert.deepEqual(requestedBooks.sort(), ['01-gen.json', '43-John.json']);

    const bounds = await wordCards.first().boundingBox();
    assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= 390, 'Original-language word cards should fit a phone viewport');
    await context.close();
    console.log('PASS: source Strong/morphology tags, backward-compatible verse text, offline book assets, and mobile word display');
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
