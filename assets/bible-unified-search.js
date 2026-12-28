(() => {
  'use strict';

  const language = ['ar', 'en', 'es', 'fr'].includes(document.documentElement.lang)
    ? document.documentElement.lang
    : 'ar';
  const copy = {
    ar: {
      eyebrow: 'الكتاب المقدس', title: 'محرك بحث كتابي موحّد',
      offline: 'يعمل دون اتصال', description: 'ابحث في النص، الجذر، أرقام سترونج والتحليل النحوي، ثم افتح أي آية لدراسة أصلها وترجماتها وجميع ورود الكلمة.',
      modes: { word: 'كلمة', root: 'جذر', strong: 'رقم سترونج', grammar: 'تحليل نحوي' },
      help: {
        word: 'يبحث عن الكلمة أو العبارة في الترجمة المختارة مع تجاهل التشكيل.',
        root: 'يعرض صيغًا عربية متقاربة بالجذر. راجع السياق لأن التجذير الآلي لا يساوي قاموسًا صرفيًا.',
        strong: 'اكتب H7225 أو G26، أو ابحث باسم الكلمة الأصلية، النطق، أو المعنى الإنكليزي.',
        grammar: 'ابحث برمز نحوّي مثل V-IAI-3S أو بوصف مثل Verb أو Noun. النتائج من بيانات STEPBible الموثقة.'
      },
      placeholder: {
        word: 'مثال: المحبة',
        root: 'مثال: خلص',
        strong: 'مثال: G26 أو agapē أو love',
        grammar: 'مثال: V-IAI-3S أو Verb'
      },
      translationNames: { ar: 'العربية', en: 'الإنجليزية', es: 'الإسبانية', fr: 'الفرنسية' },
      submit: 'ابحث', loading: 'جارٍ إعداد فهارس الكتاب المقدس…', ready: 'جاهز للبحث في النصوص والبيانات الأصلية.',
      tooShort: 'اكتب حرفين على الأقل.', noResults: 'لم تُعثر نتائج مطابقة.', results: 'نتيجة',
      verse: 'آية', study: 'ادرس الآية', occurrences: 'كل الآيات', showAll: 'عرض جميع ورود البحث',
      loadingStudy: 'جارٍ تحميل دراسة الآية…', original: 'النص الأصلي', translations: 'مقارنة الترجمات',
      wordStudy: 'دراسة الكلمات', lexicon: 'قاموس سترونج', morphology: 'التحليل النحوي',
      lemma: 'الصيغة المعجمية', pronunciation: 'النطق', gloss: 'المعنى المختصر', strong: 'سترونج',
      unavailable: 'البيانات غير متاحة لهذه الآية.', close: 'إغلاق', match: 'مطابقة',
      error: 'تعذر تحميل الفهرس المحلي. راجع سجل المتصفح.', occurrenceIntro: 'وردت هذه المطابقة في الآيات التالية:'
    },
    en: {
      eyebrow: 'The Bible', title: 'Unified Bible search',
      offline: 'Works offline', description: 'Search text, roots, Strong numbers, and morphology, then open any verse for original-language, translation, and occurrence study.',
      modes: { word: 'Word', root: 'Root', strong: 'Strong', grammar: 'Grammar' },
      help: {
        word: 'Searches the selected translation while ignoring accents and Arabic diacritics.',
        root: 'Finds related Arabic forms with a transparent light stemmer. Review the context because automated stemming is not a full morphology dictionary.',
        strong: 'Enter H7225 or G26, an original-language word, transliteration, or English gloss.',
        grammar: 'Search a code such as V-IAI-3S or a description such as Verb or Noun, using documented STEPBible data.'
      },
      placeholder: { word: 'Example: love', root: 'Example: خلاص', strong: 'Example: G26 or agapē or love', grammar: 'Example: V-IAI-3S or Verb' },
      translationNames: { ar: 'Arabic', en: 'English', es: 'Spanish', fr: 'French' },
      submit: 'Search', loading: 'Preparing local Bible indexes…', ready: 'Ready to search Bible texts and original-language data.',
      tooShort: 'Enter at least two characters.', noResults: 'No matching results.', results: 'results',
      verse: 'Verse', study: 'Study verse', occurrences: 'All verses', showAll: 'Show every match',
      loadingStudy: 'Loading verse study…', original: 'Original language', translations: 'Translation comparison',
      wordStudy: 'Word study', lexicon: 'Strong dictionary', morphology: 'Morphological analysis',
      lemma: 'Lemma', pronunciation: 'Transliteration', gloss: 'Short gloss', strong: 'Strong',
      unavailable: 'Data is unavailable for this verse.', close: 'Close', match: 'match',
      error: 'The local index could not be loaded. Check the browser log.', occurrenceIntro: 'This match occurs in:'
    }
    ,es: {
      eyebrow: 'La Biblia', title: 'Búsqueda bíblica unificada',
      offline: 'Funciona sin conexión', description: 'Busca texto, raíces, números Strong y morfología; abre cualquier versículo para estudiar el original, las traducciones y todas sus apariciones.',
      modes: { word: 'Palabra', root: 'Raíz', strong: 'Strong', grammar: 'Gramática' },
      help: {
        word: 'Busca en la traducción seleccionada ignorando acentos y diacríticos.',
        root: 'Muestra formas árabes relacionadas mediante un análisis básico; revisa siempre el contexto.',
        strong: 'Introduce H7225 o G26, una palabra original, transliteración o glosa inglesa.',
        grammar: 'Busca un código como V-IAI-3S o una descripción como Verb o Noun en los datos de STEPBible.'
      },
      placeholder: { word: 'Ejemplo: amor', root: 'Ejemplo: خلاص', strong: 'Ejemplo: G26 o agapē', grammar: 'Ejemplo: V-IAI-3S o Verb' },
      translationNames: { ar: 'Árabe', en: 'Inglés', es: 'Español', fr: 'Francés' },
      submit: 'Buscar', loading: 'Preparando índices bíblicos locales…', ready: 'Listo para buscar textos bíblicos y datos del original.',
      tooShort: 'Introduce al menos dos caracteres.', noResults: 'No hay resultados coincidentes.', results: 'resultados',
      verse: 'Versículo', study: 'Estudiar versículo', occurrences: 'Todos los versículos', showAll: 'Mostrar todas las coincidencias',
      loadingStudy: 'Cargando el estudio del versículo…', original: 'Idioma original', translations: 'Comparación de traducciones',
      wordStudy: 'Estudio de palabras', lexicon: 'Diccionario Strong', morphology: 'Análisis morfológico',
      lemma: 'Lema', pronunciation: 'Transliteración', gloss: 'Glosa breve', strong: 'Strong',
      unavailable: 'No hay datos disponibles para este versículo.', close: 'Cerrar', match: 'coincidencia',
      error: 'No se pudo cargar el índice local. Revisa el registro del navegador.', occurrenceIntro: 'Esta coincidencia aparece en:'
    },
    fr: {
      eyebrow: 'La Bible', title: 'Recherche biblique unifiée',
      offline: 'Fonctionne hors ligne', description: 'Recherchez texte, racines, nombres Strong et morphologie, puis ouvrez un verset pour étudier l’original, les traductions et toutes ses occurrences.',
      modes: { word: 'Mot', root: 'Racine', strong: 'Strong', grammar: 'Grammaire' },
      help: {
        word: 'Recherche dans la traduction sélectionnée en ignorant les accents et diacritiques.',
        root: 'Affiche des formes arabes liées avec une analyse de base ; vérifiez toujours le contexte.',
        strong: 'Saisissez H7225 ou G26, un mot original, sa translittération ou sa glose anglaise.',
        grammar: 'Recherchez un code comme V-IAI-3S ou une description comme Verb ou Noun dans les données STEPBible.'
      },
      placeholder: { word: 'Exemple : amour', root: 'Exemple : خلاص', strong: 'Exemple : G26 ou agapē', grammar: 'Exemple : V-IAI-3S ou Verb' },
      translationNames: { ar: 'Arabe', en: 'Anglais', es: 'Espagnol', fr: 'Français' },
      submit: 'Rechercher', loading: 'Préparation des index bibliques locaux…', ready: 'Prêt pour rechercher dans les textes et les données originales.',
      tooShort: 'Saisissez au moins deux caractères.', noResults: 'Aucun résultat correspondant.', results: 'résultats',
      verse: 'Verset', study: 'Étudier le verset', occurrences: 'Tous les versets', showAll: 'Afficher toutes les occurrences',
      loadingStudy: 'Chargement de l’étude du verset…', original: 'Langue originale', translations: 'Comparaison des traductions',
      wordStudy: 'Étude des mots', lexicon: 'Dictionnaire Strong', morphology: 'Analyse morphologique',
      lemma: 'Lemme', pronunciation: 'Translittération', gloss: 'Glose brève', strong: 'Strong',
      unavailable: 'Aucune donnée disponible pour ce verset.', close: 'Fermer', match: 'occurrence',
      error: 'Impossible de charger l’index local. Consultez le journal du navigateur.', occurrenceIntro: 'Cette occurrence apparaît dans :'
    }
  };
  const ui = copy[language];
  const bibleUrls = { ar: 'bible.json', en: 'bible-en.json', es: 'bible-es.json', fr: 'bible-fr.json' };
  const books = globalThis.HOPE_BIBLE_READING_PLAN?.BIBLE_BOOKS || [];
  const booksById = new Map(books.map((book) => [book.id, book]));
  const elements = {
    form: document.getElementById('bibleUnifiedSearchForm'),
    input: document.getElementById('bibleUnifiedSearchInput'),
    translation: document.getElementById('bibleSearchTranslation'),
    status: document.getElementById('bibleUnifiedSearchStatus'),
    results: document.getElementById('bibleUnifiedSearchResults'),
    help: document.getElementById('bibleSearchModeHelp'),
    dialog: document.getElementById('bibleStudyDialog'),
    dialogTitle: document.getElementById('bibleStudyTitle'),
    dialogContent: document.getElementById('bibleStudyContent')
  };
  let mode = 'word';
  let searchIndex;
  let translationRecords;
  const translationPromises = new Map();
  let lastMatches = [];
  let lastQuery = '';

  const normalize = (value) => String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

  function arabicRoot(value) {
    let word = normalize(value).replace(/ه$/u, 'ة');
    word = word.replace(/^(?:وال|فال|بال|كال|لل|ال|و|ف|ب|ك|ل|س)/u, '');
    word = word.replace(/(?:ات|ون|ين|ان|ها|هم|هن|كم|كن|نا|هما|تما|ي|ك|ه|ة)$/u, '');
    return word.replace(/[^ء-ي]/gu, '');
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
  }

  function bookName(id) {
    const book = booksById.get(id);
    return book?.names?.[language] || id;
  }

  function referenceLabel(key) {
    const [book, chapter, verse] = String(key).split(':');
    return `${bookName(book)} ${chapter} : ${verse}`;
  }

  function keyFor(record) {
    return `${record.book}:${Number(record.chapter)}:${Number(record.verse)}`;
  }

  async function fetchJson(url) {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    return response.json();
  }

  async function loadTranslation(code) {
    if (!bibleUrls[code]) {
      const translatedCode = Object.entries(ui.translationNames)
        .find(([, label]) => normalize(label) === normalize(code))?.[0];
      code = translatedCode || language;
    }
    if (!translationPromises.has(code)) {
      translationPromises.set(code, fetchJson(bibleUrls[code]).then((records) => {
        const byReference = new Map(records.map((record) => [keyFor(record), record]));
        return { records, byReference };
      }));
    }
    return translationPromises.get(code);
  }

  function setStatus(message, error = false) {
    elements.status.textContent = message;
    elements.status.classList.toggle('error', error);
  }

  function renderUI() {
    document.getElementById('bibleSearchEyebrow').textContent = ui.eyebrow;
    document.getElementById('bibleSearchHeading').textContent = ui.title;
    document.getElementById('bibleSearchOffline').textContent = ui.offline;
    document.getElementById('bibleSearchDescription').textContent = ui.description;
    document.getElementById('bibleSearchInputLabel').textContent = ui.title;
    document.getElementById('bibleSearchSubmit').textContent = ui.submit;
    elements.translation.innerHTML = Object.entries(ui.translationNames)
      .map(([code, label]) => `<option value="${code}"${code === language ? ' selected' : ''}>${escapeHtml(label)}</option>`)
      .join('');
    document.querySelectorAll('[data-bible-search-mode]').forEach((button) => {
      button.textContent = ui.modes[button.dataset.bibleSearchMode];
    });
    updateMode(mode);
  }

  function updateMode(nextMode) {
    mode = nextMode;
    document.querySelectorAll('[data-bible-search-mode]').forEach((button) => {
      const active = button.dataset.bibleSearchMode === mode;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
    });
    elements.input.placeholder = ui.placeholder[mode];
    elements.help.textContent = ui.help[mode];
    elements.translation.disabled = mode === 'strong' || mode === 'grammar';
  }

  function strongSearch(query) {
    const raw = String(query).trim().toUpperCase();
    const strongMatch = raw.match(/^([HG])(\d+)$/);
    const normalized = strongMatch
      ? `${strongMatch[1]}${strongMatch[2].padStart(4, '0')}`
      : normalize(query).replace(/\s+/g, '');
    const direct = Object.values(searchIndex.strong).filter((entry) => entry.strong.toLowerCase() === normalized.toLowerCase());
    if (direct.length) return direct;
    const term = normalize(query);
    return Object.values(searchIndex.strong).filter((entry) =>
      normalize([entry.strong, entry.dstrong, entry.lemma, entry.transliteration, entry.gloss, entry.morphology].join(' '))
        .includes(term)
    );
  }

  function grammarSearch(query) {
    const term = normalize(query);
    return Object.values(searchIndex.morphology).filter((entry) =>
      normalize(`${entry.code} ${entry.description}`).includes(term)
    );
  }

  function textSearch(query, code) {
    const term = normalize(query);
    const root = arabicRoot(query);
    return translationRecords.byReference && translationRecords.records.filter((record) => {
      const text = normalize(record.text);
      if (mode === 'word') return text.includes(term);
      if (!root || root.length < 2) return false;
      return text.split(' ').some((word) => arabicRoot(word) === root || arabicRoot(word).includes(root));
    }).map((record) => ({ record, code, reference: keyFor(record) }));
  }

  function renderResults(matches, description = '') {
    if (!matches.length) {
      elements.results.innerHTML = `<p class="bible-search-empty">${escapeHtml(ui.noResults)}</p>`;
      setStatus(ui.noResults);
      return;
    }
    const cards = matches.map((item, index) => {
      const reference = item.reference;
      const entry = item.entry;
      const text = item.record?.text || entry?.lemma || entry?.description || '';
      const meta = entry
        ? `${entry.strong || entry.code} · ${entry.gloss || entry.description || ''}`
        : referenceLabel(reference);
      return `<article class="bible-result-card">
        <button type="button" data-bible-study-index="${index}" aria-label="${escapeHtml(`${ui.study}: ${referenceLabel(reference)}`)}">
          <span class="bible-result-reference">${escapeHtml(referenceLabel(reference))}</span>
          <span class="bible-result-meta">${escapeHtml(meta)}</span>
          <span class="bible-result-text">${escapeHtml(text)}</span>
        </button>
      </article>`;
    }).join('');
    elements.results.innerHTML = cards;
    elements.results.querySelectorAll('[data-bible-study-index]').forEach((button) => {
      button.addEventListener('click', () => {
        const item = matches[Number(button.dataset.bibleStudyIndex)];
        openVerseStudy(item.reference, item.entry);
      });
    });
    setStatus(`${matches.length.toLocaleString(language)} ${ui.results}.${description ? ` ${description}` : ''}`);
  }

  async function search() {
    const query = elements.input.value.trim();
    if (query.length < 2) {
      setStatus(ui.tooShort, true);
      return;
    }
    if (!searchIndex) {
      setStatus(ui.loading);
      return;
    }
    setStatus(ui.loading);
    lastQuery = query;
    try {
      let matches;
      if (mode === 'word' || mode === 'root') {
        const selectedCode = elements.translation.value;
        const code = Object.entries(ui.translationNames)
          .find(([candidate, label]) => candidate === selectedCode || normalize(label) === normalize(selectedCode))?.[0] || language;
        translationRecords = await loadTranslation(code);
        matches = textSearch(query, code);
      } else {
        const entries = mode === 'strong' ? strongSearch(query) : grammarSearch(query);
        matches = entries.flatMap((entry) => entry.references.map((reference) => ({
          reference,
          entry,
          record: null
        })));
      }
      const unique = new Map();
      matches.forEach((match) => {
        if (!unique.has(match.reference)) unique.set(match.reference, match);
      });
      lastMatches = [...unique.values()];
      renderResults(lastMatches, mode === 'root' ? ui.help.root : '');
      if (lastMatches.length) elements.results.dataset.occurrences = String(lastMatches.length);
    } catch (error) {
      console.error('Unified Bible search failed.', error);
      setStatus(ui.error, true);
    }
  }

  function referenceToHref(reference) {
    const [book, chapter, verse] = reference.split(':');
    const testament = Number(book.slice(0, 2)) >= 40 ? 'new' : 'old';
    return `bible.html?testament=${testament}&book=${encodeURIComponent(book)}&chapter=${chapter}&verse=${verse}`;
  }

  function occurrenceMarkup(references) {
    if (!references?.length) return '';
    const links = references.map((reference) =>
      `<button type="button" class="occurrence-link" data-study-reference="${escapeHtml(reference)}">${escapeHtml(referenceLabel(reference))}</button>`
    ).join('');
    return `<section class="bible-study-section"><h3>${escapeHtml(ui.occurrences)} (${references.length.toLocaleString(language)})</h3><p>${escapeHtml(ui.occurrenceIntro)}</p><div class="bible-occurrence-grid">${links}</div></section>`;
  }

  function lexiconFile(strong) {
    const match = String(strong).match(/^([HG])(\d+)/);
    return match ? `${match[1] === 'H' ? 'hebrew' : 'greek'}-${Math.floor(Number(match[2]) / 1000)}.json` : '';
  }

  async function loadVerseWords(reference) {
    const book = reference.split(':')[0];
    const [words, study] = await Promise.all([
      fetchJson(`assets/original-language-words/${encodeURIComponent(book)}.json`),
      fetchJson(`assets/original-language-study/${encodeURIComponent(book)}.json`)
    ]);
    return {
      words: words.verses?.[reference] || [],
      study: study.verses?.[reference] || []
    };
  }

  async function wordStudyMarkup(reference) {
    const { words, study } = await loadVerseWords(reference);
    if (!words.length) return `<p>${escapeHtml(ui.unavailable)}</p>`;
    const strongs = words.map((word, index) => {
      const detail = study[index];
      return String(detail?.[0] || word[1] || '');
    }).filter(Boolean);
    const files = [...new Set(strongs.map(lexiconFile).filter(Boolean))];
    const lexicons = await Promise.all(files.map((file) =>
      fetchJson(`assets/original-language-lexicon/${encodeURIComponent(file)}`)
    ));
    const entries = Object.assign({}, ...lexicons.map((item) => item.entries || {}));
    const byStrong = Object.assign({}, ...lexicons.map((item) => item.by_strong || {}));
    const cards = words.map((word, index) => {
      const detail = study[index];
      const strong = String(detail?.[0] || word[1] || '');
      const direct = entries[strong];
      const base = String(strong).match(/^([HG]\d{4})/)?.[1] || '';
      const candidates = (byStrong[base] || []).map((key) => entries[key]).filter(Boolean);
      const lexicon = direct || candidates[0];
      const morph = String(detail?.[1] || word[2] || '');
      return `<article class="bible-word-card" dir="auto">
        <h4 lang="${reference.startsWith('4') || Number(reference.slice(0, 2)) >= 40 ? 'el' : 'he'}">${escapeHtml(word[0])}</h4>
        <dl>
          <dt>${escapeHtml(ui.strong)}</dt><dd>${escapeHtml(strong || '—')}</dd>
          <dt>${escapeHtml(ui.lemma)}</dt><dd>${escapeHtml(lexicon?.lemma || '—')}</dd>
          <dt>${escapeHtml(ui.pronunciation)}</dt><dd>${escapeHtml(lexicon?.transliteration || '—')}</dd>
          <dt>${escapeHtml(ui.gloss)}</dt><dd>${escapeHtml(lexicon?.gloss || '—')}</dd>
          <dt>${escapeHtml(ui.morphology)}</dt><dd><code>${escapeHtml(morph || '—')}</code></dd>
        </dl>
      </article>`;
    }).join('');
    return `<div class="bible-word-grid">${cards}</div>`;
  }

  async function openVerseStudy(reference, selectedEntry) {
    elements.dialogTitle.textContent = referenceLabel(reference);
    elements.dialogContent.innerHTML = `<p class="bible-study-loading">${escapeHtml(ui.loadingStudy)}</p>`;
    if (!elements.dialog.open) elements.dialog.showModal();
    try {
      const translations = await Promise.all(['ar', 'en', 'es', 'fr'].map(async (code) => ({
        code,
        record: (await loadTranslation(code)).byReference.get(reference)
      })));
      const original = await fetchJson('original-language-bible.json');
      const originalVerse = original.verses?.[reference];
      const translationCards = translations.filter((item) => item.record).map((item) =>
        `<article class="bible-translation-card"><h3>${escapeHtml(ui.translationNames[item.code])}</h3><p lang="${item.code}" dir="${item.code === 'ar' ? 'rtl' : 'ltr'}">${escapeHtml(item.record.text)}</p></article>`
      ).join('');
      const originalMarkup = originalVerse
        ? `<p class="bible-original-text" dir="${originalVerse.direction}" lang="${originalVerse.direction === 'rtl' ? 'he' : 'el'}">${escapeHtml(originalVerse.text)}</p>`
        : `<p>${escapeHtml(ui.unavailable)}</p>`;
      const occurrences = selectedEntry?.references || (
        mode === 'word' || mode === 'root' ? lastMatches.map((item) => item.reference) : []
      );
      elements.dialogContent.innerHTML = `
        <section class="bible-study-section"><h3>${escapeHtml(ui.original)}</h3>${originalMarkup}</section>
        <section class="bible-study-section"><h3>${escapeHtml(ui.translations)}</h3><div class="bible-translation-grid">${translationCards}</div></section>
        <section class="bible-study-section"><h3>${escapeHtml(ui.wordStudy)}</h3><div id="bibleDialogWordStudy"><p class="bible-study-loading">${escapeHtml(ui.loadingStudy)}</p></div></section>
        ${occurrenceMarkup(occurrences)}
        <p class="bible-study-open"><a href="${escapeHtml(referenceToHref(reference))}">${escapeHtml(ui.study)} ↗</a></p>`;
      elements.dialogContent.querySelectorAll('[data-study-reference]').forEach((button) => {
        button.addEventListener('click', () => openVerseStudy(button.dataset.studyReference, selectedEntry));
      });
      try {
        document.getElementById('bibleDialogWordStudy').innerHTML = await wordStudyMarkup(reference);
      } catch (error) {
        console.error('Unable to load verse word study.', error);
        document.getElementById('bibleDialogWordStudy').innerHTML = `<p>${escapeHtml(ui.unavailable)}</p>`;
      }
    } catch (error) {
      console.error('Unable to open verse study.', error);
      elements.dialogContent.innerHTML = `<p class="status-message error">${escapeHtml(ui.error)}</p>`;
    }
  }

  function wireEvents() {
    elements.form.addEventListener('submit', (event) => {
      event.preventDefault();
      search();
    });
    document.querySelectorAll('[data-bible-search-mode]').forEach((button) => {
      button.addEventListener('click', () => updateMode(button.dataset.bibleSearchMode));
    });
    document.getElementById('bibleStudyClose').addEventListener('click', () => elements.dialog.close());
    elements.dialog.addEventListener('click', (event) => {
      if (event.target === elements.dialog) elements.dialog.close();
    });
  }

  async function initialize() {
    renderUI();
    wireEvents();
    setStatus(ui.loading);
    document.getElementById('bibleStudyClose').setAttribute('aria-label', ui.close);
    document.getElementById('bibleStudyKicker').textContent = ui.verse;
    try {
      searchIndex = await fetchJson('assets/bible-search-index.json');
      if (!searchIndex?.strong || !searchIndex?.morphology) throw new Error('Unsupported Bible search index schema.');
      setStatus(ui.ready);
    } catch (error) {
      console.error('Unable to initialize unified Bible search.', error);
      setStatus(ui.error, true);
    }
    const parameters = new URLSearchParams(location.search);
    const requestedMode = parameters.get('mode');
    const requestedQuery = parameters.get('q');
    if (requestedMode && ['word', 'root', 'strong', 'grammar'].includes(requestedMode)) {
      updateMode(requestedMode);
    }
    if (requestedQuery) {
      elements.input.value = requestedQuery;
      search();
    }
  }

  initialize();
})();
