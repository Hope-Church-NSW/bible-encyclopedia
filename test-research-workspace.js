const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.join(__dirname, 'dist');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'offline-assets.json'), 'utf8'));
const requiredAssets = [
  'research-workspace.html',
  'assets/research-workspace.js',
  'assets/research-workspace.css',
  'assets/research-index.json',
  'assets/project-translations-pages/research-workspace.json',
  'assets/project-translations-pages-es/research-workspace.json',
  'assets/project-translations-pages-fr/research-workspace.json'
];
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
  requiredAssets.forEach((asset) => {
    assert.ok(manifest.assets.includes(asset), `${asset} must be available offline`);
  });
  const researchIndex = JSON.parse(fs.readFileSync(path.join(root, 'assets/research-index.json'), 'utf8'));
  assert.ok(researchIndex.pages.length >= 50, 'the generated index should include public study pages');
  assert.ok(researchIndex.records.length >= 1000, 'the evidence index should include sourced records');
  assert.ok(researchIndex.verseGroups.length > 1000, 'the graph should have explicitly shared verse evidence');

  const server = await startServer();
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ serviceWorkers: 'block' });
    await context.addInitScript(() => {
      if (!localStorage.getItem('bibleAppLanguage')) localStorage.setItem('bibleAppLanguage', 'en');
      localStorage.setItem('bibleVerseNotesV1', JSON.stringify({
        '01-gen:1:1': { topic: 'Creation', text: 'Personal study insight about beginnings', updatedAt: '' }
      }));
      localStorage.setItem('bibleVerseBookmarksV1', JSON.stringify({ '01-gen:1:1': true }));
    });
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') pageErrors.push(message.text());
    });
    const address = server.address();
    const baseUrl = `http://127.0.0.1:${address.port}`;

    await page.goto(`${baseUrl}/research-workspace.html`);
    await page.locator('#searchStatus').getByText('Local indexes are ready.').waitFor({ timeout: 30000 });
    await page.locator('#bibleUnifiedSearchStatus').getByText('Ready to search Bible texts and original-language data.').waitFor({ timeout: 30000 });
    assert.equal(await page.locator('h1').textContent(), 'Bible Research Workspace');
    assert.equal(await page.locator('.project-home-return').getAttribute('href'), 'index.html?home=1');
    assert.equal(await page.locator('.project-studies-return').getAttribute('href'), 'studies.html');
    await page.setViewportSize({ width: 390, height: 844 });
    const [homeBounds, studiesBounds] = await Promise.all([
      page.locator('.project-home-return').boundingBox(),
      page.locator('.project-studies-return').boundingBox()
    ]);
    assert.ok(
      homeBounds && studiesBounds && homeBounds.x >= studiesBounds.x + studiesBounds.width,
      `Home and studies links should sit side by side on mobile: ${JSON.stringify({ homeBounds, studiesBounds })}`
    );
    await page.setViewportSize({ width: 1280, height: 720 });

    await page.locator('#globalSearchInput').fill('Abraham');
    await page.locator('#globalSearchForm button[type="submit"]').click();
    await page.locator('#searchResults .result-card').first().waitFor();
    assert.match(await page.locator('#searchResults').textContent(), /Abraham/);
    const encyclopediaLink = page.locator('#searchResults a[href*="encyclopedia-letter.html"]').first();
    await encyclopediaLink.waitFor();
    const encyclopediaHref = new URL(await encyclopediaLink.getAttribute('href'), baseUrl);
    const encyclopediaEntryId = encyclopediaHref.searchParams.get('entry');
    const encyclopediaPage = await context.newPage();
    await encyclopediaPage.goto(encyclopediaHref.href);
    await encyclopediaPage.locator(`.entry-index-link[data-entry-id="${encyclopediaEntryId}"]`).waitFor({ timeout: 30000 });

    await page.locator('#globalSearchInput').fill('In the beginning God created the heaven and the earth');
    await page.locator('#globalSearchForm button[type="submit"]').click();
    await page.locator('#searchResults').getByText(/In the beginning God created/).waitFor();
    assert.match(await page.locator('#searchResults a[href*="book=01-gen"]').first().getAttribute('href'), /chapter=1&verse=1/);
    const citedBibleResult = page.locator('#searchResults .result-card').filter({ has: page.locator('a[href*="book=01-gen"]') }).first();
    assert.deepEqual(
      await citedBibleResult.locator('h3 .project-bible-reference > bdi').allTextContents(),
      ['Genesis', '1 : 1']
    );
    assert.equal(await citedBibleResult.locator('h3 .project-bible-reference').getAttribute('dir'), 'ltr');
    assert.equal(
      await citedBibleResult.locator('h3 .project-bible-reference').evaluate((element) => getComputedStyle(element).direction),
      'ltr'
    );

    await page.locator('#bibleUnifiedSearchInput').fill('love');
    await page.locator('#bibleUnifiedSearchForm button[type="submit"]').click();
    await page.waitForFunction(() => document.getElementById('bibleUnifiedSearchStatus').textContent !== 'Preparing local Bible indexes…', { timeout: 30000 });
    assert.notEqual(
      await page.locator('#bibleUnifiedSearchStatus').textContent(),
      'The local index could not be loaded. Check the browser log.',
      `Browser errors: ${pageErrors.join('; ')}`
    );
    await page.locator('#bibleUnifiedSearchResults .bible-result-card').first().waitFor({
      timeout: 30000
    });
    assert.ok(await page.locator('#bibleUnifiedSearchResults .bible-result-card').count() > 100, 'word search should return all local verse matches');

    await page.locator('[data-bible-search-mode="strong"]').click();
    await page.locator('#bibleUnifiedSearchInput').fill('G26');
    await page.locator('#bibleUnifiedSearchForm button[type="submit"]').click();
    await page.locator('#bibleUnifiedSearchResults .bible-result-card').first().waitFor({ timeout: 30000 });
    assert.match(await page.locator('#bibleUnifiedSearchResults').textContent(), /G0026/);
    await page.locator('#bibleUnifiedSearchResults .bible-result-card button').first().click();
    await page.locator('#bibleStudyDialog[open]').waitFor();
    await page.locator('#bibleStudyContent').getByText('Translation comparison', { exact: true }).waitFor({ timeout: 30000 });
    await page.locator('#bibleStudyContent .bible-word-card').first().waitFor({ timeout: 30000 });
    assert.ok(await page.locator('#bibleStudyContent .bible-translation-card').count() >= 4);
    assert.ok(await page.locator('#bibleStudyContent .occurrence-link').count() > 100);
    await page.locator('#bibleStudyClose').click();

    await page.locator('[data-bible-search-mode="grammar"]').click();
    await page.locator('#bibleUnifiedSearchInput').fill('V-IAI-3S');
    await page.locator('#bibleUnifiedSearchForm button[type="submit"]').click();
    await page.locator('#bibleUnifiedSearchResults .bible-result-card').first().waitFor({ timeout: 30000 });
    assert.match(await page.locator('#bibleUnifiedSearchResults').textContent(), /V-IAI-3S/);

    await page.locator('[data-bible-search-mode="root"]').click();
    const translationOptions = await page.locator('#bibleSearchTranslation option').evaluateAll((options) =>
      options.map((option) => ({ value: option.value, text: option.textContent }))
    );
    const arabicOption = translationOptions.find((option) => /Arabic|العربية/.test(option.text));
    assert.ok(arabicOption, `Arabic translation option should exist: ${JSON.stringify(translationOptions)}`);
    await page.locator('#bibleSearchTranslation').selectOption(arabicOption.value);
    await page.locator('#bibleUnifiedSearchInput').fill('خلص');
    await page.locator('#bibleUnifiedSearchForm button[type="submit"]').click();
    await page.locator('#bibleUnifiedSearchResults .bible-result-card').first().waitFor({ timeout: 30000 });

    await page.locator('#globalSearchInput').fill('Personal study insight');
    await page.locator('#globalSearchForm button[type="submit"]').click();
    await page.locator('#searchResults').getByText(/Personal study insight/).waitFor();
    assert.match(await page.locator('#searchResults').textContent(), /Saved note/);
    assert.match(await page.locator('#searchResults a[href*="feature=notes"]').first().getAttribute('href'), /feature=notes/);

    await page.locator('[data-tab="graph"]').click();
    await page.locator('#graphInput').fill('Abraham');
    await page.locator('#graphForm button[type="submit"]').click();
    await page.locator('#graphOutput .graph-center').waitFor();
    assert.ok(await page.locator('#graphOutput .graph-edge').count() > 0, 'the graph should show cited connections');
    await page.locator('#graphOutput .graph-edge a').first().waitFor();

    await page.locator('[data-tab="atlas"]').click();
    await page.locator('#atlasResults .result-card').first().waitFor();
    assert.ok(await page.locator('#atlasResults .result-card').count() >= 100, 'the atlas should list sourced places');
    await page.locator('#atlasInput').fill('Jordan');
    assert.ok(await page.locator('#atlasResults .result-card').count() > 0, 'the atlas should filter place names');

    await page.locator('[data-tab="timeline"]').click();
    assert.equal(await page.locator('#timelineList .timeline-item').count(), 50);
    assert.match(await page.locator('[data-panel="timeline"] .panel-description').textContent(), /not an absolute chronology/);

    await page.locator('[data-tab="assistant"]').click();
    await page.locator('#assistantInput').fill('Abraham');
    await page.locator('#assistantForm button[type="submit"]').click();
    await page.locator('#assistantResults .result-card').first().waitFor();
    assert.match(await page.locator('[data-panel="assistant"] .panel-description').textContent(), /does not generate/);

    await page.locator('.project-language-toggle').click();
    await page.locator('.project-language-option[lang="fr"]').click();
    await page.waitForFunction(() => document.documentElement.lang === 'fr');
    await page.getByRole('heading', { name: 'Espace de recherche biblique' }).waitFor();
    await page.locator('#searchStatus').getByText('Les index locaux sont prêts.').waitFor({ timeout: 30000 });
    assert.equal(await page.locator('#timelineList .timeline-item').count(), 50);
    const frenchVerse = JSON.parse(fs.readFileSync(path.join(__dirname, 'bible-fr.json'), 'utf8'))[0].text;
    await page.locator('#globalSearchInput').fill(frenchVerse);
    await page.locator('#globalSearchForm button[type="submit"]').click();
    await page.locator('#searchResults a[href*="book=01-gen"]').first().waitFor({ timeout: 30000 });

    for (const locale of [
      { code: 'es', title: 'Espacio de investigación bíblica', bible: 'bible-es.json' },
      { code: 'ar', title: 'مساحة البحث الكتابي', bible: 'bible.json' }
    ]) {
      await page.locator('.project-language-toggle').click();
      await page.locator(`.project-language-option[lang="${locale.code}"]`).click();
      await page.waitForFunction((code) => document.documentElement.lang === code, locale.code);
      await page.getByRole('heading', { name: locale.title }).waitFor();
      await page.locator('#searchStatus').waitFor();
      await page.waitForFunction((readyText) => document.getElementById('searchStatus').textContent === readyText,
        locale.code === 'ar' ? 'الفهارس المحلية جاهزة.' : 'Los índices locales están listos.',
        { timeout: 30000 });
      const verse = JSON.parse(fs.readFileSync(path.join(__dirname, locale.bible), 'utf8'))[0].text;
      await page.locator('#globalSearchInput').fill(verse);
      await page.locator('#globalSearchForm button[type="submit"]').click();
      const verseLink = page.locator('#searchResults a[href*="book=01-gen"]').first();
      await verseLink.waitFor({ timeout: 30000 });
      assert.match(await verseLink.getAttribute('href'), /chapter=1&verse=1/);
    }

    await page.goto(`${baseUrl}/bible.html?testament=new&book=41-Mark&chapter=12`);
    const indexedWord = page.locator('.indexed-bible-word').first();
    await indexedWord.waitFor({ timeout: 30000 });
    await indexedWord.dispatchEvent('click');
    const popover = page.locator('.bible-word-popover');
    await popover.waitFor({ state: 'attached' });
    assert.equal(await popover.getAttribute('hidden'), null, 'the word popover should be open after a click');
    const popoverBounds = await popover.boundingBox();
    assert.ok(popoverBounds && popoverBounds.width > 0 && popoverBounds.height > 0, 'the word popover should have visible bounds');
    assert.equal(await page.locator('#verseModal.open').count(), 0, 'clicking a word should not open the verse modal');
    const fixedWord = await page.locator('.bible-word-popover h3').textContent();
    await page.locator('.bible-word-popover .bible-word-reference').first().hover({ force: true });
    await page.waitForTimeout(350);
    assert.equal(
      await page.locator('.bible-word-popover h3').textContent(),
      fixedWord,
      'the open word popover should remain fixed while moving through its references'
    );
    assert.match(
      await page.locator('.bible-word-popover .bible-word-popover-count').textContent(),
      /مرة/,
      'the word popover should show the indexed occurrence count'
    );
    assert.match(
      await page.locator('.bible-word-popover-actions a').first().getAttribute('href'),
      /research-workspace\.html\?q=/
    );
    const firstReference = page.locator('.bible-word-popover [data-reference]').first();
    const reference = await firstReference.getAttribute('data-reference');
    const referenceText = await firstReference.textContent();
    assert.doesNotMatch(referenceText, /^\d{2}-/, 'reference labels should use localized book names');
    await firstReference.click();
    await page.waitForURL((url) => {
      const [book, chapter, verse] = reference.split(':');
      return url.searchParams.get('book') === book &&
        url.searchParams.get('chapter') === chapter &&
        url.searchParams.get('verse') === verse;
    });

    await page.setViewportSize({ width: 390, height: 844 });
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth
    }));
    assert.ok(dimensions.documentWidth <= dimensions.viewportWidth, 'the workspace should fit a phone viewport');

    const touchContext = await browser.newContext({
      serviceWorkers: 'block',
      hasTouch: true,
      isMobile: true,
      viewport: { width: 390, height: 844 }
    });
    await touchContext.addInitScript(() => localStorage.setItem('bibleAppLanguage', 'ar'));
    const touchPage = await touchContext.newPage();
    await touchPage.goto(`${baseUrl}/bible.html?testament=new&book=41-Mark&chapter=12`);
    const touchWord = touchPage.locator('.indexed-bible-word').first();
    await touchWord.waitFor({ timeout: 30000 });
    await touchWord.tap();
    await touchPage.locator('.bible-word-popover').waitFor({ state: 'visible' });
    assert.equal(await touchPage.locator('#verseModal.open').count(), 0, 'tapping a word should not open the verse modal');
    await touchContext.close();

    assert.deepEqual(pageErrors, [], `Unexpected browser errors: ${pageErrors.join('; ')}`);
    await encyclopediaPage.close();
    await context.close();
    console.log('PASS: offline research search, citations, graph, atlas, narrative sequence, assistant, and language switching');
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
