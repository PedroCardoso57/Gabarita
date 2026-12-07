// Service worker do Gabarita: guarda os arquivos do site para que ele abra sem internet.
// Estratégia "rede primeiro": com internet, sempre busca a versão mais nova e atualiza a cópia;
// sem internet, usa a última cópia salva. Requisições a outros domínios (Supabase) não passam por aqui.
const CACHE = 'gabarita-v7';
const SHELL = [
  '/', '/style.css', '/dark.css', '/manifest.webmanifest',
  '/content.js', '/portugues.js', '/art.js', '/exercises.js', '/fisica.js', '/escrita.js', '/quimica-escrita.js',
  '/casos.js', '/plano.js', '/videos.js', '/simulados.js', '/caminho.js', '/flashcards.js',
  '/app.js', '/lembrete.js', '/semana.js', '/tema.js', '/instalar.js', '/supabase-sdk.js', '/auth.js', '/sync.js', '/pwa.js',
  '/boas-vindas.webp', '/icons/logo-128.webp', '/icons/favicon-48.png', '/icons/icon-192.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req.mode === 'navigate' ? '/' : req, copy));
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req.mode === 'navigate' ? '/' : req);
        return cached || Response.error();
      })
  );
});

// Lembrete diário: a função do Supabase envia { title, body, url }.
self.addEventListener('push', event => {
  let dados = {};
  try { dados = event.data ? event.data.json() : {}; } catch {}
  event.waitUntil(self.registration.showNotification(dados.title || 'Gabarita', {
    body: dados.body || 'Sua missão de hoje está esperando.',
    icon: '/icons/icon-192.png',
    tag: 'lembrete-diario',
    data: { url: dados.url || '/' }
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(janelas => {
      const aberta = janelas.find(j => new URL(j.url).origin === self.location.origin);
      return aberta ? aberta.focus() : self.clients.openWindow(event.notification.data?.url || '/');
    })
  );
});
