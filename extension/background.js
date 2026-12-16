// Busca una pestaña de WhatsApp Web ya abierta y la lleva al chat; si no hay ninguna, abre una.
// Solo acepta enlaces oficiales de envío de WhatsApp Web. No toca el contenido de la página.
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || msg.type !== 'open' || typeof msg.url !== 'string' || !msg.url.startsWith('https://web.whatsapp.com/send?')) return;
  (async () => {
    try {
      const tabs = await chrome.tabs.query({ url: 'https://web.whatsapp.com/*' });
      if (tabs.length) {
        await chrome.tabs.update(tabs[0].id, { url: msg.url, active: true });
        await chrome.windows.update(tabs[0].windowId, { focused: true });
      } else {
        await chrome.tabs.create({ url: msg.url, active: true });
      }
      sendResponse({ ok: true, reused: tabs.length > 0 });
    } catch (e) { sendResponse({ ok: false, error: String(e) }); }
  })();
  return true;
});
