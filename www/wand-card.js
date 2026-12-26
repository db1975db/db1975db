// wand-card v2.38.7 – Raumkarte + Wetter-Bildschirmschoner für Shelly Wall Displays (464×459, Android-7-WebView)
// Ohne Blur; rendert nur neu, wenn sich eine beobachtete Entität ändert. Schoner-Szene je nach Wetter und Tageszeit.
const WC_WX = { 'clear-night': ['Klar', 'mdi:weather-night'], sunny: ['Sonnig', 'mdi:weather-sunny'], partlycloudy: ['Teils bewölkt', 'mdi:weather-partly-cloudy'], cloudy: ['Bewölkt', 'mdi:weather-cloudy'], fog: ['Nebel', 'mdi:weather-fog'], rainy: ['Regen', 'mdi:weather-rainy'], pouring: ['Starkregen', 'mdi:weather-pouring'], snowy: ['Schnee', 'mdi:weather-snowy'], 'snowy-rainy': ['Schneeregen', 'mdi:weather-snowy-rainy'], hail: ['Hagel', 'mdi:weather-hail'], lightning: ['Gewitter', 'mdi:weather-lightning'], 'lightning-rainy': ['Gewitter', 'mdi:weather-lightning-rainy'], windy: ['Windig', 'mdi:weather-windy'], 'windy-variant': ['Windig', 'mdi:weather-windy-variant'], exceptional: ['Unwetter', 'mdi:alert-circle-outline'] };
const wcF = (x, d = 1) => x == null || isNaN(x) ? '–' : (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : Number(x)).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const wcE = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const WC_CT = { '': ['#ffffff', '#f1f4f8', '#cfd6e0'], g: ['#e8e6e3', '#cfccc8', '#a7a39e'], d: ['#afaca8', '#918d89', '#66625e'], n: ['#423f44', '#333035', '#232024'] };
const wcCloud = (seed, tone = '', w = 280) => { // Haufenwolke: verschmolzene Quellkugeln, oben hell, unten Schatten, weicher Rand
  const [hi, mid, lo] = WC_CT[tone] || WC_CT[''], id = `wcc${tone || 'w'}${w}`, R = wcR(14, 0, 1, seed), H = 130;
  const base = Array.from({ length: 7 }, (_, i) => [28 + i * 37 + R[i] * 10, 92 + R[i + 7] * 6, 24 + R[(i + 3) % 14] * 10]);
  const top = [[.3, 58, 34], [.5, 44, 44], [.68, 56, 36], [.42, 70, 30], [.82, 74, 26]].map(([x, y, r], i) => [x * w + (R[i] - .5) * 24, y + (R[i + 5] - .5) * 12, r * (.85 + R[i + 2] * .3)]);
  const all = [...base, ...top], c = (k, f) => all.map(([x, y, r]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(r * k).toFixed(0)}" fill="url(#${id}${f})"/>`).join('');
  return `<svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" style="display:block;overflow:visible"><defs><radialGradient id="${id}h"><stop offset=".72" stop-color="${mid}" stop-opacity=".16"/><stop offset="1" stop-color="${mid}" stop-opacity="0"/></radialGradient><linearGradient id="${id}f" gradientUnits="userSpaceOnUse" x1="0" y1="8" x2="0" y2="${H - 6}"><stop offset="0" stop-color="${hi}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/></linearGradient></defs>${c(1.16, 'h')}${c(1, 'f')}</svg>`; };
const wcR = (n, a, b, s = 1) => Array.from({ length: n }, (_, i) => { const v = Math.sin((i + 1) * 12.9898 + s * 78.233) * 43758.5453; return a + (v - Math.floor(v)) * (b - a); }); // feste Pseudozufallswerte

// Leuchten-Symbole (SVG), leuchten warm, wenn an
// Mond mit echter Phase (sensor.moon_phase); zunehmend rechts beleuchtet (Nordhalbkugel)
const WC_MP = { new_moon: 0, waxing_crescent: .25, first_quarter: .5, waxing_gibbous: .75, full_moon: 1, waning_gibbous: -.75, last_quarter: -.5, waning_crescent: -.25 };
const wcMoon = (ph) => { const v = WC_MP[ph] != null ? (WC_MP[ph] || .08) : 1, k = Math.abs(v), r = 36, rx = (r * Math.abs(1 - 2 * k)).toFixed(1);
  const lit = k >= .99 ? `<circle cx="36" cy="36" r="36" fill="url(#wmL)"/>` : k > .01 ? `<path d="M36 0A36 36 0 0 1 36 72A${rx} 36 0 0 ${k > .5 ? 1 : 0} 36 0Z" fill="url(#wmL)"${v < 0 ? ' transform="matrix(-1 0 0 1 72 0)"' : ''}/>` : '';
  return `<svg viewBox="0 0 72 72"><defs><radialGradient id="wmL" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe8"/><stop offset=".6" stop-color="#e9e3c8"/><stop offset="1" stop-color="#cfc8a8"/></radialGradient><radialGradient id="wmG"><stop offset=".45" stop-color="rgba(255,250,220,${(.12 + .2 * k).toFixed(2)})"/><stop offset="1" stop-color="rgba(255,250,220,0)"/></radialGradient></defs>
    ${k > .01 ? `<circle cx="36" cy="36" r="${(40 + 30 * k).toFixed(0)}" fill="url(#wmG)"/>` : ''}<circle cx="36" cy="36" r="36" fill="url(#wmL)" opacity=".2"/><circle cx="36" cy="36" r="35.5" fill="none" stroke="rgba(240,235,215,.22)" stroke-width="1"/>${lit}
    ${k > .01 ? `<g fill="rgba(0,0,0,.07)"><circle cx="20" cy="48" r="6"/><circle cx="44" cy="32" r="5"/><circle cx="33" cy="18" r="3.5"/></g>` : ''}</svg>`; };

// Farbige Wettersymbole für die Vorschau (eigene Zeichnung, 40×32)
const wcWi = (c, k) => { const g = `wi${k}`, sun = (x, y, r) => `<g><circle cx="${x}" cy="${y}" r="${r + 5}" fill="url(#${g}s)" opacity=".5"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const q = a * Math.PI / 180; return `<line x1="${(x + Math.cos(q) * (r + 2)).toFixed(1)}" y1="${(y + Math.sin(q) * (r + 2)).toFixed(1)}" x2="${(x + Math.cos(q) * (r + 5)).toFixed(1)}" y2="${(y + Math.sin(q) * (r + 5)).toFixed(1)}" stroke="#ffc94a" stroke-width="2" stroke-linecap="round"/>`; }).join('')}<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc94a"/></g>`;
  const cl = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M6 20h22a6 6 0 0 0 0-12a9 9 0 0 0-17-2a7 7 0 0 0-5 14z" fill="${f}"/>`;
  const drops = (n, col) => [0, 1, 2].slice(0, n).map(i => `<line x1="${14 + i * 7}" y1="25" x2="${12 + i * 7}" y2="30" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`).join('');
  const flakes = [0, 1, 2].map(i => `<circle cx="${13 + i * 7}" cy="${27 + (i % 2) * 2}" r="1.8" fill="#fff"/>`).join('');
  const D = `<defs><radialGradient id="${g}s"><stop offset=".4" stop-color="rgba(255,201,74,.7)"/><stop offset="1" stop-color="rgba(255,201,74,0)"/></radialGradient></defs>`;
  const body = c === 'sunny' || c === 'clear-night' ? sun(20, 16, 8) : c === 'partlycloudy' ? sun(14, 11, 6) + cl(8, 6, .95, '#eef1f6') : c === 'cloudy' ? cl(2, 2, .8, '#9aa4b4') + cl(8, 7, .95, '#dfe4ec') : c === 'fog' ? cl(4, 2, .9, '#c9cfd8') + '<path d="M6 26h28M10 30h22" stroke="#c9cfd8" stroke-width="2" stroke-linecap="round"/>'
    : c === 'rainy' ? cl(4, 0, .95, '#c3cad6') + drops(3, '#6fb6ff') : c === 'pouring' ? cl(4, 0, .95, '#9aa4b4') + drops(3, '#4f9dff') + '<line x1="17" y1="25" x2="15" y2="31" stroke="#4f9dff" stroke-width="2.2" stroke-linecap="round" transform="translate(3 0)"/>'
    : c === 'snowy' ? cl(4, 0, .95, '#e6ebf2') + flakes : c === 'snowy-rainy' ? cl(4, 0, .95, '#d2d8e2') + '<line x1="14" y1="25" x2="12" y2="30" stroke="#6fb6ff" stroke-width="2.2" stroke-linecap="round"/><circle cx="21" cy="28" r="1.8" fill="#fff"/><line x1="28" y1="25" x2="26" y2="30" stroke="#6fb6ff" stroke-width="2.2" stroke-linecap="round"/>'
    : /lightning/.test(c) ? cl(4, 0, .95, '#8f99aa') + '<path d="M21 21l-5 7h4l-2 5 7-8h-4l2-4z" fill="#ffd23f"/>' : c === 'hail' ? cl(4, 0, .95, '#b4bcc8') + flakes : /windy/.test(c) ? '<path d="M4 12h22a4 4 0 1 0-4-4M4 19h28a4 4 0 1 1-4 4M8 26h12" fill="none" stroke="#dfe4ec" stroke-width="2.2" stroke-linecap="round"/>' : cl(8, 7, .95, '#dfe4ec');
  return `<svg class="wi" viewBox="0 0 40 32">${D}${body}</svg>`; };

const WC_IC = {
  pendant: `<svg viewBox="0 0 48 48"><path class="k" d="M24 2v12"/><path class="m" d="M8 26c0-7 7-12 16-12s16 5 16 12z"/><ellipse class="g" cx="24" cy="28" rx="13" ry="3.5"/><path class="r" d="M14 33l-3 6M24 34v7M34 33l3 6"/></svg>`,
  ceiling: `<svg viewBox="0 0 48 48"><path class="k" d="M24 2v8M12 10h24"/><path class="m" d="M9 22h30l-5-12H14z"/><ellipse class="g" cx="24" cy="24" rx="12" ry="3"/><path class="r" d="M12 30l-3 5M24 31v6M36 30l3 5"/></svg>`,
  lantern: `<svg viewBox="0 0 48 48"><path class="k" d="M24 2v5M18 7h12"/><path class="m" d="M16 13h16l-2-6H18zM15 40h18v4H15z"/><rect class="g" x="17" y="13" width="14" height="27" rx="2"/><path class="k" d="M17 13v27M31 13v27M24 13v27"/><circle class="f" cx="24" cy="28" r="4"/></svg>`,
  star: `<svg viewBox="0 0 48 48"><path class="k" d="M24 0v6"/><path class="g" d="M24 6l4.5 11.5L40 22l-11.5 4.5L24 38l-4.5-11.5L8 22l11.5-4.5z"/><path class="g s" d="M24 14l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>`,
  bulb: `<svg viewBox="0 0 48 48"><path class="g" d="M24 6a13 13 0 0 0-8 23c2 2 3 4 3 6h10c0-2 1-4 3-6a13 13 0 0 0-8-23z"/><path class="m" d="M19 38h10v3H19zM20 43h8v2h-8z"/></svg>`,
};

// Ansicht merken (pro Display, localStorage): nach Neuladen zurück auf die zuletzt offene Ansicht
const wcView = () => { try { const p = location.pathname; if (p === wcView.p) return; wcView.p = p; if (!/^\/dashboard-wand\/[^/]+$/.test(p)) return; const k = 'wand-view', sv = localStorage.getItem(k);
  if (!wcView.d) { wcView.d = 1; const n = performance.getEntriesByType && performance.getEntriesByType('navigation')[0], np = n && n.name ? new URL(n.name).pathname : ''; // nur wenn HA die Startansicht gewählt hat (Shelly lädt …:8123/)
    if (sv && sv !== p && !/^\/dashboard-wand\/[^/]+$/.test(np) && /^\/dashboard-wand\/[^/]+$/.test(sv)) { history.replaceState(history.state, '', sv); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: true } })); return; } }
  if (sv !== p) localStorage.setItem(k, p); } catch (e) {} };

