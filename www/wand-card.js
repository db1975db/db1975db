// wand-card v2.6 – Raumkarte + Wetter-Bildschirmschoner für Shelly Wall Displays (464×459, Android-7-WebView)
// Ohne Blur; rendert nur neu, wenn sich eine beobachtete Entität ändert. Schoner-Szene je nach Wetter und Tageszeit.
const WC_WX = { 'clear-night': ['Klar', 'mdi:weather-night'], sunny: ['Sonnig', 'mdi:weather-sunny'], partlycloudy: ['Teils bewölkt', 'mdi:weather-partly-cloudy'], cloudy: ['Bewölkt', 'mdi:weather-cloudy'], fog: ['Nebel', 'mdi:weather-fog'], rainy: ['Regen', 'mdi:weather-rainy'], pouring: ['Starkregen', 'mdi:weather-pouring'], snowy: ['Schnee', 'mdi:weather-snowy'], 'snowy-rainy': ['Schneeregen', 'mdi:weather-snowy-rainy'], hail: ['Hagel', 'mdi:weather-hail'], lightning: ['Gewitter', 'mdi:weather-lightning'], 'lightning-rainy': ['Gewitter', 'mdi:weather-lightning-rainy'], windy: ['Windig', 'mdi:weather-windy'], 'windy-variant': ['Windig', 'mdi:weather-windy-variant'], exceptional: ['Unwetter', 'mdi:alert-circle-outline'] };
const wcF = (x, d = 1) => x == null || isNaN(x) ? '–' : (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : Number(x)).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const wcE = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wcR = (n, a, b, s = 1) => Array.from({ length: n }, (_, i) => { const v = Math.sin((i + 1) * 12.9898 + s * 78.233) * 43758.5453; return a + (v - Math.floor(v)) * (b - a); }); // feste Pseudozufallswerte

// Leuchten-Symbole (SVG), leuchten warm, wenn an
// Mond mit echter Phase (sensor.moon_phase); zunehmend rechts beleuchtet (Nordhalbkugel)
const WC_MP = { new_moon: 0, waxing_crescent: .25, first_quarter: .5, waxing_gibbous: .75, full_moon: 1, waning_gibbous: -.75, last_quarter: -.5, waning_crescent: -.25 };
const wcMoon = (ph) => { const v = WC_MP[ph] != null ? (WC_MP[ph] || .08) : 1, k = Math.abs(v), r = 36, rx = (r * Math.abs(1 - 2 * k)).toFixed(1);
  const lit = k >= .99 ? `<circle cx="36" cy="36" r="36" fill="url(#wmL)"/>` : k > .01 ? `<path d="M36 0A36 36 0 0 1 36 72A${rx} 36 0 0 ${k > .5 ? 1 : 0} 36 0Z" fill="url(#wmL)"${v < 0 ? ' transform="matrix(-1 0 0 1 72 0)"' : ''}/>` : '';
  return `<svg viewBox="0 0 72 72"><defs><radialGradient id="wmL" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe8"/><stop offset=".6" stop-color="#e9e3c8"/><stop offset="1" stop-color="#cfc8a8"/></radialGradient><radialGradient id="wmG"><stop offset=".45" stop-color="rgba(255,250,220,${(.12 + .2 * k).toFixed(2)})"/><stop offset="1" stop-color="rgba(255,250,220,0)"/></radialGradient></defs>
    ${k > .01 ? `<circle cx="36" cy="36" r="${(40 + 30 * k).toFixed(0)}" fill="url(#wmG)"/>` : ''}<circle cx="36" cy="36" r="36" fill="url(#wmL)" opacity=".2"/><circle cx="36" cy="36" r="35.5" fill="none" stroke="rgba(240,235,215,.22)" stroke-width="1"/>${lit}
    ${k > .01 ? `<g fill="rgba(0,0,0,.07)"><circle cx="20" cy="48" r="6"/><circle cx="44" cy="32" r="5"/><circle cx="33" cy="18" r="3.5"/></g>` : ''}</svg>`; };

