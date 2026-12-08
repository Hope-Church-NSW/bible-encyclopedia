const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.join(__dirname, 'dist');
const offlineManifest = JSON.parse(fs.readFileSync(path.join(root, 'offline-assets.json'), 'utf8'));
const translations = {
  ar: { file: 'bible.json', label: 'Arabic' },
  en: { file: 'bible-en.json', label: 'English' },
  es: { file: 'bible-es.json', label: 'Spanish' },
  fr: { file: 'bible-fr.json', label: 'French' }
};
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

async function main() {
  for (const translation of Object.values(translations)) {
    assert.ok(offlineManifest.assets.includes(translation.file), `${translation.file} must be in the offline asset manifest`);
    assert.ok(fs.existsSync(path.join(root, translation.file)), `${translation.file} must be copied to the build output`);
  }

  const server = await startServer();
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ serviceWorkers: 'block' });
    const page = await context.newPage();
    const requestCounts = new Map();
    let failSpanish = false;
    let delaySpanish = false;
    await page.route('**/bible-*.json', async (route) => {
      const file = path.basename(new URL(route.request().url()).pathname);
      requestCounts.set(file, (requestCounts.get(file) || 0) + 1);
      if (failSpanish && file === 'bible-es.json') {
        await route.fulfill({ status: 503, body: 'Translation unavailable' });
        return;
      }
      if (delaySpanish && file === 'bible-es.json') {
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
      await route.continue();
    });
    await page.addInitScript(() => localStorage.setItem('bibleAppLanguage', 'en'));
    const address = server.address();
    await page.goto(`http://127.0.0.1:${address.port}/bible.html?book=01-gen&chapter=1&verse=1&feature=translations`);
    const cards = page.locator('#featureContent .translation-comparison-card');
    await cards.nth(3).waitFor({ state: 'visible', timeout: 30000 });

    const expected = {};
    for (const [language, translation] of Object.entries(translations)) {
      const records = JSON.parse(fs.readFileSync(path.join(__dirname, translation.file), 'utf8'));
      const verse = records.find((item) => item.book === '01-gen' && item.chapter === 1 && item.verse === 1);
      assert.ok(verse, `Missing Genesis 1:1 in ${translation.file}`);
      expected[language] = verse.text.trim();
    }

    assert.equal(await cards.count(), 4);
    assert.deepEqual(await page.locator('.translation-comparison-label').allTextContents(), [
      'Arabic', 'English', 'Spanish', 'French'
    ]);
    assert.deepEqual(await page.locator('.translation-comparison-text').allTextContents(), [
      expected.ar, expected.en, expected.es, expected.fr
    ]);
    assert.equal(await cards.first().evaluate((element) => getComputedStyle(element).padding), '0px');
    assert.equal(await cards.first().locator('.translation-comparison-label').count(), 0);
    assert.equal(
      await cards.first().locator('.translation-comparison-text').textContent(),
      expected.ar
    );
    assert.equal(
      await cards.first().locator('.translation-comparison-text').evaluate((element) => getComputedStyle(element).padding),
      '0px'
    );
    assert.ok(
      await cards.first().evaluate((element) => element.getBoundingClientRect().height <= 55),
      'Translation verse boxes should fit closely around the verse text'
    );
    assert.equal(await page.locator('#featureTitle').textContent(), 'Compare translations');
    await page.setViewportSize({ width: 390, height: 844 });
    const cardBounds = await cards.evaluateAll((items) => items.map((item) => {
      const { left, right } = item.getBoundingClientRect();
      return { left, right };
    }));
    assert.ok(cardBounds.every(({ left, right }) => left >= 0 && right <= 390), 'Comparison cards should fit a phone viewport');

    const countsAfterFirstChapter = new Map(requestCounts);
    await page.evaluate(() => {
      closeVerse();
      openVerse('01-gen', 1, 2);
      verseFeature('translations');
    });
    await cards.nth(3).waitFor({ state: 'visible', timeout: 30000 });
    assert.deepEqual(requestCounts, countsAfterFirstChapter, 'Chapter cache should avoid repeat translation downloads');

    failSpanish = true;
    await page.evaluate(() => {
      closeVerse();
      openVerse('01-gen', 2, 1);
      verseFeature('translations');
    });
    await cards.nth(3).waitFor({ state: 'visible', timeout: 30000 });
    const spanishCard = page.locator('#featureContent .translation-comparison-card').nth(2);
    assert.match(await spanishCard.textContent(), /This translation could not be loaded/);
    assert.equal(await cards.count(), 4, 'A failed translation should not hide the other languages');

    failSpanish = false;
    delaySpanish = true;
    const delayedRequest = page.waitForRequest((request) => request.url().endsWith('/bible-es.json'));
    await page.evaluate(() => {
      closeVerse();
      openVerse('01-gen', 3, 1);
      verseFeature('translations');
    });
    await delayedRequest;
    await page.evaluate(() => {
      closeVerse();
      openVerse('01-gen', 3, 2);
      verseFeature('similar');
    });
    await page.waitForTimeout(400);
    assert.equal(await page.locator('#featureTitle').textContent(), 'Comparison Verses');
    assert.equal(await cards.count(), 0, 'A stale comparison must not replace the newly selected verse feature');

    await context.close();
    console.log('PASS: four-language comparison, deep links, chapter cache, load errors, and stale-request handling');
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
