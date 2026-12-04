// Handy-Schoner Extras – Wetterdetails, 3 Tage Vorschau und Energie für den Bildschirmschoner der Handy-Karte (v1.1.0)
window.HandySchonerExtras = function (card, P_fmt, P_icon, P_WX) {
    const CSS = '.ss .sw{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 18px;font-size:19px;color:#aeb6c4}.ss .sfc,.ss .sen{display:flex;flex-wrap:wrap;justify-content:center;max-width:92vw}.ss .sfc{gap:12px 56px;margin-top:20px}.ss .sen{gap:12px 34px;margin-top:20px;padding-top:16px;border-top:1px solid rgba(255,255,255,.12)}.ss .sfc div,.ss .sen div{display:flex;flex-direction:column;align-items:center;gap:3px}.ss .sfc span,.ss .sen span{font-size:15px;color:#aeb6c4}.ss .sfc b,.ss .sen b{font-size:21px;font-weight:600;font-variant-numeric:tabular-nums}.ss .sfc ha-icon{color:#aeb6c4}.ss .tm{font-size:min(22vw,132px)}.ss .sb:has(.sbns){zoom:.84}.ss .wx2{margin-top:8px}.ss .sfc{margin-top:10px}.ss .sen{margin-top:12px;padding-top:10px}.ss .ln{margin-top:12px}.ss .sbns{margin-top:12px}.ss .swn{display:flex;align-items:center;gap:8px;margin-top:10px;padding:6px 14px;border-radius:999px;font-size:17px;font-weight:600;color:#111}.ss .sx{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 28px;margin-top:12px;font-size:17px}.ss .sx div,.ss .snw{display:flex;align-items:center;gap:8px}.ss .snw{margin-top:12px;max-width:88vw;font-size:18px}.ss .snw b{color:#ff8f8e;white-space:nowrap}.ss .snw span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}';
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const W = card.c.weather || {}, E = card.c.energy || {}, out = [];
    if (W.entity && card._hass.callWS && (!card._ssFcT || Date.now() - card._ssFcT > 18e5)) {
      card._ssFcT = Date.now();
      card._hass.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: { type: 'daily' }, target: { entity_id: W.entity }, return_response: true })
        .then(r => { card._ssFc = (((r || {}).response || {})[W.entity] || {}).forecast || []; if (card._ssOn) card.ssDraw(); }).catch(() => { card._ssFcT = 0; });
    }
    const v = (e) => e ? card.n(e) : null, hi = v(W.max), lo = v(W.min), rain = v(W.rain_day), wind = v(W.wind), w = [];
    if (hi != null && lo != null) w.push(`24 h: ↑ ${P_fmt(hi, 1)}° ↓ ${P_fmt(lo, 1)}°`);
    if (rain != null) w.push(`Regen ${P_fmt(rain, 1)} l/m²`);
    if (wind != null) w.push(`Wind ${P_fmt(wind, 0)} km/h`);
    if (w.length) out.push(`<div class="sw">${w.map(x => `<span>${x}</span>`).join('')}</div>`);
    const end = new Date(); end.setHours(23, 59, 59, 999);
    const days = (card._ssFc || []).filter(f => new Date(f.datetime) > end).slice(0, 3);
    if (days.length) out.push(`<div class="sfc">${days.map(f => { const c = P_WX[f.condition]; return `<div><span>${new Date(f.datetime).toLocaleDateString('de-DE', { weekday: 'short' })}</span>${P_icon(c ? c[1] : 'mdi:weather-cloudy', 30)}<b>${P_fmt(Math.round(f.temperature) + 0, 0)}° / ${P_fmt(Math.round(f.templow) + 0, 0)}°</b><span>${c ? c[0] : ''}</span></div>`; }).join('')}</div>`);
    const wa = (card.s(W.warning) || {}).attributes || {}, pa = (card.s(W.prewarning) || {}).attributes || {}, active = +wa.warning_count > 0, src = active ? wa : pa;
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
