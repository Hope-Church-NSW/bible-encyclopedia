(() => {
  const {
    chaptersForDay,
    formatReadingReferences,
    getPlanDay,
    isValidDateKey,
    localDateKey
  } = globalThis.HOPE_BIBLE_READING_PLAN;
  const language = ['ar', 'en', 'es', 'fr'].includes(document.documentElement.lang)
    ? document.documentElement.lang
    : 'ar';
  const ui = {
    ar: {
      back: '⌂ العودة إلى الكتاب المقدس', brand: 'موسوعة الكتاب المقدس',
      brandSubtitle: 'كنيسة رجاء الأمم سيدني',
      eyebrow: 'خطة يومية من التكوين إلى الرؤيا', title: 'اقرأ الكتاب المقدس في عام',
      description: 'اقرأ الكتاب المقدس بالترتيب المعتاد خلال 365 يومًا. تبدأ الخطة من اليوم الذي تفعّلها فيه، وتتضمن قراءة من ثلاثة إلى أربعة إصحاحات يوميًا.',
      plan: 'قراءة اليوم', start: 'ابدأ الآن', day: 'اليوم {day} من 365', chapterHint: 'اختر أي إصحاح لفتحه مباشرةً في الكتاب المقدس. ستبقى الخطة متاحة دون اتصال بعد تحميل ملفات التطبيق.',
      completed: 'أكملت خطة القراءة. يمكنك بدء سنة جديدة متى شئت.', restart: 'ابدأ سنة جديدة اليوم',
      notificationTitle: 'تذكير يومي', notificationDescription: 'فعّل الإشعارات لتصلك آية اليوم وقراءة الخطة المستحقة في رسالة واحدة كل يوم، الساعة 9 صباحًا بتوقيت سيدني.',
      notificationButton: 'تفعيل تذكير القراءة اليومية', progress: 'تقدم خطة القراءة'
    },
    en: {
      back: '⌂ Back to the Bible', brand: 'Bible Encyclopedia',
      brandSubtitle: 'Hope of the Nations Church Sydney',
      eyebrow: 'A daily journey from Genesis to Revelation', title: 'Read the Bible in a Year',
      description: 'Read the Bible in canonical order over 365 days. Your plan begins on the day you activate it, with three to four chapters each day.',
      plan: "Today's reading", start: 'Start now', day: 'Day {day} of 365', chapterHint: 'Open any chapter directly in the Bible. Your plan remains available offline after the app files are downloaded.',
      completed: 'You have completed the reading plan. You can start a new year whenever you are ready.', restart: 'Start a new year today',
      notificationTitle: 'Daily reminder', notificationDescription: "Enable notifications to receive the Verse of the Day and your assigned reading together once a day at 9:00 AM Sydney time.",
      notificationButton: 'Enable daily reading reminder', progress: 'Reading plan progress'
    },
    es: {
      back: '⌂ Volver a la Biblia', brand: 'Enciclopedia Bíblica',
      brandSubtitle: 'Iglesia Esperanza de las Naciones de Sídney',
      eyebrow: 'Un recorrido diario desde Génesis hasta Apocalipsis', title: 'Lee la Biblia en un año',
      description: 'Lee la Biblia en el orden habitual durante 365 días. El plan comienza el día que lo activas e incluye de tres a cuatro capítulos diarios.',
      plan: 'Lectura de hoy', start: 'Comenzar ahora', day: 'Día {day} de 365', chapterHint: 'Abre cualquier capítulo directamente en la Biblia. El plan estará disponible sin conexión después de descargar los archivos de la aplicación.',
      completed: 'Has completado el plan de lectura. Puedes comenzar un nuevo año cuando quieras.', restart: 'Comenzar un nuevo año hoy',
      notificationTitle: 'Recordatorio diario', notificationDescription: 'Activa las notificaciones para recibir juntos el versículo del día y la lectura asignada, una vez al día a las 9:00 a. m., hora de Sídney.',
      notificationButton: 'Activar recordatorio diario de lectura', progress: 'Progreso del plan de lectura'
    },
    fr: {
      back: '⌂ Retour à la Bible', brand: 'Encyclopédie biblique',
      brandSubtitle: 'Église Espoir des Nations de Sydney',
      eyebrow: 'Un parcours quotidien de la Genèse à l’Apocalypse', title: 'Lire la Bible en un an',
      description: 'Lisez la Bible dans l’ordre habituel en 365 jours. Le plan commence le jour de son activation et comprend trois à quatre chapitres par jour.',
      plan: 'Lecture du jour', start: 'Commencer maintenant', day: 'Jour {day} sur 365', chapterHint: 'Ouvrez chaque chapitre directement dans la Bible. Le plan reste disponible hors ligne après le téléchargement des fichiers de l’application.',
      completed: 'Vous avez terminé le plan de lecture. Vous pouvez commencer une nouvelle année quand vous le souhaitez.', restart: 'Commencer une nouvelle année aujourd’hui',
      notificationTitle: 'Rappel quotidien', notificationDescription: 'Activez les notifications pour recevoir ensemble le verset du jour et la lecture prévue, une fois par jour à 9 h, heure de Sydney.',
      notificationButton: 'Activer le rappel quotidien de lecture', progress: 'Progression du plan de lecture'
    }
  }[language];

  const startStorageKey = 'hopeBibleAnnualReadingPlanStartDate';
  const startState = document.getElementById('startState');
  const activeState = document.getElementById('activeState');
  const completedState = document.getElementById('completedState');
  const planStatus = document.getElementById('planStatus');
  const chapterLinks = document.getElementById('chapterLinks');

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function applyLanguage() {
    document.getElementById('backToBible').textContent = ui.back;
    document.getElementById('brandTitle').textContent = ui.brand;
    document.getElementById('brandSubtitle').textContent = ui.brandSubtitle;
    document.getElementById('eyebrow').textContent = ui.eyebrow;
    document.getElementById('pageTitle').textContent = ui.title;
    document.getElementById('pageDescription').textContent = ui.description;
    document.getElementById('planTitle').textContent = ui.plan;
    document.getElementById('startPlanButtonLabel').textContent = ui.start;
    document.getElementById('chapterHint').textContent = ui.chapterHint;
    document.getElementById('completedMessage').textContent = ui.completed;
    document.getElementById('restartPlanButton').textContent = ui.restart;
    document.getElementById('notificationTitle').textContent = ui.notificationTitle;
    document.getElementById('notificationDescription').textContent = ui.notificationDescription;
    document.getElementById('readingPlanNotificationButton').textContent = ui.notificationButton;
    document.getElementById('planProgress').setAttribute('aria-label', ui.progress);
  }

  function renderDay(startDate) {
    const day = getPlanDay(startDate, localDateKey());
    startState.hidden = Boolean(startDate);
    activeState.hidden = !day;
    completedState.hidden = !startDate || Boolean(day);
    if (!day) {
      if (startDate) planStatus.textContent = '';
      return;
    }

    const chapters = chaptersForDay(day);
    document.getElementById('dayLabel').textContent = ui.day.replace('{day}', day);
    document.getElementById('readingReference').textContent = formatReadingReferences(chapters, language);
    const progress = Math.round((day / 365) * 100);
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('planProgress').setAttribute('aria-valuenow', String(day));
    chapterLinks.innerHTML = chapters.map(({ book, chapter }) => {
      const query = new URLSearchParams({ book, chapter: String(chapter) });
      const label = formatReadingReferences([{ book, chapter }], language);
      return `<a class="chapter-link" href="bible.html?${query}">${escapeHtml(label)}</a>`;
    }).join('');
  }

  function readStartDate() {
    const value = localStorage.getItem(startStorageKey);
    if (value === null) return '';
    if (!isValidDateKey(value)) {
      console.error('The saved annual reading plan start date is invalid.');
      planStatus.textContent = 'تعذر قراءة تاريخ بدء الخطة المحفوظ. أعد تعيين بيانات الخطة من إعدادات التطبيق.';
      return '';
    }
    return value;
  }

  function startPlan() {
    const startDate = localDateKey();
    localStorage.setItem(startStorageKey, startDate);
    planStatus.textContent = '';
    renderDay(startDate);
    window.dispatchEvent(new Event('hope-bible-reading-plan-changed'));
  }

  applyLanguage();
  const startDate = readStartDate();
  renderDay(startDate);
  document.getElementById('startPlanButton').addEventListener('click', startPlan);
  document.getElementById('restartPlanButton').addEventListener('click', startPlan);
})();
