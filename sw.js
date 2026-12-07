// مسودة service worker محلية — بنفس قالب المسودات المعتمدة (لا توجد مسودة لهذا المستودع)
// المشروع: js-playground-ar | الكاش: js-playground-ar-v2 | CORE من لقطة المصدر الحقيقي (sources/js-playground-ar/) فقط
const CACHE = 'js-playground-ar-v9';
const PREFIX = 'js-playground-ar-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE; }
const CORE = ["./", "./index.html"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE))); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html')))); });
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
