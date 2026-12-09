(() => {
  const LANGUAGES = ['ar', 'en', 'es', 'fr'];
  const language = LANGUAGES.includes(document.documentElement.lang) ? document.documentElement.lang : 'ar';
  const text = {
    ar: {
      back: 'العودة إلى الدراسات', brand: 'موسوعة الكتاب المقدس',
      title: 'مساحة البحث الكتابي', intro: 'بحث محلي يعمل دون اتصال، يعرض النصوص والمراجع الموجودة في بيانات المشروع دون اختلاق إجابات أو تواريخ أو إحداثيات.',
      tabSearch: 'بحث شامل', tabGraph: 'شبكة المعرفة', tabAtlas: 'الأطلس', tabTimeline: 'التسلسل الزمني', tabAssistant: 'المساعد البحثي',
      searchHeading: 'ابحث في مصادر المشروع', searchDescription: 'يشمل نص الكتاب باللغة المختارة، والموسوعة، والدراسات، والأماكن، والقصص، وملاحظاتك المحفوظة على هذا الجهاز.',
      searchLabel: 'كلمة أو عبارة', searchPlaceholder: 'مثال: إبراهيم أو المحبة أو تكوين 1:1', searchButton: 'ابحث',
      graphHeading: 'علاقات مرتبطة بشواهد صريحة', graphDescription: 'تعرض الروابط كيانات يربطها فهرس المصادر بالآية نفسها؛ ولا تعني وحدها وجود علاقة تاريخية مباشرة.',
      graphLabel: 'اسم شخصية أو موضوع', graphPlaceholder: 'مثال: إبراهيم', graphButton: 'استكشف الروابط',
      atlasHeading: 'فهرس الأماكن والشواهد', atlasDescription: 'يضم المواضع المرتبطة صراحةً بمراجع في البيانات المحلية. الخرائط إقليمية تقريبية، ولا تمثل نقاطًا دقيقة لكل موضع.',
      atlasLabel: 'ابحث عن مكان', atlasPlaceholder: 'اسم المكان أو النهر', mapRegion: 'خريطة إقليمية تقريبية',
      levant: 'الشام', mesopotamia: 'بلاد الرافدين', egypt: 'مصر وسيناء', eden: 'عدن والأنهار المذكورة في التكوين',
      mapModern: 'الخريطة الحديثة', mapHistoric: 'الخريطة القديمة', zoomIn: 'تكبير', zoomOut: 'تصغير', resetMap: 'إعادة الضبط',
      mapLabelsArabic: 'تسميات الرسم التخطيطي على الخريطة بالعربية.', edenUnresolved: 'الموقع الحديث لعدن والأنهار غير محسوم.',
      timelineHeading: 'تسلسل قصص المجموعة', timelineDescription: 'الترتيب التالي هو ترتيب مجموعة OpenBibleStories السردي، وليس تأريخًا مطلقًا أو حكمًا على الخلافات الزمنية.',
      timelineCredit: 'المصدر: OpenBibleStories / unfoldingWord. القصص والرسوم تخضع للتراخيص المنسوبة في صفحة القصة؛ المراجع الكتابية معروضة كما وردت في بيانات المصدر.',
      assistantHeading: 'مساعد بحثي قائم على المصادر', assistantDescription: 'اكتب سؤالًا؛ سيسترجع النظام مقاطع ومراجع محلية ذات صلة. لا يولّد إجابة لاهوتية أو استنتاجًا غير موجود في المصدر.',
      assistantLabel: 'سؤالك', assistantPlaceholder: 'مثال: ماذا تذكر المصادر عن إبراهيم؟', assistantButton: 'اعثر على الشواهد',
      assistantNotice: 'النتائج مقتطفات من المصادر المحلية. افحص سياق النص ومرجعه قبل استخلاص نتيجة؛ غياب النتيجة لا يثبت غياب المعلومة من الكتاب.',
      externalLabel: 'بحث اختياري عبر الإنترنت', externalButton: 'افتح بحث سراج الكلمة',
      externalNotice: 'هذا الخيار يرسل سؤالك إلى موقع خارجي عند ضغط الزر. لا يُستخدم في البحث المحلي.',
      loading: 'جارٍ تحميل فهارس البحث المحلية…', ready: 'الفهارس المحلية جاهزة.', noResults: 'لم تُعثر على نتيجة مطابقة في المصادر المحلية.',
      searchError: 'تعذر تحميل بيانات البحث المحلية. التفاصيل مسجلة في سجل التطبيق.', notesError: 'تعذر قراءة الملاحظات المحلية؛ أُكمل البحث في بقية المصادر.',
      bibleText: 'نص الكتاب', encyclopedia: 'الموسوعة', studyPage: 'صفحة دراسة', evidence: 'سجل مصادر موثق',
      geography: 'مكان/نهر', story: 'قصة', savedNote: 'ملاحظة محفوظة', savedVerse: 'آية محفوظة',
      matches: 'نتيجة', viewBible: 'افتح الآية', viewPage: 'افتح الصفحة', viewEncyclopedia: 'افتح الموسوعة',
      noteArabicSource: 'نص المصدر بالعربية', graphNoEntity: 'لم يُعثر على كيان مطابق في فهرس المعرفة.',
      graphNoLinks: 'لا توجد روابط بآيات مشتركة مسجلة لهذا الكيان في الفهرس.',
      graphSharedVerse: 'شاهد مشترك مسجل', graphRelated: 'كيان آخر مرتبط بالشاهد نفسه', graphSource: 'المصدر:',
      atlasCount: 'موضعًا موثقًا في الفهرس', atlasNoResults: 'لا توجد مواضع تطابق البحث.',
      mapWarning: 'خريطة دراسية تقريبية؛ لا تُظهر إحداثيات دقيقة أو موقعًا أثريًا مؤكدًا لكل موضع.',
      certainty: 'درجة اليقين كما وردت في المصدر', references: 'الشواهد', openRegionMap: 'اعرض الخريطة الإقليمية',
      timelineOrder: 'ترتيب المجموعة', timelineReference: 'المرجع', openStory: 'افتح القصة',
      questionTooShort: 'اكتب حرفين على الأقل للبحث.', sourceUnavailable: 'المصدر غير متاح حاليًا.',
      sourceArabicNote: 'المقتطف المتاح من المصدر باللغة العربية.', noBibleData: 'تعذر تحميل نص الكتاب لهذه اللغة.',
      startSearch: 'اكتب كلمة أو عبارة لبدء البحث.'
    },
    en: {
      back: 'Back to studies', brand: 'Bible Encyclopedia',
      title: 'Bible Research Workspace', intro: 'Offline search across project sources. It presents existing texts and citations without inventing answers, dates, or coordinates.',
      tabSearch: 'Global search', tabGraph: 'Knowledge graph', tabAtlas: 'Atlas', tabTimeline: 'Narrative sequence', tabAssistant: 'Research assistant',
      searchHeading: 'Search project sources', searchDescription: 'Searches the selected Bible text, encyclopedia, study pages, places, stories, and notes saved on this device.',
      searchLabel: 'Word or phrase', searchPlaceholder: 'Example: Abraham, love, or Genesis 1:1', searchButton: 'Search',
      graphHeading: 'Connections backed by explicit citations', graphDescription: 'Connections show entities linked to the same verse in the source index; this alone does not establish a direct historical relationship.',
      graphLabel: 'Person or topic', graphPlaceholder: 'Example: Abraham', graphButton: 'Explore connections',
      atlasHeading: 'Places and cited passages', atlasDescription: 'Browse places explicitly linked to references in local data. Maps are approximate regional diagrams, not precise points for every place.',
      atlasLabel: 'Search places', atlasPlaceholder: 'Place or river name', mapRegion: 'Approximate regional map',
      levant: 'Levant', mesopotamia: 'Mesopotamia', egypt: 'Egypt and Sinai', eden: 'Eden and rivers in Genesis',
      mapModern: 'Modern map', mapHistoric: 'Ancient map', zoomIn: 'Zoom in', zoomOut: 'Zoom out', resetMap: 'Reset view',
      mapLabelsArabic: 'Labels in this schematic map are in Arabic.', edenUnresolved: 'Modern locations of Eden and its rivers are unresolved.',
      timelineHeading: 'Story collection sequence', timelineDescription: 'This follows the narrative order of the OpenBibleStories collection; it is not an absolute chronology or a resolution of dating debates.',
      timelineCredit: 'Source: OpenBibleStories / unfoldingWord. Story text and artwork retain the attributions shown on the story page; Bible references follow the source data.',
      assistantHeading: 'Source-grounded research assistant', assistantDescription: 'Ask a question to retrieve relevant local excerpts and citations. It does not generate theological answers or conclusions absent from the sources.',
      assistantLabel: 'Your question', assistantPlaceholder: 'Example: What do the sources say about Abraham?', assistantButton: 'Find evidence',
      assistantNotice: 'Results are excerpts from local sources. Check the context and citation before drawing a conclusion; no result does not prove that the Bible contains no relevant information.',
      externalLabel: 'Optional online search', externalButton: 'Search Siraj Al-Kalima',
      externalNotice: 'This sends your question to an external site only when you press the button. It is not used for local search.',
      loading: 'Loading local research indexes…', ready: 'Local indexes are ready.', noResults: 'No matching results were found in local sources.',
      searchError: 'Local research data could not be loaded. Details were recorded in the application log.', notesError: 'Local notes could not be read; search continued across other sources.',
      bibleText: 'Bible text', encyclopedia: 'Encyclopedia', studyPage: 'Study page', evidence: 'Sourced record',
      geography: 'Place/river', story: 'Story', savedNote: 'Saved note', savedVerse: 'Saved verse',
      matches: 'results', viewBible: 'Open verse', viewPage: 'Open page', viewEncyclopedia: 'Open encyclopedia',
      noteArabicSource: 'Arabic source text', graphNoEntity: 'No matching entity was found in the knowledge index.',
      graphNoLinks: 'No shared-verse connections are recorded for this entity in the index.',
      graphSharedVerse: 'Shared cited verse', graphRelated: 'Another entity linked to the same evidence', graphSource: 'Source:',
      atlasCount: 'indexed places', atlasNoResults: 'No places match this search.',
      mapWarning: 'Approximate study map; it does not show precise coordinates or a confirmed archaeological location for every place.',
      certainty: 'Source certainty', references: 'References', openRegionMap: 'Show regional map',
      timelineOrder: 'Collection order', timelineReference: 'Reference', openStory: 'Open story',
      questionTooShort: 'Enter at least two characters to search.', sourceUnavailable: 'This source is currently unavailable.',
      sourceArabicNote: 'Available excerpt is in Arabic.', noBibleData: 'The Bible text for this language could not be loaded.',
      startSearch: 'Enter a word or phrase to start searching.'
    },
    es: {
      back: 'Volver a los estudios', brand: 'Enciclopedia Bíblica',
      title: 'Espacio de investigación bíblica', intro: 'Búsqueda sin conexión en las fuentes del proyecto. Presenta textos y referencias existentes sin inventar respuestas, fechas ni coordenadas.',
      tabSearch: 'Búsqueda global', tabGraph: 'Red de conocimiento', tabAtlas: 'Atlas', tabTimeline: 'Secuencia narrativa', tabAssistant: 'Asistente de investigación',
      searchHeading: 'Buscar en las fuentes del proyecto', searchDescription: 'Busca en el texto bíblico seleccionado, la enciclopedia, los estudios, los lugares, los relatos y las notas guardadas en este dispositivo.',
      searchLabel: 'Palabra o frase', searchPlaceholder: 'Ejemplo: Abraham, amor o Génesis 1:1', searchButton: 'Buscar',
      graphHeading: 'Conexiones respaldadas por referencias explícitas', graphDescription: 'Las conexiones muestran entidades vinculadas al mismo versículo en el índice; esto no demuestra por sí solo una relación histórica directa.',
      graphLabel: 'Persona o tema', graphPlaceholder: 'Ejemplo: Abraham', graphButton: 'Explorar conexiones',
      atlasHeading: 'Lugares y pasajes citados', atlasDescription: 'Explora lugares vinculados explícitamente a referencias en los datos locales. Los mapas son esquemas regionales aproximados, no puntos precisos para cada lugar.',
      atlasLabel: 'Buscar lugares', atlasPlaceholder: 'Nombre del lugar o río', mapRegion: 'Mapa regional aproximado',
      levant: 'Levante', mesopotamia: 'Mesopotamia', egypt: 'Egipto y Sinaí', eden: 'Edén y ríos del Génesis',
      mapModern: 'Mapa moderno', mapHistoric: 'Mapa antiguo', zoomIn: 'Acercar', zoomOut: 'Alejar', resetMap: 'Restablecer',
      mapLabelsArabic: 'Las etiquetas de este esquema están en árabe.', edenUnresolved: 'La ubicación moderna del Edén y sus ríos no está resuelta.',
      timelineHeading: 'Secuencia de la colección de relatos', timelineDescription: 'Sigue el orden narrativo de OpenBibleStories; no es una cronología absoluta ni resuelve los debates sobre fechas.',
      timelineCredit: 'Fuente: OpenBibleStories / unfoldingWord. El texto y las ilustraciones conservan las atribuciones de la página del relato; las referencias bíblicas proceden de los datos fuente.',
      assistantHeading: 'Asistente de investigación basado en fuentes', assistantDescription: 'Escribe una pregunta para recuperar fragmentos y referencias locales pertinentes. No genera respuestas teológicas ni conclusiones ausentes de las fuentes.',
      assistantLabel: 'Tu pregunta', assistantPlaceholder: 'Ejemplo: ¿Qué dicen las fuentes sobre Abraham?', assistantButton: 'Buscar evidencias',
      assistantNotice: 'Los resultados son fragmentos de fuentes locales. Comprueba el contexto y la referencia antes de concluir; no encontrar resultados no demuestra que la Biblia no contenga información pertinente.',
      externalLabel: 'Búsqueda opcional en línea', externalButton: 'Buscar en Siraj Al-Kalima',
      externalNotice: 'La pregunta se envía a un sitio externo solo al pulsar el botón. No se usa en la búsqueda local.',
      loading: 'Cargando índices locales…', ready: 'Los índices locales están listos.', noResults: 'No se encontraron coincidencias en las fuentes locales.',
      searchError: 'No se pudieron cargar los datos locales. Los detalles están en el registro de la aplicación.', notesError: 'No se pudieron leer las notas locales; se continuó la búsqueda en las demás fuentes.',
      bibleText: 'Texto bíblico', encyclopedia: 'Enciclopedia', studyPage: 'Página de estudio', evidence: 'Registro documentado',
      geography: 'Lugar/río', story: 'Relato', savedNote: 'Nota guardada', savedVerse: 'Versículo guardado',
      matches: 'resultados', viewBible: 'Abrir versículo', viewPage: 'Abrir página', viewEncyclopedia: 'Abrir enciclopedia',
      noteArabicSource: 'Texto fuente en árabe', graphNoEntity: 'No se encontró una entidad coincidente en el índice de conocimiento.',
      graphNoLinks: 'El índice no registra conexiones por versículos compartidos para esta entidad.',
      graphSharedVerse: 'Versículo citado en común', graphRelated: 'Otra entidad vinculada a la misma evidencia', graphSource: 'Fuente:',
      atlasCount: 'lugares indexados', atlasNoResults: 'No hay lugares que coincidan con esta búsqueda.',
      mapWarning: 'Mapa de estudio aproximado; no muestra coordenadas precisas ni confirma una ubicación arqueológica para cada lugar.',
      certainty: 'Certeza según la fuente', references: 'Referencias', openRegionMap: 'Mostrar mapa regional',
      timelineOrder: 'Orden de la colección', timelineReference: 'Referencia', openStory: 'Abrir relato',
      questionTooShort: 'Escribe al menos dos caracteres para buscar.', sourceUnavailable: 'Esta fuente no está disponible actualmente.',
      sourceArabicNote: 'El fragmento disponible está en árabe.', noBibleData: 'No se pudo cargar el texto bíblico de este idioma.',
      startSearch: 'Escribe una palabra o frase para iniciar la búsqueda.'
    },
    fr: {
      back: 'Retour aux études', brand: 'Encyclopédie biblique',
      title: 'Espace de recherche biblique', intro: 'Recherche hors ligne dans les sources du projet. Elle présente les textes et références existants sans inventer de réponses, de dates ou de coordonnées.',
      tabSearch: 'Recherche globale', tabGraph: 'Réseau de connaissances', tabAtlas: 'Atlas', tabTimeline: 'Séquence narrative', tabAssistant: 'Assistant de recherche',
      searchHeading: 'Rechercher dans les sources du projet', searchDescription: 'Recherche dans le texte biblique sélectionné, l’encyclopédie, les études, les lieux, les récits et les notes enregistrées sur cet appareil.',
      searchLabel: 'Mot ou expression', searchPlaceholder: 'Exemple : Abraham, amour ou Genèse 1:1', searchButton: 'Rechercher',
      graphHeading: 'Liens appuyés par des références explicites', graphDescription: 'Les liens indiquent des entités associées au même verset dans l’index ; cela ne prouve pas à lui seul une relation historique directe.',
      graphLabel: 'Personnage ou sujet', graphPlaceholder: 'Exemple : Abraham', graphButton: 'Explorer les liens',
      atlasHeading: 'Lieux et passages référencés', atlasDescription: 'Parcourez les lieux explicitement associés à des références dans les données locales. Les cartes sont des schémas régionaux approximatifs, sans points précis pour chaque lieu.',
      atlasLabel: 'Rechercher un lieu', atlasPlaceholder: 'Nom du lieu ou du fleuve', mapRegion: 'Carte régionale approximative',
      levant: 'Levant', mesopotamia: 'Mésopotamie', egypt: 'Égypte et Sinaï', eden: 'Éden et fleuves de la Genèse',
      mapModern: 'Carte moderne', mapHistoric: 'Carte ancienne', zoomIn: 'Agrandir', zoomOut: 'Réduire', resetMap: 'Réinitialiser',
      mapLabelsArabic: 'Les libellés de ce schéma sont en arabe.', edenUnresolved: 'Les emplacements modernes de l’Éden et de ses fleuves ne sont pas établis.',
      timelineHeading: 'Séquence du recueil de récits', timelineDescription: 'L’ordre suit la séquence narrative d’OpenBibleStories ; il ne constitue pas une chronologie absolue et ne tranche pas les débats de datation.',
      timelineCredit: 'Source : OpenBibleStories / unfoldingWord. Le texte et les illustrations conservent les attributions indiquées sur la page du récit ; les références bibliques suivent les données sources.',
      assistantHeading: 'Assistant de recherche fondé sur les sources', assistantDescription: 'Posez une question pour retrouver des extraits et références locaux pertinents. Il ne génère ni réponses théologiques ni conclusions absentes des sources.',
      assistantLabel: 'Votre question', assistantPlaceholder: 'Exemple : que disent les sources sur Abraham ?', assistantButton: 'Trouver des références',
      assistantNotice: 'Les résultats sont des extraits de sources locales. Vérifiez le contexte et la référence avant toute conclusion ; l’absence de résultat ne prouve pas que la Bible ne contient aucune information pertinente.',
      externalLabel: 'Recherche en ligne facultative', externalButton: 'Rechercher sur Siraj Al-Kalima',
      externalNotice: 'La question est envoyée à un site externe uniquement après avoir appuyé sur le bouton. Elle n’est pas utilisée pour la recherche locale.',
      loading: 'Chargement des index locaux…', ready: 'Les index locaux sont prêts.', noResults: 'Aucun résultat correspondant dans les sources locales.',
      searchError: 'Impossible de charger les données locales. Les détails sont consignés dans le journal de l’application.', notesError: 'Impossible de lire les notes locales ; la recherche a continué dans les autres sources.',
      bibleText: 'Texte biblique', encyclopedia: 'Encyclopédie', studyPage: 'Page d’étude', evidence: 'Notice sourcée',
      geography: 'Lieu/fleuve', story: 'Récit', savedNote: 'Note enregistrée', savedVerse: 'Verset enregistré',
      matches: 'résultats', viewBible: 'Ouvrir le verset', viewPage: 'Ouvrir la page', viewEncyclopedia: 'Ouvrir l’encyclopédie',
      noteArabicSource: 'Texte source en arabe', graphNoEntity: 'Aucune entité correspondante dans l’index des connaissances.',
      graphNoLinks: 'Aucun lien par verset partagé n’est enregistré pour cette entité dans l’index.',
      graphSharedVerse: 'Verset cité en commun', graphRelated: 'Autre entité liée à la même référence', graphSource: 'Source :',
      atlasCount: 'lieux indexés', atlasNoResults: 'Aucun lieu ne correspond à cette recherche.',
      mapWarning: 'Carte d’étude approximative ; elle ne fournit pas de coordonnées précises et ne confirme pas de site archéologique pour chaque lieu.',
      certainty: 'Degré de certitude selon la source', references: 'Références', openRegionMap: 'Afficher la carte régionale',
      timelineOrder: 'Ordre du recueil', timelineReference: 'Référence', openStory: 'Ouvrir le récit',
      questionTooShort: 'Saisissez au moins deux caractères.', sourceUnavailable: 'Cette source est actuellement indisponible.',
      sourceArabicNote: 'L’extrait disponible est en arabe.', noBibleData: 'Impossible de charger le texte biblique dans cette langue.',
      startSearch: 'Saisissez un mot ou une expression pour commencer.'
    }
  };

  const ui = text[language];
  const bookList = globalThis.HOPE_BIBLE_READING_PLAN?.BIBLE_BOOKS || [];
  const bookById = new Map(bookList.map((book) => [book.id, book]));
  const encyclopediaUrl = `encyclopedia_${language}.json`;
  const bibleUrls = { ar: 'bible.json', en: 'bible-en.json', es: 'bible-es.json', fr: 'bible-fr.json' };
  const elements = {
    searchStatus: document.getElementById('searchStatus'),
    graphStatus: document.getElementById('graphStatus'),
    atlasStatus: document.getElementById('atlasStatus'),
    timelineStatus: document.getElementById('timelineStatus'),
    assistantStatus: document.getElementById('assistantStatus')
  };
  let data = null;
  let biblePromise = null;
  let notesError = false;
  let bibleUnavailable = false;

  function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = `${ui.title} | ${ui.brand}`;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (ui[key]) element.textContent = ui[key];
    });
    document.getElementById('globalSearchInput').placeholder = ui.searchPlaceholder;
    document.getElementById('graphInput').placeholder = ui.graphPlaceholder;
    document.getElementById('atlasInput').placeholder = ui.atlasPlaceholder;
    document.getElementById('assistantInput').placeholder = ui.assistantPlaceholder;
    document.getElementById('externalQuestion').placeholder = ui.assistantPlaceholder;
    document.querySelector('.research-tabs').setAttribute('aria-label', ui.title);
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
  }

  function referenceMarkup(value) {
    return globalThis.formatBibleReferenceMarkup(value);
  }

  function asText(value) {
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) return value.map(asText).filter(Boolean).join(' ');
    if (value && typeof value === 'object') return Object.values(value).map(asText).filter(Boolean).join(' ');
    return '';
  }

  function normalize(value) {
    return String(value ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .toLocaleLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  async function fetchJson(url) {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Unable to load ${url}: HTTP ${response.status}`);
    return response.json();
  }

  async function loadResources() {
    const [index, encyclopedia, geography, stories] = await Promise.all([
      fetchJson('assets/research-index.json'),
      fetchJson(encyclopediaUrl),
      fetchJson('verse-geography.json'),
      fetchJson('assets/open-bible-stories.json')
    ]);
    if (!Array.isArray(index.pages) || !Array.isArray(index.records) || !Array.isArray(index.verseGroups)) {
      throw new Error('The local research index has an unsupported schema.');
    }
    if (!Array.isArray(encyclopedia.entries) || !geography.records || !Array.isArray(stories.stories)) {
      throw new Error('A local research source has an unsupported schema.');
    }
    return {
      index,
      encyclopediaEntries: encyclopedia.entries,
      entriesById: new Map(encyclopedia.entries.map((entry) => [entry.id, entry])),
      geography,
      geographyRefsById: new Map(Object.entries(geography.verses || {}).reduce((references, [reference, ids]) => {
        if (!Array.isArray(ids)) return references;
        ids.forEach((id) => {
          if (!references.has(id)) references.set(id, []);
          references.get(id).push(reference);
        });
        return references;
      }, new Map())),
      stories: stories.stories,
      evidenceById: new Map(index.records.map((record) => [record.id, record]))
    };
  }

  function bookName(bookId) {
    const book = bookById.get(bookId);
    return book?.names?.[language] || bookId;
  }

  function referenceFromKey(key) {
    const [book, chapter, verse] = String(key).split(':');
    if (!book || !chapter || !verse) return String(key);
    return `${bookName(book)} ${chapter} : ${verse}`;
  }

  function bibleHref(key, feature = '') {
    const [book, chapter, verse] = String(key).split(':');
    const testament = Number(String(book).slice(0, 2)) >= 40 ? 'new' : 'old';
    const featureQuery = feature ? `&feature=${encodeURIComponent(feature)}` : '';
    return `bible.html?testament=${encodeURIComponent(testament)}&book=${encodeURIComponent(book)}&chapter=${encodeURIComponent(chapter)}&verse=${encodeURIComponent(verse)}${featureQuery}`;
  }

  function setStatus(element, message, isError = false) {
    element.textContent = message;
    element.classList.toggle('error', isError);
  }

  function showStartupError(error) {
    console.error('Unable to load the local research workspace.', error);
    Object.values(elements).forEach((element) => setStatus(element, ui.searchError, true));
  }

  function sourceLanguageNote(content) {
    return language !== 'ar' && /[\u0600-\u06ff]/.test(content) ? ui.noteArabicSource : '';
  }

  function sourceLabel(kind) {
    const labels = {
      bible: ui.bibleText,
      encyclopedia: ui.encyclopedia,
      page: ui.studyPage,
      evidence: ui.evidence,
      geography: ui.geography,
      story: ui.story,
      note: ui.savedNote,
      bookmark: ui.savedVerse
    };
    return labels[kind] || ui.sourceUnavailable;
  }

  function excerpt(content, limit = 340) {
    const clean = String(content || '').replace(/\s+/g, ' ').trim();
    return clean.length > limit ? `${clean.slice(0, limit).trim()}…` : clean;
  }

  function searchScore(document, query) {
    const normalizedQuery = normalize(query);
    const terms = normalizedQuery.split(' ').filter(Boolean);
    if (!terms.length) return 0;
    const title = normalize(document.title);
    const searchable = normalize(`${document.title} ${document.content} ${document.references || ''}`);
    if (!terms.every((term) => searchable.includes(term))) return 0;
    return terms.length * 3 +
      (title.includes(normalizedQuery) ? 12 : 0) +
      (searchable.includes(normalizedQuery) ? 7 : 0);
  }

  function addResult(results, document, query) {
    const score = searchScore(document, query);
    if (score > 0) results.push({ ...document, score });
  }

  function entrySearchText(entry) {
    const references = Array.isArray(entry.references)
      ? entry.references.map((reference) => `${reference.author || ''} ${reference.title || ''}`).join(' ')
      : '';
    return {
      title: String(entry.title || ''),
      content: [
        asText(entry.content),
        String(entry.category || ''),
        String(entry.originalLanguage || ''),
        references
      ].filter(Boolean).join(' '),
      references
    };
  }

  function evidenceDisplay(record) {
    if (record.id.startsWith('encyclopedia:')) {
      const entry = data.entriesById.get(record.id.slice('encyclopedia:'.length));
      if (entry) return { title: entry.title, content: asText(entry.content) };
    }
    return { title: record.title, content: record.content };
  }

  function encyclopediaHref(entry) {
    const letter = String(entry.title || '').trim().charAt(0).toLocaleUpperCase(language);
    return `encyclopedia-letter.html?letter=${encodeURIComponent(letter)}&entry=${encodeURIComponent(entry.id || '')}`;
  }

  function noteDocuments() {
    let notes = {};
    let bookmarks = {};
    try {
      const parsedNotes = JSON.parse(localStorage.getItem('bibleVerseNotesV1') || '{}');
      const parsedBookmarks = JSON.parse(localStorage.getItem('bibleVerseBookmarksV1') || '{}');
      notes = parsedNotes && typeof parsedNotes === 'object' && !Array.isArray(parsedNotes) ? parsedNotes : {};
      bookmarks = parsedBookmarks && typeof parsedBookmarks === 'object' && !Array.isArray(parsedBookmarks) ? parsedBookmarks : {};
    } catch (error) {
      notesError = true;
      console.error('Unable to read local verse notes for research.', error);
      return [];
    }
    const keys = new Set([...Object.keys(notes), ...Object.keys(bookmarks)]);
    return [...keys].flatMap((key) => {
      if (!/^[A-Za-z0-9-]+:[1-9]\d*:[1-9]\d*$/.test(key)) return [];
      const note = notes[key] && typeof notes[key] === 'object' ? notes[key] : {};
      const noteText = typeof note.text === 'string' ? note.text : '';
      const topic = typeof note.topic === 'string' ? note.topic : '';
      const bookmark = bookmarks[key] === true;
      if (!noteText && !topic && !bookmark) return [];
      return [{
        kind: noteText || topic ? 'note' : 'bookmark',
        title: `${referenceFromKey(key)}${bookmark ? ' ★' : ''}`,
        content: [topic, noteText, bookmark ? ui.savedVerse : ''].filter(Boolean).join(' '),
        href: bibleHref(key, 'notes'),
        references: key
      }];
    });
  }

  async function searchDocuments(query) {
    const results = [];
    const pages = data.index.pages;
    pages.forEach((page) => {
      addResult(results, {
        kind: 'page',
        title: page.title?.[language] || page.path,
        content: page.text?.[language] || page.text?.ar || '',
        href: page.path,
        references: page.path
      }, query);
    });

    data.encyclopediaEntries.forEach((entry) => {
      const searchable = entrySearchText(entry);
      addResult(results, {
        kind: 'encyclopedia',
        title: searchable.title,
        content: searchable.content,
        href: encyclopediaHref(entry),
        references: searchable.references
      }, query);
    });

    data.index.records.forEach((record) => {
      if (record.type === 'encyclopedia') return;
      const displayed = evidenceDisplay(record);
      addResult(results, {
        kind: 'evidence',
        title: displayed.title,
        content: [displayed.content, ...(record.references || []).map((reference) => reference.text)].join(' '),
        references: (record.references || []).map((reference) => reference.text).join('; ')
      }, query);
    });

    const geographyRecords = Object.entries(data.geography.records || {});
    geographyRecords.forEach(([id, record]) => {
      const entryId = id.replace(/^encyclopedia:/, '');
      const entry = data.entriesById.get(entryId);
      const title = entry?.title || record.title;
      const content = entry ? asText(entry.content) : record.content;
      const references = (data.geographyRefsById.get(id) || [])
        .map(referenceFromKey)
        .join('; ');
      addResult(results, {
        kind: 'geography',
        title,
        content: [content, record.certainty || '', references].filter(Boolean).join(' '),
        href: '',
        references
      }, query);
    });

    const storyI18n = globalThis.HOPE_OPEN_BIBLE_STORY_I18N;
    data.stories.forEach((story) => {
      const title = storyI18n?.title(story, language) || (language === 'ar' ? story.titleAr : story.title);
      const reference = storyI18n?.reference(story, language) || story.reference;
      const frameText = language === 'ar'
        ? story.frames.map((frame) => frame.text || '').join(' ')
        : '';
      addResult(results, {
        kind: 'story',
        title,
        content: [reference, frameText].filter(Boolean).join(' '),
        href: `interactive-bible-lessons.html?story=${String(story.id).padStart(2, '0')}`,
        references: reference
      }, query);
    });

    const localNotes = noteDocuments();
    localNotes.forEach((note) => addResult(results, note, query));

    try {
      if (!biblePromise) biblePromise = fetchJson(bibleUrls[language]);
      const verses = await biblePromise;
      if (!Array.isArray(verses)) throw new Error('Bible text has an unsupported schema.');
      bibleUnavailable = false;
      verses.forEach((verse) => {
        const reference = `${bookName(verse.book)} ${verse.chapter} : ${verse.verse}`;
        addResult(results, {
          kind: 'bible',
          title: reference,
          content: String(verse.text || ''),
          href: `bible.html?testament=${Number(String(verse.book).slice(0, 2)) >= 40 ? 'new' : 'old'}&book=${encodeURIComponent(verse.book)}&chapter=${verse.chapter}&verse=${verse.verse}`,
          references: reference
        }, query);
      });
    } catch (error) {
      biblePromise = null;
      bibleUnavailable = true;
      console.error('Unable to search the local Bible text.', error);
    }

    results.sort((left, right) => right.score - left.score || left.title.localeCompare(right.title, language));
    return results.slice(0, 30);
  }

  function renderResults(container, results) {
    if (!results.length) {
      container.innerHTML = `<p class="empty-result">${escapeHtml(ui.noResults)}</p>`;
      return;
    }
    container.innerHTML = results.map((result) => {
      const referenceText = result.references ? `<p><strong>${escapeHtml(ui.references)}:</strong> ${referenceMarkup(excerpt(result.references, 180))}</p>` : '';
      const linkLabel = ['bible', 'note', 'bookmark'].includes(result.kind)
        ? ui.viewBible
        : result.kind === 'page' ? ui.viewPage
          : result.kind === 'story' ? ui.openStory : ui.viewEncyclopedia;
      const href = result.href
        ? `<a class="source-link" href="${escapeHtml(result.href)}">${escapeHtml(linkLabel)}</a>`
        : '';
      const langNote = sourceLanguageNote(result.content);
      return `<article class="result-card">
        <h3>${referenceMarkup(result.title)}</h3>
        <div class="result-meta"><span class="result-tag">${escapeHtml(sourceLabel(result.kind))}</span>${langNote ? `<span class="result-tag">${escapeHtml(langNote)}</span>` : ''}</div>
        <p>${escapeHtml(excerpt(result.content))}</p>
        ${referenceText}
        ${href}
      </article>`;
    }).join('');
  }

  async function performSearch(query, statusElement, outputElement) {
    const cleanQuery = String(query || '').trim();
    if (cleanQuery.length < 2) {
      setStatus(statusElement, ui.questionTooShort, true);
      outputElement.replaceChildren();
      return;
    }
    if (!data) {
      setStatus(statusElement, ui.loading);
      return;
    }
    setStatus(statusElement, ui.loading);
    const results = await searchDocuments(cleanQuery);
    renderResults(outputElement, results);
    const messages = [];
    if (notesError) messages.push(ui.notesError);
    if (bibleUnavailable) messages.push(ui.noBibleData);
    if (!results.length) messages.push(ui.noResults);
    setStatus(statusElement, `${results.length} ${ui.matches}.${messages.length ? ` ${messages.join(' ')}` : ''}`, notesError || bibleUnavailable);
  }

  function graphCandidate(record) {
    const displayed = evidenceDisplay(record);
    return { record, title: displayed.title, content: displayed.content };
  }

  function renderGraph(query) {
    const candidates = data.index.records.map(graphCandidate);
    const ranked = candidates
      .map((candidate) => ({ ...candidate, score: searchScore(candidate, query) }))
      .filter((candidate) => candidate.score > 0)
      .sort((left, right) => right.score - left.score || left.title.localeCompare(right.title, language));
    const center = ranked[0];
    if (!center) {
      setStatus(elements.graphStatus, ui.graphNoEntity);
      document.getElementById('graphOutput').innerHTML = '';
      return;
    }

    const related = new Map();
    data.index.verseGroups.forEach((group) => {
      if (!group.recordIds.includes(center.record.id)) return;
      group.recordIds.forEach((recordId) => {
        if (recordId === center.record.id) return;
        const record = data.evidenceById.get(recordId);
        if (!record) return;
        const current = related.get(recordId) || { record, references: [] };
        current.references.push(group.reference);
        related.set(recordId, current);
      });
    });

    const connections = [...related.values()]
      .sort((left, right) => right.references.length - left.references.length)
      .slice(0, 24);
    const centerReferences = (center.record.references || []).map((reference) => reference.text).filter(Boolean).join('; ');
    const centerHtml = `<article class="graph-center">
      <h3>${escapeHtml(center.title)}</h3>
      <p>${escapeHtml(excerpt(center.content))}</p>
      ${centerReferences ? `<p>${escapeHtml(ui.graphSource)} ${escapeHtml(excerpt(centerReferences, 200))}</p>` : ''}
    </article>`;

    if (!connections.length) {
      document.getElementById('graphOutput').innerHTML = centerHtml;
      setStatus(elements.graphStatus, ui.graphNoLinks);
      return;
    }
    const edgeHtml = connections.map((connection) => {
      const displayed = evidenceDisplay(connection.record);
      const refs = [...new Set(connection.references)].slice(0, 3);
      const linkHtml = refs.map((reference) => `<a href="${escapeHtml(bibleHref(reference))}">${referenceMarkup(referenceFromKey(reference))}</a>`).join(' · ');
      return `<article class="graph-edge">
        <button type="button" data-graph-node="${escapeHtml(connection.record.id)}">${escapeHtml(displayed.title)}</button>
        <p>${escapeHtml(ui.graphRelated)}</p>
        <p><strong>${escapeHtml(ui.graphSharedVerse)}:</strong> ${linkHtml}</p>
      </article>`;
    }).join('');

    const output = document.getElementById('graphOutput');
    output.innerHTML = `${centerHtml}<div class="graph-connections">${edgeHtml}</div>`;
    output.querySelectorAll('[data-graph-node]').forEach((button) => {
      button.addEventListener('click', () => {
        const target = data.evidenceById.get(button.dataset.graphNode);
        if (!target) return;
        const display = evidenceDisplay(target);
        const input = document.getElementById('graphInput');
        input.value = display.title;
        renderGraph(display.title);
      });
    });
    setStatus(elements.graphStatus, `${connections.length} ${ui.matches}.`);
  }

  function geographyReferences(id) {
    return data.geographyRefsById.get(id) || [];
  }

  function renderAtlas() {
    if (!data) return;
    const query = normalize(document.getElementById('atlasInput').value);
    const records = Object.entries(data.geography.records || {}).map(([id, record]) => {
      const entry = data.entriesById.get(id.replace(/^encyclopedia:/, ''));
      return {
        id,
        record,
        title: entry?.title || record.title,
        content: entry ? asText(entry.content) : record.content,
        references: geographyReferences(id)
      };
    });
    const matches = query
      ? records.filter((record) => normalize([
        record.title, record.content, record.record.certainty,
        record.references.map(referenceFromKey).join(' ')
      ].join(' ')).includes(query))
      : records;
    const atlasResults = document.getElementById('atlasResults');
    if (!matches.length) {
      atlasResults.innerHTML = `<p class="empty-result">${escapeHtml(ui.atlasNoResults)}</p>`;
    } else {
      atlasResults.innerHTML = matches.map((item) => {
        const refs = item.references.slice(0, 8).map((reference) =>
          `<a href="${escapeHtml(bibleHref(reference))}">${escapeHtml(referenceFromKey(reference))}</a>`
        ).join(' · ');
        const mapButton = ['levant', 'mesopotamia', 'egypt', 'eden'].includes(item.record.map)
          ? `<button type="button" class="secondary-button" data-map-region="${escapeHtml(item.record.map)}">${escapeHtml(ui.openRegionMap)}</button>`
          : '';
        const certainty = item.record.certainty
          ? `<p class="certainty"><strong>${escapeHtml(ui.certainty)}:</strong> ${escapeHtml(item.record.certainty)}</p>`
          : '';
        return `<article class="result-card">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(excerpt(item.content, 260))}</p>
          ${certainty}
          ${refs ? `<p><strong>${escapeHtml(ui.references)}:</strong> ${refs}</p>` : ''}
          ${mapButton}
        </article>`;
      }).join('');
      atlasResults.querySelectorAll('[data-map-region]').forEach((button) => {
        button.addEventListener('click', () => {
          const selector = document.getElementById('atlasRegion');
          selector.value = button.dataset.mapRegion;
          renderAtlasMap();
          document.getElementById('atlasMap').scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    }
    setStatus(elements.atlasStatus, `${records.length} ${ui.atlasCount}. ${ui.mapWarning}`);
  }

  function renderAtlasMap() {
    const container = document.getElementById('atlasMap');
    const region = document.getElementById('atlasRegion').value;
    if (typeof globalThis.renderBiblicalMap !== 'function') {
      setStatus(elements.atlasStatus, ui.sourceUnavailable, true);
      return;
    }
    globalThis.renderBiblicalMap(container, region);
    const note = container.querySelector('.biblical-map-note');
    if (note) note.textContent = `${ui.mapWarning} ${ui.mapLabelsArabic}`;
    const modeButtons = container.querySelectorAll('[data-mode]');
    if (modeButtons[0]) modeButtons[0].textContent = ui.mapModern;
    if (modeButtons[1]) modeButtons[1].textContent = ui.mapHistoric;
    const zoomIn = container.querySelector('[data-tool="in"]');
    const zoomOut = container.querySelector('[data-tool="out"]');
    const reset = container.querySelector('[data-tool="reset"]');
    if (zoomIn) zoomIn.title = ui.zoomIn;
    if (zoomOut) zoomOut.title = ui.zoomOut;
    if (reset) reset.title = ui.resetMap;
    const uncertain = container.querySelector('.biblical-map-uncertain');
    if (uncertain) uncertain.textContent = ui.edenUnresolved;
  }

  function renderTimeline() {
    if (!data) return;
    const storyI18n = globalThis.HOPE_OPEN_BIBLE_STORY_I18N;
    const stories = data.stories.slice().sort((left, right) => left.id - right.id);
    document.getElementById('timelineList').innerHTML = stories.map((story) => {
      const title = storyI18n?.title(story, language) || (language === 'ar' ? story.titleAr : story.title);
      const reference = storyI18n?.reference(story, language) || story.reference;
      const summary = language === 'ar' ? excerpt(story.frames.map((frame) => frame.text || '').join(' '), 280) : '';
      const sourceLink = typeof story.sourceUrl === 'string' && /^https?:\/\//i.test(story.sourceUrl)
        ? `<a href="${escapeHtml(story.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.openStory)}</a>`
        : '';
      return `<li class="timeline-item">
        <h3>${escapeHtml(title)}</h3>
        <p><strong>${escapeHtml(ui.timelineOrder)}:</strong> ${escapeHtml(story.id)} · <strong>${escapeHtml(ui.timelineReference)}:</strong> ${escapeHtml(reference)}</p>
        ${summary ? `<p>${escapeHtml(summary)}</p>` : ''}
        <p><a href="interactive-bible-lessons.html?story=${String(story.id).padStart(2, '0')}">${escapeHtml(ui.openStory)}</a>${sourceLink ? ` · ${sourceLink}` : ''}</p>
      </li>`;
    }).join('');
    setStatus(elements.timelineStatus, `${stories.length} ${ui.matches}.`);
  }

  function initializeTabs() {
    const buttons = [...document.querySelectorAll('[data-tab]')];
    const panels = [...document.querySelectorAll('[data-panel]')];
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        buttons.forEach((item) => item.classList.toggle('active', item === button));
        panels.forEach((panel) => {
          const active = panel.dataset.panel === button.dataset.tab;
          panel.hidden = !active;
          panel.classList.toggle('active', active);
        });
      });
    });
  }

  function initializeEvents() {
    document.getElementById('globalSearchForm').addEventListener('submit', (event) => {
      event.preventDefault();
      performSearch(document.getElementById('globalSearchInput').value, elements.searchStatus, document.getElementById('searchResults'));
    });
    document.getElementById('assistantForm').addEventListener('submit', (event) => {
      event.preventDefault();
      const query = document.getElementById('assistantInput').value;
      document.getElementById('externalQuestion').value = query;
      performSearch(query, elements.assistantStatus, document.getElementById('assistantResults'));
    });
    document.getElementById('graphForm').addEventListener('submit', (event) => {
      event.preventDefault();
      const query = document.getElementById('graphInput').value.trim();
      if (query.length < 2) {
        setStatus(elements.graphStatus, ui.questionTooShort, true);
        return;
      }
      if (data) renderGraph(query);
    });
    document.getElementById('atlasInput').addEventListener('input', renderAtlas);
    document.getElementById('atlasRegion').addEventListener('change', renderAtlasMap);
  }

  async function initialize() {
    applyLanguage();
    initializeTabs();
    initializeEvents();
    Object.values(elements).forEach((element) => setStatus(element, ui.loading));
    try {
      data = await loadResources();
      setStatus(elements.searchStatus, ui.ready);
      setStatus(elements.graphStatus, ui.ready);
      renderAtlas();
      renderAtlasMap();
      renderTimeline();
      setStatus(elements.assistantStatus, ui.ready);
    } catch (error) {
      showStartupError(error);
    }
  }

  initialize();
})();
