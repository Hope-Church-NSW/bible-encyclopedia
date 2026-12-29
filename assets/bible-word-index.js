(() => {
  'use strict';

  const language = ['ar', 'en', 'es', 'fr'].includes(localStorage.getItem('bibleAppLanguage'))
    ? localStorage.getItem('bibleAppLanguage')
    : 'ar';
  const bibleUrls = { ar: 'bible.json', en: 'bible-en.json', es: 'bible-es.json', fr: 'bible-fr.json' };
  const copy = {
    ar: {
      count: 'مرة في هذا النص', occurrences: 'مواضع', search: 'عرض كل الآيات', study: 'دراسة كلمات أصل الآية',
      note: 'العدد والورود تخص كلمة الترجمة المختارة. وسوم سترونج والصرف محفوظة لنص الأصل وليست محاذاة آلية بين العربية والكلمات الأصلية.',
      loading: 'جارٍ إعداد فهرس كلمات الكتاب…', close: 'إغلاق', unavailable: 'تعذر تحميل فهرس الكلمات.'
    },
    en: {
      count: 'times in this text', occurrences: 'Occurrences', search: 'Show all verses', study: 'Study original words',
      note: 'Counts and occurrences belong to this translation. Strong and morphology tags belong to the source text and are not an automatic word alignment.',
      loading: 'Preparing Bible word index…', close: 'Close', unavailable: 'The word index could not be loaded.'
    },
    es: {
      count: 'veces en este texto', occurrences: 'Apariciones', search: 'Mostrar todos los versículos', study: 'Estudiar palabras originales',
      note: 'El recuento y las apariciones pertenecen a esta traducción. Las etiquetas Strong y morfológicas pertenecen al texto original y no son una alineación automática entre palabras.',
      loading: 'Preparando el índice de palabras…', close: 'Cerrar', unavailable: 'No se pudo cargar el índice de palabras.'
    },
    fr: {
      count: 'fois dans ce texte', occurrences: 'Occurrences', search: 'Afficher tous les versets', study: 'Étudier les mots originaux',
      note: 'Le nombre et les occurrences concernent cette traduction. Les balises Strong et morphologiques appartiennent au texte original et ne constituent pas un alignement automatique des mots.',
      loading: 'Préparation de l’index des mots…', close: 'Fermer', unavailable: 'Impossible de charger l’index des mots.'
    }
  };
  const ui = copy[language];
  const indexPromise = fetch(bibleUrls[language], { cache: 'no-cache' })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((records) => {
      const index = new Map();
      records.forEach((record) => {
        const reference = `${record.book}:${record.chapter}:${record.verse}`;
        uniqueTokens(record.text).forEach((token) => {
          if (!index.has(token)) index.set(token, []);
          index.get(token).push(reference);
        });
      });
      return { records, index };
    });
  let popover;
  let activeElement;
  let hoverTimer;
  let touchStart;
  let suppressClickUntil = 0;

  function normalize(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .toLocaleLowerCase();
  }

  function tokenize(value) {
    return String(value || '').match(/[\p{L}\p{M}\p{N}]+(?:[’'-][\p{L}\p{M}\p{N}]+)*/gu) || [];
  }

  function uniqueTokens(value) {
    return [...new Set(tokenize(value).map(normalize).filter((token) => token.length > 1))];
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
  }

  function referenceLabel(reference) {
    const [book, chapter, verse] = reference.split(':');
    const books = globalThis.HOPE_BIBLE_BOOK_NAMES;
    return `${books?.[book] || book} ${chapter}:${verse}`;
  }

  function referenceHref(reference) {
    const [book, chapter, verse] = reference.split(':');
    const testament = Number(book.slice(0, 2)) >= 40 ? 'new' : 'old';
    return `bible.html?testament=${testament}&book=${encodeURIComponent(book)}&chapter=${encodeURIComponent(chapter)}&verse=${encodeURIComponent(verse)}`;
  }

  function ensurePopover() {
    if (popover) return popover;
    popover = document.createElement('aside');
    popover.className = 'bible-word-popover';
    popover.hidden = true;
    popover.setAttribute('role', 'dialog');
    popover.addEventListener('click', (event) => event.stopPropagation());
    document.body.append(popover);
    return popover;
  }

  function positionPopover(element) {
    const rect = element.getBoundingClientRect();
    const width = Math.min(390, window.innerWidth - 24);
    const left = Math.max(12, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 12));
    const topSpace = rect.top - 12;
    const measuredHeight = popover.getBoundingClientRect().height;
    const top = topSpace >= measuredHeight
      ? topSpace - measuredHeight
      : Math.min(rect.bottom + 12, window.innerHeight - measuredHeight - 12);
    popover.style.left = `${left}px`;
    popover.style.top = `${Math.max(12, top)}px`;
  }

  function closePopover() {
    clearTimeout(hoverTimer);
    if (popover) popover.hidden = true;
    activeElement = null;
  }

  async function showPopover(element, pinned) {
    clearTimeout(hoverTimer);
    if (activeElement === element && popover && !popover.hidden) {
      popover.dataset.pinned = 'true';
      return;
    }
    activeElement = element;
    const token = element.dataset.indexedWord;
    const display = element.textContent;
    ensurePopover();
    popover.dataset.pinned = 'true';
    popover.innerHTML = `<div class="bible-word-popover-head"><div><h3>${escapeHtml(display)}</h3><span class="bible-word-popover-count">${escapeHtml(ui.loading)}</span></div><button type="button" class="bible-word-popover-close" aria-label="${escapeHtml(ui.close)}">×</button></div>`;
    popover.hidden = false;
    popover.querySelector('.bible-word-popover-close').addEventListener('click', closePopover);
    positionPopover(element);
    try {
      const { index } = await indexPromise;
      const references = index.get(token) || [];
      if (activeElement !== element || popover.hidden) return;
      const [book, chapter, verse] = String(element.dataset.verseReference || '').split(':');
      const verseHref = `${referenceHref(element.dataset.verseReference)}&feature=language`;
      popover.innerHTML = `
        <div class="bible-word-popover-head">
          <div><h3>${escapeHtml(display)}</h3><span class="bible-word-popover-count">${references.length.toLocaleString(language)} ${escapeHtml(ui.count)}</span></div>
          <button type="button" class="bible-word-popover-close" aria-label="${escapeHtml(ui.close)}">×</button>
        </div>
        <p class="bible-word-popover-note">${escapeHtml(ui.note)}</p>
        <div class="bible-word-popover-references">
          ${references.slice(0, 12).map((reference) => `<button type="button" class="bible-word-reference" data-reference="${escapeHtml(reference)}">${escapeHtml(referenceLabel(reference))}</button>`).join('')}
        </div>
        <div class="bible-word-popover-actions">
          <a href="research-workspace.html?q=${encodeURIComponent(display)}&mode=word">${escapeHtml(ui.search)} (${references.length.toLocaleString(language)})</a>
          <a href="${escapeHtml(verseHref)}">${escapeHtml(ui.study)}</a>
        </div>`;
      popover.querySelector('.bible-word-popover-close').addEventListener('click', closePopover);
      popover.querySelectorAll('[data-reference]').forEach((button) => {
        button.addEventListener('click', () => {
          window.location.assign(referenceHref(button.dataset.reference));
        });
      });
      positionPopover(element);
    } catch (error) {
      console.error('Unable to build Bible word index.', error);
      if (activeElement !== element || popover.hidden) return;
      popover.querySelector('.bible-word-popover-count').textContent = ui.unavailable;
    }
  }

  function enhanceElement(element, verse) {
    if (!element || element.dataset.wordsIndexed === 'true' || !verse?.text) return;
    element.dataset.wordsIndexed = 'true';
    const number = element.querySelector('.verse-number');
    const prefix = number ? number.outerHTML : '';
    const text = tokenize(verse.text).reduce((html, token) => {
      const normalized = normalize(token);
      const start = html.source.indexOf(token, html.offset);
      if (start < 0) return html;
      html.parts.push(escapeHtml(html.source.slice(html.offset, start)));
      html.parts.push(`<span class="indexed-bible-word" tabindex="0" role="button" data-indexed-word="${escapeHtml(normalized)}" data-verse-reference="${escapeHtml(`${verse.book}:${verse.chapter}:${verse.verse}`)}">${escapeHtml(token)}</span>`);
      html.offset = start + token.length;
      return html;
    }, { source: String(verse.text), offset: 0, parts: [] });
    text.parts.push(escapeHtml(text.source.slice(text.offset)));
    element.innerHTML = `${prefix}${text.parts.join('')}`;
  }

  globalThis.enhanceBibleWords = enhanceElement;

  document.addEventListener('mouseover', (event) => {
    const word = event.target.closest?.('.indexed-bible-word');
    if (!word || event.pointerType === 'touch') return;
    if (popover && !popover.hidden && activeElement !== word) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => showPopover(word, false), 650);
  });
  document.addEventListener('focusin', (event) => {
    const word = event.target.closest?.('.indexed-bible-word');
    if (word) showPopover(word, false);
  });
  document.addEventListener('click', (event) => {
    if (Date.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const word = event.target.closest?.('.indexed-bible-word');
    if (word) {
      clearTimeout(hoverTimer);
      event.stopPropagation();
      event.preventDefault();
      showPopover(word, true);
      return;
    }
    if (popover && !popover.contains(event.target)) closePopover();
  }, true);
  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch') return;
    const word = event.target.closest?.('.indexed-bible-word');
    if (word) touchStart = { word, x: event.clientX, y: event.clientY };
  }, { capture: true, passive: true });
  document.addEventListener('pointerup', (event) => {
    if (event.pointerType !== 'touch' || !touchStart) return;
    const moved = Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y);
    const word = touchStart.word;
    touchStart = null;
    if (moved > 10 || !word.isConnected) return;
    suppressClickUntil = Date.now() + 450;
    event.preventDefault();
    event.stopPropagation();
    showPopover(word, true);
  }, { capture: true, passive: false });
  document.addEventListener('pointercancel', () => {
    touchStart = null;
  }, { capture: true, passive: true });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePopover();
  });
  window.addEventListener('resize', closePopover);
})();
