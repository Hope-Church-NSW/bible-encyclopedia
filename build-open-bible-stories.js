const fs = require('fs');
const path = require('path');
const { translate } = require('bing-translate-api');

const ROOT = __dirname;
const DATA_FILE = path.join(ROOT, 'assets', 'open-bible-stories.json');
const IMAGE_DIRECTORY = path.join(ROOT, 'assets', 'lesson-media', 'open-bible-stories');
const SOURCE_ROOT = 'https://raw.githubusercontent.com/bible-technology/sb_textStories/master';
const IMAGE_ROOT = 'https://cdn.door43.org/obs/jpg/360px';
const TITLE_OVERRIDES = {
  1: 'الخليقة',
  2: 'دخول الخطيئة إلى العالم',
  3: 'الطوفان العظيم',
  16: 'قضاة إسرائيل',
  29: 'مثل العبد الذي لم يرحم',
  38: 'يسوع يُسلَّم',
  39: 'محاكمة يسوع',
  40: 'صلب يسوع',
  43: 'حلول الروح القدس وبداية الكنيسة',
  44: 'شفاء الأعرج على يد بطرس ويوحنا',
  45: 'استفانوس وفيلبس',
  47: 'بولس وسيلا في فيلبي'
};
const REFERENCE_OVERRIDES = {
  47: 'أعمال الرسل 16:11–40'
};
const FRAME_OVERRIDES = {
  47: [
    {
      title: 'لقاء ليدية',
      referenceAr: 'أعمال الرسل 16:11–15',
      book: '44-Acts',
      chapter: 16,
      text: 'سافر بولس وسيلا إلى فيلبي. وفي السبت خرجا إلى النهر، حيث اجتمعت النساء للصلاة؛ ففتح الرب قلب ليدية لتصغي إلى كلام بولس، واعتمدت هي وأهل بيتها.',
      scriptureText: '«ومن هناك إلى فيلبي... فكانت تسمع امرأة اسمها ليدية... ففتح الرب قلبها لتصغي إلى ما كان يقوله بولس».'
    },
    {
      title: 'تحرير الجارية',
      referenceAr: 'أعمال الرسل 16:16–24',
      book: '44-Acts',
      chapter: 16,
      text: 'كانت جارية بها روح عرافة تتبع بولس وسيلا. فأمر بولس الروح باسم يسوع المسيح أن تخرج منها، فخرجت في تلك الساعة؛ فقبض مواليها على الرسولين وألقوهما في السجن.',
      scriptureText: '«أنا آمرك باسم يسوع المسيح أن تخرج منها! فخرج في تلك الساعة».'
    },
    {
      title: 'إيمان حافظ السجن',
      referenceAr: 'أعمال الرسل 16:25–34',
      book: '44-Acts',
      chapter: 16,
      text: 'وفي نصف الليل كان بولس وسيلا يصليان ويسبحان الله. فانفتحت أبواب السجن، وآمن حافظ السجن وأهل بيته بالرب يسوع المسيح.',
      scriptureText: '«ونحو نصف الليل كان بولس وسيلا يصليان ويسبحان الله»؛ «آمن بالرب يسوع المسيح فتخلص أنت وأهل بيتك».'
    },
    {
      title: 'خروج بولس وسيلا من فيلبي',
      referenceAr: 'أعمال الرسل 16:35–40',
      book: '44-Acts',
      chapter: 16,
      text: 'أطلق الولاة سراح بولس وسيلا، لكن بولس طلب أن يخرجا علانية لأنهما رومانيان. ثم دخلا عند ليدية، وأبصرا الإخوة وعزّياهم، ثم خرجا.',
      scriptureText: '«فخرجا من السجن ودخلا عند ليدية، فأبصرا الإخوة وعزّياهم ثم خرجا».'
    }
  ]
};

function shortenSourceText(value) {
  const text = value.replace(/\s+/g, ' ').trim();
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  let summary = sentences.slice(0, 2).join(' ').trim();
  if (summary.length > 420) {
    summary = summary.slice(0, 417).replace(/\s+\S*$/, '').trimEnd() + '...';
  }
  return summary;
}

function parseStory(markdown, id) {
  const title = markdown.match(/^#\s*\d+\.\s*(.+)$/m)?.[1]?.trim();
  const reference = markdown.match(/_A Bible story from:\s*([^_]+)_/i)?.[1]?.trim();
  const frames = [...markdown.matchAll(
    /!\[OBS Image\]\(([^)]+)\)\s*\n+([\s\S]*?)(?=\n+!\[OBS Image\]|\n+_A Bible story from:|$)/g
  )].map((match) => ({
    sourceImage: match[1],
    text: shortenSourceText(match[2])
  }));
  if (!title || !reference || frames.length < 4) {
    throw new Error(`Story ${String(id).padStart(2, '0')} has missing title, reference, or image frames`);
  }
  const selectedIndexes = Array.from({ length: 4 }, (_, index) =>
    Math.round(index * (frames.length - 1) / 3)
  );
  return {
    title,
    reference,
    frames: selectedIndexes.map((index) => frames[index])
  };
}

