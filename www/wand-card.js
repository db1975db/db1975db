// wand-card – schlanke Raumkarte + Bildschirmschoner für Shelly Wall Displays (464×459, Android-7-WebView)
// Bewusst ohne Blur/Animationen; rendert nur neu, wenn sich eine beobachtete Entität ändert.
const WC_WX = { 'clear-night': 'mdi:weather-night', sunny: 'mdi:weather-sunny', partlycloudy: 'mdi:weather-partly-cloudy', cloudy: 'mdi:weather-cloudy', fog: 'mdi:weather-fog', rainy: 'mdi:weather-rainy', pouring: 'mdi:weather-pouring', snowy: 'mdi:weather-snowy', 'snowy-rainy': 'mdi:weather-snowy-rainy', hail: 'mdi:weather-hail', lightning: 'mdi:weather-lightning', 'lightning-rainy': 'mdi:weather-lightning-rainy', windy: 'mdi:weather-windy', 'windy-variant': 'mdi:weather-windy-variant', exceptional: 'mdi:alert-circle-outline' };
const wcF = (x, d = 1) => x == null || isNaN(x) ? '–' : Number(x).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const wcE = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

class WandCard extends HTMLElement {
  setConfig(c) { if (!c || !c.climate) throw new Error('wand-card: climate fehlt'); this.c = c; this._sig = ''; }
  getCardSize() { return 6; }
  set hass(h) {
    this._hass = h; const c = this.c, ids = [c.climate, c.outdoor, c.weather, c.humidity, 'sun.sun', ...(c.lights || []).flatMap(l => [l.entity, ...(l.bulbs || [])]), ...(c.covers || []).map(v => v.entity)].filter(Boolean);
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
.w{box-sizing:border-box;min-height:100vh;height:100%;padding:12px 14px;background:radial-gradient(120% 90% at 20% 0%,#1d2a4a 0%,#0b1020 60%,#07090f 100%);color:#e9edf3;font-family:Roboto,system-ui,sans-serif;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.top{display:flex;align-items:center;gap:14px}
.ring{position:relative;width:128px;height:128px;flex:none}.ring svg{position:absolute;inset:0;width:100%;height:100%}
.ring .v{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.ring .v b{font-size:34px;font-weight:300;letter-spacing:-.02em}.ring .v b small{font-size:16px}.ring .v span{font-size:13px;color:#ffb27a;font-weight:600;margin-top:2px}
.ttl{flex:1;min-width:0}.ttl h1{margin:0;font-size:24px;font-weight:600}.ttl .s{font-size:13px;color:#9aa6bb;margin-top:2px}
.ctl{display:flex;gap:8px;margin-top:10px}.ctl div{width:52px;height:42px;border-radius:14px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:300;cursor:pointer}
.ctl div:active,.l:active,.cv span:active{background:rgba(255,255,255,.16)}
.ctl .t{width:auto;padding:0 12px;font-size:14px;font-weight:600;color:#9aa6bb;cursor:default;background:rgba(255,255,255,.05)}.ctl .t.h{color:#ffb27a;background:rgba(255,140,60,.12)}
.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.l{height:82px;box-sizing:border-box;border-radius:20px;padding:10px 12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.06);cursor:pointer;overflow:hidden}
.l.on{background:linear-gradient(135deg,rgba(255,190,110,.20),rgba(255,140,60,.06));border-color:rgba(255,190,110,.35)}
.l .n{font-size:15px;font-weight:600;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.l .st{font-size:12px;color:#9aa6bb}.l.on .st{color:#ffd8a8}
.dots{display:flex;gap:6px;height:22px}.dot{width:22px;height:22px;border-radius:50%;background:#3a4152}
.l ha-icon{--mdc-icon-size:24px;color:#6b7487;height:22px;display:block}.l.on ha-icon{color:#ffc36b;filter:drop-shadow(0 0 6px rgba(255,180,90,.7))}
.cv{height:64px;box-sizing:border-box;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.06);padding:9px 12px;position:relative;overflow:hidden}
.cv .fill{position:absolute;left:0;right:0;top:0;background:rgba(120,160,255,.14)}
.cv .n{position:relative;font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:56%}.cv .st{position:relative;font-size:12px;color:#9aa6bb}
.cv .b{position:absolute;right:9px;top:13px;display:flex;gap:6px}.cv .b span{width:34px;height:34px;border-radius:10px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;cursor:pointer}.cv .b ha-icon{--mdc-icon-size:20px}
.ss{position:fixed;inset:0;z-index:99;display:none;overflow:hidden;color:#e9edf3;font-family:Roboto,system-ui,sans-serif;background:radial-gradient(90% 70% at 50% 110%,#2a1b4a 0%,#0c0f22 55%,#03040a 100%)}
.ss.on{display:block}.ss.day{background:radial-gradient(90% 70% at 50% 110%,#2c5a8c 0%,#15294a 55%,#0a1222 100%)}
.ss i.st{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;opacity:.45}.ss.day i.st{display:none}
.ss svg{position:absolute;top:calc(50% - 186px);left:50%;margin-left:-150px;width:300px;height:300px}
.ss .c{position:absolute;left:0;right:0;top:calc(50% - 36px);transform:translateY(-50%);display:flex;flex-direction:column;align-items:center}
.ss .tm{font-size:96px;font-weight:200;letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums}
.ss .dt{font-size:17px;color:#aab3c5;margin-top:6px}
.ss .in{margin-top:14px;display:flex;align-items:baseline;gap:8px}.ss .in b{font-size:22px;font-weight:500}.ss .in span{font-size:15px;color:#ffb27a}
.ss .bot{position:absolute;bottom:20px;left:22px;right:22px;display:flex;justify-content:space-between;align-items:center;font-size:15px;color:#aab3c5}
.ss .bot b{font-size:22px;color:#e9edf3;font-weight:500;margin-left:6px}.ss .bot ha-icon{--mdc-icon-size:24px;margin-right:6px;color:#ffd36b}
.ss.dim{filter:brightness(.6)}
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
    else if (a === 'up') this.call('cover', 'open_cover', { entity_id: id });
    else if (a === 'dn') this.call('cover', 'close_cover', { entity_id: id });
    else if (a === 'stop') this.call('cover', 'stop_cover', { entity_id: id });
    else if (a === 'tp' || a === 'tm') { const cl = this.s(this.c.climate); if (!cl) return; const A = cl.attributes, st = A.target_temp_step || 0.5;
      this._tgt = Math.min(A.max_temp || 30, Math.max(A.min_temp || 5, (this._tgt != null ? this._tgt : A.temperature) + (a === 'tp' ? st : -st)));
      this.draw(); clearTimeout(this._tt); this._tt = setTimeout(() => { this.call('climate', 'set_temperature', { entity_id: this.c.climate, temperature: this._tgt }); setTimeout(() => { this._tgt = null; }, 3000); }, 900); }
  }
  arc(R, cur, tgt, w, mw) { // 270°-Bogen, 15–28 °C
    const U = 2 * Math.PI * R, L = U * .75, p = (x) => Math.max(0, Math.min(1, ((x == null ? 15 : x) - 15) / 13)), cx = R + w;
    return `<defs><linearGradient id="wg"><stop offset="0" stop-color="#ff8a3d"/><stop offset="1" stop-color="#5aa9ff"/></linearGradient></defs>
      <circle cx="${cx}" cy="${cx}" r="${R}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${w}" stroke-dasharray="${L.toFixed(1)} ${U.toFixed(1)}" transform="rotate(135 ${cx} ${cx})" stroke-linecap="round"/>
      ${cur != null ? `<circle cx="${cx}" cy="${cx}" r="${R}" fill="none" stroke="url(#wg)" stroke-width="${w}" stroke-dasharray="${(L * p(cur)).toFixed(1)} ${U.toFixed(1)}" transform="rotate(135 ${cx} ${cx})" stroke-linecap="round"/>` : ''}
      ${tgt != null ? `<circle cx="${cx}" cy="${cx}" r="${R}" fill="none" stroke="#fff" stroke-width="${mw}" stroke-dasharray="2 ${(U - 2).toFixed(1)}" stroke-dashoffset="${(-(L * p(tgt)) + 1).toFixed(1)}" transform="rotate(135 ${cx} ${cx})"/>` : ''}`;
  }
  draw() {
    const c = this.c, cl = this.s(c.climate), A = cl ? cl.attributes : {}, cur = A.current_temperature, tgt = this._tgt != null ? this._tgt : A.temperature, heat = A.hvac_action === 'heating', off = cl && cl.state === 'off';
    const out = this.n(c.outdoor), hum = this.n(c.humidity) != null ? this.n(c.humidity) : A.current_humidity;
    const L = (c.lights || []).map(l => { const s = this.s(l.entity), on = s && s.state === 'on', br = s && s.attributes.brightness, nm = l.name || (s && s.attributes.friendly_name) || l.entity;
      const top = l.bulbs ? `<div class="dots">${l.bulbs.map(b => { const bs = this.s(b), rgb = bs && bs.state === 'on' && bs.attributes.rgb_color; return `<i class="dot" style="${rgb ? `background:rgb(${rgb});box-shadow:0 0 12px 2px rgba(${rgb},.75)` : ''}"></i>`; }).join('')}</div>` : `<ha-icon icon="${wcE(l.icon || 'mdi:lightbulb')}"></ha-icon>`;
      return `<div class="l ${on ? 'on' : ''}" data-act="tog" data-id="${wcE(l.entity)}" data-more="${wcE(l.entity)}">${top}<div class="n">${wcE(nm)}</div><div class="st">${!s || s.state === 'unavailable' ? 'nicht erreichbar' : on ? 'an' + (br ? ' · ' + Math.round(br / 2.55) + ' %' : '') : 'aus'}</div></div>`; }).join('');
    const V = (c.covers || []).map(v => { const s = this.s(v.entity), pos = s ? s.attributes.current_position : null, mv = s && /ing$/.test(s.state);
      const st = !s ? '–' : s.state === 'opening' ? 'fährt hoch' : s.state === 'closing' ? 'fährt runter' : pos == null ? (s.state === 'open' ? 'offen' : 'zu') : pos >= 99 ? 'offen' : pos <= 1 ? 'zu' : pos + ' % offen';
      return `<div class="cv" data-more="${wcE(v.entity)}"><div class="fill" style="height:${pos == null ? (s && s.state === 'closed' ? 100 : 0) : 100 - pos}%"></div><div class="n">${wcE(v.name || v.entity)}</div><div class="st">${st}</div>
        <div class="b"><span data-act="up" data-id="${wcE(v.entity)}"><ha-icon icon="mdi:arrow-up"></ha-icon></span>${mv ? `<span data-act="stop" data-id="${wcE(v.entity)}"><ha-icon icon="mdi:stop"></ha-icon></span>` : ''}<span data-act="dn" data-id="${wcE(v.entity)}"><ha-icon icon="mdi:arrow-down"></ha-icon></span></div></div>`; }).join('');
    this._w.innerHTML = `<div class="top"><div class="ring" data-more="${wcE(c.climate)}"><svg viewBox="0 0 128 128">${this.arc(55, cur, tgt, 9, 4)}</svg><div class="v"><b>${wcF(cur)}<small>°</small></b><span>${off ? 'Heizung aus' : 'Soll ' + wcF(tgt, tgt % 1 ? 1 : 0) + '°'}</span></div></div>
      <div class="ttl"><h1>${wcE(c.name || 'Raum')}</h1><div class="s">Außen ${wcF(out)} °C${hum != null ? ` · ${wcF(hum, 0)} % Luftfeuchte` : ''}</div>
      <div class="ctl"><div data-act="tm">−</div><div data-act="tp">+</div><div class="t ${heat ? 'h' : ''}">${off ? 'aus' : heat ? 'heizt' : 'Heizung ruht'}</div></div></div></div>
      <div class="g">${L}${V}</div>`;
  }
  ssArm() { clearTimeout(this._ssT); this._ssT = setTimeout(() => this.ssShow(), ((this.c && this.c.screensaver) || 120) * 1000); }
  ssShow() { if (!this.isConnected || !this._hass) return this.ssArm(); this._ssOn = true; this._ss.classList.add('on'); this.ssDraw(); clearInterval(this._ssI); this._ssI = setInterval(() => this.ssDraw(), 20000); }
  ssHide() { this._ssOn = false; clearInterval(this._ssI); this._ss.classList.remove('on'); this.ssArm(); }
  ssDraw() {
    const c = this.c, n = new Date(), cl = this.s(c.climate), A = cl ? cl.attributes : {}, sun = this.s('sun.sun'), day = sun ? sun.state === 'above_horizon' : n.getHours() >= 8 && n.getHours() < 17;
    const ws = this.s(c.weather), ic = ws ? WC_WX[ws.state] : null, out = this.n(c.outdoor) != null ? this.n(c.outdoor) : ws && ws.attributes.temperature, h = n.getHours();
    this._ss.classList.toggle('day', day); this._ss.classList.toggle('dim', h >= 22 || h < 6);
    if (!this._stars) this._stars = Array.from({ length: 9 }, () => `<i class="st" style="left:${Math.round(Math.random() * 440 + 10)}px;top:${Math.round(Math.random() * 420 + 10)}px;opacity:${(Math.random() * .4 + .15).toFixed(2)}"></i>`).join('');
    const heat = A.hvac_action === 'heating';
    this._ss.innerHTML = `${this._stars}<svg viewBox="0 0 288 288">${this.arc(138, A.current_temperature, A.temperature, 6, 12)}</svg>
      <div class="c"><div class="tm">${n.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</div><div class="dt">${n.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
      <div class="in"><b>${wcF(A.current_temperature)} °C</b><span>${cl && cl.state === 'off' ? 'Heizung aus' : `→ ${wcF(A.temperature, A.temperature % 1 ? 1 : 0)}°${heat ? ' · heizt' : ''}`}</span></div></div>
      <div class="bot"><div>${ic ? `<ha-icon icon="${ic}"></ha-icon>` : ''}Außen<b>${wcF(out)} °C</b></div><div>${wcE(c.name || '')}</div></div>`;
  }
}
if (!customElements.get('wand-card')) customElements.define('wand-card', WandCard);
window.customCards = window.customCards || []; window.customCards.push({ type: 'wand-card', name: 'Wand-Karte', description: 'Raumkarte mit Bildschirmschoner für Shelly Wall Displays' });
