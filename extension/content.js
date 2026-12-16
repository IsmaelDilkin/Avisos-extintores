// Solo actúa en la app de avisos (la página debe tener <meta name="inges-avisos">).
(function () {
  if (!document.querySelector('meta[name="inges-avisos"]')) return;
  const say = (m) => window.postMessage(Object.assign({ source: 'inges-ext' }, m), '*');
  window.addEventListener('message', (e) => {
    const d = e.data;
    if (e.source !== window || !d || d.target !== 'inges-ext') return;
    if (d.type === 'ping') return say({ type: 'ready' });
    if (d.type === 'open') {
      chrome.runtime.sendMessage({ type: 'open', url: d.url }, (res) => {
        const err = chrome.runtime.lastError ? chrome.runtime.lastError.message : (res && res.error);
        say({ type: 'opened', id: d.id, ok: !!(res && res.ok), error: err || null });
      });
    }
  });
  say({ type: 'ready' });
})();
