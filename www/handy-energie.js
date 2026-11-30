// Handy-Energie – Energie-Szene (Haus, PV, Akku, Netz) für die Handy-Karte (v1.0.0)
window.HandyEnergie = function (P_fmt, P_icon) {
    const E = this.c.energy, pv = Math.max(0, this.n(E.pv) || 0), home = Math.max(0, this.n(E.home) || 0), imp = Math.max(0, this.n(E.grid_import) || 0), exp = Math.max(0, this.n(E.grid_export) || 0);
    const soc = this.n(E.battery_soc), bp = this.n(E.battery_power) || 0, chg = Math.max(0, -bp), dis = Math.max(0, bp), day = this.n(E.pv_today);
    const sun = this.s(E.sun || 'sun.sun'), isDay = sun ? sun.state === 'above_horizon' : pv > 15;
    const kw = (w) => w >= 1000 ? `${P_fmt(w / 1000, 1)} kW` : `${P_fmt(w, 0)} W`, sp = (w) => Math.max(.5, Math.min(3, 3 - Math.log10(Math.max(w, 1)) * .8)).toFixed(2);
    const self = home > 0 ? Math.min(100, Math.round(Math.max(0, home - imp) / home * 100)) : 0;
    const pr = this.n(E.price), lvl = (this.s(E.price_level) || {}).state, prc = { very_cheap: '#1baf7a', cheap: '#5cc98f', normal: '#e2b400', expensive: '#ef8a3c', very_expensive: '#e34948' }[lvl] || '#e2b400';
    const sky = isDay ? ['#3a74c4', '#8ec0ee'] : ['#0b1230', '#23305e'], grass = isDay ? '#3f7d45' : '#1c3324';
    const pvOn = pv > 15, flowW = (w) => Math.min(5, 1.6 + w / 1200);
    const lbl = (x, y, v, l, col, ent, anc = 'middle') => { const wd = Math.max(v.length, l.length) * 6.6 + 14, x0 = anc === 'start' ? x : anc === 'end' ? x - wd : x - wd / 2;
      return `<g class="lbl" data-act="more" data-e="${ent}"><rect x="${x0}" y="${y - 13}" width="${wd}" height="30" rx="9" fill="rgba(10,14,24,.55)" stroke="${col}" stroke-opacity=".7"/><text x="${x0 + wd / 2}" y="${y + 1}" text-anchor="middle">${v}</text><text class="lb" x="${x0 + wd / 2}" y="${y + 12}" text-anchor="middle">${l}</text></g>`; };
    const D = isDay, lit = home > 150 ? 1 : 0, soc0 = Math.max(0, Math.min(100, soc || 0)), batCol = soc0 < 15 ? '#e34948' : soc0 < 40 ? '#e2b400' : '#3ddc97', batAct = chg > 15 || dis > 15;
    const C = D ? { red: ['#cf5c45', '#b44a36'], grey: ['#b6bcc8', '#a2a8b5'], edge: ['#c4c9d3', '#aeb3bf'], frame: '#8b919e', roof: ['#8a8d93', '#73767d'], fascia: '#e6e8ec', sill: '#e2e0dc' }
                : { red: ['#6c3428', '#57291f'], grey: ['#575b69', '#4a4e5b'], edge: ['#5f6372', '#50545f'], frame: '#424652', roof: ['#3c3e44', '#303237'], fascia: '#4a4d55', sill: '#6a6966' };
    const WL = E.windows || null, wOn = (n) => WL ? [].concat(WL[n] || []).some(e => (this.s(e) || {}).state === 'on') : !!lit;
    const glass = (id, on = lit) => on ? `url(#${id}l)` : `url(#${id}g)`;
    const win = (x, y, w, h, dbl, n) => { const on = n ? wOn(n) : lit; return `<rect x="${x - 1}" y="${y - 1}" width="${w + 2}" height="${h + 2}" fill="${C.frame}" opacity=".55"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.frame}"/>
      ${on ? `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="3" fill="#ffc870" opacity="${D ? .12 : .3}" filter="url(#eled)"/>` : ''}<rect x="${x + 1.8}" y="${y + 1.8}" width="${w - 3.6}" height="${h - 3.6}" fill="${glass('ewin', on)}"/>${!on && D ? `<path d="M${x + 2.5},${y + h - 4} L${x + w * .55},${y + 2.5} L${x + w * .75},${y + 2.5} L${x + 2.5},${y + h * .9}Z" fill="#fff" opacity=".22"/>` : ''}
      ${dbl ? `<rect x="${x + w / 2 - .9}" y="${y}" width="1.8" height="${h}" fill="${C.frame}"/>` : ''}<rect x="${x - 2}" y="${y + h}" width="${w + 4}" height="2.2" rx=".6" fill="${C.sill}"/>`; };
    const roofL = (y) => 36 + (80 - y) * 2.8, roofR = (y) => 324 - (80 - y) * 2.8;
    const tiles = [52, 55.5, 59, 62.5, 66, 69.5, 73, 76.5].map((y, r) => { const l = roofL(y), rr = roofR(y);
      let j = ''; for (let x = l + (r % 2 ? 3 : 0); x < rr - 2; x += 6) j += `M${x.toFixed(1)},${y - 3.5} L${x.toFixed(1)},${y}`;
      return `<line x1="${l}" y1="${y}" x2="${rr}" y2="${y}" stroke="#000" stroke-opacity=".28" stroke-width=".9"/><line x1="${l}" y1="${y + .8}" x2="${rr}" y2="${y + .8}" stroke="#fff" stroke-opacity=".08" stroke-width=".6"/><path d="${j}" stroke="#000" stroke-opacity=".14" stroke-width=".5"/>`; }).join('');
    const MW = 19.5, MH = 11, panel = (x, y) => `<rect x="${x}" y="${y}" width="${MW}" height="${MH}" rx=".4" fill="#c3c8d0"/><rect x="${x + .6}" y="${y + .6}" width="${MW - 1.2}" height="${MH - 1.2}" fill="url(#epv)"/><rect x="${x + .6}" y="${y + .6}" width="${MW - 1.2}" height="${MH - 1.2}" fill="url(#ecell)"/>`;
    const row = (n, y) => [...Array(n)].map((_, i) => [180 - (n * MW + (n - 1) * 1) / 2 + i * (MW + 1), y]);
    const PX = [...row(4, 54.2), ...row(5, 66.2)];
    const panels = `<g>${PX.map(([x, y]) => panel(x, y)).join('')}</g><g clip-path="url(#epvc)"><rect x="125" y="50" width="110" height="30" fill="url(#eglr)"/>${pvOn ? `<rect x="95" y="50" width="26" height="30" fill="url(#eshn)" style="animation:sheen ${Math.max(2.5, 7 - pv / 800)}s linear infinite"/>` : ''}</g>`;
    const pvClip = `<clipPath id="epvc">${PX.map(([x, y]) => `<rect x="${x + .6}" y="${y + .6}" width="${MW - 1.2}" height="${MH - 1.2}"/>`).join('')}</clipPath>`;
    const rays = pvOn ? [0, 1, 2].map(k => `<line x1="330" y1="30" x2="${172 + k * 22}" y2="${62 + k * 3}" stroke="#ffe48a" stroke-width="${Math.min(3, flowW(pv))}" stroke-dasharray="3 7" stroke-linecap="round" opacity=".45" style="animation:dash ${sp(pv)}s linear infinite"/>`).join('') : '';
    const lamp = (x) => `${!D ? `<ellipse cx="${x}" cy="166" rx="9" ry="13" fill="#ffd88a" opacity=".3"/>` : ''}<rect x="${x - 1.6}" y="162" width="3.2" height="5.5" rx="1" fill="${!D ? '#fff1c4' : '#eef1f5'}"/><rect x="${x - 1.6}" y="167" width="3.2" height="1" fill="#8b919e"/>`;
    const wire = 'M18,112 Q36,126 50,136';
    const gridFlow = imp > 15 || exp > 15 ? `<path d="${wire}" fill="none" stroke="${exp > imp ? '#3ddc97' : '#ff7a6b'}" stroke-width="${flowW(Math.max(imp, exp))}" stroke-dasharray="5 7" stroke-linecap="round" style="animation:${exp > imp ? 'dashr' : 'dash'} ${sp(Math.max(imp, exp))}s linear infinite"/>` : '';
    const sunG = D ? `<g transform="translate(340 24)"><circle r="${18 + Math.min(10, pv / 300)}" fill="#ffd65a" opacity="${pvOn ? .25 : .1}" style="animation:glow 3s ease-in-out infinite"/><g style="animation:spin ${pvOn ? Math.max(6, 40 - pv / 150) : 80}s linear infinite">${[...Array(10)].map((_, i) => `<rect x="-2" y="-${20 + Math.min(5, pv / 600)}" width="4" height="7" rx="2" fill="#ffe28a" transform="rotate(${i * 36})"/>`).join('')}</g><circle r="12" fill="${pvOn ? '#ffd34d' : '#e8d9a0'}"/></g>`
      : `<g transform="translate(340 24)"><path d="M5,-12 A13,13 0 1 0 5,12 A9,9 0 1 1 5,-12Z" fill="#f2ecd2"/></g>${[...Array(12)].map((_, i) => `<circle cx="${(i * 61) % 360}" cy="${(i * 23) % 40 + 6}" r="1.2" fill="#fff" style="animation:tw ${2 + i % 3}s ease-in-out ${i * .4}s infinite"/>`).join('')}`;
    const hwrCol = chg > 15 ? '#3ddc97' : '#ff3b30';
    const varta = `<rect x="254.8" y="159.8" width="22.4" height="31.4" fill="${WL && wOn(7) ? 'url(#ewinl)' : D ? '#3b4250' : '#1c2029'}"/>
      ${batAct ? `<rect x="254.8" y="159.8" width="22.4" height="31.4" fill="${hwrCol}" opacity=".6" style="animation:glow 1.6s ease-in-out infinite"/>` : ''}
      <rect x="259" y="165" width="14" height="26.2" fill="#eef0f2"/><rect x="258.4" y="164" width="15.2" height="2" fill="#fafafa"/><rect x="259" y="166" width="14" height="1.2" fill="#2a2d33"/>
      <path d="M260,169.5 l5.5,0 l-1,1.6 l-4.5,0Z M260,171.6 l4.8,0 l-1,1.6 l-3.8,0Z" fill="#3fae49"/>
      <rect x="269.6" y="169" width="2.2" height="20" rx="1" fill="#c9ccd2"/><rect x="269.6" y="${169 + 20 - 20 * soc0 / 100}" width="2.2" height="${20 * soc0 / 100}" rx="1" fill="${batCol}"/>`;
    const LY = E.layout || 'scene', fT = this.n(E.forecast_today), fM = this.n(E.forecast_tomorrow);
    const gCol = exp > imp ? '#3ddc97' : imp > 15 ? '#ff7a6b' : '#8a94a3', bIc = chg > 15 ? 'mdi:battery-charging' : soc0 >= 95 ? 'mdi:battery' : `mdi:battery-${Math.max(10, Math.round(soc0 / 10) * 10)}`.replace('battery-100', 'battery');
    const bSub = chg > 15 ? `lädt ${kw(chg)}` : dis > 15 ? `entlädt ${kw(dis)}` : `ruht · ${P_fmt(E.battery_capacity || 6.5, 1)} kWh`;
    const scene = `<svg viewBox="0 0 360 ${LY === 'scene' ? 236 : 214}"><defs>
      <filter id="ehwr" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter><filter id="eled" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="2.2"/></filter><linearGradient id="eledg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".28"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></linearGradient><linearGradient id="esk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
      <linearGradient id="ered" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.red[0]}"/><stop offset="1" stop-color="${C.red[1]}"/></linearGradient>
      <linearGradient id="egry" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.grey[0]}"/><stop offset="1" stop-color="${C.grey[1]}"/></linearGradient>
      <linearGradient id="eedg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.edge[0]}"/><stop offset="1" stop-color="${C.edge[1]}"/></linearGradient>
      <linearGradient id="eroof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.roof[1]}"/><stop offset="1" stop-color="${C.roof[0]}"/></linearGradient>
      <linearGradient id="eeave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
      <linearGradient id="ewing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${D ? '#cfe0f2' : '#26304a'}"/><stop offset="1" stop-color="${D ? '#7f98b8' : '#1a2032'}"/></linearGradient>
      <linearGradient id="ewinl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3a3"/><stop offset="1" stop-color="#f5b45a"/></linearGradient>
      <linearGradient id="epv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${D ? '#1d2636' : '#11161f'}"/><stop offset="1" stop-color="${D ? '#0b0f17' : '#07090d'}"/></linearGradient>
      <pattern id="ecell" width="2.4" height="2.05" patternUnits="userSpaceOnUse"><rect width="2.4" height="2.05" fill="none" stroke="#3a4a66" stroke-width=".22"/></pattern>
      <linearGradient id="eglr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${D ? .22 : .06}"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#9ec3ff" stop-opacity="${D ? .12 : .03}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="eshn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>${pvClip}</defs>
      <rect width="360" height="236" fill="url(#esk)"/>${sunG}
      <path d="M0,205 Q120,199 200,204 T360,201 L360,236 L0,236Z" fill="${grass}"/><path d="M168,206 L186,206 L194,236 L160,236Z" fill="${D ? '#8d9099' : '#3b3e46'}"/>
      ${LY === 'scene' || LY === 'pins' ? `<g stroke="#3a3530" stroke-width="3" stroke-linecap="round"><line x1="14" y1="106" x2="14" y2="214"/><line x1="4" y1="114" x2="24" y2="114"/><line x1="6" y1="124" x2="22" y2="124"/></g>
      <path d="${wire}" fill="none" stroke="#2a2622" stroke-width="1.5"/>${gridFlow}` : ''}
      <rect x="181" y="38" width="12" height="14" fill="${D ? '#7a7e88' : '#3a3c44'}"/><rect x="179.5" y="36" width="15" height="3" fill="${D ? '#5f636c' : '#2e3036'}"/><rect x="266" y="42" width="3.4" height="12" fill="#26282e"/>
      <path d="M36,80 L120,50 L240,50 L324,80Z" fill="url(#eroof)"/>${tiles}
      <line x1="36" y1="80" x2="120" y2="50" stroke="#2a2c31" stroke-width="1.6"/><line x1="324" y1="80" x2="240" y2="50" stroke="#2a2c31" stroke-width="1.6"/><line x1="120" y1="50" x2="240" y2="50" stroke="#2a2c31" stroke-width="2"/>
      ${panels}
      <rect x="34" y="79" width="292" height="4.5" fill="${C.fascia}"/><rect x="34" y="83.5" width="292" height="2.4" rx="1.2" fill="${D ? '#c3c7ce' : '#3d4048'}"/>
      <rect x="50" y="86" width="260" height="120" fill="url(#egry)"/>
      <rect x="50" y="86" width="8" height="120" fill="url(#eedg)"/><rect x="302" y="86" width="8" height="120" fill="url(#eedg)"/>
      <rect x="58" y="86" width="65" height="120" fill="url(#ered)"/><rect x="237" y="86" width="65" height="120" fill="url(#ered)"/>
      <rect x="123" y="85.4" width="114" height="120.6" fill="url(#egry)"/><line x1="123" y1="86" x2="123" y2="206" stroke="#000" stroke-opacity=".12"/><line x1="237" y1="86" x2="237" y2="206" stroke="#000" stroke-opacity=".12"/>
      <rect x="50" y="86" width="260" height="9" fill="url(#eeave)"/>
      ${(E.eave_led ? (this.s(E.eave_led) || {}).state === 'on' : !isDay) ? `<rect x="36" y="84.2" width="288" height="5" fill="#ffe7a8" opacity=".55" filter="url(#eled)"/><rect x="36" y="85.6" width="288" height="1.3" rx=".6" fill="#fff4d0"/><rect x="40" y="87" width="280" height="26" fill="url(#eledg)"/>` : ''}
      <rect x="44" y="86" width="2.6" height="118" rx="1.3" fill="${D ? '#c3c7ce' : '#3d4048'}"/>
      ${win(131, 96, 16, 24, false, 1)}${win(162, 95, 28, 32, false, 2)}${win(212, 94, 16, 24, false, 3)}${win(246, 95, 44, 32, true, 4)}
      ${win(131, 161, 16, 23, false, 5)}${win(212, 161, 16, 23, false, 6)}
      ${batAct ? `<rect x="247" y="152" width="38" height="47" rx="6" fill="${hwrCol}" opacity=".35" filter="url(#ehwr)" style="animation:glow 1.6s ease-in-out infinite"/>` : ''}<rect x="253.2" y="158.2" width="25.6" height="34.6" fill="${C.frame}"/>${varta}<rect x="251.4" y="192.8" width="29.2" height="2.2" rx=".6" fill="${C.sill}"/>${batAct ? `<rect x="252.4" y="157.4" width="27.2" height="36.2" fill="none" stroke="${hwrCol}" stroke-width="1.8" style="animation:glow 1.6s ease-in-out infinite"/>` : ''}
      <rect x="161" y="158" width="30" height="48" fill="${C.frame}"/><rect x="163" y="160" width="26" height="46" fill="${D ? '#b8bec9' : '#4c5160'}"/>
      ${[0, 1, 2, 3].map(k => `<rect x="173" y="${165 + k * 9.6}" width="6.4" height="6.4" fill="${(WL ? wOn(8) : lit && !D) ? '#ffd88a' : '#363b46'}"/>`).join('')}<rect x="167" y="170" width="1.4" height="28" rx=".7" fill="#e3e6eb"/>
      ${lamp(154)}${lamp(198)}
      <text x="294" y="${LY === 'pins' ? 199 : 155}" text-anchor="middle" style="font-size:7px;font-weight:600;fill:${D ? '#ece7df' : '#a39f99'}">32c</text>
      <rect x="48" y="204" width="264" height="3.5" fill="${D ? '#5d3e39' : '#3a2723'}"/><rect x="156" y="205" width="40" height="3" fill="${D ? '#c9ccd2' : '#4a4d55'}"/>
      ${rays}
      ${lbl(268, 20, kw(pv), 'Solar', '#ffd65a', E.pv)}
      ${LY === 'scene' ? `${lbl(8, 217, exp > imp ? kw(exp) : kw(imp), exp > imp ? 'Einspeisung' : 'Netzbezug', exp > imp ? '#3ddc97' : '#ff7a6b', exp > imp ? E.grid_export : E.grid_import, 'start')}
      ${lbl(118, 217, kw(home), 'Haus', '#5aa9ff', E.home)}
      ${lbl(354, 217, soc != null ? `Varta ${P_fmt(soc, 0)} %` : 'Varta', chg > 15 ? 'lädt ' + kw(chg) : dis > 15 ? 'liefert ' + kw(dis) : `${P_fmt(E.battery_capacity || 6.5, 1)} kWh`, batCol, E.battery_soc, 'end')}` : ''}
      ${LY === 'pins' ? `<path d="M22,70 L14,104" stroke="${gCol}" stroke-opacity=".8" stroke-width="1.2" stroke-dasharray="2 2"/>
        ${lbl(6, 56, kw(Math.max(imp, exp)), exp > imp ? 'Einspeisung' : imp > 15 ? 'Netzbezug' : 'Netz', gCol, exp > imp ? E.grid_export : E.grid_import, 'start')}
        ${lbl(180, 142, kw(home), 'Haus', '#5aa9ff', E.home)}
        ${lbl(269.5, 142, soc != null ? `${P_fmt(soc, 0)} %` : '–', chg > 15 ? 'lädt' : dis > 15 ? 'entlädt' : 'Varta', batCol, E.battery_soc)}` : ''}
    </svg>`;
    const fx = (ic, t, v, sub, col, ent, bar) => `<div class="fx" data-act="more" data-e="${ent}" style="--fc:${col}"><div class="k">${P_icon(ic, 14)}${t}</div><div class="v">${v}</div><div class="s">${sub}</div>${bar != null ? `<div class="ring"><i style="width:${bar}%;background:${col}"></i></div>` : ''}</div>`;
    let mid = '';
    if (LY === 'tiles') mid = `<div class="fl3">
        ${fx('mdi:transmission-tower', 'Netz', kw(Math.max(imp, exp)), exp > imp ? `${P_icon('mdi:arrow-up', 12)}Einspeisung` : imp > 15 ? `${P_icon('mdi:arrow-down', 12)}Bezug` : 'kein Austausch', gCol, exp > imp ? E.grid_export : E.grid_import)}
        ${fx('mdi:home-lightning-bolt-outline', 'Haus', kw(home), 'Verbrauch jetzt', '#5aa9ff', E.home)}
        ${fx(bIc, 'Varta', soc != null ? `${P_fmt(soc, 0)} %` : '–', bSub, batCol, E.battery_soc, soc0)}</div>`;
    if (LY === 'flow') { const fromBat = dis, fromGrid = imp, fromSun = Math.max(0, home - fromBat - fromGrid), tot = Math.max(1, fromSun + fromBat + fromGrid);
      const seg = [[fromSun, '#ffc23d', 'mdi:white-balance-sunny', 'Solar', E.pv], [fromBat, '#3ddc97', 'mdi:home-battery-outline', 'Akku', E.battery_power || E.battery_soc], [fromGrid, '#ff7a6b', 'mdi:transmission-tower', 'Netz', E.grid_import]];
      mid = `<div class="flw"><div class="fh"><span>${P_icon('mdi:home-lightning-bolt-outline', 14)}Haus braucht</span><b data-act="more" data-e="${E.home}">${kw(home)}</b></div>
        <div class="fb">${seg.filter(x => x[0] > 0).map(([w, c]) => `<i style="flex:${w};background:${c}"></i>`).join('')}</div>
        <div class="fg">${seg.map(([w, c, ic, l, e]) => `<span data-act="more" data-e="${e}" style="opacity:${w > 0 ? 1 : .45}">${P_icon(ic, 13)}<em style="background:${c}"></em>${l} <b>${kw(w)}</b></span>`).join('')}</div>
        <div class="fbt" data-act="more" data-e="${E.battery_soc}">${P_icon(bIc, 16)}<span>Varta <b>${soc != null ? P_fmt(soc, 0) + ' %' : '–'}</b> · ${bSub}</span><div class="ring"><i style="width:${soc0}%;background:${batCol}"></i></div></div>
        ${exp > 15 ? `<div class="fbt" data-act="more" data-e="${E.grid_export}">${P_icon('mdi:transmission-tower-export', 16)}<span>Einspeisung <b>${kw(exp)}</b></span></div>` : ''}</div>`; }
    if (LY === 'ring') {
      const icons = [];
      const node = (x, ic, v, l, col, ent, pct) => { const C2 = 2 * Math.PI * 23; icons.push(`<div class="fic" style="left:${(x / 3.6).toFixed(2)}%;color:${col}">${P_icon(ic, 22)}</div>`); return `<g class="lbl" data-act="more" data-e="${ent}" transform="translate(${x} 34)"><circle r="23" fill="#1b202b" stroke="rgba(255,255,255,.1)" stroke-width="4"/>${pct != null ? `<circle r="23" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(C2 * pct / 100).toFixed(1)} ${C2.toFixed(1)}" transform="rotate(-90)"/>` : `<circle r="23" fill="none" stroke="${col}" stroke-opacity=".6" stroke-width="2"/>`}
        <text y="44" text-anchor="middle" style="font-size:14px">${v}</text><text class="lb" y="57" text-anchor="middle" style="font-size:10.5px">${l}</text></g>`; };
      const link = (x1, x2, w, col, rev) => `<line x1="${x1}" y1="34" x2="${x2}" y2="34" stroke="rgba(255,255,255,.12)" stroke-width="3" stroke-linecap="round"/>${w > 15 ? `<line x1="${x1}" y1="34" x2="${x2}" y2="34" stroke="${col}" stroke-width="${Math.min(5, flowW(w))}" stroke-dasharray="2 9" stroke-linecap="round" style="animation:${rev ? 'dashr' : 'dash'} ${sp(w)}s linear infinite"/>` : ''}`;
      mid = `<div class="frg"><div class="frw"><svg viewBox="0 0 360 96">${link(80, 152, Math.max(imp, exp), gCol, exp > imp)}${link(208, 280, Math.max(chg, dis), batCol, dis > chg)}
        ${node(52, exp > imp ? 'mdi:arrow-up-bold' : 'mdi:arrow-down-bold', kw(Math.max(imp, exp)), exp > imp ? 'Einspeisung' : 'Netzbezug', gCol, exp > imp ? E.grid_export : E.grid_import)}
        ${node(180, 'mdi:home-lightning-bolt-outline', kw(home), 'Haus', '#5aa9ff', E.home)}
        ${node(308, bIc, soc != null ? `${P_fmt(soc, 0)} %` : '–', chg > 15 ? `lädt ${kw(chg)}` : dis > 15 ? `entlädt ${kw(dis)}` : 'Varta · ruht', batCol, E.battery_soc, soc0)}</svg>${icons.join('')}</div></div>`;
    }
    if (LY === 'line') mid = `<div class="fln">
        <span data-act="more" data-e="${exp > imp ? E.grid_export : E.grid_import}" style="color:${gCol}">${P_icon('mdi:transmission-tower', 15)}<b>${kw(Math.max(imp, exp))}</b><small>${exp > imp ? 'Einspeisung' : imp > 15 ? 'Bezug' : 'Netz'}</small></span>
        <span data-act="more" data-e="${E.home}" style="color:#5aa9ff">${P_icon('mdi:home-lightning-bolt-outline', 15)}<b>${kw(home)}</b><small>Haus</small></span>
        <span data-act="more" data-e="${E.battery_soc}" style="color:${batCol}">${P_icon(bIc, 15)}<b>${soc != null ? P_fmt(soc, 0) + ' %' : '–'}</b><small>${chg > 15 ? 'lädt' : dis > 15 ? 'entlädt' : 'Varta'}</small></span></div>`;
    return `<div class="t full en"><div style="position:relative">${scene}<div class="eh"><span>${P_icon('mdi:lightning-bolt', 14)}Energie</span></div></div>${mid}
      <div class="st3"><div class="sb"><div class="k">${P_icon('mdi:leaf', 13)}Autark</div><div class="v">${self} %</div><div class="ring"><i style="width:${self}%;background:#3ddc97"></i></div></div>
        <div class="sb" ${E.pv_today ? `data-act="more" data-e="${E.pv_today}"` : ''}><div class="k">${P_icon('mdi:solar-power-variant', 13)}Heute</div><div class="v">${day != null ? P_fmt(day, 1) + ' kWh' : '–'}${fT != null ? `<small style="font-size:11px;font-weight:500;color:var(--p-fg2)"> / ${P_fmt(fT, 1)}</small>` : ''}</div><div class="ring"><i style="width:${Math.min(100, (day || 0) / (fT || E.pv_day_max || 30) * 100)}%;background:#ffc23d"></i></div></div>
        ${fM != null ? `<div class="sb" data-act="more" data-e="${E.forecast_tomorrow}"><div class="k">${P_icon(fM >= (fT || 0) ? 'mdi:weather-sunny' : 'mdi:weather-partly-cloudy', 13)}Morgen</div><div class="v">${P_fmt(fM, 1)} kWh</div><div class="ring"><i style="width:${Math.min(100, fM / Math.max(fM, fT || 0, 1) * 100)}%;background:#ffd65a"></i></div></div></div></div>` : `<div class="sb" ${E.price ? `data-act="more" data-e="${E.price}"` : ''}><div class="k">${P_icon('mdi:currency-eur', 13)}Strompreis</div><div class="v" style="color:${prc}">${pr != null ? P_fmt(pr, 1) + ' ct' : '–'}</div><div class="ring"><i style="width:${pr != null ? Math.min(100, pr / 70 * 100) : 0}%;background:${prc}"></i></div></div></div></div>`}`;
};
window.dispatchEvent(new Event('handy-energie'));
