(() => {
    const languages = [
        ['ar', 'العربية'],
        ['en', 'English'],
        ['es', 'Español'],
        ['fr', 'Français']
    ];
    const labels = {
        ar: 'اختيار اللغة',
        en: 'Choose language',
        es: 'Elegir idioma',
        fr: 'Choisir la langue'
    };
    let savedLanguage;
    try {
        savedLanguage = localStorage.getItem('bibleAppLanguage');
    } catch (error) {
        console.error('Unable to read the selected Bible app language.', error);
    }
    const language = languages.some(([code]) => code === savedLanguage)
        ? savedLanguage
        : 'ar';

    const picker = document.createElement('label');
    picker.className = 'page-language-picker';
    const icon = document.createElement('span');
    icon.className = 'page-language-picker-icon';
    icon.textContent = '🌐';
    icon.setAttribute('aria-hidden', 'true');
    const select = document.createElement('select');
    select.setAttribute('aria-label', labels[language]);
    select.title = labels[language];
    languages.forEach(([code, name]) => {
        const option = document.createElement('option');
        option.value = code;
        option.textContent = name;
        select.appendChild(option);
    });
    select.value = language;
    select.addEventListener('change', () => {
        try {
            localStorage.setItem('bibleAppLanguage', select.value);
        } catch (error) {
            console.error('Unable to save the selected Bible app language.', error);
            select.value = language;
            return;
        }
        location.reload();
    });
    picker.append(icon, select);
    document.body.appendChild(picker);
})();
