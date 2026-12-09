const fs = require('fs');

const version = process.argv[2];

if (!/^\d{8}-\d+$/.test(version || '')) {
    throw new Error('Usage: node version-project-runtime.js YYYYMMDD-N');
}

const files = fs.readdirSync('.').filter((file) => file.endsWith('.html'));
let changed = 0;
const runtimePath = 'assets/project-header-runtime.js';
const runtimeSource = fs.readFileSync(runtimePath, 'utf8');
const versionedRuntimeSource = runtimeSource.replace(
    /const TRANSLATION_VERSION = '[^']+';/,
    `const TRANSLATION_VERSION = '${version}';`
);
if (versionedRuntimeSource !== runtimeSource) fs.writeFileSync(runtimePath, versionedRuntimeSource, 'utf8');

for (const file of files) {
    const before = fs.readFileSync(file, 'utf8');
    const fontScaleOnlyPage = /<body\b[^>]*\bdata-project-font-scale-only="true"/i.test(before);
    const translationBundle = file.replace(/\.html$/, '.json');
    const englishTranslationPath = `assets/project-translations-pages/${translationBundle}`;
    const spanishTranslationPath = `assets/project-translations-pages-es/${translationBundle}`;
    const frenchTranslationPath = `assets/project-translations-pages-fr/${translationBundle}`;
    const translationPreloads = [
        fs.existsSync(englishTranslationPath) ? `<link rel="preload" href="${englishTranslationPath}?v=${version}" as="fetch" crossorigin>` : '',
        fs.existsSync(spanishTranslationPath) ? `<link rel="preload" href="${spanishTranslationPath}?v=${version}" as="fetch" crossorigin>` : '',
        fs.existsSync(frenchTranslationPath) ? `<link rel="preload" href="${frenchTranslationPath}?v=${version}" as="fetch" crossorigin>` : ''
    ].filter(Boolean).join('\n');
    const bootstrap = `<script data-project-language-bootstrap>try{const stored=localStorage.getItem('bibleAppLanguage');const language=['ar','en','es','fr'].includes(stored)?stored:'ar';document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';if(language!=='ar'){document.documentElement.classList.add('project-english-pending');document.documentElement.style.visibility='hidden'}}catch(_){}</script>${translationPreloads ? `\n${translationPreloads}` : ''}`;
    let after = before
        .replace(/<script data-project-language-bootstrap>[\s\S]*?<\/script>\s*/g, '')
        .replace(/<link rel="preload" href="assets\/project-translations-pages(?:-es|-fr)?\/[^"']+" as="fetch" crossorigin>\s*/g, '')
        .replace(/<script(?: defer)? src="assets\/project-header-runtime\.js(?:\?v=[^"']*)?"><\/script>\s*/g, '')
        .replace(/assets\/project-header-runtime\.css(?:\?v=[^"']*)?/g, `assets/project-header-runtime.css?v=${version}`)
        .replace(/(<link rel="stylesheet" href="assets\/project-header-runtime\.css\?v=[^"']+">)/, `${bootstrap}\n$1\n<script defer src="assets/project-header-runtime.js?v=${version}"></script>`);

    if (fontScaleOnlyPage) {
        after = after.replace(/<\/head>/i, `<script defer src="${runtimePath}?v=${version}"></script>\n</head>`);
    }

    if (after === before) continue;
    fs.writeFileSync(file, after, 'utf8');
    changed += 1;
}

console.log(JSON.stringify({ files: files.length, changed, version }));