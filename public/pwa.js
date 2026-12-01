// Registra o service worker para o site funcionar sem internet e poder ser instalado.
if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
