(function () {
    const TRANSLATION_VERSION = '20261209-7';
    const pageName = location.pathname.split('/').pop() || 'index.html';
    const translationBundle = pageName.replace(/\.html$/, '.json');
    const PROJECT_PREFERENCES_KEY = 'bibleReaderPreferencesV1';
    const LANGUAGE_POSITION_KEY = 'projectLanguagePosition';
    const SUPPORTED_LANGUAGES = ['ar', 'en', 'es', 'fr'];
    const storedLanguage = localStorage.getItem('bibleAppLanguage');
    const selectedLanguage = SUPPORTED_LANGUAGES.includes(storedLanguage) ? storedLanguage : 'ar';
    const TRANSLATION_SESSION_KEY = `projectTranslations:${selectedLanguage}:${TRANSLATION_VERSION}:${translationBundle}`;
    const RUNTIME_UI = {
        ar: {
            languageButton: 'اختيار اللغة',
            switchLanguage: 'التبديل إلى الإنجليزية',
            nextLanguage: '🌐 English',
            languageMenu: 'اختيار اللغة',
            closeLanguageMenu: 'إغلاق قائمة اللغات',
            settings: 'إعدادات المشروع',
            closeSettings: 'إغلاق الإعدادات',
            fontType: 'نوع الخط',
            clearFont: 'خط واضح',
            naskh: 'نسخ عربي',
            serif: 'خط تقليدي',
            mono: 'خط ثابت العرض',
            fontSize: 'حجم الخط',
            background: 'الخلفية',
            blue: 'أزرق',
            white: 'أبيض',
            black: 'أسود',
            settingsButton: 'الإعدادات',
            openSettings: 'فتح الإعدادات',
            home: 'الرئيسية',
            studies: 'الدراسات',
            messiahProphecies: 'المسيح في النبوات',
            biblicalBooks: '📖 الأسفار الكتابية',
            brandName: 'موسوعة الكتاب المقدس',
            brandChurch: 'كنيسة رجاء الأمم سيدني',
            logoAlt: 'شعار كنيسة رجاء الأمم سيدني'
        },
        en: {
            languageButton: 'Language',
            switchLanguage: 'Switch to Spanish',
            nextLanguage: '🌐 Español',
            languageMenu: 'Choose language',
            closeLanguageMenu: 'Close language menu',
            settings: 'Project settings',
            closeSettings: 'Close settings',
            fontType: 'Font type',
            clearFont: 'Clear font',
            naskh: 'Arabic Naskh',
            serif: 'Traditional font',
            mono: 'Monospace',
            fontSize: 'Font size',
            background: 'Background',
            blue: 'Blue',
            white: 'White',
            black: 'Black',
            settingsButton: 'Settings',
            openSettings: 'Open settings',
            home: 'Home',
            studies: 'Studies',
            messiahProphecies: 'Christ in Prophecies',
            biblicalBooks: '📖 Biblical Books',
            brandName: 'Bible Encyclopedia',
            brandChurch: 'Hope of Nations Church Sydney',
            logoAlt: 'Hope of Nations Church Sydney logo'
        },
        es: {
            languageButton: 'Idioma',
            switchLanguage: 'Cambiar a árabe',
            nextLanguage: '🌐 العربية',
            languageMenu: 'Elegir idioma',
            closeLanguageMenu: 'Cerrar menú de idiomas',
            settings: 'Configuración del proyecto',
            closeSettings: 'Cerrar configuración',
            fontType: 'Tipo de letra',
            clearFont: 'Fuente clara',
            naskh: 'Naskh árabe',
            serif: 'Fuente tradicional',
            mono: 'Monoespaciada',
            fontSize: 'Tamaño de fuente',
            background: 'Fondo',
            blue: 'Azul',
            white: 'Blanco',
            black: 'Negro',
            settingsButton: 'Configuración',
            openSettings: 'Abrir configuración',
            home: 'Inicio',
            studies: 'Estudios',
            messiahProphecies: 'Cristo en las profecías',
            biblicalBooks: '📖 Libros bíblicos',
            brandName: 'Enciclopedia de la Biblia',
            brandChurch: 'Iglesia Esperanza de las Naciones de Sídney',
            logoAlt: 'Logotipo de la Iglesia Esperanza de las Naciones de Sídney'
        },
        fr: {
            languageButton: 'Langue',
            switchLanguage: 'Passer à l’arabe',
            nextLanguage: '🌐 العربية',
            languageMenu: 'Choisir la langue',
            closeLanguageMenu: 'Fermer le menu des langues',
            settings: 'Paramètres du projet',
            closeSettings: 'Fermer les paramètres',
            fontType: 'Police',
            clearFont: 'Police lisible',
            naskh: 'Naskh arabe',
            serif: 'Police traditionnelle',
            mono: 'Monospace',
            fontSize: 'Taille de police',
            background: 'Arrière-plan',
            blue: 'Bleu',
            white: 'Blanc',
            black: 'Noir',
            settingsButton: 'Paramètres',
            openSettings: 'Ouvrir les paramètres',
            home: 'Accueil',
            studies: 'Études',
            messiahProphecies: 'Le Christ dans les prophéties',
            biblicalBooks: '📖 Livres bibliques',
            brandName: 'Encyclopédie biblique',
            brandChurch: 'Église Espoir des Nations de Sydney',
            logoAlt: 'Logo de l’Église Espoir des Nations de Sydney'
        }
    };
    const runtimeUi = RUNTIME_UI[selectedLanguage];
    const PROJECT_FONTS = {
        default: 'Arial, "Helvetica Neue", Tahoma, sans-serif',
        naskh: '"Geeza Pro", "Noto Naskh Arabic", "Traditional Arabic", serif',
        serif: 'Georgia, "Times New Roman", "Geeza Pro", serif',
        mono: '"Courier New", "Noto Sans Mono", monospace'
    };
    const isBiblePage = location.pathname.endsWith('/bible.html') || location.pathname.endsWith('bible.html');
    document.documentElement.lang = selectedLanguage;
    document.documentElement.dir = selectedLanguage === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = document.documentElement.dir;

    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport && !viewport.content.includes('viewport-fit=')) {
        viewport.content = `${viewport.content}, viewport-fit=cover`;
    }

    const manifest = document.createElement('link');
    manifest.rel = 'manifest';
    manifest.href = 'manifest.webmanifest';
    document.head.appendChild(manifest);

    const favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.type = 'image/png';
    favicon.sizes = '48x48';
    favicon.href = 'assets/app-icons/favicon-48.png';
    document.head.appendChild(favicon);

    const appleTouchIcon = document.createElement('link');
    appleTouchIcon.rel = 'apple-touch-icon';
    appleTouchIcon.sizes = '180x180';
    appleTouchIcon.href = 'assets/app-icons/apple-touch-icon-180.png';
    document.head.appendChild(appleTouchIcon);

    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        window.addEventListener('load', async () => {
            try {
                await navigator.serviceWorker.register('service-worker.js?v=31', { updateViaCache: 'none' });
                const registration = await navigator.serviceWorker.ready;
                if (registration.active && navigator.onLine) {
                    const cacheSite = () => registration.active.postMessage('CACHE_PUBLISHED_SITE');
                    if ('requestIdleCallback' in window) requestIdleCallback(cacheSite, { timeout: 5000 });
                    else setTimeout(cacheSite, 1000);
                }
            } catch (error) {
                console.error('Unable to enable offline access.', error);
            }
        });
    }

    function decodeTranslationEntities(value) {
        return String(value || '')
            .replace(/&nbsp;/gi, ' ')
            .replace(/&amp;/gi, '&')
            .replace(/&quot;/gi, '"')
            .replace(/&#39;|&apos;/gi, "'")
            .replace(/&lt;/gi, '<')
            .replace(/&gt;/gi, '>');
    }

    function normalizeTranslationKey(value) {
        return decodeTranslationEntities(value).replace(/\s+/g, ' ').trim();
    }

    function translatePattern(value) {
        const patterns = selectedLanguage === 'es'
            ? [
                [/^الأصحاح\s+(\d+)$/, 'Capítulo $1'],
                [/^(\d+)\s+سفرًا$/, '$1 libros'],
                [/^نتائج البحث عن:\s*(.+)$/, 'Resultados de búsqueda para: $1']
            ]
            : selectedLanguage === 'fr'
                ? [
                    [/^الأصحاح\s+(\d+)$/, 'Chapitre $1'],
                    [/^(\d+)\s+سفرًا$/, '$1 livres'],
                    [/^نتائج البحث عن:\s*(.+)$/, 'Résultats de recherche pour : $1']
                ]
            : [
                [/^الأصحاح\s+(\d+)$/, 'Chapter $1'],
                [/^(\d+)\s+سفرًا$/, '$1 Books'],
                [/^نتائج البحث عن:\s*(.+)$/, 'Search results for: $1']
            ];
        for (const [pattern, replacement] of patterns) {
            if (pattern.test(value)) return value.replace(pattern, replacement);
        }
        return '';
    }

    function revealProjectPage() {
        document.documentElement.classList.remove('project-english-pending');
        document.documentElement.style.removeProperty('visibility');
        document.body.classList.add('project-runtime-ready');
    }

    function translateElement(root, translations) {
        const scope = root && root.nodeType === Node.ELEMENT_NODE ? root : document.body;
        if (!scope) return;
        const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode);
        textNodes.forEach((node) => {
            if (!node.parentElement || /^(SCRIPT|STYLE|PRE|TEXTAREA)$/.test(node.parentElement.tagName)) return;
            const key = normalizeTranslationKey(node.nodeValue);
            const firstArabicIndex = key.search(/[\u0600-\u06ff]/);
            const lastArabicIndex = key.search(/[\u0600-\u06ff](?![\s\S]*[\u0600-\u06ff])/);
            const undecoratedKey = firstArabicIndex >= 0 && (firstArabicIndex > 0 || lastArabicIndex < key.length - 1)
                ? key.slice(firstArabicIndex, lastArabicIndex + 1)
                : '';
            const translation = translations[key]
                || (undecoratedKey && translations[undecoratedKey]
                    ? `${key.slice(0, firstArabicIndex)}${translations[undecoratedKey]}${key.slice(lastArabicIndex + 1)}`
                    : '')
                || translatePattern(key);
            if (!key || key.length === 1 || !translation) return;
            const leading = node.nodeValue.match(/^\s*/)[0];
            const trailing = node.nodeValue.match(/\s*$/)[0];
            node.nodeValue = `${leading}${translation}${trailing}`;
        });
        const attributeElements = [
            ...(scope.matches('[title], [placeholder], [aria-label], [alt]') ? [scope] : []),
            ...scope.querySelectorAll('[title], [placeholder], [aria-label], [alt]')
        ];
        attributeElements.forEach((element) => {
            ['title', 'placeholder', 'aria-label', 'alt'].forEach((attribute) => {
                const value = element.getAttribute(attribute);
                const translation = translations[normalizeTranslationKey(value)];
                if (translation) element.setAttribute(attribute, translation);
            });
        });
    }

    async function applyProjectTranslations() {
        if (selectedLanguage === 'ar') return;
        try {
            let translationText = sessionStorage.getItem(TRANSLATION_SESSION_KEY);
            if (!translationText) {
                const directory = ['es', 'fr'].includes(selectedLanguage)
                    ? `assets/project-translations-pages-${selectedLanguage}`
                    : 'assets/project-translations-pages';
                const response = await fetch(`${directory}/${translationBundle}?v=${TRANSLATION_VERSION}`);
                if (!response.ok) throw new Error(`Translation file returned ${response.status}`);
                translationText = await response.text();
                try {
                    sessionStorage.setItem(TRANSLATION_SESSION_KEY, translationText);
                } catch (_) {
                    // Translation still works when storage quota is unavailable.
                }
            }
            const translations = Object.fromEntries(Object.entries(JSON.parse(translationText))
                .map(([key, value]) => [normalizeTranslationKey(key), decodeTranslationEntities(value)]));
            const titleKey = normalizeTranslationKey(document.title);
            if (translations[titleKey]) document.title = translations[titleKey];
            translateElement(document.body, translations);
            new MutationObserver((mutations) => {
                const translationRoots = new Set();
                mutations.forEach((mutation) => mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) translationRoots.add(node);
                    else if (node.nodeType === Node.TEXT_NODE && node.parentElement) translationRoots.add(node.parentElement);
                }));
                translationRoots.forEach((root) => translateElement(root, translations));
            }).observe(document.body, { childList: true, subtree: true });
        } catch (error) {
            console.error(`Unable to load ${selectedLanguage} translations.`, error);
            if (selectedLanguage === 'fr') {
                document.documentElement.classList.add('project-translation-unavailable');
                const notice = document.createElement('main');
                notice.className = 'project-translation-notice';
                const heading = document.createElement('h1');
                heading.textContent = 'Traduction française indisponible';
                const message = document.createElement('p');
                message.textContent = 'La traduction française complète de cette page n’est pas encore disponible. Aucune traduction automatique non vérifiée n’est affichée.';
                const button = document.createElement('button');
                button.type = 'button';
                button.textContent = 'Continuer en arabe';
                button.addEventListener('click', () => selectProjectLanguage('ar'));
                notice.append(heading, message, button);
                document.body.replaceChildren(notice);
            }
        }
    }

    function removeBlankDisplayLines(root) {
        const scope = root && root.nodeType === Node.ELEMENT_NODE ? root : document.body;
        if (!scope) return;
        scope.querySelectorAll('br + br').forEach((element) => element.remove());
        const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach((node) => {
            if (node.parentElement && /^(SCRIPT|STYLE|PRE|TEXTAREA)$/.test(node.parentElement.tagName)) return;
            if (node.parentElement && /^(P|LI)$/.test(node.parentElement.tagName) && !node.nodeValue.trim()) {
                node.nodeValue = '';
                return;
            }
            const compacted = node.nodeValue.replace(/(\r?\n[ \t]*){2,}/g, '\n');
            if (compacted !== node.nodeValue) node.nodeValue = compacted;
        });
    }

    window.removeProjectBlankLines = removeBlankDisplayLines;
    removeBlankDisplayLines(document.body);
    let blankLineFrame = 0;
    const blankLineRoots = new Set();
    new MutationObserver((mutations) => {
        mutations.forEach((mutation) => mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) blankLineRoots.add(node);
            else if (node.nodeType === Node.TEXT_NODE && node.parentElement) blankLineRoots.add(node.parentElement);
        }));
        if (blankLineFrame || !blankLineRoots.size) return;
        blankLineFrame = requestAnimationFrame(() => {
            blankLineFrame = 0;
            const roots = [...blankLineRoots];
            blankLineRoots.clear();
            roots.forEach(removeBlankDisplayLines);
        });
    }).observe(document.body, { childList: true, subtree: true });

    const prefetchedPages = new Set();
    const translationPrefetches = new Map();
    function prefetchTranslation(destination) {
        if (selectedLanguage === 'ar') return null;
        const bundle = destination.pathname.split('/').pop().replace(/\.html$/, '.json');
        const storageKey = `projectTranslations:${selectedLanguage}:${TRANSLATION_VERSION}:${bundle}`;
        if (sessionStorage.getItem(storageKey)) return null;
        if (translationPrefetches.has(bundle)) return translationPrefetches.get(bundle);
        const directory = ['es', 'fr'].includes(selectedLanguage)
            ? `assets/project-translations-pages-${selectedLanguage}`
            : 'assets/project-translations-pages';
        const pending = fetch(`${directory}/${bundle}?v=${TRANSLATION_VERSION}`)
            .then((response) => {
                if (!response.ok) throw new Error(`Translation file returned ${response.status}`);
                return response.text();
            })
            .then((translationText) => {
                try {
                    sessionStorage.setItem(storageKey, translationText);
                } catch (_) {
                    // Navigation continues when storage quota is unavailable.
                }
            })
            .catch(() => undefined);
        translationPrefetches.set(bundle, pending);
        return pending;
    }
    function prefetchPage(link) {
        if (!link || link.target || link.hasAttribute('download')) return null;
        const destination = new URL(link.href, location.href);
        if (destination.origin !== location.origin || destination.pathname === location.pathname || !destination.pathname.endsWith('.html')) return null;
        if (!prefetchedPages.has(destination.href)) {
            prefetchedPages.add(destination.href);
            const prefetch = document.createElement('link');
            prefetch.rel = 'prefetch';
            prefetch.href = destination.href;
            document.head.appendChild(prefetch);
        }
        return prefetchTranslation(destination);
    }
    document.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest('a[href]');
        const pendingTranslation = prefetchPage(link);
        if (!pendingTranslation) return;
        event.preventDefault();
        pendingTranslation.finally(() => location.assign(link.href));
    });
    document.addEventListener('pointerover', (event) => prefetchPage(event.target.closest('a[href]')), { passive: true });
    document.addEventListener('touchstart', (event) => prefetchPage(event.target.closest('a[href]')), { passive: true });
    const prefetchLinkedPages = () => document.querySelectorAll('a[href]').forEach(prefetchPage);
    if ('requestIdleCallback' in window) requestIdleCallback(prefetchLinkedPages, { timeout: 1500 });
    else setTimeout(prefetchLinkedPages, 500);

    function selectProjectLanguage(language) {
        sessionStorage.setItem(LANGUAGE_POSITION_KEY, JSON.stringify({
            href: `${location.pathname}${location.search}${location.hash}`,
            x: window.scrollX,
            y: window.scrollY,
            savedAt: Date.now()
        }));
        localStorage.setItem('bibleAppLanguage', language);
        location.reload();
    }

    function restoreLanguagePosition() {
        let position;
        try {
            position = JSON.parse(sessionStorage.getItem(LANGUAGE_POSITION_KEY) || 'null');
        } catch (error) {
            console.warn('Unable to restore the page position after changing language.', error);
        }
        sessionStorage.removeItem(LANGUAGE_POSITION_KEY);
        if (
            !position
            || position.href !== `${location.pathname}${location.search}${location.hash}`
            || Date.now() - position.savedAt > 30000
        ) return;
        const restore = () => window.scrollTo(position.x || 0, position.y || 0);
        requestAnimationFrame(restore);
        [250, 800, 1800].forEach((delay) => setTimeout(restore, delay));
    }

    function readProjectPreferences() {
        try {
            const stored = JSON.parse(localStorage.getItem(PROJECT_PREFERENCES_KEY) || '{}');
            return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
        } catch (error) {
            console.warn('Unable to read project display settings.', error);
            return {};
        }
    }

    const projectPreferences = Object.assign(
        { theme: 'blue', font: 'default', size: 21 },
        readProjectPreferences()
    );
    const PROJECT_BASE_FONT_SIZE = 21;
    const projectFontBaselines = new Map();
    let projectFontScalingReady = false;

    function isProjectTextElement(element) {
        if (!(element instanceof HTMLElement) || element.closest('svg')) return false;
        if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(element.tagName)) return false;
        return element.matches('input, textarea, select, option')
            || Array.from(element.childNodes).some((node) =>
                node.nodeType === Node.TEXT_NODE && /\S/.test(node.textContent || '')
            );
    }

    function collectProjectFontBaselines(root) {
        const elements = [];
        if (root instanceof HTMLElement) elements.push(root);
        if (root.querySelectorAll) elements.push(...root.querySelectorAll('*'));
        elements.forEach((element) => {
            if (!isProjectTextElement(element) || projectFontBaselines.has(element)) return;
            const fontSize = Number.parseFloat(getComputedStyle(element).fontSize);
            if (!Number.isFinite(fontSize)) return;
            projectFontBaselines.set(element, {
                fontSize,
                inlineValue: element.style.getPropertyValue('font-size'),
                inlinePriority: element.style.getPropertyPriority('font-size')
            });
        });
    }

    function restoreProjectFontBaselines() {
        projectFontBaselines.forEach((baseline, element) => {
            if (!element.isConnected) {
                projectFontBaselines.delete(element);
                return;
            }
            if (baseline.inlineValue) {
                element.style.setProperty('font-size', baseline.inlineValue, baseline.inlinePriority);
            } else {
                element.style.removeProperty('font-size');
            }
        });
    }

    function applyProjectFontScale(size) {
        projectPreferences.size = Math.min(30, Math.max(17, Number(size) || PROJECT_BASE_FONT_SIZE));
        const scale = projectPreferences.size / PROJECT_BASE_FONT_SIZE;
        document.documentElement.style.setProperty('--project-font-scale', String(scale));
        const sizeRange = document.querySelector('.project-setting-range');
        const sizeValue = document.querySelector('.project-setting-size-value');
        if (sizeRange && sizeRange.value !== String(projectPreferences.size)) {
            sizeRange.value = String(projectPreferences.size);
        }
        if (sizeValue && sizeValue.textContent !== `${projectPreferences.size} px`) {
            sizeValue.textContent = `${projectPreferences.size} px`;
        }
        if (!projectFontScalingReady) return;
        if (scale === 1) {
            restoreProjectFontBaselines();
            return;
        }
        projectFontBaselines.forEach((baseline, element) => {
            if (!element.isConnected) {
                projectFontBaselines.delete(element);
                return;
            }
            element.style.setProperty('font-size', `${baseline.fontSize * scale}px`, 'important');
        });
    }

    const BIBLE_REFERENCE_SELECTOR = '[class*="reference"], [class*="Reference"], [class*="citation"], [class*="Citation"], [id*="reference"], [id*="Reference"], [data-bible-reference], .verbatim-study pre, #studyText';

    function escapeReferenceHtml(value) {
        return String(value).replace(/[&<>"']/g, (character) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[character]);
    }

    function bibleReferenceDirection(book) {
        return /[\u0590-\u08FF]/u.test(String(book)) ? 'rtl' : 'ltr';
    }

    function bibleReferenceNumbersMarkup(chapter, verse, rangeSeparator, rangeEnd, direction) {
        const verseText = `${verse}${rangeSeparator ? `${rangeSeparator}${rangeEnd}` : ''}`;
        return `<bdi class="project-bible-reference-numbers" dir="${direction}"><bdi class="project-bible-reference-chapter" dir="ltr">${escapeReferenceHtml(chapter)}</bdi><span class="project-bible-reference-numbers-separator" dir="ltr"> : </span><bdi class="project-bible-reference-verse" dir="ltr">${escapeReferenceHtml(verseText)}</bdi></bdi>`;
    }

    function createBibleReferenceNumberLabel(chapter, verse, rangeSeparator, rangeEnd, direction) {
        const numberText = `${chapter} : ${verse}${rangeSeparator ? `${rangeSeparator}${rangeEnd}` : ''}`;
        const numbers = document.createElement('bdi');
        numbers.className = 'project-bible-reference-numbers';
        numbers.dir = direction;

        const chapterLabel = document.createElement('bdi');
        chapterLabel.className = 'project-bible-reference-chapter';
        chapterLabel.dir = 'ltr';
        chapterLabel.textContent = chapter;

        const separator = document.createElement('span');
        separator.className = 'project-bible-reference-numbers-separator';
        separator.dir = 'ltr';
        separator.textContent = ' : ';

        const verseLabel = document.createElement('bdi');
        verseLabel.className = 'project-bible-reference-verse';
        verseLabel.dir = 'ltr';
        verseLabel.textContent = `${verse}${rangeSeparator ? `${rangeSeparator}${rangeEnd}` : ''}`;

        numbers.append(chapterLabel, separator, verseLabel);
        return { numbers, numberText };
    }

    function createBibleReferenceElement(book, chapter, verse, rangeSeparator, rangeEnd) {
        const direction = bibleReferenceDirection(book);
        const { numbers, numberText } = createBibleReferenceNumberLabel(chapter, verse, rangeSeparator, rangeEnd, direction);
        const reference = document.createElement('span');
        reference.className = 'project-bible-reference';
        reference.dir = direction;
        reference.setAttribute('aria-label', `${book} ${numberText}`);

        const bookLabel = document.createElement('bdi');
        bookLabel.className = 'project-bible-reference-book';
        bookLabel.dir = 'auto';
        bookLabel.textContent = book;

        reference.append(bookLabel, document.createTextNode(' '), numbers);
        return reference;
    }

    function formatBibleReferenceMarkup(value) {
        const text = String(value ?? '');
        const match = text.match(/^(\s*)(.+?)\s+(\d+)\s*:\s*(\d+)(?:\s*([-–])\s*(\d+))?(\s*)$/u);
        if (match) {
            const [, leading, book, chapter, verse, rangeSeparator, rangeEnd, trailing] = match;
            const numberText = `${chapter} : ${verse}${rangeSeparator ? `${rangeSeparator}${rangeEnd}` : ''}`;
            const direction = bibleReferenceDirection(book);
            const numbers = bibleReferenceNumbersMarkup(chapter, verse, rangeSeparator, rangeEnd, direction);
            return `${escapeReferenceHtml(leading)}<span class="project-bible-reference" dir="${direction}" aria-label="${escapeReferenceHtml(`${book} ${numberText}`)}"><bdi class="project-bible-reference-book" dir="auto">${escapeReferenceHtml(book)}</bdi> ${numbers}</span>${escapeReferenceHtml(trailing)}`;
        }
        const direction = document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
        return escapeReferenceHtml(text).replace(/(\d+)\s*:\s*(\d+)(?:\s*([-–])\s*(\d+))?/g, (_, chapter, verse, rangeSeparator, rangeEnd) =>
            bibleReferenceNumbersMarkup(chapter, verse, rangeSeparator, rangeEnd, direction)
        );
    }

    window.formatBibleReferenceMarkup = formatBibleReferenceMarkup;

    function formatBibleReferences(root) {
        const containers = [];
        if (root.nodeType === Node.ELEMENT_NODE && root.matches(BIBLE_REFERENCE_SELECTOR)) {
            containers.push(root);
        }
        if (root.querySelectorAll) {
            containers.push(...root.querySelectorAll(BIBLE_REFERENCE_SELECTOR));
        }

        containers.forEach((container) => {
            const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
            const textNodes = [];
            while (walker.nextNode()) textNodes.push(walker.currentNode);

            textNodes.forEach((textNode) => {
                if (!textNode.nodeValue || /[\u2066-\u2069]/.test(textNode.nodeValue)) return;
                if (textNode.parentElement.closest('.project-bible-reference, bdi[dir="ltr"]')) return;
                const fullReference = textNode.nodeValue.match(/^(\s*)(.+?)\s+(\d+)\s*:\s*(\d+)(?:\s*([-–])\s*(\d+))?(\s*)$/u);
                if (fullReference) {
                    const [, leading, book, chapter, verse, rangeSeparator, rangeEnd, trailing] = fullReference;
                    const fragment = document.createDocumentFragment();
                    if (leading) fragment.append(document.createTextNode(leading));
                    fragment.append(createBibleReferenceElement(book, chapter, verse, rangeSeparator, rangeEnd));
                    if (trailing) fragment.append(document.createTextNode(trailing));
                    textNode.replaceWith(fragment);
                    return;
                }
                const pattern = /(\d+)\s*:\s*(\d+)(?:\s*([-–])\s*(\d+))?/g;
                if (!pattern.test(textNode.nodeValue)) return;
                pattern.lastIndex = 0;

                const fragment = document.createDocumentFragment();
                let lastIndex = 0;
                textNode.nodeValue.replace(pattern, (match, chapter, verse, rangeSeparator, rangeEnd, index) => {
                    fragment.append(document.createTextNode(textNode.nodeValue.slice(lastIndex, index)));
                    const { numbers: referenceNumbers } = createBibleReferenceNumberLabel(
                        chapter,
                        verse,
                        rangeSeparator,
                        rangeEnd,
                        document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr'
                    );
                    fragment.append(referenceNumbers);
                    lastIndex = index + match.length;
                    return match;
                });
                fragment.append(document.createTextNode(textNode.nodeValue.slice(lastIndex)));
                textNode.replaceWith(fragment);
            });
        });
    }

    function initializeProjectFontScaling() {
        if (projectFontScalingReady) return;
        formatBibleReferences(document.body);
        collectProjectFontBaselines(document.body);
        projectFontScalingReady = true;
        applyProjectFontScale(projectPreferences.size);

        const observer = new MutationObserver((records) => {
            const additions = new Set();
            records.forEach((record) => {
                record.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) additions.add(node);
                    else if (node.parentElement) additions.add(node.parentElement);
                });
            });
            if (!additions.size) return;
            additions.forEach(formatBibleReferences);
            restoreProjectFontBaselines();
            additions.forEach(collectProjectFontBaselines);
            applyProjectFontScale(projectPreferences.size);
        });
        observer.observe(document.body, { childList: true, subtree: true });

        window.addEventListener('resize', () => {
            restoreProjectFontBaselines();
            projectFontBaselines.clear();
            collectProjectFontBaselines(document.body);
            applyProjectFontScale(projectPreferences.size);
        });
    }

    window.setProjectFontSize = applyProjectFontScale;

    function applyProjectPreferences() {
        if (!['blue', 'white', 'black'].includes(projectPreferences.theme)) projectPreferences.theme = 'blue';
        if (!PROJECT_FONTS[projectPreferences.font]) projectPreferences.font = 'default';
        projectPreferences.size = Math.min(30, Math.max(17, Number(projectPreferences.size) || 21));
        document.body.dataset.projectTheme = projectPreferences.theme;
        document.body.dataset.readerTheme = projectPreferences.theme;
        document.documentElement.style.setProperty('--reader-font-family', PROJECT_FONTS[projectPreferences.font]);
        document.documentElement.style.setProperty('--reader-font-size', `${PROJECT_BASE_FONT_SIZE}px`);
        document.body.style.setProperty('font-family', PROJECT_FONTS[projectPreferences.font], 'important');
        document.body.style.setProperty('--project-small-size', `${PROJECT_BASE_FONT_SIZE - 3}px`);
        document.body.style.setProperty('--project-body-size', `${PROJECT_BASE_FONT_SIZE}px`);
        document.body.style.setProperty('--project-subheading-size', `${PROJECT_BASE_FONT_SIZE + 3}px`);
        document.body.style.setProperty('--project-section-size', `${PROJECT_BASE_FONT_SIZE + 7}px`);
        document.body.style.setProperty('--project-title-size', `${PROJECT_BASE_FONT_SIZE + 15}px`);
        document.body.style.setProperty('font-size', `${PROJECT_BASE_FONT_SIZE}px`);
        applyProjectFontScale(projectPreferences.size);
    }

    function saveProjectPreference(name, value) {
        if (name === 'theme' && ['blue', 'white', 'black'].includes(value)) projectPreferences.theme = value;
        if (name === 'font' && PROJECT_FONTS[value]) projectPreferences.font = value;
        if (name === 'size') projectPreferences.size = Number(value);
        applyProjectPreferences();
        localStorage.setItem(PROJECT_PREFERENCES_KEY, JSON.stringify(projectPreferences));
    }

    if (document.body.dataset.projectFontScaleOnly === 'true') {
        initializeProjectFontScaling();
        return;
    }

    applyProjectPreferences();

    const languageToggle = document.createElement('button');
    languageToggle.className = 'project-language-toggle';
    languageToggle.type = 'button';
    languageToggle.setAttribute('aria-label', runtimeUi.languageMenu);
    languageToggle.title = runtimeUi.languageMenu;
    languageToggle.textContent = `🌐 ${runtimeUi.languageButton}`;
    document.body.appendChild(languageToggle);

    const languageBackdrop = document.createElement('div');
    languageBackdrop.className = 'project-language-backdrop';
    languageBackdrop.hidden = true;
    languageBackdrop.setAttribute('role', 'dialog');
    languageBackdrop.setAttribute('aria-modal', 'true');
    languageBackdrop.setAttribute('aria-labelledby', 'projectLanguageTitle');
    const languagePanel = document.createElement('div');
    languagePanel.className = 'project-language-panel';
    const languageHeading = document.createElement('div');
    languageHeading.className = 'project-language-heading';
    const languageTitle = document.createElement('h2');
    languageTitle.id = 'projectLanguageTitle';
    languageTitle.textContent = runtimeUi.languageMenu;
    const languageClose = document.createElement('button');
    languageClose.className = 'project-language-close';
    languageClose.type = 'button';
    languageClose.textContent = '×';
    languageClose.setAttribute('aria-label', runtimeUi.closeLanguageMenu);
    languageHeading.append(languageTitle, languageClose);
    const languageOptions = document.createElement('div');
    languageOptions.className = 'project-language-options';
    [
        ['en', 'English'],
        ['ar', 'Arabic'],
        ['es', 'Español'],
        ['fr', 'Français']
    ].forEach(([language, label]) => {
        const option = document.createElement('button');
        option.className = 'project-language-option';
        option.type = 'button';
        option.textContent = label;
        option.setAttribute('lang', language);
        option.setAttribute('aria-pressed', String(language === selectedLanguage));
        option.addEventListener('click', () => {
            if (language === selectedLanguage) {
                closeLanguageMenu();
                return;
            }
            selectProjectLanguage(language);
        });
        languageOptions.appendChild(option);
    });
    languagePanel.append(languageHeading, languageOptions);
    languageBackdrop.appendChild(languagePanel);
    document.body.appendChild(languageBackdrop);
    const openLanguageMenu = () => {
        languageBackdrop.hidden = false;
        languageOptions.querySelector('[aria-pressed="true"]')?.focus();
    };
    const closeLanguageMenu = () => {
        languageBackdrop.hidden = true;
        languageToggle.focus();
    };
    window.openProjectLanguageMenu = openLanguageMenu;
    languageToggle.addEventListener('click', openLanguageMenu);
    languageClose.addEventListener('click', closeLanguageMenu);
    languageBackdrop.addEventListener('click', (event) => {
        if (event.target === languageBackdrop) closeLanguageMenu();
    });

    const settingsBackdrop = document.createElement('div');
    settingsBackdrop.className = 'project-settings-backdrop';
    settingsBackdrop.hidden = true;
    settingsBackdrop.setAttribute('role', 'dialog');
    settingsBackdrop.setAttribute('aria-modal', 'true');
    settingsBackdrop.setAttribute('aria-labelledby', 'projectSettingsTitle');
    const settingsPanel = document.createElement('div');
    settingsPanel.className = 'project-settings-panel';
    const settingsHeading = document.createElement('div');
    settingsHeading.className = 'project-settings-heading';
    const settingsTitle = document.createElement('h2');
    settingsTitle.id = 'projectSettingsTitle';
    settingsTitle.textContent = runtimeUi.settings;
    const settingsClose = document.createElement('button');
    settingsClose.className = 'project-settings-close';
    settingsClose.type = 'button';
    settingsClose.textContent = '×';
    settingsClose.setAttribute('aria-label', runtimeUi.closeSettings);
    settingsHeading.append(settingsTitle, settingsClose);
    const settingsOptions = document.createElement('div');
    settingsOptions.className = 'project-settings-options';

    const fontGroup = document.createElement('label');
    fontGroup.className = 'project-setting-group';
    const fontLabel = document.createElement('span');
    fontLabel.className = 'project-setting-label';
    fontLabel.textContent = runtimeUi.fontType;
    const fontSelect = document.createElement('select');
    fontSelect.className = 'project-setting-select';
    [
        ['default', runtimeUi.clearFont],
        ['naskh', runtimeUi.naskh],
        ['serif', runtimeUi.serif],
        ['mono', runtimeUi.mono]
    ].forEach(([value, label]) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = label;
        fontSelect.appendChild(option);
    });
    fontSelect.value = projectPreferences.font;
    fontSelect.addEventListener('change', () => saveProjectPreference('font', fontSelect.value));
    fontGroup.append(fontLabel, fontSelect);

    const sizeGroup = document.createElement('label');
    sizeGroup.className = 'project-setting-group';
    const sizeLabel = document.createElement('span');
    sizeLabel.className = 'project-setting-label';
    sizeLabel.textContent = runtimeUi.fontSize;
    const sizeRow = document.createElement('span');
    sizeRow.className = 'project-setting-range-row';
    const sizeRange = document.createElement('input');
    sizeRange.className = 'project-setting-range';
    sizeRange.type = 'range';
    sizeRange.min = '17';
    sizeRange.max = '30';
    sizeRange.step = '1';
    sizeRange.value = String(projectPreferences.size);
    const sizeValue = document.createElement('output');
    sizeValue.className = 'project-setting-size-value';
    sizeValue.textContent = `${projectPreferences.size} px`;
    sizeRange.addEventListener('input', () => {
        sizeValue.textContent = `${sizeRange.value} px`;
        saveProjectPreference('size', sizeRange.value);
    });
    sizeRow.append(sizeRange, sizeValue);
    sizeGroup.append(sizeLabel, sizeRow);

    const themeGroup = document.createElement('div');
    themeGroup.className = 'project-setting-group';
    const themeLabel = document.createElement('span');
    themeLabel.className = 'project-setting-label';
    themeLabel.textContent = runtimeUi.background;
    const themeOptions = document.createElement('div');
    themeOptions.className = 'project-theme-options';
    [['blue', runtimeUi.blue], ['white', runtimeUi.white], ['black', runtimeUi.black]].forEach(([theme, label]) => {
        const option = document.createElement('button');
        option.className = 'project-settings-option';
        option.type = 'button';
        option.textContent = label;
        option.setAttribute('aria-pressed', String(projectPreferences.theme === theme));
        option.addEventListener('click', () => {
            saveProjectPreference('theme', theme);
            themeOptions.querySelectorAll('button').forEach((button) => {
                button.setAttribute('aria-pressed', String(button === option));
            });
        });
        themeOptions.appendChild(option);
    });
    themeGroup.append(themeLabel, themeOptions);
    settingsOptions.append(fontGroup, sizeGroup, themeGroup);
    settingsPanel.append(settingsHeading, settingsOptions);
    settingsBackdrop.appendChild(settingsPanel);
    document.body.appendChild(settingsBackdrop);

    const settingsToggle = document.createElement('button');
    settingsToggle.className = 'project-reader-settings';
    settingsToggle.type = 'button';
    settingsToggle.textContent = '⚙';
    settingsToggle.title = runtimeUi.settingsButton;
    settingsToggle.setAttribute('aria-label', runtimeUi.openSettings);
    settingsToggle.addEventListener('click', () => {
        settingsBackdrop.hidden = false;
        settingsClose.focus();
    });
    const closeSettings = () => {
        settingsBackdrop.hidden = true;
        settingsToggle.focus();
    };
    settingsClose.addEventListener('click', closeSettings);
    settingsBackdrop.addEventListener('click', (event) => {
        if (event.target === settingsBackdrop) closeSettings();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !languageBackdrop.hidden) {
            closeLanguageMenu();
            return;
        }
        if (event.key === 'Escape' && !settingsBackdrop.hidden) closeSettings();
    });
    document.body.appendChild(settingsToggle);

    const header = document.querySelector('header, .top-frame, .site-header');
    if (!header) {
        initializeProjectFontScaling();
        applyProjectTranslations().finally(() => {
            revealProjectPage();
            restoreLanguagePosition();
        });
        return;
    }
    document.body.classList.add('project-unified-header');
    const returnControl = header.querySelector('.back-button, .back-btn, .home-button, .home-btn, .back-link');
    const propheciesControl = header.querySelector('.header-prophecies-back');
    const riversControl = header.querySelector('.header-rivers-back');
    const logo = header.querySelector('img');
    const returnHref = 'index.html?home=1';
    const returnText = runtimeUi.home;
    const isHomePage = location.pathname.endsWith('/index.html') || location.pathname.endsWith('index.html') || location.pathname === '/';
    header.className = 'project-header';
    header.replaceChildren();
    const brand = document.createElement('div');
    brand.className = 'project-brand';
    const brandText = document.createElement('div');
    brandText.className = 'project-brand-text';
    const brandName = document.createElement('div');
    brandName.className = 'project-brand-name';
    brandName.textContent = runtimeUi.brandName;
    const brandChurch = document.createElement('div');
    brandChurch.className = 'project-brand-church';
    brandChurch.textContent = runtimeUi.brandChurch;
    const brandLogo = document.createElement('img');
    brandLogo.className = 'project-brand-logo';
    brandLogo.src = logo ? logo.getAttribute('src') : 'assets/logo.png';
    brandLogo.alt = runtimeUi.logoAlt;
    brandText.append(brandName, brandChurch);
    brand.append(brandText, brandLogo);
    const actions = document.createElement('div');
    actions.className = 'project-header-actions';
    const back = document.createElement('a');
    back.className = 'project-return project-home-return';
    back.href = returnHref;
    back.title = returnText;
    back.setAttribute('aria-label', returnText);
    back.addEventListener('click', (event) => {
        event.preventDefault();
        location.assign(new URL('index.html?home=1', location.href).href);
    });
    const homeIcon = document.createElement('span');
    homeIcon.setAttribute('aria-hidden', 'true');
    homeIcon.textContent = '⌂';
    const backText = document.createElement('span');
    backText.textContent = returnText;
    back.append(homeIcon, backText);
    if (!isHomePage) {
        actions.appendChild(back);
        if (propheciesControl && selectedLanguage === 'ar') {
            propheciesControl.className = 'project-return project-prophecies-return';
            propheciesControl.href = '#bookStudies';
            propheciesControl.title = runtimeUi.messiahProphecies;
            propheciesControl.setAttribute('aria-label', runtimeUi.messiahProphecies);
            const propheciesIcon = document.createElement('span');
            propheciesIcon.setAttribute('aria-hidden', 'true');
            propheciesIcon.textContent = '✝';
            const propheciesText = document.createElement('span');
            propheciesText.textContent = runtimeUi.messiahProphecies;
            propheciesControl.replaceChildren(propheciesIcon, propheciesText);
            actions.appendChild(propheciesControl);
        } else if (!location.pathname.endsWith('studies.html')) {
            const studies = document.createElement('a');
            studies.className = 'project-return project-studies-return';
            studies.href = 'studies.html';
            studies.title = runtimeUi.studies;
            studies.setAttribute('aria-label', runtimeUi.studies);
            const studiesIcon = document.createElement('span');
            studiesIcon.setAttribute('aria-hidden', 'true');
            studiesIcon.textContent = '📚';
            const studiesText = document.createElement('span');
            studiesText.textContent = runtimeUi.studies;
            studies.append(studiesIcon, studiesText);
            actions.appendChild(studies);
        }
    }
    if (isBiblePage) {
        document.body.classList.add('project-bible-page');
        const bibleHome = document.createElement('button');
        bibleHome.id = 'bibleHomeButton';
        bibleHome.className = 'project-books-return project-bible-return';
        bibleHome.type = 'button';
        bibleHome.hidden = true;
        bibleHome.textContent = runtimeUi.biblicalBooks;
        bibleHome.addEventListener('click', () => {
            if (typeof renderTestaments === 'function') renderTestaments();
        });
        actions.appendChild(bibleHome);
    }
    if (riversControl) { riversControl.className = 'project-rivers-return'; actions.appendChild(riversControl); }
    if (location.pathname.endsWith('study-biblical-books-introductions.html')) {
        const booksReturn = document.createElement('a');
        booksReturn.className = 'project-books-return';
        booksReturn.href = '#bookIndex';
        booksReturn.textContent = runtimeUi.biblicalBooks;
        actions.appendChild(booksReturn);
    }
    if (actions.querySelector('.project-home-return')) {
        header.classList.add('project-header-with-navigation');
        if (actions.querySelector('.project-prophecies-return')) {
            header.classList.add('project-header-with-prophecies');
        } else if (actions.querySelector('.project-studies-return')) {
            header.classList.add('project-header-with-studies');
        } else {
            header.classList.add('project-header-single-navigation');
        }
    }
    header.append(brand, actions);
    document.querySelectorAll('footer, .footer-note').forEach((footer) => footer.remove());
    const projectFooter = document.createElement('footer');
    projectFooter.className = 'project-footer';
    projectFooter.innerHTML = '<div>موسوعة الكتاب المقدس</div><div>كنيسة رجاء الأمم سيدني</div>';
    document.body.appendChild(projectFooter);
    initializeProjectFontScaling();
    applyProjectTranslations().finally(() => {
        revealProjectPage();
        restoreLanguagePosition();
    });
}());
