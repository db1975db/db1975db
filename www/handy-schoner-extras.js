// Handy-Schoner Extras – Wetterdetails, 3 Tage Vorschau und Energie für den Bildschirmschoner der Handy-Karte (v1.1.2)
window.P_wact = (a) => { a = a || {}; const now = Date.now(), D = (x) => new Date(String(x).replace(' ', 'T')), o = { warning_count: 0 }; for (let i = 1; i <= (+a.warning_count || 0); i++) { const s = a[`warning_${i}_start`], e = a[`warning_${i}_end`]; if ((s && D(s) > now) || (e && D(e) <= now)) continue; const j = ++o.warning_count; for (const k in a) { const m = k.match(/^warning_(\d+)_(.+)$/); if (m && +m[1] === i) o[`warning_${j}_${m[2]}`] = a[k]; } } return o; }; // DWD: nur Warnungen, die gerade gelten (auch für handy-card)
window.HandySchonerExtras = function (card, P_fmt, P_icon, P_WX) {
    const CSS = '.ss .sw{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 18px;font-size:19px;color:#aeb6c4}.ss .sfc,.ss .sen{display:flex;flex-wrap:wrap;justify-content:center;max-width:92vw}.ss .sfc{gap:12px 56px;margin-top:20px}.ss .sen{gap:12px 34px;margin-top:20px;padding-top:16px;border-top:1px solid rgba(255,255,255,.12)}.ss .sfc div,.ss .sen div{display:flex;flex-direction:column;align-items:center;gap:3px}.ss .sfc span,.ss .sen span{font-size:15px;color:#aeb6c4}.ss .sfc b,.ss .sen b{font-size:21px;font-weight:600;font-variant-numeric:tabular-nums}.ss .sfc ha-icon{color:#aeb6c4}.ss .tm{font-size:min(22vw,132px)}.ss .sb:has(.sbns){zoom:.84}.ss .wx2{margin-top:8px}.ss .sfc{margin-top:10px}.ss .sen{margin-top:12px;padding-top:10px}.ss .ln{margin-top:12px}.ss .sbns{margin-top:12px}.ss .swn{display:flex;align-items:center;gap:8px;margin-top:10px;padding:6px 14px;border-radius:999px;font-size:17px;font-weight:600;color:#111}.ss .sx{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 28px;margin-top:12px;font-size:17px}.ss .sx div,.ss .snw{display:flex;align-items:center;gap:8px}.ss .snw{margin-top:12px;max-width:88vw;font-size:18px}.ss .snw b{color:#ff8f8e;white-space:nowrap}.ss .snw span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}';
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const W = card.c.weather || {}, E = card.c.energy || {}, out = [];
    if (W.entity && card._hass.callWS && (!card._ssFcT || Date.now() - card._ssFcT > 18e5)) {
      card._ssFcT = Date.now();
      card._hass.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: { type: 'daily' }, target: { entity_id: W.entity }, return_response: true })
        .then(r => { card._ssFc = (((r || {}).response || {})[W.entity] || {}).forecast || []; if (card._ssOn) card.ssDraw(); }).catch(() => { card._ssFcT = 0; });
      card._hass.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: { type: 'hourly' }, target: { entity_id: W.entity }, return_response: true })
        .then(r => { card._ssFh = (((r || {}).response || {})[W.entity] || {}).forecast || []; if (card._ssOn) card.ssDraw(); }).catch(() => {});
    }
    const v = (e) => e ? card.n(e) : null, hi = v(W.max), lo = v(W.min), rain = v(W.rain_day), wind = v(W.wind), w = [];
    if (hi != null && lo != null) w.push(`24 h: ↑ ${P_fmt(hi, 1)}° ↓ ${P_fmt(lo, 1)}°`);
    if (rain != null) w.push(`Regen ${P_fmt(rain, 1)} l/m²`);
    if (wind != null) w.push(`Wind ${P_fmt(wind, 0)} km/h`);
    if (w.length) out.push(`<div class="sw">${w.map(x => `<span>${x}</span>`).join('')}</div>`);
    const end = new Date(); end.setHours(23, 59, 59, 999);
    const days = (card._ssFc || []).filter(f => new Date(f.datetime) > end).slice(0, 3);
    if (days.length) out.push(`<div class="sfc">${days.map(f => { const c = P_WX[f.condition]; return `<div><span>${new Date(f.datetime).toLocaleDateString('de-DE', { weekday: 'short' })}</span>${P_icon(c ? c[1] : 'mdi:weather-cloudy', 30)}<b>${P_fmt(Math.round(f.temperature) + 0, 0)}° / ${P_fmt(Math.round(f.templow) + 0, 0)}°</b><span>${c ? c[0] : ''}</span></div>`; }).join('')}</div>`);
    const wa = (window.P_wact || (x => x || {}))((card.s(W.warning) || {}).attributes), pa = (card.s(W.prewarning) || {}).attributes || {}, active = +wa.warning_count > 0, src = active ? wa : pa;
    if (+src.warning_count > 0) {
      const more = +src.warning_count - 1;
      out.push(`<div class="swn" style="background:${esc(src.warning_1_color || '#ffeb3b')}">${P_icon('mdi:alert', 18)}${active ? '' : 'Vorwarnung: '}${esc(src.warning_1_headline || src.warning_1_name || 'Wetterwarnung')}${more > 0 ? ` (+${more})` : ''}</div>`);
    }
    const en = [], add = (l, e, u, d = 0) => { const x = v(e); if (x != null) en.push(`<div><span>${l}</span><b>${P_fmt(x, d)} ${u}</b></div>`); };
    add('PV', E.pv, 'W'); add('Haus', E.home, 'W');
    if ((v(E.grid_export) || 0) > (v(E.grid_import) || 0)) add('Einspeisung', E.grid_export, 'W'); else add('Netzbezug', E.grid_import, 'W');
    add('Batterie', E.battery_soc, '%');
    const price = v(E.price), level = (card.s(E.price_level) || {}).state;
    const col = { very_cheap: '#3ddc84', cheap: '#9be37a', normal: '#e9edf3', expensive: '#ffb27a', very_expensive: '#ff6b6b' }[level] || '#e9edf3';
    if (price != null) en.push(`<div><span>Strompreis</span><b style="color:${col}">${P_fmt(price, 1)} ct</b></div>`);
    add('PV heute', E.pv_today, 'kWh', 1);
    if (en.length) out.push(`<div class="sen">${en.join('')}</div>`);
    const x = [], C = card.c.car;
    if (C) {
      const alt = (card.s(C.plug) || {}).state === 'on' && v(C.soc_alt) != null, soc = v(alt ? C.soc_alt : C.soc), range = v(alt && C.range_electric_alt ? C.range_electric_alt : C.range_electric);
      const at = !alt && ((card.s(C.soc) || {}).attributes || {}).data_captured_at;
      if (soc != null && soc <= 1 && !(range > 0)) x.push(`<div>${P_icon('mdi:car-electric', 20)}Cupra: kein verlässlicher Wert</div>`);
      else if (soc != null) x.push(`<div>${P_icon('mdi:car-electric', 20)}Cupra ${P_fmt(soc, 0)} %${range != null ? ` · ${P_fmt(range, 0)} km` : ''}${at ? ` (Stand ${new Date(at).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })})` : ''}</div>`);
    }
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const next = (card.c.waste || []).map(t => { const m = String((card.s(t.entity) || {}).state).match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/); return m ? { t, d: new Date(+m[3], +m[2] - 1, +m[1]) } : null; })
      .filter(n => n && Math.round((n.d - today) / 864e5) > 1).sort((a, b) => a.d - b.d)[0];
    if (next) x.push(`<div>${P_icon(next.t.icon || 'mdi:trash-can', 20)}${esc(next.t.name)}: ${next.d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' })}</div>`);
    if (x.length) out.push(`<div class="sx">${x.join('')}</div>`);
    const news = [1, 2, 3].map(i => (card.s(`input_text.rbb_nachricht_${i}`) || {}).state).filter(t => t && !['unknown', 'unavailable'].includes(t));
    if (news.length) out.push(`<div class="snw"><b>rbb24</b><span>${esc(news[Math.floor(Date.now() / 2e4) % news.length])}</span></div>`);
    return out.length ? `<style>${CSS}</style>` + out.join('') : '';
};
// Kopfzeile des Querformat-Schoners: Uhr links oben, rechts Wetter + Wetterstation, 5 Tage Vorschau, Sonne (v1.2.0)
window._HandySchonerWxAlt = function (card, n, P_fmt, P_icon, P_WX, warn) {
    const W = card.c.weather || {}, v = (e) => e ? card.n(e) : null, F = P_fmt, ws = card.s(W.entity), cond = ws && P_WX[ws.state];
    const t = v(W.temperature) ?? (ws && ws.attributes.temperature), hi = v(W.max), lo = v(W.min), hm = (d) => new Date(d).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    const S = [], add = (ic, tx) => S.push(`<span>${P_icon(ic, 20)}${tx}</span>`);
    const hu = v(W.humidity); if (hu != null) add('mdi:water-percent', `<b>${F(hu, 0)} %</b>`);
    const wi = v(W.wind), gu = v(W.wind_gust), dg = v(W.wind_bearing);
    if (wi != null) add('mdi:weather-windy', `<b>${F(wi, 0)} km/h</b>${dg != null ? ' ' + ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'][Math.round(dg / 45) % 8] : ''}${gu != null && gu > wi ? ` · Böen ${F(gu, 0)}` : ''}`);
    const pr = v(W.pressure), pt = v(W.pressure_trend);
    if (pr != null) add('mdi:gauge', `<b>${F(pr, 0)} hPa</b>${pt != null ? ` ${pt >= 1 ? '↗' : pt <= -1 ? '↘' : '→'}` : ''}`);
    const R = [], rr = v(W.rain_rate), rd = v(W.rain_day), ry = v(W.rain_yesterday || 'sensor.wetterstation_niederschlag_gestern'), rm = v(W.rain_month || 'sensor.garten_wetterstation_niederschlag_monat');
    if (rr > 0) R.push(`jetzt <b>${F(rr, 1)} mm/h</b>`);
    if (rd != null) R.push(`heute <b>${F(rd, 1)}</b>`); if (ry != null) R.push(`gestern ${F(ry, 1)}`); if (rm != null) R.push(`Monat ${F(rm, 1)} mm`);
    if (R.length) add(rr > 0 ? 'mdi:weather-pouring' : 'mdi:weather-rainy', R.join(' · '));
    const dp = v(W.dew_point); if (dp != null) add('mdi:thermometer-water', `Taupunkt ${F(dp, 1)}°`);
    const glatt = t != null && dp != null && t <= 1 && t - dp <= 2;
    const end = new Date(); end.setHours(23, 59, 59, 999);
    const fc = (card._ssFc || []).filter(f => new Date(f.datetime) > end).slice(0, 5);
    const sun = (card.s('sun.sun') || {}).attributes || {};
    const sr = sun.next_rising ? `<span>${P_icon('mdi:weather-sunset-up', 20)}${hm(sun.next_rising)}</span><span>${P_icon('mdi:weather-sunset-down', 20)}${hm(sun.next_setting)}</span>` : '';
    const css = '<style>.ss .lh2{display:flex;align-items:center;justify-content:space-between;width:100%;gap:44px}.ss .lc{display:flex;flex-direction:column;align-items:flex-start}.ss .lc .tm{font-size:150px;line-height:.88;margin:0}.ss .lc .dt{margin:8px 0 0 4px;font-size:26px;color:#e9edf3}.ss .lw2{flex:1;display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding-left:40px;border-left:1px solid rgba(255,255,255,.16)}.ss .w1{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.ss .w1 b{font-size:40px;font-weight:600}.ss .w1 span{font-size:20px;color:#aeb6c4}.ss .w1>ha-icon{--mdc-icon-size:40px;color:#ffd36b}.ss .w2,.ss .w3{display:flex;flex-wrap:wrap;gap:8px 26px;font-size:18px;color:#aeb6c4}.ss .w2 span,.ss .w3 span{display:flex;align-items:center;gap:6px}.ss .w2 b,.ss .w3 b{color:#e9edf3;font-weight:600}.ss .w2 ha-icon{color:#8fb8ff}.ss .w3 ha-icon{color:#ffd36b}.ss .w3 i{font-style:normal;color:#8fb8ff;font-size:15px}.ss .gl{display:flex;align-items:center;gap:7px;padding:4px 12px;border-radius:999px;font-size:16px;font-weight:600;color:#0b2a4a;background:#9fd0ff}</style>';
    return css + `<div class="lh2"><div class="lc"><div class="tm">${hm(n)}</div><div class="dt">${n.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</div></div><div class="lw2">
      <div class="w1">${t != null ? `${P_icon(cond ? cond[1] : 'mdi:thermometer', 40)}<b>${F(t, 1)} °C</b>` : ''}<span>${cond ? cond[0] : ''}${hi != null && lo != null ? ` · 24 h ↑ ${F(hi, 1)}° ↓ ${F(lo, 1)}°` : ''}</span>${glatt ? `<div class="gl">${P_icon('mdi:snowflake-alert', 18)}Glättegefahr</div>` : ''}${warn || ''}</div>
      ${S.length ? `<div class="w2">${S.join('')}</div>` : ''}
      ${fc.length || sr ? `<div class="w3">${fc.map(f => { const c = P_WX[f.condition], p = f.precipitation_probability; return `<span>${new Date(f.datetime).toLocaleDateString('de-DE', { weekday: 'short' })} ${P_icon(c ? c[1] : 'mdi:weather-cloudy', 20)} <b>${Math.round(f.temperature)}°</b>/${Math.round(f.templow)}°${p >= 20 ? ` <i>${Math.round(p)} %</i>` : ''}</span>`; }).join('')}${sr}</div>` : ''}
    </div></div>`;
};
// Morgen-Werte für die Jetzt-Zeile des Schoners: günstigste Strom-Stunde morgen (sobald die Preise da sind); Sonnenprognose entfernt (v1.3.1)
window.HandySchonerMorgen = function (card, P_fmt, P_icon) {
    const E = card.c.energy || {}, out = [], F = P_fmt;
    const d1 = new Date(); d1.setHours(24, 0, 0, 0); const d2 = new Date(+d1 + 864e5);
    const ps = card.s((card.c.price_chart || {}).entity || E.price), H = (((ps || {}).attributes || {}).outlook_hours || []).map(h => ({ t: new Date(h.start), v: h.price_mean ?? h.price_median })).filter(h => h.v != null && h.t >= d1 && h.t < d2);
    if (H.length >= 20) { const m = H.reduce((a, b) => b.v < a.v ? b : a); out.push(`${P_icon('mdi:cash-clock', 18)}Strom morgen am günstigsten <b>${m.t.getHours()} Uhr</b> · ${F(m.v, 1)} ct`); }
    return out;
};
// Kopfzeile des Querformat-Schoners im Stil des Dashboard-Tablets: Uhr links, Wetter + Wetterstation, 5 Tage, Frost/Glätte (v1.3.3)
window.HandySchonerWx = function (card, n, P_fmt, P_icon, P_WX, warn) {
    const W = card.c.weather || {}, v = (e) => e ? card.n(e) : null, F = P_fmt, ws = card.s(W.entity), cond = ws && P_WX[ws.state];
    const t = v(W.temperature) ?? (ws && ws.attributes.temperature), hi = v(W.max), lo = v(W.min), hm = (d) => new Date(d).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    const C = [], col = (l, x, u = '') => C.push(`<div><span>${l}</span><b>${x}${u ? `<small>${u}</small>` : ''}</b></div>`);
    const wi = v(W.wind), gu = v(W.wind_gust), dg = v(W.wind_bearing);
    if (wi != null) col('Wind' + (dg != null ? ' ' + ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'][Math.round(dg / 45) % 8] : ''), F(wi, 0) + (gu != null && gu > wi ? `<i>–${F(gu, 0)}</i>` : ''), 'km/h');
    const hu = v(W.humidity); if (hu != null) col('Luftfeuchte', F(hu, 0), '%');
    const rr = v(W.rain_rate), rd = v(W.rain_day), ry = v(W.rain_yesterday || 'sensor.wetterstation_niederschlag_gestern'), rm = v(W.rain_month || 'sensor.garten_wetterstation_niederschlag_monat');
    if (rr > 0) col('Regen jetzt', F(rr, 1), 'mm/h');
    if (rd != null) col('Regen heute', F(rd, 1), 'l/m²');
    const sun = (card.s('sun.sun') || {}).attributes || {};
    if (sun.next_rising) col('Sonne', `<em>↑</em>${hm(sun.next_rising)} <em>↓</em>${hm(sun.next_setting)}`);
    const end = new Date(); end.setHours(23, 59, 59, 999);
    const all = card._ssFc || [], fc = all.filter(f => new Date(f.datetime) > end).slice(0, 5);
    // Frost/Glätte: Glätte wenn um 0 °C und Luft nahe Taupunkt, Frost wenn jetzt oder in der kommenden Nacht ≤ 0 °C
    const dp = v(W.dew_point), P = [], pill = (ic, tx, c) => P.push(`<div class="fw" style="--c:${c}">${ic ? P_icon(ic, 18) : ''}${tx}</div>`);
    const gl = t != null && dp != null && t <= 1 && t - dp <= 2, nl = fc.length ? fc[0].templow : (all[0] || {}).templow;
    const fr = t != null && t <= 0 ? 'Frost' : nl != null && nl <= 0 ? `Nachtfrost bis ${F(nl, 0)}°` : '';
    // Amtliche DWD-Warnungen zu Frost/Glätte in dieselbe Warnung übernehmen (die gelbe Extra-Warnung wird dann ausgeblendet)
    const wa = (window.P_wact || (x => x || {}))((card.s(W.warning) || {}).attributes), WN = [...Array(+wa.warning_count || 0)].map((_, i) => String(wa[`warning_${i + 1}_name`] || '')), fg = (x) => /FROST|GL(Ä|AE)TTE|GLATTEIS/.test(x);
    const am = WN.length > 0 && WN.every(fg), aG = am && WN.some(x => /GL/.test(x)), aF = am && WN.some(x => /FROST/.test(x));
    const G2 = gl || aG, F2 = fr || (aF ? 'Frost' : '');
    if (G2 || F2) pill('', '⚠️ ' + (am ? 'DWD: ' : '') + [G2 ? (am ? 'Glätte' : 'Glättegefahr') : '', F2].filter(Boolean).join(' · '), am ? (wa.warning_1_color || '#ffeb3b') : G2 ? '#7cc8ff' : '#a9dcff');
    if (am) P.push('<style>.ss .wn,.ss .swn{display:none!important}</style>');
    const po = card.s('input_boolean.post_im_briefkasten');
    if (po && po.state === 'on') P.unshift(`<div class="fw po">${P_icon('mdi:mailbox-up', 18)}Post ist da · ${hm(po.last_changed)}</div>`);
    // 24-h-Kurve (DWD stündlich; Regen-% neben der Uhrzeit, damit nichts mit den Temperaturen überlappt) + Regenbeginn (DWD-Nowcast-Helfer, sonst erste Regenstunde)
    let WK = '';
    const SRC = { 'weather.garten_lebus': 'Foreca', 'weather.lebus_3': 'DWD' }[W.entity] || 'Vorhersage';
    const now0 = Date.now() - 36e5, FH = (card._ssFh || []).filter(f => new Date(f.datetime) >= now0 && f.temperature != null).slice(0, 25);
    if (t != null && FH.length) FH[0] = { ...FH[0], temperature: +t }; // „Jetzt“ = eigene Station
    if (FH.length >= 12) {
      const T = FH.map(f => +f.temperature), mn0 = Math.min(...T), mx0 = Math.max(...T), z0 = mn0 - 2 <= 0 && mx0 + 2 >= 0;
      let mn = Math.min(mn0, z0 ? 0 : mn0), mx = Math.max(mx0, z0 ? 0 : mx0); if (mx - mn < 4) { const m = (mx + mn) / 2; mn = m - 2; mx = m + 2; }
      const VW = 1000, VH = 100, top = 22, bot = 76, X = (i) => 16 + i * (VW - 32) / (FH.length - 1), Y = (x) => top + (mx - x) / (mx - mn) * (bot - top);
      const pts = FH.map((f, i) => `${X(i).toFixed(0)},${Y(+f.temperature).toFixed(0)}`).join(' ');
      let g = FH.map((f, i) => { const p = +f.precipitation_probability || 0; return p > 0 ? `<rect x="${(X(i) - 9).toFixed(0)}" y="${(bot + 4 - p * .3).toFixed(0)}" width="18" height="${(p * .3).toFixed(0)}" rx="2" fill="#5aa9ff" opacity=".5"/>` : ''; }).join('');
      if (z0) g += `<line x1="0" x2="${VW}" y1="${Y(0).toFixed(0)}" y2="${Y(0).toFixed(0)}" stroke="#7cc8ff" stroke-dasharray="4 5" opacity=".7"/><text x="${VW - 2}" y="${(Y(0) - 5).toFixed(0)}" fill="#7cc8ff" font-size="12" text-anchor="end">0°</text>`;
      g += `<polygon points="${X(0).toFixed(0)},${bot + 4} ${pts} ${X(FH.length - 1).toFixed(0)},${bot + 4}" fill="url(#wkg)"/><polyline points="${pts}" fill="none" stroke="#d4a574" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
      FH.forEach((f, i) => { if (i % 3) return; const p = +f.precipitation_probability || 0, tv = Math.round(+f.temperature); g += `<text x="${X(i).toFixed(0)}" y="${(Y(+f.temperature) - 9).toFixed(0)}" fill="#fff" font-size="17" font-weight="700" text-anchor="middle">${String(tv === 0 ? 0 : tv).replace('-', '−')}°</text><text x="${(X(i) - (i ? 0 : 14)).toFixed(0)}" y="${VH - 3}" fill="#aeb6c4" font-size="14" text-anchor="${i ? i === FH.length - 1 ? 'end' : 'middle' : 'start'}">${i === 0 ? 'Jetzt' : String(new Date(f.datetime).getHours()).padStart(2, '0') + ' Uhr'}${p >= 10 ? `<tspan fill="#8fb8ff" font-size="13"> · ${Math.round(p)}%</tspan>` : ''}</text>`; });
      g += `<circle cx="${X(0).toFixed(0)}" cy="${Y(+FH[0].temperature).toFixed(0)}" r="6" fill="#ff3b3b"/>`;
      // Niederschlagsart: DWD-Zustand der Stunde, sonst Temperatur (0 Regen, 1 Schneeregen, 2 Schnee)
      const kd = (c, x) => c === 'snowy' ? 2 : c === 'snowy-rainy' ? 1 : x == null ? 0 : x <= .5 ? 2 : x <= 2 ? 1 : 0;
      const NW = [['Regen', 'Es regnet', 'mdi:weather-pouring', 'mdi:umbrella-outline', 'mdi:weather-partly-rainy', 'Wenig Regenrisiko'], ['Schneeregen', 'Schneeregen', 'mdi:weather-snowy-rainy', 'mdi:weather-snowy-rainy', 'mdi:weather-snowy-rainy', 'Evtl. Schneeregen'], ['Schnee', 'Es schneit', 'mdi:weather-snowy-heavy', 'mdi:weather-snowy', 'mdi:weather-partly-snowy', 'Wenig Schneerisiko']];
      const hh2 = (d) => String(new Date(d).getHours()).padStart(2, '0') + ' Uhr';
      const rb = card.n('input_number.regenbeginn_in_minuten'), rf = FH.find(f => (+f.precipitation || 0) >= .1 || (+f.precipitation_probability || 0) >= 50);
      let RB;
      if (rb != null && rb >= 0) { const w = NW[kd(null, t != null ? +t : +FH[0].temperature)]; RB = rb < 1 ? [w[2], w[1], 'laut Radar', 1] : [w[2], `${w[0]} in ${Math.round(rb)} Min.`, 'laut Radar', 1]; }
      else if (rf) { const w = NW[kd(rf.condition, +rf.temperature)]; RB = [w[3], `${w[0]} ab ${hh2(rf.datetime)}`, new Date(rf.datetime).getDate() !== new Date().getDate() ? `morgen · ${SRC}` : `heute · ${SRC}`, 0]; }
      else { const mp = FH.reduce((m, f) => (+f.precipitation_probability || 0) > (+m.precipitation_probability || 0) ? f : m, FH[0]), pv = Math.round(+mp.precipitation_probability || 0), w = NW[kd(mp.condition, +mp.temperature)];
        RB = pv >= 15 ? [w[4], w[5], `max. ${pv} % um ${hh2(mp.datetime)}`, 0] : ['mdi:weather-cloudy-clock', 'Trocken', 'nächste 24 Std.', 0]; }
      WK = `<div class="wk"><svg viewBox="0 0 ${VW} ${VH}"><defs><linearGradient id="wkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4a574" stop-opacity=".3"/><stop offset="1" stop-color="#d4a574" stop-opacity="0"/></linearGradient></defs>${g}</svg><p class="wr${RB[3] ? ' on' : ''}">${P_icon(RB[0], 34)}<b>${RB[1]}</b><em>${RB[2]}</em></p></div>`;
    }
    const css = '<style>.ss .lh2{display:flex;align-items:stretch;width:100%;gap:0;padding-bottom:20px;border-bottom:1px solid rgba(212,165,116,.45)}.ss .lc{display:flex;flex-direction:column;justify-content:center;padding-right:32px;border-right:1px solid rgba(212,165,116,.35)}.ss .lc .lo{margin-top:auto;font-size:15px;letter-spacing:.32em;font-weight:600;color:#d4a574}.ss .lc .tm{font-family:Georgia,"Times New Roman",serif;font-size:150px;font-weight:600;letter-spacing:-.02em;line-height:.95;margin:10px 0 6px}.ss .lc .tm i{font-style:normal;color:#d4a574}.ss .lc .dt{font-size:24px;margin:0;color:#d9c8b0}.ss .lw2{flex:1;display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;align-content:space-evenly;justify-content:center;gap:14px 36px;padding-left:32px}.ss .w1{display:flex;align-items:center;justify-content:center;gap:22px;flex-wrap:wrap}.ss .w1>ha-icon{--mdc-icon-size:84px;color:#d8dde6}.ss .w1 .tt{display:flex;flex-direction:column}.ss .w1 .tt b{font-family:Georgia,"Times New Roman",serif;font-size:76px;font-weight:600;line-height:1}.ss .w1 .tt span{font-size:21px;color:#e9edf3}.ss .w1 .tt em{font-style:normal;font-size:17px;color:#aeb6c4}.ss .fws{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:10px 12px;margin-top:auto;padding-top:20px;margin-bottom:-8px}.ss .fw{display:flex;align-items:center;gap:10px;padding:8px 18px 8px 12px;border-radius:14px;font-size:20px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#04263f;background:linear-gradient(135deg,#e8f7ff,var(--c) 55%,#5fb8ff);border:1px solid rgba(255,255,255,.8);box-shadow:0 0 18px rgba(120,200,255,.55);animation:fwp 2.4s ease-in-out infinite}.ss .fw ha-icon{--mdc-icon-size:26px!important;color:#04263f}@keyframes fwp{50%{box-shadow:0 0 34px rgba(120,200,255,.95);transform:scale(1.03)}}.ss .fw.po{color:#3a2400;background:linear-gradient(135deg,#fff3d6,#f2c56b 55%,#d4a574);box-shadow:0 0 18px rgba(242,197,107,.55);animation-name:fwg}.ss .fw.po ha-icon{color:#3a2400}.ss .jz.jm{margin-top:-10px}.ss .jm ha-icon{color:#d4a574!important}@keyframes fwg{50%{box-shadow:0 0 34px rgba(242,197,107,.95);transform:scale(1.03)}}.ss .w2{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 26px}.ss .w2 div{display:flex;flex-direction:column;align-items:center;gap:4px}.ss .w2 span{font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#cfd5de}.ss .w2 b{font-size:30px;font-weight:700}.ss .w2 small{font-size:15px;font-weight:500;margin-left:4px;color:#aeb6c4}.ss .w2 i{font-style:normal;font-size:18px;color:#aeb6c4}.ss .w2 em{font-style:normal;font-size:18px;color:#d4a574;margin:0 2px}.ss .w3{display:flex;justify-content:space-around;width:100%;flex:0 0 100%}.ss .w3 div{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:17px}.ss .w3 span{color:#aeb6c4}.ss .w3 ha-icon{--mdc-icon-size:34px;color:#d8dde6}.ss .w3 b{font-size:21px}.ss .w3 small{color:#aeb6c4;font-size:18px;font-weight:500}.ss .w3 i{font-style:normal;color:#8fb8ff;font-size:14px}.ss .jz{gap:10px 46px;font-size:22px;color:#cfd5de}.ss .jz span{gap:10px}.ss .jz b{font-size:30px;font-weight:700;color:#fff;font-variant-numeric:tabular-nums}.ss .jz ha-icon{--mdc-icon-size:30px!important;width:30px!important;height:30px!important}.ss .hp.vp{gap:16px;padding:5px 26px 5px 5px;font-size:25px;white-space:nowrap}.ss .hp.vp .vb{width:68px;height:68px;flex:none;box-shadow:0 0 0 4px color-mix(in srgb,var(--rc) 40%,transparent)}.ss .hp.vp .vb ha-icon{--mdc-icon-size:44px!important;width:44px!important;height:44px!important}.ss .wk{flex:0 0 100%;display:flex;align-items:center;gap:22px}.ss .wk svg{flex:1;min-width:0;height:auto;overflow:visible}.ss .wr{margin:0;flex:0 0 180px;display:flex;flex-direction:column;align-items:center;gap:3px;padding-left:22px;border-left:1px solid rgba(212,165,116,.35);text-align:center}.ss .wr ha-icon{color:#8fb8ff}.ss .wr b{font-size:21px;font-weight:700;color:#e9edf3;white-space:nowrap}.ss .wr em{font-style:normal;font-size:14px;color:#8fb8ff}.ss .wr.on ha-icon,.ss .wr.on b{color:#5aa9ff}.ss .wr.on{animation:fwp 2.4s ease-in-out infinite;border-radius:14px}</style>';
    const tm = hm(n).replace(':', '<i>:</i>');
    return css + `<div class="lh2"><div class="lc"><div class="lo">${(W.name || 'Wetter').toUpperCase()} · HEUTE</div><div class="tm">${tm}</div><div class="dt">${n.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</div>${P.length || warn ? `<div class="fws">${P.join('')}${warn || ''}</div>` : ''}</div><div class="lw2">
      <div class="w1">${P_icon(cond ? cond[1] : 'mdi:thermometer', 96)}<div class="tt">${t != null ? `<b>${F(t, 1)}°</b>` : ''}<span>${cond ? cond[0] : ''}</span>${hi != null && lo != null ? `<em>24 h ↑ ${F(hi, 1)}° ↓ ${F(lo, 1)}°</em>` : ''}</div></div>
      ${C.length ? `<div class="w2">${C.join('')}</div>` : ''}
      ${WK || (fc.length ? `<div class="w3">${fc.map(f => { const c = P_WX[f.condition], p = f.precipitation_probability; return `<div><span>${new Date(f.datetime).toLocaleDateString('de-DE', { weekday: 'short' })}</span>${P_icon(c ? c[1] : 'mdi:weather-cloudy', 34)}<b>${Math.round(f.temperature)}° <small>${Math.round(f.templow)}°</small></b>${p >= 20 ? `<i>${Math.round(p)} %</i>` : ''}</div>`; }).join('')}</div>` : '')}
    </div></div>`;
};
