// Handy-Karte – Startseite fürs iPhone (v0.74)
const P_PROTECT = ['light.hwr_steckdose', 'switch.hwr_steckdose'];
const P_fmt = (v, d = 1) => (v == null || isNaN(v)) ? '–' : ((+Number(v).toFixed(d)) || 0).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const P_icon = (i, s = 18) => `<ha-icon icon="${i}" style="--mdc-icon-size:${s}px;width:${s}px;height:${s}px"></ha-icon>`;
const P_esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const P_FI = {"solar-power-variant":"M3.33 16H11V13H4L3.33 16M13 16H20.67L20 13H13V16M21.11 18H13V22H22L21.11 18M2 22H11V18H2.89L2 22M11 8H13V11H11V8M15.76 7.21L17.18 5.79L19.3 7.91L17.89 9.33L15.76 7.21M4.71 7.91L6.83 5.79L8.24 7.21L6.12 9.33L4.71 7.91M3 2H6V4H3V2M18 2H21V4H18V2M12 7C14.76 7 17 4.76 17 2H7C7 4.76 9.24 7 12 7Z","transmission-tower":"M8.28,5.45L6.5,4.55L7.76,2H16.23L17.5,4.55L15.72,5.44L15,4H9L8.28,5.45M18.62,8H14.09L13.3,5H10.7L9.91,8H5.38L4.1,10.55L5.89,11.44L6.62,10H17.38L18.1,11.45L19.89,10.56L18.62,8M17.77,22H15.7L15.46,21.1L12,15.9L8.53,21.1L8.3,22H6.23L9.12,11H11.19L10.83,12.35L12,14.1L13.16,12.35L12.81,11H14.88L17.77,22M11.4,15L10.5,13.65L9.32,18.13L11.4,15M14.68,18.12L13.5,13.64L12.6,15L14.68,18.12Z","home":"M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z","home-battery":"M12 20L5 20V12H2L12 3L14.78 5.5H14V7.17C12.84 7.58 12 8.7 12 10V20M15 9H16V7.5H20V9H21C21.55 9 22 9.45 22 10V21C22 21.55 21.55 22 21 22H15C14.45 22 14 21.55 14 21V10C14 9.45 14.45 9 15 9M16 11V14H20V11H16Z"};
const P_WX = {
  'clear-night': ['Klar', 'mdi:weather-night', ['#1b2550', '#33407a']], sunny: ['Sonnig', 'mdi:weather-sunny', ['#2f6fd0', '#5aa2f0']],
  partlycloudy: ['Teils bewölkt', 'mdi:weather-partly-cloudy', ['#3a5f9a', '#6b8fc4']], cloudy: ['Bewölkt', 'mdi:weather-cloudy', ['#3d4a5e', '#66758c']],
  fog: ['Nebel', 'mdi:weather-fog', ['#4a5160', '#7b8291']], rainy: ['Regen', 'mdi:weather-rainy', ['#2d4258', '#4f6a85']],
  pouring: ['Starkregen', 'mdi:weather-pouring', ['#24364a', '#425d78']], snowy: ['Schnee', 'mdi:weather-snowy', ['#566a85', '#8fa4bf']],
  'snowy-rainy': ['Schneeregen', 'mdi:weather-snowy-rainy', ['#4a5d75', '#7d91aa']], hail: ['Hagel', 'mdi:weather-hail', ['#3d4d63', '#6c7d93']],
  lightning: ['Gewitter', 'mdi:weather-lightning', ['#2a2d45', '#55597a']], 'lightning-rainy': ['Gewitter', 'mdi:weather-lightning-rainy', ['#2a2d45', '#55597a']],
  windy: ['Windig', 'mdi:weather-windy', ['#3a5570', '#62809e']], 'windy-variant': ['Windig', 'mdi:weather-windy-variant', ['#3a5570', '#62809e']], exceptional: ['Unwetter', 'mdi:alert', ['#5a2a2a', '#8a4040']],
};
const P_CSS = `
:host{display:block;--p-bg:#0e1118;--p-card:#181c26;--p-line:rgba(255,255,255,.08);--p-fg:#f2f4f8;--p-fg2:#9aa3b2;--p-ok:#1baf7a;--p-warn:#ef8a3c;--p-bad:#e34948;color:var(--p-fg);font-family:inherit}
*{box-sizing:border-box}
.wrap{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px 12px calc(14px + env(safe-area-inset-bottom))}
.full{grid-column:1/-1}
.t{background:var(--p-card);border:1px solid var(--p-line);border-radius:18px;padding:12px;min-width:0;position:relative;overflow:hidden}
.lnk{cursor:pointer}
.h{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:650;letter-spacing:.02em;color:var(--p-fg2);text-transform:uppercase;margin-bottom:8px}
.hello{padding:4px 2px 2px;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px}.hello .mn{width:38px;height:38px;border-radius:50%;border:1px solid var(--p-line);background:var(--p-card);color:var(--p-fg);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.hello .g{font-size:22px;font-weight:750;line-height:1.15}.hello .d{font-size:13px;color:var(--p-fg2);margin-top:2px}
.ppl{display:flex;gap:8px}
.pp{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:12px 4px 10px;border-radius:14px;background:rgba(255,255,255,.04);cursor:pointer}
.av{width:58px;height:58px;border-radius:50%;flex:none;background:#2b3242 center/cover;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:20px;position:relative;box-shadow:0 0 0 3px #5b6375,0 0 0 5px var(--p-card)}.pp.home .av{box-shadow:0 0 0 3px var(--p-ok),0 0 0 5px var(--p-card),0 0 16px rgba(27,175,122,.45)}
.av img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
.av i{position:absolute;right:-3px;bottom:-3px;width:20px;height:20px;border-radius:50%;border:2px solid var(--p-card);background:#5b6375;display:flex;align-items:center;justify-content:center;color:#fff}
.pp.home .av i{background:var(--p-ok)}
.pp .n{font-size:13px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pp .s{font-size:11.5px;color:var(--p-fg2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wx{color:#fff;border:none;padding:12px 12px 10px}
.wx .row1{display:grid;grid-template-columns:64px 1fr 104px;align-items:center;gap:8px}
.wx .wic svg{width:64px;height:64px;display:block}
.wx .tp2{font-size:38px;font-weight:200;line-height:1;letter-spacing:-1px}.wx .tp2 small{font-size:16px;font-weight:300;vertical-align:top;margin-left:2px}
.wx .cd2{font-size:13.5px;font-weight:650;margin-top:3px}.wx .mm2{font-size:12px;opacity:.85;display:flex;align-items:center;gap:2px;margin-top:1px}
.wx .cmp{position:relative;width:104px;height:104px;cursor:pointer}.wx .cmp svg{width:104px;height:104px;display:block}
.wx .cmp text{fill:#fff}
.wx .wl{display:flex;gap:3px;align-items:flex-start;font-size:11.5px;line-height:1.3;opacity:.9;margin-top:4px}.wx .wl ha-icon,.wx .wl svg{flex:none;margin-top:1px}
.wx .rain{margin-top:8px;border-radius:12px;background:rgba(0,0,0,.16);padding:7px 10px 6px}.wx .rain.dry{padding:6px 10px;opacity:.9}
.wx .ms{display:grid;gap:6px;margin-top:10px}.wx .m{background:rgba(0,0,0,.16);border-radius:12px;padding:7px 8px 7px;cursor:pointer;min-width:0}
.wx .m .mi{display:flex;align-items:center;gap:4px;font-size:10.5px;opacity:.8;white-space:nowrap;overflow:hidden;margin-bottom:4px}.wx .m .mi ha-icon{flex:none}.wx .m span ha-icon,.wx .m span svg{vertical-align:-2px;--mdc-icon-size:12px}.wx .m b{display:block;font-size:17px;font-weight:650;line-height:1.15;white-space:nowrap;font-variant-numeric:tabular-nums}.wx .m b small{font-size:10.5px;font-weight:500;opacity:.8;margin-left:1px}.wx .m span{display:block;font-size:10.5px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wx .rt2{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:650}
.wx .bars{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;align-items:end;height:26px;margin-top:6px}
.wx .bars i{display:block;border-radius:3px 3px 1px 1px;background:#7cc4ff;min-height:2px}
.wx .bars i.z{background:rgba(255,255,255,.18)}
.wx .tk{display:grid;grid-template-columns:repeat(12,1fr);font-size:9.5px;opacity:.7;margin-top:2px}.wx .tk span{text-align:center}
.wx.cp{padding:9px 10px 9px}.wx.cp .row1{grid-template-columns:46px 1fr 82px;gap:6px}.wx.cp .wic svg{width:46px;height:46px}.wx.cp .tp2{font-size:32px}.wx.cp .tp2 small{font-size:13px}.wx.cp .cd2{font-size:12.5px;margin-top:1px}.wx.cp .mm2{font-size:11px}
.wx.cp .wl{font-size:10.5px;margin-top:2px}.wx.cp .cmp,.wx.cp .cmp svg{width:82px;height:82px}.wx.cp .ms{gap:5px;margin-top:7px}.wx.cp .m{padding:4px 7px 5px;border-radius:10px}.wx.cp .m .mi{font-size:9.5px;margin-bottom:1px}.wx.cp .m b{font-size:14.5px}.wx.cp .m b small{font-size:9.5px}
.wx.cp .rain{margin-top:6px;padding:5px 9px 4px;border-radius:10px}.wx.cp .rain.dry{padding:5px 9px}.wx.cp .rt2{font-size:11.5px}.wx.cp .bars{height:20px;margin-top:4px}.wx.cp .tk{font-size:9px}.wx.cp .r2{margin-top:6px}.wx.cp .warn{margin-top:6px;font-size:11.5px;padding:3px 9px}
.wx .warn{margin-top:7px;border-radius:20px;padding:4px 10px;display:flex;gap:6px;align-items:center;font-size:12px;font-weight:650;color:#1d1a10;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:fit-content;max-width:100%}
@keyframes wob2{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes streak{from{stroke-dashoffset:40}to{stroke-dashoffset:0}}
@keyframes drop{from{transform:translateY(-6px);opacity:0}30%{opacity:1}to{transform:translateY(14px);opacity:0}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes drift{from{transform:translateX(-60px)}to{transform:translateX(460px)}}
@keyframes fall{from{transform:translateY(-20px)}to{transform:translateY(160px)}}
@keyframes tw{0%,100%{opacity:.2}50%{opacity:1}}
@keyframes flash{0%,92%,100%{opacity:0}94%,96%{opacity:.7}}
@keyframes fogm{0%,100%{transform:translateX(-20px)}50%{transform:translateX(20px)}}
@keyframes glow{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes dash{to{stroke-dashoffset:-24}}
@keyframes dashr{to{stroke-dashoffset:24}}
@keyframes sheen{0%{transform:translateX(0) skewX(-20deg)}100%{transform:translateX(170px) skewX(-20deg)}}
.dr{display:flex;align-items:center;gap:10px}.dr .row{display:flex;align-items:center;gap:10px;flex:1;min-width:0;cursor:pointer}
.dr .lk{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}
.dr .st{font-size:15px;font-weight:700;line-height:1.2}.dr .sub{font-size:12px;color:var(--p-fg2);margin-top:2px}
.dr .bt{display:flex;gap:6px;flex:none}.dr .btn{padding:10px 14px}
.al{--ac:#8a94a3;transition:background .4s}.al .row{display:flex;align-items:center;gap:10px;cursor:pointer}
.al .sh{position:relative;width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;background:color-mix(in srgb,var(--ac) 18%,transparent);color:var(--ac)}
.al.armed .sh:after{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid var(--ac);opacity:.5;animation:alr 2.4s ease-out infinite}
@keyframes alr{0%{transform:scale(.85);opacity:.6}100%{transform:scale(1.25);opacity:0}}
.al .st{font-size:15px;font-weight:700;line-height:1.2;color:var(--ac)}.al .sub{font-size:12px;color:var(--p-fg2);margin-top:2px;overflow-wrap:anywhere}.al .tl{font-size:12px;color:var(--p-fg2)}
.al .seg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin-top:10px}
.al .seg .btn{flex-direction:column;gap:2px;padding:7px 2px;font-size:11.5px}.al .seg .btn.on{background:var(--ac);color:#fff}
.al .prg{height:4px;border-radius:2px;background:rgba(255,255,255,.1);margin-top:8px;overflow:hidden}.al .prg i{display:block;height:100%;background:var(--ac);animation:alp linear forwards}
@keyframes alp{from{width:0}to{width:100%}}
.al.trig{background:linear-gradient(150deg,#7a1d22,#c3333a);border-color:transparent;animation:alt 1.2s ease-in-out infinite}.al.trig .st,.al.trig .sh{color:#fff}.al.trig .sub,.al.trig .tl{color:rgba(255,255,255,.85)}
@keyframes alt{50%{filter:brightness(1.25)}}
.al .stop{margin-top:10px;width:100%;background:#fff;color:#a3202a;padding:12px;font-size:15px}
.hello .alm{grid-column:1/-1;margin-top:8px;border-radius:16px;padding:12px;background:linear-gradient(150deg,#8a1c23,#d1343c);color:#fff;animation:alt 1.2s ease-in-out infinite;display:flex;flex-direction:column;gap:8px}
.hello .alm .ai{display:flex;align-items:center;gap:10px;cursor:pointer}.hello .alm .ai b{font-size:17px;font-weight:800}
.hello .alm button{font:inherit;font-size:15px;font-weight:750;border:none;border-radius:12px;padding:11px;background:#fff;color:#a3202a;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}
.hn .hi.alarm{background:rgba(227,73,72,.3);border-color:#e34948;color:#fff}
.hello .hb{display:flex;gap:8px;align-items:center}.hello .hdd{grid-column:1/-1;margin-top:6px}
.hello .bl{position:relative;color:var(--p-fg2)}.hello .bl b{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;border-radius:9px;padding:0 5px;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;background:#5b6375;color:#fff;border:2px solid var(--p-bg)}
.hello .bl.warn{color:#ffb27a}.hello .bl.warn b{background:#ef8a3c}.hello .bl.bad{color:#ff8f8e}.hello .bl.bad b{background:#e34948}.hello .bl.op{background:rgba(255,255,255,.12)}
.hello .bl.warn:not(.op) ha-icon,.hello .bl.bad:not(.op) ha-icon{animation:bring 2.5s ease-in-out infinite;transform-origin:50% 10%}
@keyframes bring{0%,80%,100%{transform:rotate(0)}84%{transform:rotate(14deg)}88%{transform:rotate(-12deg)}92%{transform:rotate(8deg)}96%{transform:rotate(-4deg)}}
.hn{display:flex;flex-direction:column;gap:5px}.hn .hi{display:flex;align-items:center;gap:8px;border-radius:12px;padding:8px 11px;font-size:13px;font-weight:600;cursor:pointer;background:rgba(255,255,255,.06);border:1px solid var(--p-line)}
.hn .hi.warn{background:rgba(239,138,60,.16);border-color:rgba(239,138,60,.45);color:#ffb27a}.hn .hi.bad{background:rgba(227,73,72,.2);border-color:rgba(227,73,72,.55);color:#ff8f8e}.hn .hi.info{color:var(--p-fg)}.hn .hi ha-icon{flex:none}
.qk{display:flex;gap:8px}.qk button{flex:1;border:1px solid var(--p-line);background:var(--p-card);color:var(--p-fg);border-radius:16px;padding:10px 4px 8px;font:inherit;font-size:11.5px;font-weight:650;display:flex;flex-direction:column;align-items:center;gap:5px;cursor:pointer}
.qk button i{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--qc) 20%,transparent);color:var(--qc)}
.sec .qks{gap:6px}.qks:has(>button:nth-child(4)){display:grid;grid-template-columns:1fr 1fr}.sec .qks button{background:rgba(255,255,255,.04);border-color:transparent;flex-direction:row;justify-content:center;padding:7px 4px;font-size:12px;gap:6px;border-radius:12px;white-space:nowrap}.sec .qks button i{width:28px;height:28px}.sec .qks button i ha-icon{--mdc-icon-size:16px!important;width:16px!important;height:16px!important}
.ppl.cp{gap:6px}.ppl.cp .pp{flex-direction:row;text-align:left;align-items:center;gap:7px;padding:7px 6px}.ppl.cp .pp .n{font-size:12.5px}.ppl.cp .pp .s{font-size:10.5px}.ppl.cp .av{width:34px;height:34px;font-size:15px;box-shadow:0 0 0 2px #5b6375}.ppl.cp .pp.home .av{box-shadow:0 0 0 2px var(--p-ok),0 0 10px rgba(27,175,122,.45)}.ppl.cp .av i{width:16px;height:16px;right:-4px;bottom:-4px}.ppl.cp .av i ha-icon{--mdc-icon-size:10px!important;width:10px!important;height:10px!important}
.sec .cms{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:-2px -2px 10px}.sec .sc2{position:relative;border-radius:12px;overflow:hidden;background:#0b0d12;cursor:pointer;aspect-ratio:4/3}.sec .sc2 img{width:100%;height:100%;object-fit:cover;display:block}.sec .sc2 span{position:absolute;left:6px;bottom:6px;font-size:11px;font-weight:650;color:#fff;background:rgba(10,14,24,.6);border-radius:999px;padding:2px 8px}.sec .sc2 .na{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:11px;color:var(--p-fg2);background:radial-gradient(120% 100% at 50% 0%,#232a3b,#11151f)}.sec .sc2 .na b{color:var(--p-fg);font-size:12.5px}.sec .sc2 .na em{font-style:normal;display:flex;align-items:center;gap:3px;font-weight:650;position:absolute;right:6px;top:6px}
.sec .sc2 .lvb2{position:absolute;right:6px;bottom:6px;display:flex;align-items:center;gap:2px;font-style:normal;font-size:11px;font-weight:700;color:#fff;background:rgba(227,73,72,.85);border-radius:999px;padding:2px 8px 2px 5px}
.lv{position:fixed;inset:0;z-index:20;background:rgba(5,7,12,.92);display:flex;flex-direction:column;justify-content:center;padding:max(12px,env(safe-area-inset-top)) 10px max(12px,env(safe-area-inset-bottom))}
.lvh{display:flex;align-items:center;justify-content:space-between;color:#fff;padding:0 4px 10px;font-size:16px}.lvh button{width:40px;height:40px;border-radius:50%;border:none;background:rgba(255,255,255,.12);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
.lvc{border-radius:16px;overflow:hidden;background:#000}
.sec .lvbox{background:#000}.sec .lvbox .lvw{position:absolute;inset:0;display:flex;align-items:center}.sec .lvbox .lvw>*{width:100%}.sec .lvbox span{z-index:2;pointer-events:none;left:6px;top:6px;bottom:auto}
.sec .lkp{display:flex;flex-direction:column;justify-content:space-between;gap:4px;border-radius:12px;padding:8px;background:rgba(255,255,255,.04);min-width:0}.sec .lkh{display:flex;align-items:center;gap:8px;cursor:pointer}.sec .lkp .lk{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}
.sec .lkp .st{font-size:15px;font-weight:700;line-height:1.15}.sec .lkp .sub{font-size:11.5px;color:var(--p-fg2)}.sec .lkb{display:flex;gap:5px}.sec .lkb .btn{padding:9px 4px;font-size:12.5px}.sec .lkb .btn.sm{padding:9px 9px}
.lvt{padding:0;overflow:hidden;background:#000}.lvt .lvw{min-height:120px}.lvt .na{aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;color:var(--p-fg2);font-size:12px}.lvt .cl{position:absolute;left:10px;top:10px;display:flex;align-items:center;gap:5px;font-size:12px;font-weight:650;background:rgba(10,14,24,.6);border-radius:999px;padding:3px 10px;color:#fff;pointer-events:none;z-index:2}.lvt .cl i{width:7px;height:7px;border-radius:50%;background:#ff5a5a;animation:cvpl 1.4s infinite}
.sec .sc2.rg{box-shadow:0 0 0 3px #ef8a3c;animation:cvpl 1s infinite}.sec .ring2{display:flex;align-items:center;gap:6px;margin-top:8px;padding:8px 10px;border-radius:10px;background:#ef8a3c;color:#fff;font-weight:700;font-size:14px}.sec .lb2{display:flex;align-items:center;gap:5px;margin-top:7px;font-size:12px;color:var(--p-fg2)}
.sec .sep{height:1px;background:var(--p-line);margin:10px -12px}.sec .al2{display:flex;align-items:center;gap:10px;cursor:pointer}.sec .al2 .sh{width:42px;height:42px}
.cam{padding:0;overflow:hidden;cursor:pointer}.cam img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:#0b0d12}.cam .cl{position:absolute;left:10px;top:10px;display:flex;align-items:center;gap:5px;font-size:12px;font-weight:650;background:rgba(10,14,24,.6);backdrop-filter:blur(6px);border-radius:999px;padding:3px 10px;color:#fff}.cam .cl i{width:7px;height:7px;border-radius:50%;background:#ff5a5a;animation:cvpl 1.4s infinite}
@keyframes cvpl{50%{opacity:.35}}
.pc .ph{display:flex;align-items:center;justify-content:space-between}.pc .k{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:650;color:var(--p-fg2);text-transform:uppercase;letter-spacing:.02em}
.pc .pt{display:flex;gap:3px;background:rgba(255,255,255,.06);border-radius:9px;padding:2px}.pc .pt button{font:inherit;font-size:11.5px;font-weight:650;border:none;border-radius:7px;padding:4px 10px;background:none;color:var(--p-fg2);cursor:pointer}.pc .pt button.on{background:rgba(255,255,255,.14);color:var(--p-fg)}
.pc .pn{display:flex;align-items:baseline;gap:6px;margin:6px 0 2px;cursor:pointer}.pc .pn b{font-size:22px;font-weight:750}.pc .pn span{font-size:12px;color:var(--p-fg2)}
.pc .pcg{position:relative;flex:1 1 auto;aspect-ratio:4.5;min-height:44px;margin-top:6px}.pc .pcg svg{position:absolute;inset:0;width:100%;height:100%}.pc .pcs{position:absolute;transform:translate(-50%,-100%);font-style:normal;font-size:10px;line-height:1;color:#3ddc97}.pc .pcx{display:grid;grid-template-columns:repeat(4,1fr);font-size:9px;color:var(--p-fg2);margin-top:2px}.pc .pl2{display:flex;flex-direction:column;gap:4px;margin-top:8px}.pc .pl2 div{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--p-fg2)}.pc .pl2 div ha-icon{color:#3ddc97;flex:none}.pc .pl2 .pk ha-icon{color:#ef8a3c}.pc .pl2 b{margin-left:auto;color:var(--p-fg);font-weight:650;white-space:nowrap}
.cg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cg .t{cursor:pointer}.cg .k{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--p-fg2);margin-bottom:6px}.cg .v{font-size:18px;font-weight:750}.cg .v small{font-size:12px;font-weight:500;color:var(--p-fg2)}.cg .s{font-size:12px;color:var(--p-fg2);margin-top:2px}.cg .ring{height:4px;border-radius:2px;background:rgba(255,255,255,.08);margin-top:7px;overflow:hidden}.cg .ring i{display:block;height:100%}
.cg .wb .s{display:flex;align-items:center;gap:3px;font-size:11.5px}.cg .wb .v{display:flex;align-items:center;gap:6px}.cg .wb .pls{width:8px;height:8px;border-radius:50%;background:var(--wc);animation:cvpl 1.2s infinite}
:is(.cg,.cc) .wbm{display:flex;gap:4px;margin-top:8px}:is(.cg,.cc) .wbm button{flex:1;font:inherit;font-size:11px;font-weight:650;border:none;border-radius:8px;padding:6px 2px;background:rgba(255,255,255,.07);color:var(--p-fg);cursor:pointer}:is(.cg,.cc) .wbm button.on{background:var(--wc);color:#0c1a10}
.cg .bdg{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:700;color:#3ddc97;margin-left:4px}
.wc .soon{display:flex;align-items:center;gap:12px;padding:4px 2px 10px}.wc .soon img,.wc .soon svg{width:46px;height:54px;object-fit:contain;animation:wob 2.4s ease-in-out infinite;transform-origin:50% 100%}.wc .soon b{display:block;font-size:16px}.wc .soon span{font-size:12.5px;color:var(--p-fg2)}
.wc .wl{display:grid;grid-template-columns:1fr 1fr;gap:6px}.wc .wl div{display:flex;align-items:center;gap:7px;border-radius:12px;padding:6px 8px;background:rgba(255,255,255,.04);cursor:pointer;min-width:0;font-size:12.5px}.wc .wl img,.wc .wl svg{width:20px;height:24px;object-fit:contain;flex:none}.wc .wl b{margin-left:auto;font-size:12px;color:var(--p-fg2);font-weight:650;white-space:nowrap}.wc .wl em{font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wx .r2{display:flex;gap:6px;align-items:stretch;margin-top:8px}.wx .r2 .rain{flex:1;min-width:0;margin-top:0}.wx .r2 .warn{margin-top:0;flex:none;max-width:62%}.wx .r2 .rt2{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.btn{flex:1;border:none;border-radius:12px;padding:9px 6px;font:inherit;font-size:13px;font-weight:650;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px;background:rgba(255,255,255,.08);color:var(--p-fg)}
.btn.pri{background:#2f6fd0;color:#fff}.btn.sm{flex:0 0 auto;padding:9px 10px}
.en{padding:0;border:none}
.en svg{width:100%;height:auto;display:block}
.en .eh{position:absolute;top:10px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:650;letter-spacing:.02em;text-transform:uppercase;color:rgba(255,255,255,.85);text-shadow:0 1px 3px rgba(0,0,0,.4);pointer-events:none}
.en .eh span{display:flex;align-items:center;gap:5px}
.en text{font-weight:700;font-size:13px;fill:#fff}.en text.lb{font-weight:500;font-size:10px;fill:rgba(255,255,255,.8)}
.en .lbl{cursor:pointer}
.en .frg{background:#151922;padding:8px 4px 0}.en .frg svg{width:100%;height:auto;display:block}.en .frw{position:relative}.en .fic{position:absolute;top:35.42%;transform:translate(-50%,-50%);display:flex;pointer-events:none}
.en .fln{display:flex;justify-content:space-around;gap:4px;padding:10px 8px 2px;background:#151922}.en .fln span{display:flex;align-items:center;gap:4px;cursor:pointer;white-space:nowrap}.en .fln b{font-size:15px;color:var(--p-fg)}.en .fln small{font-size:11px;color:var(--p-fg2)}
.en .fl3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:10px 10px 0;background:#151922}
.en .fx{border-radius:12px;padding:8px;background:color-mix(in srgb,var(--fc) 12%,transparent);border:1px solid color-mix(in srgb,var(--fc) 35%,transparent);min-width:0;cursor:pointer}
.en .fx .k{font-size:11px;color:var(--fc);display:flex;align-items:center;gap:4px;font-weight:650;margin-bottom:4px}.en .fx .v{font-size:18px;font-weight:750;white-space:nowrap}.en .fx .s{font-size:11px;color:var(--p-fg2);display:flex;align-items:center;gap:2px;white-space:nowrap;overflow:hidden;margin-top:1px}
.en .flw{padding:10px 12px 2px;background:#151922}.en .fh{display:flex;justify-content:space-between;align-items:baseline}.en .fh span{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--p-fg2)}.en .fh b{font-size:20px;cursor:pointer}
.en .fb{display:flex;gap:2px;height:12px;border-radius:6px;overflow:hidden;background:rgba(255,255,255,.08);margin:7px 0 7px}.en .fb i{display:block;min-width:4px}
.en .fg{display:flex;justify-content:space-between;gap:6px;font-size:11.5px;color:var(--p-fg2)}.en .fg span{display:flex;align-items:center;gap:3px;cursor:pointer;white-space:nowrap}.en .fg em{width:8px;height:8px;border-radius:2px;display:inline-block}.en .fg b{color:var(--p-fg);font-weight:700}
.en .fbt{display:grid;grid-template-columns:auto minmax(0,1fr) 70px;align-items:center;gap:7px;margin-top:9px;padding:7px 9px;border-radius:10px;background:rgba(255,255,255,.05);font-size:12px;color:var(--p-fg2);cursor:pointer}.en .fbt b{color:var(--p-fg)}.en .fbt .ring{margin:0}
.en .st3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px 10px 10px;background:#151922}
.en .sb{border-radius:12px;padding:7px 8px;background:rgba(255,255,255,.05);min-width:0}
.en .sb .k{font-size:11px;color:var(--p-fg2);display:flex;align-items:center;gap:4px;white-space:nowrap}.en .sb .v{font-size:15px;font-weight:700;margin-top:2px;white-space:nowrap}
.en .ring{width:100%;height:4px;border-radius:2px;background:rgba(255,255,255,.08);margin-top:5px;overflow:hidden}.en .ring i{display:block;height:100%;border-radius:2px}
.ws{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding-top:6px}
.wi{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;padding:8px 2px 8px;border-radius:14px;background:rgba(255,255,255,.04);min-width:0;cursor:pointer;position:relative}
.wi svg{width:46px;height:58px;display:block;margin-bottom:4px}
.wi .bi{width:52px;height:58px;object-fit:contain;display:block;margin-bottom:4px}
.wi.soon svg,.wi.soon .bi{animation:wob 2.4s ease-in-out infinite;transform-origin:50% 100%}
@keyframes wob{0%,80%,100%{transform:rotate(0)}85%{transform:rotate(-6deg)}90%{transform:rotate(5deg)}95%{transform:rotate(-3deg)}}
.wi .bd{position:absolute;top:-8px;left:50%;transform:translateX(-50%);white-space:nowrap;background:var(--p-warn);color:#fff;font-size:10px;font-weight:700;border-radius:8px;padding:1px 6px}
.wi .ic{width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex:none}
.wi .n{font-size:12.5px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.wi .s{font-size:12px;color:var(--p-fg2)}.wi .s2{font-size:11px;color:var(--p-fg2);opacity:.75}
.wi.soon{background:rgba(239,138,60,.16);box-shadow:inset 0 0 0 1px rgba(239,138,60,.5)}.wi.soon .s{color:#ffb27a;font-weight:650}.wi.soon .s2{color:#ffb27a}
.wrap.hasnav{padding-bottom:calc(84px + env(safe-area-inset-bottom))}
@media (min-width:1000px){.nav{left:calc(50% - 280px);right:calc(50% - 280px)}.wrap{max-width:1240px;margin:0 auto;padding:16px 16px 20px}.wrap.wide{display:flex;flex-direction:column;max-width:none;height:100vh;box-sizing:border-box;padding:6px 14px 58px}.wc3{flex:1;min-height:0;display:grid;grid-template-rows:minmax(0,1fr);gap:12px;align-items:stretch;margin-top:4px}.wcol{display:grid;grid-template-columns:1fr 1fr;gap:10px;min-width:0;min-height:0}.wcol>div:last-child>.t,.wcol>div:last-child>.cg>.t{display:flex;flex-direction:column;justify-content:space-between}.wcol>div:last-child>.cg .v{font-size:30px}.wrap.wide .nav{bottom:6px;padding:4px}.wrap.wide .nav a{flex-direction:row;justify-content:center;gap:6px;padding:7px 4px;font-size:12.5px}.wrap:not(.st){grid-template-columns:repeat(4,1fr);gap:12px}}
@media (min-width:1000px){.wc.big{justify-content:flex-start!important}.wc.big .wl{flex:1;grid-auto-rows:1fr;gap:8px;margin-top:6px}.wc.big .wl div{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;align-content:center;column-gap:10px;row-gap:1px;padding:6px 10px;border-radius:14px}.wc.big .wl img,.wc.big .wl svg{grid-row:1/3;width:36px;height:44px}.wc.big .wl em{font-size:15px;font-weight:650}.wc.big .wl b{margin-left:0;font-size:13.5px}}
.nav{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:5;display:flex;justify-content:space-around;gap:4px;padding:6px;border-radius:22px;background:rgba(24,28,38,.82);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.1);box-shadow:0 8px 28px rgba(0,0,0,.45)}
.nav a{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:16px;color:var(--p-fg2);font-size:10.5px;font-weight:650;cursor:pointer;text-decoration:none}
.nav a.on{color:#fff;background:rgba(255,255,255,.1)}.nav a.on ha-icon{color:#ffd34d}
.fh{border:none;color:#fff;padding:14px}
.fh .tt{display:flex;align-items:center;gap:8px;font-size:22px;font-weight:750}
.fh .tv{font-size:13px;opacity:.85;margin-top:2px}
.fh .cps{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.fh .cp{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:650;padding:5px 10px;border-radius:20px;background:rgba(0,0,0,.2)}
.fh .cp.bad{background:rgba(227,73,72,.85)}.fh .cp.heat{background:rgba(239,138,60,.85)}
.fh .off{border:none;font:inherit;font-size:12px;font-weight:700;padding:5px 12px;border-radius:20px;background:#fff;color:#1d2230;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
.rm{display:flex;flex-direction:column;gap:4px;cursor:pointer;min-height:92px;padding:10px 11px;transition:background .3s}
.rm .tp{display:flex;align-items:center;justify-content:space-between}
.rm .ic{width:34px;height:34px;border-radius:11px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center}
.rm .tmp{font-size:19px;font-weight:300}.rm .tmp small{font-size:11px;opacity:.7}
.rm .nm{font-size:14px;font-weight:700;display:flex;align-items:center;gap:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rm .bt2{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:auto}
.rm .inf{display:flex;flex-wrap:wrap;gap:4px;font-size:11.5px;color:var(--p-fg2);align-items:center}
.rm .bdg{display:inline-flex;align-items:center;gap:2px;font-size:10.5px;font-weight:700;padding:1px 6px;border-radius:8px}
.rm .bdg.bad{background:rgba(227,73,72,.22);color:#ff8f8e}.rm .bdg.heat{background:rgba(239,138,60,.22);color:#ffb27a}
.rm .lb2{width:38px;height:38px;flex:none;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:var(--p-fg2);display:flex;align-items:center;justify-content:center;cursor:pointer}
.rm.lit{background:linear-gradient(160deg,rgba(var(--lc),.28),var(--p-card) 75%)}.rm.lit .lb2{background:rgb(var(--lc));color:#2a1a05;border-color:transparent;box-shadow:0 0 16px rgba(var(--lc),.6)}
.gi{display:flex;flex-direction:column;gap:3px;cursor:pointer;min-height:92px;padding:10px 11px}
.gi .v{font-size:19px;font-weight:650}.gi .s{font-size:12px;color:var(--p-fg2)}
.cal .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}.cal .hd .h{margin:0}.cal .add{font:inherit;font-size:12.5px;font-weight:700;border:none;border-radius:999px;padding:6px 12px;background:#3987e5;color:#fff;display:flex;align-items:center;gap:4px;cursor:pointer}
.cal .dy{font-size:11.5px;font-weight:700;color:var(--p-fg2);text-transform:uppercase;letter-spacing:.04em;margin:8px 2px 4px}.cal .dy:first-of-type{margin-top:0}
.cal .ev{display:grid;grid-template-columns:4px 66px minmax(0,1fr);gap:9px;align-items:center;padding:7px 8px;border-radius:12px;background:rgba(255,255,255,.04);margin-bottom:5px}.cal .ev i{width:4px;align-self:stretch;border-radius:2px;background:var(--cc)}
.cal .ev .tm{font-size:12.5px;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.2}.cal .ev .tm small{display:block;font-weight:500;color:var(--p-fg2);font-size:11px}.cal .ev .tx{min-width:0}.cal .ev b{display:block;font-size:14px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cal .ev span{font-size:11.5px;color:var(--p-fg2)}
.cal .em{font-size:13px;color:var(--p-fg2);padding:6px 2px}
.cfm{position:fixed;inset:0;z-index:9;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}.cfm form{width:100%;max-width:520px;background:var(--p-card);color:var(--p-fg);border-radius:22px 22px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px;border:1px solid var(--p-line)}
.cfm h3{margin:0 0 2px;font-size:17px}
.cfm .bt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px}.cfm .bt button{font:inherit;font-size:15px;font-weight:700;border-radius:14px;padding:12px;border:1px solid var(--p-line);background:transparent;color:var(--p-fg);cursor:pointer}.cfm .bt .ok{background:#3987e5;border-color:#3987e5;color:#fff}
.hello .cb b{background:#3987e5}
.hello.hx{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"g m" "q q";gap:10px 8px;align-items:center}.hx>.hgr{grid-area:g;min-width:0}.hx>.mn{grid-area:m}.hx>.qs{grid-area:q}.hx .g{font-size:21px}
.qs{display:flex;flex-wrap:wrap;gap:6px}.qt{flex:1 1 30%;min-width:0;font:inherit;text-align:left;border:1px solid var(--p-line);background:var(--p-card);color:var(--p-fg2);border-radius:14px;padding:7px 8px;cursor:pointer;display:flex;align-items:center;gap:7px}
.qt i{width:28px;height:28px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.06);color:var(--p-fg2)}.qt span{display:flex;flex-direction:column;min-width:0;font-size:11px;font-weight:600;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.qt b{font-size:15.5px;font-weight:750;color:var(--p-fg)}
.qs:has(>.qt:nth-child(4):last-child) .qt{flex-basis:45%}.qt.on{border-color:color-mix(in srgb,var(--tc) 45%,transparent);background:color-mix(in srgb,var(--tc) 11%,var(--p-card))}.qt.on i{background:color-mix(in srgb,var(--tc) 22%,transparent);color:var(--tc)}.qt.on b{color:var(--tc)}
@media (min-width:1000px){.hello.hx{grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"g q m"}.hx>.qs{flex-wrap:nowrap;justify-self:end;width:min(720px,100%)}.qt{flex:1 1 0}}.qsb{flex-wrap:wrap}.qsb .qt{flex:1 1 40%}.qp .ppl{width:100%}.qp .pp{background:var(--p-card);border:1px solid var(--p-line)}.hello .rpb b{background:#5aa9ff;white-space:nowrap}.hb:has(.rpb){gap:4px}.hb:has(.rpb) .mn{width:34px;height:34px}@media (max-width:500px){.hello:has(.rpb){grid-template-columns:1fr}.hello:has(.rpb) .hb{justify-content:space-between;margin-top:6px}.hb:has(.rpb) .mn{width:40px;height:40px}}
.hello .hb2 b{background:#ef8a3c}
.hello .cvb b{background:#e2b400;color:#1d1a10}.hb:has(.cvb){gap:5px}.hb:has(.cvb) .mn{width:34px;height:34px}
.cc{display:flex;flex-direction:column;gap:8px;--wc:#3ddc97}.cc-h .k{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:650;color:var(--p-fg2);text-transform:uppercase;letter-spacing:.02em;cursor:pointer}.cc-g .cc-gl em{white-space:nowrap}.cc-h{display:flex;align-items:center;gap:8px}.cc-h em{margin-left:auto;font-style:normal;font-size:11px;color:var(--p-fg2)}.cc-s{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;color:var(--sc);background:color-mix(in srgb,var(--sc) 16%,transparent);border-radius:999px;padding:2px 9px}
.cc-m{display:flex;align-items:center;gap:10px}.cc-g{position:relative;display:flex;align-items:center;gap:8px;cursor:pointer}.cc-g svg{width:54px;height:54px;flex:none}.cc-gi{position:absolute;left:0;top:0;width:54px;height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:13px}.cc-gi ha-icon{opacity:.75}.cc-gl{display:flex;flex-direction:column;font-size:12.5px;font-weight:650;line-height:1.25}.cc-gl em{font-style:normal;font-weight:500;color:var(--p-fg2);font-size:11.5px}
.cc-r{margin-left:auto;text-align:right;cursor:pointer}.cc-r b{display:block;font-size:26px;font-weight:750;line-height:1}.cc-r b small{font-size:13px;font-weight:600;color:var(--p-fg2)}.cc-r span{font-size:11px;color:var(--p-fg2)}
.cc-cs{display:flex;flex-wrap:wrap;gap:6px}.cc-c{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:600;background:rgba(255,255,255,.06);border-radius:999px;padding:4px 9px;cursor:pointer}
.cc-w{border-top:1px solid var(--p-line);padding-top:8px;display:flex;flex-direction:column;gap:6px}.cc .wbm{margin-top:0}.cc-wh{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;font-weight:700}.cc-wh span{display:flex;align-items:center;gap:6px}.cc-wh em{font-style:normal;font-weight:600;font-size:12px;color:var(--p-fg2)}.cc-ws{font-size:11.5px;color:var(--p-fg2);margin-top:-4px}
.ss{position:fixed;inset:0;z-index:50;background:#000;color:#e9edf3;display:none;align-items:center;justify-content:center;cursor:pointer;-webkit-user-select:none;user-select:none}.ss.on{display:flex;animation:ssIn .8s ease}@keyframes ssIn{from{opacity:0}}
.ss .sb{display:flex;flex-direction:column;align-items:center;gap:6px;transition:transform 2s ease,opacity 2s ease}.ss .tm{font-size:min(30vw,190px);font-weight:250;letter-spacing:-.04em;line-height:.95;font-variant-numeric:tabular-nums}.ss .dt{font-size:26px;font-weight:500;color:#aeb6c4}
.ss .wx2{display:flex;align-items:center;gap:14px;margin-top:16px;font-size:38px;font-weight:600}.ss .wx2 span{font-size:22px;font-weight:500;color:#aeb6c4}.ss .wx2 ha-icon{--mdc-icon-size:46px;color:#ffd36b}
.ss .ln{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:26px;max-width:90vw}.ss .ln div{display:flex;align-items:center;gap:8px;font-size:19px;font-weight:600;padding:9px 16px;border-radius:999px;background:rgba(255,255,255,.07)}.ss .ln .warn{color:#ffb27a}.ss .ln .bad{color:#ff8f8e}.ss .ln .ok{color:#7fd6a8}
.ss .sbns{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:24px}.ss .sbn{display:flex;align-items:center;gap:16px;padding:12px 22px 12px 14px;border-radius:22px;background:rgba(255,178,122,.1);border:1px solid rgba(255,178,122,.28)}.ss .sbn img{height:92px;width:auto}.ss .sbn b{display:block;font-size:26px;font-weight:700;color:#ffc79a}.ss .sbn span{font-size:17px;color:#aeb6c4}
.ss .sb.wide{display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;gap:22px;width:max-content}.ss .wide>.rr,.ss .wide>.mm{width:100%;justify-content:space-evenly}.ss .wide>.pc{width:80%;max-width:none}.ss .wide>.jz{gap:8px 60px}.ss .wide>*{margin:0!important}
.ss .lh{display:flex;align-items:center;gap:36px}.ss .lh .tm{font-size:132px;line-height:.9;margin:0}.ss .lw{display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding-left:36px;border-left:1px solid rgba(255,255,255,.16);text-align:left}.ss .lw .dt{margin:0;font-size:26px;color:#e9edf3}
.ss .lw .wx{display:flex;align-items:center;gap:10px;margin:0;font-size:inherit}.ss .lw .wx b{font-size:26px;font-weight:600}.ss .lw .wx span{font-size:18px;color:#aeb6c4}.ss .lw .wx ha-icon{color:#ffd36b}
.ss .lw .wf{display:flex;gap:20px;font-size:16px;color:#aeb6c4}.ss .lw .wf span{display:flex;align-items:center;gap:5px}.ss .lw .wf b{color:#e9edf3;font-weight:600}.ss .wn{display:flex;align-items:center;gap:7px;padding:4px 12px;border-radius:999px;font-size:15px;font-weight:600;color:#111}
.ss .rr{display:flex;justify-content:center;gap:10px 26px;flex-wrap:wrap}.ss .rg{width:160px;display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center}.ss .rc{position:relative;width:110px;height:110px;margin-bottom:6px}.ss .rc>.rs{position:absolute;inset:0;width:100%;height:100%}.ss .rs circle{fill:none;stroke-width:5;stroke-linecap:round}.ss .rs .rb{stroke:rgba(255,255,255,.1)}
.ss .ri{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--c)}.ss .ri img{height:66px;width:auto}.ss .ri ha-icon,.ss .ri>svg{width:40px;height:40px;--mdc-icon-size:40px}.ss .ri em{font-style:normal;font-size:32px;font-weight:700;color:#e9edf3;font-variant-numeric:tabular-nums}.ss .ri small{font-size:13px;font-weight:600;margin-left:1px;color:#aeb6c4}
.ss .rg b{font-size:19px;font-weight:600;color:#e9edf3}.ss .rg span{font-size:15px;color:#aeb6c4;line-height:1.2}
.ss .mm{display:flex;justify-content:center}.ss .mm>div{display:flex;flex-direction:column;align-items:center;gap:2px;padding:0 44px}.ss .mm>div+div{border-left:1px solid rgba(255,255,255,.14)}.ss .mm span{font-size:19px;color:#aeb6c4}.ss .mm b{font-size:32px;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.1}.ss .mm em{font-style:normal;font-size:17px;color:#aeb6c4}.ss .mm .g b{color:#7fe3b4}.ss .mm .up em{color:#ffb27a}.ss .mm .dn em{color:#7fe3b4}
.ss .jz{display:flex;justify-content:center;gap:8px 30px;flex-wrap:wrap;font-size:20px;color:#aeb6c4}.ss .jz span{display:flex;align-items:center;gap:7px}.ss .jz b{color:#e9edf3;font-weight:600}.ss .jz ha-icon{color:#ffd36b}
.ss .hh{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:-12px}.ss .hp{display:flex;align-items:center;gap:7px;padding:4px 14px;border-radius:999px;font-size:19px;background:rgba(255,255,255,.07);color:#e9edf3}.ss .hp[style]{background:color-mix(in srgb,var(--rc) 14%,transparent)}.ss .hp b,.ss .hp[style] ha-icon{color:var(--rc)}.ss .hp.bad,.ss .hp.bad ha-icon{color:#ff8f8e}.ss .hp.vp{padding:5px 20px 5px 5px;font-size:24px;gap:10px}.ss .hp .vb{display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:var(--rc);font-style:normal}.ss .hp.vp .vb ha-icon{--mdc-icon-size:24px!important}.ss .hp[style] .vb ha-icon{color:#05070b}.ss .pc{width:640px;max-width:90vw}.ss .pch{display:flex;justify-content:space-between;align-items:center;font-size:17px;color:#aeb6c4;margin-bottom:6px}.ss .pch span{display:flex;align-items:center;gap:6px}.ss .pch em{font-style:normal}.ss .pcb{display:flex;align-items:flex-end;gap:3px;height:80px}.ss .pcb i{flex:1;border-radius:3px 3px 1px 1px;opacity:.85}.ss .pcb i.p{opacity:.3}.ss .pcb i.n{opacity:1;outline:2px solid #fff;outline-offset:1px}.ss .pcl{display:flex;justify-content:space-between;font-size:14px;color:#7c8696;margin-top:4px}.ss .hp.warn ha-icon{color:#ffc56b}
.ss.nt{background:#000}.ss.nt .sb{opacity:var(--ssd,.8)}.ss.nt .wx2 ha-icon{color:#aeb6c4}
`;
const P_nav = (items, base) => items && items.length ? `<nav class="nav">${items.map(n => { const p = n.path.startsWith('/') ? n.path : `${base || ''}/${n.path}`, on = location.pathname === p || location.pathname.startsWith(p + '/');
  return `<a class="${on ? 'on' : ''}" data-act="nav" data-p="${P_esc(p)}">${P_icon(n.icon || 'mdi:circle', 22)}${P_esc(n.name)}</a>`; }).join('')}</nav>` : '';
