(() => {
  const storyParameter = new URLSearchParams(location.search).get('story');
  if (!storyParameter || ['1', '01'].includes(storyParameter)) return;

  const storyId = Number(storyParameter);
  const offlineStatus = document.getElementById('offlineStatus');
  const localization = globalThis.HOPE_OPEN_BIBLE_STORY_I18N;
  const language = localization.language;
  const ui = localization.ui;
  if (!Number.isInteger(storyId) || storyId < 2 || storyId > 50) {
    offlineStatus.textContent = ui.invalidStory;
    return;
  }

  const numberFormat = new Intl.NumberFormat(language);
  const escapeLength = 180;
  const byId = (id) => document.getElementById(id);

  function shortenAnswer(value) {
    const text = value.replace(/\s+/g, ' ').trim();
    if (text.length <= escapeLength) return text;
    return `${text.slice(0, escapeLength - 3).replace(/\s+\S*$/, '')}…`;
  }

  function createQuestionCard(question, index, correctAnswer) {
    const card = document.createElement('article');
    card.className = 'question-card';
    card.dataset.question = String(index);

    const heading = document.createElement('h3');
    heading.textContent = `${numberFormat.format(index + 1)}. ${question}`;
    const answers = document.createElement('div');
    answers.className = 'answers';
    const feedback = document.createElement('p');
    feedback.className = 'answer-feedback';
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-live', 'polite');
    card.append(heading, answers, feedback);

    correctAnswer.options.forEach((option, answerIndex) => {
      const button = document.createElement('button');
      button.className = 'answer-button';
      button.type = 'button';
      button.dataset.answer = String(answerIndex);
      button.textContent = option;
      answers.appendChild(button);
    });
    return card;
  }

  function configureQuiz(container, questions, correctAnswers, scoreId, answerKey, getProgress, saveProgress) {
    const answered = new Map();
    const score = byId(scoreId);
    const questionContainer = container.querySelector('.questions');
    questionContainer.replaceChildren(...questions.map((question, index) =>
      createQuestionCard(question, index, correctAnswers[index])
    ));

    function selectAnswer(card, button, questionIndex, answer, persist) {
      if (answered.has(questionIndex)) return;
      const feedback = card.querySelector('.answer-feedback');
      const expected = correctAnswers[questionIndex].answer;
      const isCorrect = answer === expected;
      answered.set(questionIndex, answer);
      button.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
      button.setAttribute('aria-pressed', 'true');
      card.querySelectorAll('.answer-button').forEach((choice) => {
        choice.disabled = true;
        if (Number(choice.dataset.answer) === expected && !isCorrect) {
          choice.classList.add('is-correct');
        }
      });
      feedback.className = `answer-feedback ${isCorrect ? 'correct' : 'wrong'}`;
      feedback.textContent = isCorrect
        ? ui.correct
        : localization.format(ui.incorrect, { answer: correctAnswers[questionIndex].options[expected] });
      updateScore();
      if (persist) {
        getProgress()[answerKey] = Object.fromEntries(answered);
        saveProgress();
      }
    }

    function updateScore() {
      const correct = Array.from(answered.entries())
        .filter(([question, answer]) => correctAnswers[question].answer === answer).length;
      score.textContent = localization.format(ui.answered, {
        answered: numberFormat.format(answered.size),
        total: numberFormat.format(questions.length),
        correct: numberFormat.format(correct)
      });
    }

    questionContainer.querySelectorAll('.question-card').forEach((card) => {
      const questionIndex = Number(card.dataset.question);
      const savedAnswer = getProgress()[answerKey][questionIndex];
      if (Number.isInteger(savedAnswer)) {
        const savedButton = card.querySelector(`[data-answer="${savedAnswer}"]`);
        if (savedButton) selectAnswer(card, savedButton, questionIndex, savedAnswer, false);
      }
      card.querySelectorAll('.answer-button').forEach((button) => {
        button.addEventListener('click', () => {
          const answer = Number(button.dataset.answer);
          selectAnswer(card, button, questionIndex, answer, true);
        });
      });
    });
    updateScore();
  }

  function makeKnowledgeQuestions(story, stories) {
    if (story.id === 47 && localization.story47Questions) {
      return {
        questions: localization.story47Questions.map(([question]) => question),
        answers: localization.story47Questions.map(([, options, answer]) => ({ options, answer }))
      };
    }
    const otherStories = stories.filter((item) => item.id !== story.id);
    const questions = [];
    const answers = [];
    for (let index = 0; index < 3; index += 1) {
      const firstOtherIndex = (story.id * 5 + index * 11) % otherStories.length;
      let secondOtherIndex = (firstOtherIndex + 17 + index) % otherStories.length;
      if (secondOtherIndex === firstOtherIndex) {
        secondOtherIndex = (secondOtherIndex + 1) % otherStories.length;
      }
      const correctText = shortenAnswer(story.frames[index === 2 ? 3 : index].text);
      const options = [
        correctText,
        shortenAnswer(otherStories[firstOtherIndex].frames[index].text),
        shortenAnswer(otherStories[secondOtherIndex].frames[(index + 1) % 4].text)
      ];
      const correctPosition = (story.id + index) % options.length;
      const correctOption = options[0];
      options.splice(0, 1);
      options.splice(correctPosition, 0, correctOption);
      const storyTitle = localization.title(story);
      questions.push(index === 0
        ? localization.format(ui.knowledgePrompt, { title: storyTitle })
        : index === 1
          ? localization.format(ui.knowledgePrompt2, { title: storyTitle })
          : localization.format(ui.knowledgePrompt3, { title: storyTitle }));
      answers.push({ options, answer: correctPosition });
    }
    return { questions, answers };
  }

  function makeApplicationQuestions(storyTitle) {
    const sharedChoices = [ui.appliedChoice, ui.ignoredChoice, ui.neglectChoice];
    const prompts = [
      localization.format(ui.applicationPrompt, { title: storyTitle }),
      ui.applicationPrompt2,
      ui.applicationPrompt3
    ];
    return {
      questions: prompts,
      answers: prompts.map((_, index) => {
        const options = [...sharedChoices];
        const correctPosition = index % options.length;
        const [correctOption] = options.splice(0, 1);
        options.splice(correctPosition, 0, correctOption);
        return { options, answer: correctPosition };
      })
    };
  }

  function createAttribution(story) {
    const attribution = document.querySelector('.attribution');
    attribution.replaceChildren();
    const heading = document.createElement('strong');
    heading.textContent = ui.sources;
    const languageLabel = story.id === 47
      ? ({ ar: 'العربية', en: 'English', es: 'español', fr: 'français' })[language]
      : ({ ar: 'العربية', en: 'Arabic', es: 'árabe', fr: 'arabe' })[language];
    attribution.append(heading, document.createTextNode(
      ` ${localization.format(ui.attributionSummary, { language: languageLabel, id: story.id })} `
    ));
    const sourceLink = document.createElement('a');
    sourceLink.href = story.sourceUrl;
    sourceLink.target = '_blank';
    sourceLink.rel = 'noopener noreferrer';
    sourceLink.textContent = ui.sourceText;
    attribution.append(sourceLink, document.createTextNode(' · '));
    attribution.append(document.createTextNode(ui.originalWork));
    const originalLink = document.createElement('a');
    originalLink.href = 'https://openbiblestories.org/';
    originalLink.target = '_blank';
    originalLink.rel = 'noopener noreferrer';
    originalLink.textContent = 'OpenBibleStories.org';
    attribution.append(originalLink, document.createTextNode(`. ${ui.derivedLicense}`));
    const textLicense = document.createElement('a');
    textLicense.href = 'https://creativecommons.org/licenses/by-sa/4.0/';
    textLicense.target = '_blank';
    textLicense.rel = 'noopener noreferrer';
    textLicense.textContent = 'CC BY-SA 4.0';
    attribution.append(textLicense, document.createTextNode(` · ${ui.illustrationLicense}`));
    const imageLicense = document.createElement('a');
    imageLicense.href = 'https://creativecommons.org/licenses/by-sa/3.0/';
    imageLicense.target = '_blank';
    imageLicense.rel = 'noopener noreferrer';
    imageLicense.textContent = 'CC BY-SA 3.0';
    attribution.append(imageLicense, document.createTextNode('.'));
    if (story.frames.some((frame) => frame.scriptureText) || story.id === 47) {
      const bibleLink = document.createElement('a');
      bibleLink.href = ui.bibleUrl;
      bibleLink.target = '_blank';
      bibleLink.rel = 'noopener noreferrer';
      bibleLink.textContent = ui.bibleTranslation;
      attribution.append(
        document.createTextNode(` · ${ui.bibleQuotes}`),
        bibleLink,
        document.createTextNode(ui.publicDomain)
      );
    }
  }

  function renderStory(story, stories) {
    const storyTitle = localization.title(story);
    const storyReference = localization.reference(story);
    const frames = story.frames.map((frame, index) => localization.localizedFrame(story, frame, index));
    document.title = `${ui.storyLesson} | ${storyTitle} | ${ui.brand}`;
    const homeButton = document.querySelector('.home-btn');
    const homeLabel = homeButton.querySelector('span:nth-child(2)');
    if (homeLabel) homeLabel.textContent = ui.home.replace(/^⌂\s*/, '');
    else homeButton.textContent = ui.home;
    homeButton.setAttribute('aria-label', ui.home);
    document.querySelector('.brand-name').textContent = ui.brand;
    document.querySelector('.brand-subtitle').textContent = ui.church;
    document.querySelector('.brand-logo').alt = ui.logoAlt;
    const breadcrumbs = document.querySelector('.breadcrumbs');
    breadcrumbs.setAttribute('aria-label', language === 'ar' ? 'مسار التنقل' : 'Breadcrumb');
    const breadcrumbItems = breadcrumbs.querySelectorAll('a, span[aria-current="page"]');
    [ui.home, ui.backStudies, ui.storyLesson, ui.storyList].forEach((label, index) => {
      if (breadcrumbItems[index]) breadcrumbItems[index].textContent = label;
    });
    document.querySelector('.hero .eyebrow').textContent = `${ui.storyLesson} · ${storyReference}`;
    byId('pageTitle').textContent = storyTitle;
    document.querySelector('.hero-copy').textContent =
      localization.format(ui.storyDescription, { title: storyTitle });
    document.querySelector('.hero-art img').src = frames[0].image;
    document.querySelector('.hero-art img').alt = localization.format(ui.storyImageAlt, { title: storyTitle });
    const facts = document.querySelector('.hero-facts');
    facts.replaceChildren();
    [
      ui.duration,
      ui.selectedFrames,
      ui.quizFact,
      ui.offlineFact
    ].forEach((label) => {
      const item = document.createElement('span');
      item.textContent = label;
      facts.appendChild(item);
    });

    const videoUrl = new URL('https://www.youtube.com/results');
    videoUrl.searchParams.set('search_query', `Open Bible Stories ${String(story.id).padStart(2, '0')} ${story.title}`);
    const videoPoster = document.querySelector('.video-poster');
    const videoLink = document.querySelector('.video-link');
    videoPoster.href = videoUrl.href;
    videoPoster.setAttribute('aria-label', localization.format(ui.videoAria, { title: storyTitle }));
    videoPoster.querySelector('img').src = frames[0].image;
    videoPoster.querySelector('img').alt = '';
    videoLink.href = videoUrl.href;
    videoLink.textContent = localization.format(ui.videoLink, { title: storyTitle });
    document.querySelector('.resource-panel h2').textContent = ui.videoHeading;
    document.querySelector('.resource-panel p').textContent = ui.videoDescription;
    document.querySelector('.video-note').textContent = ui.videoNote;
    document.querySelector('.offline-panel h2').textContent = ui.offlineHeading;
    document.querySelector('.offline-panel p').textContent = ui.offlineDescription;
    document.querySelector('.story-panel h2').textContent = storyTitle;
    document.querySelector('.story-gallery').setAttribute('aria-label', localization.format(ui.storyImageAlt, { title: storyTitle }));
    document.querySelector('.localized-story-note')?.remove();
    if (language !== 'ar' && story.id !== 47) {
      const notice = document.createElement('p');
      notice.className = 'localized-story-note';
      notice.textContent = ui.narrativeArabicNotice;
      document.querySelector('.story-panel .progress-track').after(notice);
    }
    document.querySelector('.story-panel .progress-track').setAttribute('aria-label', ui.progress);
    document.querySelector('.resource-column').setAttribute('aria-label', ui.videoHeading);
    byId('quizTitle').textContent = ui.knowledgeTitle;
    byId('applicationTitle').textContent = ui.applicationTitle;
    document.querySelector('#knowledgeQuiz .quiz-heading p').textContent = ui.chooseOne;
    document.querySelector('#applicationQuiz .quiz-heading p').textContent = ui.applicationIntro;
    byId('downloadLesson').textContent = ui.download;

    const frameCounter = byId('stepCount');
    const progressTrack = document.querySelector('.story-panel .progress-track');
    const progressFill = byId('storyProgress');
    const storyFrames = byId('storyFrames');
    const slideDots = byId('slideDots');
    const previousButton = byId('previousFrame');
    const nextButton = byId('nextFrame');
    const cards = [];
    let learningProgress = globalThis.HOPE_BIBLE_LEARNING_PROGRESS.get(story.id, frames.length);
    let activeFrame = learningProgress.frame;

    function saveLearningProgress() {
      learningProgress.frame = activeFrame;
      learningProgress.started = true;
      learningProgress.completed =
        activeFrame === frames.length - 1 &&
        Object.keys(learningProgress.knowledgeAnswers).length === 3 &&
        Object.keys(learningProgress.applicationAnswers).length === 3;
      if (globalThis.HOPE_BIBLE_LEARNING_PROGRESS.save(story.id, frames.length, learningProgress)) {
        globalThis.HOPE_BIBLE_LEARNING_PROGRESS.showCompletion(learningProgress.completed);
      }
    }

    storyFrames.replaceChildren();
    slideDots.replaceChildren();
    progressTrack.setAttribute('aria-valuemax', String(frames.length));

    function renderFrame(index) {
      activeFrame = index;
      frameCounter.textContent = localization.format(ui.frameCount, {
        current: numberFormat.format(index + 1),
        total: numberFormat.format(frames.length)
      });
      progressTrack.setAttribute('aria-valuenow', String(index + 1));
      progressFill.style.width = `${((index + 1) / frames.length) * 100}%`;
      previousButton.disabled = index === 0;
      nextButton.disabled = index === frames.length - 1;
      cards.forEach((card, cardIndex) => {
        if (cardIndex === index) card.setAttribute('aria-current', 'step');
        else card.removeAttribute('aria-current');
      });
      Array.from(slideDots.children).forEach((dot, dotIndex) => {
        if (dotIndex === index) dot.setAttribute('aria-current', 'step');
        else dot.removeAttribute('aria-current');
      });
      saveLearningProgress();
    }

    frames.forEach((frame, index) => {
      const card = document.createElement('article');
      card.className = 'story-frame';
      card.setAttribute('aria-label', localization.format(ui.frameLabel, {
        number: numberFormat.format(index + 1),
        title: frame.title
      }));
      const imageFrame = document.createElement('div');
      imageFrame.className = 'frame-image';
      const image = document.createElement('img');
      image.src = frame.image;
      image.alt = localization.format(ui.storyImageAlt, { title: storyTitle });
      image.loading = 'eager';
      const credit = document.createElement('span');
      credit.className = 'image-credit';
      credit.textContent = ui.artworkCredit;
      imageFrame.append(image, credit);
      const copy = document.createElement('div');
      copy.className = 'frame-copy';
      const reference = document.createElement(frame.book && frame.chapter ? 'a' : 'span');
      reference.className = 'scripture-ref';
      reference.textContent = frame.reference;
      if (frame.book && frame.chapter) {
        const query = new URLSearchParams({ book: frame.book, chapter: String(frame.chapter) });
        reference.href = `bible.html?${query}`;
      }
      const title = document.createElement('h3');
      title.textContent = frame.title;
      const description = document.createElement('p');
      description.textContent = frame.text;
      copy.append(reference, title, description);
      if (frame.scriptureText) {
        const quotation = document.createElement('blockquote');
        quotation.className = 'scripture-quote';
        const quoteLabel = document.createElement('strong');
        quoteLabel.textContent = ui.scriptureQuote;
        const quoteText = document.createElement('p');
        quoteText.textContent = frame.scriptureText;
        quotation.append(quoteLabel, quoteText);
        copy.appendChild(quotation);
      }
      card.append(imageFrame, copy);
      storyFrames.appendChild(card);
      cards.push(card);

      const dot = document.createElement('button');
      dot.className = 'slide-dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', localization.format(ui.showFrame, {
        number: numberFormat.format(index + 1),
        title: frame.title
      }));
      dot.addEventListener('click', () => renderFrame(index));
      slideDots.appendChild(dot);
    });
    previousButton.addEventListener('click', () => renderFrame(Math.max(0, activeFrame - 1)));
    nextButton.addEventListener('click', () => renderFrame(Math.min(frames.length - 1, activeFrame + 1)));
    renderFrame(activeFrame);

    const knowledge = makeKnowledgeQuestions(story, stories);
    configureQuiz(byId('knowledgeQuiz'), knowledge.questions, knowledge.answers, 'quizScore', 'knowledgeAnswers', () => learningProgress, saveLearningProgress);
    const application = makeApplicationQuestions(storyTitle);
    configureQuiz(byId('applicationQuiz'), application.questions, application.answers, 'applicationScore', 'applicationAnswers', () => learningProgress, saveLearningProgress);
    saveLearningProgress();
    createAttribution(story);
  }

  async function cacheStory(story) {
    const downloadButton = byId('downloadLesson');
    downloadButton.disabled = true;
    offlineStatus.textContent = ui.preparing;
    try {
      const platform = globalThis.Capacitor?.getPlatform?.();
      if (platform === 'ios' || platform === 'android') {
        offlineStatus.textContent = ui.appOffline;
        downloadButton.textContent = ui.availableOffline;
        return;
      }
      if (!('serviceWorker' in navigator) || location.protocol === 'file:') {
        throw new Error(ui.fileError);
      }
      const registration = await navigator.serviceWorker.register('service-worker.js');
      const readyRegistration = await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error(ui.readyTimeout)), 15000);
        navigator.serviceWorker.ready.then((ready) => {
          clearTimeout(timeout);
          resolve(ready);
        }, (error) => {
          clearTimeout(timeout);
          reject(error);
        });
      });
      const worker = readyRegistration.active || registration.active;
      if (!worker) throw new Error(ui.workerUnavailable);
      const channel = new MessageChannel();
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error(ui.saveTimeout)), 60000);
        channel.port1.onmessage = (event) => {
          const message = event.data;
          if (message.type === 'progress') {
            offlineStatus.textContent = localization.format(ui.saving, message);
          } else if (message.type === 'complete') {
            clearTimeout(timeout);
            resolve();
          } else if (message.type === 'error') {
            clearTimeout(timeout);
            reject(new Error(message.message || ui.saveFailed));
          }
        };
        worker.postMessage({ type: 'CACHE_OPEN_BIBLE_STORY', storyId: story.id }, [channel.port2]);
      });
      offlineStatus.textContent = ui.saved;
      downloadButton.textContent = ui.savedButton;
    } catch (error) {
      console.error('Unable to save the Open Bible Story for offline use.', error);
      offlineStatus.textContent = error.message || ui.saveFailed;
      downloadButton.disabled = false;
    }
  }

  fetch('assets/open-bible-stories.json')
    .then((response) => {
      if (!response.ok) throw new Error(`Story data returned HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      if (!Array.isArray(data.stories) || data.stories.length !== 50) {
        throw new Error('The story collection must contain exactly 50 stories.');
      }
      const story = data.stories.find((item) => item.id === storyId);
      if (!story) throw new Error(`Story ${storyId} is missing from the collection.`);
      renderStory(story, data.stories);
      byId('downloadLesson').addEventListener('click', () => cacheStory(story));
    })
    .catch((error) => {
      console.error('Unable to load the selected Open Bible Story.', error);
      offlineStatus.textContent = ui.loadError;
    });
})();
