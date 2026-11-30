(() => {
const READING_PLAN_DAYS = 365;
const FOUR_CHAPTER_DAYS = 94;

const BIBLE_BOOKS = [
  ['01-gen', 50, 'التكوين', 'Genesis', 'Génesis', 'Genèse'],
  ['02-Exodus', 40, 'الخروج', 'Exodus', 'Éxodo', 'Exode'],
  ['03-Leviticus', 27, 'اللاويين', 'Leviticus', 'Levítico', 'Lévitique'],
  ['04-Numbers', 36, 'العدد', 'Numbers', 'Números', 'Nombres'],
  ['05-Deut', 34, 'التثنية', 'Deuteronomy', 'Deuteronomio', 'Deutéronome'],
  ['06-Joshua', 24, 'يشوع', 'Joshua', 'Josué', 'Josué'],
  ['07-Judges', 21, 'القضاة', 'Judges', 'Jueces', 'Juges'],
  ['08-Ruth', 4, 'راعوث', 'Ruth', 'Rut', 'Ruth'],
  ['09-1-Samuel', 31, 'صموئيل الأول', '1 Samuel', '1 Samuel', '1 Samuel'],
  ['10-2-Samuel', 24, 'صموئيل الثاني', '2 Samuel', '2 Samuel', '2 Samuel'],
  ['11-1-Kings', 22, 'ملوك الأول', '1 Kings', '1 Reyes', '1 Rois'],
  ['12-2-Kings', 25, 'ملوك الثاني', '2 Kings', '2 Reyes', '2 Rois'],
  ['13-1-Chronicles', 29, 'أخبار الأيام الأول', '1 Chronicles', '1 Crónicas', '1 Chroniques'],
  ['14-2-Chronicles', 36, 'أخبار الأيام الثاني', '2 Chronicles', '2 Crónicas', '2 Chroniques'],
  ['15-Ezra', 10, 'عزرا', 'Ezra', 'Esdras', 'Esdras'],
  ['16-Nehmiah', 13, 'نحميا', 'Nehemiah', 'Nehemías', 'Néhémie'],
  ['17-Esther', 10, 'أستير', 'Esther', 'Ester', 'Esther'],
  ['18-Job', 42, 'أيوب', 'Job', 'Job', 'Job'],
  ['19-Psalms', 150, 'المزامير', 'Psalms', 'Salmos', 'Psaumes'],
  ['20-Proverbs', 31, 'الأمثال', 'Proverbs', 'Proverbios', 'Proverbes'],
  ['21-Ecclesiastes', 12, 'الجامعة', 'Ecclesiastes', 'Eclesiastés', 'Ecclésiaste'],
  ['22-Sos', 8, 'نشيد الأنشاد', 'Song of Solomon', 'Cantares', 'Cantique des cantiques'],
  ['23-Isiah', 66, 'إشعياء', 'Isaiah', 'Isaías', 'Ésaïe'],
  ['24-Jeremiah', 52, 'إرميا', 'Jeremiah', 'Jeremías', 'Jérémie'],
  ['25-Lamentations', 5, 'مراثي إرميا', 'Lamentations', 'Lamentaciones', 'Lamentations'],
  ['26-Ezekiel', 48, 'حزقيال', 'Ezekiel', 'Ezequiel', 'Ézéchiel'],
  ['27-Daniel', 12, 'دانيال', 'Daniel', 'Daniel', 'Daniel'],
  ['28-Hosea', 14, 'هوشع', 'Hosea', 'Oseas', 'Osée'],
  ['29-Joel', 3, 'يوئيل', 'Joel', 'Joel', 'Joël'],
  ['30-Amos', 9, 'عاموس', 'Amos', 'Amós', 'Amos'],
  ['31-Obadiah', 1, 'عوبديا', 'Obadiah', 'Abdías', 'Abdias'],
  ['32-Jonah', 4, 'يونان', 'Jonah', 'Jonás', 'Jonas'],
  ['33-Micah', 7, 'ميخا', 'Micah', 'Miqueas', 'Michée'],
  ['34-Nahum', 3, 'ناحوم', 'Nahum', 'Nahúm', 'Nahum'],
  ['35-Habakuk', 3, 'حبقوق', 'Habakkuk', 'Habacuc', 'Habakuk'],
  ['36-Zephaniah', 3, 'صفنيا', 'Zephaniah', 'Sofonías', 'Sophonie'],
  ['37-Haggai', 2, 'حجي', 'Haggai', 'Hageo', 'Aggée'],
  ['38-Zechariah', 14, 'زكريا', 'Zechariah', 'Zacarías', 'Zacharie'],
  ['39-Malachi', 4, 'ملاخي', 'Malachi', 'Malaquías', 'Malachie'],
  ['40-Matthew', 28, 'متى', 'Matthew', 'Mateo', 'Matthieu'],
  ['41-Mark', 16, 'مرقس', 'Mark', 'Marcos', 'Marc'],
  ['42-Luke', 24, 'لوقا', 'Luke', 'Lucas', 'Luc'],
  ['43-John', 21, 'يوحنا', 'John', 'Juan', 'Jean'],
  ['44-Acts', 28, 'أعمال الرسل', 'Acts', 'Hechos', 'Actes'],
  ['45-Romans', 16, 'رومية', 'Romans', 'Romanos', 'Romains'],
  ['46-1-Corinthians', 16, 'كورنثوس الأولى', '1 Corinthians', '1 Corintios', '1 Corinthiens'],
  ['47-2-Corinthians', 13, 'كورنثوس الثانية', '2 Corinthians', '2 Corintios', '2 Corinthiens'],
  ['48-Galatians', 6, 'غلاطية', 'Galatians', 'Gálatas', 'Galates'],
  ['49-Ephesians', 6, 'أفسس', 'Ephesians', 'Efesios', 'Éphésiens'],
  ['50-Philipians', 4, 'فيلبي', 'Philippians', 'Filipenses', 'Philippiens'],
  ['51-Colossians', 4, 'كولوسي', 'Colossians', 'Colosenses', 'Colossiens'],
  ['52-1-thessalonians', 5, 'تسالونيكي الأولى', '1 Thessalonians', '1 Tesalonicenses', '1 Thessaloniciens'],
  ['53-2-thessalonians', 3, 'تسالونيكي الثانية', '2 Thessalonians', '2 Tesalonicenses', '2 Thessaloniciens'],
  ['54-1-Timothy', 6, 'تيموثاوس الأولى', '1 Timothy', '1 Timoteo', '1 Timothée'],
  ['55-2-Timothy', 4, 'تيموثاوس الثانية', '2 Timothy', '2 Timoteo', '2 Timothée'],
  ['56-Titus', 3, 'تيطس', 'Titus', 'Tito', 'Tite'],
  ['57-Phillemon', 1, 'فليمون', 'Philemon', 'Filemón', 'Philémon'],
  ['58-Hebrews', 13, 'العبرانيين', 'Hebrews', 'Hebreos', 'Hébreux'],
  ['59-James', 5, 'يعقوب', 'James', 'Santiago', 'Jacques'],
  ['60-1-peter', 5, 'بطرس الأولى', '1 Peter', '1 Pedro', '1 Pierre'],
  ['61-2pet', 3, 'بطرس الثانية', '2 Peter', '2 Pedro', '2 Pierre'],
  ['62-1-John', 5, 'يوحنا الأولى', '1 John', '1 Juan', '1 Jean'],
  ['63-2-John', 1, 'يوحنا الثانية', '2 John', '2 Juan', '2 Jean'],
  ['64-3-John', 1, 'يوحنا الثالثة', '3 John', '3 Juan', '3 Jean'],
  ['65-Jude', 1, 'يهوذا', 'Jude', 'Judas', 'Jude'],
  ['66-Revelation', 22, 'رؤيا يوحنا', 'Revelation', 'Apocalipsis', 'Apocalypse']
].map(([id, count, ar, en, es, fr]) => ({
  id,
  count,
  names: { ar, en, es, fr }
}));

const canonicalChapters = BIBLE_BOOKS.flatMap((book) =>
  Array.from({ length: book.count }, (_, index) => ({ book: book.id, chapter: index + 1 }))
);

function isValidDateKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function localDateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function chaptersForDay(day) {
  if (!Number.isInteger(day) || day < 1 || day > READING_PLAN_DAYS) return [];
  const firstChapter = (day - 1) * 3 + Math.min(day - 1, FOUR_CHAPTER_DAYS);
  const chapterCount = day <= FOUR_CHAPTER_DAYS ? 4 : 3;
  return canonicalChapters.slice(firstChapter, firstChapter + chapterCount);
}

function getPlanDay(startDate, currentDate) {
  if (!isValidDateKey(startDate) || !isValidDateKey(currentDate)) return null;
  const [startYear, startMonth, startDay] = startDate.split('-').map(Number);
  const [currentYear, currentMonth, currentDay] = currentDate.split('-').map(Number);
  const start = Date.UTC(startYear, startMonth - 1, startDay);
  const current = Date.UTC(currentYear, currentMonth - 1, currentDay);
  const day = Math.floor((current - start) / 86_400_000) + 1;
  return day >= 1 && day <= READING_PLAN_DAYS ? day : null;
}

function formatReadingReferences(chapters, language = 'ar') {
  const locale = ['ar', 'en', 'es', 'fr'].includes(language) ? language : 'ar';
  const groups = [];
  for (const chapter of chapters) {
    const last = groups[groups.length - 1];
    if (last && last.book === chapter.book && last.end + 1 === chapter.chapter) {
      last.end = chapter.chapter;
    } else {
      groups.push({ book: chapter.book, start: chapter.chapter, end: chapter.chapter });
    }
  }
  return groups.map((group) => {
    const book = BIBLE_BOOKS.find((item) => item.id === group.book);
    const range = group.start === group.end ? `${group.start}` : `${group.start}–${group.end}`;
    return `${book?.names[locale] || group.book} ${range}`;
  }).join(locale === 'ar' ? '، ' : '; ');
}

function getReadingForDate(startDate, currentDate, language = 'ar') {
  const day = getPlanDay(startDate, currentDate);
  if (!day) return null;
  const chapters = chaptersForDay(day);
  return { day, chapters, references: formatReadingReferences(chapters, language) };
}

globalThis.HOPE_BIBLE_READING_PLAN = Object.freeze({
  BIBLE_BOOKS,
  FOUR_CHAPTER_DAYS,
  READING_PLAN_DAYS,
  chaptersForDay,
  formatReadingReferences,
  getPlanDay,
  getReadingForDate,
  isValidDateKey,
  localDateKey
});
})();
