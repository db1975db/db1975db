// Bewässerungs-Karte v1.1.0 (dunkelgrau, Minuten groß in der Kachelmitte, Regenbalken + Wochenübersicht links, Empfehlung farbig mit Hinweis) – große Zonen-Kacheln (Start/Stopp, Laufzeit, Woche, Automatik), links Empfehlung + Wetter; Start schaltet die Handbewässerung der Zone, die bestehende Automation stoppt nach der eingestellten Dauer
(() => {
const E = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const I = (i, s = 20) => `<ha-icon icon="${i}" style="--mdc-icon-size:${s}px;width:${s}px;height:${s}px;display:inline-flex"></ha-icon>`;
const F = (v, d = 1) => v == null || isNaN(v) ? '–' : Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const CSS = `:host{display:block}*{box-sizing:border-box}
.bw{display:grid;grid-template-columns:280px 1fr;gap:12px;padding:12px 14px;height:100vh;color:#eef1f6;font-family:inherit;background:#111317}
.side{border-radius:18px;overflow:hidden;background:#1b1e24;display:flex;flex-direction:column;min-height:0}
.ban{height:150px;flex:none;position:relative;background:#2c4a32 center/cover no-repeat;padding:12px 14px;display:flex;flex-direction:column}
.ban:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,#1b1e24 0%,rgba(27,30,36,.55) 45%,rgba(27,30,36,.1))}.ban>*{position:relative;z-index:1}
.bk{display:flex;gap:8px;flex-wrap:wrap}.pill{display:flex;align-items:center;gap:4px;font-size:13px;font-weight:600;padding:7px 12px 7px 9px;border-radius:999px;background:rgba(0,0,0,.38);color:#fff;border:0;cursor:pointer;font-family:inherit}
.ban h1{margin:auto 0 0;font-size:25px;font-weight:700;display:flex;align-items:center;gap:8px}
.sb{padding:4px 14px 14px;display:flex;flex-direction:column;gap:10px;overflow:auto}
.card{background:rgba(255,255,255,.06);border-radius:14px;padding:11px 13px}
.k{font-size:12px;color:#9aa3b2;text-transform:uppercase;letter-spacing:1px}.big{font-size:26px;font-weight:700;margin-top:2px;color:#ffcf7a}.big.ok{color:#8fe3a8}.big.stop{color:#ff8f80}.card.rec{border-left:4px solid #ffcf7a}.card.rec.ok{border-left-color:#8fe3a8}.card.rec.stop{border-left-color:#ff8f80}
.hint{font-size:13px;color:#c3c9d3;margin-top:2px}
.row{display:flex;justify-content:space-between;gap:8px;font-size:14px;padding:4px 0;color:#d8dce3}.row b{font-weight:600;text-align:right}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#8fd19e;margin-right:6px}
.zg{display:grid;grid-template-columns:repeat(var(--zc,4),minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:12px;min-height:0}
.z{border-radius:18px;background:#1f232a;border:1px solid rgba(255,255,255,.07);padding:13px 14px;display:flex;flex-direction:column;position:relative;overflow:hidden;min-height:0}
.n{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:700;min-width:0}.n span.t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.n span.t.lg{font-size:14px;letter-spacing:-.2px}
.ib{width:36px;height:36px;flex:none;border-radius:12px;display:grid;place-items:center;background:rgba(120,200,140,.14);color:#8fd19e}
.au{margin-left:auto;flex:none;width:10px;height:10px;border-radius:50%;background:#8fd19e;box-shadow:0 0 7px #8fd19e}
.i{font-size:13px;color:#9aa3b2;display:flex;flex-direction:column;gap:3px}.i span{display:flex;align-items:center;gap:5px}
.ft{display:flex;align-items:center;margin-top:10px;gap:8px}
.go{margin-left:auto;flex:none;height:40px;padding:0 14px 0 10px;border-radius:999px;display:flex;align-items:center;gap:4px;background:#2f6fd0;color:#fff;font-size:15px;font-weight:700;border:0;cursor:pointer;font-family:inherit}
.mid{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}.dur{font-size:44px;font-weight:300;line-height:1;background:none;border:0;color:inherit;padding:0;cursor:pointer;font-family:inherit;text-align:left}.dur small{font-size:16px;color:#9aa3b2;margin-left:4px}.sub{font-size:12px;color:#8a93a2;margin-top:3px}.ft .i{flex:1;min-width:0}.ft .i{gap:0}.ft .i span{white-space:nowrap;font-size:13px;color:#c3c9d3}.ft .i span.wl{font-size:11px;color:#7d8696;padding-left:19px}
.z.run{background:linear-gradient(160deg,#1d6fc2,#13508f);border-color:#7cc0ff;box-shadow:0 0 0 2px rgba(124,192,255,.35),0 10px 26px rgba(20,90,180,.45)}
.z.run .ib{background:rgba(255,255,255,.2);color:#fff}.z.run .i{color:#e3efff}.z.run .go{background:#fff;color:#13508f}
.rl{font-size:17px;font-weight:700;color:#fff}
.bar{height:6px;border-radius:3px;background:rgba(255,255,255,.25);overflow:hidden;margin-top:8px}.bar i{display:block;height:100%;background:#fff}
.z.pu .ib{background:rgba(120,170,255,.14);color:#9cc0ff}.z.pu .go{background:rgba(255,255,255,.12)}.z.pu.run{background:linear-gradient(160deg,#2a5aa8,#1d3f7a)}.z.run .sub{color:#d6e8ff}
.rb{display:flex;align-items:flex-end;gap:1px;height:38px;margin-top:8px}.rb i{flex:1;background:#4c8fe0;border-radius:1px;min-height:2px;opacity:.9}.rb i.z0{background:rgba(255,255,255,.12)}.ax{display:flex;justify-content:space-between;font-size:11px;color:#7d8696;margin-top:3px}
.wk{display:flex;align-items:center;gap:6px;font-size:13px;color:#c3c9d3;padding:2px 0}.wk span{width:92px;flex:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wk em{flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}.wk em i{display:block;height:100%;background:#8fd19e}.wk b{width:52px;text-align:right;font-weight:600}
.z.off .ib{opacity:.6}
@media (max-width:900px){.dur{font-size:30px!important}.bw{grid-template-columns:1fr;height:auto}.ban{height:120px}.zg{--zc:2 !important;grid-auto-rows:minmax(150px,auto)}.go{height:38px;padding:0 12px 0 9px;font-size:14px}.n{font-size:15px}}`;
class BewaesserungCard extends HTMLElement {
  setConfig(c) {
    if (!c || !Array.isArray(c.zones)) throw new Error('zones fehlt');
    this.c = c; this.Z = c.zones.map(z => { const id = z.id; return { name: z.name || id, icon: z.icon || 'mdi:sprinkler-variant',
      sw: z.switch || `switch.${id}_manuelle_bewasserung`, run: z.running || `binary_sensor.${id}_bewasserung`, rest: z.remaining || `sensor.${id}_verbleibende_bewasserungszeit`,
      auto: z.auto || `switch.${id}_automatische_bewasserung`, dur: z.duration || `input_number.zone_dauer_${id}`, week: z.week || `sensor.${id}_woche_gelaufen` }; });
    this._k = null; if (this.root) this.render();
  }
  set hass(h) { this._h = h; if (!this.root) { this.root = this.attachShadow({ mode: 'open' }); this.root.addEventListener('click', e => this.click(e)); }
    const c = this.c, ids = [c.recommendation, c.temperature, c.humidity, c.rain, c.rain_trend, c.rain_start, c.connectivity, c.pump && c.pump.entity, c.pump && c.pump.power, ...this.Z.flatMap(z => [z.sw, z.run, z.rest, z.auto, z.dur, z.week])];
    const k = ids.map(e => { const s = e && h.states[e]; return s ? s.state : '-'; }).join('|') + ((h.areas || {})[c.area || 'garden'] || {}).picture;
    if (k !== this._k) { this._k = k; this.render(); } }
  getCardSize() { return 12; }
  s(e) { return e ? this._h.states[e] : null; }
  n(e) { const s = this.s(e); const v = s ? parseFloat(s.state) : NaN; return isNaN(v) ? null : v; }
  on(e) { const s = this.s(e); return !!s && s.state === 'on'; }
  call(d, sv, data) { this._h.callService(d, sv, data); }
  more(e) { this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: e } })); }
  nav(p) { history.pushState(null, '', p); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
  click(ev) { const t = ev.target.closest('[data-a]'); if (!t) return; const a = t.dataset.a, e = t.dataset.e;
    if (a === 'toggle') this.call('homeassistant', this.on(e) ? 'turn_off' : 'turn_on', { entity_id: e });
    else if (a === 'more') this.more(e); else if (a === 'nav') this.nav(t.dataset.p); }
  path(p) { return !p ? '' : p.startsWith('/') ? p : `${this.c.base_path || ''}/${p}`; }
  zone(z) {
    const run = this.on(z.sw) || this.on(z.run), dur = this.n(z.dur), rest = this.n(z.rest), wk = this.n(z.week), au = this.on(z.auto);
    const wmin = wk == null ? null : Math.round(wk * 60);
    const lg = z.name.length > 10 ? ' lg' : '';
    const durB = `<button class="dur" data-a="more" data-e="${z.dur}">${dur != null ? F(dur, 0) : '–'}<small>Min.</small></button>`;
    let body;
    if (run) { const pc = dur && rest != null ? Math.max(0, Math.min(100, 100 - rest / dur * 100)) : 0;
      body = `<div class="mid"><div class="dur" style="cursor:default">${rest != null ? F(rest, 0) : '–'}<small>Min. übrig</small></div><div class="sub">von ${dur != null ? F(dur, 0) : '–'} Min. · läuft</div><div class="bar"><i style="width:${pc}%"></i></div></div>
        <div class="ft"><div class="i"></div><button class="go" data-a="toggle" data-e="${z.sw}">${I('mdi:stop', 20)}Stopp</button></div>`; }
    else body = `<div class="mid">${durB}<div class="sub">pro Start${au ? '' : ' · Automatik aus'}</div></div>
        <div class="ft"><div class="i">${wmin != null ? `<span>${I('mdi:calendar-clock', 14)}${wmin} Min.</span><span class="wl">Woche</span>` : ''}</div><button class="go" data-a="toggle" data-e="${z.sw}">${I('mdi:play', 20)}Start</button></div>`;
    return `<div class="z${run ? ' run' : ''}${au ? '' : ' off'}"><div class="n"><div class="ib">${I(z.icon, 22)}</div><span class="t${lg}">${E(z.name)}</span>${au && !run ? '<i class="au" title="Automatik an"></i>' : ''}</div>${body}</div>`;
  }
  render() {
    if (!this._h || !this.root) return; const c = this.c, Z = this.Z, h = this._h;
    const pic = c.picture || ((h.areas || {})[c.area || 'garden'] || {}).picture;
    const rec = this.s(c.recommendation), rs = rec ? rec.state : '', rcl = /pausier|aussetz|stop|kein/i.test(rs) ? 'stop' : /normal|gie(ß|ss)en|voll/i.test(rs) ? 'ok' : '', rh = c.recommendation_hint || (rcl === 'stop' ? 'Automatik setzt aus' : rcl === 'ok' ? 'normale Laufzeiten' : /reduz/i.test(rs) ? 'kürzere Laufzeiten' : '');
    const t = this.n(c.temperature), hu = this.n(c.humidity), rain = this.n(c.rain), con = this.s(c.connectivity);
    const autoN = Z.filter(z => this.on(z.auto)).length, runN = Z.filter(z => this.on(z.sw) || this.on(z.run)).length;
    const P = c.pump, pOn = P && this.on(P.entity), pw = P && this.n(P.power);
    const pump = P ? `<div class="z pu${pOn ? ' run' : ''}"><div class="n"><div class="ib">${I(P.icon || 'mdi:water-pump', 22)}</div><span class="t${(P.name || '').length > 10 ? ' lg' : ''}">${E(P.name || 'Pumpe')}</span></div>
      <div class="mid"><div class="dur" style="cursor:default">${pw != null ? F(pw, 0) : '–'}<small>W</small></div><div class="sub">${pOn ? 'eingeschaltet' : 'ausgeschaltet'}</div></div>
      <div class="ft"><div class="i"></div><button class="go" data-a="toggle" data-e="${P.entity}">${I('mdi:power', 20)}${pOn ? 'Aus' : 'Ein'}</button></div></div>` : '';
    const tr = String((this.s(c.rain_trend) || {}).state || ''), rst = this.n(c.rain_start);
    const rainC = c.rain || c.rain_trend ? `<div class="card"><div class="row" style="padding:0"><span>Regen nächste Stunde</span><b>${rain != null ? F(rain, 1) + ' mm' : '–'}</b></div>
      ${/^[0-9]{2,}$/.test(tr) ? `<div class="rb">${[...tr].map(d => `<i class="${d === '0' ? 'z0' : ''}" style="height:${d === '0' ? 2 : 4 + d * 3.8}px"></i>`).join('')}</div><div class="ax"><span>jetzt</span><span>+30</span><span>+60 Min.</span></div>` : ''}
      <div class="hint">${rst != null && rst >= 0 ? `Regen in ${F(rst, 0)} Min.` : 'kein Regen erwartet'}</div></div>` : '';
    const wk = Z.map(z => ({ n: z.name, m: Math.round((this.n(z.week) || 0) * 60) })), wsum = wk.reduce((a, b) => a + b.m, 0), wmax = Math.max(1, ...wk.map(w => w.m));
    const weekC = `<div class="card"><div class="row" style="padding:0 0 4px"><span>Diese Woche gesamt</span><b>${wsum} Min.</b></div>${wsum ? wk.filter(w => w.m).sort((a, b) => b.m - a.m).slice(0, 5).map(w => `<div class="wk"><span>${E(w.n)}</span><em><i style="width:${w.m / wmax * 100}%"></i></em><b>${w.m} Min.</b></div>`).join('') : '<div class="hint">noch keine Zone gelaufen</div>'}</div>`;
    const n = Z.length + (P ? 1 : 0), cols = n <= 4 ? n : n <= 9 ? 3 : 4;
    const back = c.back ? `<button class="pill" data-a="nav" data-p="${E(this.path(c.back))}">${I('mdi:chevron-left', 16)}${E(c.back_label || 'Zurück')}</button>` : '';
    const link = c.link ? `<button class="pill" data-a="nav" data-p="${E(this.path(c.link.path))}">${I(c.link.icon || 'mdi:calendar-clock', 15)}${E(c.link.label || 'Zeitpläne')}</button>` : '';
    this.root.innerHTML = `<style>${CSS}</style><div class="bw"><div class="side">
      <div class="ban" ${pic ? `style="background-image:url('${E(pic)}')"` : ''}><div class="bk">${back}${link}</div><h1>${I(c.icon || 'mdi:sprinkler-variant', 26)}${E(c.name || 'Bewässerung')}</h1></div>
      <div class="sb">${rec ? `<div class="card rec ${rcl}"><div class="k">Empfehlung heute</div><div class="big ${rcl}">${E(rs.charAt(0).toUpperCase() + rs.slice(1))}</div>${rh ? `<div class="hint">${E(rh)}</div>` : ''}</div>` : ''}
      <div class="card">${runN ? `<div class="row"><span>Läuft gerade</span><b style="color:#9cd0ff">${runN} ${runN === 1 ? 'Zone' : 'Zonen'}</b></div>` : ''}
        ${t != null ? `<div class="row"><span>Außen</span><b>${F(t)} °C${hu != null ? ` · ${F(hu, 0)} %` : ''}</b></div>` : ''}
                <div class="row"><span><i class="dot"></i>Automatik an</span><b>${autoN} von ${Z.length} Zonen</b></div>
        ${con ? `<div class="row"><span>${E(c.connectivity_name || 'Steuerung')}</span><b style="color:${con.state === 'on' ? '#8fe3a8' : '#ff9a8a'}">${con.state === 'on' ? 'verbunden' : 'getrennt'}</b></div>` : ''}</div>${rainC}${weekC}
      </div></div><div class="zg" style="--zc:${cols}">${pump}${Z.map(z => this.zone(z)).join('')}</div></div>`;
  }
}
if (!customElements.get('bewaesserung-card')) customElements.define('bewaesserung-card', BewaesserungCard);
window.customCards = window.customCards || []; window.customCards.push({ type: 'bewaesserung-card', name: 'Bewässerung', description: 'Große Zonen-Kacheln für Hydrawise' });
})();
