const CACHE_NAME = 'bible-encyclopedia-v47';
const CORE_ASSETS = [
  'index.html',
  'studies.html',
  'bible.html',
  'assets/bible-word-index.js',
  'assets/daily-verse.js',
  'assets/daily-verses.mjs',
  'assets/verse-backgrounds/1.jpg',
  'assets/verse-backgrounds/2.jpg',
  'assets/verse-backgrounds/3.jpg',
  'assets/verse-backgrounds/4.jpg',
  'assets/verse-backgrounds/5.jpg',
  'assets/verse-backgrounds/7.jpg',
  'assets/verse-backgrounds/8.jpg',
  'assets/verse-backgrounds/9.jpg',
  'research-workspace.html',
  'assets/research-workspace.js',
  'assets/research-workspace.css',
  'assets/research-index.json',
  'bible-reading-plan.html',
  'assets/bible-reading-plan.js',
  'assets/bible-reading-plan-ui.js',
  'assets/page-language-picker.css',
  'assets/page-language-picker.js',
  'assets/open-bible-story-localization.js',
  'open-bible-stories.html',
  'interactive-bible-lessons.html',
  'assets/open-bible-stories.json',
  'assets/open-bible-lessons.js',
  'assets/project-header-runtime.css',
  'assets/project-header.css',
  'assets/project-header-runtime.js',
  'assets/project-translations-en.json',
  'assets/project-translations-es.json',
  'bible-fr.json',
  'assets/logo.png',
  'assets/app-icons/icon-192.png',
  'assets/app-icons/icon-512.png',
  'assets/app-icons/maskable-192.png',
  'assets/app-icons/maskable-512.png',
  'assets/app-icons/apple-touch-icon-180.png',
  'assets/app-icons/favicon-48.png',
  'manifest.webmanifest',
  'offline-assets.json'
];
const scopedUrl = (asset) => new URL(asset, self.registration.scope).href;

function safeAssetUrl(asset) {
  if (typeof asset !== 'string' || !asset || asset.includes('\\')) return null;
  const url = new URL(asset, self.registration.scope);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname) || url.search || url.hash) return null;
  return url.href;
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS.map(scopedUrl))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(Promise.all([
    caches.keys().then((names) => Promise.all(names
      .filter((name) => name.startsWith('bible-encyclopedia-') && name !== CACHE_NAME)
      .map((name) => caches.delete(name)))),
    self.clients.claim()
  ]));
});

async function cachePublishedSite() {
  const cache = await caches.open(CACHE_NAME);
  const response = await fetch(scopedUrl('offline-assets.json'), { cache: 'no-store' });
  if (!response.ok) throw new Error(`Offline asset list returned ${response.status}`);
  const { version, assets } = await response.json();
  if (typeof version !== 'string' || !/^[a-f0-9]{16}$/.test(version)) throw new Error('Offline asset version is invalid');
  const readyMarker = scopedUrl(`__offline-ready-${version}`);
  if (await cache.match(readyMarker)) return;
  if (!Array.isArray(assets)) throw new Error('Offline asset list is invalid');
  const urls = assets.map(safeAssetUrl);
  if (urls.some((url) => !url)) throw new Error('Offline asset list contains an unsafe path');
  const failures = [];
  for (let index = 0; index < urls.length; index += 12) {
    await Promise.all(urls.slice(index, index + 12).map(async (url) => {
      try {
        const assetResponse = await fetch(url, { cache: 'no-store' });
        if (!assetResponse.ok) throw new Error(`HTTP ${assetResponse.status}`);
        await cache.put(url, assetResponse);
      } catch (_) {
        failures.push(url);
      }
    }));
  }
  if (failures.length) throw new Error(`Unable to cache ${failures.length} offline assets`);
  await cache.put(readyMarker, new Response(new Date().toISOString()));
}

async function cacheCreationLesson(port) {
  const assets = [
    'interactive-bible-lessons.html',
    'assets/lesson-media/creation/creation-01.jpg',
    'assets/lesson-media/creation/creation-02.jpg',
    'assets/lesson-media/creation/creation-03.jpg',
    'assets/lesson-media/creation/creation-04.jpg'
  ];
  const cache = await caches.open(CACHE_NAME);

  for (let index = 0; index < assets.length; index += 1) {
    const url = scopedUrl(assets[index]);
    if (!await cache.match(url)) {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) throw new Error(`Offline lesson asset returned ${response.status}`);
      await cache.put(url, response);
    }
    port?.postMessage({ type: 'progress', completed: index + 1, total: assets.length });
  }

  port?.postMessage({ type: 'complete' });
}

