const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.join(__dirname, 'dist');
const offlineManifest = JSON.parse(fs.readFileSync(path.join(root, 'offline-assets.json'), 'utf8'));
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
  for (const asset of [
    'bible.html',
    'bible-reading-plan.html',
    'interactive-bible-lessons.html',
    'open-bible-stories.html',
    'assets/learning-progress.js'
  ]) {
    assert.ok(offlineManifest.assets.includes(asset), `${asset} must be included in the offline asset manifest`);
  }

  const server = await startServer();
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ serviceWorkers: 'block', acceptDownloads: true });
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    const address = server.address();
    const baseUrl = `http://127.0.0.1:${address.port}`;

    await page.addInitScript(() => localStorage.setItem('bibleAppLanguage', 'en'));
    await page.goto(`${baseUrl}/bible.html`);
    await page.waitForFunction(() => typeof openVerse === 'function' && verses.length > 0);
    await page.evaluate(() => {
      openVerse('01-gen', 1, 1);
      verseFeature('notes');
    });
    await page.locator('#verseNoteText').waitFor();
    await page.locator('#verseNoteTopic').fill('Creation');
    await page.locator('#verseNoteText').fill('Compare the opening phrase with John 1:1.');
    await page.locator('.verse-notes-actions button[type="submit"]').click();
    await page.getByText('Note saved on this device.').waitFor();
    const savedNote = await page.evaluate(() => JSON.parse(localStorage.getItem('bibleVerseNotesV1'))['01-gen:1:1']);
    assert.equal(savedNote.text, 'Compare the opening phrase with John 1:1.');
    assert.equal(savedNote.topic, 'Creation');
    assert.ok(Number.isFinite(Date.parse(savedNote.updatedAt)));

    await page.getByRole('button', { name: '☆ Bookmark verse' }).click();
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('bibleVerseBookmarksV1'))['01-gen:1:1']), true);
    await page.reload();
    await page.waitForFunction(() => verses.length > 0);
    await page.evaluate(() => {
      openVerse('01-gen', 1, 1);
      verseFeature('notes');
    });
    assert.equal(await page.locator('#verseNoteText').inputValue(), 'Compare the opening phrase with John 1:1.');
    assert.equal(await page.locator('#verseNoteTopic').inputValue(), 'Creation');
    await page.getByRole('button', { name: '★ Remove bookmark' }).waitFor();

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export backup' }).click();
    const download = await downloadPromise;
    const backupText = fs.readFileSync(await download.path(), 'utf8');
    const backup = JSON.parse(backupText);
    assert.equal(backup.format, 'hope-bible-study-notes');
    assert.equal(backup.version, 1);
    assert.equal(backup.notes['01-gen:1:1'].topic, 'Creation');
    assert.ok(backup.bookmarks.includes('01-gen:1:1'));

    await page.reload();
    await page.waitForFunction(() => verses.length > 0);
    await page.evaluate(() => {
      openVerse('01-gen', 1, 1);
      verseFeature('notes');
    });
    const importedBackup = {
      format: 'hope-bible-study-notes',
      version: 1,
      notes: {
        '01-gen:1:1': { text: 'Conflicting note', topic: 'Other', updatedAt: '' },
        '01-gen:1:2': { text: 'Imported note', topic: 'Study', updatedAt: '' }
      },
      bookmarks: ['01-gen:1:2']
    };
    await page.locator('#studyNotesImport').setInputFiles({
      name: 'study-backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(importedBackup))
    });
    await page.getByText('Backup merged; existing notes were kept where entries conflicted.').waitFor();
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('bibleVerseNotesV1'))['01-gen:1:1'].text), 'Compare the opening phrase with John 1:1.');
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('bibleVerseNotesV1'))['01-gen:1:2'].text), 'Imported note');

    await page.evaluate(() => {
      closeVerse();
      openPersonalNotes();
    });
    await page.locator('#personalNotesSearch').fill('Imported note');
    const savedItems = page.locator('.personal-note-result');
    await savedItems.first().waitFor();
    assert.equal(await savedItems.count(), 1);
    await savedItems.first().click();
    assert.match(page.url(), /feature=notes/);
    await page.reload();
    await page.waitForFunction(() => verses.length > 0);
    await page.locator('#verseNoteText').waitFor();
    assert.equal(await page.locator('#verseNoteText').inputValue(), 'Imported note');

    await page.setViewportSize({ width: 390, height: 844 });
    const noteBounds = await page.locator('.verse-notes-form').evaluate((element) => {
      const { left, right } = element.getBoundingClientRect();
      return { left, right };
    });
    assert.ok(noteBounds.left >= 0 && noteBounds.right <= 390, 'Notes editor should fit a phone viewport');

    const planPage = await context.newPage();
    const today = await planPage.evaluate(() => {
      const now = new Date();
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    });
    await planPage.addInitScript((startDate) => {
      if (!localStorage.getItem('hopeBibleAnnualReadingPlanStartDate')) {
        localStorage.setItem('hopeBibleAnnualReadingPlanStartDate', startDate);
      }
    }, today);
    await planPage.goto(`${baseUrl}/bible-reading-plan.html`);
    await planPage.locator('#activeState').waitFor({ state: 'visible' });
    const completeButton = planPage.locator('#markReadingCompleteButton');
    await completeButton.click();
    assert.equal(await planPage.locator('#planProgress').getAttribute('aria-valuenow'), '1');
    assert.deepEqual(
      await planPage.evaluate(() => JSON.parse(localStorage.getItem('hopeBibleAnnualReadingPlanCompletedDaysV1'))),
      [1]
    );
    await planPage.reload();
    assert.equal(await planPage.locator('#planProgress').getAttribute('aria-valuenow'), '1');
    await planPage.locator('#markReadingCompleteButton').click();
    assert.equal(await planPage.locator('#planProgress').getAttribute('aria-valuenow'), '0');

    await planPage.evaluate(() => localStorage.setItem('hopeBibleAnnualReadingPlanStartDate', '2020-01-01'));
    await planPage.reload();
    await planPage.locator('#completedState').waitFor({ state: 'visible' });
    assert.match(await planPage.locator('#completedMessage').textContent(), /365-day schedule has ended/);
    assert.equal(await planPage.locator('#completedPlanProgress').textContent(), 'Reading days completed: 0 of 365 (stored on this device).');
    await planPage.locator('#restartPlanButton').click();
    await planPage.locator('#activeState').waitFor({ state: 'visible' });
    assert.deepEqual(
      await planPage.evaluate(() => JSON.parse(localStorage.getItem('hopeBibleAnnualReadingPlanCompletedDaysV1'))),
      []
    );

    const lessonPage = await context.newPage();
    const lessonErrors = [];
    lessonPage.on('pageerror', (error) => lessonErrors.push(error.message));
    await lessonPage.goto(`${baseUrl}/interactive-bible-lessons.html`);
    assert.equal(await lessonPage.locator('.home-btn[href*="index.html"]').count(), 1);
    assert.equal(await lessonPage.locator('.studies-btn[href="studies.html"]').count(), 1);
    await lessonPage.setViewportSize({ width: 390, height: 844 });
    const lessonHeader = await lessonPage.locator('header').boundingBox();
    const lessonContent = await lessonPage.locator('.page .hero').boundingBox();
    assert.ok(
      lessonHeader && lessonContent && lessonContent.y >= lessonHeader.y + lessonHeader.height,
      `Lesson content should begin below its navigation: ${JSON.stringify({ lessonHeader, lessonContent })}`
    );
    await lessonPage.setViewportSize({ width: 1280, height: 720 });
    await lessonPage.locator('#nextFrame').click();
    await lessonPage.locator('#knowledgeQuiz [data-question="0"] [data-answer="0"]').click();
    assert.equal(await lessonPage.locator('.story-panel .progress-track').getAttribute('aria-valuenow'), '2');
    assert.equal(
      await lessonPage.evaluate(() => JSON.parse(localStorage.getItem('hopeBibleStoryLearningProgressV1'))['1'].knowledgeAnswers['0']),
      0
    );
    await lessonPage.reload();
    assert.equal(await lessonPage.locator('.story-panel .progress-track').getAttribute('aria-valuenow'), '2');
    assert.equal(await lessonPage.locator('#knowledgeQuiz [data-question="0"] [data-answer="0"]').isDisabled(), true);
    await lessonPage.goto(`${baseUrl}/open-bible-stories.html`);
    assert.equal(await lessonPage.locator('.back-link[href="studies.html"]').count(), 1);
    assert.equal(await lessonPage.locator('.home-link[href*="index.html"]').count(), 1);
    assert.equal(await lessonPage.locator('main').evaluate((element) => getComputedStyle(element).paddingTop), '48px');
    const storyCatalog = lessonPage.locator('#storyGrid');
    await storyCatalog.locator('a[href*="story=01"]').waitFor({ state: 'visible', timeout: 30000 });
    assert.match(await storyCatalog.locator('a[href*="story=01"]').textContent(), /In progress/);

    await lessonPage.goto(`${baseUrl}/interactive-bible-lessons.html?story=02`);
    await lessonPage.waitForFunction(() => document.getElementById('quizScore').textContent.includes('Answered'));
    await lessonPage.locator('#nextFrame').waitFor({ state: 'visible' });
    await lessonPage.locator('#knowledgeQuiz [data-question="0"] [data-answer="0"]').waitFor({ state: 'visible', timeout: 30000 });
    await lessonPage.locator('#nextFrame').click();
    await lessonPage.locator('#knowledgeQuiz [data-question="0"] [data-answer="0"]').click();
    assert.equal(
      await lessonPage.evaluate(() => JSON.parse(localStorage.getItem('hopeBibleStoryLearningProgressV1'))['2'].knowledgeAnswers['0']),
      0
    );
    await lessonPage.reload();
    await lessonPage.waitForFunction(() => document.getElementById('quizScore').textContent.includes('Answered'));
    await lessonPage.locator('#knowledgeQuiz [data-question="0"] [data-answer="0"]').waitFor({ state: 'visible', timeout: 30000 });
    assert.equal(await lessonPage.locator('.story-panel .progress-track').getAttribute('aria-valuenow'), '2');
    assert.equal(await lessonPage.locator('#knowledgeQuiz [data-question="0"] [data-answer="0"]').isDisabled(), true);
    for (const question of [1, 2]) {
      await lessonPage.locator(`#knowledgeQuiz [data-question="${question}"] [data-answer="0"]`).click();
    }
    for (const question of [0, 1, 2]) {
      await lessonPage.locator(`#applicationQuiz [data-question="${question}"] [data-answer="0"]`).click();
    }
    await lessonPage.locator('#nextFrame').click();
    await lessonPage.locator('#nextFrame').click();
    assert.equal(
      await lessonPage.evaluate(() => JSON.parse(localStorage.getItem('hopeBibleStoryLearningProgressV1'))['2'].completed),
      true
    );
    await lessonPage.goto(`${baseUrl}/open-bible-stories.html`);
    await lessonPage.locator('#storyGrid a[href*="story=02"]').waitFor({ state: 'visible', timeout: 30000 });
    assert.match(await lessonPage.locator('#storyGrid a[href*="story=02"]').textContent(), /Completed/);
    assert.deepEqual(lessonErrors, [], `Unexpected lesson browser errors: ${lessonErrors.join('; ')}`);

    assert.deepEqual(pageErrors, [], `Unexpected browser errors: ${pageErrors.join('; ')}`);
    await context.close();
    console.log('PASS: verse notes, backups, reading progress, and resumable story/quiz progress');
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