function parseTranslatedSegments(translation, count, id) {
  return Array.from({ length: count }, (_, index) => {
    const marker = `__SEGMENT${String(index).padStart(3, '0')}__`;
    const start = translation.indexOf(marker);
    if (start < 0) throw new Error(`Translation marker ${marker} is missing for story ${id}`);
    const contentStart = start + marker.length;
    const nextMarker = translation.indexOf('__SEGMENT', contentStart);
    const segment = translation.slice(contentStart, nextMarker < 0 ? undefined : nextMarker).trim();
    if (!segment) throw new Error(`Translation segment ${index} is empty for story ${id}`);
    return segment;
  });
}

async function translateStory(story, id) {
  const segments = [
    story.title,
    story.reference,
    ...story.frames.map((frame) => frame.text)
  ];
  const payload = segments.map((segment, index) =>
    `__SEGMENT${String(index).padStart(3, '0')}__\n${segment}`
  ).join('\n\n');
  const result = await translate(payload, 'en', 'ar');
  if (typeof result.translation !== 'string') {
    throw new Error(`Arabic translation failed for story ${id}`);
  }
  const translated = parseTranslatedSegments(result.translation, segments.length, id);
  const titleAr = TITLE_OVERRIDES[id] || translated[0];
  if (/[?\uFFFD]/.test(titleAr)) {
    throw new Error(`Arabic story title is corrupted for story ${id}`);
  }
  const frameOverrides = FRAME_OVERRIDES[id] || [];
  return {
    id,
    title: story.title,
    titleAr,
    reference: story.reference,
    referenceAr: REFERENCE_OVERRIDES[id] || translated[1],
    sourceUrl: `https://github.com/bible-technology/sb_textStories/blob/master/content/${String(id).padStart(2, '0')}.md`,
    frames: story.frames.map((frame, index) => {
      const override = frameOverrides[index];
      return {
        sourceFrame: path.basename(frame.sourceImage).match(/-(\d+)\.jpg$/)?.[1],
        sourceImage: frame.sourceImage,
        image: id === 1
          ? `assets/lesson-media/creation/creation-${String(index + 1).padStart(2, '0')}.jpg`
          : `assets/lesson-media/open-bible-stories/${String(id).padStart(2, '0')}-${String(index + 1).padStart(2, '0')}.jpg`,
        title: override?.title || `المشهد ${index + 1}`,
        referenceAr: override?.referenceAr || translated[1],
        ...(override?.book ? { book: override.book, chapter: override.chapter } : {}),
        text: override?.text || translated[index + 2],
        ...(override?.scriptureText ? { scriptureText: override.scriptureText } : {})
      };
    })
  };
}

async function fetchStory(id) {
  const url = `${SOURCE_ROOT}/content/${String(id).padStart(2, '0')}.md`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Story source ${id} returned HTTP ${response.status}`);
  return parseStory(await response.text(), id);
}

async function saveImage(storyId, frame, frameIndex) {
  const sourceUrl = new URL(frame.sourceImage);
  if (sourceUrl.hostname !== 'cdn.door43.org') {
    throw new Error(`Unexpected image host for story ${storyId}`);
  }
  const response = await fetch(sourceUrl);
  if (!response.ok) throw new Error(`Image for story ${storyId} returned HTTP ${response.status}`);
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.startsWith('image/')) {
    throw new Error(`Image for story ${storyId} has unexpected content type`);
  }
  const destination = path.join(
    IMAGE_DIRECTORY,
    `${String(storyId).padStart(2, '0')}-${String(frameIndex + 1).padStart(2, '0')}.jpg`
  );
  fs.writeFileSync(destination, Buffer.from(await response.arrayBuffer()));
}

async function main() {
  fs.mkdirSync(IMAGE_DIRECTORY, { recursive: true });
  const stories = [];
  for (let id = 1; id <= 50; id += 1) {
    const parsed = await fetchStory(id);
    const story = await translateStory(parsed, id);
    stories.push(story);
    if (id > 1) {
      await Promise.all(story.frames.map((frame, index) => saveImage(id, frame, index)));
    }
    console.log(`Imported story ${String(id).padStart(2, '0')}: ${story.titleAr}`);
  }

  fs.writeFileSync(DATA_FILE, `${JSON.stringify({
    source: 'https://github.com/bible-technology/sb_textStories',
    textLicense: 'CC BY-SA 4.0',
    illustrationCredit: 'Sweet Publishing, CC BY-SA 3.0',
    stories
  }, null, 2)}\n`, 'utf8');
  console.log(`Wrote ${stories.length} stories to ${path.relative(ROOT, DATA_FILE)}`);
}

main().catch((error) => {
  console.error('Unable to build the Open Bible Stories lesson data.', error);
  process.exitCode = 1;
});