// Natürlicher Himmel (v2.22): Farben nach Sonnenhöhe + Bewölkung, Wolken als weiche Rauschtextur
const wcMix = (a, b, f) => { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); f = Math.min(1, Math.max(0, f)); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * f).toString(16).padStart(2, '0')).join(''); };
const wcSm = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const wcSky = (el, cov, wet, snow) => { // [oben, mitte, unten]
  const M = (a, b, f) => a.map((c, i) => wcMix(c, b[i], f));
  const od = wet ? ['#4a525c', '#646c76', '#868d96'] : snow ? ['#7a838e', '#9aa2ab', '#c4c9cf'] : ['#6b737e', '#8b929b', '#b1b6bd'];
  const ot = wet ? ['#262c35', '#363d47', '#4b5059'] : ['#2e3540', '#434a55', '#5f6166'];
  const D = M(['#2c6bc2', '#5a96d8', '#a6cbeb'], od, cov), T = M(['#1c2e55', '#52668d', '#dba27a'], ot, cov), N = M(['#050a17', '#0a1426', '#152339'], ['#0b0e13', '#12161d', '#1c2129'], cov);
  const e = el == null ? 30 : el, d = wcSm(-8, 10, e), tw = Math.max(0, 1 - Math.abs(e - 1) / 9);
  return M(M(N, D, d), T, Math.min(1, tw * 1.25)); };
const wcCz = (id, lit, sh, cov, sd, fx, fy, op) => { // Wolkenschicht: Schatten unten, beleuchtete Oberseite leicht versetzt
  const f = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255).toFixed(3)), L = f(lit), S = f(sh), k = cov > .8 ? 3.2 : 4.6, o = cov > .8 ? -0.95 : -2.65;
  return `<svg class="cz" viewBox="0 0 560 459" preserveAspectRatio="none" style="opacity:${op}"><defs><filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${fx} ${fy}" numOctaves="5" seed="${sd}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 ${S[0]} 0 0 0 0 ${S[1]} 0 0 0 0 ${S[2]} ${k} 0 0 0 ${o.toFixed(2)}" result="s"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 ${L[0]} 0 0 0 0 ${L[1]} 0 0 0 0 ${L[2]} ${(k * 1.15).toFixed(2)} 0 0 0 ${(o - .28).toFixed(2)}" result="l0"/><feOffset in="l0" dx="-3" dy="-7" result="l"/><feGaussianBlur in="l" stdDeviation="1.2" result="lb"/><feMerge><feMergeNode in="s"/><feMergeNode in="lb"/></feMerge></filter></defs><rect width="560" height="459" filter="url(#${id})"/></svg>`; };


const wcWact = (a) => { a = a || {}; const now = Date.now(), D = (x) => new Date(String(x).replace(' ', 'T')), o = { warning_count: 0 }; for (let i = 1; i <= (+a.warning_count || 0); i++) { const s = a[`warning_${i}_start`], e = a[`warning_${i}_end`]; if ((s && D(s) > now) || (e && D(e) <= now)) continue; const j = ++o.warning_count; for (const k in a) { const m = k.match(/^warning_(\d+)_(.+)$/); if (m && +m[1] === i) o[`warning_${j}_${m[2]}`] = a[k]; } } return o; }; // DWD: nur Warnungen, die gerade gelten

