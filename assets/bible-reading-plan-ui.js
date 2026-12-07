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
      scheduleEnded: 'انتهت مدة الخطة السنوية. سجّلت إكمال {count} يومًا من أصل 365.',
      markComplete: 'تممت قراءة اليوم', markAgain: 'إلغاء إكمال قراءة اليوم',
      completedCount: 'القراءات المكتملة: {count} من 365 (محفوظة على هذا الجهاز).',
      storageError: 'تعذر حفظ تقدم القراءة على هذا الجهاز. تحقق من مساحة التخزين.',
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
      scheduleEnded: 'The 365-day schedule has ended. You marked {count} of 365 reading days complete.',
      markComplete: "Mark today's reading complete", markAgain: "Undo today's completion",
      completedCount: 'Reading days completed: {count} of 365 (stored on this device).',
      storageError: 'Could not save reading progress on this device. Check available storage.',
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
      scheduleEnded: 'El plan de 365 días ha terminado. Marcaste {count} de 365 días de lectura como completados.',
      markComplete: 'Marcar como completada la lectura de hoy', markAgain: 'Deshacer el registro de hoy',
      completedCount: 'Días de lectura completados: {count} de 365 (guardados en este dispositivo).',
      storageError: 'No se pudo guardar el progreso en este dispositivo. Comprueba el espacio disponible.',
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
      scheduleEnded: 'Le programme de 365 jours est terminé. Vous avez validé {count} jours de lecture sur 365.',
      markComplete: 'Marquer la lecture du jour comme terminée', markAgain: 'Annuler la validation du jour',
      completedCount: 'Jours de lecture terminés : {count} sur 365 (enregistrés sur cet appareil).',
      storageError: 'Impossible d’enregistrer la progression sur cet appareil. Vérifiez l’espace disponible.',
      notificationTitle: 'Rappel quotidien', notificationDescription: 'Activez les notifications pour recevoir ensemble le verset du jour et la lecture prévue, une fois par jour à 9 h, heure de Sydney.',
      notificationButton: 'Activer le rappel quotidien de lecture', progress: 'Progression du plan de lecture'
    }
  }[language];

  const startStorageKey = 'hopeBibleAnnualReadingPlanStartDate';
  const completedDaysStorageKey = 'hopeBibleAnnualReadingPlanCompletedDaysV1';
  const startState = document.getElementById('startState');
  const activeState = document.getElementById('activeState');
  const completedState = document.getElementById('completedState');
  const planStatus = document.getElementById('planStatus');
  const chapterLinks = document.getElementById('chapterLinks');
  let completedDays = readCompletedDays();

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
    document.getElementById('markReadingCompleteButton').textContent = ui.markComplete;
    document.getElementById('notificationTitle').textContent = ui.notificationTitle;
    document.getElementById('notificationDescription').textContent = ui.notificationDescription;
    document.getElementById('readingPlanNotificationButton').textContent = ui.notificationButton;
    document.getElementById('planProgress').setAttribute('aria-label', ui.progress);
  }

  function readCompletedDays() {
    const raw = localStorage.getItem(completedDaysStorageKey);
    if (raw === null) return new Set();
    try {
      const saved = JSON.parse(raw);
      if (!Array.isArray(saved) || saved.some((day) => !Number.isInteger(day) || day < 1 || day > 365)) {
        throw new Error('Saved completed reading days are invalid.');
      }
      return new Set(saved);
    } catch (error) {
      console.error('Unable to read saved annual reading progress.', error);
      planStatus.textContent = ui.storageError;
      return new Set();
    }
  }

  function persistCompletedDays(days) {
    try {
      localStorage.setItem(completedDaysStorageKey, JSON.stringify([...days].sort((a, b) => a - b)));
      return true;
    } catch (error) {
      console.error('Unable to save annual reading progress.', error);
      planStatus.textContent = ui.storageError;
      return false;
    }
  }

  function renderDay(startDate) {
    const day = getPlanDay(startDate, localDateKey());
    startState.hidden = Boolean(startDate);
    activeState.hidden = !day;
    completedState.hidden = !startDate || Boolean(day);
    if (!day) {
      if (startDate) {
        document.getElementById('completedMessage').textContent =
          ui.scheduleEnded.replace('{count}', completedDays.size);
        document.getElementById('completedPlanProgress').textContent =
          ui.completedCount.replace('{count}', completedDays.size);
      }
      return;
    }

    const chapters = chaptersForDay(day);
    document.getElementById('dayLabel').textContent = ui.day.replace('{day}', day);
    document.getElementById('readingReference').textContent = formatReadingReferences(chapters, language);
    const progress = Math.round((completedDays.size / 365) * 100);
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('planProgress').setAttribute('aria-valuenow', String(completedDays.size));
    document.getElementById('completedReadingCount').textContent =
      ui.completedCount.replace('{count}', completedDays.size);
    const markButton = document.getElementById('markReadingCompleteButton');
    const todayComplete = completedDays.has(day);
    markButton.textContent = todayComplete ? ui.markAgain : ui.markComplete;
    markButton.setAttribute('aria-pressed', String(todayComplete));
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

  function startPlan(resetProgress) {
    const startDate = localDateKey();
    try {
      if (resetProgress) {
        localStorage.setItem(completedDaysStorageKey, '[]');
        completedDays = new Set();
      }
      localStorage.setItem(startStorageKey, startDate);
    } catch (error) {
      console.error('Unable to start the annual reading plan.', error);
      planStatus.textContent = ui.storageError;
      return;
    }
    planStatus.textContent = '';
    renderDay(startDate);
    window.dispatchEvent(new Event('hope-bible-reading-plan-changed'));
  }

  function toggleTodayComplete() {
    const startDate = readStartDate();
    const day = getPlanDay(startDate, localDateKey());
    if (!day) return;
    const next = new Set(completedDays);
    if (next.has(day)) next.delete(day);
    else next.add(day);
    if (!persistCompletedDays(next)) return;
    completedDays = next;
    planStatus.textContent = '';
    renderDay(startDate);
  }

  applyLanguage();
  const startDate = readStartDate();
  renderDay(startDate);
  document.getElementById('startPlanButton').addEventListener('click', () => startPlan(false));
  document.getElementById('restartPlanButton').addEventListener('click', () => startPlan(true));
  document.getElementById('markReadingCompleteButton').addEventListener('click', toggleTodayComplete);
})();
