// Raum-Leuchten – Zeichnungen der Leuchten für die Raum-Karte (v1.2.1)
window.RaumLeuchten = {
  draw(f, st, on, col, al, rgba, id) {
    let svg = '', ents = [];
    if (f.type === 'globes') {
      ents = f.bulbs || [];
      const P = [[72, 128], [122, 84], [172, 150], [222, 110], [22, 100]];
      const gl = ents.map((e, i) => {
        const [x, y] = P[i % P.length], c = col(e), a = al(e), g = `${id}g${i}`;
        return `<g data-act="toggle" data-e="${e}" style="cursor:pointer">
          <line x1="${x}" y1="0" x2="${x}" y2="${y - 30}" stroke="#05070c" stroke-width="2.5"/><rect x="${x - 6}" y="${y - 34}" width="12" height="7" rx="2" fill="#2a1d16"/>
          ${c ? `<circle cx="${x}" cy="${y}" r="62" fill="url(#${g}h)" opacity="${a.toFixed(2)}"/>` : ''}
          <defs><radialGradient id="${g}h"><stop offset="0" stop-color="${c ? rgba(c, .75) : '#000'}"/><stop offset="1" stop-color="${c ? rgba(c, 0) : '#000'}"/></radialGradient>
          <radialGradient id="${g}f" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="${c ? '#fff' : '#3a4152'}"/><stop offset=".28" stop-color="${c ? rgba(c, 1) : '#262c3a'}"/><stop offset="1" stop-color="${c ? rgba(c.map(v => v * .55), .85) : '#161b26'}"/></radialGradient></defs>
          <circle cx="${x}" cy="${y}" r="28" fill="url(#${g}f)" stroke="${c ? rgba(c, .9) : 'rgba(255,255,255,.18)'}" stroke-width="1.5"/>
          <ellipse cx="${x - 9}" cy="${y - 11}" rx="8" ry="5" fill="#fff" opacity=".22" transform="rotate(-30 ${x - 9} ${y - 11})"/></g>`;
      }).join('');
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet">${gl}</svg>`;
    } else if (f.type === 'bar') {
      ents = [f.up, f.down].filter(Boolean);
      const cu = col(f.up), cd = col(f.down), au = al(f.up), ad = al(f.down);
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs>
        <linearGradient id="${id}u" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${cu ? rgba(cu, .85) : '#000'}"/><stop offset="1" stop-color="${cu ? rgba(cu, 0) : '#000'}"/></linearGradient>
        <linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cd ? rgba(cd, .9) : '#000'}"/><stop offset="1" stop-color="${cd ? rgba(cd, 0) : '#000'}"/></linearGradient></defs>
        <g data-act="toggle" data-e="${f.up}" style="cursor:pointer"><rect x="0" y="0" width="244" height="104" fill="transparent"/>${cu ? `<path d="M14,104 L230,104 L244,0 L0,0 Z" fill="url(#${id}u)" opacity="${au.toFixed(2)}"/>` : ''}</g>
        <g data-act="toggle" data-e="${f.down}" style="cursor:pointer"><rect x="0" y="126" width="244" height="74" fill="transparent"/>${cd ? `<path d="M26,126 L218,126 L244,200 L0,200 Z" fill="url(#${id}d)" opacity="${ad.toFixed(2)}"/>` : ''}</g>
        <line x1="70" y1="0" x2="70" y2="104" stroke="${cu ? rgba(cu, .9) : '#0a0d14'}" stroke-width="1.5"/><line x1="174" y1="0" x2="174" y2="104" stroke="${cu ? rgba(cu, .9) : '#0a0d14'}" stroke-width="1.5"/>
        <rect x="16" y="104" width="212" height="22" rx="11" fill="#0b0e16" stroke="rgba(255,255,255,.12)"/>
        <rect x="24" y="103" width="196" height="3" rx="1.5" fill="${cu ? rgba(cu, 1) : '#2a3040'}"/>
        <rect x="24" y="124" width="196" height="3" rx="1.5" fill="${cd ? rgba(cd, 1) : '#2a3040'}"/></svg>`;
    } else if (f.type === 'spots') {
      ents = f.bulbs || [];
      const n = ents.length || 1, xs = ents.map((e, i) => 244 * (i + .5) / n);
      const sp = ents.map((e, i) => {
        const x = xs[i], c = col(e), a = al(e), g = `${id}s${i}`;
        return `<g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="${x - 122 / n}" y="0" width="${244 / n}" height="200" fill="transparent"/>
          ${c ? `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgba(c, .75)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient><radialGradient id="${g}r"><stop offset="0" stop-color="${rgba(c, .55)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient></defs>
          <path d="M${x - 15},40 L${x + 15},40 L${x + 62},196 L${x - 62},196 Z" fill="url(#${g})" opacity="${a.toFixed(2)}"/><ellipse cx="${x}" cy="190" rx="70" ry="12" fill="url(#${g}r)" opacity="${a.toFixed(2)}"/><ellipse cx="${x}" cy="36" rx="44" ry="14" fill="url(#${g}r)" opacity="${a.toFixed(2)}"/>` : ''}
          <ellipse cx="${x}" cy="36" rx="19" ry="6" fill="${c ? '#fff' : '#141824'}" stroke="${c ? rgba(c, 1) : 'rgba(255,255,255,.25)'}" stroke-width="2.5"/></g>`;
      }).join('');
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet">${sp}</svg>`;
    } else if (f.type === 'pendants') {
      ents = f.bulbs || [];
      const n = ents.length || 1, xs = ents.map((e, i) => 50 + 144 * (n > 1 ? i / (n - 1) : .5));
      const pd = ents.map((e, i) => {
        const x = xs[i], c = col(e), a = al(e), g = `${id}p${i}`;
        return `<g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="${x - 72 / n}" y="0" width="${144 / n}" height="200" fill="transparent"/>
          ${c ? `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgba(c, .8)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient><radialGradient id="${g}r"><stop offset="0" stop-color="${rgba(c, .6)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient></defs>
          <path d="M${x - 9},132 L${x + 9},132 L${x + 34},198 L${x - 34},198 Z" fill="url(#${g})" opacity="${a.toFixed(2)}"/><ellipse cx="${x}" cy="193" rx="40" ry="8" fill="url(#${g}r)" opacity="${a.toFixed(2)}"/>` : ''}
          <line x1="${x}" y1="14" x2="${x}" y2="92" stroke="#05070c" stroke-width="2"/>
          <path d="M${x - 9},92 L${x + 9},92 L${x + 10},96 L${x + 10},128 L${x + 9},132 L${x - 9},132 L${x - 10},128 L${x - 10},96 Z" fill="#0a0c12" stroke="rgba(255,255,255,.16)"/>
          <line x1="${x - 3}" y1="96" x2="${x - 3}" y2="128" stroke="rgba(255,255,255,.07)" stroke-width="3"/>
          <ellipse cx="${x}" cy="132" rx="8" ry="2.2" fill="${c ? rgba(c, 1) : '#232838'}"/></g>`;
      }).join('');
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><rect x="${xs[0] - 22}" y="6" width="${xs[n - 1] - xs[0] + 44}" height="8" rx="2" fill="#0a0c12" stroke="rgba(255,255,255,.14)"/>${pd}</svg>`;
    } else if (f.type === 'lantern') {
      ents = f.bulbs || [];
      const P = [[102, 112], [142, 86], [124, 138], [110, 74]], so = f.socket && st(f.socket), sOff = so && so.state !== 'on';
      const bl = ents.map((e, i) => {
        const [x, y] = P[i % P.length], c = sOff ? null : col(e), a = al(e), g = `${id}l${i}`;
        return `<g data-act="toggle" data-e="${sOff ? f.socket : e}" style="cursor:pointer"><rect x="${x - 18}" y="${y - 20}" width="36" height="${196 - y + 20}" fill="transparent"/>
          ${c ? `<defs><radialGradient id="${g}"><stop offset="0" stop-color="${rgba(c, .8)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient></defs><circle cx="${x}" cy="${y - 2}" r="46" fill="url(#${g})" opacity="${a.toFixed(2)}"/>` : ''}
          <line x1="${x}" y1="${y + 24}" x2="${x}" y2="186" stroke="#0a0c12" stroke-width="3"/><rect x="${x - 6}" y="${y + 9}" width="12" height="16" rx="2" fill="#11141c" stroke="rgba(255,255,255,.12)"/><rect x="${x - 4.5}" y="${y + 5}" width="9" height="5" fill="#8b8f98"/>
          <path d="M${x - 4.5},${y + 5} C${x - 5},${y + 1} ${x - 11},${y - 3} ${x - 11},${y - 10} A11,11 0 1 1 ${x + 11},${y - 10} C${x + 11},${y - 3} ${x + 5},${y + 1} ${x + 4.5},${y + 5} Z" fill="${c ? rgba(c, .35) : 'rgba(255,255,255,.05)'}" stroke="${c ? rgba(c, .9) : 'rgba(255,255,255,.28)'}" stroke-width="1.2"/>
          <path d="M${x - 3},${y + 4} L${x - 3},${y - 14} M${x + 3},${y + 4} L${x + 3},${y - 14}" stroke="${c ? '#fff3c4' : 'rgba(255,255,255,.22)'}" stroke-width="${c ? 1.8 : 1}" stroke-linecap="round"/></g>`;
      }).join('');
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet">
        <rect x="70" y="22" width="104" height="168" fill="rgba(255,255,255,.035)"/>
        <line x1="86" y1="28" x2="86" y2="184" stroke="#151924" stroke-width="3"/><line x1="158" y1="28" x2="158" y2="184" stroke="#151924" stroke-width="3"/>
        ${bl}
        <rect x="104" y="4" width="36" height="5" rx="1" fill="#0a0c12" stroke="rgba(255,255,255,.14)"/><rect x="118" y="8" width="8" height="10" fill="#0a0c12"/>
        <rect x="64" y="16" width="116" height="10" rx="1.5" fill="#0a0c12" stroke="rgba(255,255,255,.16)"/>
        <rect x="70" y="26" width="6" height="162" fill="#0a0c12" stroke="rgba(255,255,255,.1)"/><rect x="168" y="26" width="6" height="162" fill="#0a0c12" stroke="rgba(255,255,255,.1)"/>
        <rect x="66" y="186" width="112" height="9" rx="1.5" fill="#0a0c12" stroke="rgba(255,255,255,.16)"/></svg>`;
      if (sOff) f = { ...f, _sOff: true };
    } else if (f.type === 'nightstands') {
      ents = f.bulbs || [];
      const X = [37, 207];
      const lamp = (e, i) => {
        const x = X[i % 2], c = col(e), a = al(e), g = `${id}n${i}`;
        const body = `M${x - 12},92 C${x - 25},96 ${x - 23},128 ${x - 13},135 L${x + 13},135 C${x + 23},128 ${x + 25},96 ${x + 12},92 Z`;
        let lat = ''; for (let k = -54; k <= 54; k += 6) lat += `M${x + k - 26},138 L${x + k + 26},88 M${x + k + 26},138 L${x + k - 26},88 `;
        return `<g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="${x - 34}" y="52" width="68" height="120" fill="transparent"/>
          <defs><clipPath id="${g}c"><path d="${body}"/></clipPath>
          ${c ? `<radialGradient id="${g}h"><stop offset="0" stop-color="${rgba(c, .7)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient>
          <radialGradient id="${g}f" cx=".5" cy=".55" r=".65"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${rgba(c, 1)}"/><stop offset="1" stop-color="${rgba(c.map(v => v * .6), 1)}"/></radialGradient>` : ''}</defs>
          ${c ? `<circle cx="${x}" cy="112" r="66" fill="url(#${g}h)" opacity="${a.toFixed(2)}"/><ellipse cx="${x}" cy="142" rx="34" ry="5" fill="${rgba(c, .5)}" opacity="${a.toFixed(2)}"/>` : ''}
          <path d="${body}" fill="${c ? `url(#${g}f)` : '#1d1a17'}"/>
          <path d="${lat}" clip-path="url(#${g}c)" stroke="${c ? '#b98a4f' : '#5c4a36'}" stroke-width="2.4" fill="none"/>
          <path d="${body}" fill="none" stroke="${c ? '#c99d62' : '#4a3c2d'}" stroke-width="1.2"/>
          <ellipse cx="${x}" cy="92" rx="12" ry="3" fill="${c ? rgba(c, .9) : '#100e0c'}" stroke="${c ? '#c99d62' : '#4a3c2d'}"/>
          <rect x="${x - 14}" y="134" width="28" height="7" rx="3" fill="${c ? '#c08d58' : '#4b3a29'}"/></g>`;
      };
      const stand = (x) => `<rect x="${x - 29}" y="142" width="58" height="28" rx="3" fill="#1b1f29" stroke="rgba(255,255,255,.16)"/><line x1="${x - 29}" y1="156" x2="${x + 29}" y2="156" stroke="rgba(255,255,255,.1)"/><circle cx="${x}" cy="163" r="2" fill="rgba(255,255,255,.35)"/>`;
      const tufts = [0, 1, 2, 3, 4, 5].map(k => `<circle cx="${94 + k * 11.2}" cy="112" r="1.2" fill="rgba(0,0,0,.35)"/>`).join('');
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet">
        <rect x="74" y="96" width="96" height="58" rx="4" fill="#2b2420" stroke="rgba(255,255,255,.08)"/>${tufts}
        <path d="M86,140 C86,128 90,126 104,127 C116,127 118,130 118,140 Z M126,140 C126,130 128,127 140,127 C154,126 158,128 158,140 Z" fill="#3a3a40"/>
        <rect x="66" y="140" width="112" height="14" rx="3" fill="#3a302b"/><path d="M60,152 L184,152 L192,200 L52,200 Z" fill="#4a4540"/><path d="M60,158 L184,158 L190,200 L54,200 Z" fill="#6b665f" opacity=".55"/>
        ${stand(X[0])}${stand(X[1])}${ents.slice(0, 2).map(lamp).join('')}</svg>`;
    } else if (f.type === 'ceiling') {
      ents = [f.entity];
      const e = f.entity, c = col(e), a = al(e), g = `${id}cl`, cx = 122, cy = 92;
      let lat = ''; for (let k = -160; k <= 160; k += 6.5) lat += `M${cx + k - 50},${cy + 50} L${cx + k + 50},${cy - 50} M${cx + k + 50},${cy + 50} L${cx + k - 50},${cy - 50} `;
      let rays = ''; if (c) for (let n = 0; n < 120; n++) { const w = n * Math.PI / 60 + (n % 3) * .012, r0 = 46, r1 = 150 + (n % 5) * 14; rays += `<line x1="${(cx + Math.cos(w) * r0 * 1.5).toFixed(1)}" y1="${(cy + Math.sin(w) * r0).toFixed(1)}" x2="${(cx + Math.cos(w) * r1 * 1.5).toFixed(1)}" y2="${(cy + Math.sin(w) * r1).toFixed(1)}" stroke="${rgba(c, n % 2 ? .4 : .2)}" stroke-width="${n % 4 ? .9 : 2}"/>`; }
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="${g}c"><ellipse cx="${cx}" cy="${cy}" rx="66" ry="40"/></clipPath>
        ${c ? `<radialGradient id="${g}h"><stop offset="0" stop-color="${rgba(c, .85)}"/><stop offset=".35" stop-color="${rgba(c, .35)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient>
        <radialGradient id="${g}m"><stop offset=".25" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="${g}k"><ellipse cx="${cx}" cy="${cy}" rx="200" ry="130" fill="url(#${g}m)"/></mask>
        <radialGradient id="${g}f" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#fff3d6"/><stop offset=".45" stop-color="${rgba(c, 1)}"/><stop offset="1" stop-color="${rgba(c.map(v => v * .6), 1)}"/></radialGradient>` : ''}</defs>
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        ${c ? `<g opacity="${a.toFixed(2)}"><ellipse cx="${cx}" cy="${cy}" rx="200" ry="130" fill="url(#${g}h)"/><g mask="url(#${g}k)">${rays}</g></g>` : ''}
        <ellipse cx="${cx}" cy="${cy + 3}" rx="68" ry="42" fill="rgba(0,0,0,.35)"/>
        <ellipse cx="${cx}" cy="${cy}" rx="66" ry="40" fill="${c ? `url(#${g}f)` : '#1d1a17'}"/>
        <path d="${lat}" clip-path="url(#${g}c)" stroke="${c ? '#b27a3c' : '#5c4a36'}" stroke-width="2" fill="none" opacity="${c ? .85 : 1}"/>
        <ellipse cx="${cx}" cy="${cy}" rx="66" ry="40" fill="none" stroke="${c ? '#d9a865' : '#4a3c2d'}" stroke-width="2"/>
        <ellipse cx="${cx}" cy="${cy + 8}" rx="30" ry="19" fill="${c ? '#7a4f26' : '#2a2119'}" stroke="${c ? '#c99555' : '#4a3c2d'}" stroke-width="2.5" stroke-dasharray="4 2"/>
        <ellipse cx="${cx}" cy="${cy + 9}" rx="21" ry="13" fill="${c ? '#ffe3a8' : '#0e0c0a'}" stroke="${c ? '#e8b878' : '#5c4a36'}" stroke-width="1.5"/>
        ${c ? `<ellipse cx="${cx}" cy="${cy + 8}" rx="9" ry="7" fill="#fff" opacity=".9"/><path d="M${cx - 2.5},${cy + 3} L${cx - 2.5},${cy + 13} M${cx + 2.5},${cy + 3} L${cx + 2.5},${cy + 13}" stroke="#ffb347" stroke-width="1.4" stroke-linecap="round"/>` : `<ellipse cx="${cx}" cy="${cy + 8}" rx="7" ry="5.5" fill="none" stroke="rgba(255,255,255,.2)"/>`}</g></svg>`;
    } else if (f.type === 'spotbar') {
      ents = f.bulbs || [];
      const n = ents.length || 1, x0 = 26, y0 = 64, x1 = 218, y1 = 40, ang = f.angles || [-38, 8, 40, -20, 25];
      const heads = ents.map((e, i) => {
        const t = n === 1 ? .5 : .12 + .76 * i / (n - 1), hx = x0 + (x1 - x0) * t, hy = y0 + (y1 - y0) * t + 10, c = col(e), a = al(e), g = `${id}b${i}`, r = ang[i % ang.length];
        return `<g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="${hx - 40}" y="0" width="80" height="200" fill="transparent"/>
          <line x1="${hx}" y1="${hy - 10}" x2="${hx}" y2="${hy}" stroke="#2a2f3a" stroke-width="5"/>
          <g transform="rotate(${r} ${hx} ${hy})">
          ${c ? `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgba(c, .7)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient></defs>
          <path d="M${hx - 13},${hy + 30} L${hx + 13},${hy + 30} L${hx + 58},${hy + 210} L${hx - 58},${hy + 210} Z" fill="url(#${g})" opacity="${a.toFixed(2)}"/>` : ''}
          <path d="M${hx - 7},${hy} L${hx + 7},${hy} L${hx + 15},${hy + 30} L${hx - 15},${hy + 30} Z" fill="#20242d" stroke="rgba(255,255,255,.18)"/>
          <ellipse cx="${hx}" cy="${hy + 30}" rx="15" ry="5" fill="${c ? '#fff' : '#0d1017'}" stroke="${c ? rgba(c, 1) : 'rgba(255,255,255,.25)'}" stroke-width="2.5"/></g></g>`;
      }).join('');
      const glow = ents.map((e, i) => { const c = col(e); if (!c) return ''; const t = n === 1 ? .5 : .12 + .76 * i / (n - 1); return `<ellipse cx="${x0 + (x1 - x0) * t}" cy="${y0 + (y1 - y0) * t}" rx="70" ry="40" fill="${rgba(c, .28 * al(e))}"/>`; }).join('');
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><g style="filter:blur(14px)">${glow}</g>
        <ellipse cx="122" cy="${(y0 + y1) / 2 - 4}" rx="20" ry="7" fill="#2a2f3a"/>
        <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#2a2f3a" stroke-width="6" stroke-linecap="round"/>${heads}</svg>`;
    } else if (f.type === 'dart') {
      ents = [f.entity];
      const e = f.entity, c = col(e), a = al(e), g = `${id}dt`, cx = 122, cy = 128, R = 60;
      const seg = Array.from({ length: 20 }, (_, i) => { const w0 = (i - .5) * Math.PI / 10 - Math.PI / 2, w1 = w0 + Math.PI / 10, P = (w, r) => `${(cx + Math.cos(w) * r).toFixed(1)},${(cy + Math.sin(w) * r).toFixed(1)}`;
        const ring = (r0, r1, fill) => `<path d="M${P(w0, r0)} L${P(w0, r1)} A${r1},${r1} 0 0 1 ${P(w1, r1)} L${P(w1, r0)} A${r0},${r0} 0 0 0 ${P(w0, r0)} Z" fill="${fill}"/>`;
        const dk = i % 2 === 0, base = dk ? '#15161a' : '#e9dfc6', rg = dk ? '#d6332b' : '#1f9a55';
        return ring(6, R * .84, base) + ring(R * .84, R * .92, rg) + ring(R * .5, R * .56, rg); }).join('');
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs>
        ${c ? `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgba(c, .8)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient><radialGradient id="${g}r"><stop offset="0" stop-color="${rgba(c, .5)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient>` : ''}</defs>
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        ${c ? `<ellipse cx="${cx}" cy="${cy - 6}" rx="${R + 34}" ry="${R + 26}" fill="url(#${g}r)" opacity="${a.toFixed(2)}"/>` : ''}
        <circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="#101114" stroke="rgba(255,255,255,.12)"/>
        <g opacity="${c ? 1 : .45}">${seg}<circle cx="${cx}" cy="${cy}" r="6" fill="#1f9a55"/><circle cx="${cx}" cy="${cy}" r="2.6" fill="#d6332b"/></g>
        ${c ? `<path d="M${cx - 9},34 L${cx + 9},34 L${cx + 74},${cy + 40} L${cx - 74},${cy + 40} Z" fill="url(#${g})" opacity="${(.55 * a).toFixed(2)}"/>` : ''}
        <rect x="${cx - 4}" y="6" width="8" height="10" rx="2" fill="#20242d"/>
        <path d="M${cx - 11},14 L${cx + 11},14 L${cx + 13},34 L${cx - 13},34 Z" fill="#20242d" stroke="rgba(255,255,255,.18)"/>
        <ellipse cx="${cx}" cy="34" rx="13" ry="4" fill="${c ? '#fff' : '#0d1017'}" stroke="${c ? rgba(c, 1) : 'rgba(255,255,255,.25)'}" stroke-width="2"/></g></svg>`;
    } else if (f.type === 'ledframe') {
      ents = [f.entity];
      const e = f.entity, st0 = st(e), isOn = on(e), lc = st0 && st0.attributes.rgb_color, a = isOn ? al(e) : 0;
      const PAL = [[255, 196, 140], [255, 160, 170], [190, 230, 200], [200, 190, 255], [255, 230, 160]];
      const pts = []; for (let y = 188; y >= 22; y -= 8) pts.push([62, y]); for (let x = 70; x <= 174; x += 8) pts.push([x, 14]); for (let y = 22; y <= 188; y += 8) pts.push([182, y]); for (let x = 190; x <= 236; x += 8) pts.push([x, 194]);
      const dots = pts.map(([x, y], i) => { const c = lc || PAL[i % PAL.length]; return `<circle cx="${x}" cy="${y}" r="2.3" fill="${isOn ? rgba(c, 1) : '#3a3f4b'}"/>`; }).join('');
      const halo = isOn ? `<g style="filter:blur(8px)" opacity="${a.toFixed(2)}"><path d="M62,194 L62,14 L182,14 L182,194 L240,194" fill="none" stroke="${rgba(lc || [255, 190, 150], .9)}" stroke-width="14"/></g>` : '';
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet">
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        ${halo}<rect x="70" y="22" width="104" height="178" fill="#0b0d12"/>
        <path d="M70,200 L70,22 L174,22 L174,200" fill="none" stroke="${isOn ? '#e8e4dc' : '#3c414c'}" stroke-width="7"/>
        <rect x="174" y="196" width="70" height="4" fill="${isOn ? '#d9d3c8' : '#2e333d'}"/>${dots}</g></svg>`;
    } else if (f.type === 'slats') {
      ents = [f.entity];
      const e = f.entity, c = col(e), a = al(e), g = `${id}sl`, cx = 122, cy = 112, RX = 92, RY = 52;
      let rib = ''; for (let k = -9; k <= 9; k++) { const rx = Math.abs(RX * Math.sin(k * Math.PI / 20)); rib += `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${RY}" fill="none" stroke="${c ? '#4a2c1c' : '#2b211b'}" stroke-width="${k % 2 ? 4.5 : 6}"/>`; }
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs>${c ? `<radialGradient id="${g}"><stop offset="0" stop-color="${rgba(c, .9)}"/><stop offset=".5" stop-color="${rgba(c, .35)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient>` : ''}<clipPath id="${g}c"><ellipse cx="${cx}" cy="${cy}" rx="${RX}" ry="${RY}"/></clipPath></defs>
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        ${c ? `<ellipse cx="${cx}" cy="${cy}" rx="130" ry="96" fill="url(#${g})" opacity="${a.toFixed(2)}"/>` : ''}
        <ellipse cx="${cx}" cy="8" rx="16" ry="4" fill="#8a8d93"/><line x1="${cx}" y1="8" x2="${cx}" y2="${cy - RY}" stroke="#8a8d93" stroke-width="1.2"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${RX}" ry="${RY}" fill="${c ? rgba(c, .18 + .25 * a) : '#14110f'}"/>
        <g clip-path="url(#${g}c)">${rib}</g>
        <rect x="${cx - 4}" y="${cy - 22}" width="8" height="14" rx="2" fill="#2a2f3a"/>
        <ellipse cx="${cx}" cy="${cy - 2}" rx="7" ry="8" fill="${c ? '#fff' : '#1c2029'}" stroke="${c ? rgba(c, 1) : 'rgba(255,255,255,.2)'}" stroke-width="1.5"/></g></svg>`;
    } else if (f.type === 'sconce') {
      ents = [f.entity];
      const e = f.entity, c = col(e), a = al(e), g = `${id}sc`, m = f.side === 'right' ? -1 : 1, dx = 122 - m * 22, bx = 122 + m * 14;
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs>${c ? `<radialGradient id="${g}"><stop offset="0" stop-color="${rgba(c, .85)}"/><stop offset=".45" stop-color="${rgba(c, .3)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient>` : ''}</defs>
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        ${c ? `<ellipse cx="${bx}" cy="128" rx="120" ry="98" fill="url(#${g})" opacity="${a.toFixed(2)}"/>` : ''}
        <circle cx="${dx}" cy="62" r="24" fill="#1d1f24"/><circle cx="${dx + m * 3}" cy="60" r="22" fill="${c ? '#d6a874' : '#5a4632'}"/>
        <path d="M${dx},62 L${bx - m * 6},62 Q${bx},62 ${bx},70 L${bx},84" fill="none" stroke="#1d1f24" stroke-width="5" stroke-linecap="round"/>
        <rect x="${bx - 9}" y="82" width="18" height="24" rx="3" fill="#1d1f24"/>
        <path d="M${bx - 9},106 L${bx + 9},106 L${bx + 15},128 Q${bx + 16},144 ${bx},145 Q${bx - 16},144 ${bx - 15},128 Z" fill="${c ? '#f4f1ec' : '#2c303a'}"/>
        <path d="M${bx - 15},130 Q${bx - 16},144 ${bx},145 Q${bx + 16},144 ${bx + 15},130 Z" fill="${c ? '#fff' : '#3a3f4b'}" ${c ? `style="filter:drop-shadow(0 0 8px ${rgba(c, 1)})"` : ''}/></g></svg>`;
    } else if (f.type === 'stairs') {
      ents = [f.entity];
      const e = f.entity, c = col(e) && [235, 240, 255], isOn = on(e), g = `${id}st`;
      let steps = ''; for (let i = 0; i < 7; i++) { const y = 196 - i * 24, w = 200 - i * 16, x = 18 + i * 4; steps += `<path d="M${x},${y} L${x + w},${y} L${x + w - 6},${y - 20} L${x + 6},${y - 20} Z" fill="${['#3b2416', '#46291a'][i % 2]}"/><rect x="${x + 4}" y="${y - 22}" width="${w - 8}" height="3" fill="#2a170d"/>`; }
      const L = [[206, 150], [182, 102], [160, 54]].map(([x, y], i) => `${isOn ? `<path d="M${x},${y} L${x - 90},${y + 14} L${x - 70},${y + 40} Z" fill="url(#${g})" opacity=".75"/><ellipse cx="${x - 46}" cy="${y + 30}" rx="44" ry="10" fill="${rgba(c, .25)}"/>` : ''}<rect x="${x - 5}" y="${y - 7}" width="10" height="14" rx="2" fill="${isOn ? '#fff' : '#2c303a'}" stroke="rgba(255,255,255,.3)" ${isOn ? `style="filter:drop-shadow(0 0 6px #fff)"` : ''}/>`).join('');
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs>${isOn ? `<linearGradient id="${g}" x1="1" y1="0" x2="0" y2=".3"><stop offset="0" stop-color="${rgba(c, .9)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient>` : ''}</defs>
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        <path d="M150,0 L244,0 L244,200 L218,200 Z" fill="${isOn ? '#3a3d44' : '#1c1f26'}"/>${steps}${L}</g></svg>`;
    } else if (f.type === 'panel') {
      ents = [f.entity];
      const e = f.entity, c = col(e), a = al(e), g = `${id}pn`, sq = f.shape === 'square';
      const O = sq ? 'M34,46 L210,46 L190,168 L54,168 Z' : 'M44,14 L200,14 L162,188 L82,188 Z', I = sq ? 'M44,53 L200,53 L182,161 L62,161 Z' : 'M54,22 L190,22 L156,180 L88,180 Z';
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs>
        ${c ? `<radialGradient id="${g}h"><stop offset="0" stop-color="${rgba(c, .55)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient>
        <linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="${rgba(c.map(v => Math.min(255, v + 40)), 1)}"/><stop offset="1" stop-color="${rgba(c, 1)}"/></linearGradient>` : ''}</defs>
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        ${c ? `<ellipse cx="122" cy="100" rx="150" ry="118" fill="url(#${g}h)" opacity="${a.toFixed(2)}"/>` : ''}
        <path d="${O}" fill="${c ? '#e9ecef' : '#2a2f3b'}" stroke="rgba(255,255,255,.18)"/>
        <path d="${I}" fill="${c ? `url(#${g}f)` : '#151a24'}" opacity="${c ? (0.55 + 0.45 * a).toFixed(2) : 1}"/>
        ${c ? '' : `<path d="${sq ? 'M50,59 L110,59 L98,120 L60,120 Z' : 'M60,28 L120,28 L100,120 L74,120 Z'}" fill="rgba(255,255,255,.04)"/>`}</g></svg>`;
    } else if (f.type === 'mirror') {
      ents = [f.entity];
      const e = f.entity, c = col(e), a = al(e), g = `${id}mr`;
      const door = (x, w) => `<rect x="${x}" y="64" width="${w}" height="104" fill="url(#${g}m)" stroke="rgba(255,255,255,.22)"/><path d="M${x + 8},70 L${x + w * .45},70 L${x + 8},${70 + w * .9} Z" fill="rgba(255,255,255,.06)"/>`;
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs>
        <linearGradient id="${g}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c ? '#5d7f86' : '#2a3a40'}"/><stop offset=".55" stop-color="${c ? '#3f5c63' : '#1b252b'}"/><stop offset="1" stop-color="${c ? '#6d8d93' : '#26333a'}"/></linearGradient>
        ${c ? `<linearGradient id="${g}u" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${rgba(c, .75)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient>
        <linearGradient id="${g}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgba(c, .55)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient>` : ''}</defs>
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        ${c ? `<g opacity="${a.toFixed(2)}"><path d="M30,52 L214,52 L244,0 L0,0 Z" fill="url(#${g}u)"/><path d="M42,62 L202,62 L206,120 L38,120 Z" fill="url(#${g}d)"/><ellipse cx="122" cy="176" rx="96" ry="9" fill="${rgba(c, .35)}"/></g>` : ''}
        ${door(38, 54)}${door(92, 60)}${door(152, 54)}
        <path d="M30,52 L214,52 L210,64 L34,64 Z" fill="#2a2a30" stroke="rgba(255,255,255,.16)"/>
        <rect x="58" y="49" width="128" height="4" rx="2" fill="${c ? '#fff' : '#3a4050'}"/>
        <rect x="40" y="62.5" width="164" height="2" fill="${c ? rgba(c, 1) : '#2f3542'}"/>
        <rect x="56" y="168" width="6" height="2" fill="${c ? '#fff' : '#3a4050'}"/><rect x="152" y="168" width="6" height="2" fill="${c ? '#fff' : '#3a4050'}"/><rect x="198" y="168" width="6" height="2" fill="${c ? '#fff' : '#3a4050'}"/></g></svg>`;
    } else if (f.type === 'door') {
      ents = f.bulbs || [];
      const X = [56, 188], so = f.socket && st(f.socket), sOff = so && so.state !== 'on';
      const lamp = (e, i) => {
        const x = X[i % 2], c = sOff ? null : col(e), a = al(e), g = `${id}w${i}`;
        return `<g data-act="toggle" data-e="${sOff ? f.socket : e}" style="cursor:pointer"><rect x="${x - 30}" y="0" width="60" height="200" fill="transparent"/>
          ${c ? `<defs><linearGradient id="${g}u" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${rgba(c, .7)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient><linearGradient id="${g}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgba(c, .6)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient><radialGradient id="${g}h"><stop offset="0" stop-color="${rgba(c, .55)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient></defs>
          <g opacity="${a.toFixed(2)}"><ellipse cx="${x}" cy="92" rx="40" ry="34" fill="url(#${g}h)"/><path d="M${x - 8},78 L${x + 8},78 L${x + 26},0 L${x - 26},0 Z" fill="url(#${g}u)"/><path d="M${x - 8},106 L${x + 8},106 L${x + 30},196 L${x - 30},196 Z" fill="url(#${g}d)"/></g>` : ''}
          <rect x="${x - 9}" y="76" width="18" height="32" rx="2" fill="${c ? '#fff4dc' : '#1c2029'}" stroke="${c ? rgba(c, 1) : 'rgba(255,255,255,.22)'}" stroke-width="1.5"/>
          ${c ? `<rect x="${x - 6}" y="80" width="12" height="24" rx="1.5" fill="${rgba(c, .65)}"/>` : ''}<rect x="${x - 10}" y="72" width="20" height="5" rx="1" fill="#2a2d35"/></g>`;
      };
      const win = [0, 1, 2, 3].map(k => `<rect x="114" y="${82 + k * 27}" width="16" height="16" fill="${!sOff && ents.some(on) ? '#e9e1cf' : '#3a3f4a'}"/>`).join('');
      if (sOff) f = { ...f, _sOff: true };
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet">
        <rect x="88" y="58" width="68" height="142" fill="#191c24" stroke="rgba(255,255,255,.18)"/>
        <rect x="96" y="66" width="52" height="134" fill="#262a33" stroke="rgba(255,255,255,.1)"/>${win}
        <rect x="102" y="90" width="2" height="60" fill="rgba(255,255,255,.35)"/>
        <rect x="8" y="80" width="26" height="48" fill="#14171e" stroke="rgba(255,255,255,.12)"/><rect x="210" y="80" width="26" height="48" fill="#14171e" stroke="rgba(255,255,255,.12)"/>
        ${ents.slice(0, 2).map(lamp).join('')}</svg>`;
    } else if (f.type === 'terrace') {
      // Terrassenwand: zwei eckige Wandleuchten (dunkler Rahmen, Opalglas) zwischen zwei Terrassentüren, Licht nach oben und unten auf die Wand
      ents = f.bulbs || [];
      const X = [84, 160], any = ents.some(on);
      const lamp = (e, i) => {
        const x = X[i % 2], c = col(e), a = al(e), g = `${id}t${i}`;
        return `<g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="${x - 18}" y="14" width="36" height="186" fill="transparent"/>
          ${c ? `<defs><linearGradient id="${g}u" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${rgba(c, .55)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient><linearGradient id="${g}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgba(c, .6)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient><radialGradient id="${g}h"><stop offset="0" stop-color="${rgba(c, .5)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient></defs>
          <g opacity="${a.toFixed(2)}"><ellipse cx="${x}" cy="96" rx="30" ry="40" fill="url(#${g}h)"/><path d="M${x - 7},76 L${x + 7},76 L${x + 16},14 L${x - 16},14 Z" fill="url(#${g}u)"/><path d="M${x - 8},116 L${x + 8},116 L${x + 20},200 L${x - 20},200 Z" fill="url(#${g}d)"/></g>` : ''}
          <rect x="${x - 9}" y="76" width="18" height="40" rx="2" fill="#121419" stroke="rgba(255,255,255,.14)"/>
          <rect x="${x - 6}" y="80" width="13" height="32" rx="1.5" fill="${c ? '#fff7ea' : '#2c2f37'}"/>
          ${c ? `<rect x="${x - 6}" y="80" width="13" height="32" rx="1.5" fill="${rgba(c, .35)}"/>` : ''}<rect x="${x - 9}" y="76" width="3" height="40" fill="#0b0d11"/></g>`;
      };
      const door = (x, w, slide) => `<rect x="${x}" y="30" width="${w}" height="170" fill="#3c4048"/><rect x="${x + 6}" y="37" width="${w - 12}" height="163" fill="${any ? '#232a35' : '#161b24'}"/>${slide ? `<rect x="${x + w / 2 - 1.5}" y="37" width="3" height="163" fill="#3c4048"/>` : ''}<path d="M${x + 10},44 L${x + 26},44 L${x + 14},130 L${x + 10},130 Z" fill="rgba(255,255,255,.05)"/>`;
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet">
        <defs><linearGradient id="${id}tw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e1c17"/><stop offset=".75" stop-color="#2e1c17" stop-opacity=".85"/><stop offset="1" stop-color="#2e1c17" stop-opacity="0"/></linearGradient></defs><rect x="0" y="0" width="244" height="200" fill="url(#${id}tw)"/>
        <rect x="0" y="0" width="244" height="14" fill="#1a1c22"/><rect x="120" y="14" width="3" height="186" fill="rgba(0,0,0,.18)"/>
        ${door(-6, 48, false)}${door(202, 48, false)}
        ${ents.slice(0, 2).map(lamp).join('')}</svg>`;
    } else if (f.type === 'go') {
      ents = f.bulbs || (f.entity ? [f.entity] : []);
      const e = ents[0], c = col(e), a = al(e), g = `${id}go`, gx = f.side === 'right' ? 206 : f.side === 'left' ? 38 : 127, mid = gx === 127;
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs>
        ${c ? `<radialGradient id="${g}w"><stop offset="0" stop-color="${rgba(c, .85)}"/><stop offset=".55" stop-color="${rgba(c, .25)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient>
        <radialGradient id="${g}f" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${rgba(c, 1)}"/><stop offset="1" stop-color="${rgba(c.map(v => v * .7), 1)}"/></radialGradient>` : ''}</defs>
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        ${c ? `<ellipse cx="${(gx + 127) / 2}" cy="${mid ? 86 : 100}" rx="${mid ? 128 : 150}" ry="${mid ? 92 : 104}" fill="url(#${g}w)" opacity="${a.toFixed(2)}"/>` : ''}
        ${mid ? `<g transform="rotate(-12 127 120)"><path d="M101,120 A26,26 0 0 0 153,120 Z" fill="${c ? rgba(c, .8) : '#2b303c'}"/><ellipse cx="127" cy="120" rx="26" ry="6" fill="${c ? `url(#${g}f)` : '#3a4152'}"/></g>` : ''}
        <rect x="52" y="34" width="150" height="104" rx="3" fill="#06080d" stroke="${c ? rgba(c, .7) : 'rgba(255,255,255,.14)'}" stroke-width="1.5"/>
        <path d="M60,42 L120,42 L84,130 L60,130 Z" fill="rgba(255,255,255,.025)"/>
        <rect x="112" y="138" width="30" height="8" fill="#0b0e15"/><rect x="92" y="146" width="70" height="20" rx="2" fill="#11141c" stroke="rgba(255,255,255,.1)"/>
        <rect x="8" y="166" width="228" height="10" rx="2" fill="#1b1f29" stroke="rgba(255,255,255,.16)"/><rect x="14" y="176" width="216" height="20" fill="#141822"/>
        ${mid ? '' : `<g transform="rotate(-28 ${gx} 150)">
          <path d="M${gx - 22},150 A22,22 0 0 0 ${gx + 22},150 Z" fill="${c ? rgba(c, .75) : '#2b303c'}" stroke="${c ? '#fff' : 'rgba(255,255,255,.2)'}" stroke-width="1"/>
          <ellipse cx="${gx}" cy="150" rx="22" ry="5.5" fill="${c ? `url(#${g}f)` : '#3a4152'}" stroke="${c ? '#fff' : 'rgba(255,255,255,.25)'}" stroke-width="1"/></g>`}</g></svg>`;
    } else if (f.type === 'star') {
      // Papierstern mit 8 Zacken und Sternchen-Löchern, hängt an einer Schnur (Schaltsteckdose)
      ents = [f.entity];
      const e = f.entity, c = col(e), a = al(e), g = `${id}st`, cx = 122, cy = 108, R = 84, r = 27, N = 8;
      const pt = (w, rr) => `${(cx + Math.cos(w) * rr).toFixed(1)},${(cy + Math.sin(w) * rr).toFixed(1)}`;
      let arms = '', dots = '';
      for (let i = 0; i < N; i++) {
        const w = i * 2 * Math.PI / N - Math.PI / 2 + .25, h = Math.PI / N, L = i % 2 ? R * .92 : R;
        arms += `<path d="M${cx},${cy} L${pt(w - h, r)} L${pt(w, L)} Z" fill="${c ? `url(#${g}a)` : '#3b404c'}"/><path d="M${cx},${cy} L${pt(w, L)} L${pt(w + h, r)} Z" fill="${c ? `url(#${g}b)` : '#2a2e38'}"/>`;
        for (let k = 0; k < 6; k++) { const rr = 24 + k * 10, d = (1 - rr / L) * 13; if (rr > L - 8) break;
          [-1, 0, 1].forEach(sg => { if (sg && d < 3) return; const ww = w + sg * d / rr; dots += `<circle cx="${(cx + Math.cos(ww) * rr).toFixed(1)}" cy="${(cy + Math.sin(ww) * rr).toFixed(1)}" r="${sg ? 1.3 : 1.7}"/>`; }); }
      }
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs>
        ${c ? `<radialGradient id="${g}g"><stop offset="0" stop-color="${rgba(c, .6)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></radialGradient>
        <radialGradient id="${g}a" cx="${cx}" cy="${cy}" r="${R}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="${rgba(c, .95)}"/></radialGradient>
        <radialGradient id="${g}b" cx="${cx}" cy="${cy}" r="${R}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f6ead0"/><stop offset="1" stop-color="${rgba(c, .55)}"/></radialGradient>` : ''}</defs>
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        ${c ? `<ellipse cx="${cx}" cy="${cy}" rx="118" ry="98" fill="url(#${g}g)" opacity="${a.toFixed(2)}"/>` : ''}
        <line x1="${cx}" y1="0" x2="${cx}" y2="${cy - r}" stroke="rgba(255,255,255,${c ? .5 : .22})" stroke-width="1.5"/>
        <g transform="rotate(-6 ${cx} ${cy})">${arms}<g fill="${c ? 'rgba(255,255,255,.95)' : '#1a1d24'}" ${c ? 'style="filter:drop-shadow(0 0 1.5px #fff)"' : ''}>${dots}</g>
        <circle cx="${cx}" cy="${cy}" r="5" fill="${c ? '#fffdf6' : '#2a2e38'}"/></g></g></svg>`;
    } else if (f.type === 'nyro') {
      // Hue Nyro von vorn: Wandplatte und Schirm gleich breit, Leuchtstreifen an der Schirm-Unterseite, Licht nach unten auf die Wand
      ents = [f.entity];
      const e = f.entity, c = col(e), a = al(e), g = `${id}ny`;
      svg = `<svg viewBox="0 0 244 200" preserveAspectRatio="xMidYMid meet"><defs>
        ${c ? `<linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgba(c, .75)}"/><stop offset=".45" stop-color="${rgba(c, .3)}"/><stop offset="1" stop-color="${rgba(c, 0)}"/></linearGradient>
        <linearGradient id="${g}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgba(c.map(v => v * .55), 1)}"/><stop offset="1" stop-color="#1a1d24"/></linearGradient>` : ''}</defs>
        <g data-act="toggle" data-e="${e}" style="cursor:pointer"><rect x="0" y="0" width="244" height="200" fill="transparent"/>
        <rect x="0" y="0" width="244" height="200" fill="rgba(255,255,255,.025)"/>
        ${c ? `<path d="M52,80 L192,80 L244,210 L0,210 Z" fill="url(#${g}w)" opacity="${a.toFixed(2)}" style="filter:blur(10px)"/>` : ''}
        <rect x="52" y="64" width="140" height="92" rx="2" fill="${c ? `url(#${g}p)` : '#181b21'}" stroke="rgba(255,255,255,.12)"/>
        <rect x="52" y="52" width="140" height="18" rx="2" fill="#14171d" stroke="rgba(255,255,255,.16)"/>
        <rect x="56" y="55" width="132" height="2" rx="1" fill="rgba(255,255,255,.07)"/>
        <rect x="54" y="70" width="136" height="9" rx="1.5" fill="${c ? rgba(c.map(v => Math.min(255, v + 70)), 1) : '#3a404c'}" ${c ? `style="filter:drop-shadow(0 4px 8px ${rgba(c, 1)})"` : ''}/></g></svg>`;
    } else return null;
    return { svg, ents, f };
  }
};
window.dispatchEvent(new Event('raum-leuchten'));
// Handy: Lüfter in der Raum-Karte waagerecht genau mittig zwischen Zurück-Taste und Wall Display
customElements.whenDefined('raum-card').then(() => {
  const P = customElements.get('raum-card').prototype, orig = P.r_hero;
  if (!orig || P._fanMid) return;
  P._fanMid = function () {
    const h = this.$('hin'), fb = h && h.querySelector('.dial.wdp .fanb'), bk = h && h.querySelector('.back'), wf = h && h.querySelector('.dial.wdp .wdf');
    if (!this._fmR) { this._fmR = 1; addEventListener('resize', () => this._fanMid()); }
    if (!fb) return;
    if (!bk || !wf || !matchMedia('(max-width:500px)').matches) { fb.style.right = ''; return; }
    requestAnimationFrame(() => { const w = fb.parentElement.getBoundingClientRect(), b = bk.getBoundingClientRect(), d = wf.getBoundingClientRect(), f = fb.getBoundingClientRect(); if (!f.width || !d.width) return;
      fb.style.right = `calc(100% + ${Math.max(4, w.left - (b.right + d.left) / 2 - f.width / 2).toFixed(1)}px)`; });
  };
  // Tablet: Wall Display oben rechts neben dem Raumnamen, Lüfter darunter, ohne − Heizen +
  const TCSS = '.pnl .hin{grid-template-columns:minmax(0,1fr) auto;column-gap:10px}.pnl .hin:has(.wdp) .title{font-size:20px}.pnl .chip{white-space:nowrap}.pnl .dial.wdp{grid-column:2;grid-row:1;margin-top:0;width:auto;gap:0}.pnl .dial.wdp>.row{display:none}.pnl .dial.wdp .wdw{flex-direction:column-reverse;gap:8px}.pnl .dial.wdp .wdw .wdf{width:112px;height:112px}.pnl .dial.wdp .fanb{flex-direction:row;gap:6px}.pnl .dial.wdp .fanb .fc{width:34px;height:34px}.pnl .hero .cvs{max-height:none;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr);padding:10px}.pnl .hero .cvs .cvi{grid-area:1/1/2/3;align-self:start}.pnl .hero .cvs .cvw{grid-area:2/1/3/2;max-width:none;width:100%;height:100%;overflow:hidden}.pnl .hero .cvs .cvw svg{width:100%;height:100%}.pnl .hero .cvs .cvb{grid-area:2/2/3/3;flex-direction:column;justify-content:center;gap:8px}';
  // Tablet: Rollläden auch im Seitenfeld als Szene (Fenster mit Himmel) und bis ganz nach unten
  const oc = P.r_covers;
  if (oc) P.r_covers = function (...a) { if (!(this._pn && this.c.cover_style === 'scene')) return oc.apply(this, a); this._pn = 0; try { return oc.apply(this, a); } finally { this._pn = 1; } };
  P.r_hero = function (...a) { const r = orig.apply(this, a), sr = this.shadowRoot;
    if (sr && !sr.getElementById('rl-tab')) { const st = document.createElement('style'); st.id = 'rl-tab'; st.textContent = TCSS; sr.appendChild(st); }
    this._fanMid(); return r; };
});

