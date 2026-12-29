import { getDailyVerseForDate } from './daily-verses.mjs';

(function () {

    const UI = {
        ar: { title: 'آية اليوم', like: '♡ إعجاب', liked: '♥ تم الإعجاب', share: '↗ مشاركة', more: '⋯ المزيد', chapter: '📖 اقرأ الأصحاح', image: '🖼 اصنعها في صورة', designer: 'اصنع آية اليوم في صورة', backgrounds: ['خلفية 9', 'خلفية 1', 'خلفية 2', 'خلفية 3', 'خلفية 4', 'خلفية 5', 'خلفية 7', 'خلفية 8'], upload: 'أضف صورتك', download: 'تنزيل الصورة', shareImage: 'مشاركة الصورة', shared: 'تمت المشاركة.', copied: 'تم نسخ الآية.', saved: 'تم إنشاء الصورة.', brand: 'موسوعة الكتاب المقدس', fontSize: 'حجم خط الآية', automatic: 'تلقائي', fitHint: 'قد يُصغّر الخط تلقائياً ليظهر نص الآية كاملاً.', pixel: 'بكسل' },
        en: { title: 'Verse of the Day', like: '♡ Like', liked: '♥ Liked', share: '↗ Share', more: '⋯ More', chapter: '📖 Read Chapter', image: '🖼 Create Image', designer: 'Create a Verse Image', backgrounds: ['Image 9', 'Image 1', 'Image 2', 'Image 3', 'Image 4', 'Image 5', 'Image 7', 'Image 8'], upload: 'Add Your Photo', download: 'Download Image', shareImage: 'Share Image', shared: 'Shared successfully.', copied: 'Verse copied.', saved: 'Image created.', brand: 'Bible Encyclopedia', fontSize: 'Verse text size', automatic: 'Auto', fitHint: 'Long verses may shrink slightly to fit completely.', pixel: 'px' },
        es: { title: 'Versículo del día', like: '♡ Me gusta', liked: '♥ Te gusta', share: '↗ Compartir', more: '⋯ Más', chapter: '📖 Leer el capítulo', image: '🖼 Crear imagen', designer: 'Crear una imagen del versículo', backgrounds: ['Fondo 9', 'Fondo 1', 'Fondo 2', 'Fondo 3', 'Fondo 4', 'Fondo 5', 'Fondo 7', 'Fondo 8'], upload: 'Añada su foto', download: 'Descargar imagen', shareImage: 'Compartir imagen', shared: 'Compartido correctamente.', copied: 'Versículo copiado.', saved: 'Imagen creada.', brand: 'Enciclopedia Bíblica', fontSize: 'Tamaño de letra del versículo', automatic: 'Automático', fitHint: 'Los versículos largos pueden reducirse para mostrarse completos.', pixel: 'px' },
        fr: { title: 'Verset du jour', like: '♡ J’aime', liked: '♥ Aimé', share: '↗ Partager', more: '⋯ Plus', chapter: '📖 Lire le chapitre', image: '🖼 Créer une image', designer: 'Créer une image du verset', backgrounds: ['Fond 9', 'Fond 1', 'Fond 2', 'Fond 3', 'Fond 4', 'Fond 5', 'Fond 7', 'Fond 8'], upload: 'Ajouter votre photo', download: 'Télécharger l’image', shareImage: 'Partager l’image', shared: 'Partagé avec succès.', copied: 'Verset copié.', saved: 'Image créée.', brand: 'Encyclopédie biblique', fontSize: 'Taille du texte du verset', automatic: 'Automatique', fitHint: 'Les longs versets peuvent être réduits pour s’afficher en entier.', pixel: 'px' }
    };
    const BACKGROUND_OPTIONS = {
        '9': { source: 'assets/verse-backgrounds/9.jpg', logoSide: 'left', focusX: 0.72, overlay: 0.5, colors: ['#735e50', '#ead8bb'] },
        '1': { source: 'assets/verse-backgrounds/1.jpg', logoSide: 'right', focusX: 0.3, overlay: 0.38, colors: ['#382344', '#8e6e9d'] },
        '2': { source: 'assets/verse-backgrounds/2.jpg', logoSide: 'right', focusX: 0.5, overlay: 0.45, colors: ['#52376a', '#b9a2d4'] },
        '3': { source: 'assets/verse-backgrounds/3.jpg', logoSide: 'right', focusX: 0.3, overlay: 0.36, colors: ['#20143c', '#9c438c'] },
        '4': { source: 'assets/verse-backgrounds/4.jpg', logoSide: 'right', focusX: 0.72, overlay: 0.34, colors: ['#1a1450', '#4121a0'] },
        '5': { source: 'assets/verse-backgrounds/5.jpg', logoSide: 'right', focusX: 0.72, overlay: 0.52, colors: ['#c5e1e9', '#547f91'] },
        '7': { source: 'assets/verse-backgrounds/7.jpg', logoSide: 'left', focusX: 0.72, overlay: 0.48, colors: ['#8bb8d1', '#335f85'] },
        '8': { source: 'assets/verse-backgrounds/8.jpg', logoSide: 'left', focusX: 0.72, overlay: 0.48, colors: ['#4c8eb5', '#193754'] }
    };
    const backgroundImages = {};
    const churchLogo = new Image();
    const dailyVerse = getDailyVerseForDate();
    const storedLanguage = localStorage.getItem('bibleAppLanguage');
    let language = ['ar', 'en', 'es', 'fr'].includes(storedLanguage) ? storedLanguage : 'ar';
    let background = '4';
    let uploadedImage = null;
    let customVerseFontSize = null;

    Object.entries(BACKGROUND_OPTIONS).forEach(([name, option]) => {
        const image = new Image();
        image.addEventListener('load', () => {
            if (!uploadedImage && background === name) drawDailyVerseImage();
        });
        image.addEventListener('error', () => {
            console.error(`Unable to load verse background: ${option.source}`);
        });
        image.src = option.source;
        backgroundImages[name] = image;
    });

    churchLogo.addEventListener('load', () => drawDailyVerseImage());
    churchLogo.addEventListener('error', () => console.error('Unable to load the church logo for the verse image.'));
    churchLogo.src = 'assets/logo.png';

    function referenceForBidirectionalText() {
        const isolate = language === 'ar' ? '\u2067' : '\u2066';
        return `${dailyVerse.names[language]} ${isolate}${dailyVerse.chapter} : ${dailyVerse.verse}\u2069`;
    }

    function renderReference(element) {
        const direction = language === 'ar' ? 'rtl' : 'ltr';
        const reference = document.createElement('span');
        reference.className = 'project-bible-reference';
        reference.dir = direction;
        reference.setAttribute('aria-label', `${dailyVerse.names[language]} ${dailyVerse.chapter} : ${dailyVerse.verse}`);
        const book = document.createElement('bdi');
        book.className = 'project-bible-reference-book';
        book.dir = 'auto';
        book.textContent = dailyVerse.names[language];
        const numbers = document.createElement('bdi');
        numbers.className = 'project-bible-reference-numbers';
        numbers.dir = direction;
        const chapter = document.createElement('bdi');
        chapter.className = 'project-bible-reference-chapter';
        chapter.dir = 'ltr';
        chapter.textContent = String(dailyVerse.chapter);
        const separator = document.createElement('span');
        separator.className = 'project-bible-reference-numbers-separator';
        separator.dir = 'ltr';
        separator.textContent = ' : ';
        const verse = document.createElement('bdi');
        verse.className = 'project-bible-reference-verse';
        verse.dir = 'ltr';
        verse.textContent = String(dailyVerse.verse);
        numbers.append(chapter, separator, verse);
        reference.append(book, document.createTextNode(' '), numbers);
        element.replaceChildren(reference);
    }

    function verseText() {
        return dailyVerse.text[language];
    }

    function automaticVerseFontSize() {
        const length = verseText().length;
        return length > 150 ? 52 : length > 90 ? 60 : 70;
    }

    function updateVerseFontControls() {
        const controls = UI[language];
        const fontRange = document.getElementById('dailyVerseFontSize');
        const fontOutput = document.getElementById('dailyVerseFontSizeOutput');
        const autoButton = document.getElementById('dailyVerseFontAuto');
        const size = customVerseFontSize || automaticVerseFontSize();
        document.getElementById('dailyVerseFontSizeLabel').textContent = controls.fontSize;
        document.getElementById('dailyVerseFontHint').textContent = controls.fitHint;
        fontRange.value = String(size);
        fontOutput.textContent = `${size} ${controls.pixel}`;
        autoButton.textContent = controls.automatic;
        autoButton.setAttribute('aria-pressed', String(customVerseFontSize === null));
    }

    function fitVerseText(context, text, preferredFontSize) {
        const maxWidth = 880;
        const maxHeight = 540;
        for (let fontSize = preferredFontSize; fontSize >= 34; fontSize -= 2) {
            context.font = `bold ${fontSize}px Tahoma`;
            const lines = wrapText(context, text, maxWidth);
            const lineHeight = fontSize * 1.45;
            if (lines.length * lineHeight <= maxHeight) return { fontSize, lines, lineHeight };
        }
        const fontSize = 34;
        context.font = `bold ${fontSize}px Tahoma`;
        const lines = wrapText(context, text, maxWidth);
        return { fontSize, lines, lineHeight: fontSize * 1.45 };
    }

    function likeKey() {
        return `dailyVerseLiked:${dailyVerse.book}:${dailyVerse.chapter}:${dailyVerse.verse}`;
    }

    function setStatus(message) {
        const status = document.getElementById('dailyVerseStatus');
        if (status) status.textContent = message;
    }

    window.renderDailyVerse = function (nextLanguage) {
        language = ['ar', 'en', 'es', 'fr'].includes(nextLanguage) ? nextLanguage : 'ar';
        const text = UI[language];
        document.getElementById('dailyVerseTitle').textContent = text.title;
        document.getElementById('dailyVerseText').textContent = `“${verseText()}”`;
        renderReference(document.getElementById('dailyVerseReference'));
        const liked = localStorage.getItem(likeKey()) === '1';
        const like = document.getElementById('dailyVerseLike');
        like.textContent = liked ? text.liked : text.like;
        like.classList.toggle('is-liked', liked);
        document.getElementById('dailyVerseShare').textContent = text.share;
        document.getElementById('dailyVerseMore').textContent = text.more;
        document.getElementById('dailyVerseChapter').textContent = text.chapter;
        document.getElementById('dailyVerseChapter').href = `bible.html?book=${encodeURIComponent(dailyVerse.book)}&chapter=${dailyVerse.chapter}`;
        document.getElementById('dailyVerseImage').textContent = text.image;
        document.getElementById('verseImageTitle').textContent = text.designer;
        const backgrounds = document.querySelectorAll('.verse-background-button');
        text.backgrounds.forEach((label, index) => { backgrounds[index].textContent = label; });
        document.querySelector('.verse-upload-label').childNodes[0].nodeValue = text.upload;
        document.getElementById('dailyVerseDownload').textContent = text.download;
        document.getElementById('dailyVerseImageShare').textContent = text.shareImage;
        updateVerseFontControls();
        setStatus('');
        drawDailyVerseImage();
    };

    window.toggleDailyVerseLike = function () {
        const liked = localStorage.getItem(likeKey()) !== '1';
        localStorage.setItem(likeKey(), liked ? '1' : '0');
        window.renderDailyVerse(language);
    };

    window.toggleDailyVerseMenu = function () {
        const menu = document.getElementById('dailyVerseMenu');
        const button = document.getElementById('dailyVerseMore');
        menu.hidden = !menu.hidden;
        button.setAttribute('aria-expanded', String(!menu.hidden));
    };

    window.shareDailyVerse = async function () {
        const shareText = `${verseText()}\n${referenceForBidirectionalText()}`;
        if (navigator.share) {
            await navigator.share({ title: UI[language].title, text: shareText });
            setStatus(UI[language].shared);
            return;
        }
        await navigator.clipboard.writeText(shareText);
        setStatus(UI[language].copied);
    };

    function wrapText(context, text, maxWidth) {
        const words = text.split(/\s+/);
        const lines = [];
        let line = '';
        words.forEach((word) => {
            const candidate = line ? `${line} ${word}` : word;
            if (line && context.measureText(candidate).width > maxWidth) {
                lines.push(line);
                line = word;
            } else {
                line = candidate;
            }
        });
        if (line) lines.push(line);
        return lines;
    }

    function drawBackground(context, canvas) {
        const selectedImage = uploadedImage || backgroundImages[background];
        if (selectedImage && selectedImage.complete && selectedImage.naturalWidth) {
            const coverScale = Math.max(canvas.width / selectedImage.naturalWidth, canvas.height / selectedImage.naturalHeight);
            const coverWidth = selectedImage.naturalWidth * coverScale;
            const coverHeight = selectedImage.naturalHeight * coverScale;
            const imageX = (canvas.width - coverWidth) / 2;
            const imageY = (canvas.height - coverHeight) / 2;
            context.save();
            context.filter = 'blur(26px)';
            context.drawImage(selectedImage, imageX - 32, imageY - 32, coverWidth + 64, coverHeight + 64);
            context.restore();

            context.fillStyle = 'rgba(2,14,28,.28)';
            context.fillRect(0, 0, canvas.width, canvas.height);

            const containScale = Math.min(canvas.width / selectedImage.naturalWidth, canvas.height / selectedImage.naturalHeight);
            const width = selectedImage.naturalWidth * containScale;
            const height = selectedImage.naturalHeight * containScale;
            const x = (canvas.width - width) / 2;
            const y = (canvas.height - height) / 2;
            context.drawImage(selectedImage, x, y, width, height);
            const overlay = uploadedImage
                ? 0.12
                : Math.min(BACKGROUND_OPTIONS[background].overlay, 0.2);
            const topShade = context.createLinearGradient(0, 0, 0, canvas.height);
            topShade.addColorStop(0, `rgba(2,14,28,${Math.min(overlay + 0.08, 0.22)})`);
            topShade.addColorStop(0.35, 'rgba(2,14,28,0)');
            topShade.addColorStop(0.7, 'rgba(2,14,28,0)');
            topShade.addColorStop(1, `rgba(2,14,28,${overlay})`);
            context.fillStyle = topShade;
            context.fillRect(0, 0, canvas.width, canvas.height);
            drawChurchLogo(context, canvas);
            return;
        }
        const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
        const colors = (BACKGROUND_OPTIONS[background] || BACKGROUND_OPTIONS['4']).colors;
        gradient.addColorStop(0, colors[0]);
        gradient.addColorStop(1, colors[1]);
        context.fillStyle = gradient;
        context.fillRect(0, 0, canvas.width, canvas.height);
        drawChurchLogo(context, canvas);
    }

    function drawChurchLogo(context, canvas) {
        if (!churchLogo.complete || !churchLogo.naturalWidth) return;
        const maxSize = 148;
        const scale = Math.min(maxSize / churchLogo.naturalWidth, maxSize / churchLogo.naturalHeight);
        const width = churchLogo.naturalWidth * scale;
        const height = churchLogo.naturalHeight * scale;
        const side = uploadedImage ? 'right' : BACKGROUND_OPTIONS[background].logoSide;
        const x = side === 'right' ? canvas.width - width - 44 : 44;
        context.save();
        context.shadowColor = 'rgba(0,0,0,.7)';
        context.shadowBlur = 18;
        context.drawImage(churchLogo, x, 38, width, height);
        context.restore();
    }

    function drawDailyVerseImage() {
        const canvas = document.getElementById('dailyVerseCanvas');
        if (!canvas) return;
        const context = canvas.getContext('2d');
        drawBackground(context, canvas);
        context.shadowColor = 'rgba(0,0,0,.85)';
        context.shadowBlur = 14;
        context.shadowOffsetY = 3;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.direction = language === 'ar' ? 'rtl' : 'ltr';
        context.fillStyle = '#f4dc78';
        context.font = 'bold 42px Tahoma';
        context.fillText(UI[language].title, 540, 120);
        context.fillStyle = '#ffffff';
        const verseLayout = fitVerseText(context, verseText(), customVerseFontSize || automaticVerseFontSize());
        const lines = verseLayout.lines;
        const lineHeight = verseLayout.lineHeight;
        const startY = 500 - ((lines.length - 1) * lineHeight) / 2;
        lines.forEach((line, index) => context.fillText(line, 540, startY + index * lineHeight));
        context.fillStyle = '#f4dc78';
        context.font = 'bold 42px Tahoma';
        const referenceBook = dailyVerse.names[language];
        const chapterText = String(dailyVerse.chapter);
        const referenceVerseText = String(dailyVerse.verse);
        const separatorText = ' : ';
        context.textAlign = 'left';
        context.direction = 'ltr';
        const chapterWidth = context.measureText(chapterText).width;
        const verseWidth = context.measureText(referenceVerseText).width;
        const separatorWidth = context.measureText(separatorText).width;
        const numbersWidth = chapterWidth + separatorWidth + verseWidth;
        context.direction = language === 'ar' ? 'rtl' : 'ltr';
        const referenceBookWidth = context.measureText(referenceBook).width;
        const referenceGap = 18;
        const referenceStartX = (canvas.width - referenceBookWidth - referenceGap - numbersWidth) / 2;
        const isArabic = language === 'ar';
        const bookX = isArabic ? referenceStartX + numbersWidth + referenceGap : referenceStartX;
        const chapterX = isArabic ? referenceStartX + verseWidth + separatorWidth : referenceStartX + referenceBookWidth + referenceGap;
        const separatorX = isArabic ? referenceStartX + verseWidth : chapterX + chapterWidth;
        const verseX = isArabic ? referenceStartX : separatorX + separatorWidth;
        context.direction = 'ltr';
        context.fillText(chapterText, chapterX, 840);
        context.fillText(separatorText, separatorX, 840);
        context.fillText(referenceVerseText, verseX, 840);
        context.direction = language === 'ar' ? 'rtl' : 'ltr';
        context.fillText(referenceBook, bookX, 840);
        context.textAlign = 'center';
        context.fillStyle = 'rgba(255,255,255,.9)';
        context.font = 'bold 28px Tahoma';
        context.fillText(UI[language].brand, 540, 980);
    }

    window.openDailyVerseDesigner = function () {
        document.getElementById('dailyVerseMenu').hidden = true;
        document.getElementById('dailyVerseMore').setAttribute('aria-expanded', 'false');
        document.getElementById('verseImageBackdrop').hidden = false;
        document.body.style.overflow = 'hidden';
        drawDailyVerseImage();
    };

    window.closeDailyVerseDesigner = function () {
        document.getElementById('verseImageBackdrop').hidden = true;
        document.body.style.overflow = '';
    };

    function imageBlob() {
        return new Promise((resolve, reject) => {
            document.getElementById('dailyVerseCanvas').toBlob((blob) => {
                if (blob) resolve(blob);
                else reject(new Error('Unable to create verse image.'));
            }, 'image/png');
        });
    }

    window.downloadDailyVerseImage = async function () {
        const blob = await imageBlob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `verse-${dailyVerse.chapter}-${dailyVerse.verse}.png`;
        link.click();
        URL.revokeObjectURL(url);
        setStatus(UI[language].saved);
    };

    window.shareDailyVerseImage = async function () {
        const blob = await imageBlob();
        const file = new File([blob], 'verse-of-the-day.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ title: UI[language].title, files: [file] });
            setStatus(UI[language].shared);
            return;
        }
        window.downloadDailyVerseImage();
    };

    document.addEventListener('click', (event) => {
        const more = document.querySelector('.daily-verse-more');
        if (more && !more.contains(event.target)) {
            document.getElementById('dailyVerseMenu').hidden = true;
            document.getElementById('dailyVerseMore').setAttribute('aria-expanded', 'false');
        }
    });

    document.querySelectorAll('.verse-background-button').forEach((button) => {
        button.addEventListener('click', () => {
            uploadedImage = null;
            background = button.dataset.verseBackground;
            document.querySelectorAll('.verse-background-button').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
            drawDailyVerseImage();
        });
    });

    document.getElementById('dailyVerseFontSize').addEventListener('input', (event) => {
        customVerseFontSize = Number(event.target.value);
        updateVerseFontControls();
        drawDailyVerseImage();
    });

    document.getElementById('dailyVerseFontAuto').addEventListener('click', () => {
        customVerseFontSize = null;
        updateVerseFontControls();
        drawDailyVerseImage();
    });

    document.getElementById('dailyVerseBackgroundUpload').addEventListener('change', (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.addEventListener('load', () => {
            const image = new Image();
            image.addEventListener('load', () => {
                uploadedImage = image;
                document.querySelectorAll('.verse-background-button').forEach((item) => item.setAttribute('aria-pressed', 'false'));
                drawDailyVerseImage();
            });
            image.src = reader.result;
        });
        reader.readAsDataURL(file);
    });

    window.renderDailyVerse(language);
}());
