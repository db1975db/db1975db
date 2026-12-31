// Raum-Zähler v1.0.0 (nur Tablet quer, rechte Kachel: Licht & Steckdosen als eine Reihe großer Kacheln; kompakt: heute + Kosten oben, Stundenverbrauch der letzten 24 h als Balken, Monat/Budget unten) – Erweiterung für raum-card (Tablet quer): Option `meters` zeigt Strom/Gas/Wasser als große Kacheln unter Licht & Steckdosen, `leaks` die Wassermelder als Zeile darüber
(() => {
const E = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const I = (i, s = 18) => `<ha-icon icon="${i}" style="--mdc-icon-size:${s}px;width:${s}px;height:${s}px"></ha-icon>`;
const F = (v, d = 1) => v == null || isNaN(v) ? '–' : Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const CSS = `.mzw{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}
.mzp .dvg{display:grid;grid-template-columns:repeat(var(--dvn,3),minmax(0,1fr));gap:10px}.mzp .dvg>.lights{display:contents}
.mzp .dvg .lt{min-height:96px;padding:12px 14px;border-radius:18px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:8px}.mzp .dvg .lt .ic{width:42px;height:42px;border-radius:13px}.mzp .dvg .lt .n{font-size:15.5px;font-weight:700}.mzp .dvg .lt .s{font-size:13px}
.mzw .mzl{display:flex;flex-wrap:wrap;gap:6px}
.mzw .lk{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;padding:5px 11px 5px 8px;border-radius:999px;background:rgba(27,175,122,.14);color:#7fe0b4;cursor:pointer}
.mzw .lk.wet{background:#e34948;color:#fff;animation:mzp 1.2s ease-in-out infinite}@keyframes mzp{50%{opacity:.6}}
.mzg{flex:1;min-height:0;display:grid;grid-template-columns:repeat(var(--mzn,3),minmax(0,1fr));gap:10px}
.mz{--mc:120,160,255;position:relative;overflow:hidden;border-radius:20px;padding:14px 16px;display:flex;flex-direction:column;min-height:0;cursor:pointer;border:1px solid rgba(var(--mc),.28);background:linear-gradient(160deg,rgba(var(--mc),.20),rgba(var(--mc),.05) 60%),var(--r-surface)}
.mz .h{display:flex;align-items:center;gap:9px;font-size:16px;font-weight:700}
.mz .ic{width:38px;height:38px;flex:none;border-radius:12px;display:grid;place-items:center;background:rgba(var(--mc),.22);color:rgb(var(--mc))}
.mz .lv{margin-left:auto;font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.08);color:var(--r-fg2);white-space:nowrap}
.mz .lv.on{background:rgb(var(--mc));color:#14110a}
.mz .m{display:flex;align-items:baseline;gap:10px;margin-top:10px;flex-wrap:wrap}.mz .ch{flex:1;min-height:40px;display:flex;flex-direction:column;margin-top:8px}.mz .bs{flex:1;min-height:0;display:flex;align-items:flex-end;gap:2px;border-bottom:1px solid rgba(255,255,255,.12)}.mz .bs i{flex:1;background:rgba(var(--mc),.75);border-radius:2px 2px 0 0;min-height:1px}.mz .bs i.nw{background:rgb(var(--mc))}.mz .ax{display:flex;justify-content:space-between;font-size:10.5px;color:var(--r-fg2);margin-top:3px}.mz .ax b{font-weight:600;color:var(--r-fg2)}.mz .ch .ms{margin:auto;font-size:12px;color:var(--r-fg2)}
.mz .v{font-size:40px;font-weight:300;line-height:1;white-space:nowrap}.mz .v small{font-size:15px;color:var(--r-fg2);margin-left:4px}
.mz .c{font-size:15px;font-weight:600;color:rgb(var(--mc))}.mz .k{font-size:11.5px;color:var(--r-fg2);margin-left:auto}
.mz .r{display:flex;justify-content:space-between;gap:8px;font-size:13px;color:var(--r-fg2);padding-top:4px}.mz .r b{color:var(--r-fg);font-weight:600}
.mz .bar{height:6px;border-radius:3px;background:rgba(255,255,255,.1);overflow:hidden;margin-top:6px}.mz .bar i{display:block;height:100%;background:rgb(var(--mc))}.mz .bar i.ov{background:#e34948}
.mz .f{font-size:11.5px;color:var(--r-fg2);margin-top:8px;opacity:.8}`;
const hex = h => { const m = /^#?([0-9a-f]{6})$/i.exec(h || ''); if (!m) return null; const n = parseInt(m[1], 16); return `${n >> 16},${(n >> 8) & 255},${n & 255}`; };
const DEF = { strom: ['mdi:lightning-bolt', '#f5b942'], gas: ['mdi:fire', '#ff8a5c'], wasser: ['mdi:water', '#5aa9ff'] };
const go = () => {
  const RC = customElements.get('raum-card');
  if (RC.prototype._mzp) return; RC.prototype._mzp = 1;
  const d0 = RC.prototype.dash, hd = Object.getOwnPropertyDescriptor(RC.prototype, 'hass'), h0 = hd.set;
  RC.prototype.dash = function () {
    d0.call(this); const c = this.c; if (!(c.meters && c.meters.length) && !(c.leaks && c.leaks.length)) return;
    const pn = this.root.querySelector('.pn'); if (!pn) return;
    const st = document.createElement('style'); st.textContent = CSS; this.root.appendChild(st);
    const w = document.createElement('div'); w.className = 'mzw';
    w.innerHTML = `<div class="ph">${I('mdi:meter-electric-outline', 18)}Verbrauch heute<span></span></div><div class="mzl"></div><div class="mzg" style="--mzn:${Math.max(1, (c.meters || []).length)}"></div>`;
    const lt = this.root.getElementById('lights'), sk = this.root.getElementById('sockets');
    if (lt || sk) { pn.classList.add('mzp'); const g = document.createElement('div'); g.className = 'dvg'; (lt || sk).before(g); [lt, sk].forEach(x => x && g.appendChild(x));
      g.style.setProperty('--dvn', Math.min(4, Math.max(1, (c.lights || []).length + (c.switches || []).length + (c.sockets || []).length)));
      const ph = pn.querySelector('.pcl>.ph'); if (ph && sk && lt && ph.childNodes[1] && ph.childNodes[1].nodeType === 3) ph.childNodes[1].textContent = 'Licht & Steckdosen'; }
    pn.appendChild(w); this._mzw = w; this._mzk = null;
    w.addEventListener('click', ev => { const t = ev.target.closest('[data-mz]'); if (t) this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: t.dataset.mz } })); });
    if (this._hass) this.mzR();
  };
  RC.prototype.mzR = function () {
    const w = this._mzw, h = this._hass; if (!w || !h) return; const c = this.c, S = e => e ? h.states[e] : null, N = e => { const s = S(e), v = s ? parseFloat(s.state) : NaN; return isNaN(v) ? null : v; }, U = (e, d = '') => ((S(e) || {}).attributes || {}).unit_of_measurement || d;
    const M = c.meters || [], L = c.leaks || [];
    const ids = [...L.map(l => l.entity), ...M.flatMap(m => [m.today, m.cost_today, m.cost_month, m.live, m.running, m.meter])];
    const key = ids.map(e => (S(e) || {}).state).join('|') + (this._mzSt || 0); if (key === this._mzk) return; this._mzk = key;
    if (!this._mzAt || Date.now() - this._mzAt > 10 * 60e3) this.mzLoad();
    w.querySelector('.mzl').innerHTML = L.map(l => { const wet = (S(l.entity) || {}).state === 'on'; return `<span class="lk${wet ? ' wet' : ''}" data-mz="${E(l.entity)}">${I(wet ? 'mdi:water-alert' : 'mdi:water-check', 15)}${E(l.name || 'Wassermelder')}: ${wet ? 'NASS!' : 'trocken'}</span>`; }).join('');
    w.querySelector('.mzl').hidden = !L.length;
    w.querySelector('.mzg').innerHTML = M.map(m => {
      const t = (m.type || '').toLowerCase(), df = DEF[t] || ['mdi:gauge', '#78a0ff'], col = hex(m.color || df[1]);
      const v = N(m.today), u = m.unit || U(m.today), dg = m.decimals != null ? m.decimals : (/^l$/i.test(u) ? 0 : /kwh/i.test(u) ? 1 : 2);
      const ct = N(m.cost_today), cm = N(m.cost_month), lv = N(m.live), lu = m.live_unit || U(m.live), run = m.running ? (S(m.running) || {}).state === 'on' : lv != null && lv > 0;
      const liv = m.live || m.running ? `<span class="lv${run ? ' on' : ''}">${lv != null ? `${F(lv, (/W$/.test(lu) && !/kW/.test(lu)) || /^L\//i.test(lu) ? 0 : 2)} ${E(lu)}` : run ? 'läuft' : 'steht'}</span>` : '';
      const bud = m.budget, pc = bud && cm != null ? cm / bud * 100 : null;
      const mt = N(m.meter), mu = U(m.meter);
      return `<div class="mz" style="--mc:${col}" data-mz="${E(m.today)}"><div class="h"><div class="ic">${I(m.icon || df[0], 22)}</div>${E(m.name || t)}${liv}</div>
        <div class="m"><div class="v">${F(v, dg)}<small>${E(u)}</small></div>${ct != null ? `<div class="c">${F(ct, 2)} €</div>` : ''}<div class="k">heute</div></div>${this.mzCh(m)}
        ${cm != null ? `<div class="r"><span>Monat</span><b>${F(cm, 2)} €${bud ? ` <span style="font-weight:400;color:var(--r-fg2)">von ${F(bud, 0)} €</span>` : ''}</b></div>${pc != null ? `<div class="bar"><i class="${pc > 100 ? 'ov' : ''}" style="width:${Math.min(100, pc)}%"></i></div>` : ''}` : ''}
        ${mt != null ? `<div class="f">Zählerstand ${F(mt, /kwh/i.test(mu) ? 0 : 2)} ${E(mu)}</div>` : ''}</div>`;
    }).join('');
  };
  // Stundenverbrauch der letzten 24 h aus den Langzeitstatistiken des Zählerstands (`meter`, Änderung je Stunde)
  RC.prototype.mzLoad = function () {
    this._mzAt = Date.now(); const ids = (this.c.meters || []).map(m => m.meter).filter(Boolean); if (!ids.length || !this._hass.callWS) return;
    const st = new Date(Date.now() - 24 * 3600e3); st.setMinutes(0, 0, 0);
    this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: st.toISOString(), period: 'hour', statistic_ids: ids, types: ['change'] })
      .then(r => { this._mzS = r || {}; this._mzSt = Date.now(); this._mzk = null; this.mzR(); }).catch(() => { this._mzS = {}; });
  };
  RC.prototype.mzCh = function (m) {
    const a = ((this._mzS || {})[m.meter] || []).slice(-24);
    if (!this._mzS) return '<div class="ch"><div class="ms">Lade Verlauf …</div></div>';
    if (!a.length) return '<div class="ch"><div class="ms">kein Verlauf</div></div>';
    const v = a.map(x => Math.max(0, +x.change || 0)), mx = Math.max(...v) || 1, f = m.chart_factor || 1, cu = m.chart_unit || '';
    const lab = t => new Date(typeof t === 'number' ? t : t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    return `<div class="ch"><div class="bs">${v.map((x, i) => `<i class="${i === v.length - 1 ? 'nw' : ''}" style="height:${Math.max(1, x / mx * 100)}%" title="${F(x * f, 2)} ${E(cu)}"></i>`).join('')}</div><div class="ax"><span>${lab(a[0].start)}</span><b>max ${F(mx * f, mx * f >= 10 ? 0 : mx * f >= 1 ? 1 : 2)} ${E(cu)}/h</b><span>jetzt</span></div></div>`;
  };
  Object.defineProperty(RC.prototype, 'hass', { configurable: true, get: hd.get, set(h) { h0.call(this, h); if (this._mzw) this.mzR(); } });
};
customElements.whenDefined('raum-card').then(go);
})();