class WandCard extends HTMLElement {
  setConfig(c) { if (!c) throw new Error('wand-card: Konfiguration fehlt'); this.c = c; this._sig = ''; }
  getCardSize() { return 6; }
  set hass(h) {
    wcView(); this._hass = h; const c = this.c, W = c.weather_sensors || {};
    const cm = c.camera && (c.camera.entity || c.camera), db = c.doorbell || {};
    const ids = [cm, c.climate, c.ss_climate, c.outdoor, c.weather, c.humidity, c.warning, c.moon || 'sensor.moon_phase', 'sun.sun', ...Object.values(W), ...(c.lights || []).flatMap(l => { const f = l.fixture || {}; return [l.entity, ...(l.bulbs || []), ...(f.bulbs || []), f.up, f.down, f.socket]; }), c.media && (c.media.entity || c.media), ...(c.covers || []).map(v => v.entity || v)].filter(Boolean);
    const sig = ids.map(e => { const s = h.states[e]; return s ? s.last_updated : '-'; }).join('|');
    if (!this.root) this.build();
    if (sig !== this._sig) { this._sig = sig; this.draw(); if (this._ssOn) this.ssDraw(); }
    if (db.sensor) { const b = h.states[db.sensor], v = b ? b.state : '-'; if (v === 'on' && this._bellSt && this._bellSt !== 'on') this.bellShow(true); else if (this._bellSt === undefined && (v === 'on' || v === 'off') && Date.now() - Date.parse(b.last_changed) < 60000 && !(h.states['sun.sun'] && Date.now() - Date.parse(h.states['sun.sun'].last_changed) < 180000)) this.bellShow(true); this._bellSt = v; } /* nach dem Laden: Klingeln der letzten 60 s nachholen (nicht direkt nach HA-Neustart) */ // Klingel: Live-Bild aufploppen
    if (this._dbEl) this._dbEl.hass = h;
  }
  s(e) { return e && this._hass ? this._hass.states[e] : undefined; }
  n(e) { const s = this.s(e), v = s ? parseFloat(s.state) : NaN; return isNaN(v) ? null : v; }
  call(d, sv, data) { this._hass.callService(d, sv, data); }
  more(e) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: e }, bubbles: true, composed: true })); }
  build() {
    this.root = this.attachShadow({ mode: 'open' });
    this.root.innerHTML = `<style>
:host{display:block;height:100%}
.w{box-sizing:border-box;min-height:100vh;height:100%;padding:14px 14px;background:radial-gradient(120% 80% at 15% 0%,#22252e 0%,#121318 55%,#08080a 100%);color:#f1efe9;font-family:Roboto,system-ui,sans-serif;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;display:flex;flex-direction:column;position:relative}
.top{display:flex;align-items:center;gap:14px}
.ring{position:relative;width:128px;height:128px;flex:none}.ring svg{position:absolute;inset:0;width:100%;height:100%}
.ring .v{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.top.ro .ring{width:112px;height:96px}
.ring .v b{font-size:34px;font-weight:300;letter-spacing:-.02em}.ring .v b small{font-size:16px}.ring .v span{font-size:13px;color:#ffae5c;font-weight:600;margin-top:2px}
.ttl{flex:1;min-width:0}.ttl h1{margin:0;font-size:24px;font-weight:600}.ttl .s{font-size:13px;color:#a7a39b;margin-top:2px}
.ctl{display:flex;gap:8px;margin-top:10px}.ctl div{width:52px;height:42px;border-radius:14px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:300;cursor:pointer}
.ctl div:active,.l:active{background:rgba(255,255,255,.16)}
.ctl .t{width:auto;padding:0 12px;font-size:14px;font-weight:600;color:#a7a39b;cursor:default;background:rgba(255,255,255,.05)}.ctl .t.h{color:#ffae5c;background:rgba(255,140,50,.16)}
.g{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:10px;margin-top:12px;max-height:300px}
.l{box-sizing:border-box;border-radius:22px;padding:12px 14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.07);cursor:pointer;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between}
.l.on{background:linear-gradient(140deg,rgba(255,170,70,.32),rgba(255,120,40,.08) 70%);border-color:rgba(255,180,90,.5)}
.l .n{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.l .st{font-size:13px;color:#a7a39b}.l.on .st{color:#ffd29a}
.l svg{width:44px;height:44px;display:block;overflow:visible}
.l.fx{padding:0 14px 10px;justify-content:flex-end}.l .fxs{flex:1;min-height:0;margin:0 -14px;pointer-events:none}.l .fxs svg{width:100%;height:100%;overflow:hidden}
.l svg .k{fill:none;stroke:#6d6a64;stroke-width:2;stroke-linecap:round}.l svg .m{fill:#55524c}.l svg .g{fill:#3b3a37}.l svg .r{fill:none;stroke:transparent;stroke-width:2;stroke-linecap:round}.l svg .f{fill:#4a4844}.l svg .s{fill:#2f2e2b}
.l.on svg .k{stroke:#b8a58a}.l.on svg .m{fill:#c9b08a}.l.on svg .g{fill:#ffc061;filter:drop-shadow(0 0 7px rgba(255,170,60,.9))}.l.on svg .r{stroke:rgba(255,190,100,.7)}.l.on svg .f{fill:#fff3c4;filter:drop-shadow(0 0 6px #ffb347)}.l.on svg .s{fill:#fff1c9}
.l.mu{cursor:default;padding:10px;gap:8px;justify-content:flex-start}.l.mu.on{background:linear-gradient(160deg,rgba(255,170,70,.22),rgba(255,120,40,.04) 70%);border-color:rgba(255,180,90,.4)}.mu .cv{flex:1;min-height:0;border-radius:15px;background:#262522 center/cover no-repeat;display:flex;align-items:center;justify-content:center}.mu .cv svg{width:64px;height:64px;fill:#55524c}.l.mu.on .cv svg{fill:#c9a36a}.mu .mc{display:flex;flex-direction:column;gap:8px;min-width:0}.g.st{grid-template-columns:1fr}.g.st .l.mu{flex-direction:row;gap:12px}.g.st .mu .cv{flex:0 0 42%;align-self:stretch}.g.st .mu .mc{flex:1;justify-content:center}.g.st .mu .tx .n{font-size:18px}.mu .tx{padding:0 4px}.mu .tx .n,.mu .tx .st{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mu .bt,.mu .vo{display:flex;gap:6px;align-items:center}.mu .bt div,.mu .vo div{flex:1;height:50px;border-radius:14px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;cursor:pointer}.mu .bt div:active,.mu .vo div:active{background:rgba(255,255,255,.18)}.mu .bt svg{width:28px;height:28px;fill:#ece8e0}.mu .bt .pp{background:rgba(255,170,70,.25)}.mu .vo div{flex:0 0 50px;height:42px;font-size:24px;font-weight:300}.mu .vo i{flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.12);position:relative;overflow:hidden}.mu .vo i b{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:#ffb35c}.g.cvp{grid-template-columns:1fr}.g.cvp .l{grid-column:auto!important}.l.rl{cursor:default;flex-direction:row;gap:12px;padding:10px;justify-content:flex-start}.rl .rw{flex:0 0 38%;align-self:stretch;display:flex;align-items:center;justify-content:center;min-height:0}.rl .rw svg{width:100%;height:100%;display:block}.rl .mc{flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px;min-width:0}.rl .tx .n{font-size:18px}.rl .bt,.rl .qk{display:flex;gap:6px}.rl .bt div,.rl .qk div{flex:1;height:48px;border-radius:14px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:14px;font-weight:600}.rl .qk div{height:36px;color:#cfcac0}.rl .bt div:active,.rl .qk div:active{background:rgba(255,255,255,.18)}.rl .bt svg{width:28px;height:28px;fill:#ece8e0}.rl.mv .bt .sp2{background:rgba(255,170,70,.25)}.pd{position:absolute;left:0;right:0;bottom:3px;display:flex;justify-content:center;gap:7px;pointer-events:none}.pd i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.25)}.pd i.on{background:rgba(255,255,255,.8)}.w.sw{touch-action:none}.g.sl{animation:wcSl .22s ease-out}.g.sr{animation:wcSr .22s ease-out}@keyframes wcSl{from{transform:translateX(70px);opacity:.3}to{transform:none;opacity:1}}@keyframes wcSr{from{transform:translateX(-70px);opacity:.3}to{transform:none;opacity:1}}.dots{display:flex;gap:7px;height:44px;align-items:center}.dot{width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#5a5853,#2c2b28)}
/* ---------- Bildschirmschoner ---------- */
.ss{position:fixed;inset:0;z-index:99;display:none;overflow:hidden;color:#fff;font-family:Roboto,system-ui,sans-serif}
.ss.on{display:block}.ss .bg{position:absolute;inset:0}.ss .fx{position:absolute;inset:0;pointer-events:none}.ss .cz{position:absolute;left:-48px;top:0;width:560px;height:459px;will-change:transform;animation:wcDrift 140s ease-in-out infinite alternate}.ss .cz+.cz{animation-duration:200s;animation-direction:alternate-reverse}.ss .sg{position:absolute;border-radius:50%;pointer-events:none}.ss .wrap{position:absolute;inset:0;text-shadow:0 1px 4px rgba(0,0,0,.35)}.ss .pz{position:absolute;inset:0}.ss .pz.in{animation:wcPg .9s ease both}@keyframes wcPg{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}.ss .pdots{position:absolute;right:24px;top:30px;display:flex;gap:5px;z-index:2}.ss .pdots i{width:6px;height:6px;border-radius:3px;background:rgba(255,255,255,.4)}.ss .pdots i.on{width:18px;background:#fff}.ss .nw{position:absolute;left:18px;right:18px;top:150px;bottom:18px;padding:16px 18px;border-radius:22px;background:linear-gradient(180deg,rgba(10,16,30,.55),rgba(10,16,30,.72));border:1px solid rgba(255,255,255,.14);display:flex;flex-direction:column;gap:10px;overflow:hidden}.ss .nw .src{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;letter-spacing:.06em}.ss .nw .src i{font-style:normal;padding:3px 9px;border-radius:6px;color:#fff;text-shadow:none}.ss .nw .src span{opacity:.75;font-weight:600;letter-spacing:0}.ss .nw h2{margin:0;font-size:25px;line-height:1.2;font-weight:700;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}.ss .nw.nx{justify-content:center}.ss .nw.nx .src{position:absolute;top:16px;left:18px}.ss .nw.nx h2{font-size:32px;line-height:1.25;-webkit-line-clamp:5}.ss .nw.qt{justify-content:center;background:linear-gradient(180deg,rgba(40,28,8,.5),rgba(30,20,6,.7))}.ss .nw.qt .src{position:absolute;top:16px;left:18px}.ss .nw.qt h2{font-size:31px;line-height:1.28;font-weight:600;text-align:center;-webkit-line-clamp:6;padding:0 6px}.ss .nw p{margin:0;font-size:17px;line-height:1.42;font-weight:400;opacity:.92;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:6;overflow:hidden}.ss:not(.nt) .wrap{position:absolute;inset:0;z-index:1;text-shadow:0 1px 2px rgba(0,0,0,.55),0 2px 10px rgba(0,0,0,.35)}.ss:not(.nt) .wrap::before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(12,20,36,.46) 0%,rgba(12,20,36,.22) 34%,rgba(12,20,36,.16) 52%,rgba(12,20,36,.5) 100%)}.ss:not(.nt) .tm{font-weight:400}.ss:not(.nt) .now b{font-weight:300;color:#e3f1ff}.ss:not(.nt) .ia>div>b{font-weight:300}.ss:not(.nt) .ia>div:first-child>b{color:#ffdcb8}.ss:not(.nt) .ia .r b,.ss:not(.nt) .ia .r small{color:#b5eeff}.ss:not(.nt) .ia small,.ss:not(.nt) .now em,.ss:not(.nt) .dt{opacity:1}.ss .hz{position:absolute;left:0;right:0;bottom:0;height:260px;pointer-events:none}.ss .dr2{position:absolute;top:-30px;width:1px;border-radius:1px;animation:wcRain .7s linear infinite}.ss .rw{position:absolute;left:-60px;right:-60px;top:-40px;bottom:0;transform:rotate(9deg)}
.ss .tm{position:absolute;left:22px;top:16px;font-size:88px;font-weight:300;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums;text-shadow:0 2px 12px rgba(0,0,0,.35)}
.ss .dt{position:absolute;left:26px;top:112px;font-size:20px;font-weight:500;opacity:.95}
.ss .now{position:absolute;left:24px;top:170px}
.ss .now b{display:block;font-size:84px;font-weight:200;line-height:1;letter-spacing:-.04em;text-shadow:0 2px 14px rgba(0,0,0,.35)}.ss .now b small{font-size:40px;vertical-align:top;margin-left:2px}
.ss .now span{display:block;font-size:20px;font-weight:500;margin-top:4px}.ss .now em{display:block;font-style:normal;font-size:14px;opacity:.8;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:416px}
.ss .wn{position:absolute;left:24px;right:24px;top:304px;display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;font-size:13px;font-weight:600;color:#111;width:max-content;max-width:calc(100% - 72px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ss .wn ha-icon{--mdc-icon-size:16px}
.ss .fc{position:absolute;left:12px;right:12px;bottom:12px;display:flex;gap:6px}.ia{position:absolute;left:24px;right:24px;bottom:8px;display:flex;align-items:flex-end;justify-content:space-between;padding-top:14px;border-top:1px solid rgba(255,255,255,.28);text-shadow:0 2px 12px rgba(0,0,0,.35)}.ia small{display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;opacity:.85}.ia ha-icon{--mdc-icon-size:18px}.ia>div>b{display:block;font-size:64px;font-weight:200;line-height:1;letter-spacing:-.04em;margin-top:4px}.ia>div>b small{display:inline;font-size:30px;vertical-align:top;opacity:1}.ia.up{bottom:128px;padding-top:0;border:0}.ia.up small b{font-weight:600;font-size:17px}.ia .r{text-align:right}.ia .r b{font-size:40px;margin-bottom:4px}.ia .r b small{font-size:20px;vertical-align:baseline}.ia .r small{justify-content:flex-end}.ia{border-top:0}.ia:before{content:"";position:absolute;left:0;right:0;top:0;height:2px;border-radius:1px;background:linear-gradient(90deg,#7cc4ff,#ffd59a 55%,#ff9a5a)}.ia>div:first-child>b{color:#ffd2a6}.ia>div:first-child small{color:#ffc58f}.ia .r b{color:#9fe8ff}.ia .r small{color:#9fe8ff}.ss .now b{color:#cfe6ff}.ss .wrap:has(>.ia:not(.up)):not(:has(>.wn)) .now{top:auto;bottom:137px}.ss .wrap:has(>.ia:not(.up)):not(:has(>.wn)) .ro{top:184px}.ss .wrap:has(>.ia:not(.up)):not(:has(>.wn)) .rl{top:284px}.ss .wrap:has(>.ia:not(.up)):not(:has(>.wn)) .hn:not(.up){top:auto;bottom:112px}
.ss .fc>div{flex:1;min-width:0;text-align:center;padding:7px 2px 6px;border-radius:16px;background:linear-gradient(180deg,rgba(12,18,32,.30),rgba(12,18,32,.45));border:1px solid rgba(255,255,255,.14)}
.ss .fc b{display:block;font-size:13px;font-weight:600;letter-spacing:.02em}.ss .fc svg.wi{display:block;width:40px;height:32px;margin:3px auto 2px;overflow:visible}.ss .fc span{display:block;font-size:14px;font-weight:600}.ss .fc span i{font-style:normal;font-weight:400;opacity:.6;margin-left:4px}
.ss .fc .tb{position:relative;height:4px;margin:5px 8px 0;border-radius:2px;background:rgba(255,255,255,.12)}.ss .fc .tb i{position:absolute;top:0;bottom:0;border-radius:2px;background:linear-gradient(90deg,#7cc4ff,#ffd27a,#ff9a5a)}
.ss .fc em{display:block;font-style:normal;font-size:11px;margin-top:4px;color:#a9d4ff;font-weight:600;height:13px}
.ss.dim .wrap{filter:brightness(.55)}
.ss .sun{position:absolute;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#fffbe2 0%,#ffef9a 30%,#ffdc55 58%,#ffc93c 70%,rgba(255,201,60,0) 72%);box-shadow:0 0 34px 12px rgba(255,236,150,.6),0 0 90px 40px rgba(255,226,140,.28)}
.ss .ray{position:absolute;border-radius:50%;pointer-events:none;background:repeating-conic-gradient(rgba(255,244,200,.22) 0 5deg,transparent 5deg 20deg);-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%);animation:wcSpin 150s linear infinite}
.ss .sun.lo{background:radial-gradient(circle,#fff3dc 0%,#ffc98a 40%,#ff9a52 64%,#f57a3c 70%,rgba(245,122,60,0) 72%);box-shadow:0 0 34px 12px rgba(255,160,90,.55),0 0 90px 40px rgba(255,130,70,.25)}.ss .ray.lo{background:repeating-conic-gradient(rgba(255,170,110,.2) 0 8deg,transparent 8deg 22deg)}
.ss .moon{position:absolute;right:46px;top:44px;width:72px;height:72px;border-radius:50%}.ss .moon svg{width:100%;height:100%;display:block;overflow:visible}
.ss .st{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff}
.ss .st.tw{animation:wcTw 3s ease-in-out infinite}
.ss .st.x{width:9px;height:9px;background:none}.ss .st.x::before,.ss .st.x::after{content:'';position:absolute;left:4px;top:0;width:1px;height:9px;background:#e8f4ff}.ss .st.x::after{transform:rotate(90deg)}
.ss .cl{position:absolute;width:200px;height:60px;border-radius:60px;background:rgba(255,255,255,.85)}.ss .cl::before,.ss .cl::after{content:'';position:absolute;border-radius:50%;background:inherit}.ss .cl::before{width:90px;height:90px;left:30px;top:-45px}.ss .cl::after{width:70px;height:70px;left:100px;top:-30px}
.ss .cl.d{background:rgba(120,128,142,.9)}.ss .cl.g{background:rgba(196,200,206,.5)}.ss .cl.n{background:rgba(38,41,50,.9)}
.ss .cl.mv{animation:wcDrift 90s linear infinite}.ss .ck{position:absolute;pointer-events:none}.ss .rn{position:absolute;inset:0;-webkit-mask-image:linear-gradient(180deg,#000 0,#000 270px,transparent 335px);mask-image:linear-gradient(180deg,#000 0,#000 270px,transparent 335px)}.ss .ck.mv{animation:wcDrift 90s linear infinite}
.ss .dr{position:absolute;top:-20px;width:2px;height:18px;border-radius:2px;background:rgba(214,216,220,.5);animation:wcRain 1.1s linear infinite}
.ss .fl{position:absolute;top:-10px;width:6px;height:6px;border-radius:50%;background:#fff;opacity:.9;animation:wcSnow 9s linear infinite}
.ss.nt .fog{background:linear-gradient(180deg,rgba(150,155,165,0),rgba(150,155,165,.09) 50%,rgba(150,155,165,0))}
.ss .fog{position:absolute;left:-20%;width:140%;height:90px;background:linear-gradient(180deg,rgba(210,215,225,0),rgba(210,215,225,.13) 50%,rgba(210,215,225,0));animation:wcDrift 60s ease-in-out infinite alternate}
@keyframes wcTw{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.25)}}
@keyframes wcSpin{to{transform:rotate(360deg)}}
@keyframes wcDrift{from{transform:translateX(-30px)}to{transform:translateX(30px)}}
@keyframes wcRain{to{transform:translateY(500px)}}
@keyframes wcSnow{to{transform:translate(30px,490px)}}
.ss .ro{position:absolute;left:322px;top:148px;width:94px;height:94px}.ss .ro svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ss .ro .nd{position:absolute;inset:0}.ss .ro .nd>div{position:absolute;inset:0;animation:wcWob 3.2s ease-in-out infinite}
.ss .rl{position:absolute;left:278px;width:180px;top:248px;text-align:center;font-size:13px;line-height:1.35}.ss .rl b{display:block;font-size:15px;font-weight:600}.ss .rl span{opacity:.7}
.ss .hn{position:absolute;left:22px;right:22px;top:314px;display:flex;align-items:center;gap:16px;font-size:14px;font-weight:600;opacity:.95}.ss .hn p{margin:0;display:flex;align-items:center;gap:3px;white-space:nowrap}.ss .hn svg.wi{width:21px;height:17px;flex:none;overflow:visible}
.ss::after{content:'';position:absolute;inset:0;pointer-events:none;background:rgba(36,16,0,0)}.ss.ev::after{background:rgba(36,16,0,.3)}.ss.dim::after{background:rgba(30,12,0,.42)}
.ss .fc .tr{display:flex;align-items:center;gap:3px;margin:3px 4px 0;font-size:13px;font-weight:600}.ss .fc .tr i{font-style:normal;font-weight:400;opacity:.65;min-width:18px;text-align:right}.ss .fc .tr span{font-size:14px;min-width:18px;text-align:left}.ss .fc .tr .tb{flex:1;margin:0}
@keyframes wcWob{0%,100%{transform:rotate(calc(var(--wa) * -1))}50%{transform:rotate(var(--wa))}}
/* ---------- Kamera + Klingel ---------- */
.g.full{max-height:none;margin-top:0}.g.full.nh{min-height:0;grid-auto-rows:minmax(0,1fr);gap:12px}.g.nh .l{min-height:0}.g.nh .l.sp{grid-column:span 2}.g.nh .l .st{font-size:14px;margin-top:1px}.g.nh .l.fx{padding-bottom:12px}.w.edge{padding:0}.w.edge .g{gap:0}.w.edge .l.cam{border-radius:0;border:0}.l.cam{grid-column:1/-1;padding:0;position:relative;background:#000}.l.cam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.l.cam .cn{position:absolute;left:14px;bottom:11px;font-size:16px;font-weight:600;text-shadow:0 1px 6px rgba(0,0,0,.8)}.l.cam .pl{position:absolute;right:12px;bottom:10px;font-size:13px;font-weight:600;padding:6px 12px;border-radius:999px;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.25)}
.db{position:fixed;inset:0;z-index:120;display:none;background:#000;color:#fff;font-family:Roboto,system-ui,sans-serif;overflow:hidden}.db.on{display:block}.db.fill .vb .sn{object-fit:cover;object-position:left top}.db.fill .hd{top:auto;bottom:0;padding:26px 16px 22px;background:linear-gradient(0deg,rgba(0,0,0,.75),rgba(0,0,0,0))}
.db .vb{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}.db .vb .sn{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.db .vb webrtc-camera{position:relative;display:block;width:100%}
.db .hd{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:10px;padding:14px 16px 26px;background:linear-gradient(180deg,rgba(0,0,0,.7),rgba(0,0,0,0))}.db .hd b{font-size:21px;font-weight:600}
.db .bl{font-size:24px;display:none;animation:wcRing 1s ease-in-out infinite}.db.rg .bl{display:block}.db.rg::after{content:'';position:absolute;inset:0;border:4px solid #ffb347;border-radius:4px;pointer-events:none;animation:wcPulse 1.4s ease-in-out infinite}
.db .x{position:absolute;right:14px;bottom:14px;padding:12px 24px;border-radius:999px;background:rgba(30,30,34,.75);border:1px solid rgba(255,255,255,.3);font-size:16px;font-weight:600;cursor:pointer}
@keyframes wcRing{0%,100%{transform:rotate(0)}25%{transform:rotate(-16deg)}75%{transform:rotate(16deg)}}@keyframes wcPulse{0%,100%{opacity:1}50%{opacity:.35}}
</style><div class="w"></div><div class="ss"></div><div class="db"></div>`;
    this._w = this.root.querySelector('.w'); this._ss = this.root.querySelector('.ss'); this._db = this.root.querySelector('.db');
    this._db.addEventListener('click', (e) => { if (e.target.closest('[data-x]')) this.bellHide(); });
    this._camI = setInterval(() => { if (this._ssOn || this._dbOn || (this.c.camera && this.c.camera.live)) return; const i = this._w.querySelector('img.cs'); if (i) i.src = this.camSrc(); }, 10000); // Standbild alle 10 s
    this._w.addEventListener('click', (e) => this.onTap(e));
    // Wischen: Seite 1 Licht ⇄ Seite 2 Rollläden; Inhalt folgt dem Finger, kurzer Wisch federt zurück
    const sw0 = (x, y) => { if (!(this.c.covers || []).length) return; this._sx = x; this._sy = y; this._sdx = this._sdy = 0; this._drg = false; };
    const swm = (x, y) => { if (this._sx == null) return; const dx = x - this._sx, dy = y - this._sy; this._sdx = dx; this._sdy = dy;
      if (Math.abs(dx) > 10 || Math.abs(dy) > 10) clearTimeout(this._ht); if (!this._drg && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) this._drg = true;
      if (this._drg) { const g = this._w.querySelector('.g'); if (g) { g.style.transition = 'none'; g.style.transform = `translateX(${Math.round(dx * .6)}px)`; g.style.opacity = String(Math.max(.4, 1 - Math.abs(dx) / 450)); } } };
    const sw1 = () => { if (this._sx == null) return; const dx = this._sdx, dy = this._sdy, drg = this._drg; this._sx = null; this._drg = false; if (Math.abs(dx) > 10 || Math.abs(dy) > 10) this._swp = Date.now();
      if (drg && Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy) * 1.2) { this._sd = dx < 0 ? 'sl' : 'sr'; this._pg = this._pg ? 0 : 1; this.draw(); }
      else { const g = this._w.querySelector('.g'); if (g && drg) { g.style.transition = 'transform .18s ease-out,opacity .18s'; g.style.transform = ''; g.style.opacity = ''; } } };
    this._w.addEventListener('touchstart', (e) => { const t = e.touches[0]; sw0(t.clientX, t.clientY); }, { passive: true });
    this._w.addEventListener('touchmove', (e) => { const t = e.touches[0]; swm(t.clientX, t.clientY); }, { passive: true });
    this._w.addEventListener('touchend', sw1, { passive: true }); this._w.addEventListener('touchcancel', sw1, { passive: true });
    this._w.addEventListener('mousedown', (e) => sw0(e.clientX, e.clientY)); this._w.addEventListener('mousemove', (e) => { if (e.buttons) swm(e.clientX, e.clientY); }); this._w.addEventListener('mouseup', sw1);
    this._w.addEventListener('pointerdown', (e) => { const t = e.target.closest('[data-more]'); clearTimeout(this._ht); this._held = false; if (t) this._ht = setTimeout(() => { this._held = true; this.more(t.dataset.more); }, 550); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => this._w.addEventListener(ev, () => clearTimeout(this._ht)));
    this._ss.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this._wake = Date.now(); if (this.c.ss_tap === 'next' && this.ssNews().length) { const d = Date.now() - (this._tap1 || 0) < 450; this._tap1 = d ? 0 : Date.now(); return this.ssNext(d); } this.ssHide(); }); // Tipp weckt nur auf, schaltet nichts (ss_tap: next blättert weiter, Doppeltipp zurück zum Wetter)
    const reset = () => { try { localStorage.setItem('wand-touch', String(Date.now())); } catch (e) {} if (!this._ssOn) this.ssArm(); }; /* letzte Berührung merken (überlebt das Neuladen der Seite) */['pointerdown', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, reset, { passive: true, capture: true }));
    this.ssArm(true);
  }
  onTap(e) {
    if (this._held) { this._held = false; return; }
    if (this._swp && Date.now() - this._swp < 500) return; // Wischen ist kein Tipp
    if (this._wake && Date.now() - this._wake < 800) return; // derselbe Tipp, der den Schoner beendet hat
    const t = e.target.closest('[data-act]'); if (!t) return; const a = t.dataset.act, id = t.dataset.id;
    if (a === 'live') this.bellShow(false);
    else if (a === 'tog') this.call('homeassistant', 'toggle', { entity_id: id });
    else if (a === 'cv') { const op = t.dataset.op; if (op === 'open' || op === 'close' || op === 'stop') this.call('cover', op + '_cover', { entity_id: id }); else this.call('cover', 'set_cover_position', { entity_id: id, position: +op }); }
    else if (a === 'mp') { const m = this.c.media, me = m.entity || m, op = t.dataset.op, s = this.s(me), st = m.step || 0.05;
      if (op === 'pp') this.call('media_player', 'media_play_pause', { entity_id: me });
      else if (op === 'prev' || op === 'next') this.call('media_player', op === 'next' ? 'media_next_track' : 'media_previous_track', { entity_id: me });
      else { const v0 = this._vol != null ? this._vol : ((s && s.attributes.volume_level) || 0); this._vol = Math.round(Math.min(1, Math.max(0, v0 + (op === 'vu' ? st : -st))) * 100) / 100; this.draw();
        clearTimeout(this._vt); this._vt = setTimeout(() => { this.call('media_player', 'volume_set', { entity_id: me, volume_level: this._vol }); setTimeout(() => { this._vol = null; }, 3000); }, 500); } }
    else if (a === 'tp' || a === 'tm') { const cl = this.s(this.c.climate); if (!cl) return; const A = cl.attributes, st = A.target_temp_step || 0.5;
      this._tgt = Math.min(A.max_temp || 30, Math.max(A.min_temp || 5, (this._tgt != null ? this._tgt : A.temperature) + (a === 'tp' ? st : -st)));
      this.draw(); clearTimeout(this._tt); this._tt = setTimeout(() => { this.call('climate', 'set_temperature', { entity_id: this.c.climate, temperature: this._tgt }); setTimeout(() => { this._tgt = null; }, 3000); }, 900); }
  }
  arc(R, cur, tgt, w, mw) { // 270°-Bogen, 15–28 °C
    const U = 2 * Math.PI * R, L = U * .75, p = (x) => Math.max(0, Math.min(1, ((x == null ? 15 : x) - 15) / 13)), cx = R + w;
    return `<defs><linearGradient id="wg"><stop offset="0" stop-color="#ff8a2a"/><stop offset="1" stop-color="#6fb2ff"/></linearGradient></defs>
      <circle cx="${cx}" cy="${cx}" r="${R}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${w}" stroke-dasharray="${L.toFixed(1)} ${U.toFixed(1)}" transform="rotate(135 ${cx} ${cx})" stroke-linecap="round"/>
      ${cur != null ? `<circle cx="${cx}" cy="${cx}" r="${R}" fill="none" stroke="url(#wg)" stroke-width="${w}" stroke-dasharray="${(L * p(cur)).toFixed(1)} ${U.toFixed(1)}" transform="rotate(135 ${cx} ${cx})" stroke-linecap="round"/>` : ''}
      ${tgt != null ? `<circle cx="${cx}" cy="${cx}" r="${R}" fill="none" stroke="#fff" stroke-width="${mw}" stroke-dasharray="2 ${(U - 2).toFixed(1)}" stroke-dashoffset="${(-(L * p(tgt)) + 1).toFixed(1)}" transform="rotate(135 ${cx} ${cx})"/>` : ''}`;
  }
  draw() {
    const c = this.c, cl = this.s(c.climate), A = cl ? cl.attributes : {}, cur = A.current_temperature, tgt = this._tgt != null ? this._tgt : A.temperature, heat = A.hvac_action === 'heating', off = cl && cl.state === 'off', ro = c.thermostat === false; // thermostat:false → nur Raumtemperatur anzeigen, keine Regler
    const out = this.n(c.outdoor), hum = this.n(c.humidity) != null ? this.n(c.humidity) : A.current_humidity;
    const RL = window.RaumLeuchten;
    if (!RL && (c.lights || []).some(l => l.fixture) && !this._rlw) { this._rlw = 1; window.addEventListener('raum-leuchten', () => this.draw(), { once: true }); }
    const L = (c.lights || []).map(l => { let s = this.s(l.entity), on = s && s.state === 'on', br = s && s.attributes.brightness, nm = l.name || (s && s.attributes.friendly_name) || l.entity, tg = l.entity, sOff = false;
      if (l.fixture && RL) { // Zeichnung wie auf dem Handy (raum-leuchten.js)
        const f = { name: nm, entity: l.entity, ...l.fixture }, d = RL.draw(f, (e) => this.s(e), (e) => (this.s(e) || {}).state === 'on', (e) => this.lcol(this.s(e)), (e) => { const x = this.s(e); return x && x.state === 'on' ? 0.35 + 0.65 * ((x.attributes.brightness || 255) / 255) : 0; }, (cc, a) => `rgba(${cc.join(',')},${a.toFixed(2)})`, 'w' + (l.entity || '').replace(/\W/g, ''));
        if (d) { sOff = !!d.f._sOff; if (sOff) { tg = f.socket; on = false; }
          const stx = sOff ? 'Steckdose aus' : !s || s.state === 'unavailable' ? 'nicht erreichbar' : on ? 'an' + (br ? ' · ' + Math.round(br / 2.55) + ' %' : '') : 'aus';
          return `<div class="l fx ${on ? 'on' : ''}" data-act="tog" data-id="${wcE(tg)}" data-more="${wcE(l.entity)}"><div class="fxs">${d.svg}</div><div><div class="n">${wcE(nm)}</div><div class="st">${stx}</div></div></div>`; } }
      const top = l.bulbs ? `<div class="dots">${l.bulbs.map(b => { const bs = this.s(b), rgb = bs && bs.state === 'on' && bs.attributes.rgb_color; return `<i class="dot" style="${rgb ? `background:radial-gradient(circle at 35% 30%,#fff,rgb(${rgb}) 55%);box-shadow:0 0 16px 3px rgba(${rgb},.8)` : ''}"></i>`; }).join('')}</div>` : (WC_IC[l.symbol] || WC_IC.bulb);
      return `<div class="l ${on ? 'on' : ''}" data-act="tog" data-id="${wcE(l.entity)}" data-more="${wcE(l.entity)}">${top}<div><div class="n">${wcE(nm)}</div><div class="st">${!s || s.state === 'unavailable' ? 'nicht erreichbar' : on ? 'an' + (br ? ' · ' + Math.round(br / 2.55) + ' %' : '') : 'aus'}</div></div></div>`; }).join('');
    const M = c.media ? this.mu() : '', P2 = (c.covers || []).length > 0, pg = P2 ? (this._pg || 0) : 0;
    this._w.className = 'w' + (c.camera && c.camera.edge && !cl ? ' edge' : '') + (P2 ? ' sw' : '');
    const hd = cl && c.header !== false; // header:false → kein Kopf (Temperatur/Name), Leuchten über den ganzen Bildschirm
    this._w.innerHTML = `${hd ? `<div class="top${ro ? ' ro' : ''}"><div class="ring"${ro ? '' : ` data-more="${wcE(c.climate)}"`}>${ro ? '' : `<svg viewBox="0 0 128 128">${this.arc(55, cur, tgt, 9, 4)}</svg>`}<div class="v"><b>${wcF(cur)}<small>°</small></b>${ro ? '' : `<span>${off ? 'Heizung aus' : 'Soll ' + wcF(tgt, tgt % 1 ? 1 : 0) + '°'}</span>`}</div></div>
      <div class="ttl"><h1>${wcE(c.name || 'Raum')}</h1><div class="s">Außen ${wcF(out)} °C${hum != null ? ` · ${wcF(hum, 0)} % Luftfeuchte` : ''}</div>
      ${ro ? '' : `<div class="ctl"><div data-act="tm">−</div><div data-act="tp">+</div><div class="t ${heat ? 'h' : ''}">${off ? 'aus' : heat ? 'heizt' : 'Heizung ruht'}</div></div>`}</div></div>` : ''}
      <div class="g${hd ? '' : ' full'}${cl && !hd ? ' nh' : ''}${c.stack ? ' st' : ''}${pg ? ' cvp' : ''}${this._sd ? ' ' + this._sd : ''}">${pg ? c.covers.map(v => this.rl(v)).join('') : `${c.camera ? `<div class="l cam"${c.camera.live ? '' : ' data-act="live"'}><img class="cs"${c.camera.fit || c.camera.position ? ` style="object-fit:${wcE(c.camera.fit || 'cover')};object-position:${wcE(c.camera.position || 'center')}"` : ''} src="${wcE((c.camera.live && this._camLast) || this.camSrc())}">${c.camera.name === false ? '' : `<div class="cn">${wcE(c.camera.name || 'Kamera')}</div>`}${c.camera.live ? '' : '<div class="pl">▶ Live</div>'}</div>` : ''}${L}${M}`}</div>${P2 ? `<div class="pd"><i class="${pg ? '' : 'on'}"></i><i class="${pg ? 'on' : ''}"></i></div>` : ''}`;
    this._sd = '';
    if (!c.stack && !pg) { const t = [...this._w.querySelectorAll('.g>.l:not(.cam)')]; if (t.length % 2) t[t.length - 1].classList.add('sp'); } // ungerade Zahl Kacheln: letzte über volle Breite (Kamera zählt nicht mit)
    this.fitH(cl && c.header === false);
    this.camRun();
  }
  rl(v) { // Rollladen-Kachel (covers: [{entity, name, kind: double|door|window|small}]) für Seite 2: Fensterbild mit Behang, Auf/Stopp/Zu, Halb/Schlitze
    const e = v.entity || v, s = this.s(e), A = s ? s.attributes : {}, st = s ? s.state : 'unavailable', na = st === 'unavailable' || st === 'unknown', mv = st === 'opening' || st === 'closing';
    const pos = A.current_position != null ? A.current_position : st === 'closed' ? 0 : 100, nm = v.name || A.friendly_name || e, kd = v.kind || (/tür/i.test(nm) ? 'door' : 'window'), dr = kd === 'door' || kd === 'double';
    const day = (this.s('sun.sun') || {}).state === 'above_horizon', [W, H] = { double: [96, 120], door: [60, 120], window: [92, 84], small: [62, 62] }[kd] || [92, 84], x = (100 - W) / 2, y = (130 - H) / 2, sh = Math.round(H * (100 - pos) / 100);
    let sl = ''; for (let k = y + 4; k < y + sh - 1; k += 5) sl += `<line x1="${x}" y1="${k}" x2="${x + W}" y2="${k}" stroke="#2b2a27" stroke-width="1"/>`;
    const svg = `<svg viewBox="0 0 100 130" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="rg${e.replace(/\W/g, '')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${day ? '#7fb2e0' : '#1c2740'}"/><stop offset="1" stop-color="${day ? '#cfe3f2' : '#2e3a55'}"/></linearGradient></defs>
      <rect x="${x - 4}" y="${y - 4}" width="${W + 8}" height="${H + 8}" rx="3" fill="#3a3936"/><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="url(#rg${e.replace(/\W/g, '')})"/>${kd === 'double' || kd === 'window' ? `<line x1="50" y1="${y}" x2="50" y2="${y + H}" stroke="#3a3936" stroke-width="${dr ? 3 : 2}"/>` : ''}${kd === 'double' ? `<rect x="45" y="${y + H * .52}" width="2" height="9" rx="1" fill="#9a958c"/><rect x="53" y="${y + H * .52}" width="2" height="9" rx="1" fill="#9a958c"/>` : kd === 'door' ? `<rect x="${x + W - 7}" y="${y + H * .52}" width="2" height="9" rx="1" fill="#9a958c"/>` : ''}
      ${sh > 0 ? `<rect x="${x}" y="${y}" width="${W}" height="${sh}" fill="#8d877c"/>${sl}<rect x="${x}" y="${y + sh - 3}" width="${W}" height="3" fill="#5c5852"/>` : ''}<rect x="${x - 6}" y="${y - 9}" width="${W + 12}" height="7" rx="2" fill="#4a4844"/></svg>`;
    const ic = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
    const txt = na ? 'nicht erreichbar' : st === 'opening' ? 'fährt hoch …' : st === 'closing' ? 'fährt runter …' : pos >= 100 ? 'offen' : pos <= 0 ? 'zu' : pos + ' % offen';
    return `<div class="l rl${mv ? ' mv' : ''}" data-more="${wcE(e)}"><div class="rw">${svg}</div><div class="mc"><div class="tx"><div class="n">${wcE(nm)}</div><div class="st">${txt}</div></div>
      <div class="bt"><div data-act="cv" data-id="${wcE(e)}" data-op="open">${ic('M12 6l7 9H5z')}</div><div class="sp2" data-act="cv" data-id="${wcE(e)}" data-op="stop">${ic('M7 7h10v10H7z')}</div><div data-act="cv" data-id="${wcE(e)}" data-op="close">${ic('M12 18l-7-9h14z')}</div></div>
      <div class="qk"><div data-act="cv" data-id="${wcE(e)}" data-op="50">Halb</div><div data-act="cv" data-id="${wcE(e)}" data-op="20">Schlitze</div></div></div></div>`;
  }
  mu() { // Musik-Kachel (media: {entity, name, step}): Cover, Titel, Zurück/Play/Weiter, Lautstärke
    const m = this.c.media, e = m.entity || m, s = this.s(e), A = s ? s.attributes : {}, st = s ? s.state : 'unavailable', pl = st === 'playing', na = st === 'unavailable' || st === 'unknown';
    const v = this._vol != null ? this._vol : A.volume_level, ti = A.media_title, ar = A.media_artist || A.media_album_name || A.app_name, pic = A.entity_picture;
    const sv = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
    const txt = na ? 'nicht erreichbar' : ti ? (ar ? ar + ' · ' : '') + (pl ? 'läuft' : 'Pause') : st === 'off' ? 'aus' : pl ? 'läuft' : st === 'paused' ? 'Pause' : 'bereit';
    return `<div class="l mu${pl ? ' on' : ''}" data-more="${wcE(e)}"><div class="cv"${pic ? ` style="background-image:url('${wcE(pic)}')"` : ''}>${pic ? '' : sv('M12 3v10.6A4 4 0 1 0 14 17V7h4V3h-6z')}</div><div class="mc">
      <div class="tx"><div class="n">${wcE(ti || m.name || 'Musik')}</div><div class="st">${wcE(txt)}${v != null && !na ? ' · ' + Math.round(v * 100) + ' %' : ''}</div></div>
      <div class="bt"><div data-act="mp" data-op="prev">${sv('M6 6h2v12H6zM9.5 12 18 18V6z')}</div><div class="pp" data-act="mp" data-op="pp">${sv(pl ? 'M6 5h4v14H6zm8 0h4v14h-4z' : 'M8 5v14l11-7z')}</div><div data-act="mp" data-op="next">${sv('M16 6h2v12h-2zM6 18l8.5-6L6 6z')}</div></div>
      <div class="vo"><div data-act="mp" data-op="vd">−</div><i><b style="width:${Math.round((v || 0) * 100)}%"></b></i><div data-act="mp" data-op="vu">+</div></div></div></div>`;
  }
  // ohne Kopf: Höhe an den sichtbaren Bildschirm anpassen (der Platz, den HA der Karte gibt, ist auf dem Display höher als der Bildschirm)
  fitH(on) { const w = this._w; if (!on) { w.style.height = w.style.minHeight = ''; return; }
    const f = () => { const t = Math.max(0, w.getBoundingClientRect().top + (window.scrollY || 0)); w.style.minHeight = '0'; w.style.height = Math.max(240, window.innerHeight - t) + 'px'; };
    f(); requestAnimationFrame(f); if (!this._fitR) { this._fitR = 1; window.addEventListener('resize', () => { if (this.c.header === false) f(); }); setTimeout(f, 800); } }
  camRun() { // camera.live: Kachel lädt fortlaufend Einzelbilder (jedes erst zeigen, wenn ganz geladen); Pause bei Schoner/Klingel-Fenster
    const cm = this.c.camera; if (!cm || !cm.live || this._camR || this._ssOn || this._dbOn) return; this._camR = 1;
    const g = this._camG = (this._camG || 0) + 1, im = new Image(), W = cm.width || 640, stop = () => { if (g === this._camG) this._camR = 0; };
    const nx = () => { if (g !== this._camG) return; if (this._ssOn || this._dbOn || !this.isConnected) return stop(); const p = (this.s(cm.entity || cm) || {}).attributes, u = p && p.entity_picture; if (!u) return void setTimeout(nx, 1000);
      im.onload = () => { if (g !== this._camG) return; this._camLast = im.src; const i = this._w.querySelector('img.cs'); if (i) i.src = im.src; setTimeout(nx, cm.interval || 150); }; im.onerror = () => setTimeout(nx, 1500); im.src = u + (u.indexOf('?') < 0 ? '?' : '&') + 'width=' + W + '&f=' + Date.now(); };
    nx(); }
  lcol(s) { if (!s || s.state !== 'on') return null; const a = s.attributes; if (a.rgb_color) return a.rgb_color; if (a.color_temp_kelvin) { const k = a.color_temp_kelvin; return k < 3000 ? [255, 180, 107] : k < 4500 ? [255, 214, 170] : [235, 240, 255]; } return [255, 196, 122]; }
  rose(v, b, g) { // Windrose: Pfeil zeigt, wohin der Wind weht; wippt je nach Stärke
    if (v == null) return ''; const C = 65, P = (a, r) => [(C + Math.sin(a * Math.PI / 180) * r).toFixed(1), (C - Math.cos(a * Math.PI / 180) * r).toFixed(1)];
    let tk = ''; for (let i = 0; i < 32; i++) { const a = i * 11.25, l = i % 8 === 0 ? 9 : i % 2 === 0 ? 6 : 3, [x1, y1] = P(a, 60), [x2, y2] = P(a, 60 - l); tk += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(255,255,255,${i % 8 === 0 ? .7 : .3})" stroke-width="${i % 8 === 0 ? 1.6 : 1}"/>`; }
    const star = (r1, r2, rot, op) => `<polygon points="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => P(rot + i * 45, i % 2 ? r2 : r1).join(',')).join(' ')}" fill="rgba(255,255,255,${op})"/>`;
    const lt = [['N', 0], ['O', 90], ['S', 180], ['W', 270]].map(([t, a]) => { const [x, y] = P(a, 43); return `<text x="${x}" y="${(+y + 5.5).toFixed(1)}" text-anchor="middle" font-size="16" font-weight="${t === 'N' ? 700 : 500}" fill="${t === 'N' ? '#ffcf7a' : 'rgba(255,255,255,.75)'}">${t}</text>`; }).join('');
    const calm = v < 1, bf = [[1, 'Windstille'], [6, 'leiser Zug'], [12, 'leichte Brise'], [20, 'schwache Brise'], [29, 'mäßige Brise'], [39, 'frische Brise'], [50, 'starker Wind'], [62, 'steifer Wind'], [75, 'stürmischer Wind'], [89, 'Sturm'], [103, 'schwerer Sturm'], [118, 'orkanartiger Sturm'], [1e9, 'Orkan']].find(x => v < x[0])[1];
    const dir = b == null ? '' : ['Nord', 'Nordost', 'Ost', 'Südost', 'Süd', 'Südwest', 'West', 'Nordwest'][Math.round(b / 45) % 8], wa = calm ? 0 : Math.min(14, 2 + v / 4);
    const needle = calm || b == null ? '' : `<div class="nd" style="transform:rotate(${(b + 180) % 360}deg)"><div style="--wa:${wa.toFixed(1)}deg"><svg viewBox="0 0 130 130"><defs><linearGradient id="wrn" gradientUnits="userSpaceOnUse" x1="65" y1="98" x2="65" y2="44"><stop offset="0" stop-color="rgba(255,207,122,.15)"/><stop offset="1" stop-color="#ffcf7a"/></linearGradient></defs>
      <path d="M65 98L65 44" stroke="url(#wrn)" stroke-width="3.5" stroke-linecap="round"/><path d="M65 30L74 47L65 42L56 47Z" fill="#ffcf7a" style="filter:drop-shadow(0 0 4px rgba(255,190,90,.8))"/>
      <path d="M65 93L59 101M65 88L59 96M65 93L71 101M65 88L71 96" stroke="rgba(255,207,122,.55)" stroke-width="1.6" stroke-linecap="round"/></svg></div></div>`;
    return `<div class="ro"><svg viewBox="0 0 130 130"><circle cx="65" cy="65" r="62" fill="rgba(0,0,0,.18)" stroke="rgba(255,255,255,.18)"/>${tk}${star(30, 7, 0, .1)}${star(20, 5, 45, .07)}${lt}</svg>${needle}<svg viewBox="0 0 130 130"><circle cx="65" cy="65" r="5" fill="#1b1f2a" stroke="#ffcf7a" stroke-width="1.5"/></svg></div>
      <div class="rl"><b>${calm ? 'Windstill' : `${wcF(v, 0)} km/h${dir ? ' aus ' + dir : ''}`}</b><span>${calm ? '' : bf}${g != null && g >= 1 ? `${calm ? '' : ' · '}Böen ${wcF(g, 0)}` : ''}</span></div>`;
  }
  // ---------- Kamera + Klingel ----------
  camSrc(e) { const cm = this.c.camera, s = this.s(e || (cm && (cm.entity || cm))), p = s && s.attributes.entity_picture; return p ? p + (p.indexOf('?') < 0 ? '?' : '&') + 'r=' + Math.floor(Date.now() / 10000) : ''; }
  bellShow(ring) { // Live-Bild über allem; ring = es hat geklingelt
    const db = this.c.doorbell || {}, cm = this.c.camera || {}, cam = db.camera || cm.entity || (typeof cm === 'string' ? cm : null); if (!cam) return;
    if (this._ssOn) { this._ssOn = false; clearInterval(this._ssI); this._ss.classList.remove('on'); }
    clearTimeout(this._ssT); this._dbOn = true; const o = this._db, nm = db.name || cm.name || 'Haustür';
    if (!this._dbEl) { o.innerHTML = '<div class="vb"></div><div class="hd"><span class="bl">🔔</span><b></b></div><div class="x" data-x="1">Schließen</div>'; const vb = o.querySelector('.vb'); vb.innerHTML = `<img class="sn" src="${wcE(this.camSrc(cam))}">`; // Standbild, bis das Video läuft
      if (db.mode !== 'proxy' && db.mode !== 'snap' && customElements.get('webrtc-camera')) { const el = document.createElement('webrtc-camera'); el.setConfig({ type: 'custom:webrtc-camera', entity: cam, mode: db.mode || 'webrtc,mse,hls,mjpeg', muted: db.muted !== false, ui: false, style: '.header,.mode,.controls,.status,.screenshot,.pictureinpicture,.fullscreen,.volume,.stream,.ptz{display:none!important}video::-webkit-media-controls{display:none!important}video{background:transparent!important}' }); el.hass = this._hass; vb.appendChild(el); this._dbEl = el; }
      else if (db.mode === 'snap') { // Einzelbilder nacheinander laden; jedes erst zeigen, wenn es ganz da ist
        const g = this._dbG = (this._dbG || 0) + 1, sn = vb.querySelector('.sn'), im = new Image(), W = db.width || 640;
        const nx = () => { if (!this._dbOn || g !== this._dbG) return; const p = (this.s(cam) || {}).attributes, u = p && p.entity_picture; if (!u) return void setTimeout(nx, 1000);
          im.onload = () => { if (g !== this._dbG) return; sn.src = im.src; setTimeout(nx, db.interval || 250); }; im.onerror = () => setTimeout(nx, 1500); im.src = u + (u.indexOf('?') < 0 ? '?' : '&') + 'width=' + W + '&f=' + Date.now(); };
        nx(); this._dbEl = { hass: null }; }
      else { const s = this.s(cam), t = s && s.attributes.access_token; vb.innerHTML += `<img class="sn" src="/api/camera_proxy_stream/${wcE(cam)}?token=${wcE(t || '')}">`; this._dbEl = { hass: null }; } }
    o.className = 'db on' + (ring ? ' rg' : '') + (db.fill ? ' fill' : ''); o.querySelector('.hd b').textContent = ring ? `Es klingelt · ${nm}` : nm;
    clearTimeout(this._dbT); this._dbT = setTimeout(() => this.bellHide(), (ring ? db.seconds || 90 : db.live_seconds || 60) * 1000); }
  bellHide() { clearTimeout(this._dbT); this._dbOn = false; this._dbEl = null; this._db.className = 'db'; this._db.innerHTML = ''; this.ssArm(); this.camRun(); } // Element weg = Stream aus
  // ---------- Bildschirmschoner ----------
  ssArm(first) { clearTimeout(this._ssT); const ms = ((this.c && this.c.screensaver) || 120) * 1000, al = !!(this.c && this.c.ss_always); let d = al ? 0 : ms; // ss_always: Schoner sofort und immer
    if (first && !al) { let lt = 0; try { lt = +localStorage.getItem('wand-touch') || 0; } catch (e) {} const ago = Date.now() - lt; d = ago >= ms ? 1500 : ms - ago; } // nach Neuladen (Shelly alle 30 min): niemand hat getippt → gleich wieder Schoner
    this._ssT = setTimeout(() => this.ssShow(), d); }
  ssShow() { if (this._dbOn) return; if (!this.isConnected) return this.ssArm(); if (!this._hass) { clearTimeout(this._ssT); this._ssT = setTimeout(() => this.ssShow(), 1000); return; } this._ssOn = true; if (this._pg) { this._pg = 0; this.draw(); } this._ss.classList.add('on'); this.fcSub(); this._scene = ''; this.ssDraw(); clearInterval(this._ssI); this._spi = 0; this._ssI = setInterval(() => { this._spi = (this._spi || 0) + 1; this.ssDraw(); }, ((this.c.ss_news || {}).interval || 20) * 1000); }
  ssNext(home) { this._spi = home ? 0 : (this._spi || 0) + 1; this.ssDraw(); clearInterval(this._ssI); this._ssI = setInterval(() => { this._spi = (this._spi || 0) + 1; this.ssDraw(); }, ((this.c.ss_news || {}).interval || 20) * 1000); }
  ssHide() { this._ssOn = false; clearInterval(this._ssI); this._ss.classList.remove('on'); this.ssArm(); this.camRun(); }
  fcSub() { if (!this._fhU && this.c.weather && (this.c.ss_details !== false || this.c.ss_hints) && this._hass.connection) { this._fhU = true; this._hass.connection.subscribeMessage((m) => { this._fh = m.forecast || []; if (this._ssOn) this.ssDraw(); }, { type: 'weather/subscribe_forecast', forecast_type: 'hourly', entity_id: this.c.weather }).catch(() => { this._fhU = null; }); }
    if (this._fcU || !this.c.weather || !this._hass.connection) return; this._fcU = true;
    this._hass.connection.subscribeMessage((m) => { this._fc = m.forecast || []; if (this._ssOn) this.ssDraw(); }, { type: 'weather/subscribe_forecast', forecast_type: 'daily', entity_id: this.c.weather }).then(u => { this._fcU = u; }).catch(() => { this._fcU = null; }); }
  scene(st, t, day, tw, ri = 1, el = null) { // Hintergrund + Effekte; nur neu bauen, wenn sich die Szene ändert (Sonnenhöhe in 2°-Stufen)
    const mp = (this.s(this.c.moon || 'sensor.moon_phase') || {}).state, eb = el == null ? (day ? 30 : -30) : Math.round(el / 2) * 2, key = `${st}|${day}|${t != null && t <= 0}|${eb}|${mp}|${ri}`; if (key === this._scene) return null; this._scene = key;
    const frost = t != null && t <= 0, wet = /rain|pouring|lightning|hail/.test(st), snow = /snow/.test(st), fog = /fog/.test(st), part = /partly/.test(st), cloudy = /cloudy|fog|rain|pouring|snow|lightning|hail|exceptional/.test(st), clear = !cloudy;
    const cov = clear ? 0 : part ? .5 : 1, [c0, c1, c2] = wcSky(eb, cov, wet, snow), d = wcSm(-8, 10, eb), twl = Math.max(0, 1 - Math.abs(eb - 1) / 9);
    const bg = `linear-gradient(180deg,${c0} 0%,${c1} 55%,${c2} 100%)`;
    let fx = '';
    if (d < .35) { const X = wcR(160, 6, 458, 1), Y = wcR(160, 4, 340, 2), O = wcR(160, .25, .9, 3), D = wcR(160, 0, 3, 4);
      const ro = this.c.ss_extra === 'rose', free = (x, y) => !((x < 290 && y < 142) || (x < 205 && y > 160 && y < 282) || (x < 312 && y > 258 && y < 312) || (x > 316 && x < 446 && y > 26 && y < 150) || y > 326 || (ro && x > 292 && y > 138)); // nicht über Uhr, Temperatur, Mond
      const I = X.map((x, i) => i).filter(i => free(X[i], Y[i])).slice(0, frost && clear ? 60 : 26);
      fx += I.map(i => [X[i], i]).map(([x, i]) => `<i class="st${frost && i % 2 === 0 ? ' tw' : ''}${frost && i % 5 === 0 ? ' x tw' : ''}" style="left:${x.toFixed(0)}px;top:${Y[i].toFixed(0)}px;opacity:${clear ? O[i].toFixed(2) : (O[i] * .3).toFixed(2)};animation-delay:${D[i].toFixed(1)}s"></i>`).join('');
      if (clear || /partly/.test(st)) fx += `<div class="moon">${wcMoon(mp)}</div>`; }
    if (d >= .35 && cov < 1) { const lo = eb < 8, x = 384, y = lo ? 88 : 56, r = lo ? 130 : 110, /* v2.38.6: Schein mittig hinter der Sonnenscheibe */ /* tiefe Sonne bleibt oben rechts (nicht hinter der Windrose), nur etwas tiefer */ cs = lo ? '255,196,140' : '255,232,170';
      fx += `<div class="sg" style="left:${x - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 2}px;background:${lo /* tiefe Sonne: kräftig orange mit hellem Kern */ ? `radial-gradient(circle,rgba(255,230,170,${part ? .7 : 1}) 0,rgba(255,150,60,${part ? .6 : .9}) 8%,rgba(255,120,45,${part ? .3 : .45}) 18%,rgba(255,105,45,.16) 38%,rgba(255,105,45,0) 70%)` : `radial-gradient(circle,rgba(${cs},${part ? .55 : .95}) 0,rgba(${cs},${part ? .3 : .55}) 9%,rgba(${cs},.16) 28%,rgba(${cs},0) 70%)`}"></div>`;
      const sx = 384, sy = lo ? 88 : 56, sr = lo ? 28 : 30; /* v2.38.5: sichtbare Sonnenscheibe mit Strahlen (bei Teils bewölkt blasser) */
      fx += `<div class="ray${lo ? ' lo' : ''}" style="left:${sx - sr * 2.8}px;top:${sy - sr * 2.8}px;width:${sr * 5.6}px;height:${sr * 5.6}px;opacity:${part ? .35 : 1}"></div><div class="sun${lo ? ' lo' : ''}" style="left:${sx - sr}px;top:${sy - sr}px;width:${sr * 2}px;height:${sr * 2}px;opacity:${part ? .7 : 1}"></div>`; }
    if (cloudy) { const lit0 = wet ? '#a3aab3' : snow ? '#e2e6ea' : part ? '#ffffff' : '#c6cbd2', sh0 = wet ? '#535a64' : snow ? '#a0a8b2' : part ? '#bcc4cf' : '#7b828c';
      const ln = part ? '#3b4250' : '#2a3039', sn = '#12161c', warm = clear || part ? '#f2b48c' : '#8e8078';
      let lit = wcMix(ln, lit0, d), sh = wcMix(sn, sh0, d); lit = wcMix(lit, warm, twl * (part ? .55 : .3)); sh = wcMix(sh, wcMix(sh, '#3a3036', .5), twl * .3);
      fx += wcCz('wz1', lit, sh, cov, 3, part ? .0042 : .0036, part ? .0095 : .0085, 1) + (part ? '' : wcCz('wz2', wcMix(lit, sh, .25), sh, .9, 11, .007, .016, .55)); }
    if (fog) fx += `<div class="hz" style="background:linear-gradient(180deg,${c2}00,${wcMix(c2, '#d8dce0', d * .5)}cc)"></div>` + [90, 180, 270].map((y, i) => `<div class="fog" style="top:${y}px;animation-duration:${50 + i * 15}s"></div>`).join('');
    if (wet) { const nd = [60, 60, 95, 140][ri] || 60, X = wcR(nd, 0, 584, 5), D = wcR(nd, 0, .8, 6), Lh = wcR(nd, 12, 30, 12), O = wcR(nd, .18, .5, 13), rc = d > .35 ? '215,222,230' : '150,160,175';
      fx += `<div class="rn"><div class="rw">${X.map((x, i) => `<i class="dr2" style="left:${x.toFixed(0)}px;height:${Lh[i].toFixed(0)}px;background:linear-gradient(180deg,rgba(${rc},0),rgba(${rc},${O[i].toFixed(2)}));animation-delay:-${D[i].toFixed(2)}s;animation-duration:${(ri > 2 ? .45 : .62 + (i % 5) * .04).toFixed(2)}s"></i>`).join('')}</div></div>`; }
    if (snow) { const X = wcR(24, -20, 440, 7), D = wcR(24, 0, 9, 8), Z = wcR(24, 3, 8, 9); fx += X.map((x, i) => `<i class="fl" style="left:${x.toFixed(0)}px;width:${Z[i].toFixed(0)}px;height:${Z[i].toFixed(0)}px;animation-delay:-${D[i].toFixed(1)}s;animation-duration:${(7 + Z[i]).toFixed(0)}s"></i>`).join(''); }
    return `<div class="bg" style="background:${bg}"></div><div class="fx">${fx}</div>`;
  }
  hint(rn, st, nx, up) { // Kurzhinweis rechts (stündliche Vorhersage): Regen bis/ab, Frost in den nächsten Tagen
    const H = (this._fh || []).filter(f => new Date(f.datetime) > Date.now() - 36e5).slice(0, 24), L = [], hh = (f) => { const d = new Date(f.datetime); return `${d.toDateString() === new Date().toDateString() ? 'ca. ' : 'morgen '}${d.getHours()} Uhr`; }, rx = /rain|pouring|snow|hail|lightning/;
    const wt = (f) => (+f.precipitation || 0) >= .1 || (+f.precipitation_probability || 0) >= 60 || rx.test(f.condition), sw = (f) => /snow/.test(f.condition) || (f.temperature != null && f.temperature <= .5);
    if (H.length) { const R = H;
      if ((rn != null && rn >= .1) || rx.test(st)) { const e = R.findIndex(f => !wt(f)), w = sw(R[0]) ? 'Schnee' : 'Regen'; L.push([w === 'Schnee' ? 'snowy' : 'rainy', e < 0 ? `${w} hält an` : e === 0 ? `${w} hört bald auf` : `${w} bis ${hh(R[e])}`]); }
      else { const b = R.findIndex(wt); if (b >= 0 || this.c.ss_details !== false) L.push(b < 0 ? ['cloudy', `Trocken bis ${hh(R[R.length - 1]).replace('ca. ', '')}`] : [sw(R[b]) ? 'snowy' : 'rainy', `${sw(R[b]) ? 'Schnee' : 'Regen'} ${b ? 'ab ' + hh(R[b]) : 'in Kürze'}`]); } }
    const m = H.reduce((a, f) => f.temperature != null && (!a || f.temperature < a.temperature) ? f : a, null), fd = (nx || []).slice(0, 3).find(f => f.templow != null && f.templow <= -.5);
    if (m && m.temperature <= 0) L.push(['snowy', `Frost bis ${wcF(m.temperature, 0)}° ${hh(m).replace(/^(morgen )?/, (x) => x ? 'morgen um ' : 'um ')}`]);
    else if (fd) L.push(['snowy', `Frost ab ${new Date(fd.datetime).toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '')} · bis ${wcF(fd.templow, 0)}°`]);
    return L.length ? `<div class="hn${up ? ' up' : ''}">${L.map(([c, x], i) => `<p>${wcWi(c, 'h' + i)}${wcE(x)}</p>`).join('')}</div>` : ''; }
  rain(W) { // aktuelle Regenstärke mm/h: Wetterstation, sonst erste Minute DWD-Nowcast
    const r = this.n(W.rain_rate); if (r != null) return r; const nc = (this.s(W.nowcast) || {}).state; return nc && /^\d/.test(nc) ? +nc[0] / 2 : null; }
  // Schoner: Innentemperatur (Raumfühler des Displays) + Luftfeuchte unter einer feinen Linie; über der Vorschau, falls die auch an ist
  inBox(up) { const c = this.c, cl = this.s(c.ss_climate || c.climate), /* ss_climate: Raumfühler nur für den Schoner (z. B. Eingang mit Kamera statt Kopf) */ cur = cl ? cl.attributes.current_temperature : null, hu = this.n(c.humidity), hw = hu == null ? '' : hu < 35 ? 'trocken' : hu > 65 ? 'feucht' : 'gut';
    if (up) return `<div class="ia up"><small><ha-icon icon="mdi:home-outline"></ha-icon>Drinnen <b>${wcF(cur)}°</b>${hu != null ? ` · ${wcF(hu, 0)} % Luftfeuchte` : ''}</small></div>`; // neben der Vorschau ist nur Platz für eine Zeile
    return `<div class="ia"><div><small><ha-icon icon="mdi:home-outline"></ha-icon>Drinnen</small><b>${wcF(cur)}<small>°</small></b></div>${hu != null ? `<div class="r"><b>${wcF(hu, 0)}<small> %</small></b><small><ha-icon icon="mdi:water-outline"></ha-icon>Luftfeuchte · ${hw}</small></div>` : ''}</div>`; }
  ssDraw() {
    const c = this.c, n = new Date(), ws = this.s(c.weather), W = c.weather_sensors || {}, rn = this.rain(W); let st = ws ? ws.state : 'cloudy';
    const sun = this.s('sun.sun'), el = sun ? sun.attributes.elevation : null;
    const day = sun ? sun.state === 'above_horizon' : n.getHours() >= 8 && n.getHours() < 16, tw = el != null && el > -6 && el < 4 ? 'dawn' : '';
    const t = this.n(c.outdoor) != null ? this.n(c.outdoor) : ws && ws.attributes.temperature, h = n.getHours();
    if (rn != null && rn > 0 && !/rain|pouring|lightning|hail|snow/.test(st)) st = t != null && t <= .5 ? 'snowy-rainy' : rn >= 4 ? 'pouring' : 'rainy'; // Vorhersage-Zustand hinkt oft hinterher; wie Wetter-Dashboard: jeder Niederschlag der Station zählt (v2.38.6)
    const lx = this.n(W.lux); if (lx != null && day && el != null && el > 3 && !/rain|pouring|lightning|hail|snow|fog/.test(st)) { const thr = Math.max(4000, 40000 * Math.sin(el * Math.PI / 180)); st = lx > thr ? 'sunny' : lx > thr * .45 ? 'partlycloudy' : 'cloudy'; } // v2.38.6: Himmel nach Helligkeit der Wetterstation (gleiche Schwelle wie Wetter-Dashboard)
    const ri = rn == null ? (st === 'pouring' ? 3 : 1) : rn < .1 ? 1 : rn < 1 ? 1 : rn < 4 ? 2 : 3;
    const cond = WC_WX[st] || [st, 'mdi:weather-cloudy'], frost = t != null && t <= 0;
    const fc = (this._fc || []), d0 = new Date(); d0.setHours(23, 59, 0, 0);
    const today = fc.find(f => new Date(f.datetime) <= d0), hi = this.n(W.max) != null && !today ? this.n(W.max) : today && today.temperature, lo = this.n(W.min) != null && !today ? this.n(W.min) : today && today.templow;
    const nx = fc.filter(f => new Date(f.datetime) > d0).slice(0, 5), tA = Math.min(...nx.map(f => f.templow)), tZ = Math.max(...nx.map(f => f.temperature)), tS = Math.max(1, tZ - tA);
    const A = (ws && ws.attributes) || {}, sd = c.ss_details !== false; // ohne Windsensoren: Wind aus der Wetter-Entität (z. B. Foreca)
    const wind = W.wind ? this.n(W.wind) : A.wind_speed, hum = this.n(W.humidity), wa = wcWact((this.s(c.warning) || {}).attributes), wb = W.wind_bearing ? this.n(W.wind_bearing) : A.wind_bearing, gu = W.gust ? this.n(W.gust) : A.wind_gust_speed;
    const sc = this.scene(st, t, day, tw, ri, el); if (sc != null) { this._ss.innerHTML = `${sc}<div class="wrap"></div>`; }
    this._ss.classList.toggle('dim', h >= 23 || h < 5); this._ss.classList.toggle('nt', !day); this._ss.classList.toggle('ev', el != null ? el < -4 : !day); // abends dunkler und wärmer
    const ex = [hi != null || lo != null ? `↑ ${wcF(hi, 0)}°  ↓ ${wcF(lo, 0)}°` : '', wind != null && c.ss_extra !== 'rose' ? `Wind ${wcF(wind, 0)} km/h${wb != null && wind >= 1 ? ' ' + ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'][Math.round(wb / 45) % 8] : ''}` : '', hum != null ? `${wcF(hum, 0)} % Feuchte` : '', rn != null && rn >= .1 ? `${wcF(rn, 1)} mm/h` : ''].filter(Boolean).join('  ·  ');
    const NW = this.ssNews(), PG = NW.length ? [null, ...NW] : null, pk = PG ? this.ssQ(PG, PG[(this._spi || 0) % PG.length]) : null, pid = pk ? pk.title : 'w', pin = PG && this._spl !== pid; if (PG) this._spl = pid;
    const head = `<div class="tm">${n.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</div><div class="dt">${n.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</div>`;
    this._ss.querySelector('.wrap').innerHTML = pk ? head + `<div class="pz${pin ? ' in' : ''}">${this.ssNewsPage(pk)}</div>` + this.ssDots(PG, pk) : (PG ? head + `<div class="pz${pin ? ' in' : ''}">` : head) + `
      ${+wa.warning_count > 0 ? '' : c.ss_extra === 'rose' ? this.rose(wind, wb, gu) : ''}${sd || c.ss_hints ? this.hint(rn, st, nx, +wa.warning_count > 0 || c.ss_extra !== 'rose') : ''}
      <div class="now"><b>${wcF(t)}<small>°</small></b><span>${wcE(cond[0])}${frost ? ' · Frost' : ''}</span>${ex && sd ? `<em>${ex}</em>` : ''}</div>
      ${+wa.warning_count > 0 ? `<div class="wn" style="background:${wcE(wa.warning_1_color || '#ffeb3b')}"><ha-icon icon="mdi:alert"></ha-icon>${wcE(wa.warning_1_headline || wa.warning_1_name || 'Wetterwarnung')}</div>` : ''}
      ${c.ss_indoor ? this.inBox(nx.length && c.ss_forecast !== false) : ''}
      ${nx.length && c.ss_forecast !== false ? `<div class="fc">${nx.map((f, i) => { const d = new Date(f.datetime), l = (f.templow - tA) / tS * 100, r = (f.temperature - tA) / tS * 100;
        return `<div><b>${d.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '')}</b>${wcWi(f.condition, i)}<div class="tr"><i>${wcF(f.templow, 0)}°</i><div class="tb"><i style="left:${l.toFixed(0)}%;width:${Math.max(6, r - l).toFixed(0)}%"></i></div><span>${wcF(f.temperature, 0)}°</span></div><em>${f.precipitation >= .2 ? wcF(f.precipitation, f.precipitation < 10 ? 1 : 0) + ' mm' : ''}</em></div>`; }).join('')}</div>` : ''}` + (PG ? '</div>' + this.ssDots(PG, pk) : '');
  }
  ssDots(PG) { const a = (this._spi || 0) % PG.length; return `<div class="pdots">${PG.map((k, i) => `<i class="${i === a ? 'on' : ''}"></i>`).join('')}</div>`; }
  ssNews() { // Nachrichten-Seiten (ss_news): Quellen im Wechsel, nur Meldungen mit Schlagzeile
    const N = this.c.ss_news; if (!N || !N.sources) return []; const ok = (e) => { const v = (this.s(e) || {}).state; return v && !/^(unknown|unavailable)$/.test(v) ? v : null; };
    const sk = new RegExp(N.skip || '^(Livestream|Liveblog|Live:)', 'i');
    const L = N.sources.map(q => (q.items || []).map(it => { const t = ok(it.title), x = ok(it.text); return { src: q.name, col: q.color || '#3987e5', title: t, text: x && x !== t ? x : null }; }).filter(x => x.title && !sk.test(x.title)));
    const out = [], m = Math.max(0, ...L.map(l => l.length)); for (let i = 0; i < m; i++) L.forEach(l => { if (l[i]) out.push(l[i]); });
    const Q = N.quotes || [], ev = N.quote_every || 2; if (!Q.length) return out; if (!out.length) return [{ quote: 0 }, { quote: 1 }, { quote: 2 }];
    const r = []; let qn = 0; out.forEach((x, i) => { r.push(x); if ((i + 1) % ev === 0) r.push({ quote: qn++ }); }); if (out.length % ev) r.push({ quote: qn++ }); return r; }
  ssQ(PG, x) { if (!x || x.quote === undefined) return x; const Q = this.c.ss_news.quotes, nq = PG.filter(p => p && p.quote !== undefined).length, rd = Math.floor((this._spi || 0) / PG.length);
    return { quote: true, title: Q[(rd * nq + x.quote) % Q.length] }; }
  ssNewsPage(x) { if (x.quote) return `<div class="nw qt"><div class="src"><i style="background:#c98a12">Klo-Weisheit</i></div><h2>${wcE(x.title)}</h2></div>`; const tx = (x.text || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return `<div class="nw${tx ? '' : ' nx'}"><div class="src"><i style="background:${wcE(x.col)}">${wcE(x.src)}</i><span>Nachrichten</span></div><h2>${wcE(x.title)}</h2>${tx ? `<p>${wcE(tx)}</p>` : ''}</div>`; }
}
if (!customElements.get('wand-card')) customElements.define('wand-card', WandCard);
window.customCards = window.customCards || []; window.customCards.push({ type: 'wand-card', name: 'Wand-Karte', description: 'Raumkarte mit Wetter-Bildschirmschoner für Shelly Wall Displays' });