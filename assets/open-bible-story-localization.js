(() => {
  const supportedLanguages = ['ar', 'en', 'es', 'fr'];
  const language = supportedLanguages.includes(document.documentElement.lang)
    ? document.documentElement.lang
    : 'ar';

  const ui = {
    ar: {
      home: '⌂ الرئيسية', backStudies: '📚 الدراسات الكتابية', brand: 'موسوعة الكتاب المقدس',
      church: 'كنيسة رجاء الأمم سيدني', logoAlt: 'شعار كنيسة رجاء الأمم سيدني',
      catalogEyebrow: 'دراسة تطبيقية · ٥٠ قصة', catalogTitle: 'قصص الكتاب المقدس المصوّرة',
      catalogDescription: 'اختر قصة لقراءة لوحاتها المصوّرة، ثم اختبر معلوماتك وجرّب تطبيق الدرس. يمكن حفظ مواد كل قصة للعمل دون اتصال؛ أما الفيديو فيحتاج إلى الإنترنت.',
      searchPlaceholder: 'ابحث باسم القصة أو مرجعها', searchLabel: 'ابحث في القصص',
      storyNumber: 'القصة {number}', storyCount: '{visible} من {total} قصة',
      storyInProgress: 'قيد التقدم', storyCompleted: 'مكتملة',
      noResults: 'لا توجد قصة تطابق بحثك.', loading: 'جارٍ تحميل القصص…',
      catalogError: 'تعذر تحميل القصص. تحقق من اتصال التطبيق ثم حاول مجددًا.',
      storyList: 'قائمة القصص', sources: 'المصادر والترخيص:',
      catalogCredits: 'النصوص مختصرة ومترجمة إلى العربية من مجموعة القصص الأصلية، مع الإشارة إلى المصدر لكل قصة.',
      textSource: 'مصدر النصوص', originalSource: 'OpenBibleStories.org',
      adaptedLicense: 'وتُتاح الملخصات العربية المعدّلة بموجب الترخيص نفسه.',
      storyLesson: 'دراسة تطبيقية', storyDescription: 'تعرّف على قصة {title} في أربع لوحات مختارة، ثم أجب عن أسئلة تساعدك على تذكّر أحداثها وتطبيق رسالتها.',
      duration: '⏱ ٦ دقائق', selectedFrames: '🖼 ٤ لوحات مختارة',
      quizFact: '✓ ٣ أسئلة معرفة + ٣ أسئلة تطبيقية', offlineFact: '⬇ الدرس والرسوم يعملان دون اتصال',
      frameCount: 'اللوحة {current} من {total}', previous: 'السابق', next: 'التالي',
      chooseFrame: 'اختيار لوحة القصة', showFrame: 'عرض اللوحة {number}: {title}',
      frameLabel: 'اللوحة {number}: {title}', storyImageAlt: 'مشهد من قصة {title}',
      artworkCredit: 'رسوم Sweet Publishing · CC BY-SA 3.0', scriptureQuote: 'من الكتاب المقدس',
      videoHeading: 'شاهد القصة بالفيديو',
      videoDescription: 'يفتح البحث عن فيديو القصة في YouTube؛ يحتاج تشغيل الفيديو إلى اتصال بالإنترنت.',
      videoLink: '▶ البحث عن فيديو القصة ({title})',
      videoAria: 'ابحث عن فيديو قصة {title} على YouTube',
      videoNote: 'الفيديو يحتاج اتصالًا؛ النص والرسوم والأسئلة متاحة دون اتصال بعد حفظ الدرس.',
      offlineHeading: 'احفظ الدرس دون إنترنت',
      offlineDescription: 'احفظ صفحة هذه القصة ورسومها الأربع على هذا الجهاز لتعود إليها بلا اتصال.',
      download: '⬇ حفظ الدرس والرسوم', preparing: 'جارٍ تجهيز مواد الدرس...',
      appOffline: 'نص القصة ورسومها مضمّنة في التطبيق ومتاحة دون اتصال. الفيديو يحتاج إنترنت.',
      availableOffline: 'المواد متاحة دون اتصال', saving: 'جارٍ حفظ الموارد {completed} من {total}...',
      saved: 'تم حفظ نص القصة ورسومها وأسئلتها على هذا الجهاز. الفيديو يحتاج إنترنت.',
      savedButton: 'تم حفظ القصة ✓', saveFailed: 'تعذر حفظ القصة. تحقق من اتصال الإنترنت وحاول مجددًا.',
      fileError: 'يجب فتح الصفحة من الموقع أو التطبيق لحفظها دون اتصال.',
      readyTimeout: 'انتهت مهلة تفعيل خدمة الحفظ دون اتصال.',
      saveTimeout: 'انتهت مهلة حفظ مواد القصة.', workerUnavailable: 'خدمة الحفظ دون اتصال غير جاهزة.',
      loadError: 'تعذر تحميل القصة وموادها. ارجع إلى الفهرس وحاول مجددًا.',
      invalidStory: 'رقم القصة غير صحيح. اختر قصة من الفهرس.',
      attributionSummary: 'ملخّص {language} للقصة {id}، مع أسئلة أُعدّت لهذا الدرس.',
      sourceText: 'مصدر النص', originalWork: 'العمل الأصلي بواسطة unfoldingWord متاح على ',
      derivedLicense: 'النص المشتق مرخّص بموجب ', illustrationLicense: 'الرسوم © Sweet Publishing بموجب ',
      bibleQuotes: 'المقتطفات الكتابية من ', publicDomain: '، وهي من الملكية العامة.',
      bibleTranslation: 'الترجمة العربية فان دايك', bibleUrl: 'https://ebible.org/Scriptures/arb-vd_usfm.zip',
      knowledgeTitle: 'اختبر معلوماتك', applicationTitle: 'التطبيق العملي',
      chooseOne: 'اختر إجابة واحدة؛ ستظهر النتيجة فورًا.',
      applicationIntro: 'اختر التصرّف الأقرب لتطبيق ما تعلّمته في حياتك اليومية.',
      knowledgePrompt: 'أي عبارة تصف حدثًا من قصة «{title}»؟',
      knowledgePrompt2: 'أي وصف يطابق أحد مشاهد «{title}»؟',
      knowledgePrompt3: 'أي حدث تتذكره من قصة «{title}»؟',
      applicationPrompt: 'ما الاستجابة العملية المناسبة بعد قراءة «{title}»؟',
      applicationPrompt2: 'أي اختيار يبيّن أن القصة أثّرت في تصرّفك اليومي؟',
      applicationPrompt3: 'كيف تجعل ما تعلّمته من القصة ظاهرًا في حياتك؟',
      narrativeArabicNotice: '',
      appliedChoice: 'أحوّل ما تعلّمته إلى تصرّف عملي يوافق المحبة والحق.',
      ignoredChoice: 'أكتفي بسماع القصة دون أن أراجع سلوكي أو أطبّق ما تعلّمته.',
      neglectChoice: 'أتجاهل احتياج الآخرين عندما أستطيع أن أقدّم لهم المساعدة.',
      answered: 'أجبت عن {answered} من {total} · الصحيح {correct}',
      correct: 'إجابة صحيحة، أحسنت!',
      incorrect: 'ليست الإجابة الصحيحة. الإجابة الصحيحة: {answer}.',
      creationHeading: 'من النور إلى جنة عدن',
      creationIntro: 'رحلة قصيرة في قصة الخلق، تجمع بين الصور والشرح المبسّط وأسئلة تساعدك على تذكّر أهم الأفكار.',
      creationEyebrow: 'دراسة تطبيقية · سفر التكوين ١–٢',
      creationFrames: ['⏱ ٦ دقائق', '🖼 ٤ لوحات مختارة', '✓ ٣ أسئلة معرفة + ٣ أسئلة تطبيقية', '⬇ الدرس والرسوم يعملان دون اتصال'],
      creationFramesLabel: 'لوحات قصة الخلق الأربع', creationStoryTitle: 'قصة الخلق',
      progress: 'تقدّم القصة', creationVideoHeading: 'شاهد القصة بالفيديو',
      creationVideoDescription: 'مقطع القصة الأصلي من المصدر المفتوح. يفتح الفيديو في YouTube عند توفر اتصال بالإنترنت.',
      creationVideoAria: 'شاهد فيديو قصة الخلق على YouTube', watchVideo: '▶ مشاهدة فيديو القصة',
      creationVideoNote: 'الفيديو يحتاج اتصالًا؛ النص والرسوم والأسئلة متاحة دون اتصال بعد حفظ الدرس.',
      creationOfflineHeading: 'احفظ الدرس دون إنترنت',
      creationOfflineDescription: 'احفظ صفحة الدرس ورسومها على هذا الجهاز لتعود إليها بلا اتصال.',
      creationDownload: '⬇ حفظ الدرس والرسوم',
      creationKnowledge: [
        ['ماذا أمر الله في بداية الخلق؟', ['أن يكون نور', 'أن تُبنى سفينة', 'أن ينشق البحر']],
        ['ماذا صنع الله من تراب الأرض؟', ['سفينة لنوح', 'آدم، ونفخ فيه نسمة حياة', 'لوحي الشريعة']],
        ['ماذا فعل الله في اليوم السابع؟', ['خلق النجوم', 'خلق الحيوانات', 'باركه وجعله مقدسًا']]
      ],
      creationApplication: [
        ['كيف تطبّق مسؤولية الإنسان عن الخليقة؟', ['أهمل البيئة من حولي', 'أعتني بالخليقة وأحافظ عليها', 'أستخدم الموارد بلا مسؤولية']],
        ['كيف أستجيب لمبدأ الراحة في اليوم السابع؟', ['أخصّص وقتًا للراحة وشكر الله', 'أواصل العمل دون توقف', 'أتجاهل حاجتي للراحة']],
        ['كيف أُظهر تقديري لكرامة كل إنسان؟', ['أحكم على الناس بممتلكاتهم', 'أتعامل مع بعض الناس باستهانة', 'أعامل كل شخص باحترام وكرامة']]
      ],
      creationAttribution: 'هذا ملخّص عربي مبسّط ومعدّل للقصة ١ (تكوين ١–٢)، مع أسئلة أُعدّت لهذا الدرس، والنص المشتق متاح بموجب CC BY-SA 4.0.'
    },
    en: {
      home: '⌂ Home', backStudies: '📚 Bible Studies', brand: 'Bible Encyclopedia',
      church: 'Hope of the Nations Church Sydney', logoAlt: 'Hope of the Nations Church logo',
      catalogEyebrow: 'Applied Study · 50 Stories', catalogTitle: 'Illustrated Bible Stories',
      catalogDescription: 'Choose a story to explore its illustrated scenes, then test your knowledge and put the lesson into practice. Story materials can be saved for offline use; videos require an internet connection.',
      searchPlaceholder: 'Search by story title or reference', searchLabel: 'Search stories',
      storyNumber: 'Story {number}', storyCount: '{visible} of {total} stories',
      storyInProgress: 'In progress', storyCompleted: 'Completed',
      noResults: 'No stories match your search.', loading: 'Loading stories…',
      catalogError: 'Unable to load the stories. Check your connection and try again.',
      storyList: 'Story list', sources: 'Sources and licensing:',
      catalogCredits: 'Texts are adapted from the original story collection, with the source listed for each story.',
      textSource: 'Text source', originalSource: 'OpenBibleStories.org',
      adaptedLicense: 'The adapted summaries are available under the same license.',
      storyLesson: 'Applied Study', storyDescription: 'Explore “{title}” in four selected scenes, then answer questions to recall its events and apply its message.',
      duration: '⏱ 6 minutes', selectedFrames: '🖼 4 selected scenes',
      quizFact: '✓ 3 knowledge + 3 application questions', offlineFact: '⬇ Lesson and images work offline',
      frameCount: 'Scene {current} of {total}', previous: 'Previous', next: 'Next',
      chooseFrame: 'Choose a story scene', showFrame: 'Show scene {number}: {title}',
      frameLabel: 'Scene {number}: {title}', storyImageAlt: 'Scene from “{title}”',
      artworkCredit: 'Artwork by Sweet Publishing · CC BY-SA 3.0', scriptureQuote: 'From the Bible',
      videoHeading: 'Watch the story video',
      videoDescription: 'Search YouTube for a video of this story. Video playback requires an internet connection.',
      videoLink: '▶ Search for a video of “{title}”',
      videoAria: 'Search YouTube for a video of “{title}”',
      videoNote: 'Video requires internet; the text, images, and questions are available offline after saving the lesson.',
      offlineHeading: 'Save the lesson for offline use',
      offlineDescription: 'Save this story page and its four images on this device to read them offline.',
      download: '⬇ Save lesson and images', preparing: 'Preparing lesson materials…',
      appOffline: 'The story text and images are included in the app and available offline. Video requires internet.',
      availableOffline: 'Materials available offline', saving: 'Saving resources {completed} of {total}…',
      saved: 'The story text, images, and questions are saved on this device. Video requires internet.',
      savedButton: 'Story saved ✓', saveFailed: 'Unable to save the story. Check your connection and try again.',
      fileError: 'Open this page from the website or app to save it for offline use.',
      readyTimeout: 'Timed out while enabling offline storage.',
      saveTimeout: 'Timed out while saving story materials.', workerUnavailable: 'Offline storage is not ready.',
      loadError: 'Unable to load the story materials. Return to the catalog and try again.',
      invalidStory: 'Invalid story number. Choose a story from the catalog.',
      attributionSummary: '{language} summary of story {id}, with questions prepared for this lesson.',
      sourceText: 'Text source', originalWork: 'The original work by unfoldingWord is available at ',
      derivedLicense: 'The adapted text is licensed under ', illustrationLicense: 'Illustrations © Sweet Publishing under ',
      bibleQuotes: 'Scripture quotations are from ', publicDomain: '; this translation is in the public domain.',
      bibleTranslation: 'King James Version', bibleUrl: 'https://ebible.org/Scriptures/eng-kjv2006_vpl.zip',
      knowledgeTitle: 'Test your knowledge', applicationTitle: 'Put it into practice',
      chooseOne: 'Choose one answer; your result appears immediately.',
      applicationIntro: 'Choose the response that best applies what you learned to daily life.',
      knowledgePrompt: 'Which statement describes an event in “{title}”?',
      knowledgePrompt2: 'Which description matches one of the scenes in “{title}”?',
      knowledgePrompt3: 'Which event do you remember from “{title}”?',
      applicationPrompt: 'What is a practical response after reading “{title}”?',
      applicationPrompt2: 'Which choice shows the story has influenced your daily actions?',
      applicationPrompt3: 'How can you show what you learned from this story in your life?',
      narrativeArabicNotice: 'The story summary and knowledge quiz for this story are currently available in Arabic.',
      appliedChoice: 'I put what I learned into practice with love and integrity.',
      ignoredChoice: 'I only listen to the story without reflecting on or applying what I learned.',
      neglectChoice: 'I ignore others’ needs when I could help them.',
      answered: 'Answered {answered} of {total} · Correct {correct}',
      correct: 'Correct answer. Well done!',
      incorrect: 'Not quite. The correct answer is: {answer}.',
      creationHeading: 'From Light to the Garden of Eden',
      creationIntro: 'A brief journey through the creation story, with images, a simple explanation, and questions to help you remember its key ideas.',
      creationEyebrow: 'Applied Study · Genesis 1–2',
      creationFrames: ['⏱ 6 minutes', '🖼 4 selected scenes', '✓ 3 knowledge + 3 application questions', '⬇ Lesson and images work offline'],
      creationFramesLabel: 'The four scenes of the creation story', creationStoryTitle: 'The Creation Story',
      progress: 'Story progress', creationVideoHeading: 'Watch the story video',
      creationVideoDescription: 'The original story video from the open-source collection. It opens on YouTube when an internet connection is available.',
      creationVideoAria: 'Watch the creation story on YouTube', watchVideo: '▶ Watch the story video',
      creationVideoNote: 'Video requires internet; the text, images, and questions are available offline after saving the lesson.',
      creationOfflineHeading: 'Save the lesson for offline use',
      creationOfflineDescription: 'Save this lesson page and its images on this device to return to them offline.',
      creationDownload: '⬇ Save lesson and images',
      creationKnowledge: [
        ['What did God command at the beginning of creation?', ['Let there be light', 'Build an ark', 'Part the sea']],
        ['What did God form from the dust of the ground?', ['Noah’s ark', 'Adam, and breathed life into him', 'The stone tablets']],
        ['What did God do on the seventh day?', ['Created the stars', 'Created the animals', 'Blessed it and made it holy']]
      ],
      creationApplication: [
        ['How can you practice humanity’s responsibility for creation?', ['Neglect the environment around me', 'Care for creation and protect it', 'Use resources irresponsibly']],
        ['How can you respond to the principle of rest on the seventh day?', ['Set aside time to rest and thank God', 'Keep working without stopping', 'Ignore my need for rest']],
        ['How can you show respect for every person’s dignity?', ['Judge people by what they own', 'Treat some people carelessly', 'Treat everyone with respect and dignity']]
      ],
      creationAttribution: 'This is an adapted, simplified summary of story 1 (Genesis 1–2), with questions prepared for this lesson. The adapted text is available under CC BY-SA 4.0.'
    },
    es: {
      home: '⌂ Inicio', backStudies: '📚 Estudios bíblicos', brand: 'Enciclopedia Bíblica',
      church: 'Iglesia Esperanza de las Naciones de Sídney', logoAlt: 'Logotipo de la Iglesia Esperanza de las Naciones',
      catalogEyebrow: 'Estudio práctico · 50 historias', catalogTitle: 'Historias bíblicas ilustradas',
      catalogDescription: 'Elige una historia para explorar sus escenas ilustradas; después, comprueba lo que sabes y pon en práctica la enseñanza. Puedes guardar los materiales para usarlos sin conexión; los videos requieren internet.',
      searchPlaceholder: 'Buscar por título o referencia', searchLabel: 'Buscar historias',
      storyNumber: 'Historia {number}', storyCount: '{visible} de {total} historias',
      storyInProgress: 'En curso', storyCompleted: 'Completada',
      noResults: 'No hay historias que coincidan con la búsqueda.', loading: 'Cargando historias…',
      catalogError: 'No se pudieron cargar las historias. Comprueba la conexión e inténtalo de nuevo.',
      storyList: 'Lista de historias', sources: 'Fuentes y licencias:',
      catalogCredits: 'Los textos están adaptados de la colección original de historias; se indica la fuente de cada una.',
      textSource: 'Fuente del texto', originalSource: 'OpenBibleStories.org',
      adaptedLicense: 'Los resúmenes adaptados están disponibles bajo la misma licencia.',
      storyLesson: 'Estudio práctico', storyDescription: 'Explora «{title}» en cuatro escenas seleccionadas y responde preguntas para recordar sus acontecimientos y aplicar su enseñanza.',
      duration: '⏱ 6 minutos', selectedFrames: '🖼 4 escenas seleccionadas',
      quizFact: '✓ 3 preguntas de conocimiento + 3 de aplicación', offlineFact: '⬇ La lección y las imágenes funcionan sin conexión',
      frameCount: 'Escena {current} de {total}', previous: 'Anterior', next: 'Siguiente',
      chooseFrame: 'Elegir una escena', showFrame: 'Mostrar escena {number}: {title}',
      frameLabel: 'Escena {number}: {title}', storyImageAlt: 'Escena de «{title}»',
      artworkCredit: 'Ilustraciones de Sweet Publishing · CC BY-SA 3.0', scriptureQuote: 'De la Biblia',
      videoHeading: 'Ver el video de la historia',
      videoDescription: 'Busca en YouTube un video de esta historia. Para reproducirlo se necesita conexión a internet.',
      videoLink: '▶ Buscar un video de «{title}»',
      videoAria: 'Buscar en YouTube un video de «{title}»',
      videoNote: 'El video requiere internet; el texto, las imágenes y las preguntas estarán disponibles sin conexión al guardar la lección.',
      offlineHeading: 'Guardar la lección para usarla sin conexión',
      offlineDescription: 'Guarda esta página y sus cuatro imágenes en este dispositivo para consultarlas sin conexión.',
      download: '⬇ Guardar lección e imágenes', preparing: 'Preparando los materiales de la lección…',
      appOffline: 'El texto y las imágenes están incluidos en la aplicación y disponibles sin conexión. El video requiere internet.',
      availableOffline: 'Materiales disponibles sin conexión', saving: 'Guardando recursos: {completed} de {total}…',
      saved: 'El texto, las imágenes y las preguntas se guardaron en este dispositivo. El video requiere internet.',
      savedButton: 'Historia guardada ✓', saveFailed: 'No se pudo guardar la historia. Comprueba la conexión e inténtalo de nuevo.',
      fileError: 'Abre esta página desde el sitio web o la aplicación para guardarla sin conexión.',
      readyTimeout: 'Se agotó el tiempo al activar el almacenamiento sin conexión.',
      saveTimeout: 'Se agotó el tiempo al guardar los materiales.', workerUnavailable: 'El almacenamiento sin conexión no está listo.',
      loadError: 'No se pudieron cargar los materiales. Vuelve al catálogo e inténtalo de nuevo.',
      invalidStory: 'Número de historia no válido. Elige una del catálogo.',
      attributionSummary: 'Resumen en {language} de la historia {id}, con preguntas preparadas para esta lección.',
      sourceText: 'Fuente del texto', originalWork: 'La obra original de unfoldingWord está disponible en ',
      derivedLicense: 'El texto adaptado tiene licencia ', illustrationLicense: 'Ilustraciones © Sweet Publishing bajo ',
      bibleQuotes: 'Las citas bíblicas proceden de ', publicDomain: '; esta traducción es de dominio público.',
      bibleTranslation: 'Reina-Valera 1909', bibleUrl: 'https://ebible.org/Scriptures/spaRV1909_vpl.zip',
      knowledgeTitle: 'Comprueba lo que sabes', applicationTitle: 'Ponlo en práctica',
      chooseOne: 'Elige una respuesta; verás el resultado inmediatamente.',
      applicationIntro: 'Elige la respuesta que mejor aplica lo aprendido a la vida diaria.',
      knowledgePrompt: '¿Qué afirmación describe un hecho de «{title}»?',
      knowledgePrompt2: '¿Qué descripción corresponde a una escena de «{title}»?',
      knowledgePrompt3: '¿Qué acontecimiento recuerdas de «{title}»?',
      applicationPrompt: '¿Cuál es una respuesta práctica después de leer «{title}»?',
      applicationPrompt2: '¿Qué elección muestra que la historia influye en tu vida diaria?',
      applicationPrompt3: '¿Cómo puedes demostrar en tu vida lo que aprendiste?',
      narrativeArabicNotice: 'El resumen de la historia y el cuestionario de conocimientos están disponibles actualmente en árabe.',
      appliedChoice: 'Pongo en práctica lo aprendido con amor y rectitud.',
      ignoredChoice: 'Solo escucho la historia sin revisar mi conducta ni aplicar lo aprendido.',
      neglectChoice: 'Ignoro las necesidades de los demás cuando podría ayudarles.',
      answered: 'Respondidas {answered} de {total} · Correctas {correct}',
      correct: '¡Respuesta correcta, muy bien!',
      incorrect: 'No es correcto. La respuesta correcta es: {answer}.',
      creationHeading: 'De la luz al jardín del Edén',
      creationIntro: 'Un breve recorrido por la creación, con imágenes, una explicación sencilla y preguntas para recordar sus ideas principales.',
      creationEyebrow: 'Estudio práctico · Génesis 1–2',
      creationFrames: ['⏱ 6 minutos', '🖼 4 escenas seleccionadas', '✓ 3 preguntas de conocimiento + 3 de aplicación', '⬇ La lección y las imágenes funcionan sin conexión'],
      creationFramesLabel: 'Las cuatro escenas de la creación', creationStoryTitle: 'La creación',
      progress: 'Progreso de la historia', creationVideoHeading: 'Ver el video de la historia',
      creationVideoDescription: 'Video original de la colección de código abierto. Se abre en YouTube cuando hay conexión a internet.',
      creationVideoAria: 'Ver el video de la creación en YouTube', watchVideo: '▶ Ver el video de la historia',
      creationVideoNote: 'El video requiere internet; el texto, las imágenes y las preguntas estarán disponibles sin conexión al guardar la lección.',
      creationOfflineHeading: 'Guardar la lección para usarla sin conexión',
      creationOfflineDescription: 'Guarda esta página y sus imágenes en este dispositivo para consultarlas sin conexión.',
      creationDownload: '⬇ Guardar lección e imágenes',
      creationKnowledge: [
        ['¿Qué ordenó Dios al principio de la creación?', ['Que haya luz', 'Construir un arca', 'Abrir el mar']],
        ['¿Qué formó Dios del polvo de la tierra?', ['El arca de Noé', 'A Adán, y le dio aliento de vida', 'Las tablas de piedra']],
        ['¿Qué hizo Dios en el séptimo día?', ['Creó las estrellas', 'Creó los animales', 'Lo bendijo y lo santificó']]
      ],
      creationApplication: [
        ['¿Cómo puedes practicar la responsabilidad humana hacia la creación?', ['Descuidar el ambiente', 'Cuidar y proteger la creación', 'Usar los recursos sin responsabilidad']],
        ['¿Cómo respondes al principio del descanso en el séptimo día?', ['Apartar tiempo para descansar y dar gracias a Dios', 'Seguir trabajando sin parar', 'Ignorar mi necesidad de descansar']],
        ['¿Cómo muestras respeto por la dignidad de cada persona?', ['Juzgar a las personas por sus posesiones', 'Tratar a algunas personas con desprecio', 'Tratar a todos con respeto y dignidad']]
      ],
      creationAttribution: 'Resumen sencillo y adaptado de la historia 1 (Génesis 1–2), con preguntas preparadas para esta lección. El texto adaptado está disponible bajo CC BY-SA 4.0.'
    },
    fr: {
      home: '⌂ Accueil', backStudies: '📚 Études bibliques', brand: 'Encyclopédie biblique',
      church: 'Église Espoir des Nations de Sydney', logoAlt: 'Logo de l’Église Espoir des Nations',
      catalogEyebrow: 'Étude pratique · 50 récits', catalogTitle: 'Récits bibliques illustrés',
      catalogDescription: 'Choisissez un récit pour découvrir ses scènes illustrées, puis testez vos connaissances et mettez son enseignement en pratique. Les ressources peuvent être enregistrées pour une utilisation hors ligne ; les vidéos nécessitent une connexion Internet.',
      searchPlaceholder: 'Rechercher par titre ou référence', searchLabel: 'Rechercher des récits',
      storyNumber: 'Récit {number}', storyCount: '{visible} sur {total} récits',
      storyInProgress: 'En cours', storyCompleted: 'Terminé',
      noResults: 'Aucun récit ne correspond à votre recherche.', loading: 'Chargement des récits…',
      catalogError: 'Impossible de charger les récits. Vérifiez votre connexion et réessayez.',
      storyList: 'Liste des récits', sources: 'Sources et licences :',
      catalogCredits: 'Les textes sont adaptés du recueil original ; la source de chaque récit est indiquée.',
      textSource: 'Source du texte', originalSource: 'OpenBibleStories.org',
      adaptedLicense: 'Les résumés adaptés sont disponibles sous la même licence.',
      storyLesson: 'Étude pratique', storyDescription: 'Découvrez « {title} » en quatre scènes sélectionnées, puis répondez aux questions pour vous en rappeler et mettre son message en pratique.',
      duration: '⏱ 6 minutes', selectedFrames: '🖼 4 scènes choisies',
      quizFact: '✓ 3 questions de connaissance + 3 d’application', offlineFact: '⬇ Le cours et les images fonctionnent hors ligne',
      frameCount: 'Scène {current} sur {total}', previous: 'Précédent', next: 'Suivant',
      chooseFrame: 'Choisir une scène', showFrame: 'Afficher la scène {number} : {title}',
      frameLabel: 'Scène {number} : {title}', storyImageAlt: 'Scène de « {title} »',
      artworkCredit: 'Illustrations de Sweet Publishing · CC BY-SA 3.0', scriptureQuote: 'Extrait de la Bible',
      videoHeading: 'Voir la vidéo du récit',
      videoDescription: 'Rechercher une vidéo de ce récit sur YouTube. La lecture nécessite une connexion Internet.',
      videoLink: '▶ Rechercher une vidéo de « {title} »',
      videoAria: 'Rechercher une vidéo de « {title} » sur YouTube',
      videoNote: 'La vidéo nécessite Internet ; le texte, les images et les questions sont disponibles hors ligne après l’enregistrement du cours.',
      offlineHeading: 'Enregistrer le cours pour une utilisation hors ligne',
      offlineDescription: 'Enregistrez cette page et ses quatre images sur cet appareil pour les consulter hors ligne.',
      download: '⬇ Enregistrer le cours et les images', preparing: 'Préparation des ressources du cours…',
      appOffline: 'Le texte et les images du récit sont inclus dans l’application et disponibles hors ligne. La vidéo nécessite Internet.',
      availableOffline: 'Ressources disponibles hors ligne', saving: 'Enregistrement des ressources : {completed} sur {total}…',
      saved: 'Le texte, les images et les questions sont enregistrés sur cet appareil. La vidéo nécessite Internet.',
      savedButton: 'Récit enregistré ✓', saveFailed: 'Impossible d’enregistrer le récit. Vérifiez votre connexion et réessayez.',
      fileError: 'Ouvrez cette page depuis le site ou l’application pour l’enregistrer hors ligne.',
      readyTimeout: 'Délai dépassé lors de l’activation du stockage hors ligne.',
      saveTimeout: 'Délai dépassé lors de l’enregistrement des ressources.', workerUnavailable: 'Le stockage hors ligne n’est pas prêt.',
      loadError: 'Impossible de charger les ressources. Revenez au catalogue et réessayez.',
      invalidStory: 'Numéro de récit invalide. Choisissez un récit dans le catalogue.',
      attributionSummary: 'Résumé en {language} du récit {id}, avec des questions préparées pour ce cours.',
      sourceText: 'Source du texte', originalWork: 'L’œuvre originale d’unfoldingWord est disponible sur ',
      derivedLicense: 'Le texte adapté est sous licence ', illustrationLicense: 'Illustrations © Sweet Publishing sous ',
      bibleQuotes: 'Les citations bibliques proviennent de ', publicDomain: ' ; cette traduction appartient au domaine public.',
      bibleTranslation: 'Louis Segond 1910', bibleUrl: 'https://ebible.org/Scriptures/fraLSG_vpl.zip',
      knowledgeTitle: 'Testez vos connaissances', applicationTitle: 'Mise en pratique',
      chooseOne: 'Choisissez une réponse ; le résultat s’affiche immédiatement.',
      applicationIntro: 'Choisissez la réponse qui applique le mieux cet enseignement à la vie quotidienne.',
      knowledgePrompt: 'Quelle affirmation décrit un événement de « {title} » ?',
      knowledgePrompt2: 'Quelle description correspond à une scène de « {title} » ?',
      knowledgePrompt3: 'Quel événement retenez-vous de « {title} » ?',
      applicationPrompt: 'Quelle réponse pratique convient après la lecture de « {title} » ?',
      applicationPrompt2: 'Quel choix montre que ce récit influence votre quotidien ?',
      applicationPrompt3: 'Comment mettre en pratique dans votre vie ce que vous avez appris ?',
      narrativeArabicNotice: 'Le résumé du récit et le questionnaire de connaissances sont actuellement disponibles en arabe.',
      appliedChoice: 'Je mets en pratique ce que j’ai appris avec amour et intégrité.',
      ignoredChoice: 'J’écoute le récit sans réfléchir à mon comportement ni appliquer ce que j’ai appris.',
      neglectChoice: 'J’ignore les besoins des autres alors que je pourrais les aider.',
      answered: '{answered} réponses sur {total} · {correct} correctes',
      correct: 'Bonne réponse, bravo !',
      incorrect: 'Ce n’est pas la bonne réponse. La bonne réponse est : {answer}.',
      creationHeading: 'De la lumière au jardin d’Éden',
      creationIntro: 'Un court parcours dans le récit de la création, avec des images, une explication simple et des questions pour en retenir les idées essentielles.',
      creationEyebrow: 'Étude pratique · Genèse 1–2',
      creationFrames: ['⏱ 6 minutes', '🖼 4 scènes choisies', '✓ 3 questions de connaissance + 3 d’application', '⬇ Le cours et les images fonctionnent hors ligne'],
      creationFramesLabel: 'Les quatre scènes du récit de la création', creationStoryTitle: 'La création',
      progress: 'Progression du récit', creationVideoHeading: 'Voir la vidéo du récit',
      creationVideoDescription: 'Vidéo originale du recueil libre. Elle s’ouvre sur YouTube lorsqu’une connexion Internet est disponible.',
      creationVideoAria: 'Voir la vidéo de la création sur YouTube', watchVideo: '▶ Voir la vidéo du récit',
      creationVideoNote: 'La vidéo nécessite Internet ; le texte, les images et les questions sont disponibles hors ligne après l’enregistrement du cours.',
      creationOfflineHeading: 'Enregistrer le cours pour une utilisation hors ligne',
      creationOfflineDescription: 'Enregistrez cette page et ses images sur cet appareil pour les consulter hors ligne.',
      creationDownload: '⬇ Enregistrer le cours et les images',
      creationKnowledge: [
        ['Qu’est-ce que Dieu a ordonné au début de la création ?', ['Que la lumière soit', 'De construire une arche', 'De fendre la mer']],
        ['Qu’est-ce que Dieu a formé avec la poussière du sol ?', ['L’arche de Noé', 'Adam, puis il lui a donné le souffle de vie', 'Les tables de la loi']],
        ['Qu’a fait Dieu le septième jour ?', ['Il a créé les étoiles', 'Il a créé les animaux', 'Il l’a béni et sanctifié']]
      ],
      creationApplication: [
        ['Comment exercer la responsabilité de l’humanité envers la création ?', ['Négliger l’environnement', 'Prendre soin de la création et la protéger', 'Utiliser les ressources sans responsabilité']],
        ['Comment répondre au principe du repos du septième jour ?', ['Réserver du temps au repos et à la gratitude envers Dieu', 'Continuer à travailler sans arrêt', 'Ignorer mon besoin de repos']],
        ['Comment respecter la dignité de chaque personne ?', ['Juger les gens selon leurs biens', 'Traiter certaines personnes avec mépris', 'Traiter chacun avec respect et dignité']]
      ],
      creationAttribution: 'Résumé simplifié et adapté du récit 1 (Genèse 1–2), avec des questions préparées pour ce cours. Le texte adapté est disponible sous CC BY-SA 4.0.'
    }
  };

  const storyTitles = {
    es: [
      'La creación', 'El pecado entra en el mundo', 'El diluvio', 'El pacto de Dios con Abraham',
      'El hijo prometido', 'Dios provee para Isaac', 'Dios bendice a Jacob', 'Dios salva a José y a su familia',
      'Dios llama a Moisés', 'Las diez plagas', 'La Pascua', 'El éxodo',
      'El pacto de Dios con Israel', 'La travesía por el desierto', 'La tierra prometida', 'Los libertadores',
      'El pacto de Dios con David', 'El reino dividido', 'Los profetas', 'El exilio y el regreso',
      'Dios promete al Mesías', 'El nacimiento de Juan', 'El nacimiento de Jesús', 'Juan bautiza a Jesús',
      'Satanás tienta a Jesús', 'Jesús comienza su ministerio', 'La historia del buen samaritano',
      'El joven rico', 'La parábola del siervo que no perdonó', 'Jesús alimenta a miles de personas',
      'Jesús camina sobre el agua', 'Jesús sana a un endemoniado y a una mujer enferma',
      'La parábola del sembrador', 'Jesús enseña otras parábolas', 'La parábola del padre compasivo',
      'La transfiguración', 'Jesús resucita a Lázaro', 'Jesús es traicionado', 'El juicio de Jesús',
      'La crucifixión de Jesús', 'Dios resucita a Jesús', 'Jesús vuelve al cielo', 'Comienza la iglesia',
      'Pedro y Juan sanan a un mendigo', 'Esteban y Felipe', 'Saulo sigue a Jesús',
      'Pablo y Silas en Filipos', 'Jesús es el Mesías prometido', 'El nuevo pacto de Dios', 'El regreso de Jesús'
    ],
    fr: [
      'La création', 'Le péché entre dans le monde', 'Le déluge', 'L’alliance de Dieu avec Abraham',
      'Le fils de la promesse', 'Dieu pourvoit à Isaac', 'Dieu bénit Jacob', 'Dieu sauve Joseph et sa famille',
      'Dieu appelle Moïse', 'Les dix plaies', 'La Pâque', 'L’Exode',
      'L’alliance de Dieu avec Israël', 'La marche dans le désert', 'La Terre promise', 'Les libérateurs',
      'L’alliance de Dieu avec David', 'Le royaume divisé', 'Les prophètes', 'L’exil et le retour',
      'Dieu promet le Messie', 'La naissance de Jean', 'La naissance de Jésus', 'Jean baptise Jésus',
      'Satan tente Jésus', 'Jésus commence son ministère', 'L’histoire du bon Samaritain',
      'Le jeune homme riche', 'La parabole du serviteur impitoyable', 'Jésus nourrit des milliers de personnes',
      'Jésus marche sur l’eau', 'Jésus guérit un homme possédé et une femme malade',
      'La parabole du semeur', 'Jésus enseigne d’autres paraboles', 'La parabole du père compatissant',
      'La transfiguration', 'Jésus ressuscite Lazare', 'Jésus est livré', 'Le procès de Jésus',
      'La crucifixion de Jésus', 'Dieu ressuscite Jésus', 'Jésus retourne au ciel', 'L’Église commence',
      'Pierre et Jean guérissent un mendiant', 'Étienne et Philippe', 'Saul devient disciple de Jésus',
      'Paul et Silas à Philippes', 'Jésus est le Messie promis', 'La nouvelle alliance de Dieu', 'Le retour de Jésus'
    ]
  };

  const acts16 = {
    en: [
      'And from thence to Philippi, which is the chief city of that part of Macedonia, [and] a colony: and we were in that city abiding certain days. ¶ And a certain woman named Lydia, a seller of purple, of the city of Thyatira, which worshipped God, heard [us]: whose heart the Lord opened, that she attended unto the things which were spoken of Paul.',
      'And this did she many days. But Paul, being grieved, turned and said to the spirit, I command thee in the name of Jesus Christ to come out of her. And he came out the same hour.',
      '¶ And at midnight Paul and Silas prayed, and sang praises unto God: and the prisoners heard them. And they said, Believe on the Lord Jesus Christ, and thou shalt be saved, and thy house.',
      'And they went out of the prison, and entered into [the house of] Lydia: and when they had seen the brethren, they comforted them, and departed.'
    ],
    es: [
      'Y de allí á Filipos, que es la primera ciudad de la parte de Macedonia, [y] una colonia; y estuvimos en aquella ciudad algunos días. Entonces una mujer llamada Lidia, que vendía púrpura en la ciudad de Tiatira, temerosa de Dios, estaba oyendo; el corazón de la cual abrió el Señor para que estuviese atenta á lo que Pablo decía.',
      'Y esto hacía por muchos días; mas desagradando á Pablo, se volvió y dijo al espíritu: Te mando en el nombre de Jesucristo, que salgas de ella. Y salió en la misma hora.',
      'Mas á media noche, orando Pablo y Silas, cantaban himnos á Dios: y los que estaban presos los oían. Y ellos dijeron: Cree en el Señor Jesucristo, y serás salvo tú, y tu casa.',
      'Entonces salidos de la cárcel, entraron en [casa de] Lidia; y habiendo visto á los hermanos, los consolaron, y se salieron.'
    ],
    fr: [
      'De là nous allâmes à Philippes, qui est la première ville d’un district de Macédoine, et une colonie. Nous passâmes quelques jours dans cette ville. L’une d’elles, nommée Lydie, marchande de pourpre, de la ville de Thyatire, était une femme craignant Dieu, et elle écoutait. Le Seigneur lui ouvrit le cœur, pour qu’elle fût attentive à ce que disait Paul.',
      'Elle fit cela pendant plusieurs jours. Paul fatigué se retourna, et dit à l’esprit: Je t’ordonne, au nom de Jésus-Christ, de sortir d’elle. Et il sortit à l’heure même.',
      'Vers le milieu de la nuit, Paul et Silas priaient et chantaient les louanges de Dieu, et les prisonniers les entendaient. Paul et Silas répondirent: Crois au Seigneur Jésus, et tu seras sauvé, toi et ta famille.',
      'Quand ils furent sortis de la prison, ils entrèrent chez Lydie, et, après avoir vu et exhorté les frères, ils partirent.'
    ]
  };

  const paulAndSilas = {
    en: {
      frames: [
        ['Lydia Believes', 'Acts 16:11–15', 'Paul and Silas traveled to Philippi. On the Sabbath, they went to the riverside, where women gathered for prayer. The Lord opened Lydia’s heart to Paul’s message, and she and her household were baptized.'],
        ['The Slave Girl Is Set Free', 'Acts 16:16–24', 'A slave girl with a spirit of divination followed Paul and Silas. Paul commanded the spirit in the name of Jesus Christ to leave her, and it did. Her owners seized the apostles and brought them before the authorities.'],
        ['The Jailer Believes', 'Acts 16:25–34', 'At midnight Paul and Silas prayed and sang hymns while the prisoners listened. An earthquake opened the prison doors and loosened the chains. The jailer and his household believed in the Lord Jesus and were baptized.'],
        ['Paul and Silas Leave Philippi', 'Acts 16:35–40', 'The magistrates ordered their release. Paul insisted they come publicly because they had been beaten as Roman citizens without trial. They visited Lydia, encouraged the believers, and then left.']
      ]
    },
    es: {
      frames: [
        ['Lidia cree', 'Hechos 16:11–15', 'Pablo y Silas viajaron a Filipos. En sábado fueron junto al río, donde algunas mujeres se reunían para orar. El Señor abrió el corazón de Lidia al mensaje de Pablo, y ella y los de su casa fueron bautizados.'],
        ['La esclava queda libre', 'Hechos 16:16–24', 'Una esclava con un espíritu de adivinación seguía a Pablo y Silas. Pablo ordenó al espíritu, en el nombre de Jesucristo, que saliera de ella, y salió. Sus amos apresaron a los apóstoles y los llevaron ante las autoridades.'],
        ['El carcelero cree', 'Hechos 16:25–34', 'A medianoche, Pablo y Silas oraban y cantaban himnos mientras los presos los escuchaban. Un terremoto abrió las puertas de la cárcel y soltó las cadenas. El carcelero y los de su casa creyeron en el Señor Jesús y fueron bautizados.'],
        ['Pablo y Silas salen de Filipos', 'Hechos 16:35–40', 'Los magistrados ordenaron que los soltaran. Pablo exigió que los oficiales los acompañaran públicamente, pues los habían azotado sin juicio a pesar de ser ciudadanos romanos. Visitaron a Lidia, animaron a los creyentes y se marcharon.']
      ]
    },
    fr: {
      frames: [
        ['Lydie croit', 'Actes 16:11–15', 'Paul et Silas se rendirent à Philippes. Le jour du sabbat, ils allèrent au bord de la rivière, où des femmes se réunissaient pour prier. Le Seigneur ouvrit le cœur de Lydie au message de Paul, et elle ainsi que sa famille furent baptisées.'],
        ['La servante est libérée', 'Actes 16:16–24', 'Une servante qui avait un esprit de divination suivait Paul et Silas. Paul ordonna à l’esprit, au nom de Jésus-Christ, de sortir d’elle, et il sortit. Ses maîtres s’emparèrent des apôtres et les conduisirent devant les autorités.'],
        ['Le geôlier croit', 'Actes 16:25–34', 'Vers minuit, Paul et Silas priaient et chantaient des louanges, tandis que les prisonniers les écoutaient. Un tremblement de terre ouvrit les portes de la prison et détacha les chaînes. Le geôlier et toute sa famille crurent au Seigneur Jésus et furent baptisés.'],
        ['Paul et Silas quittent Philippes', 'Actes 16:35–40', 'Les magistrats ordonnèrent leur libération. Paul exigea que les magistrats viennent eux-mêmes les libérer publiquement, car ils avaient été battus sans procès malgré leur citoyenneté romaine. Ils rendirent visite à Lydie, encouragèrent les croyants, puis partirent.']
      ]
    }
  };

  const creationFrames = {
    en: [
      ['Light Begins', 'Genesis 1:3–5', 'At the beginning, God commanded light to appear and separated it from darkness. The story presents creation as an ordered work that begins with God’s word.', 'God creates light and separates it from darkness'],
      ['Lights in the Sky', 'Genesis 1:14–18', 'God placed lights in the sky to shine on the earth, distinguish day from night, and mark the seasons.', 'The sun, moon, and stars in the sky'],
      ['Adam in the Garden', 'Genesis 2:7–15', 'God formed Adam from the dust of the ground and breathed life into him. Then God placed him in a garden to live in and care for it.', 'Adam in the garden God prepared'],
      ['The Seventh Day', 'Genesis 2:1–3', 'After completing the work of creation, God blessed the seventh day and made it holy. The story concludes with a time of rest.', 'Creation completed and the seventh day blessed']
    ],
    es: [
      ['Aparece la luz', 'Génesis 1:3–5', 'Al principio, Dios ordenó que hubiera luz y la separó de las tinieblas. El relato presenta la creación como una obra ordenada que comienza con la palabra de Dios.', 'Dios crea la luz y la separa de las tinieblas'],
      ['Luces en el cielo', 'Génesis 1:14–18', 'Dios puso lumbreras en el cielo para alumbrar la tierra, distinguir el día de la noche y señalar las estaciones.', 'El sol, la luna y las estrellas en el cielo'],
      ['Adán en el jardín', 'Génesis 2:7–15', 'Dios formó a Adán del polvo de la tierra y sopló en él aliento de vida. Después lo puso en un jardín para vivir allí y cuidarlo.', 'Adán en el jardín que Dios preparó'],
      ['El séptimo día', 'Génesis 2:1–3', 'Después de terminar la creación, Dios bendijo el séptimo día y lo santificó. El relato concluye con un tiempo de descanso.', 'La creación terminada y el séptimo día bendecido']
    ],
    fr: [
      ['La lumière apparaît', 'Genèse 1:3–5', 'Au commencement, Dieu ordonna que la lumière paraisse et la sépara des ténèbres. Le récit présente la création comme une œuvre ordonnée, commencée par la parole de Dieu.', 'Dieu crée la lumière et la sépare des ténèbres'],
      ['Des luminaires dans le ciel', 'Genèse 1:14–18', 'Dieu plaça des luminaires dans le ciel pour éclairer la terre, distinguer le jour de la nuit et marquer les saisons.', 'Le soleil, la lune et les étoiles dans le ciel'],
      ['Adam dans le jardin', 'Genèse 2:7–15', 'Dieu forma Adam de la poussière du sol et lui insuffla le souffle de vie. Il le plaça ensuite dans un jardin pour y vivre et en prendre soin.', 'Adam dans le jardin préparé par Dieu'],
      ['Le septième jour', 'Genèse 2:1–3', 'Après avoir achevé l’œuvre de la création, Dieu bénit le septième jour et le sanctifia. Le récit se termine par un temps de repos.', 'La création achevée et le septième jour béni']
    ]
  };

  const story47Questions = {
    en: [
      ['Where did Paul and Silas travel?', ['Philippi', 'Athens', 'Corinth'], 0],
      ['Whose heart did the Lord open to Paul’s message?', ['Lydia’s', 'Martha’s', 'Priscilla’s'], 0],
      ['What happened during the earthquake?', ['The prison doors opened and the chains came loose', 'The prison filled with water', 'Paul and Silas left before the jailer woke'], 0]
    ],
    es: [
      ['¿A qué ciudad viajaron Pablo y Silas?', ['Filipos', 'Atenas', 'Corinto'], 0],
      ['¿A quién le abrió el Señor el corazón al mensaje de Pablo?', ['A Lidia', 'A Marta', 'A Priscila'], 0],
      ['¿Qué ocurrió durante el terremoto?', ['Se abrieron las puertas y se soltaron las cadenas', 'La cárcel se llenó de agua', 'Pablo y Silas se fueron antes de que despertara el carcelero'], 0]
    ],
    fr: [
      ['Dans quelle ville Paul et Silas se sont-ils rendus ?', ['Philippes', 'Athènes', 'Corinthe'], 0],
      ['À qui le Seigneur a-t-il ouvert le cœur au message de Paul ?', ['À Lydie', 'À Marthe', 'À Priscille'], 0],
      ['Que s’est-il passé pendant le tremblement de terre ?', ['Les portes s’ouvrirent et les chaînes se détachèrent', 'La prison fut inondée', 'Paul et Silas partirent avant le réveil du geôlier'], 0]
    ]
  };

  function format(template, values = {}) {
    return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));
  }

  function localizeReference(reference, locale) {
    if (locale === 'ar') return reference;
    const books = globalThis.HOPE_BIBLE_READING_PLAN?.BIBLE_BOOKS;
    if (!Array.isArray(books)) return reference;
    return books
      .slice()
      .sort((left, right) => right.names.en.length - left.names.en.length)
      .reduce((result, book) => {
        const escaped = book.names.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return result.replace(new RegExp(`(^|[^A-Za-z])${escaped}(?=\\s|$)`, 'g'), (_, prefix) => `${prefix}${book.names[locale]}`);
      }, reference);
  }

  function title(story, locale = language) {
    if (locale === 'ar') return story.titleAr;
    if (locale === 'en') return story.title;
    return storyTitles[locale]?.[story.id - 1] || story.title;
  }

  function reference(story, locale = language) {
    return localizeReference(story.reference, locale);
  }

  function localizedFrame(story, frame, index, locale = language) {
    if (story.id === 47 && locale !== 'ar') {
      const localized = paulAndSilas[locale]?.frames[index];
      if (localized) {
        return {
          ...frame,
          title: localized[0],
          reference: localized[1],
          text: localized[2],
          scriptureText: acts16[locale][index]
        };
      }
    }
    return {
      ...frame,
      reference: frame.reference || frame.referenceAr || reference(story, locale),
      scriptureText: locale === 'ar' ? frame.scriptureText : ''
    };
  }

  function updateText(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  }

  function updateAttributes(selector, attributes) {
    const element = document.querySelector(selector);
    if (!element) return;
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  }

  function applyCreationLesson() {
    if (language === 'ar') return;
    const text = ui[language];
    document.title = `${text.creationHeading} | ${text.brand}`;
    const homeButton = document.querySelector('.home-btn');
    const homeLabel = homeButton?.querySelector('span:nth-child(2)');
    if (homeLabel) homeLabel.textContent = text.home.replace(/^⌂\s*/, '');
    updateAttributes('.home-btn', { title: text.home, 'aria-label': text.home });
    updateText('.studies-btn', text.backStudies);
    updateAttributes('.studies-btn', { title: text.backStudies, 'aria-label': text.backStudies });
    updateText('.brand-name', text.brand);
    updateText('.brand-subtitle', text.church);
    updateAttributes('.brand-logo', { alt: text.logoAlt });
    updateText('.hero .eyebrow', text.creationEyebrow);
    updateText('.hero h1', text.creationHeading);
    updateText('.hero-copy', text.creationIntro);
    document.querySelectorAll('.hero-facts span').forEach((item, index) => {
      item.textContent = text.creationFrames[index];
    });
    const breadcrumb = document.querySelector('.breadcrumbs');
    if (breadcrumb) {
      breadcrumb.setAttribute('aria-label', 'Breadcrumb');
      const items = breadcrumb.querySelectorAll('a, span[aria-current="page"]');
      [text.home, text.backStudies, text.storyLesson, text.catalogTitle].forEach((label, index) => {
        if (items[index]) items[index].textContent = label;
      });
    }
    updateText('.story-panel h2', text.creationStoryTitle);
    updateAttributes('.progress-track', { 'aria-label': text.progress });
    updateAttributes('.story-gallery', { 'aria-label': text.creationFramesLabel });
    updateText('#previousFrame', text.previous);
    updateText('#nextFrame', text.next);
    updateAttributes('#slideDots', { 'aria-label': text.chooseFrame });
    updateText('.resource-column .resource-panel h2', text.creationVideoHeading);
    const resourcePanels = document.querySelectorAll('.resource-panel');
    if (resourcePanels[0]) resourcePanels[0].querySelector('p').textContent = text.creationVideoDescription;
    updateAttributes('.video-poster', { 'aria-label': text.creationVideoAria });
    updateAttributes('.video-poster img', { alt: '' });
    updateText('.video-link', text.watchVideo);
    const videoNote = document.querySelector('.video-note');
    if (videoNote) videoNote.textContent = text.creationVideoNote;
    if (resourcePanels[1]) {
      resourcePanels[1].querySelector('h2').textContent = text.creationOfflineHeading;
      resourcePanels[1].querySelector('p').textContent = text.creationOfflineDescription;
    }
    updateText('#downloadLesson', text.creationDownload);
    updateText('#quizTitle', text.knowledgeTitle);
    updateText('#knowledgeQuiz .quiz-heading p', text.chooseOne);
    updateText('#applicationTitle', text.applicationTitle);
    updateText('#applicationQuiz .quiz-heading p', text.applicationIntro);
    [
      ['#knowledgeQuiz', text.creationKnowledge],
      ['#applicationQuiz', text.creationApplication]
    ].forEach(([selector, questions]) => {
      const cards = document.querySelectorAll(`${selector} .question-card`);
      cards.forEach((card, index) => {
        const question = questions[index];
        if (!question) return;
        card.querySelector('h3').textContent = `${index + 1}. ${question[0]}`;
        card.querySelectorAll('.answer-button').forEach((button, answerIndex) => {
          button.textContent = question[1][answerIndex];
        });
      });
    });
    const attribution = document.querySelector('.attribution');
    if (attribution) {
      const heading = attribution.querySelector('strong');
      if (heading) heading.textContent = text.sources;
      const firstLink = attribution.querySelector('a');
      if (firstLink?.previousSibling) firstLink.previousSibling.textContent = ` ${text.creationAttribution} `;
      if (firstLink) firstLink.textContent = text.textSource;
    }
    updateAttributes('.hero-art img', {
      alt: text.storyImageAlt.replace('{title}', text.creationStoryTitle)
    });
    updateText('#quizScore', format(text.answered, { answered: 0, total: 3, correct: 0 }));
    updateText('#applicationScore', format(text.answered, { answered: 0, total: 3, correct: 0 }));
  }

  function applyCatalog() {
    if (language === 'ar') return;
    const text = ui[language];
    document.title = `${text.catalogTitle} | ${text.storyLesson}`;
    updateText('.back-link', text.backStudies);
    updateText('.home-link', text.home);
    updateAttributes('.home-link', { title: text.home, 'aria-label': text.home });
    updateText('.brand-title', text.brand);
    updateText('.brand-subtitle', text.church);
    updateAttributes('.brand img', { alt: text.logoAlt });
    updateText('.hero .eyebrow', text.catalogEyebrow);
    updateText('.hero h1', text.catalogTitle);
    updateText('.hero p', text.catalogDescription);
    updateAttributes('#storySearch', { placeholder: text.searchPlaceholder, 'aria-label': text.searchLabel });
    updateAttributes('#storyGrid', { 'aria-label': text.storyList });
    const attribution = document.querySelector('.attribution');
    if (!attribution) return;
    const links = Array.from(attribution.querySelectorAll('a'));
    attribution.replaceChildren();
    const heading = document.createElement('strong');
    heading.textContent = text.sources;
    attribution.append(heading, document.createTextNode(` ${text.catalogCredits} `));
    if (links[0]) {
      links[0].textContent = text.textSource;
      attribution.append(links[0], document.createTextNode(' · '));
    }
    attribution.append(document.createTextNode(`${text.originalWork} `));
    if (links[1]) {
      links[1].textContent = text.originalSource;
      attribution.append(links[1], document.createTextNode('. '));
    }
    attribution.append(document.createTextNode(`${text.derivedLicense} `));
    if (links[2]) {
      links[2].textContent = 'CC BY-SA 4.0';
      attribution.append(links[2], document.createTextNode(`; ${text.adaptedLicense} `));
    }
    attribution.append(document.createTextNode(`${text.illustrationLicense} `));
    if (links[3]) {
      links[3].textContent = 'CC BY-SA 3.0';
      attribution.append(links[3], document.createTextNode('.'));
    }
  }

  globalThis.HOPE_OPEN_BIBLE_STORY_I18N = {
    language,
    ui: ui[language],
    format,
    title,
    reference,
    localizedFrame,
    applyCreationLesson,
    applyCatalog,
    story47Questions: story47Questions[language] || null,
    creationFrames: (locale = language) => {
      if (locale === 'ar') return null;
      return creationFrames[locale]?.map(([titleText, ref, text, alt], index) => ({
        image: `assets/lesson-media/creation/creation-0${index + 1}.jpg`,
        alt,
        reference: ref,
        title: titleText,
        text
      })) || null;
    }
  };
})();