const WC_IC = {
  pendant: `<svg viewBox="0 0 48 48"><path class="k" d="M24 2v12"/><path class="m" d="M8 26c0-7 7-12 16-12s16 5 16 12z"/><ellipse class="g" cx="24" cy="28" rx="13" ry="3.5"/><path class="r" d="M14 33l-3 6M24 34v7M34 33l3 6"/></svg>`,
  ceiling: `<svg viewBox="0 0 48 48"><path class="k" d="M24 2v8M12 10h24"/><path class="m" d="M9 22h30l-5-12H14z"/><ellipse class="g" cx="24" cy="24" rx="12" ry="3"/><path class="r" d="M12 30l-3 5M24 31v6M36 30l3 5"/></svg>`,
  lantern: `<svg viewBox="0 0 48 48"><path class="k" d="M24 2v5M18 7h12"/><path class="m" d="M16 13h16l-2-6H18zM15 40h18v4H15z"/><rect class="g" x="17" y="13" width="14" height="27" rx="2"/><path class="k" d="M17 13v27M31 13v27M24 13v27"/><circle class="f" cx="24" cy="28" r="4"/></svg>`,
  star: `<svg viewBox="0 0 48 48"><path class="k" d="M24 0v6"/><path class="g" d="M24 6l4.5 11.5L40 22l-11.5 4.5L24 38l-4.5-11.5L8 22l11.5-4.5z"/><path class="g s" d="M24 14l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>`,
  bulb: `<svg viewBox="0 0 48 48"><path class="g" d="M24 6a13 13 0 0 0-8 23c2 2 3 4 3 6h10c0-2 1-4 3-6a13 13 0 0 0-8-23z"/><path class="m" d="M19 38h10v3H19zM20 43h8v2h-8z"/></svg>`,
};

