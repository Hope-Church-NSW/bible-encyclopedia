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
  '.mjs': 'text/javascript',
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
    'assets/logo.png',
    'assets/verse-backgrounds/9.jpg',
    'assets/verse-backgrounds/1.jpg',
    'assets/verse-backgrounds/2.jpg',
    'assets/verse-backgrounds/3.jpg',
    'assets/verse-backgrounds/4.jpg',
    'assets/verse-backgrounds/5.jpg',
    'assets/verse-backgrounds/7.jpg',
    'assets/verse-backgrounds/8.jpg',
    'assets/learning-progress.js'
  ]) {
    assert.ok(offlineManifest.assets.includes(asset), `${asset} must be included in the offline asset manifest`);
  }
  for (const asset of [
    'assets/verse-backgrounds/sky-clouds.svg',
    'assets/verse-backgrounds/sunrise.svg',
    'assets/verse-backgrounds/trees.svg'
  ]) {
    assert.ok(!offlineManifest.assets.includes(asset), `${asset} must be removed from the offline asset manifest`);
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
    const previousErrorCount = pageErrors.length;
    await page.goto(`${baseUrl}/index.html?home=1`);
    const dailyVerseNotificationButton = page.locator('#dailyVerseNotificationButton');
    await dailyVerseNotificationButton.waitFor({ state: 'visible' });
    await page.waitForFunction(() => {
      const button = document.getElementById('dailyVerseNotificationButton');
      return button && !button.disabled && button.getAttribute('aria-label').includes('Enable daily verse notifications');
    });
    assert.equal(await dailyVerseNotificationButton.getAttribute('class'), 'daily-verse-action');
    await page.setViewportSize({ width: 390, height: 844 });
    const notificationBounds = await dailyVerseNotificationButton.boundingBox();
    assert.ok(
      notificationBounds && notificationBounds.x >= 0 && notificationBounds.x + notificationBounds.width <= 390,
      `Daily verse notification button should fit a phone viewport: ${JSON.stringify(notificationBounds)}`
    );
    const actionHeights = await page.locator('.daily-verse-actions .daily-verse-action').evaluateAll((buttons) =>
      buttons.map((button) => Math.round(button.getBoundingClientRect().height))
    );
    assert.equal(new Set(actionHeights).size, 1, `Daily verse action buttons should share a height: ${actionHeights}`);
    assert.deepEqual(pageErrors.slice(previousErrorCount), []);
    const dailyVerseNumbers = page.locator('#dailyVerseReference .project-bible-reference-numbers');
    await dailyVerseNumbers.waitFor({ state: 'attached' });
    assert.equal(await dailyVerseNumbers.getAttribute('dir'), 'ltr');
    assert.match(await dailyVerseNumbers.textContent(), /^\d+ : \d+$/);
    assert.equal(
      await page.locator('#dailyVerseReference .project-bible-reference').getAttribute('dir'),
      'ltr'
    );

    const dynamicReference = await page.evaluate(async () => {
      const element = document.createElement('p');
      element.className = 'study-reference';
      element.id = 'referenceFormattingMutationCheck';
      element.textContent = 'يوحنا 3:16';
      document.body.appendChild(element);
      await new Promise(requestAnimationFrame);
      const reference = element.querySelector('.project-bible-reference');
      const book = reference.querySelector('.project-bible-reference-book').getBoundingClientRect();
      const numbers = reference.querySelector('.project-bible-reference-numbers').getBoundingClientRect();
      const chapter = reference.querySelector('.project-bible-reference-chapter').getBoundingClientRect();
      const verse = reference.querySelector('.project-bible-reference-verse').getBoundingClientRect();
      return {
        text: element.textContent,
        direction: reference.dir,
        computedDirection: getComputedStyle(reference).direction,
        bookX: book.x,
        numbersX: numbers.x,
        chapterX: chapter.x,
        verseX: verse.x,
        parts: [...reference.querySelectorAll(':scope > bdi')].map((part) => part.textContent)
      };
    });
    assert.equal(dynamicReference.text, 'يوحنا 3 : 16');
    assert.equal(dynamicReference.direction, 'rtl');
    assert.equal(dynamicReference.computedDirection, 'rtl');
    assert.ok(dynamicReference.bookX > dynamicReference.numbersX);
    assert.ok(dynamicReference.chapterX > dynamicReference.verseX);
    assert.deepEqual(dynamicReference.parts, ['يوحنا', '3 : 16']);

    await page.locator('.project-reader-settings').click();
    const fontRange = page.locator('.project-setting-range');
    const brandName = page.locator('.project-brand-name');
    const baselineFontSize = await brandName.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    const viewportSize = await page.evaluate(() => ({
      width: window.innerWidth,
      clientWidth: document.documentElement.clientWidth
    }));
    await fontRange.evaluate((input) => {
      input.value = '30';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.waitForFunction((baseline) => {
      const element = document.querySelector('.project-brand-name');
      return element && parseFloat(getComputedStyle(element).fontSize) > baseline;
    }, baselineFontSize);
    const enlargedFontSize = await brandName.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    assert.ok(
      Math.abs(enlargedFontSize / baselineFontSize - 30 / 21) < 0.03,
      `The setting should scale text by its selected size: ${baselineFontSize}px to ${enlargedFontSize}px`
    );
    assert.deepEqual(
      await page.evaluate(() => ({
        width: window.innerWidth,
        clientWidth: document.documentElement.clientWidth
      })),
      viewportSize,
      'Changing font size must not zoom the page or change the viewport width'
    );
    assert.equal(await page.evaluate(() => document.body.style.zoom), '');
    const dynamicFontSize = await page.evaluate(async () => {
      const element = document.createElement('span');
      element.id = 'fontScaleMutationCheck';
      element.style.fontSize = '12px';
      element.textContent = 'Font scaling test';
      document.body.appendChild(element);
      await new Promise(requestAnimationFrame);
      return parseFloat(getComputedStyle(element).fontSize);
    });
    assert.ok(Math.abs(dynamicFontSize - 12 * 30 / 21) < 0.5, `New text should inherit the font setting: ${dynamicFontSize}px`);
    await fontRange.evaluate((input) => {
      input.value = '21';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.waitForFunction((baseline) => {
      const element = document.querySelector('.project-brand-name');
      return element && Math.abs(parseFloat(getComputedStyle(element).fontSize) - baseline) < 0.1;
    }, baselineFontSize);
    assert.ok(Math.abs(await page.locator('#fontScaleMutationCheck').evaluate((element) => parseFloat(getComputedStyle(element).fontSize)) - 12) < 0.1);
    await page.locator('#fontScaleMutationCheck').evaluate((element) => element.remove());
    await page.locator('.project-settings-close').click();

    await page.evaluate(() => window.openDailyVerseDesigner());
    await page.locator('#verseImageBackdrop').waitFor({ state: 'visible' });
    const verseFontRange = page.locator('#dailyVerseFontSize');
    assert.equal(await page.locator('#dailyVerseFontSizeLabel').textContent(), 'Verse text size');
    const defaultVerseImage = await page.locator('#dailyVerseCanvas').evaluate((canvas) => canvas.toDataURL());
    await verseFontRange.evaluate((input) => {
      input.value = '112';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    assert.equal(await page.locator('#dailyVerseFontSizeOutput').textContent(), '112 px');
    const enlargedVerseImage = await page.locator('#dailyVerseCanvas').evaluate((canvas) => canvas.toDataURL());
    assert.notEqual(enlargedVerseImage, defaultVerseImage, 'Changing the verse font size should redraw the image');
    await page.locator('#dailyVerseFontAuto').click();
    assert.equal(await page.locator('#dailyVerseFontAuto').getAttribute('aria-pressed'), 'true');
    for (const [language, label] of [
      ['ar', 'حجم خط الآية'],
      ['en', 'Verse text size'],
      ['es', 'Tamaño de letra del versículo'],
      ['fr', 'Taille du texte du verset']
    ]) {
      await page.evaluate((selectedLanguage) => window.renderDailyVerse(selectedLanguage), language);
      assert.equal(await page.locator('#dailyVerseFontSizeLabel').textContent(), label);
    }
    await page.evaluate(() => window.renderDailyVerse('en'));
    const backgroundButtons = page.locator('.verse-background-button');
    assert.deepEqual(
      await backgroundButtons.evaluateAll((buttons) => buttons.map((button) => button.dataset.verseBackground)),
      ['9', '1', '2', '3', '4', '5', '7', '8']
    );
    await page.locator('[data-verse-background="8"]').click();
    assert.equal(await page.locator('[data-verse-background="8"]').getAttribute('aria-pressed'), 'true');

    await page.goto(`${baseUrl}/bible.html`);
    await page.waitForFunction(() => typeof openVerse === 'function' && verses.length > 0);
    await page.evaluate(() => openChapter('01-gen', 1));
    const firstVerse = page.locator('.verse').first();
    await firstVerse.waitFor({ state: 'visible' });
    const readerVerseFontSize = await firstVerse.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    await page.locator('#readerFontSize').evaluate((input) => {
      input.value = '30';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    const expectedReaderVerseSize = readerVerseFontSize * 30 / 21;
    await page.waitForFunction((expected) => {
      const element = document.querySelector('.verse');
      return element && parseFloat(getComputedStyle(element).fontSize) >= expected - 0.1;
    }, expectedReaderVerseSize);
    const enlargedReaderVerseSize = await firstVerse.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    assert.ok(
      Math.abs(enlargedReaderVerseSize / readerVerseFontSize - 30 / 21) < 0.03,
      `The Bible reader should scale verse text without page zoom: ${readerVerseFontSize}px to ${enlargedReaderVerseSize}px`
    );
    await page.locator('#readerFontSize').evaluate((input) => {
      input.value = '21';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    const referenceContext = await browser.newContext({ serviceWorkers: 'block' });
    try {
      const referencePage = await referenceContext.newPage();
      await referencePage.addInitScript(() => localStorage.setItem('bibleAppLanguage', 'ar'));
      await referencePage.goto(`${baseUrl}/bible.html`);
      await referencePage.waitForFunction(() => typeof openVerse === 'function' && verses.length > 0);
      const johnBook = await referencePage.evaluate(() => Object.keys(BOOK_NAMES).find((book) => BOOK_NAMES[book] === 'يوحنا'));
      assert.ok(johnBook, 'The Arabic Bible should include the book of John');
      await referencePage.evaluate((book) => openVerse(book, 3, 16), johnBook);
      assert.equal(await referencePage.locator('#modalTitle').textContent(), 'يوحنا 3 : 16');
      assert.deepEqual(
        await referencePage.locator('#modalTitle .project-bible-reference > bdi').allTextContents(),
        ['يوحنا', '3 : 16']
      );
      const referenceLayout = await referencePage.locator('#modalTitle .project-bible-reference').evaluate((element) => {
        const book = element.querySelector('.project-bible-reference-book').getBoundingClientRect();
        const numbers = element.querySelector('.project-bible-reference-numbers').getBoundingClientRect();
        const chapter = element.querySelector('.project-bible-reference-chapter').getBoundingClientRect();
        const verse = element.querySelector('.project-bible-reference-verse').getBoundingClientRect();
        return {
          direction: getComputedStyle(element).direction,
          bookX: book.x,
          numbersX: numbers.x,
          chapterX: chapter.x,
          verseX: verse.x
        };
      });
      assert.equal(referenceLayout.direction, 'rtl');
      assert.ok(referenceLayout.bookX > referenceLayout.numbersX);
      assert.ok(referenceLayout.chapterX > referenceLayout.verseX);
    } finally {
      await referenceContext.close();
    }
    const prophecyBookNames = { ar: 'راعوث', en: 'Ruth', es: 'Rut', fr: 'Ruth' };
    const prophecyIntroductionBookNames = { ar: 'تكوين', en: 'Genesis', es: 'Génesis', fr: 'Genèse' };
    for (const language of ['ar', 'en', 'es', 'fr']) {
      const prophecyContext = await browser.newContext({ serviceWorkers: 'block' });
      try {
        const prophecyPage = await prophecyContext.newPage();
        await prophecyPage.addInitScript((selectedLanguage) => {
          localStorage.setItem('bibleAppLanguage', selectedLanguage);
        }, language);
        await prophecyPage.goto(`${baseUrl}/study-christ-prophecies.html`);
        await prophecyPage.waitForFunction(() => document.querySelectorAll('.book-card').length === 39);
        await prophecyPage.locator('.book-card').filter({ hasText: prophecyBookNames[language] }).click();
        const ruthReference = prophecyPage.locator('.book-detail-row [data-bible-reference]').first();
        const ruthNumbers = ruthReference.locator('.project-bible-reference-numbers');
        await ruthNumbers.waitFor({ state: 'attached' });
        const rangeLayout = await ruthNumbers.evaluate((element) => {
          const chapter = element.querySelector('.project-bible-reference-chapter').getBoundingClientRect();
          const verse = element.querySelector('.project-bible-reference-verse').getBoundingClientRect();
          return {
            text: element.textContent,
            direction: getComputedStyle(element).direction,
            chapterX: chapter.x,
            verseX: verse.x
          };
        });
        assert.equal(rangeLayout.text, '4 : 17–22');
        assert.equal(rangeLayout.direction, language === 'ar' ? 'rtl' : 'ltr');
        assert.equal(rangeLayout.chapterX > rangeLayout.verseX, language === 'ar');

        await prophecyPage.evaluate(() => showBookIndex());
        await prophecyPage.locator('#generalStudy summary').click();
        await prophecyPage.waitForFunction(
          () => document.querySelectorAll('#studyText .project-bible-reference-numbers').length > 0
        );
        assert.ok((await prophecyPage.locator('#studyText').textContent()).includes(prophecyIntroductionBookNames[language]));
        const introductionNumbers = prophecyPage.locator('#studyText .project-bible-reference-numbers').filter({ hasText: '3 : 15' }).first();
        await introductionNumbers.waitFor({ state: 'attached' });
        const introductionLayout = await introductionNumbers.evaluate((element) => {
          const chapter = element.querySelector('.project-bible-reference-chapter').getBoundingClientRect();
          const verse = element.querySelector('.project-bible-reference-verse').getBoundingClientRect();
          return {
            text: element.textContent,
            direction: getComputedStyle(element).direction,
            chapterX: chapter.x,
            verseX: verse.x
          };
        });
        assert.equal(introductionLayout.text, '3 : 15');
        assert.equal(introductionLayout.direction, language === 'ar' ? 'rtl' : 'ltr');
        assert.equal(introductionLayout.chapterX > introductionLayout.verseX, language === 'ar');
      } finally {
        await prophecyContext.close();
      }
    }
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
    const lessonHeading = lessonPage.locator('h1').first();
    const lessonBaseFontSize = await lessonHeading.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    await lessonPage.evaluate(() => window.setProjectFontSize(30));
    const expectedLessonFontSize = lessonBaseFontSize * 30 / 21;
    await lessonPage.waitForFunction((expected) => {
      const element = document.querySelector('h1');
      return element && parseFloat(getComputedStyle(element).fontSize) >= expected - 0.1;
    }, expectedLessonFontSize);
    const enlargedLessonFontSize = await lessonHeading.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    assert.ok(
      Math.abs(enlargedLessonFontSize / lessonBaseFontSize - 30 / 21) < 0.03,
      'Standalone lesson pages should apply the saved font size without replacing their header'
    );
    await lessonPage.evaluate(() => window.setProjectFontSize(21));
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
