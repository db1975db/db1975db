// Handy-Diagnose – meldet Ladefehler der Handy-Karte ins Home-Assistant-Protokoll (v0.1.0, nur zur Fehlersuche)
(() => {
  if (window._hdiag) return; window._hdiag = 1;
  const seen = new Set(), errs = [];
  const ha = () => { const h = document.querySelector('home-assistant'); return h && h.hass; };
  const send = (msg) => { if (seen.has(msg)) return; seen.add(msg); const h = ha(); if (h) h.callService('system_log', 'write', { message: msg.slice(0, 4000), level: 'warning', logger: 'handy_card.diag' }).catch(() => {}); else errs.push(msg); };
  const ua = () => navigator.userAgent.replace(/^.*?\((.*?)\).*$/, '$1');
  window.addEventListener('error', (e) => send(`[${ua()}] error: ${e.message} @ ${(e.filename || '').slice(0, 40)}:${e.lineno}:${e.colno} ${e.error && e.error.stack ? e.error.stack.slice(0, 1500) : ''}`), true);
  window.addEventListener('unhandledrejection', (e) => { const r = e.reason; send(`[${ua()}] rejection: ${r && (r.stack || r.message) || r}`.slice(0, 2000)); });
  // Fehlerkarten im (Shadow-)DOM suchen
  const walk = (n, out, d) => { if (!n || d > 40) return; if (n.tagName === 'HUI-ERROR-CARD' || n.tagName === 'HUI-WARNING') out.push(n); if (n.shadowRoot) walk(n.shadowRoot, out, d + 1); for (const ch of n.children || []) walk(ch, out, d + 1); };
  const check = () => {
    const out = []; walk(document.body, out, 0); if (!out.length) return;
    const P = window.customElements.get('handy-card');
    const info = `def=${!!P} bl=${!!(P && P.prototype._bl)} HB=${typeof window.HandyBlaetter} mix=${!!(P && P.prototype.costWin)}`;
    out.forEach((el) => { const c = el._config || el.config || {}; send(`[${ua()}] Fehlerkarte ${info}: ${(c.error || '').toString().slice(0, 800)} | ${(el.shadowRoot ? el.shadowRoot.textContent : el.textContent || '').trim().slice(0, 300)} | origConfig=${JSON.stringify(c.origConfig || c.cardConfig || '').slice(0, 120)}`); });
  };
  // Fehler in hass/render/setConfig der Karte mitschreiben (danach unverändert weiterwerfen)
  customElements.whenDefined('handy-card').then(() => {
    const P = customElements.get('handy-card').prototype, wrap = (o, k, d) => { if (!d) return; const f = d.set || d.value; if (typeof f !== 'function') return; const g = function (...a) { try { return f.apply(this, a); } catch (e) { send(`[${ua()}] handy-card.${k}: ${e && (e.stack || e.message) || e}`.slice(0, 2500)); throw e; } }; Object.defineProperty(o, k, d.set ? { ...d, set: g } : { ...d, value: g }); };
    ['hass', 'render', 'setConfig', 'build'].forEach((k) => wrap(P, k, Object.getOwnPropertyDescriptor(P, k)));
  });
  [3000, 8000, 15000].forEach((t) => setTimeout(() => { errs.splice(0).forEach((m) => { seen.delete(m); send(m); }); check(); }, t));
})();
