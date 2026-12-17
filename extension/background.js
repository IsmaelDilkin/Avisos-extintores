// Mantiene UNA sola pestaña de WhatsApp Web.
// 1) Pedido directo de la app (content.js): lleva la pestaña existente al chat, o abre una si no hay.
// 2) Red de seguridad: si algo abre una pestaña NUEVA con un enlace de envío de WhatsApp Web y ya hay
//    otra pestaña de WhatsApp Web abierta, lleva esa al chat y cierra la nueva.
// Solo acepta enlaces oficiales de envío de WhatsApp Web y no toca el contenido de la página.
const SEND = 'https://web.whatsapp.com/send?';
const WA = 'https://web.whatsapp.com/*';
const fresh = new Set(), handled = new Set();

async function focusTab(tab, url) {
  await chrome.tabs.update(tab.id, { url, active: true });
  await chrome.windows.update(tab.windowId, { focused: true });
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || msg.type !== 'open' || typeof msg.url !== 'string' || !msg.url.startsWith(SEND)) return;
  (async () => {
    try {
      const tabs = await chrome.tabs.query({ url: WA });
      if (tabs.length) await focusTab(tabs[0], msg.url);
      else await chrome.tabs.create({ url: msg.url, active: true });
      sendResponse({ ok: true, reused: tabs.length > 0 });
    } catch (e) { sendResponse({ ok: false, error: String(e) }); }
  })();
  return true;
});

async function dedupe(tab, url) {
  if (!url || !url.startsWith(SEND) || handled.has(tab.id)) return;
  handled.add(tab.id);
  try {
    const others = (await chrome.tabs.query({ url: WA })).filter((t) => t.id !== tab.id);
    if (!others.length) return;            // es la primera pestaña de WhatsApp: se queda
    await focusTab(others[0], url);
    await chrome.tabs.remove(tab.id);
  } catch (e) { /* si algo falla, queda la pestaña nueva */ }
}

chrome.tabs.onCreated.addListener((tab) => {
  fresh.add(tab.id); setTimeout(() => { fresh.delete(tab.id); handled.delete(tab.id); }, 20000);
  dedupe(tab, tab.pendingUrl || tab.url);
});
chrome.tabs.onUpdated.addListener((id, info, tab) => {
  if (info.url && fresh.has(id)) dedupe(tab, info.url);
});
