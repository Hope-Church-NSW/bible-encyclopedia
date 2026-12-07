(() => {
  const storageKey = 'hopeBibleStoryLearningProgressV1';
  const errors = {
    ar: 'تعذر حفظ تقدم القصة على هذا الجهاز. تحقق من مساحة التخزين.',
    en: 'Could not save story progress on this device. Check available storage.',
    es: 'No se pudo guardar el progreso de la historia en este dispositivo. Comprueba el espacio disponible.',
    fr: 'Impossible d’enregistrer la progression de l’histoire sur cet appareil. Vérifiez l’espace disponible.'
  };
  const completedLabels = {
    ar: 'اكتملت القصة والأسئلة.',
    en: 'Story and questions completed.',
    es: 'Historia y preguntas completadas.',
    fr: 'Histoire et questions terminées.'
  };

  function report(error) {
    console.error('Unable to access saved Bible story learning progress.', error);
    const status = document.getElementById('learningProgressStatus') || document.getElementById('catalogStatus');
    if (status) status.textContent = errors[document.documentElement.lang] || errors.en;
  }

  function showCompletion(completed) {
    const status = document.getElementById('learningProgressStatus');
    if (status) status.textContent = completed ? (completedLabels[document.documentElement.lang] || completedLabels.en) : '';
  }

  function normalizeAnswers(value) {
    const answers = Object.create(null);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return answers;
    Object.keys(value).forEach((question) => {
      const answer = value[question];
      if (/^[0-2]$/.test(question) && Number.isInteger(answer) && answer >= 0 && answer <= 2) {
        answers[question] = answer;
      }
    });
    return answers;
  }

  function normalizeStory(value, frameCount) {
    const story = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    return {
      frame: Number.isInteger(story.frame) && story.frame >= 0 && story.frame < frameCount ? story.frame : 0,
      knowledgeAnswers: normalizeAnswers(story.knowledgeAnswers),
      applicationAnswers: normalizeAnswers(story.applicationAnswers),
      started: story.started === true,
      completed: story.completed === true
    };
  }

  function readAll() {
    let raw;
    try {
      raw = localStorage.getItem(storageKey);
    } catch (error) {
      report(error);
      return null;
    }
    if (raw === null) return Object.create(null);
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Saved story learning progress has an invalid format.');
      }
      const progress = Object.create(null);
      Object.keys(parsed).forEach((id) => {
        if (/^(?:[1-9]|[1-4]\d|50)$/.test(id)) progress[id] = parsed[id];
      });
      return progress;
    } catch (error) {
      report(error);
      return null;
    }
  }

  function get(storyId, frameCount) {
    const all = readAll();
    return normalizeStory(all && all[String(storyId)], frameCount);
  }

  function save(storyId, frameCount, story) {
    const all = readAll();
    if (!all) return false;
    all[String(storyId)] = normalizeStory(story, frameCount);
    try {
      localStorage.setItem(storageKey, JSON.stringify(all));
      return true;
    } catch (error) {
      report(error);
      return false;
    }
  }

  globalThis.HOPE_BIBLE_LEARNING_PROGRESS = Object.freeze({ get, save, showCompletion, storageKey });
})();
