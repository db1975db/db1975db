// Handy-Blätter – Fenster der Handy-Karte: Termin anlegen, Monatskalender, Heizung, Rollläden und „Haus heute“ (v1.2.0)
// Wird per Object.assign in HandyCard.prototype gemischt; P = Hilfsfunktionen aus handy-card.js
window.HandyBlaetter = function (P) {
  const { P_esc, P_icon } = P;
  const CSS = `.cfm label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:650;color:var(--p-fg2)}.cfm input,.cfm select{font:inherit;font-size:16px;color:var(--p-fg);background:rgba(255,255,255,.06);border:1px solid var(--p-line);border-radius:12px;padding:10px 12px;width:100%;box-sizing:border-box;min-height:44px}
.cfm .r2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cfm .ck{flex-direction:row;align-items:center;gap:8px;font-size:14px;color:var(--p-fg)}.cfm .ck input{width:22px;min-height:22px;height:22px}
.mo{align-items:flex-start;padding-top:calc(env(safe-area-inset-top) + 40px)}.mo .ms{width:calc(100% - 20px);max-width:520px;max-height:calc(100% - 60px);overflow:auto;background:var(--p-card);color:var(--p-fg);border:1px solid var(--p-line);border-radius:22px;padding:12px 12px 14px}
.mo .mh{display:grid;grid-template-columns:40px 1fr 40px 40px;align-items:center;text-align:center;margin-bottom:6px}.mo .mh b{font-size:17px;text-transform:capitalize}.mo button{font:inherit;color:var(--p-fg);background:none;border:none;cursor:pointer;padding:0}
.mo .mg{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-bottom:10px}.mo .mg em{font-style:normal;font-size:11px;font-weight:700;color:var(--p-fg2);text-align:center;padding:2px 0}
.mo .mg button{height:46px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:15px;font-weight:600}.mo .mg .ot{opacity:.35}.mo .mg .td{color:#3987e5;font-weight:800}.mo .mg .sl{background:#3987e5;color:#fff}
.mo .mg i{display:flex;gap:2px;height:5px}.mo .mg u{width:5px;height:5px;border-radius:50%}.mo .mg .sl u{box-shadow:0 0 0 1px #fff}.mo .cal .hd{margin-top:4px}.mo .cal .h{text-transform:none;font-size:14px;color:var(--p-fg)}
.ht .hs{display:flex;align-items:center;justify-content:center;gap:5px;font-size:13px;color:var(--p-fg2);margin:-2px 0 10px}.ht .hr{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:10px;padding:8px 10px;border-radius:14px;background:rgba(255,255,255,.04);margin-bottom:6px;border:1px solid transparent}
.ht .hr.on{border-color:rgba(239,138,60,.45);background:rgba(239,138,60,.1)}.ht .hr.win{border-color:rgba(90,169,240,.5);background:rgba(90,169,240,.1)}.ht .hn2{min-width:0;cursor:pointer}.ht .hn2 b{display:block;font-size:14.5px}.ht .hn2 span{display:flex;align-items:center;gap:3px;font-size:11.5px;color:var(--p-fg2)}.ht .on .hn2 span{color:#ef8a3c}.ht .win .hn2 span{color:#5aa9f0}
.ht .hi2{font-size:20px;font-weight:700;font-variant-numeric:tabular-nums}.ht .hc{display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.06);border-radius:999px;padding:3px}.ht .hc button{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.08)}.ht .hc button:disabled{opacity:.3}.ht .hc em{font-style:normal;font-weight:700;min-width:46px;text-align:center;font-variant-numeric:tabular-nums}
.ht .hbt{display:flex;gap:8px;margin-top:10px}.ht .hbt button{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:11px;border-radius:14px;border:1px solid var(--p-line);font-size:14px;font-weight:650}
.ht .dy{font-size:11.5px;font-weight:700;color:var(--p-fg2);text-transform:uppercase;letter-spacing:.04em;margin:10px 2px 5px}.ht .cr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 10px;border-radius:14px;background:rgba(255,255,255,.04);margin-bottom:6px}
.ht .cn b{display:block;font-size:14.5px}.ht .cn span{font-size:11.5px;color:var(--p-fg2)}.ht .cn i{display:block;height:4px;border-radius:2px;background:rgba(255,255,255,.1);margin-top:5px;overflow:hidden}.ht .cn u{display:block;height:100%;background:#e2b400}
.ht .cb2{display:flex;gap:4px}.ht .cb2 button{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.08)}.ht .cb2 button:disabled{opacity:.3}.ht .hbt button{font-size:13px;padding:10px 6px}
.rp .ms{max-width:560px}.rp .rh{display:grid;grid-template-columns:1fr 40px;align-items:center;margin-bottom:8px}.rp .rh b{display:block;font-size:19px}.rp .rh span{font-size:12px;color:var(--p-fg2)}
.rp .rs{font-size:14.5px;line-height:1.45;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.05);margin-bottom:10px}.rp .rk{font-size:11.5px;font-weight:700;color:var(--p-fg2);text-transform:uppercase;letter-spacing:.04em;margin:12px 2px 6px}
.rp .rg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.rp .rq{padding:8px 9px;border-radius:12px;background:rgba(255,255,255,.05);cursor:pointer;min-width:0}.rp .rq span{display:block;font-size:11px;color:var(--p-fg2)}.rp .rq b{display:block;font-size:16.5px;font-variant-numeric:tabular-nums;white-space:nowrap}.rp .rq em{display:block;font-style:normal;font-size:10.5px;color:var(--p-fg2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rp .rb{margin:0 0 10px;padding:9px 11px;border-radius:12px;background:rgba(255,255,255,.05);font-size:13px}.rp .rb i{display:block;height:8px;border-radius:4px;background:rgba(255,255,255,.1);margin:6px 0 4px;overflow:hidden;position:relative}.rp .rb u{position:absolute;left:0;top:0;bottom:0;border-radius:4px}.rp .rb u:first-child{opacity:.35}.rp .rb em{font-style:normal;color:var(--p-fg2);font-size:12px}
.rp .r7{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;align-items:end;height:92px;padding:4px 2px 0;margin-bottom:10px}.rp .r7 div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:3px;font-size:10.5px;color:var(--p-fg2);cursor:pointer}.rp .r7 b{font-size:10.5px;color:var(--p-fg);font-weight:600}.rp .r7 i{width:100%;max-width:34px;border-radius:5px 5px 2px 2px;background:#5aa9ff;min-height:3px}.rp .r7 .h7 i{background:#ffc23d}.rp .r7 .h7{color:var(--p-fg)}
.rp .rw{padding:11px 12px;border-radius:14px;border:1px solid var(--rc);background:color-mix(in srgb,var(--rc) 12%,transparent)}.rp .rw b{display:flex;align-items:center;gap:6px;font-size:16px;color:var(--rc)}.rp .rw p{margin:4px 0 0;font-size:13.5px;line-height:1.4}
`;
  return {
  blCss() { if (!this.root.getElementById('blcss')) { const st = document.createElement('style'); st.id = 'blcss'; st.textContent = CSS; this.root.appendChild(st); } },
  calForm(pre) {
    this.blCss();
    const K = this.calCfg(), wr = K.list.filter(x => x.write !== false), p = (n) => String(n).padStart(2, '0'), d = new Date(), ds = pre || `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`, h = Math.min(22, d.getHours() + 1);
    const o = document.createElement('div'); o.className = 'cfm';
    o.innerHTML = `<form><h3>Neuer Termin</h3><label>Titel<input name="t" required placeholder="z. B. Zahnarzt"></label>
      <label>Kalender<select name="c">${wr.map(x => `<option value="${x.entity}" ${x.entity === (K.def || wr[0].entity) ? 'selected' : ''}>${P_esc(x.name || (this.s(x.entity) || { attributes: {} }).attributes.friendly_name || x.entity)}</option>`).join('')}</select></label>
      <label class="ck"><input type="checkbox" name="ad">Ganztägig</label>
      <div class="r2"><label>Datum<input type="date" name="d" value="${ds}" required></label><label class="tz">Bis Datum<input type="date" name="d2" value="${ds}"></label></div>
      <div class="r2 tt"><label>Von<input type="time" name="s" value="${p(h)}:00"></label><label>Bis<input type="time" name="e" value="${p(h + 1)}:00"></label></div>
      <div class="bt"><button type="button" data-x="1">Abbrechen</button><button type="submit" class="ok">Speichern</button></div></form>`;
    const f = o.querySelector('form'), sync = () => { const ad = f.ad.checked; o.querySelector('.tt').style.display = ad ? 'none' : ''; o.querySelector('.tz').style.visibility = ad ? 'visible' : 'hidden'; };
    sync(); f.ad.addEventListener('change', sync);
    f.s.addEventListener('change', () => { const [a, b] = f.s.value.split(':').map(Number); if (f.e.value <= f.s.value) f.e.value = `${p(Math.min(23, a + 1))}:${p(b)}`; });
    f.d.addEventListener('change', () => { if (f.d2.value < f.d.value) f.d2.value = f.d.value; });
    o.addEventListener('click', (ev) => { if (ev.target === o || ev.target.dataset.x) o.remove(); });
    f.addEventListener('submit', async (ev) => {
      ev.preventDefault(); const data = { entity_id: f.c.value, summary: f.t.value.trim() };
      if (f.ad.checked) { const e2 = new Date((f.d2.value || f.d.value) + 'T12:00:00'); e2.setDate(e2.getDate() + 1); Object.assign(data, { start_date: f.d.value, end_date: `${e2.getFullYear()}-${p(e2.getMonth() + 1)}-${p(e2.getDate())}` }); }
      else { if (f.e.value <= f.s.value) { alert('„Bis“ muss nach „Von“ liegen.'); return; } Object.assign(data, { start_date_time: `${f.d.value} ${f.s.value}:00`, end_date_time: `${f.d.value} ${f.e.value}:00` }); }
      const b = f.querySelector('.ok'); b.disabled = true; b.textContent = 'Speichere …';
      try { await this._hass.callService('calendar', 'create_event', data); o.remove(); setTimeout(() => { this.loadCal(); if (this._mo) { this._mc = {}; this.monthDraw(); } }, 1500); }
      catch (e) { b.disabled = false; b.textContent = 'Speichern'; alert('Termin konnte nicht gespeichert werden: ' + (e && e.message || e)); }
    });
    this.root.appendChild(o); setTimeout(() => f.t.focus(), 50);
  },
  heat(m) {
    this.blCss();
    const o = document.createElement('div'); o.className = 'cfm mo ht'; o.innerHTML = '<div class="ms"></div>'; this._ho = o; this._hp = {}; this._hm = m || 'h';
    o.addEventListener('click', (ev) => {
      const t = ev.target.closest('[data-h]'); if (ev.target === o || (t && t.dataset.h === 'x')) { o.remove(); this._ho = null; return; } if (!t) return;
      const H = this.c.heating, h = t.dataset.h, e = t.dataset.e, R = H.rooms;
      if (h === 'p' || h === 'm') { const s = this.s(e); if (!s) return; const A = s.attributes, st = H.step || .5, cur = this._hp[e] ?? A.temperature, v = Math.min(A.max_temp || 30, Math.max(A.min_temp || 5, Math.round((cur + (h === 'p' ? st : -st)) * 10) / 10)); this._hp[e] = v; this.call('climate', 'set_temperature', { entity_id: e, temperature: v }); this.heatDraw(); }
      else if (h === 'r') { o.remove(); this._ho = null; this.nav(t.dataset.p, 1); }
      else if (h === 'cv') this.call('cover', t.dataset.sv, { entity_id: e.includes(',') ? e.split(',') : e });
      else if (h === 'eco') { const d = H.eco || 1; if (!window.confirm(`Alle Räume um ${d} °C absenken?\n\n„Alle zurück“ stellt die jetzigen Werte wieder her.`)) return; const es = R.map(r => r.entity).filter(x => this.s(x));
        this._hass.callService('scene', 'create', { scene_id: 'heizung_vorher', snapshot_entities: es }).then(() => es.forEach(x => { const A = this.s(x).attributes; this.call('climate', 'set_temperature', { entity_id: x, temperature: Math.max(A.min_temp || 5, A.temperature - d) }); })); }
      else if (h === 'back') { this.call('scene', 'turn_on', { entity_id: 'scene.heizung_vorher' }); this._hp = {}; }
    });
    this.root.appendChild(o); this.heatDraw();
  },
  heatDraw() {
    const o = this._ho; if (!o) return; if (this._hm === 'c') return this.covDraw(o); const H = this.c.heating, f = (v) => v == null ? '–' : Number(v).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    let n = 0, sum = 0, cnt = 0;
    const rows = H.rooms.map(r => { const s = this.s(r.entity); if (!s) return ''; const A = s.attributes, off = s.state === 'off' || s.state === 'unavailable', heat = A.hvac_action === 'heating', win = (r.windows || []).some(w => (this.s(w) || {}).state === 'on'), tg = this._hp[r.entity] ?? A.temperature;
      if (this._hp[r.entity] === A.temperature) delete this._hp[r.entity]; if (heat) n++; if (A.current_temperature != null) { sum += A.current_temperature; cnt++; }
      return `<div class="hr ${heat ? 'on' : ''} ${win ? 'win' : ''}"><div class="hn2" data-h="r" data-p="${P_esc(r.path || '')}"><b>${P_esc(r.name)}</b><span>${win ? `${P_icon('mdi:window-open-variant', 13)}Fenster offen` : off ? 'aus' : heat ? `${P_icon('mdi:fire', 13)}heizt` : 'Temperatur erreicht'}</span></div><div class="hi2">${f(A.current_temperature)}°</div>
        <div class="hc"><button data-h="m" data-e="${r.entity}" ${off ? 'disabled' : ''}>${P_icon('mdi:minus', 18)}</button><em>${f(tg)}°</em><button data-h="p" data-e="${r.entity}" ${off ? 'disabled' : ''}>${P_icon('mdi:plus', 18)}</button></div></div>`; }).join('');
    o.querySelector('.ms').innerHTML = `${this.tabs('h')}
      <div class="hs">${n ? `${P_icon('mdi:fire', 16)}${n} von ${H.rooms.length} Räumen heizen` : 'Kein Raum heizt gerade'}${cnt ? ` · Ø ${f(sum / cnt)} °C` : ''}</div>${rows}
      <div class="hbt"><button data-h="eco">${P_icon('mdi:thermometer-minus', 18)}Alle −${H.eco || 1} °C</button>${this.s('scene.heizung_vorher') ? `<button data-h="back">${P_icon('mdi:restore', 18)}Alle zurück</button>` : ''}</div>`;
  },
  tabs(m) { return `<div class="mh"><span></span><b>${m === 'h' ? 'Heizung' : 'Rollläden'}</b><span></span><button data-h="x">${P_icon('mdi:close', 20)}</button></div>`; },
  covDraw(o) {
    const C = this.c.covers, all = this.covAll(), pos = (s) => s.attributes.current_position ?? (s.state === 'open' ? 100 : 0), open = all.filter(e => { const s = this.s(e); return s && pos(s) > 0; }).length;
    const T = C.terrace || [], tOpen = T.some(e => { const s = this.s(e); return s && pos(s) > 0; });
    const row = (x) => { const s = this.s(x.entity); if (!s) return ''; const p = pos(s), mv = s.state === 'opening' || s.state === 'closing', na = s.state === 'unavailable';
      return `<div class="cr"><div class="cn"><b>${P_esc(x.name)}</b><span>${na ? 'nicht erreichbar' : mv ? (s.state === 'opening' ? 'fährt hoch …' : 'fährt runter …') : p >= 100 ? 'offen' : p <= 0 ? 'zu' : p + ' % offen'}</span><i><u style="width:${p}%"></u></i></div>
        <div class="cb2"><button data-h="cv" data-sv="open_cover" data-e="${x.entity}" ${na ? 'disabled' : ''}>${P_icon('mdi:arrow-up', 18)}</button><button data-h="cv" data-sv="stop_cover" data-e="${x.entity}" ${na ? 'disabled' : ''}>${P_icon('mdi:stop', 16)}</button><button data-h="cv" data-sv="close_cover" data-e="${x.entity}" ${na ? 'disabled' : ''}>${P_icon('mdi:arrow-down', 18)}</button></div></div>`; };
    o.querySelector('.ms').innerHTML = `${this.tabs('c')}<div class="hs">${open} von ${all.length} Rollläden offen</div>
      <div class="hbt" style="margin:0 0 10px"><button data-h="cv" data-sv="open_cover" data-e="${all.join(',')}">${P_icon('mdi:arrow-up', 18)}Alle auf</button><button data-h="cv" data-sv="close_cover" data-e="${all.join(',')}">${P_icon('mdi:arrow-down', 18)}Alle zu</button>${T.length ? `<button data-h="cv" data-sv="${tOpen ? 'close_cover' : 'open_cover'}" data-e="${T.join(',')}">${P_icon('mdi:door-sliding', 18)}Terrasse ${tOpen ? 'zu' : 'auf'}</button>` : ''}</div>
      ${C.groups.map(g => `<div class="dy">${P_esc(g.name)}</div>${g.items.map(row).join('')}`).join('')}`;
  },
  // „Haus heute“: Tagesbericht rund ums Haus (Schnellstart-Knopf mit report: true)
  report() {
    this.blCss();
    const o = document.createElement('div'); o.className = 'cfm mo rp'; o.innerHTML = '<div class="ms"></div>'; this._ro = o;
    o.addEventListener('click', (ev) => { const t = ev.target.closest('[data-r]'); if (ev.target === o || t) { o.remove(); this._ro = null; clearInterval(this._rt); } });
    this.root.appendChild(o); this.reportDraw(); clearInterval(this._rt); this._rt = setInterval(() => this.reportDraw(), 20000);
  },
  reportDraw() {
    const o = this._ro; if (!o || !this._hass) return; const c = this.c, E = c.energy || {}, R = c.report || {}, n = (e) => this.n(e), on = (e) => (this.s(e) || {}).state === 'on';
    const F = (v, d) => v == null ? '–' : Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
    const kw = (w) => w == null ? '–' : Math.abs(w) >= 1000 ? F(w / 1000, 1) + ' kW' : F(w, 0) + ' W', kwh = (v) => F(v, 1) + ' kWh', eur = (v) => F(v, 2) + ' €', hh = (d) => d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    const pv = Math.max(0, n(E.pv) || 0), home = Math.max(0, n(E.home) || 0), imp = n(E.grid_import) || 0, exp = n(E.grid_export) || 0, soc = n(E.battery_soc), bp = n(E.battery_power) || 0, sur = pv - home;
    const use = n(R.consumption_today), gi = n(R.import_today), ge = n(R.export_today), pvd = n(E.pv_today), cost = n(R.cost_today), fT = n(E.forecast_today), fM = n(E.forecast_tomorrow);
    const aut = use ? Math.max(0, Math.min(100, Math.round((1 - (gi || 0) / use) * 100))) : null;
    const PS = this.s((c.price_chart || {}).entity || E.price), now = new Date(), lvl = (this.s(E.price_level) || {}).state;
    const Hs = (((PS || {}).attributes || {}).outlook_hours || []).map(h => ({ t: new Date(h.start), v: h.price_mean ?? h.price_median })).filter(h => h.v != null && +h.t + 36e5 > now && h.t - now < 26 * 36e5);
    const pNow = n(E.price) ?? (Hs[0] || {}).v, wk = R.wash_kwh || 1, wh = R.wash_hours || 2;
    let best = null; for (let i = 0; i + wh <= Hs.length; i++) { const w = Hs.slice(i, i + wh); if (w.every((h, k) => !k || h.t - w[k - 1].t === 36e5)) { const m = w.reduce((a, h) => a + h.v, 0) / wh; if (!best || m < best.m) best = { m, a: w[0].t }; } }
    const lvT = { very_cheap: 'sehr günstig', cheap: 'günstig', normal: 'normal', expensive: 'teuer', very_expensive: 'sehr teuer' }[lvl], lvC = { very_cheap: '#3ddc97', cheap: '#9ad65b', normal: '#e2b400', expensive: '#ef8a3c', very_expensive: '#e34948' }[lvl] || 'inherit';
    // Fazit
    const sum = [pvd != null ? (pvd < 2 ? `wenig Sonne heute – bisher ${kwh(pvd)} Solarstrom` : `die Sonne hat bisher ${kwh(pvd)} geliefert`) : '', aut != null ? `${aut} % des Verbrauchs kamen aus eigener Energie` : '', cost != null ? `der Strom aus dem Netz hat heute bisher ${eur(cost)} gekostet` : ''].filter(Boolean).join(', ');
    const fz = (sum ? sum[0].toUpperCase() + sum.slice(1) + '.' : '') + (lvT && pNow != null ? ` Strom ist gerade ${lvT} (${F(pNow, 1)} ct/kWh).` : '') + (sur > 300 ? ` Gerade ${kw(sur)} Sonnenstrom übrig.` : '');
    // Waschen?
    let vc, vt, vs;
    if (sur > (R.surplus_w || 1200) || exp > 800) { vc = '#3ddc97'; vt = 'Ja – jetzt waschen'; vs = `Die Sonne liefert gerade ${kw(Math.max(sur, exp))} mehr, als das Haus braucht. Der Waschgang läuft praktisch mit eigenem Strom.`; }
    else if (best && pNow != null && best.m < pNow * .85 && best.a - now > 30 * 60e3) { vc = '#e2b400'; vt = `Besser ab ${hh(best.a)} Uhr${best.a.getDate() !== now.getDate() ? ' (morgen)' : ''}`; vs = `Dann kostet Strom ca. ${F(best.m, 1)} ct statt jetzt ${F(pNow, 1)} ct. Ein Waschgang (~${F(wk, 1)} kWh) kostet dann ca. ${eur(best.m * wk / 100)} statt ${eur(pNow * wk / 100)}.`; }
    else { vc = /cheap/.test(lvl || '') ? '#3ddc97' : '#5aa9ff'; vt = 'Jetzt passt es'; vs = pNow != null ? `Viel günstiger wird es in den nächsten Stunden nicht (jetzt ${F(pNow, 1)} ct). Ein Waschgang kostet ca. ${eur(pNow * wk / 100)}.` : 'Kein Strompreis verfügbar.'; }
    if (fM != null && fM >= (R.sunny_kwh || 8) && !vt.startsWith('Ja')) vs += ` Tipp: Morgen sind ${kwh(fM)} Sonne angesagt – mittags waschen spart noch mehr.`;
    const q = (k, v, s, e, col) => `<div class="rq" ${e ? `data-act="more" data-e="${e}"` : ''}><span>${k}</span><b ${col ? `style="color:${col}"` : ''}>${v}</b>${s ? `<em>${s}</em>` : ''}</div>`;
    const jetzt = [q('Haus', kw(home), 'Verbrauch jetzt', E.home), q('Solar', kw(pv), sur > 0 ? `${kw(sur)} übrig` : 'reicht nicht', E.pv, pv > 15 ? '#ffc23d' : ''), exp > imp ? q('Einspeisung', kw(exp), 'ins Netz', E.grid_export, '#3ddc97') : q('Netzbezug', kw(imp), 'aus dem Netz', E.grid_import, imp > 15 ? '#ff7a6b' : ''),
      q('Akku', soc != null ? F(soc, 0) + ' %' : '–', bp < -15 ? `lädt ${kw(-bp)}` : bp > 15 ? `liefert ${kw(bp)}` : 'ruht', E.battery_soc), q('Strompreis', pNow != null ? F(pNow, 1) + ' ct' : '–', lvT || '', E.price, lvC), q('Bestpreis', best ? hh(best.a) : '–', best ? `Ø ${F(best.m, 1)} ct` : '', (c.price_chart || {}).entity)].join('');
    const heute = [q('Verbrauch', use != null ? kwh(use) : '–', 'Haus gesamt', R.consumption_today), q('Solar', pvd != null ? kwh(pvd) : '–', fT != null ? `Prognose ${kwh(fT)}` : '', E.pv_today, '#ffc23d'), q('Ø Preis', cost != null && gi ? F(cost / gi * 100, 1) + ' ct' : '–', 'je kWh vom Netz', R.cost_today),
      q('Netzbezug', gi != null ? kwh(gi) : '–', '', R.import_today), q('Einspeisung', ge != null ? kwh(ge) : '–', '', R.export_today), q('Autarkie', aut != null ? aut + ' %' : '–', 'eigene Energie', null, '#3ddc97')].join('');
    // Tageswerte der letzten Tage aus der Recorder-Statistik (alle 10 min neu)
    const ms0 = new Date(now.getFullYear(), now.getMonth(), 1), d7 = new Date(now); d7.setHours(0, 0, 0, 0); d7.setDate(d7.getDate() - 7);
    const st0 = new Date(Math.min(+ms0 - 864e5, +d7)), ids = [R.cost_today, R.consumption_today, R.import_today, R.car_cost].filter(Boolean);
    if (this._hass.callWS && (!this._rsT || Date.now() - this._rsT > 6e5)) { this._rsT = Date.now();
      this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: st0.toISOString(), period: 'day', statistic_ids: ids, types: ['change', 'max'] }).then(r => { this._rs = r || {}; this.reportDraw(); }).catch(() => { this._rsT = 0; }); }
    const RS = this._rs || {}, day0 = new Date(now); day0.setHours(0, 0, 0, 0);
    const past = (e, from) => (RS[e] || []).filter(x => x.start >= +from && x.start < +day0);
    const sumC = (e, from) => past(e, from).reduce((a, x) => a + (x.change || 0), 0);
    const maxBefore = (e, t) => { const l = (RS[e] || []).filter(x => x.start < +t && x.max != null); return l.length ? l[l.length - 1].max : null; };
    // Kosten heute / Monat (utility_meter liefert Vortag/Vormonat in last_period)
    const lp = (e) => { const v = parseFloat(((this.s(e) || {}).attributes || {}).last_period); return isNaN(v) ? null : v; };
    const cm = n(R.cost_month), dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(), el = (now.getDate() - 1) + (now.getHours() * 60 + now.getMinutes()) / 1440, proj = cm != null && el > .5 ? cm / el * dim : null;
    const um = n(R.consumption_month), cy = lp(R.cost_today), cpm = lp(R.cost_month), mon = now.toLocaleDateString('de-DE', { month: 'long' });
    // Gespart durch Sonne/Akku: eigener Strom × Ø Netzpreis
    const own = (use != null && gi != null) ? Math.max(0, use - gi) : null, pD = cost && gi ? cost / gi : null, savD = own != null && pD ? own * pD : null;
    const gM = sumC(R.import_today, ms0) + (gi || 0), oM = sumC(R.consumption_today, ms0) + (use || 0) - gM, savM = cm && gM ? Math.max(0, oM) * cm / gM : null;
    // Auto (evcc-Kostenzähler steigt nur): heute/Monat = jetzt − Stand am Vortag/Monatsende
    const cc = n(R.car_cost), cyM = maxBefore(R.car_cost, day0), cmM = maxBefore(R.car_cost, ms0), carD = cc != null && cyM != null ? Math.max(0, cc - cyM) : null, carM = cc != null && cmM != null ? Math.max(0, cc - cmM) : null;
    // Budget
    const bud = R.budget, bp1 = bud && cm != null ? Math.min(100, cm / bud * 100) : 0, bp2 = bud && proj != null ? Math.min(100, proj / bud * 100) : 0, bc = proj == null || !bud ? '#3ddc97' : proj > bud ? '#e34948' : proj > bud * .9 ? '#ef8a3c' : '#3ddc97';
    // 7 Tage
    const D7 = []; for (let k = 6; k >= 0; k--) { const d = new Date(day0); d.setDate(d.getDate() - k); const v = k ? ((RS[R.cost_today] || []).find(x => x.start === +d) || {}).change : cost; D7.push({ d, v: v == null ? null : v }); }
    const m7 = Math.max(1, ...D7.map(x => x.v || 0)), a7 = D7.filter(x => x.v != null);
    const kost = [q('Heute bisher', cost != null ? eur(cost) : '–', cy != null ? `gestern ${eur(cy)}` : '', R.cost_today, '#ffc23d'), q(`${mon} bisher`, cm != null ? eur(cm) : '–', um != null ? `${kwh(um)} Netz` : '', R.cost_month, '#ffc23d'),
      q('Hochrechnung', proj != null ? '≈ ' + eur(proj) : '–', cpm != null ? `Vormonat ${eur(cpm)}` : `für ganz ${mon}`, R.cost_month),
      q('Gespart heute', savD != null ? eur(savD) : '–', 'Sonne & Akku', E.pv_today, '#3ddc97'), q('Gespart Monat', savM != null ? eur(savM) : '…', 'Sonne & Akku', E.pv_today, '#3ddc97'),
      R.car_cost ? q('Davon Auto', carD != null ? eur(carD) : '…', carM != null ? `${mon}: ${eur(carM)}` : 'heute', R.car_cost, '#5aa9ff') : ''].join('');
    const budH = bud ? `<div class="rb"><b>Budget ${mon}: ${eur(bud)}</b> · ${cm != null ? `${eur(cm)} verbraucht (${F(cm / bud * 100, 0)} %)` : '–'}<i><u style="width:${bp2}%;background:${bc}"></u><u style="width:${bp1}%;background:${bc}"></u></i><em>${proj == null ? '' : proj > bud ? `Hochrechnung ${eur(proj)} – ${eur(proj - bud)} über Budget` : `Hochrechnung ${eur(proj)} – im Rahmen`}</em></div>` : '';
    const d7H = a7.length > 1 ? `<div class="rk">Letzte 7 Tage</div><div class="r7">${D7.map((x, k) => `<div class="${k === 6 ? 'h7' : ''}" data-act="more" data-e="${R.cost_today}"><b>${x.v != null ? F(x.v, 0) + ' €' : '–'}</b><i style="height:${x.v != null ? Math.max(3, x.v / m7 * 62) : 3}px"></i>${k === 6 ? 'heute' : x.d.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '')}</div>`).join('')}</div>` : '';
    o.querySelector('.ms').innerHTML = `<div class="rh"><div><b>Haus heute</b><span>${now.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })} · Stand ${hh(now)}</span></div><button data-r="x">${P_icon('mdi:close', 20)}</button></div>
      <div class="rs">${fz || 'Noch keine Tageswerte.'}</div>
      <div class="rk" style="margin-top:0">Stromkosten</div><div class="rg" style="margin-bottom:8px">${kost}</div>${budH}${d7H}
      <div class="rw" style="--rc:${vc}"><b>${P_icon('mdi:washing-machine', 20)}Waschen? ${vt}</b><p>${vs}</p></div>
      <div class="rk">Jetzt</div><div class="rg">${jetzt}</div><div class="rk">Heute bisher</div><div class="rg">${heute}</div>
      ${fM != null ? `<div class="rk">Morgen</div><div class="rg">${q('Sonne', kwh(fM), fM >= (R.sunny_kwh || 8) ? 'sonniger Tag' : 'eher wenig', E.forecast_tomorrow, '#ffc23d')}</div>` : ''}
`;
  },
  month() {
    this.blCss();
    const n = new Date(); this._mv = [n.getFullYear(), n.getMonth()]; this._msel = n.toDateString(); this._mc = {};
    const o = document.createElement('div'); o.className = 'cfm mo'; o.innerHTML = '<div class="ms"></div>'; this._mo = o;
    o.addEventListener('click', (ev) => {
      const t = ev.target.closest('[data-m]'); if (ev.target === o || (t && t.dataset.m === 'x')) { o.remove(); this._mo = null; return; } if (!t) return;
      const m = t.dataset.m; if (m === 'p' || m === 'n') { const [y, mo] = this._mv, d = new Date(y, mo + (m === 'n' ? 1 : -1), 1); this._mv = [d.getFullYear(), d.getMonth()]; }
      else if (m === 'd') this._msel = t.dataset.d; else if (m === 'a') { const d = new Date(this._msel), p = (v) => String(v).padStart(2, '0'); this.calForm(`${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`); return; }
      this.monthDraw();
    });
    this.root.appendChild(o); this.monthDraw();
  },
  async monthDraw() {
    const o = this._mo; if (!o) return; const [y, m] = this._mv, key = y + '-' + m, K = this.calCfg();
    if (!this._mc[key]) {
      this._mc[key] = 'l'; const st = new Date(y, m, 1), en = new Date(y, m + 1, 1), d = (v) => v.dateTime ? new Date(v.dateTime) : new Date(v.date + 'T00:00:00');
      const res = await Promise.all(K.list.map(x => this._hass.callApi('GET', `calendars/${x.entity}?start=${encodeURIComponent(st.toISOString())}&end=${encodeURIComponent(en.toISOString())}`).then(l => l.map(ev => ({ t: ev.summary || '(ohne Titel)', s: d(ev.start), e: d(ev.end), ad: !ev.start.dateTime, cal: x }))).catch(() => [])));
      this._mc[key] = res.flat().sort((a, b) => a.s - b.s); if (this._mv.join('-') !== key) return;
    }
    const evs = Array.isArray(this._mc[key]) ? this._mc[key] : [], COL = ['#3987e5', '#e5484d', '#2fd27a', '#f2a93b'], col = (x) => x.color || COL[K.list.indexOf(x) % 4];
    const on = (ds) => { const a = new Date(ds), b = new Date(a.getTime() + 864e5); return evs.filter(x => x.s < b && x.e > a && !(x.ad && x.e <= a)); };
    const f1 = new Date(y, m, 1), off = (f1.getDay() + 6) % 7, today = new Date().toDateString(), nd = new Date(y, m + 1, 0).getDate();
    let cells = ''; for (let i = 0; i < 42; i++) { const dd = new Date(y, m, 1 - off + i); if (i >= 35 && dd.getMonth() !== m) break; const ds = dd.toDateString(), es = on(dd.setHours(0, 0, 0, 0) && ds);
      cells += `<button data-m="d" data-d="${ds}" class="${dd.getMonth() !== m ? 'ot' : ''} ${ds === today ? 'td' : ''} ${ds === this._msel ? 'sl' : ''}">${dd.getDate()}<i>${[...new Set(es.map(x => col(x.cal)))].slice(0, 3).map(c => `<u style="background:${c}"></u>`).join('')}</i></button>`; }
    const sel = new Date(this._msel), se = on(this._msel), hm = (d) => d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    const list = se.map(x => `<div class="ev" style="--cc:${col(x.cal)}"><i></i><div class="tm">${x.ad ? 'ganztägig' : hm(x.s)}${x.ad ? '' : `<small>${hm(x.e)}</small>`}</div><div class="tx"><b>${P_esc(x.t)}</b><span>${P_esc(x.cal.name || '')}</span></div></div>`).join('') || `<div class="em">${this._mc[key] === 'l' ? 'Lade …' : 'Keine Termine'}</div>`;
    o.querySelector('.ms').innerHTML = `<div class="mh"><button data-m="p">${P_icon('mdi:chevron-left', 22)}</button><b>${f1.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}</b><button data-m="n">${P_icon('mdi:chevron-right', 22)}</button><button data-m="x">${P_icon('mdi:close', 20)}</button></div>
      <div class="mg">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(w => `<em>${w}</em>`).join('')}${cells}</div>
      <div class="cal"><div class="hd"><div class="h">${sel.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</div><button class="add" data-m="a">${P_icon('mdi:plus', 16)}Termin</button></div>${list}</div>`;
  }
  };
};
window.dispatchEvent(new Event('handy-blaetter'));