class WandCard extends HTMLElement {
  setConfig(c) { if (!c) throw new Error('wand-card: Konfiguration fehlt'); this.c = c; this._sig = ''; }
  getCardSize() { return 6; }
  set hass(h) {
    this._hass = h; const c = this.c, W = c.weather_sensors || {};
    const ids = [c.climate, c.outdoor, c.weather, c.humidity, c.warning, c.moon || 'sensor.moon_phase', 'sun.sun', ...Object.values(W), ...(c.lights || []).flatMap(l => { const f = l.fixture || {}; return [l.entity, ...(l.bulbs || []), ...(f.bulbs || []), f.up, f.down, f.socket]; })].filter(Boolean);
    const sig = ids.map(e => { const s = h.states[e]; return s ? s.last_updated : '-'; }).join('|');
    if (!this.root) this.build();
    if (sig !== this._sig) { this._sig = sig; this.draw(); if (this._ssOn) this.ssDraw(); }
  }
  s(e) { return e && this._hass ? this._hass.states[e] : undefined; }
  n(e) { const s = this.s(e), v = s ? parseFloat(s.state) : NaN; return isNaN(v) ? null : v; }
  call(d, sv, data) { this._hass.callService(d, sv, data); }
  more(e) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: e }, bubbles: true, composed: true })); }
  build() {
    this.root = this.attachShadow({ mode: 'open' });
    this.root.innerHTML = `<style>
:host{display:block;height:100%}
.w{box-sizing:border-box;min-height:100vh;height:100%;padding:14px 14px;background:radial-gradient(120% 80% at 15% 0%,#22252e 0%,#121318 55%,#08080a 100%);color:#f1efe9;font-family:Roboto,system-ui,sans-serif;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:14px}
.ring{position:relative;width:128px;height:128px;flex:none}.ring svg{position:absolute;inset:0;width:100%;height:100%}
.ring .v{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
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
.dots{display:flex;gap:7px;height:44px;align-items:center}.dot{width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#5a5853,#2c2b28)}
/* ---------- Bildschirmschoner ---------- */
.ss{position:fixed;inset:0;z-index:99;display:none;overflow:hidden;color:#fff;font-family:Roboto,system-ui,sans-serif}
.ss.on{display:block}.ss .bg{position:absolute;inset:0}.ss .fx{position:absolute;inset:0;pointer-events:none}
.ss .tm{position:absolute;left:24px;top:20px;font-size:68px;font-weight:200;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums;text-shadow:0 2px 12px rgba(0,0,0,.35)}
.ss .dt{position:absolute;left:27px;top:92px;font-size:16px;opacity:.85}
.ss .now{position:absolute;left:24px;top:150px}
.ss .now b{display:block;font-size:84px;font-weight:200;line-height:1;letter-spacing:-.04em;text-shadow:0 2px 14px rgba(0,0,0,.35)}.ss .now b small{font-size:40px;vertical-align:top;margin-left:2px}
.ss .now span{display:block;font-size:20px;font-weight:500;margin-top:4px}.ss .now em{display:block;font-style:normal;font-size:14px;opacity:.8;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:416px}
.ss .xa{position:absolute;left:20px;top:296px;width:424px;height:58px;overflow:visible;font-family:inherit}
.ss .ch{position:absolute;left:20px;right:16px;top:300px;display:flex;gap:8px;flex-wrap:nowrap}.ss .ch span{display:flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.12);font-size:13px;font-weight:500;white-space:nowrap}.ss .ch ha-icon{--mdc-icon-size:16px;color:#ffd590}
.ss .wn{position:absolute;left:24px;right:24px;top:304px;display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;font-size:13px;font-weight:600;color:#111;width:max-content;max-width:calc(100% - 72px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ss .wn ha-icon{--mdc-icon-size:16px}
.ss .fc{position:absolute;left:16px;right:16px;bottom:16px;display:flex;gap:8px}
.ss .fc div{flex:1;text-align:center;padding:10px 4px 8px;border-radius:18px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.12)}
.ss .fc b{display:block;font-size:14px;font-weight:600}.ss .fc ha-icon{--mdc-icon-size:30px;display:block;margin:4px auto;color:#ffe1a1}.ss .fc span{font-size:14px}.ss .fc span i{font-style:normal;opacity:.65;margin-left:4px}
.ss.dim .wrap{filter:brightness(.55)}
.ss .sun{position:absolute;right:34px;top:42px;width:96px;height:96px;border-radius:50%;background:radial-gradient(circle,#fff7d1 0%,#ffd45a 45%,#ffb52e 70%,rgba(255,181,46,0) 71%);box-shadow:0 0 60px 20px rgba(255,200,80,.45)}
.ss .ray{position:absolute;right:-6px;top:2px;width:176px;height:176px;border-radius:50%;background:repeating-conic-gradient(rgba(255,230,150,.16) 0 8deg,transparent 8deg 22deg);animation:wcSpin 120s linear infinite}
.ss .moon{position:absolute;right:46px;top:44px;width:72px;height:72px;border-radius:50%}.ss .moon svg{width:100%;height:100%;display:block;overflow:visible}
.ss .st{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff}
.ss .st.tw{animation:wcTw 3s ease-in-out infinite}
.ss .st.x{width:9px;height:9px;background:none}.ss .st.x::before,.ss .st.x::after{content:'';position:absolute;left:4px;top:0;width:1px;height:9px;background:#e8f4ff}.ss .st.x::after{transform:rotate(90deg)}
.ss .cl{position:absolute;width:200px;height:60px;border-radius:60px;background:rgba(255,255,255,.85)}.ss .cl::before,.ss .cl::after{content:'';position:absolute;border-radius:50%;background:inherit}.ss .cl::before{width:90px;height:90px;left:30px;top:-45px}.ss .cl::after{width:70px;height:70px;left:100px;top:-30px}
.ss .cl.d{background:rgba(120,128,142,.9)}.ss .cl.n{background:rgba(70,78,98,.85)}
.ss .cl.mv{animation:wcDrift 90s linear infinite}
.ss .dr{position:absolute;top:-20px;width:2px;height:18px;border-radius:2px;background:rgba(180,210,255,.6);animation:wcRain 1.1s linear infinite}
.ss .fl{position:absolute;top:-10px;width:6px;height:6px;border-radius:50%;background:#fff;opacity:.9;animation:wcSnow 9s linear infinite}
.ss .fog{position:absolute;left:-20%;width:140%;height:50px;border-radius:50px;background:rgba(220,225,235,.22);animation:wcDrift 60s ease-in-out infinite alternate}
@keyframes wcTw{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.25)}}
@keyframes wcSpin{to{transform:rotate(360deg)}}
@keyframes wcDrift{from{transform:translateX(-30px)}to{transform:translateX(30px)}}
@keyframes wcRain{to{transform:translateY(500px)}}
@keyframes wcSnow{to{transform:translate(30px,490px)}}
.ss .ro{position:absolute;left:300px;top:156px;width:136px;height:136px}.ss .ro svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ss .ro .nd{position:absolute;inset:0}.ss .ro .nd>div{position:absolute;inset:0;animation:wcWob 3.2s ease-in-out infinite}
.ss .rl{position:absolute;left:278px;width:180px;top:298px;text-align:center;font-size:13px;line-height:1.35}.ss .rl b{display:block;font-size:15px;font-weight:600}.ss .rl span{opacity:.7}
@keyframes wcWob{0%,100%{transform:rotate(calc(var(--wa) * -1))}50%{transform:rotate(var(--wa))}}
</style><div class="w"></div><div class="ss"></div>`;
    this._w = this.root.querySelector('.w'); this._ss = this.root.querySelector('.ss');
    this._w.addEventListener('click', (e) => this.onTap(e));
    this._w.addEventListener('pointerdown', (e) => { const t = e.target.closest('[data-more]'); clearTimeout(this._ht); this._held = false; if (t) this._ht = setTimeout(() => { this._held = true; this.more(t.dataset.more); }, 550); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => this._w.addEventListener(ev, () => clearTimeout(this._ht)));
    this._ss.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.ssHide(); });
    const reset = () => { if (!this._ssOn) this.ssArm(); };['pointerdown', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, reset, { passive: true, capture: true }));
    this.ssArm();
  }
  onTap(e) {
    if (this._held) { this._held = false; return; }
    const t = e.target.closest('[data-act]'); if (!t) return; const a = t.dataset.act, id = t.dataset.id;
    if (a === 'tog') this.call('homeassistant', 'toggle', { entity_id: id });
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
    const c = this.c, cl = this.s(c.climate), A = cl ? cl.attributes : {}, cur = A.current_temperature, tgt = this._tgt != null ? this._tgt : A.temperature, heat = A.hvac_action === 'heating', off = cl && cl.state === 'off';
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
    this._w.innerHTML = `${cl ? `<div class="top"><div class="ring" data-more="${wcE(c.climate)}"><svg viewBox="0 0 128 128">${this.arc(55, cur, tgt, 9, 4)}</svg><div class="v"><b>${wcF(cur)}<small>°</small></b><span>${off ? 'Heizung aus' : 'Soll ' + wcF(tgt, tgt % 1 ? 1 : 0) + '°'}</span></div></div>
      <div class="ttl"><h1>${wcE(c.name || 'Raum')}</h1><div class="s">Außen ${wcF(out)} °C${hum != null ? ` · ${wcF(hum, 0)} % Luftfeuchte` : ''}</div>
      <div class="ctl"><div data-act="tm">−</div><div data-act="tp">+</div><div class="t ${heat ? 'h' : ''}">${off ? 'aus' : heat ? 'heizt' : 'Heizung ruht'}</div></div></div></div>` : ''}
      <div class="g">${L}</div>`;
  }
  lcol(s) { if (!s || s.state !== 'on') return null; const a = s.attributes; if (a.rgb_color) return a.rgb_color; if (a.color_temp_kelvin) { const k = a.color_temp_kelvin; return k < 3000 ? [255, 180, 107] : k < 4500 ? [255, 214, 170] : [235, 240, 255]; } return [255, 196, 122]; }
  rose(v, b, g) { // Windrose: Pfeil zeigt, wohin der Wind weht; wippt je nach Stärke
    if (v == null) return ''; const C = 65, P = (a, r) => [(C + Math.sin(a * Math.PI / 180) * r).toFixed(1), (C - Math.cos(a * Math.PI / 180) * r).toFixed(1)];
    let tk = ''; for (let i = 0; i < 32; i++) { const a = i * 11.25, l = i % 8 === 0 ? 9 : i % 2 === 0 ? 6 : 3, [x1, y1] = P(a, 60), [x2, y2] = P(a, 60 - l); tk += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(255,255,255,${i % 8 === 0 ? .7 : .3})" stroke-width="${i % 8 === 0 ? 1.6 : 1}"/>`; }
    const star = (r1, r2, rot, op) => `<polygon points="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => P(rot + i * 45, i % 2 ? r2 : r1).join(',')).join(' ')}" fill="rgba(255,255,255,${op})"/>`;
    const lt = [['N', 0], ['O', 90], ['S', 180], ['W', 270]].map(([t, a]) => { const [x, y] = P(a, 40); return `<text x="${x}" y="${(+y + 4.5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="${t === 'N' ? 700 : 500}" fill="${t === 'N' ? '#ffcf7a' : 'rgba(255,255,255,.75)'}">${t}</text>`; }).join('');
    const calm = v < 1, bf = [[1, 'Windstille'], [6, 'leiser Zug'], [12, 'leichte Brise'], [20, 'schwache Brise'], [29, 'mäßige Brise'], [39, 'frische Brise'], [50, 'starker Wind'], [62, 'steifer Wind'], [75, 'stürmischer Wind'], [89, 'Sturm'], [103, 'schwerer Sturm'], [118, 'orkanartiger Sturm'], [1e9, 'Orkan']].find(x => v < x[0])[1];
    const dir = b == null ? '' : ['Nord', 'Nordost', 'Ost', 'Südost', 'Süd', 'Südwest', 'West', 'Nordwest'][Math.round(b / 45) % 8], wa = calm ? 0 : Math.min(14, 2 + v / 4);
    const needle = calm || b == null ? '' : `<div class="nd" style="transform:rotate(${(b + 180) % 360}deg)"><div style="--wa:${wa.toFixed(1)}deg"><svg viewBox="0 0 130 130"><defs><linearGradient id="wrn" gradientUnits="userSpaceOnUse" x1="65" y1="108" x2="65" y2="30"><stop offset="0" stop-color="rgba(255,207,122,.15)"/><stop offset="1" stop-color="#ffcf7a"/></linearGradient></defs>
      <path d="M65 108L65 30" stroke="url(#wrn)" stroke-width="3" stroke-linecap="round"/><path d="M65 18L74 36L65 31L56 36Z" fill="#ffcf7a" style="filter:drop-shadow(0 0 4px rgba(255,190,90,.8))"/>
      <path d="M65 100L58 110M65 94L58 104M65 100L72 110M65 94L72 104" stroke="rgba(255,207,122,.55)" stroke-width="1.6" stroke-linecap="round"/></svg></div></div>`;
    return `<div class="ro"><svg viewBox="0 0 130 130"><circle cx="65" cy="65" r="62" fill="rgba(0,0,0,.18)" stroke="rgba(255,255,255,.18)"/>${tk}${star(30, 7, 0, .1)}${star(20, 5, 45, .07)}${lt}</svg>${needle}<svg viewBox="0 0 130 130"><circle cx="65" cy="65" r="5" fill="#1b1f2a" stroke="#ffcf7a" stroke-width="1.5"/></svg></div>
      <div class="rl"><b>${calm ? 'Windstill' : `${wcF(v, 0)} km/h${dir ? ' aus ' + dir : ''}`}</b><span>${calm ? '' : bf}${g != null && g >= 1 ? `${calm ? '' : ' · '}Böen ${wcF(g, 0)}` : ''}</span></div>`;
  }
  sunArc(SA, n) { // Sonnenbogen: Aufgang → Untergang, Sonne wandert mit
    if (!SA.next_rising || !SA.next_setting) return ''; let ri = new Date(SA.next_rising), se = new Date(SA.next_setting); if (ri > se) ri = new Date(ri - 864e5);
    const f = Math.max(0, Math.min(1, (n - ri) / (se - ri))), up = n >= ri && n <= se, B = (t, a, b, c2) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c2;
    const x = B(f, 58, 212, 366), y = B(f, 48, -30, 48), L = Math.round((se - ri) / 6e4), hm = (d) => d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    return `<svg class="xa" viewBox="0 0 424 58"><defs><linearGradient id="wsa" x1="0" x2="1"><stop offset="0" stop-color="#ffb36b"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#ff9a6b"/></linearGradient>
      <radialGradient id="wsg"><stop offset="0" stop-color="rgba(255,220,120,.8)"/><stop offset="1" stop-color="rgba(255,220,120,0)"/></radialGradient></defs>
      <line x1="44" y1="48" x2="380" y2="48" stroke="rgba(255,255,255,.22)" stroke-width="1"/>
      <path d="M58 48Q212 -30 366 48" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.5" stroke-dasharray="2 4"/>
      ${up ? `<path d="M58 48Q212 -30 366 48" fill="none" stroke="url(#wsa)" stroke-width="2.5" stroke-linecap="round" pathLength="100" stroke-dasharray="${(f * 100).toFixed(1)} 200"/>
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="url(#wsg)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" fill="#ffd45a" stroke="#fff3c4" stroke-width="1.5"/>` : ''}
      <text x="40" y="53" text-anchor="end" font-size="13" fill="rgba(255,255,255,.85)">${hm(ri)}</text><text x="384" y="53" font-size="13" fill="rgba(255,255,255,.85)">${hm(se)}</text>
      <text x="212" y="42" text-anchor="middle" font-size="12" fill="rgba(255,255,255,.6)">${up ? (() => { const m = Math.round((se - n) / 6e4); return 'noch ' + Math.floor(m / 60) + ' h ' + (m % 60) + ' min hell'; })() : Math.floor(L / 60) + ' h ' + (L % 60) + ' min Tageslicht'}</text></svg>`;
  }
  hourly(n) { // Temperaturkurve der nächsten 12 Stunden mit Regenbalken
    const H = (this._fh || []).filter(f => new Date(f.datetime) >= new Date(n - 36e5)).slice(0, 13); if (H.length < 4) return '';
    const T = H.map(f => f.temperature), mn = Math.min(...T), mx = Math.max(...T), sp = Math.max(2, mx - mn), X = (i) => 14 + i * 396 / (H.length - 1), Y = (t) => 40 - (t - mn) / sp * 24;
    const pts = H.map((f, i) => [X(i), Y(f.temperature)]); let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c2, e] = pts[i], m = (a + c2) / 2; d += `C${m.toFixed(1)} ${b.toFixed(1)} ${m.toFixed(1)} ${e.toFixed(1)} ${c2.toFixed(1)} ${e.toFixed(1)}`; }
    const rain = H.map((f, i) => f.precipitation > 0 ? `<rect x="${(X(i) - 5).toFixed(1)}" y="${(46 - Math.min(14, f.precipitation * 6)).toFixed(1)}" width="10" height="${Math.min(14, f.precipitation * 6).toFixed(1)}" rx="2" fill="rgba(120,180,255,.55)"/>` : '').join('');
    const lab = H.map((f, i) => i % 3 ? '' : `<circle cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="3" fill="#fff"/><text x="${pts[i][0].toFixed(1)}" y="${(pts[i][1] - 7).toFixed(1)}" text-anchor="middle" font-size="12" fill="#fff">${wcF(f.temperature, 0)}°</text>
      <text x="${pts[i][0].toFixed(1)}" y="58" text-anchor="middle" font-size="11" fill="rgba(255,255,255,.6)">${new Date(f.datetime).getHours()} Uhr</text>`).join('');
    return `<svg class="xa" viewBox="0 0 424 60"><defs><linearGradient id="whl" x1="0" x2="1"><stop offset="0" stop-color="#9fd0ff"/><stop offset="1" stop-color="#ffd08a"/></linearGradient>
      <linearGradient id="whf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,255,255,.18)"/><stop offset="1" stop-color="rgba(255,255,255,0)"/></linearGradient></defs>
      ${rain}<path d="${d}L${pts[pts.length - 1][0].toFixed(1)} 46L14 46Z" fill="url(#whf)"/><path d="${d}" fill="none" stroke="url(#whl)" stroke-width="2.5" stroke-linecap="round"/>${lab}</svg>`;
  }
  // ---------- Bildschirmschoner ----------
  ssArm() { clearTimeout(this._ssT); this._ssT = setTimeout(() => this.ssShow(), ((this.c && this.c.screensaver) || 120) * 1000); }
  ssShow() { if (!this.isConnected || !this._hass) return this.ssArm(); this._ssOn = true; this._ss.classList.add('on'); this.fcSub(); this._scene = ''; this.ssDraw(); clearInterval(this._ssI); this._ssI = setInterval(() => this.ssDraw(), 20000); }
  ssHide() { this._ssOn = false; clearInterval(this._ssI); this._ss.classList.remove('on'); this.ssArm(); }
  fcSub() { if (this.c.ss_extra === 'hourly' && !this._fhU && this.c.weather && this._hass.connection) { this._fhU = true;
      this._hass.connection.subscribeMessage((m) => { this._fh = m.forecast || []; if (this._ssOn) this.ssDraw(); }, { type: 'weather/subscribe_forecast', forecast_type: 'hourly', entity_id: this.c.weather }).then(u => { this._fhU = u; }).catch(() => { this._fhU = null; }); }
    if (this._fcU || !this.c.weather || !this._hass.connection) return; this._fcU = true;
    this._hass.connection.subscribeMessage((m) => { this._fc = m.forecast || []; if (this._ssOn) this.ssDraw(); }, { type: 'weather/subscribe_forecast', forecast_type: 'daily', entity_id: this.c.weather }).then(u => { this._fcU = u; }).catch(() => { this._fcU = null; }); }
  scene(st, t, day, tw) { // Hintergrund + Effekte; nur neu bauen, wenn sich die Szene ändert
    const mp = (this.s(this.c.moon || 'sensor.moon_phase') || {}).state, key = `${st}|${day}|${t != null && t <= 0}|${tw}|${mp}`; if (key === this._scene) return null; this._scene = key;
    const frost = t != null && t <= 0, wet = /rain|pouring|lightning|hail/.test(st), snow = /snow/.test(st), cloudy = /cloudy|fog|rain|pouring|snow|lightning|hail|exceptional/.test(st), clear = !cloudy;
    const bg = tw === 'dawn' ? 'linear-gradient(180deg,#2b3a6b 0%,#8a5a8c 55%,#f29a6b 100%)'
      : !day ? (clear ? 'linear-gradient(180deg,#04050a 0%,#080b16 55%,#10142a 100%)' : 'linear-gradient(180deg,#07080c 0%,#0e1118 60%,#161a24 100%)')
      : clear ? 'linear-gradient(180deg,#2f7fd6 0%,#5aa6ea 55%,#9fd0f5 100%)' : wet ? 'linear-gradient(180deg,#3c4655 0%,#56606e 60%,#6f7783 100%)' : snow ? 'linear-gradient(180deg,#6f8297 0%,#9aaabb 60%,#c9d3de 100%)' : 'linear-gradient(180deg,#5d7895 0%,#86a0b8 60%,#b2c3d2 100%)';
    let fx = '';
    if (!day || tw === 'dawn') { const X = wcR(60, 8, 456, 1), Y = wcR(60, 6, 330, 2), O = wcR(60, .25, .9, 3), D = wcR(60, 0, 3, 4);
      const ro = this.c.ss_extra === 'rose', free = (x, y) => !((x < 300 && y < 125) || (x < 330 && y > 135 && y < 335) || (x > 300 && x < 440 && y > 20 && y < 140) || (ro && x > 290 && y > 140)); // nicht über Uhr, Temperatur, Mond
      const I = X.map((x, i) => i).filter(i => free(X[i], Y[i])).slice(0, 26);
      fx += I.map(i => [X[i], i]).map(([x, i]) => `<i class="st${frost && i % 3 === 0 ? ' tw' : ''}${frost && i % 7 === 0 ? ' x tw' : ''}" style="left:${x.toFixed(0)}px;top:${Y[i].toFixed(0)}px;opacity:${clear ? O[i].toFixed(2) : (O[i] * .3).toFixed(2)};animation-delay:${D[i].toFixed(1)}s"></i>`).join('');
      if (clear || /partly/.test(st)) fx += `<div class="moon">${wcMoon(mp)}</div>`; }
    else if (clear || /partly/.test(st)) fx += '<div class="ray"></div><div class="sun"></div>';
    if (cloudy) { const k = day ? (wet ? 'd' : '') : 'n'; fx += `<div class="cl mv ${k}" style="right:-40px;top:70px;transform:scale(1.1)"></div><div class="cl mv ${k}" style="left:-80px;top:120px;opacity:.8;animation-duration:120s"></div>${/partly/.test(st) ? '' : `<div class="cl mv ${k}" style="left:160px;top:24px;opacity:.7;animation-duration:150s"></div>`}`; }
    if (/fog/.test(st)) fx += [90, 200, 310].map((y, i) => `<div class="fog" style="top:${y}px;animation-duration:${50 + i * 15}s"></div>`).join('');
    if (wet) { const X = wcR(26, 0, 464, 5), D = wcR(26, 0, 1.1, 6); fx += X.map((x, i) => `<i class="dr" style="left:${x.toFixed(0)}px;animation-delay:${D[i].toFixed(2)}s"></i>`).join(''); }
    if (snow) { const X = wcR(24, -20, 440, 7), D = wcR(24, 0, 9, 8), Z = wcR(24, 3, 8, 9); fx += X.map((x, i) => `<i class="fl" style="left:${x.toFixed(0)}px;width:${Z[i].toFixed(0)}px;height:${Z[i].toFixed(0)}px;animation-delay:-${D[i].toFixed(1)}s;animation-duration:${(7 + Z[i]).toFixed(0)}s"></i>`).join(''); }
    return `<div class="bg" style="background:${bg}"></div><div class="fx">${fx}</div>`;
  }
  ssDraw() {
    const c = this.c, n = new Date(), ws = this.s(c.weather), st = ws ? ws.state : 'cloudy', sun = this.s('sun.sun'), el = sun ? sun.attributes.elevation : null;
    const day = sun ? sun.state === 'above_horizon' : n.getHours() >= 8 && n.getHours() < 16, tw = el != null && el > -6 && el < 4 ? 'dawn' : '';
    const t = this.n(c.outdoor) != null ? this.n(c.outdoor) : ws && ws.attributes.temperature, W = c.weather_sensors || {}, h = n.getHours();
    const cond = WC_WX[st] || [st, 'mdi:weather-cloudy'], frost = t != null && t <= 0;
    const fc = (this._fc || []), d0 = new Date(); d0.setHours(23, 59, 0, 0);
    const today = fc.find(f => new Date(f.datetime) <= d0), hi = this.n(W.max) != null && !today ? this.n(W.max) : today && today.temperature, lo = this.n(W.min) != null && !today ? this.n(W.min) : today && today.templow;
    const nx = fc.filter(f => new Date(f.datetime) > d0).slice(0, 3);
    const wind = this.n(W.wind), hum = this.n(W.humidity), wa = (this.s(c.warning) || {}).attributes || {}, wb = this.n(W.wind_bearing), pr = this.n(W.pressure), pt = this.n(W.pressure_trend), rd = this.n(W.rain_day);
    const hm = (x) => x ? new Date(x).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : null, SA = sun ? sun.attributes : {};
    const chips = [SA.next_rising ? `<span><ha-icon icon="mdi:weather-sunset-up"></ha-icon>${hm(SA.next_rising)}<ha-icon icon="mdi:weather-sunset-down"></ha-icon>${hm(SA.next_setting)}</span>` : '',
      pr != null ? `<span><ha-icon icon="mdi:gauge"></ha-icon>${Math.round(pr)} hPa ${pt == null ? '' : pt > .5 ? '↗' : pt < -.5 ? '↘' : '→'}</span>` : '',
      rd != null ? `<span><ha-icon icon="mdi:water"></ha-icon>${wcF(rd, 1)} mm</span>` : ''].filter(Boolean).join('');
    const sc = this.scene(st, t, day, tw); if (sc != null) { this._ss.innerHTML = `${sc}<div class="wrap"></div>`; }
    this._ss.classList.toggle('dim', h >= 23 || h < 5);
    const ex = [hi != null || lo != null ? `↑ ${wcF(hi, 0)}°  ↓ ${wcF(lo, 0)}°` : '', wind != null && c.ss_extra !== 'rose' ? `Wind ${wcF(wind, 0)} km/h${wb != null && wind >= 1 ? ' ' + ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'][Math.round(wb / 45) % 8] : ''}` : '', hum != null ? `${wcF(hum, 0)} % Feuchte` : ''].filter(Boolean).join('  ·  ');
    this._ss.querySelector('.wrap').innerHTML = `<div class="tm">${n.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</div><div class="dt">${n.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
      <div class="now"><b>${wcF(t)}<small>°</small></b><span>${wcE(cond[0])}${frost ? ' · Frost' : ''}</span>${ex ? `<em>${ex}</em>` : ''}</div>
      ${+wa.warning_count > 0 ? '' : c.ss_extra === 'rose' ? this.rose(wind, wb, this.n(W.gust)) : c.ss_extra === 'sun' ? this.sunArc(SA, n) : c.ss_extra === 'hourly' ? this.hourly(n) : chips ? `<div class="ch">${chips}</div>` : ''}
      ${+wa.warning_count > 0 ? `<div class="wn" style="background:${wcE(wa.warning_1_color || '#ffeb3b')}"><ha-icon icon="mdi:alert"></ha-icon>${wcE(wa.warning_1_headline || wa.warning_1_name || 'Wetterwarnung')}</div>` : ''}
      ${nx.length ? `<div class="fc">${nx.map(f => { const d = new Date(f.datetime), w = WC_WX[f.condition] || ['', 'mdi:weather-cloudy']; return `<div><b>${d.toLocaleDateString('de-DE', { weekday: 'short' })}</b><ha-icon icon="${w[1] === 'mdi:weather-night' ? 'mdi:weather-sunny' : w[1]}"></ha-icon><span>${wcF(f.temperature, 0)}°<i>${wcF(f.templow, 0)}°</i></span></div>`; }).join('')}</div>` : ''}`;
  }
}
if (!customElements.get('wand-card')) customElements.define('wand-card', WandCard);
window.customCards = window.customCards || []; window.customCards.push({ type: 'wand-card', name: 'Wand-Karte', description: 'Raumkarte mit Wetter-Bildschirmschoner für Shelly Wall Displays' });