class HandyCard extends HTMLElement {
  setConfig(c) { this.c = { persons: [], waste: [], waste_days: 1, ...c }; this._k = null; if (this.root) this.build(); }
  set hass(h) {
    this._hass = h; if (this._live) this._live.hass = h; if (this._wr) this._wr.hass = h; if (!this.root) { this.root = this.attachShadow({ mode: 'open' }); this.build(); }
    if (this.c.weather && !this._unsub) this.subFc();
    if (this._ssOn && this.ssWake()) this.ssHide();
    const k = this.keys(); if (k === this._k) return; this._k = k; this.render();
  }
  getCardSize() { return 8; }
  s(e) { return e && this._hass ? this._hass.states[e] : null; }
  n(e) { const s = this.s(e); const v = s ? parseFloat(s.state) : NaN; return isNaN(v) ? null : v; }
  keys() {
    const c = this.c, W = c.weather || {}, D = c.door || {}, E = c.energy || {};
    const ents = [W.entity, W.temperature, W.max, W.min, W.wind, W.wind_gust, W.wind_bearing, W.rain_rate, W.rain_day, W.humidity, W.warning, W.prewarning, W.sun || 'sun.sun', D.lock, D.battery, D.contact, W.pressure, W.pressure_trend, W.dew_point, W.uv, ...Object.values(E), ...c.persons.map(p => p.entity), ...c.waste.map(w => w.entity)];
    const xs = [c.price_chart && c.price_chart.entity, E.windows && Object.values(E.windows), E.eave_led, c.wallbox && Object.values(c.wallbox), c.car && Object.values(c.car), c.garden_status && c.garden_status.map(g => g.entity), c.camera && c.camera.entity, c.door && c.door.bell, (c.persons || []).map(p => this.geoE(p, this.s(p.entity))), c.report && c.report.cost_today, (c.security_cams || []).map(x => [x.entity, x.battery])].flat(3).filter(e => typeof e === 'string' && e.includes('.'));
    const xk = xs.map(e => { const s = this.s(e); return s ? s.state + (s.attributes.entity_picture || '') : '-'; }).join('|') + (c.hints ? JSON.stringify(this.hintList()) : '');
    const al = this.s((c.alarm || {}).entity), ak = al ? al.state + JSON.stringify([al.attributes.open_sensors, al.attributes.delay, al.attributes.changed_by, al.last_changed]) : '-';
    const hk = c.heating ? c.heating.rooms.map(r => { const s = this.s(r.entity), A = s ? s.attributes : {}; return [s && s.state, A.current_temperature, A.temperature, A.hvac_action, ...(r.windows || []).map(w => (this.s(w) || {}).state)].join(','); }).join('|') + (this.s('scene.heizung_vorher') ? 'S' : '') : '';
    const ck = c.covers ? this.covAll().map(e => { const s = this.s(e); return s ? s.state + s.attributes.current_position : '-'; }).join('|') : '';
    if (c.calendar && (!this._calAt || Date.now() - this._calAt > 6e5)) this.loadCal();
    return ents.map(e => { const s = this.s(e); return s ? s.state + (s.attributes.entity_picture || '') : '-'; }).join('|') + ak + xk + (this._calK || '') + hk + ck + new Date().toDateString() + new Date().getHours();
  }
  build() {
    this.root.innerHTML = `<style>${P_CSS}</style><div class="wrap" id="w"></div>`;
    this.root.addEventListener('click', (ev) => this.onClick(ev));
    if (this.c.screensaver) this.ssInit();
    if (this.c.wide_columns) window.addEventListener('resize', () => { const wd = window.innerWidth >= 1000; if (wd !== this._wd) { this._wd = wd; if (this._hass) this.render(); } });
  }
  nav(p, from) { if (!p) return; let path = p.startsWith('/') ? p : `${this.c.base_path || ''}/${p}`; if (from) { try { sessionStorage.setItem('nav-from', JSON.stringify({ to: path.split('?')[0], from: location.pathname })); } catch (e) {} path += (path.includes('?') ? '&' : '?') + 'from=' + encodeURIComponent(location.pathname); } history.pushState(null, '', path); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
  call(d, s, data) { this._hass.callService(d, s, data); }
  onClick(ev) {
    const t = ev.target.closest('[data-act]'); if (!t) return;
    const a = t.dataset.act, e = t.dataset.e;
    if (a === 'nav') this.nav(t.dataset.p, t.dataset.f);
    else if (a === 'alstop') { if (window.confirm('Alarm quittieren?\n\nAlarmanlage wird ausgeschaltet und der Rauchalarm gestoppt.')) this.call('script', 'turn_on', { entity_id: e }); }
    else if (a === 'bell') { this._hOpen = !this._hOpen; this._k = null; this.render(); }
    else if (a === 'menu') this.dispatchEvent(new Event('hass-toggle-menu', { bubbles: true, composed: true }));
    else if (a === 'lock') { const sv = t.dataset.sv; if (sv !== 'lock' && !window.confirm(sv === 'open' ? 'Haustür wirklich öffnen?' : 'Haustür wirklich aufschließen?')) return; this.call('lock', sv, { entity_id: e }); }
    else if (a === 'quick') this.runQuick(+t.dataset.i);
    else if (a === 'pday') { this._pd = +t.dataset.d; this._k = null; this.render(); }
    else if (a === 'sel') this.call('select', 'select_option', { entity_id: e, option: t.dataset.v });
    else if (a === 'live') this.openLive((this.c.security_cams || [])[+t.dataset.i]);
    else if (a === 'lvx') this.closeLive();
    else if (a === 'alarm') this.alarmSet(t.dataset.sv, e);
    else if (a === 'caladd') this.calForm();
    else if (a === 'month') this.month();
    else if (a === 'report') this.report();
    else if (a === 'heat') this.heat();
    else if (a === 'cov') this.heat('c');
    else if (a === 'lsheet') this.heat('l');
    else if (a === 'more') this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: e } }));
  }
  render() {
    if (this._ssOn) this.ssDraw();
    const c = this.c, out = [];
    out.push(this.hello());
    const sec = c.security && c.door && c.alarm;
    const S = {
      hints: () => c.hints && c.hints_style !== 'bell' && this.hints(), quick: () => c.quick && !(sec && c.quick_in_security) && this.quick(), persons: () => c.header_persons && c.header_style === 'tiles' ? (this._qt ? `<div class="full qs qsb">${this._qt}</div>` : this.hChipsCol ? this.hChipsCol() : '') : c.persons.length && this.persons(),
      security: () => sec ? this.security() : [c.live_cam && this.liveCam(), c.door && this.door(), c.alarm && this.alarm()].filter(Boolean).join(''),
      weather: () => c.weather && this.weather(), energy: () => c.energy && this.energy(), camera: () => c.camera && this.camera(),
      car: () => (c.car || c.garden_status || c.wallbox) && this.carGarden(), price: () => c.price_chart && this.priceChart(), calendar: () => c.calendar && this.calendar(), waste: () => c.waste.length && this.waste(),
    };
    const order = c.order || ['hints', 'quick', 'persons', ...(sec ? ['security', 'weather', 'energy'] : ['weather', 'energy', 'security']), 'camera', 'car', 'waste'];
    const it = [['hello', out[0]]];
    order.forEach(k => { const h = S[k] && S[k](); if (h) { out.push(h); it.push([k, h]); } });
    if (c.nav) { out.push(P_nav(c.nav, c.base_path)); it.push(['nav', out[out.length - 1]]); }
    const w = this.root.getElementById('w'); w.classList.toggle('hasnav', !!c.nav);
    const cols = c.wide_columns, wide = !!cols && window.innerWidth >= 1000;
    if (w._lay !== wide) { w._lay = wide; w.innerHTML = wide ? `<div data-c="top" style="display:contents"></div><div class="wc3" style="grid-template-columns:${cols.map(x => (x.w || 1) + 'fr').join(' ')}">${cols.map((x, i) => `<div class="wcol" data-c="${i}"></div>`).join('')}</div><div data-c="nav" style="display:contents"></div>` : ''; w.classList.toggle('wide', wide); }
    if (wide) {
      const keep = new Set();
      it.forEach(([k, h]) => { const ci = k === 'hello' || k === 'hints' ? 'top' : k === 'nav' ? 'nav' : String(cols.findIndex(x => (x.items || x).includes(k))); if (ci === '-1') return; keep.add(k);
        const box = w.querySelector(`[data-c="${ci}"]`); let el = box.querySelector(`:scope>[data-k="${k}"]`); if (!el) { el = document.createElement('div'); el.dataset.k = k; el.style.display = 'contents'; box.appendChild(el); } if (el._h !== h) { el._h = h; el.innerHTML = h; } });
      w.querySelectorAll('[data-k]').forEach(el => { if (!keep.has(el.dataset.k)) el.remove(); });
      cols.forEach((x, i) => { const box = w.querySelector(`[data-c="${i}"]`), want = (x.items || x).filter(k => box.querySelector(`:scope>[data-k="${k}"]`)); if ([...box.children].map(e => e.dataset.k).join() !== want.join()) want.forEach(k => box.appendChild(box.querySelector(`:scope>[data-k="${k}"]`))); const g = x.grow || want[want.length - 1]; box.style.gridTemplateRows = want.map(k => k === g ? '1fr' : 'auto').join(' '); });
      this.mountLive(); if (this._ho) this.heatDraw(); if (this.hSync) this.hSync(); this.wideFit(); return;
    }
    while (w.children.length > out.length) w.lastChild.remove();
    out.forEach((html, i) => {
      let el = w.children[i];
      if (!el) { el = document.createElement('div'); el.style.display = 'contents'; w.appendChild(el); }
      if (el._h !== html) { el._h = html; el.innerHTML = html; }
    });
    this.mountLive(); if (this._ho) this.heatDraw();
  }
  liveCam() { const L = this.c.live_cam; return `<div class="t full lvt"><div class="lvw" data-wr="1"></div><div class="cl"><i></i>${P_esc(L.name || 'Live')}</div></div>`; }
  mountLive() {
    const L = this.c.live_cam, box = L && this.root.querySelector('[data-wr]'); if (!box) return;
    if (this._wr) { if (!box.contains(this._wr)) { box.innerHTML = ''; box.appendChild(this._wr); } this._wr.hass = this._hass; return; }
    if (!customElements.get('webrtc-camera')) { box.innerHTML = '<div class="na">WebRTC-Karte nicht geladen</div>'; return; }
    const el = document.createElement('webrtc-camera');
    el.setConfig({ type: 'custom:webrtc-camera', entity: L.entity, mode: L.mode || 'webrtc', muted: L.muted !== false, ui: !!L.ui, style: L.style || '.header,.mode,.controls,.status,.screenshot,.pictureinpicture,.fullscreen,.volume,.stream,.ptz{display:none!important}' });
    el.hass = this._hass; box.innerHTML = ''; box.appendChild(el); this._wr = el;
  }
  hello() {
    const h = new Date().getHours(), g = h < 5 ? 'Gute Nacht' : h < 11 ? 'Guten Morgen' : h < 17 ? 'Guten Tag' : h < 22 ? 'Guten Abend' : 'Gute Nacht';
    const u = this.c.greeting_name ? `, ${this.c.greeting_name}` : this._hass.user && this._hass.user.name ? `, ${this._hass.user.name.split(' ')[0]}` : '';
    const d = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
    let bell = '', list = '';
    if (this.c.hints && this.c.hints_style === 'bell') {
      const l = this.hintList(), lv = l.some(x => x[2] === 'bad' || x[2] === 'alarm') ? 'bad' : l.some(x => x[2] === 'warn') ? 'warn' : 'info';
      if (!l.length) this._hOpen = false;
      this._hl = [l.length, lv]; if (l.length) bell = `<button class="mn bl ${lv} ${this._hOpen ? 'op' : ''}" data-act="bell" aria-label="Hinweise">${P_icon(this._hOpen ? 'mdi:bell-ring' : 'mdi:bell-outline', 20)}<b>${l.length}</b></button>`;
      const em = l.filter(x => x[2] === 'alarm'), H = this.c.hints || {};
      if (em.length) list += `<div class="alm">${em.map(([ic, t, v, e]) => `<div class="ai" data-act="more" data-e="${e}">${P_icon(ic, 22)}<b>${P_esc(t)}</b></div>`).join('')}${H.alarm_stop ? `<button data-act="alstop" data-e="${H.alarm_stop}">${P_icon('mdi:alarm-light-off', 18)}Alarm quittieren</button>` : ''}</div>`;
      if (this._hOpen && l.length) list += `<div class="hn hdd">${l.map(([ic, t, v, e]) => `<div class="hi ${v}" data-act="more" data-e="${e}">${P_icon(ic, 17)}<span>${P_esc(t)}</span></div>`).join('')}</div>`;
    }
    const cn = this.c.calendar && (this._cal || []).filter(x => x.s.toDateString() === new Date().toDateString() || (x.s < new Date() && x.e > new Date())).length, hn = this.c.heating && this.c.heating.rooms.filter(r => ((this.s(r.entity) || {}).attributes || {}).hvac_action === 'heating').length, hb = this.c.heating ? `<button class="mn bl hb2" data-act="heat" aria-label="Heizung">${P_icon(hn ? 'mdi:fire' : 'mdi:radiator', 20)}${hn ? `<b>${hn}</b>` : ''}</button>` : '', co = this.c.covers && this.covAll().filter(e => { const s = this.s(e); return s && (s.attributes.current_position ?? (s.state === 'open' ? 100 : 0)) > 0; }).length, cvb = this.c.covers ? `<button class="mn bl cvb" data-act="cov" aria-label="Rollläden">${P_icon('mdi:window-shutter' + (co ? '-open' : ''), 20)}${co ? `<b>${co}</b>` : ''}</button>` : '', cb = this.c.calendar ? `<button class="mn bl cb" data-act="month" aria-label="Kalender">${P_icon('mdi:calendar-month-outline', 20)}${cn ? `<b>${cn}</b>` : ''}</button>` : '';
    if (this.c.header_style === 'tiles') { const T = [], tile = (act, ic, col, lbl, val, on) => T.push(`<button class="qt ${on ? 'on' : ''}" data-act="${act}" style="--tc:${col}"><i>${P_icon(ic, 18)}</i><span><b>${val}</b>${lbl}</span></button>`);
      if (this.c.report) { const v = this.n(this.c.report.cost_today); tile('report', 'mdi:lightning-bolt', '#5aa9ff', 'Strom heute', v != null ? P_fmt(v, 0) + ' €' : '–', 1); }
      if (this.c.covers) tile('cov', 'mdi:window-shutter' + (co ? '-open' : ''), '#e2b400', 'Rollläden', co ? co + ' offen' : 'alle zu', co);
      if (this.c.calendar) tile('month', 'mdi:calendar-month-outline', '#3987e5', 'Termine', cn ? cn + ' heute' : 'keine', cn);
      if (this.c.tiles_text && this.hTiles) T.splice(0, 9, ...this.hTiles()); else if (this.c.hints && this.c.hints_style === 'bell') { const [hc, hl] = this._hl || [0]; tile('bell', hc ? 'mdi:bell-ring-outline' : 'mdi:bell-outline', hl === 'bad' ? '#e34948' : hl === 'warn' ? '#ef8a3c' : '#8a94a3', 'Hinweise', hc || 'keine', hc); }
      return `<div class="full hello hx"><div class="hgr"><div class="g">${g}${P_esc(u)}</div><div class="d">${d}</div></div><button class="mn" data-act="menu" aria-label="Menü">${P_icon('mdi:menu', 20)}</button>${this.c.header_persons ? (this._qt = this.c.info_bar && this.hBar ? '' : T.join(''), `<div class="qs qp">${this.hHead ? this.hHead() : this.persons(1)}</div>${this.c.info_bar && this.hBar ? this.hBar() : ''}`) : T.length ? `<div class="qs">${T.join('')}</div>` : ''}${list}</div>`; }
    return `<div class="full hello"><div><div class="g">${g}${P_esc(u)}</div><div class="d">${d}</div></div><div class="hb">${this.c.report ? `<button class="mn bl rpb" data-act="report" aria-label="Haus heute">${P_icon('mdi:home-analytics', 20)}${this.n(this.c.report.cost_today) != null ? `<b>${P_fmt(this.n(this.c.report.cost_today), 0)} €</b>` : ''}</button>` : ''}${hb}${cvb}${cb}${bell}<button class="mn" data-act="menu" aria-label="Menü">${P_icon('mdi:menu', 20)}</button></div>${list}</div>`;
  }
  // Unterwegs: Stadt aus „Geocoded Location“, ohne Klammerzusatz
  geoE(p, s) { const src = s && s.attributes.source; return p.location || (src ? `sensor.${src.split('.')[1]}_geocoded_location` : null); }
  place(p, s) {
    const g = this.s(this.geoE(p, s)), a = g && g.attributes; if (!a || ['unknown', 'unavailable'].includes(g.state)) return '';
    return (a.Locality && a.Locality !== 'N/A' ? a.Locality : (String(g.state).split('\n')[1] || '').replace(/^\d{5}\s*/, '')).replace(/\s*\(.*\)$/, '');
  }
  persons(bare) {
    const pic = (s) => { const p = s && s.attributes.entity_picture; return p ? (this._hass.hassUrl ? this._hass.hassUrl(p) : p) : null; };
    const r = `<div class="ppl ${this.c.persons_style === 'compact' || bare ? 'cp' : ''}">${this.c.persons.map(p => {
      const s = this.s(p.entity), home = s && s.state === 'home', u = pic(s), name = p.name || (s && s.attributes.friendly_name) || '';
      const where = !s ? '–' : home ? 'zu Hause' : s.state === 'not_home' ? this.place(p, s) || 'unterwegs' : s.state;
      return `<div class="pp ${home ? 'home' : ''}" data-act="more" data-e="${p.entity}"><div class="av">${u ? `<img src="${P_esc(u)}" alt="">` : P_esc(name[0] || '?')}<i>${P_icon(home ? 'mdi:home' : 'mdi:walk', 12)}</i></div><div style="min-width:0;max-width:100%"><div class="n">${P_esc(name)}</div><div class="s">${P_esc(where)}</div></div></div>`;
    }).join('')}</div>`;
    return bare ? r : `<div class="t full" ${this.c.persons_style === 'compact' ? 'style="padding:8px"' : ''}>${r}</div>`;
  }
  connectedCallback() { if (this._hass && this.c && this.c.weather) this.subFc(); }
  disconnectedCallback() { this.closeLive(); if (this._camT) { clearInterval(this._camT); this._camT = null; } if (this._unsub) { this._unsub.then(u => u && u()).catch(() => {}); this._unsub = null; } }
  subFc() {
    const W = this.c.weather || {}, e = W.forecast || W.entity; if (this._unsub || !e || !this._hass || !this._hass.connection) return;
    this._unsub = this._hass.connection.subscribeMessage((m) => { this._fc = (m && m.forecast) || []; this._k = null; this.render(); }, { type: 'weather/subscribe_forecast', forecast_type: 'hourly', entity_id: e }).catch(() => null);
  }
  wicon(key, day) {
    const cloud = (x, y, k, f = '#fff', o = 1) => `<g transform="translate(${x} ${y}) scale(${k})" opacity="${o}"><ellipse cx="0" cy="6" rx="17" ry="8" fill="${f}"/><ellipse cx="-8" cy="1" rx="9" ry="8" fill="${f}"/><ellipse cx="5" cy="-3" rx="11" ry="10" fill="${f}"/></g>`;
    const sun = (x, y, r) => `<g transform="translate(${x} ${y})"><g style="animation:spin 14s linear infinite">${[...Array(8)].map((_, i) => `<rect x="-1.6" y="${-r - 9}" width="3.2" height="6" rx="1.6" fill="#ffe28a" transform="rotate(${i * 45})"/>`).join('')}</g><circle r="${r}" fill="#ffd34d"/></g>`;
    const moon = (x, y) => `<g transform="translate(${x} ${y})"><path d="M5,-13 A14,14 0 1 0 5,13 A10,10 0 1 1 5,-13Z" fill="#f2ecd2"/></g>`;
    const stars = [[10, 12], [52, 10], [46, 30], [14, 44]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#fff" style="animation:tw ${1.8 + i * .5}s ease-in-out infinite"/>`).join('');
    const drops = (snow) => [18, 28, 38, 48].map((x, i) => snow ? `<circle cx="${x}" cy="46" r="2" fill="#fff" style="animation:drop ${2.2 + i * .3}s linear ${-i * .6}s infinite"/>` : `<line x1="${x}" y1="44" x2="${x - 2}" y2="50" stroke="#8fd0ff" stroke-width="2.2" stroke-linecap="round" style="animation:drop ${.9 + i * .15}s linear ${-i * .3}s infinite"/>`).join('');
    const bobC = (c) => `<g style="animation:bob 3s ease-in-out infinite">${c}</g>`;
    let g;
    if (key === 'sunny') g = sun(32, 32, 13);
    else if (key === 'clear-night') g = stars + moon(34, 32);
    else if (key === 'partlycloudy') g = (day ? sun(24, 24, 10) : stars + moon(24, 24)) + bobC(cloud(36, 38, 1));
    else if (key === 'cloudy') g = bobC(cloud(24, 26, .8, '#cfd6e2', .9) + cloud(36, 36, 1));
    else if (key === 'fog') g = [20, 30, 40, 50].map((y, i) => `<rect x="${8 + i % 2 * 4}" y="${y}" width="${48 - i % 2 * 8}" height="4" rx="2" fill="#fff" opacity=".7" style="animation:fogm ${4 + i}s ease-in-out infinite"/>`).join('');
    else if (['rainy', 'pouring'].includes(key)) g = drops(false) + bobC(cloud(32, 26, 1.1));
    else if (['snowy', 'snowy-rainy', 'hail'].includes(key)) g = drops(true) + bobC(cloud(32, 26, 1.1));
    else if (key.startsWith('lightning')) g = bobC(cloud(32, 24, 1.1)) + `<path d="M34,36 L26,48 L32,48 L28,60 L40,44 L34,44 L38,36Z" fill="#ffd34d" style="animation:flash 3s linear infinite;opacity:1"/>`;
    else g = bobC(cloud(32, 30, 1.1));
    return `<svg viewBox="0 0 64 64">${g}</svg>`;
  }
  compass(ws, gust, deg) {
    const dirs = ['N', 'NNO', 'NO', 'ONO', 'O', 'OSO', 'SO', 'SSO', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'], d = deg == null ? null : ((deg % 360) + 360) % 360;
    const spd = ws == null || ws < 1 ? 0 : Math.max(.35, 3 - Math.log10(ws + 1) * 1.6);
    const streaks = spd ? [-14, -4, 6, 16].map((o, i) => `<line x1="${o}" y1="-30" x2="${o}" y2="30" stroke="#fff" stroke-opacity=".25" stroke-width="1.3" stroke-dasharray="6 14" style="animation:streak ${(spd * (1 + i * .15)).toFixed(2)}s linear infinite"/>`).join('') : '';
    const ticks = [...Array(16)].map((_, i) => `<line x1="0" y1="-46" x2="0" y2="${i % 4 ? -43 : -40}" stroke="#fff" stroke-opacity="${i % 4 ? .35 : .8}" stroke-width="${i % 4 ? 1 : 1.6}" transform="rotate(${i * 22.5})"/>`).join('');
    const lbls = [['N', 0, -32], ['O', 32, 0], ['S', 0, 32], ['W', -32, 0]].map(([t, x, y]) => `<text x="${x}" y="${y + 3.5}" text-anchor="middle" style="font-size:9px;font-weight:700;opacity:.75">${t}</text>`).join('');
    const arrow = d == null ? '' : `<g transform="rotate(${d})"><g style="animation:wob2 ${spd ? Math.max(1, spd * 1.4).toFixed(2) : 4}s ease-in-out infinite;transform-origin:0 0">
      <path d="M0,-23 L7,-34 L2.2,-33 L2.2,-47 L-2.2,-47 L-2.2,-33 L-7,-34Z" fill="#ffd34d" stroke="#3a2a00" stroke-opacity=".25" stroke-width=".6"/></g></g>`;
    return `<svg viewBox="-52 -52 104 104"><circle r="47" fill="rgba(0,0,0,.18)" stroke="rgba(255,255,255,.35)"/>${ticks}
      <clipPath id="cmpc"><circle r="28"/></clipPath><g clip-path="url(#cmpc)" transform="rotate(${d ?? 0})">${streaks}</g>${lbls}${arrow}
      <circle r="21" fill="rgba(10,16,30,.55)"/><text y="1" text-anchor="middle" style="font-size:15px;font-weight:750">${ws == null ? '–' : P_fmt(ws, ws < 10 ? 1 : 0)}</text><text y="11" text-anchor="middle" style="font-size:7.5px;opacity:.8">km/h</text></svg>
`;
  }
  windText(ws, gust, deg) {
    const dirs = ['N', 'NNO', 'NO', 'ONO', 'O', 'OSO', 'SO', 'SSO', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'], name = deg == null ? '' : dirs[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16];
    const bf = ws == null ? '' : ws < 2 ? 'windstill' : ws < 6 ? 'leiser Zug' : ws < 12 ? 'leichte Brise' : ws < 20 ? 'schwache Brise' : ws < 29 ? 'mäßiger Wind' : ws < 39 ? 'frischer Wind' : ws < 50 ? 'starker Wind' : ws < 62 ? 'steifer Wind' : 'Sturm';
    return `${P_icon('mdi:weather-windy', 13)}<span><b>${bf}</b>${name ? ` aus ${name}` : ''}${gust != null ? ` · <span style="white-space:nowrap">Böen ${P_fmt(gust, 0)} km/h</span>` : ''}</span>`;
  }
  weather() {
    const W = this.c.weather, w = this.s(W.entity), A = w ? w.attributes : {}, sun = this.s(W.sun || 'sun.sun'), day = sun ? sun.state === 'above_horizon' : (new Date().getHours() > 7 && new Date().getHours() < 17);
    let key = w ? w.state : 'cloudy'; if (key === 'sunny' && !day) key = 'clear-night';
    const [txt, , bg0] = P_WX[key] || ['–', '', ['#3d4a5e', '#66758c']], bg = day ? bg0 : ['#0f1630', '#26305a'];
    const t = this.n(W.temperature) ?? A.temperature, mx = this.n(W.max), mn = this.n(W.min);
    const ws = this.n(W.wind) ?? A.wind_speed, gust = this.n(W.wind_gust) ?? A.wind_gust_speed, deg = this.n(W.wind_bearing) ?? A.wind_bearing;
    const tm = (iso) => iso ? new Date(iso).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : '–';
    const wsn = this.s(W.warning), wa = wsn ? wsn.attributes : {}, wc = +(wa.warning_count || 0), pre = this.s(W.prewarning), pc = pre ? +(pre.attributes.warning_count || 0) : 0;
    let warn = '';
    if (wc || pc) {
      const src = wc ? wa : pre.attributes, n = wc || pc, col = src.warning_1_color || '#ffeb3b';
      const ev = String(src.warning_1_name || (src.warning_1_headline || '').replace(/^.*vor\s+/i, '') || 'Wetterwarnung'), evt = ev.charAt(0) + ev.slice(1).toLowerCase();
      const all = [...Array(n)].map((_, i) => ({ nm: src[`warning_${i + 1}_name`], end: src[`warning_${i + 1}_end`] })), same = all.filter(w => w.end && w.nm === src.warning_1_name);
      const end = same.reduce((m, w) => !m || new Date(w.end) > new Date(m) ? w.end : m, src.warning_1_end), others = n - Math.max(1, same.length);
      const dl = (d) => { const x = Math.round((new Date(new Date(d).toDateString()) - new Date(new Date().toDateString())) / 864e5); return x == 1 ? 'morgen ' : x > 1 ? new Date(d).toLocaleDateString('de-DE', { weekday: 'short' }) + ' ' : ''; };
      const st = src.warning_1_start, bis = st && new Date(st) > Date.now() ? ` ab ${dl(st)}${tm(st)}` : end ? ` bis ${dl(end)}${tm(end)}` : '';
      warn = `<div class="warn" style="background:${col}" data-act="more" data-e="${wc ? W.warning : W.prewarning}">${P_icon('mdi:alert', 15)}${wc ? '' : 'Vorwarnung: '}${P_esc(evt)}${bis}${others > 0 ? ` (+${others})` : ''}</div>`;
    }
    const fc = (this._fc || []).filter(f => new Date(f.datetime) > Date.now() - 36e5).slice(0, 12);
    const wet = (f) => (f.precipitation || 0) >= .1 || (f.precipitation_probability || 0) >= 50 || ['rainy', 'pouring', 'snowy', 'snowy-rainy', 'hail', 'lightning-rainy'].includes(f.condition);
    const snowy = (f) => ['snowy', 'snowy-rainy', 'hail'].includes(f.condition) || (f.temperature != null && f.temperature <= 0.5);
    const hr = (f) => `${new Date(f.datetime).getHours()} Uhr`, nowRain = this.n(W.rain_rate) > 0 || ['rainy', 'pouring', 'snowy', 'snowy-rainy', 'hail', 'lightning-rainy'].includes(key);
    let rtxt = '', ric = 'mdi:weather-cloudy', dry = false;
    if (fc.length) {
      if (nowRain || wet(fc[0])) { const e = fc.findIndex(f => !wet(f)), what = snowy(fc[0]) ? 'Schnee' : 'Regen'; ric = snowy(fc[0]) ? 'mdi:weather-snowy' : 'mdi:weather-pouring'; rtxt = e > 0 ? `${what} hört gegen ${hr(fc[e])} auf` : e === 0 ? `${what} hört bald auf` : `${what} in den nächsten ${fc.length} Std.`; }
      else { const b = fc.findIndex(wet); if (b > 0) { const f = fc[b], what = snowy(f) ? 'Schnee' : 'Regen'; ric = snowy(f) ? 'mdi:weather-snowy' : 'mdi:umbrella'; rtxt = `${what} ab ca. ${hr(f)}${f.precipitation_probability ? ` (${f.precipitation_probability} %)` : ''}`; } else { dry = true; const mp = fc.reduce((m, f) => (f.precipitation_probability || 0) > (m.precipitation_probability || 0) ? f : m), pv = Math.round(mp.precipitation_probability || 0), sn = snowy(mp); ric = pv < 15 ? 'mdi:umbrella-closed-outline' : sn ? 'mdi:weather-partly-snowy' : 'mdi:weather-partly-rainy'; rtxt = pv < 15 ? `Kein Niederschlag in ${fc.length} Std.` : `Wenig ${sn ? 'Schnee' : 'Regen'}risiko – max. ${pv} % gegen ${hr(mp)}`; } }
    }
    const pt = this.n(W.pressure_trend), ms = [
      [W.humidity, 'mdi:water-percent', 'Feuchte', (v) => `${P_fmt(v, 0)}<small>%</small>`],
      [W.pressure, 'mdi:gauge', pt == null ? 'Luftdruck' : `Druck ${P_icon(pt > .5 ? 'mdi:trending-up' : pt < -.5 ? 'mdi:trending-down' : 'mdi:trending-neutral', 12)}`, (v) => `${P_fmt(v, 0)}<small>hPa</small>`],
      [W.dew_point, 'mdi:thermometer-water', 'Taupunkt', (v) => `${P_fmt(v, 1)}<small>°</small>`],
      [W.uv, 'mdi:white-balance-sunny', 'UV-Index', (v) => P_fmt(v, 0)],
      [W.rain_day, 'mdi:weather-rainy', 'Regen', (v) => `${P_fmt(v, 1)}<small>mm</small>`],
    ].filter(([e]) => e && this.n(e) != null).slice(0, 4);
    const meas = ms.length ? `<div class="ms" style="grid-template-columns:repeat(${ms.length},minmax(0,1fr))">${ms.map(([e, ic, l, f]) => `<div class="m" data-act="more" data-e="${e}"><div class="mi">${P_icon(ic, 13)}${l}</div><b>${f(this.n(e))}</b></div>`).join('')}</div>` : '';
    const rain = !fc.length ? '' : dry ? `<div class="rain dry"><div class="rt2">${P_icon(ric, 15)}${warn && W.merge_rows ? `${fc.length} h kein Regen` : rtxt}</div></div>` : `<div class="rain"><div class="rt2">${P_icon(ric, 15)}${rtxt}</div>
      <div class="bars">${fc.map(f => { const v = Math.max((f.precipitation_probability || 0) / 100, Math.min(1, (f.precipitation || 0) / 2)); return `<i class="${v < .05 ? 'z' : ''}" style="height:${Math.max(8, v * 100)}%;${snowy(f) && v >= .05 ? 'background:#e8f1ff' : ''}"></i>`; }).join('')}</div>
      <div class="tk">${fc.map((f, i) => `<span>${i % 3 === 0 ? new Date(f.datetime).getHours() : ''}</span>`).join('')}</div></div>`;
    return `<div class="t full wx ${W.compact ? 'cp' : ''}" style="background:linear-gradient(160deg,${bg[0]},${bg[1]})">
      <div class="row1"><div class="wic ${W.path ? 'lnk' : ''}" ${W.path ? `data-act="nav" data-f="1" data-p="${P_esc(W.path)}"` : ''}>${this.wicon(key, day)}</div>
        <div class="${W.path ? 'lnk' : ''}" ${W.path ? `data-act="nav" data-f="1" data-p="${P_esc(W.path)}"` : ''}><div class="tp2">${P_fmt(t)}<small>°C</small></div><div class="cd2">${P_esc(txt)}</div><div class="mm2">${P_icon('mdi:arrow-up', 13)}${P_fmt(mx)}° ${P_icon('mdi:arrow-down', 13)}${P_fmt(mn)}°</div><div class="wl">${this.windText(ws, gust, deg)}</div></div>
        <div class="cmp" data-act="more" data-e="${W.wind || W.entity}">${this.compass(ws, gust, deg)}</div></div>
      ${meas}${dry && warn && W.merge_rows ? `<div class="r2">${rain}${warn}</div>` : rain + warn}${this.wxMore ? this.wxMore(fc) : ''}</div>`;
  }
  door(inner) {
    const D = this.c.door, l = this.s(D.lock), st = l ? l.state : 'unavailable', b = this.n(D.battery), ct = this.s(D.contact), open = ct && ct.state === 'on';
    const M = { locked: ['verriegelt', 'mdi:lock', '#1baf7a'], unlocked: ['entriegelt', 'mdi:lock-open-variant', '#ef8a3c'], open: ['offen', 'mdi:door-open', '#ef8a3c'], jammed: ['klemmt!', 'mdi:lock-alert', '#e34948'], locking: ['verriegelt …', 'mdi:lock-clock', '#3987e5'], unlocking: ['entriegelt …', 'mdi:lock-clock', '#3987e5'], opening: ['öffnet …', 'mdi:door-open', '#ef8a3c'] };
    let [txt, ic, col] = M[st] || ['nicht erreichbar', 'mdi:lock-off-outline', '#8a94a3']; const canOpen = l && (l.attributes.supported_features || 0) & 1;
    if (st === 'unlocked' && this.c.security && !this.nobody() && !this.night()) col = '#9aa3b2';
    const sub = [ct ? (open ? 'Tür offen' : 'Tür zu') : '', b != null ? `${P_fmt(b, 0)} % Akku` : ''].filter(Boolean).join(' · ');
    if (inner === 'panel') return `<div class="lkp" style="--lc:${col}"><div class="lkh" data-act="more" data-e="${D.lock}"><div class="lk" style="background:${col}26;color:${col}">${P_icon(ic, 22)}</div><div style="min-width:0"><div class="sub">${P_esc(D.name || 'Haustür')}</div><div class="st" style="color:${col}">${txt}</div></div></div><div class="sub">${P_esc(sub)}</div>
      <div class="lkb">${st === 'locked' ? `<button class="btn" data-act="lock" data-sv="unlock" data-e="${D.lock}">${P_icon('mdi:lock-open-variant', 15)}Aufschließen</button>` : `<button class="btn pri" data-act="lock" data-sv="lock" data-e="${D.lock}">${P_icon('mdi:lock', 15)}Abschließen</button>`}${canOpen ? `<button class="btn sm" data-act="lock" data-sv="open" data-e="${D.lock}" aria-label="Öffnen">${P_icon('mdi:door-open', 16)}</button>` : ''}</div></div>`;
    return `<div class="${inner ? '' : 't full '}dr">
      <div class="row" data-act="more" data-e="${D.lock}"><div class="lk" style="background:${col}26;color:${col}">${P_icon(ic, 24)}</div><div style="min-width:0"><div class="sub" style="margin:0 0 1px">${P_esc(D.name || 'Haustür')}</div><div class="st" style="color:${col}">${txt}</div><div class="sub">${P_esc(sub)}</div></div></div>
      <div class="bt">${st === 'locked' ? `<button class="btn" data-act="lock" data-sv="unlock" data-e="${D.lock}">${P_icon('mdi:lock-open-variant', 15)}Aufschließen</button>` : `<button class="btn pri" data-act="lock" data-sv="lock" data-e="${D.lock}">${P_icon('mdi:lock', 15)}Abschließen</button>`}${canOpen ? `<button class="btn sm" data-act="lock" data-sv="open" data-e="${D.lock}" aria-label="Öffnen">${P_icon('mdi:door-open', 16)}</button>` : ''}</div></div>`;
  }
  nobody() { const ps = this.c.persons.map(p => this.s(p.entity)).filter(Boolean); return ps.length > 0 && ps.every(s => s.state !== 'home'); }
  night() { const sun = this.s('sun.sun'); return sun ? sun.state === 'below_horizon' && (new Date().getHours() >= 22 || new Date().getHours() < 6) : false; }
  hintList() {
    const H = this.c.hints || {}, out = [], on = (e) => (this.s(e) || {}).state === 'on', nm = (e) => { const s = this.s(e); return s ? s.attributes.friendly_name || e : e; };
    const nobody = this.nobody(), D = this.c.door || {}, lk = this.s(D.lock), al = this.s((this.c.alarm || {}).entity);
    const ent = (x) => typeof x === 'string' ? { entity: x } : x;
    (H.smoke || []).map(ent).filter(x => on(x.entity)).forEach(x => out.push(['mdi:fire', `Rauch – ${x.name || nm(x.entity)}!`, 'alarm', x.entity]));
    (H.water || []).map(ent).filter(x => on(x.entity)).forEach(x => out.push(['mdi:water-alert', `Wasser – ${x.name || nm(x.entity)}!`, 'alarm', x.entity]));
    (H.smoke_faults || []).map(ent).filter(x => on(x.entity)).forEach(x => out.push(['mdi:smoke-detector-alert', `${x.name || nm(x.entity)} – bitte prüfen`, 'warn', x.entity]));
    if (nobody && on(D.contact)) out.push(['mdi:door-open', 'Niemand zu Hause – Haustür offen', 'bad', D.contact]);
    else if (nobody && lk && lk.state !== 'locked') out.push(['mdi:lock-open-variant', 'Niemand zu Hause – Haustür nicht abgeschlossen', 'warn', D.lock]);
    if (nobody && al && al.state === 'disarmed') out.push(['mdi:shield-off-outline', 'Niemand zu Hause – Alarmanlage ist aus', 'warn', this.c.alarm.entity]);
    const wins = (H.windows || []).map(w => typeof w === 'string' ? { entity: w } : w).filter(w => on(w.entity));
    const wet = (f) => (f.precipitation || 0) >= .1 || (f.precipitation_probability || 0) >= 50;
    const rain = (this._fc || []).filter(f => new Date(f.datetime) > Date.now() - 36e5 && new Date(f.datetime) < Date.now() + 3 * 36e5).find(wet);
    if (wins.length) { const what = wins.length === 1 ? `${wins[0].name || nm(wins[0].entity)} offen` : `${wins.length} Fenster/Türen offen`;
      out.push([rain ? 'mdi:weather-pouring' : 'mdi:window-open-variant', rain ? `Regen ab ${new Date(rain.datetime).getHours()} Uhr – ${what}` : what, rain || nobody ? 'warn' : 'info', wins[0].entity]); }
    const lights = (this.c.lights || []).filter(e => on(e) && !P_PROTECT.includes(e));
    if (lights.length && (nobody || this.night())) out.push(['mdi:lightbulb-on-outline', `${lights.length} ${lights.length === 1 ? 'Licht' : 'Lichter'} an${nobody ? ' – niemand zu Hause' : ''}`, 'warn', lights[0]]);
    const lim = H.battery_limit || 15, ex = (H.battery_exclude || []).map(x => x.toLowerCase());
    const low = Object.entries(this._hass.states).filter(([id, s]) => id.startsWith('sensor.') && s.attributes.device_class === 'battery' && !isNaN(parseFloat(s.state)) && parseFloat(s.state) < lim && !ex.some(x => id.includes(x) || String(s.attributes.friendly_name || '').toLowerCase().includes(x)));
    const bn = (id) => (H.battery_names || {})[id] || String(nm(id)).replace(/\s*(Batterie|Battery|Akku)\s*$/i, '');
    low.sort((a, b) => parseFloat(a[1].state) - parseFloat(b[1].state)).slice(0, 8).forEach(([id, st]) => out.push([parseFloat(st.state) < 10 ? 'mdi:battery-alert-variant-outline' : 'mdi:battery-10', `Batterie ${P_fmt(parseFloat(st.state), 0)} % – ${bn(id)}`, 'info', id]));
    return out;
  }
  hints() { const l = this.hintList(); return l.length ? `<div class="full hn">${l.map(([ic, t, lv, e]) => `<div class="hi ${lv}" data-act="more" data-e="${e}">${P_icon(ic, 17)}<span>${P_esc(t)}</span></div>`).join('')}</div>` : ''; }
  quick() { return `<div class="full qk">${this.c.quick.map((q, i) => `<button data-act="quick" data-i="${i}" style="--qc:${q.color || '#5aa9ff'}"><i>${P_icon(q.icon || 'mdi:gesture-tap', 21)}</i>${P_esc(q.name)}${q.report && this.c.report && this.n(this.c.report.cost_today) != null ? `<small style="opacity:.7;font-weight:500">· ${P_fmt(this.n(this.c.report.cost_today), 0)} €</small>` : ''}</button>`).join('')}</div>`; }
  runQuick(i) {
    const q = this.c.quick[i]; if (!q) return; if (q.report) return this.report();
    const lights = (q.lights === 'all' ? this.c.lights || [] : q.lights || []).filter(e => !P_PROTECT.includes(e) && (this.s(e) || {}).state === 'on');
    const cvA = this.covAll(), cvs = q.covers === 'close' ? cvA.filter(e => { const s = this.s(e); return s && s.state !== 'closed' && s.state !== 'unavailable'; }) : [];
    const steps = [cvs.length ? `${cvs.length} Rollläden schließen` : '', lights.length ? `${lights.length} ${lights.length === 1 ? 'Licht' : 'Lichter'} ausschalten` : '', q.lock && this.c.door ? 'Haustür abschließen' : '', q.alarm && this.c.alarm ? `Alarmanlage: ${{ home: 'Zuhause', away: 'Abwesend', night: 'Nacht' }[q.alarm] || q.alarm}` : ''].filter(Boolean);
    if (!steps.length) { window.alert(`${q.name}: nichts zu tun – alles schon erledigt.`); return; }
    if (!window.confirm(`${q.name}?\n\n• ${steps.join('\n• ')}`)) return;
    const byDom = {}; lights.forEach(e => (byDom[e.split('.')[0]] = byDom[e.split('.')[0]] || []).push(e));
    Object.entries(byDom).forEach(([d, ids]) => this.call(d === 'switch' ? 'switch' : 'light', 'turn_off', { entity_id: ids }));
    if (cvs.length) this.call('cover', 'close_cover', { entity_id: cvs });
    if (q.lock && this.c.door) this.call('lock', 'lock', { entity_id: this.c.door.lock });
    if (q.alarm && this.c.alarm) this.call('alarm_control_panel', `alarm_arm_${q.alarm}`, { entity_id: this.c.alarm.entity });
  }
  security() {
    const a = this.alarm(), trig = /class="t full al [^"]*trig/.test(a);
    const al = a.replace(/^<div class="t full al ([^"]*)" style="([^"]*)">/, '<div class="al al2b $1" style="$2">');
    const D = this.c.door, bell = this.s(D.bell), ring = bell && bell.state === 'on';
    let bl = '';
    if (bell) { const t = new Date(bell.last_changed), today = t.toDateString() === new Date().toDateString(), y = new Date(Date.now() - 864e5).toDateString() === t.toDateString();
      bl = ring ? `<div class="ring2">${P_icon('mdi:bell-ring', 16)}Es klingelt!</div>` : `<div class="lb2">${P_icon('mdi:bell-outline', 14)}Zuletzt geklingelt: ${today ? 'heute' : y ? 'gestern' : t.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })} ${t.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</div>`; }
    const cams = (this.c.security_cams || []).map((c, i) => { const st = this.s(c.entity), u = c.snapshot !== false && st && st.attributes.entity_picture, src = u ? (this._hass.hassUrl ? this._hass.hassUrl(u) : u) : '', bat = this.n(c.battery);
      const ph = `<div class="na">${P_icon('mdi:cctv', 30)}<b>Live ansehen</b>${bat != null ? `<em style="color:${bat < 20 ? '#e34948' : bat < 40 ? '#e2b400' : '#3ddc97'}">${P_icon(bat < 20 ? 'mdi:battery-alert-variant-outline' : 'mdi:battery-50', 13)}${P_fmt(bat, 0)} %</em>` : ''}</div>`;
      return `<div class="sc2 ${i === 0 && ring ? 'rg' : ''}" ${c.live === 'webrtc' ? `data-act="live" data-i="${i}"` : `data-act="more" data-e="${c.entity}"`}>${c.live === 'webrtc' ? `<i class="lvb2">${P_icon('mdi:play', 13)}Live</i>` : ''}${src ? `<img data-cam="${P_esc(src)}" src="${P_esc(src)}" alt="">` : c.snapshot === false ? ph : '<div class="na">nicht erreichbar</div>'}<span>${P_esc(c.name || '')}</span></div>`; }).join('');
    if (/data-cam=/.test(cams)) this.camTimer();
    const qk = this.c.quick && this.c.quick_in_security ? `<div class="sep"></div>${this.quick().replace('class="full qk"', 'class="qk qks"')}` : '';
    if (this.c.live_cam) return `<div class="t full sec ${trig ? 'al trig' : ''}"><div class="cms"><div class="sc2 lvbox ${ring ? 'rg' : ''}"><div class="lvw" data-wr="1"></div></div>${this.door('panel')}</div>${bl}<div class="sep"></div>${al}${qk}</div>`;
    return `<div class="t full sec ${trig ? 'al trig' : ''}">${cams ? `<div class="cms">${cams}</div>` : ''}${this.door(true)}${bl}<div class="sep"></div>${al}${qk}</div>`;
  }
  openLive(c) {
    if (!c) return;
    if (!customElements.get('webrtc-camera')) { this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: c.entity } })); return; }
    this.closeLive();
    const ov = document.createElement('div'); ov.className = 'lv';
    ov.innerHTML = `<div class="lvh"><b>${P_esc(c.name || 'Kamera')}</b><button data-act="lvx" aria-label="Schließen">${P_icon('mdi:close', 22)}</button></div><div class="lvc"></div>`;
    const el = document.createElement('webrtc-camera');
    el.setConfig({ type: 'custom:webrtc-camera', entity: c.entity, mode: c.mode || 'webrtc', muted: c.muted !== false, ui: true });
    el.hass = this._hass; ov.querySelector('.lvc').appendChild(el);
    ov.addEventListener('click', (ev) => { if (ev.target === ov) this.closeLive(); });
    this.root.appendChild(ov); this._live = el; this._lvo = ov;
  }
  closeLive() { if (this._lvo) { this._lvo.remove(); this._lvo = null; this._live = null; } }
  camTimer() { if (!this._camT) this._camT = setInterval(() => { if (!this.root || document.visibilityState !== 'visible') return; this.root.querySelectorAll('img[data-cam]').forEach(i => { const b = i.dataset.cam; i.src = b + (b.includes('?') ? '&' : '?') + '_=' + Date.now(); }); }, 10000); }
  camera() {
    const C = this.c.camera, s = this.s(C.entity), u = s && s.attributes.entity_picture;
    this.camTimer();
    const src = u ? (this._hass.hassUrl ? this._hass.hassUrl(u) : u) : '';
    return `<div class="t full cam" data-act="more" data-e="${C.entity}">${src ? `<img data-cam="${P_esc(src)}" src="${P_esc(src)}" alt="">` : '<div style="aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;color:var(--p-fg2)">Kamera nicht erreichbar</div>'}<div class="cl"><i></i>${P_esc(C.name || 'Kamera')}</div></div>`;
  }
  priceChart() {
    const P = this.c.price_chart, st = this.s(P.entity), A = st ? st.attributes : {}, hrs = A.outlook_hours || [];
    const day = (o) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + o); return d.toDateString(); };
    const list = (o) => hrs.filter(h => new Date(h.start).toDateString() === day(o)).map(h => ({ t: new Date(h.start), v: h.price_mean ?? h.price_median, lv: h.level }));
    const today = list(0), tom = list(1), hasTom = tom.length >= 20, sel = this._pd === 1 && hasTom ? 1 : 0, L = sel ? tom : today;
    if (!L.length) return '';
    const now = new Date(), cur = this.n(P.entity), blk = P.block || 3, fmt = (d) => String(d.getHours()).padStart(2, '0');
    const fut = sel ? L : L.filter(h => h.t.getHours() >= now.getHours()), vals = L.map(h => h.v), mn = Math.min(...vals), mx = Math.max(...vals);
    const cheap = fut.reduce((a, h) => !a || h.v < a.v ? h : a, null), peak = fut.reduce((a, h) => !a || h.v > a.v ? h : a, null);
    let best = null; for (let i = 0; i + blk <= fut.length; i++) { const w = fut.slice(i, i + blk); if (w.every((h, k) => !k || h.t - w[k - 1].t === 36e5)) { const m = w.reduce((s2, h) => s2 + h.v, 0) / blk; if (!best || m < best.m) best = { i, m, a: w[0].t, b: new Date(+w[blk - 1].t + 36e5) }; } }
    const col = (v) => { const r = (v - mn) / Math.max(.01, mx - mn); return r <= .25 ? '#3ddc97' : r <= .55 ? '#9ad65b' : r <= .8 ? '#e2b400' : '#ef8a3c'; };
    const W = 360, H = 92, bw = W / 24, base = Math.max(0, mn - (mx - mn) * .35), y = (v) => H - 14 - (v - base) / Math.max(.01, mx - base) * (H - 22);
    const bi = best ? L.indexOf(fut[best.i]) : -1;
    const bars = L.map((h, i) => { const hr = h.t.getHours(), past = !sel && hr < now.getHours(), isNow = !sel && hr === now.getHours(), yy = y(h.v);
      return `<rect x="${(hr * bw + 1).toFixed(1)}" y="${yy.toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${(H - 14 - yy).toFixed(1)}" rx="2" fill="${col(h.v)}" opacity="${past ? .28 : 1}" ${isNow ? 'stroke="#fff" stroke-width="1.6"' : ''}/>`; }).join('');
    const band = best ? `<rect x="${(best.a.getHours() * bw).toFixed(1)}" y="0" width="${(blk * bw).toFixed(1)}" height="${H - 12}" rx="5" fill="#3ddc97" opacity=".13"/>` : '';
    const star = cheap ? `<i class="pcs" style="left:${((cheap.t.getHours() + .5) / 24 * 100).toFixed(1)}%;top:${(y(cheap.v) / (H - 12) * 100).toFixed(1)}%">★</i>` : '';
    const ticks = `<div class="pcx">${[0, 6, 12, 18].map(h => `<span>${h} Uhr</span>`).join('')}</div>`;
    const fc = (v) => P_fmt(v, 1) + ' ct';
    return `<div class="t full pc"><div class="ph"><div class="k">${P_icon('mdi:chart-bar', 14)}Strompreis</div>${hasTom ? `<div class="pt"><button class="${sel ? '' : 'on'}" data-act="pday" data-d="0">Heute</button><button class="${sel ? 'on' : ''}" data-act="pday" data-d="1">Morgen</button></div>` : ''}</div>
      ${!sel && cur != null ? `<div class="pn" data-act="more" data-e="${P.entity}"><b style="color:${col(cur)}">${fc(cur)}</b><span>jetzt</span></div>` : ''}
      <div class="pcg"><svg viewBox="0 0 ${W} ${H - 12}" preserveAspectRatio="none">${band}${bars}</svg>${star}</div>${ticks}
      <div class="pl2">${cheap ? `<div>${P_icon('mdi:star', 13)}<span>Günstigste Stunde${sel ? '' : ' (ab jetzt)'}</span><b>${fmt(cheap.t)}–${fmt(new Date(+cheap.t + 36e5))} Uhr · ${fc(cheap.v)}</b></div>` : ''}
        ${best ? `<div>${P_icon('mdi:washing-machine', 13)}<span>Beste ${blk} Std. am Stück</span><b>${fmt(best.a)}–${fmt(best.b)} Uhr · Ø ${fc(best.m)}</b></div>` : ''}
        ${peak ? `<div class="pk">${P_icon('mdi:arrow-up-bold', 13)}<span>Am teuersten</span><b>${fmt(peak.t)}–${fmt(new Date(+peak.t + 36e5))} Uhr · ${fc(peak.v)}</b></div>` : ''}</div></div>`;
  }
  carGarden() {
    if (this.c.car_style === 'card' && this.c.car) return this.carCard();
    const out = [], C = this.c.car;
    if (C) { const soc = this.n(C.soc), re = this.n(C.range_electric), rt = this.n(C.range), chg = [].concat(C.charging || []).some(e => (this.s(e) || {}).state === 'on'), col = soc == null ? '#8a94a3' : soc < 20 ? '#e34948' : soc < 50 ? '#e2b400' : '#3ddc97';
      out.push(`<div class="t" data-act="more" data-e="${C.soc}"><div class="k">${P_icon('mdi:car-electric-outline', 15)}${P_esc(C.name || 'Auto')}${chg ? `<span class="bdg">${P_icon('mdi:lightning-bolt', 12)}lädt</span>` : ''}</div><div class="v">${soc != null ? P_fmt(soc, 0) + ' %' : '–'}${re != null ? ` <small>${P_fmt(re, 0)} km elektr.</small>` : ''}</div>${rt != null ? `<div class="s">Reichweite ${P_fmt(rt, 0)} km</div>` : ''}${(() => { const st = this.s(C.soc), d = st && new Date(st.last_changed); if (!d || isNaN(d)) return ''; const today = d.toDateString() === new Date().toDateString(); return `<div class="s" style="font-size:10.5px;opacity:.75">Stand ${today ? '' : d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }) + ' '}${d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</div>`; })()}<div class="ring"><i style="width:${soc || 0}%;background:${col}"></i></div></div>`); }
    const WB = this.c.wallbox;
    if (WB) {
      const on = (e) => (this.s(e) || {}).state === 'on', chg = on(WB.charging), con = on(WB.connected), pw = this.n(WB.power), mode = (this.s(WB.mode) || {}).state;
      const t = (e) => { const st = this.s(e), d = st && new Date(st.state); if (!d || isNaN(d)) return null; const td = d.toDateString() === new Date().toDateString(); return (td ? '' : d.toLocaleDateString('de-DE', { weekday: 'short' }) + ' ') + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); };
      const ps = t(WB.plan_start), pe = t(WB.plan_end), soc = this.n(WB.plan_soc), en = this.n(WB.session_energy), pr = this.n(WB.session_price), sol = this.n(WB.solar_pct);
      const col = chg ? '#3ddc97' : con ? '#5aa9ff' : '#8a94a3';
      const st = chg ? `lädt ${pw != null ? P_fmt(pw, 1) + ' kW' : ''}` : con ? (ps ? 'wartet auf Plan' : 'verbunden') : 'kein Auto';
      const plan = ps && pe && con && !chg ? `<div class="s">${P_icon('mdi:calendar-clock', 12)} ${ps}–${pe}${soc != null ? ` → ${P_fmt(soc, 0)} %` : ''}</div>` : chg && pe ? `<div class="s">fertig ca. ${pe}${soc != null ? ` · ${P_fmt(soc, 0)} %` : ''}</div>` : '';
      const ses = en != null && en > 0 ? `<div class="s">${P_fmt(en, 1)} kWh${pr != null ? ` · ${P_fmt(pr, 2)} €` : ''}${sol ? ` · ${P_fmt(sol, 0)} % ☀` : ''}</div>` : '';
      const M = [['off', 'Aus'], ['smart', 'Smart'], ['now', 'Sofort']];
      out.push(`<div class="t wb" style="--wc:${col}"><div class="k" data-act="more" data-e="${WB.power || WB.charging}">${P_icon('mdi:ev-station', 15)}${P_esc(WB.name || 'Wallbox')}</div><div class="v" style="color:var(--wc);font-size:16px">${chg ? `<span class="pls"></span>` : ''}${st}</div>${plan}${ses}
        ${WB.mode ? `<div class="wbm">${M.map(([v, l]) => `<button class="${mode === v ? 'on' : ''}" data-act="sel" data-e="${WB.mode}" data-v="${v}">${l}</button>`).join('')}</div>` : ''}</div>`);
    }
    const G = (this.c.garden_status || []).map(g => ({ ...g, st: this.s(g.entity) })).filter(g => g.st && !['unavailable', 'unknown'].includes(g.st.state));
    if (G.length) out.push(`<div class="t" data-act="${this.c.garden_path ? 'nav' : 'more'}" ${this.c.garden_path ? `data-p="${P_esc(this.c.garden_path)}"` : `data-e="${G[0].entity}"`}><div class="k">${P_icon('mdi:flower', 15)}Garten</div>${G.map(g => `<div class="s" style="display:flex;align-items:center;gap:5px;color:var(--p-fg);font-size:13px;margin-top:3px">${P_icon(g.icon || 'mdi:circle-small', 15)}${P_esc(g.name)} <b style="margin-left:auto">${isNaN(parseFloat(g.st.state)) ? P_esc(g.st.state) : P_fmt(parseFloat(g.st.state), g.digits ?? 0)}${g.unit || g.st.attributes.unit_of_measurement ? ' ' + P_esc(g.unit || g.st.attributes.unit_of_measurement) : ''}</b></div>`).join('')}</div>`);
    return out.length ? `<div class="full cg" ${out.length === 1 ? 'style="grid-template-columns:1fr"' : ''}>${out.join('')}</div>` : '';
  }
  // Bildschirmschoner (screensaver: {timeout: Sek.}): Uhr, Wetter, Wichtiges; Tippen/Klingel/Alarme wecken
  ssInit() {
    const o = document.createElement('div'); o.className = 'ss'; if ((this.c.screensaver || {}).night != null) o.style.setProperty('--ssd', this.c.screensaver.night); o.innerHTML = '<div class="sb"></div>'; this.root.appendChild(o); this._ss = o;
    o.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.ssHide(); });
    const reset = () => { if (!this._ssOn) this.ssArm(); };['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(ev => window.addEventListener(ev, reset, { passive: true, capture: true }));
    this.ssArm();
  }
  ssArm() { clearTimeout(this._ssT); this._ssT = setTimeout(() => this.ssShow(), ((this.c.screensaver || {}).timeout || 120) * 1000); }
  ssShow() { if (!this.isConnected || !this._hass || this.ssWake()) return this.ssArm(); if (this.root.querySelector('.cfm, .mo, .ht')) return this.ssArm(); this._ssOn = true; this._ss.classList.add('on'); this.ssDraw(); clearInterval(this._ssI); this._ssI = setInterval(() => this.ssDraw(), 20000); }
  ssHide() { this._ssOn = false; clearInterval(this._ssI); if (this._ss) this._ss.classList.remove('on'); this.ssArm(); }
  ssWake() { const H = this.c.hints || {}, on = (e) => (this.s(typeof e === 'string' ? e : e.entity) || {}).state === 'on', al = this.s((this.c.alarm || {}).entity);
    return on((this.c.door || {}).bell || '') || [...(H.smoke || []), ...(H.water || [])].some(on) || (al && ['triggered', 'pending'].includes(al.state)); }
  ssDraw() {
    if (!this._ss) return; const n = new Date(), W = this.c.weather || {}, ws = this.s(W.entity), cond = ws && P_WX[ws.state], t = this.n(W.temperature) ?? (ws && ws.attributes.temperature);
    const sun = this.s('sun.sun'), dark = sun ? sun.state === 'below_horizon' : n.getHours() >= 20 || n.getHours() < 7; this._ss.classList.toggle('nt', dark);
    const L = [], WS = [];
    if (this.c.waste_style) { const today = new Date(); today.setHours(0, 0, 0, 0); this.c.waste.forEach(w => { const st = this.s(w.entity), m = st && String(st.state).match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/), d = m ? new Date(+m[3], +m[2] - 1, +m[1]) : st && new Date(st.state); const dd = d && !isNaN(d) ? Math.round((d - today) / 864e5) : null; if (dd === 0 || dd === 1) WS.push([w, dd]); }); }
    const al = this.s((this.c.alarm || {}).entity), AM = { armed_home: 'Zuhause', armed_away: 'Abwesend', armed_night: 'Nacht', armed_vacation: 'Urlaub', armed_custom_bypass: 'scharf' };
    if (al && AM[al.state]) L.push(['mdi:shield-check', `Alarmanlage scharf · ${AM[al.state]}`, 'ok']);
    if (this.c.hints) this.hintList().filter(([ic, , lv]) => lv === 'alarm' || lv === 'bad' || /window|door|lock/.test(ic)).slice(0, 3).forEach(([ic, tx, lv]) => L.push([ic, tx, lv === 'info' ? '' : lv === 'alarm' ? 'bad' : lv]));
    const b = this._ss.firstChild;
    b.innerHTML = `<div class="tm">${n.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</div><div class="dt">${n.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
      ${t != null ? `<div class="wx2">${P_icon(cond ? cond[1] : 'mdi:thermometer', 56)}${P_fmt(t, 1)} °C<span>${cond ? cond[0] : ''}</span></div>` : ''}
      ${window.HandySchonerExtras ? window.HandySchonerExtras(this, P_fmt, P_icon, P_WX) : ''}
      ${this.reportMini ? this.reportMini() : ''}
      ${WS.length ? `<div class="sbns">${WS.map(([w, dd]) => `<div class="sbn">${w.image ? `<img src="${P_esc(this._hass.hassUrl ? this._hass.hassUrl(w.image) : w.image)}" alt="">` : P_icon(w.icon || 'mdi:delete', 64)}<div><b>${dd ? 'Morgen' : 'Heute'}: ${P_esc(w.name)}</b><span>${dd ? 'heute Abend rausstellen' : 'wird heute abgeholt'}</span></div></div>`).join('')}</div>` : ''}
      ${L.length ? `<div class="ln">${L.map(([ic, tx, c]) => `<div class="${c}">${P_icon(ic, 20)}${P_esc(tx)}</div>`).join('')}</div>` : ''}`;
    // Querformat (iPad): Sperrbildschirm – Uhr, Wetter, Status-Ringe, Kosten, Jetzt-Werte
    const wide = window.innerWidth >= 900 && window.innerWidth > window.innerHeight; b.classList.toggle('wide', wide); if (wide) { b.innerHTML = this.ssWide(n, ws, cond, t, WS, L);
      const fit = () => { b.style.setProperty('zoom', '1', 'important'); for (let z = 1.8; z > .44; z -= .02) { const H = innerHeight * .95 / z; b.style.width = Math.round(innerWidth * .96 / z) + 'px'; b.style.minHeight = Math.round(H) + 'px'; const k = [...b.children].filter(e => e.offsetHeight); if (k.reduce((s, e) => s + e.offsetHeight + 22, -22) <= H || z < .46) { b.style.setProperty('zoom', z.toFixed(3), 'important'); break; } } };
      fit(); setTimeout(fit, 700); setTimeout(fit, 2500); } else b.style.removeProperty('zoom');
  }
  ssWide(n, ws, cond, t, WS, L) {
    const W = this.c.weather || {}, E = this.c.energy || {}, v = (e) => e ? this.n(e) : null, F = (x, d) => P_fmt(x, d), eur = (x) => x == null ? '–' : P_fmt(x, 2) + ' €';
    if (window.HandySchonerExtras) window.HandySchonerExtras(this, P_fmt, P_icon, P_WX); // lädt nebenbei die 3-Tage-Vorschau
    const V = this.repCalc ? this.repCalc() : null, hi = v(W.max), lo = v(W.min), end = new Date(); end.setHours(23, 59, 59, 999);
    const fc = (this._ssFc || []).filter(f => new Date(f.datetime) > end).slice(0, 3);
    const wa = (this.s(W.warning) || {}).attributes || {}, pa = (this.s(W.prewarning) || {}).attributes || {}, act = +wa.warning_count > 0, src = act ? wa : pa;
    const warn = +src.warning_count > 0 ? `<div class="wn" style="background:${P_esc(src.warning_1_color || '#ffeb3b')}">${P_icon('mdi:alert', 16)}${act ? '' : 'Vorwarnung: '}${P_esc(src.warning_1_headline || src.warning_1_name || 'Wetterwarnung')}</div>` : '';
    const kw = (w) => w == null ? '–' : w >= 1000 ? F(w / 1000, 1) + ' kW' : F(w, 0) + ' W';
    // Runde Anzeigen im Stil der Sperrbildschirm-Widgets
    const ring = (p, col, inner, name, sub) => { const R = 38, U = 2 * Math.PI * R, q = Math.max(0, Math.min(100, p));
      return `<div class="rg"><div class="rc"><svg class="rs" viewBox="0 0 88 88"><circle cx="44" cy="44" r="${R}" class="rb"/>${q > 0 ? `<circle cx="44" cy="44" r="${R}" stroke="${col}" stroke-dasharray="${(q / 100 * U).toFixed(1)} ${U.toFixed(1)}" transform="rotate(-90 44 44)"/>` : ''}</svg><div class="ri" style="--c:${col}">${inner}</div></div><b>${name}</b><span>${sub}</span></div>`; };
    const G = '#7fe3b4', Y = '#ffc56b', Rd = '#ff8f8e', N = 'rgba(255,255,255,.35)', RW = [];
    const D = this.c.door || {}, lk = this.s(D.lock), ct = this.s(D.contact), op = ct && ct.state === 'on', ls = lk && lk.state;
    if (D.lock) RW.push(op ? ring(100, '#c62828', P_icon('mdi:door-open', 30), 'Haustür', 'offen') : ls === 'locked' ? ring(100, G, P_icon('mdi:lock', 30), 'Haustür', 'abgeschlossen') : ls === 'unlocked' || ls === 'open' ? ring(100, '#ff5c5c', P_icon('mdi:lock-open-variant', 30), 'Haustür', 'aufgeschlossen') : ring(100, Rd, P_icon('mdi:lock-alert', 30), 'Haustür', ls === 'jammed' ? 'blockiert' : 'nicht erreichbar'));
    const al = this.s((this.c.alarm || {}).entity), AM = { armed_home: 'Zuhause', armed_away: 'Abwesend', armed_night: 'Nacht', armed_vacation: 'Urlaub', armed_custom_bypass: 'scharf' };
    if (al) RW.push(AM[al.state] ? ring(100, G, P_icon('mdi:shield-check', 30), 'Alarm', AM[al.state]) : al.state === 'triggered' ? ring(100, Rd, P_icon('mdi:shield-alert', 30), 'Alarm', 'ausgelöst') : ring(100, N, P_icon('mdi:shield-off-outline', 30), 'Alarm', 'aus'));
    const img = (w) => w.image ? `<img src="${P_esc(this._hass.hassUrl ? this._hass.hassUrl(w.image) : w.image)}" alt="">` : P_icon(w.icon || 'mdi:delete', 30);
    if (WS.length) WS.slice(0, 2).forEach(([w, dd]) => RW.push(ring(100, '#ffb27a', img(w), P_esc(w.name), dd ? 'morgen – rausstellen' : 'heute abgeholt')));
    else { const d0 = new Date(); d0.setHours(0, 0, 0, 0); const nx = (this.c.waste || []).map(w => { const m = String((this.s(w.entity) || {}).state).match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/); return m ? { w, d: new Date(+m[3], +m[2] - 1, +m[1]) } : null; }).filter(x => x && x.d >= d0).sort((x, y) => x.d - y.d)[0];
      if (nx) RW.push(ring(100, N, img(nx.w), P_esc(nx.w.name), nx.d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' }))); }
    const C = this.c.car; if (C) { const alt = (this.s(C.plug) || {}).state === 'on' && v(C.soc_alt) != null, cs = v(alt ? C.soc_alt : C.soc), rg = v(alt && C.range_electric_alt ? C.range_electric_alt : C.range_electric), bad = cs == null || (cs <= 1 && !(rg > 0));
      RW.push(bad ? ring(0, N, P_icon('mdi:car-electric', 30), 'Cupra', 'kein aktueller Wert') : ring(cs, cs < 20 ? Rd : cs < 50 ? Y : G, `<em>${F(cs, 0)}<small>%</small></em>`, 'Cupra', rg != null ? `${F(rg, 0)} km` : 'Akku')); }
    const soc = v(E.battery_soc); if (soc != null && soc >= 3) RW.push(ring(soc, '#5aa9ff', `<em>${F(soc, 0)}<small>%</small></em>`, 'Hausakku', soc < 5 ? 'leer' : 'Ladestand'));
    // Strompreis: Stufe relativ zu heute + Tagesverlauf (ssPrice aus handy-blaetter.js)
    const pr = v(E.price), PP = this.ssPrice ? this.ssPrice(G, Rd) : {}, PL = pr == null ? null : PP.lvl ? PP.lvl(pr) : ['#e9edf3', ''];
    if (pr != null) RW.push(ring(100, PL[0], `<em>${F(pr, 0)}<small>ct</small></em>`, 'Strompreis', PP.lvl ? `${PL[1]} für heute` : PL[1]));
    const PC = PP.html || '';
    const M = V ? [['Strom heute', eur(V.cost), V.dd != null ? `${V.dd > 0 ? '▲' : '▼'} ${eur(Math.abs(V.dd))} ${V.dd > 0 ? 'mehr' : 'weniger'} als gestern${V.ddNow ? ' um diese Zeit' : ''}` : '', V.dd > 0 ? 'up' : 'dn'], [`${V.mon} bisher`, eur(V.cm), V.proj != null ? `Prognose ${F(V.proj, 0)} €` : '', ''], ['Gespart', eur(V.savD), V.savM != null ? `im Monat ${eur(V.savM)}` : '', 'g']] : [];
    // Jetzt-Zeile: Sonne, Haus, Netz
    const pv = v(E.pv), pvd = v(E.pv_today), ex = v(E.grid_export) || 0, im = v(E.grid_import) || 0, J = [];
    if (pv != null) J.push(`${P_icon('mdi:white-balance-sunny', 18)}Sonne <b>${kw(pv)}</b>${pvd != null ? ` · heute ${F(pvd, 1)} kWh` : ''}`);
    if (v(E.home) != null) J.push(`${P_icon('mdi:home-lightning-bolt-outline', 18)}Haus <b>${kw(v(E.home))}</b>`);
    if (E.grid_import || E.grid_export) J.push(ex > im ? `${P_icon('mdi:transmission-tower-export', 18)}Einspeisung <b>${kw(ex)}</b>` : `${P_icon('mdi:transmission-tower-import', 18)}Netz <b>${kw(im)}</b>`);
    const JM = window.HandySchonerMorgen ? window.HandySchonerMorgen(this, P_fmt, P_icon) : [];
    // Hinweise (ohne Alarm/Haustür, die haben eigene Ringe) + Tipp für größere Verbraucher
    const H = L.filter(([ic, tx]) => !/^Alarmanlage/.test(tx) && !(this.c.door && /Haustür/.test(tx))).map(([ic, tx, c]) => `<div class="hp ${c}">${P_icon(ic, 18)}${P_esc(tx)}</div>`);
    if (V) H.unshift(`<div class="hp vp" style="--rc:${V.vc}"><i class="vb">${P_icon('mdi:washing-machine', 18)}</i>Größere Verbraucher: <b>${P_esc(V.vt)}</b>${V.vp ? ` · ${V.vp}` : ''}</div>`);
    return `${window.HandySchonerWx ? window.HandySchonerWx(this, n, P_fmt, P_icon, P_WX, warn) : ''}
      ${RW.length ? `<div class="rr">${RW.join('')}</div>` : ''}
      ${M.length ? `<div class="mm">${M.map(([l, x, sub, c]) => `<div class="${c}"><span>${l}</span><b>${x}</b><em>${sub}</em></div>`).join('')}</div>` : ''}
      ${PC}
      ${J.length ? `<div class="jz">${J.map(x => `<span>${x}</span>`).join('')}</div>` : ''}
      ${JM.length ? `<div class="jz jm">${JM.map(x => `<span>${x}</span>`).join('')}</div>` : ''}
      ${H.length ? `<div class="hh">${H.join('')}</div>` : ''}`;
  }
  // iPad: Spalte zu hoch → ganze Spalte verkleinern (min. 75 %)
  wideFit() { cancelAnimationFrame(this._wf); clearTimeout(this._wt); const fit = () => this.root.querySelectorAll('.wcol').forEach(b => { b.style.zoom = ''; b.style.height = ''; b.style.alignSelf = ''; const H = b.clientHeight; b.style.alignSelf = 'start'; const N = b.offsetHeight; b.style.alignSelf = ''; if (N > H + 2) { const z = Math.max(0.75, H / N); b.style.zoom = z; b.style.height = (H / z) + 'px'; } });
    this._wf = requestAnimationFrame(fit); this._wt = setTimeout(fit, 1200); }
  carCard() {
    const C = this.c.car, WB = this.c.wallbox || {}, on = (e) => (this.s(e) || {}).state === 'on', n = (e) => this.n(e);
    // An der Wallbox zählt evcc (CUPRA meldet selten und verspätet)
    const atWB = on(WB.connected), chg = atWB && WB.charging ? on(WB.charging) : [].concat(C.charging || []).some(on) || on(WB.charging), plug = on(C.plug) || atWB, pw = n(WB.power), mode = (this.s(WB.mode) || {}).state;
    // An der Wallbox: Akku/Reichweite von evcc (CUPRA meldet teils falsch)
    const alt = plug && n(C.soc_alt) != null, socE = alt ? C.soc_alt : C.soc;
    const soc = n(socE), re = alt && C.range_electric_alt ? n(C.range_electric_alt) : n(C.range_electric), fl = n(C.fuel_level), fr = n(C.fuel_range), rt = n(C.range), km = n(C.odometer), sv = n(C.service_days);
    const lk = C.locked && this.s(C.locked), unl = lk && lk.state === 'on', opn = [C.doors_open, C.windows_open].some(on);
    const up = this.s(C.updated || C.soc), ud = up && new Date(C.updated ? up.state : up.last_changed), ago = ud && !isNaN(ud) ? (ud.toDateString() === new Date().toDateString() ? 'Stand ' + ud.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : 'Stand ' + ud.toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' })) : '';
    const ring = (v, col, ic, lbl, sub, ent) => { const R = 30, L = 2 * Math.PI * R, p = Math.max(0, Math.min(100, v || 0));
      return `<div class="cc-g" data-act="more" data-e="${ent}"><svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="${R}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="7"/><circle cx="38" cy="38" r="${R}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(L * p / 100).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 38 38)"/></svg><div class="cc-gi">${P_icon(ic, 16)}<b>${v != null ? P_fmt(v, 0) + '%' : '–'}</b></div><div class="cc-gl"><span>${lbl}</span><em>${sub}</em></div></div>`; };
    const sc = soc == null ? '#8a94a3' : soc < 20 ? '#e34948' : soc < 50 ? '#e2b400' : '#3ddc97', fc = fl == null ? '#8a94a3' : fl < 15 ? '#e34948' : '#ef8a3c';
    const stt = chg ? ['#3ddc97', 'mdi:lightning-bolt', `lädt${pw != null && pw > 0 ? ' · ' + P_fmt(pw, 1) + ' kW' : ''}`] : plug ? ['#5aa9ff', 'mdi:power-plug', 'angesteckt'] : ['#8a94a3', 'mdi:car-brake-parking', 'geparkt'];
    const chip = (ic, t, col, ent) => `<span class="cc-c" ${ent ? `data-act="more" data-e="${ent}"` : ''} style="${col ? `color:${col}` : ''}">${P_icon(ic, 14)}${t}</span>`;
    const chips = [lk ? chip(unl ? 'mdi:lock-open-variant' : 'mdi:lock', unl ? 'offen' : 'verriegelt', unl ? '#ef8a3c' : '', C.locked) : '', opn ? chip('mdi:car-door', 'Tür/Fenster offen', '#ef8a3c', C.doors_open) : '', km != null ? chip('mdi:counter', P_fmt(km, 0) + ' km', '', C.odometer) : '', sv != null ? chip('mdi:wrench-clock', `Service in ${P_fmt(sv, 0)} T.`, sv < 30 ? '#ef8a3c' : '', C.service_days) : ''].join('');
    const t = (e) => { const st = this.s(e), d = st && new Date(st.state); return d && !isNaN(d) ? d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : null; };
    const ps = t(WB.plan_start), pe = t(WB.plan_end), en = n(WB.session_energy), pr = n(WB.session_price), sol = n(WB.solar_pct);
    const wbTxt = chg ? `Lädt${pe ? ` · fertig ca. ${pe}` : ''}` : plug ? (ps && pe ? `Plan ${ps}–${pe}` : 'verbunden, wartet') : 'kein Auto an der Wallbox';
    const MO = ((this.s(WB.mode) || {}).attributes || {}).options, M = [['off', 'Aus'], ['smart', 'Smart'], ['pv', 'Solar'], ['minpv', 'Min+Solar'], ['now', 'Sofort']].filter(([v]) => MO ? MO.includes(v) : ['off', 'smart', 'now'].includes(v));
    return `<div class="t full cc"><div class="cc-h"><div class="k" style="margin:0" data-act="more" data-e="${C.soc}">${P_icon('mdi:car-electric-outline', 16)}${P_esc(C.name || 'Auto')}</div><span class="cc-s" style="--sc:${stt[0]}">${P_icon(stt[1], 13)}${stt[2]}</span><em>${ago}</em></div>
      <div class="cc-m">${ring(soc, sc, 'mdi:battery-charging-medium', 'Akku', re != null ? P_fmt(re, 0) + ' km elektr.' : '', socE)}${C.fuel_level ? ring(fl, fc, 'mdi:gas-station', 'Tank', fr != null ? P_fmt(fr, 0) + ' km' : '', C.fuel_level) : ''}
        <div class="cc-r" data-act="more" data-e="${C.range}"><b>${rt != null ? P_fmt(rt, 0) : '–'}<small> km</small></b><span>Reichweite gesamt</span></div></div>
      ${chips ? `<div class="cc-cs">${chips}</div>` : ''}
      ${this.c.wallbox ? `<div class="cc-w"><div class="cc-wh"><span>${P_icon('mdi:ev-station', 16)}${P_esc(WB.name || 'Wallbox')}</span><em>${wbTxt}</em></div>
        ${en != null && en > 0 ? `<div class="cc-ws">Letzte Ladung: ${P_fmt(en, 1)} kWh${pr != null ? ` · ${P_fmt(pr, 2)} €` : ''}${sol ? ` · ${P_fmt(sol, 0)} % Solar` : ''}</div>` : ''}
        ${WB.mode ? `<div class="wbm">${M.map(([v, l]) => `<button class="${mode === v ? 'on' : ''}" data-act="sel" data-e="${WB.mode}" data-v="${v}">${l}</button>`).join('')}</div>` : ''}</div>` : ''}</div>`;
  }
  alarm() {
    const L = this.c.alarm, al = this.s(L.entity), st = al ? al.state : 'unavailable', A = al ? al.attributes : {}, f = A.supported_features || 0;
    const M = { disarmed: ['Aus', 'mdi:shield-off-outline', '#8a94a3'], armed_home: ['Scharf · zu Hause', 'mdi:shield-home', '#3987e5'], armed_away: ['Scharf · abwesend', 'mdi:shield-lock', '#1baf7a'], armed_night: ['Scharf · Nacht', 'mdi:shield-moon', '#8a7cf0'], armed_vacation: ['Scharf · Urlaub', 'mdi:shield-airplane', '#1baf7a'], armed_custom_bypass: ['Scharf · eigene', 'mdi:shield-star', '#1baf7a'], arming: ['Wird scharf geschaltet …', 'mdi:shield-sync', '#ef8a3c'], pending: ['Eingangsverzögerung!', 'mdi:shield-alert', '#ef8a3c'], disarming: ['Wird ausgeschaltet …', 'mdi:shield-sync', '#8a94a3'], triggered: ['ALARM!', 'mdi:alarm-light', '#ffffff'] };
    const [txt, ic, col] = M[st] || ['nicht erreichbar', 'mdi:shield-off', '#8a94a3'];
    const lc = al && new Date(al.last_changed), tm = lc && !isNaN(lc) ? lc.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : '';
    const nm = (e) => { const s = this.s(e); return s ? P_esc(s.attributes.friendly_name || e) : `Sensor fehlt (${P_esc(e.replace(/^[^.]+\./, ''))})`; };
    const open = A.open_sensors ? Object.keys(A.open_sensors) : [];
    const sub = st === 'triggered' ? (open.length ? `Ausgelöst: ${open.map(nm).join(', ')}` : 'Alarm wurde ausgelöst') : open.length ? `${st.startsWith('armed') || st === 'disarmed' ? 'Nicht umgeschaltet – offen' : 'Offen'}: ${open.map(nm).join(', ')}` : st === 'pending' ? 'Jetzt ausschalten, sonst gibt es Alarm' : tm ? `seit ${tm} Uhr${A.changed_by ? ` · ${P_esc(A.changed_by)}` : ''}` : '';
    let prg = '';
    if ((st === 'arming' || st === 'pending') && A.delay) { const gone = Math.max(0, (Date.now() - new Date(al.last_changed)) / 1000); prg = `<div class="prg"><i style="animation-duration:${A.delay}s;animation-delay:-${Math.min(gone, A.delay).toFixed(1)}s"></i></div>`; }
    const modes = [['alarm_disarm', 'disarmed', 'Aus', 'mdi:shield-off-outline', true], ['alarm_arm_home', 'armed_home', 'Zuhause', 'mdi:shield-home', f & 1], ['alarm_arm_away', 'armed_away', 'Abwesend', 'mdi:shield-lock', f & 2], ['alarm_arm_night', 'armed_night', 'Nacht', 'mdi:shield-moon', f & 4]].filter(m => m[4]);
    const cur = st === 'arming' || st === 'pending' ? A.arm_mode || A.next_state : st;
    const seg = st === 'triggered' || st === 'pending' ? `<button class="btn stop" data-act="alarm" data-sv="alarm_disarm" data-e="${L.entity}">${P_icon('mdi:alarm-light-off', 18)}Alarm aus</button>`
      : `<div class="seg" style="grid-template-columns:repeat(${modes.length},minmax(0,1fr))">${modes.map(([sv, s2, l, i]) => `<button class="btn ${cur === s2 ? 'on' : ''}" data-act="alarm" data-sv="${sv}" data-e="${L.entity}">${P_icon(i, 18)}${l}</button>`).join('')}</div>`;
    return `<div class="t full al ${st.startsWith('armed') ? 'armed' : ''} ${st === 'triggered' ? 'trig' : ''}" style="--ac:${col}">
      <div class="row" data-act="more" data-e="${L.entity}"><div class="sh">${P_icon(ic, 24)}</div><div style="min-width:0"><div class="tl">${P_esc(L.name || 'Alarmanlage')}</div><div class="st">${txt}</div><div class="sub">${sub}</div></div></div>${prg}${seg}</div>`;
  }
  energy() {
    const HE = window.HandyEnergie;
    if (!HE) { if (!this._hew) { this._hew = 1; window.addEventListener('handy-energie', () => { this._k = null; this.render(); }, { once: true }); } return ''; }
    return HE.call(this, P_fmt, P_icon);
  }
  bin(col, lid) {
    const dk = (h, f) => '#' + h.replace('#', '').match(/../g).map(x => Math.round(parseInt(x, 16) * f).toString(16).padStart(2, '0')).join('');
    return `<svg viewBox="0 0 46 58"><path d="M8,14 L38,14 L35,50 L11,50 Z" fill="${col}"/><path d="M8,14 L38,14 L37.6,19 L8.4,19 Z" fill="${dk(col, .8)}"/>
      <path d="M21,20 L21,46 M27,20 L27,46" stroke="${dk(col, .75)}" stroke-width="1.6"/><path d="M5,9 Q23,4 41,9 L41,14 L5,14 Z" fill="${lid}"/><rect x="18" y="6" width="10" height="3" rx="1.5" fill="${dk(lid, .7)}"/>
      <circle cx="14" cy="52" r="4.5" fill="#1b1e25" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="32" cy="52" r="4.5" fill="#1b1e25" stroke="#3a3f4a" stroke-width="1.5"/></svg>`;
  }
  calCfg() { const C = this.c.calendar || {}; return { days: C.days || 14, max: C.max || 8, list: (C.entities || []).map(x => typeof x === 'string' ? { entity: x } : x), def: C.default }; }
  async loadCal() {
    this._calAt = Date.now(); const K = this.calCfg(), st = new Date(); st.setHours(0, 0, 0, 0); const en = new Date(st.getTime() + K.days * 864e5);
    const res = await Promise.all(K.list.map(x => this._hass.callApi('GET', `calendars/${x.entity}?start=${encodeURIComponent(st.toISOString())}&end=${encodeURIComponent(en.toISOString())}`).then(l => l.map(ev => ({ ...ev, cal: x }))).catch(() => [])));
    const d = (v) => v.dateTime ? new Date(v.dateTime) : new Date(v.date + 'T00:00:00');
    this._cal = res.flat().map(ev => ({ t: ev.summary || '(ohne Titel)', s: d(ev.start), e: d(ev.end), ad: !ev.start.dateTime, cal: ev.cal })).sort((a, b) => a.s - b.s);
    this._calK = JSON.stringify(this._cal.map(x => [x.t, +x.s, +x.e])); this._k = null; if (this.root) this.render();
  }
  calendar() {
    const K = this.calCfg(), now = new Date(), t0 = new Date(now); t0.setHours(0, 0, 0, 0);
    const COL = ['#3987e5', '#e5484d', '#2fd27a', '#f2a93b', '#a970ff', '#14b8c4'], col = (x) => x.color || COL[K.list.indexOf(x) % COL.length];
    const evs = (this._cal || []).filter(x => x.e > now).slice(0, K.max), hm = (d) => d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    const dl = (d) => { const n = Math.round((new Date(d).setHours(0, 0, 0, 0) - t0) / 864e5); return n <= 0 ? 'Heute' : n === 1 ? 'Morgen' : d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' }); };
    let last = '', body = '';
    evs.forEach(x => { const ds = x.s < t0 ? t0 : x.s, lab = dl(ds); if (lab !== last) { body += `<div class="dy">${lab}</div>`; last = lab; }
      const eD = new Date(x.e.getTime() - (x.ad ? 1 : 0)), multi = eD.toDateString() !== x.s.toDateString();
      const tm = x.ad ? `ganztägig${multi ? `<small>bis ${eD.getDate()}.${eD.getMonth() + 1}.</small>` : ''}` : `${hm(x.s)}<small>${multi ? `bis ${eD.getDate()}.${eD.getMonth() + 1}.` : hm(x.e)}</small>`;
      body += `<div class="ev" style="--cc:${col(x.cal)}" data-act="more" data-e="${x.cal.entity}"><i></i><div class="tm">${tm}</div><div class="tx"><b>${P_esc(x.t)}</b><span>${P_esc(x.cal.name || (this.s(x.cal.entity) || { attributes: {} }).attributes.friendly_name || '')}</span></div></div>`; });
    return `<div class="t full cal"><div class="hd"><div class="h">${P_icon('mdi:calendar-clock', 14)}Termine</div><button class="add" data-act="caladd">${P_icon('mdi:plus', 16)}Termin</button></div>${body || `<div class="em">${this._cal ? `Keine Termine in den nächsten ${K.days} Tagen` : 'Lade Termine …'}</div>`}</div>`;
  }
  // Alarmanlage: jede Umstellung erst nach Rückfrage (Schutz vor versehentlichem Tippen beim Scrollen)
  ask(t, x, ok, col) { return new Promise(res => { const o = document.createElement('div'); o.className = 'cfm'; o.innerHTML = `<form><h3>${t}</h3><p style="margin:0 0 6px;color:var(--p-fg2);font-size:14px">${x}</p><div class="bt"><button type="button" data-x="1">Abbrechen</button><button type="submit" class="ok" style="background:${col};border-color:${col}">${ok}</button></div></form>`;
    const end = (v) => { o.remove(); res(v); }; o.addEventListener('click', (ev) => { if (ev.target === o || ev.target.dataset.x) end(false); }); o.querySelector('form').addEventListener('submit', (ev) => { ev.preventDefault(); end(true); }); this.root.appendChild(o); }); }
  async alarmSet(sv, e) {
    const al = this.s(e), A = al ? al.attributes : {}, dis = sv === 'alarm_disarm', NM = { alarm_arm_home: 'Zuhause', alarm_arm_away: 'Abwesend', alarm_arm_night: 'Nacht', alarm_arm_vacation: 'Urlaub' };
    if (!await this.ask(dis ? (al && al.state === 'triggered' ? 'Alarm stoppen?' : 'Alarmanlage ausschalten?') : `Alarmanlage auf „${NM[sv] || sv}“?`, dis ? 'Die Anlage ist danach aus.' : 'Die Anlage wird scharf geschaltet.', dis ? 'Ausschalten' : 'Scharf schalten', dis ? '#e34948' : '#3987e5')) return;
    const data = { entity_id: e };
    if (A.code_format && (dis || A.code_arm_required)) { const code = window.prompt('Code eingeben'); if (!code) return; data.code = code; }
    this.call('alarm_control_panel', sv, data);
  }
  covAll() { return (this.c.covers ? this.c.covers.groups : []).flatMap(g => g.items.map(x => x.entity)); }
  waste() {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const parse = (v) => { if (!v) return null; const m = String(v).match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/); const d = m ? new Date(+m[3], +m[2] - 1, +m[1]) : new Date(v); return isNaN(d) ? null : d; };
    const COL = { 'mdi:trash-can': ['#454b55', '#2a2e35'], 'mdi:recycle': ['#e9b80c', '#f5cd2e'], 'mdi:leaf': ['#6b4a2b', '#4f8a3c'], 'mdi:package-variant': ['#2c6fc9', '#3f86e0'] };
    const items = this.c.waste.map(w => { const s = this.s(w.entity), d = parse(s && s.state); return { ...w, d, days: d ? Math.round((d - today) / 864e5) : null }; })
      .sort((a, b) => (a.days ?? 999) - (b.days ?? 999));
    if (this.c.waste_style === 'compact') {
      const img = (w) => { const [col, lid] = w.color ? [w.color, w.lid || w.color] : COL[w.icon] || COL['mdi:trash-can']; return w.image ? `<img src="${P_esc(this._hass.hassUrl ? this._hass.hassUrl(w.image) : w.image)}" alt="">` : this.bin(col, lid); };
      const soon = items.filter(w => w.days != null && w.days <= this.c.waste_days), day = (w) => w.days == null ? '–' : w.days === 0 ? 'heute' : w.days === 1 ? 'morgen' : w.d.toLocaleDateString('de-DE', { weekday: 'short' }) + ' ' + w.d.getDate() + '.' + (w.d.getMonth() + 1) + '.';
      return `<div class="t full wc${soon.length ? '' : ' big'}"><div class="h">${P_icon('mdi:calendar-month', 14)}Müllabfuhr</div>${soon.map(w => `<div class="soon" data-act="more" data-e="${w.entity}">${img(w)}<div><b>${w.days === 0 ? 'Heute' : 'Morgen'}: ${P_esc(w.name)}</b><span>${w.days === 0 ? 'wird heute abgeholt' : 'heute Abend rausstellen'}</span></div></div>`).join('')}
        <div class="wl">${items.filter(w => !soon.includes(w)).map(w => `<div data-act="more" data-e="${w.entity}">${img(w)}<em>${P_esc(w.name)}</em><b>${day(w)}</b></div>`).join('')}</div></div>`;
    }
    return `<div class="t full"><div class="h">${P_icon('mdi:calendar-month', 14)}Müllabfuhr</div><div class="ws">${items.map(w => {
      const when = w.days == null ? 'kein Termin' : w.days === 0 ? 'heute' : w.days === 1 ? 'morgen' : `in ${w.days} Tagen`;
      const dt = w.d ? w.d.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' }) : '';
      const [col, lid] = w.color ? [w.color, w.lid || w.color] : COL[w.icon] || COL['mdi:trash-can'], soon = w.days != null && w.days <= this.c.waste_days;
      return `<div class="wi ${soon ? 'soon' : ''}" data-act="more" data-e="${w.entity}">${soon ? `<span class="bd">${w.days === 0 ? 'heute' : 'morgen'}</span>` : ''}${w.image ? `<img class="bi" src="${P_esc(this._hass.hassUrl ? this._hass.hassUrl(w.image) : w.image)}" alt="">` : this.bin(col, lid)}<div class="n">${P_esc(w.name)}</div><div class="s">${when}</div>${dt ? `<div class="s2">${dt}</div>` : ''}</div>`;
    }).join('')}</div></div>`;
  }
}
class HandyFloor extends HandyCard {
  setConfig(c) { this.c = { rooms: [], garden: [], ...c }; this._k = null; if (this.root) this.build(); }
  set hass(h) { this._hass = h; if (!this.root) { this.root = this.attachShadow({ mode: 'open' }); this.build(); } const k = this.keys(); if (k === this._k) return; this._k = k; this.render(); }
  keys() {
    const c = this.c, ents = [...c.rooms.flatMap(r => [r.temperature, r.humidity, r.climate, ...(r.lights || []), ...(r.windows || []).map(w => w.entity || w)]), ...c.garden.flatMap(g => [g.entity, g.battery, g.temperature, g.climate, g.recommendation, ...(g.zones || [])])];
    return ents.map(e => { const s = this.s(e); return s ? s.state + JSON.stringify((s.attributes || {}).rgb_color || '') + ((s.attributes || {}).hvac_action || '') : '-'; }).join('|');
  }
  onClick(ev) {
    const t = ev.target.closest('[data-act]'); if (!t) return; ev.stopPropagation();
    const a = t.dataset.act;
    if (a === 'lights' || a === 'alloff') { const ids = t.dataset.e.split(',').filter(Boolean), on = ids.filter(e => (this.s(e) || {}).state === 'on'); this.call('homeassistant', a === 'alloff' || on.length ? 'turn_off' : 'turn_on', { entity_id: a === 'alloff' ? on : on.length ? on : ids }); }
    else if (a === 'nav') this.nav(t.dataset.p, t.dataset.f);
    else if (a === 'more') this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: t.dataset.e } }));
  }
  rgb(s) { const a = s.attributes || {}; if (a.rgb_color) return a.rgb_color; if (a.color_temp_kelvin) { const k = a.color_temp_kelvin; return k < 3000 ? [255, 180, 107] : k < 4500 ? [255, 214, 170] : [235, 240, 255]; } return [255, 196, 122]; }
  render() {
    const c = this.c, rooms = c.rooms, base = c.room_base || c.base_path || '';
    const allL = rooms.flatMap(r => r.lights || []), onL = allL.filter(e => (this.s(e) || {}).state === 'on');
    const temps = rooms.map(r => this.n(r.temperature)).filter(v => v != null), tt = temps.length ? temps.reduce((a, b) => a + b, 0) / temps.length : null;
    const open = rooms.filter(r => (r.windows || []).some(w => (this.s(w.entity || w) || {}).state === 'on')), heat = rooms.filter(r => { const x = this.s(r.climate); return x && x.attributes.hvac_action === 'heating'; });
    const head = `<div class="t full fh" style="background:${c.background || 'linear-gradient(150deg,#2b3a67,#4a5d8f)'}"><div class="tt">${P_icon(c.icon || 'mdi:home', 26)}${P_esc(c.title || '')}</div>
      <div class="tv">${tt != null ? `Ø ${P_fmt(tt)} °C · ` : ''}${rooms.length} ${rooms.length === 1 ? 'Raum' : 'Räume'}</div>
      <div class="cps">${allL.length ? `<span class="cp">${P_icon(onL.length ? 'mdi:lightbulb-on' : 'mdi:lightbulb-off-outline', 14)}${onL.length ? `${onL.length} ${onL.length === 1 ? 'Licht' : 'Lichter'} an` : 'Alle Lichter aus'}</span>` : ''}
        ${onL.length ? `<button class="off" data-act="alloff" data-e="${allL.join(',')}">${P_icon('mdi:power', 14)}Alle aus</button>` : ''}
        ${open.length ? `<span class="cp bad">${P_icon('mdi:window-open-variant', 14)}offen: ${open.map(r => P_esc(r.name)).join(', ')}</span>` : ''}
        ${heat.length ? `<span class="cp heat">${P_icon('mdi:fire', 14)}${heat.length} ${heat.length === 1 ? 'Raum heizt' : 'Räume heizen'}</span>` : ''}</div></div>`;
    const tiles = rooms.map(r => {
      const ls = (r.lights || []).map(e => this.s(e)).filter(Boolean), on = ls.filter(s => s.state === 'on'), t = this.n(r.temperature), hu = this.n(r.humidity);
      const op = (r.windows || []).some(w => (this.s(w.entity || w) || {}).state === 'on'), cl = this.s(r.climate), ht = cl && cl.attributes.hvac_action === 'heating';
      const lc = on.length ? this.rgb(on[0]).join(',') : '';
      const p = r.path ? (r.path.startsWith('/') ? r.path : `${base}/${r.path}`) : '';
      return `<div class="t rm ${on.length ? 'lit' : ''}" ${lc ? `style="--lc:${lc}"` : ''} ${p ? `data-act="nav" data-f="1" data-p="${P_esc(p)}"` : ''}>
        <div class="tp"><div class="ic">${P_icon(r.icon || 'mdi:door', 19)}</div>${t != null ? `<div class="tmp">${P_fmt(t)}<small>°</small></div>` : ''}</div>
        <div class="nm">${P_esc(r.name)}${p ? P_icon('mdi:chevron-right', 15) : ''}</div>
        <div class="bt2"><div class="inf">${hu != null ? `<span>${P_icon('mdi:water-percent', 13)}${P_fmt(hu, 0)} %</span>` : ''}${op ? `<span class="bdg bad">${P_icon('mdi:window-open-variant', 12)}offen</span>` : ''}${ht ? `<span class="bdg heat">${P_icon('mdi:fire', 12)}heizt</span>` : ''}</div>
          ${ls.length ? `<button class="lb2" data-act="lights" data-e="${(r.lights || []).join(',')}" aria-label="Licht ${P_esc(r.name)}">${P_icon(on.length ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline', 20)}</button>` : ''}</div></div>`;
    }).join('');
    const garden = c.garden.map(g => {
      const s = this.s(g.entity), p = g.path ? (g.path.startsWith('/') ? g.path : `${base}/${g.path}`) : '';
      let v = '–', sub = '';
      if (g.type === 'pool') { const t = this.n(g.temperature), cl = this.s(g.climate); v = t != null ? `${P_fmt(t)} °C` : '–'; sub = !cl || cl.state === 'unavailable' ? 'Wärmepumpe nicht erreichbar' : cl.state === 'off' ? 'Wärmepumpe aus' : `Wärmepumpe ${cl.attributes.hvac_action === 'heating' ? 'heizt' : 'an'}`; }
      else if (g.type === 'irrigation') { const run = (g.zones || []).filter(z => (this.s(z) || {}).state === 'on').length; v = run ? `${run} ${run === 1 ? 'Zone' : 'Zonen'} aktiv` : 'Bereit'; const r = this.s(g.recommendation); sub = r ? r.state : (s ? (s.state === 'on' ? 'verbunden' : 'getrennt') : ''); }
      else if (g.type === 'mower') { const M = { mowing: 'mäht', docked: 'in der Station', returning: 'fährt heim', paused: 'Pause', error: 'Fehler' }; v = s ? (M[s.state] || s.state) : 'nicht verfügbar'; const b = this.n(g.battery); sub = b != null ? `Akku ${P_fmt(b, 0)} %` : ''; }
      return `<div class="t gi" ${p ? `data-act="nav" data-f="1" data-p="${P_esc(p)}"` : g.entity ? `data-act="more" data-e="${g.entity}"` : ''}><div class="ic" style="width:34px;height:34px;border-radius:11px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center">${P_icon(g.icon || 'mdi:flower', 19)}</div>
        <div class="nm" style="font-size:14px;font-weight:700">${P_esc(g.name)}</div><div class="v" style="font-size:15px">${P_esc(v)}</div><div class="s">${P_esc(sub)}</div></div>`;
    }).join('');
    const out = [head, tiles, garden, P_nav(c.nav, c.base_path)];
    const w = this.root.getElementById('w'); w.classList.toggle('hasnav', !!c.nav);
    while (w.children.length > out.length) w.lastChild.remove();
    out.forEach((html, i) => { let el = w.children[i]; if (!el) { el = document.createElement('div'); el.style.display = 'contents'; w.appendChild(el); } if (el._h !== html) { el._h = html; el.innerHTML = html; } });
  }
}
if (!customElements.get('handy-card')) customElements.define('handy-card', HandyCard);
if (!customElements.get('handy-floor')) customElements.define('handy-floor', HandyFloor);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'handy-card')) window.customCards.push({ type: 'handy-card', name: 'Handy-Karte', description: 'Kompakte Startseite fürs iPhone: Wetter, Haustür, Energie, Personen, Müll' });
// Ausgelagerte Fenster (handy-blaetter.js) einmischen; bis zum Laden tun die Knöpfe nichts
['calForm', 'heat', 'heatDraw', 'covDraw', 'month', 'monthDraw', 'tabs', 'report', 'reportDraw'].forEach(n => { if (!HandyCard.prototype[n]) HandyCard.prototype[n] = function () { return ''; }; });
const P_mix = () => { if (window.HandyBlaetter && !HandyCard.prototype._bl) Object.assign(HandyCard.prototype, window.HandyBlaetter({ P_esc, P_icon }), { _bl: 1 }); };
P_mix(); window.addEventListener('handy-blaetter', P_mix);