async function cacheOpenBibleStory(storyId, port) {
  if (!Number.isInteger(storyId) || storyId < 2 || storyId > 50) {
    throw new Error('The requested story number is invalid');
  }
  const dataResponse = await fetch(scopedUrl('assets/open-bible-stories.json'), { cache: 'no-store' });
  if (!dataResponse.ok) throw new Error(`Story data returned HTTP ${dataResponse.status}`);
  const data = await dataResponse.json();
  const story = data.stories?.find((item) => item.id === storyId);
  if (!story || !Array.isArray(story.frames) || story.frames.length !== 4) {
    throw new Error(`Story ${storyId} is missing four lesson frames`);
  }

  const assets = [
    'interactive-bible-lessons.html',
    'assets/open-bible-stories.json',
    'assets/open-bible-lessons.js',
    ...story.frames.map((frame) => frame.image)
  ];
  if (assets.slice(3).some((asset) =>
    typeof asset !== 'string'
    || !/^assets\/lesson-media\/open-bible-stories\/\d{2}-\d{2}\.jpg$/.test(asset)
  )) {
    throw new Error(`Story ${storyId} contains an invalid image path`);
  }
  const cache = await caches.open(CACHE_NAME);

  for (let index = 0; index < assets.length; index += 1) {
    const url = safeAssetUrl(assets[index]);
    if (!url) throw new Error('The story contains an unsafe offline asset path');
    if (!await cache.match(url)) {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) throw new Error(`Offline story asset returned ${response.status}`);
      await cache.put(url, response);
    }
    port?.postMessage({ type: 'progress', completed: index + 1, total: assets.length });
  }

  port?.postMessage({ type: 'complete' });
}

self.addEventListener('message', (event) => {
  if (event.data === 'CACHE_PUBLISHED_SITE') event.waitUntil(cachePublishedSite());
  if (event.data === 'CACHE_CREATION_LESSON') {
    event.waitUntil(cacheCreationLesson(event.ports[0]).catch((error) => {
      console.error('Unable to cache the creation lesson.', error);
      event.ports[0]?.postMessage({ type: 'error', message: 'تعذر حفظ حزمة الدرس. تحقق من اتصال الإنترنت وحاول مجددًا.' });
    }));
  }
  if (event.data?.type === 'CACHE_OPEN_BIBLE_STORY') {
    event.waitUntil(cacheOpenBibleStory(event.data.storyId, event.ports[0]).catch((error) => {
      console.error('Unable to cache the selected Open Bible Story.', error);
      event.ports[0]?.postMessage({ type: 'error', message: 'تعذر حفظ القصة. تحقق من اتصال الإنترنت وحاول مجددًا.' });
    }));
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const requiresFreshCopy = event.request.mode === 'navigate'
      || url.pathname.endsWith('/assets/project-header-runtime.js')
      || url.pathname.endsWith('/assets/project-header-runtime.css')
      || url.pathname.endsWith('/encyclopedia_en.json')
      || url.pathname.endsWith('/encyclopedia_es.json')
      || url.pathname.endsWith('/offline-assets.json');

    if (requiresFreshCopy) {
      try {
        const response = await fetch(event.request, { cache: 'no-store' });
        if (response.ok) await cache.put(event.request, response.clone());
        return response;
      } catch (_) {
        return (await cache.match(event.request, { ignoreSearch: true }))
          || (event.request.mode === 'navigate' ? cache.match(scopedUrl('index.html')) : undefined)
          || Response.error();
      }
    }

    const cached = await cache.match(event.request);
    if (cached) {
      event.waitUntil(fetch(event.request).then((response) => {
        if (response.ok) return cache.put(event.request, response);
      }).catch(() => {}));
      return cached;
    }
    try {
      const response = await fetch(event.request);
      if (response.ok) await cache.put(event.request, response.clone());
      return response;
    } catch (_) {
      return (await cache.match(event.request, { ignoreSearch: true }))
        || (event.request.mode === 'navigate' ? cache.match(scopedUrl('index.html')) : undefined)
        || Response.error();
    }
  })());
});