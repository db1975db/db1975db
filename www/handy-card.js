// Handy-Karte – kompakte Startseite fürs iPhone im Stil der Haus- und Raum-Karte (v0.37)
const P_PROTECT = ['light.hwr_steckdose', 'switch.hwr_steckdose'];
const P_fmt = (v, d = 1) => (v == null || isNaN(v)) ? '–' : Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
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
.sec .qks{gap:6px}.sec .qks button{background:rgba(255,255,255,.04);border-color:transparent;flex-direction:row;justify-content:center;padding:7px 4px;font-size:12px;gap:6px;border-radius:12px;white-space:nowrap}.sec .qks button i{width:28px;height:28px}.sec .qks button i ha-icon{--mdc-icon-size:16px!important;width:16px!important;height:16px!important}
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
.pc svg{width:100%;height:auto;display:block;margin-top:6px}.pc .pl2{display:flex;flex-direction:column;gap:4px;margin-top:8px}.pc .pl2 div{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--p-fg2)}.pc .pl2 div ha-icon{color:#3ddc97;flex:none}.pc .pl2 .pk ha-icon{color:#ef8a3c}.pc .pl2 b{margin-left:auto;color:var(--p-fg);font-weight:650;white-space:nowrap}
.cg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cg .t{cursor:pointer}.cg .k{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--p-fg2);margin-bottom:6px}.cg .v{font-size:18px;font-weight:750}.cg .v small{font-size:12px;font-weight:500;color:var(--p-fg2)}.cg .s{font-size:12px;color:var(--p-fg2);margin-top:2px}.cg .ring{height:4px;border-radius:2px;background:rgba(255,255,255,.08);margin-top:7px;overflow:hidden}.cg .ring i{display:block;height:100%}
.cg .wb .s{display:flex;align-items:center;gap:3px;font-size:11.5px}.cg .wb .v{display:flex;align-items:center;gap:6px}.cg .wb .pls{width:8px;height:8px;border-radius:50%;background:var(--wc);animation:cvpl 1.2s infinite}
.cg .wbm{display:flex;gap:4px;margin-top:8px}.cg .wbm button{flex:1;font:inherit;font-size:11px;font-weight:650;border:none;border-radius:8px;padding:6px 2px;background:rgba(255,255,255,.07);color:var(--p-fg);cursor:pointer}.cg .wbm button.on{background:var(--wc);color:#0c1a10}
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
.cfm h3{margin:0 0 2px;font-size:17px}.cfm label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:650;color:var(--p-fg2)}.cfm input,.cfm select{font:inherit;font-size:16px;color:var(--p-fg);background:rgba(255,255,255,.06);border:1px solid var(--p-line);border-radius:12px;padding:10px 12px;width:100%;box-sizing:border-box;min-height:44px}
.cfm .r2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cfm .ck{flex-direction:row;align-items:center;gap:8px;font-size:14px;color:var(--p-fg)}.cfm .ck input{width:22px;min-height:22px;height:22px}
.cfm .bt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px}.cfm .bt button{font:inherit;font-size:15px;font-weight:700;border-radius:14px;padding:12px;border:1px solid var(--p-line);background:transparent;color:var(--p-fg);cursor:pointer}.cfm .bt .ok{background:#3987e5;border-color:#3987e5;color:#fff}
.hello .cb b{background:#3987e5}
.mo{align-items:flex-start;padding-top:calc(env(safe-area-inset-top) + 40px)}.mo .ms{width:calc(100% - 20px);max-width:520px;max-height:calc(100% - 60px);overflow:auto;background:var(--p-card);color:var(--p-fg);border:1px solid var(--p-line);border-radius:22px;padding:12px 12px 14px}
.mo .mh{display:grid;grid-template-columns:40px 1fr 40px 40px;align-items:center;text-align:center;margin-bottom:6px}.mo .mh b{font-size:17px;text-transform:capitalize}.mo button{font:inherit;color:var(--p-fg);background:none;border:none;cursor:pointer;padding:0}
.mo .mg{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-bottom:10px}.mo .mg em{font-style:normal;font-size:11px;font-weight:700;color:var(--p-fg2);text-align:center;padding:2px 0}
.mo .mg button{height:46px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:15px;font-weight:600}.mo .mg .ot{opacity:.35}.mo .mg .td{color:#3987e5;font-weight:800}.mo .mg .sl{background:#3987e5;color:#fff}
.mo .mg i{display:flex;gap:2px;height:5px}.mo .mg u{width:5px;height:5px;border-radius:50%}.mo .mg .sl u{box-shadow:0 0 0 1px #fff}.mo .cal .hd{margin-top:4px}.mo .cal .h{text-transform:none;font-size:14px;color:var(--p-fg)}
.hello .hb2 b{background:#ef8a3c}
.ht .hs{display:flex;align-items:center;justify-content:center;gap:5px;font-size:13px;color:var(--p-fg2);margin:-2px 0 10px}.ht .hr{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:10px;padding:8px 10px;border-radius:14px;background:rgba(255,255,255,.04);margin-bottom:6px;border:1px solid transparent}
.ht .hr.on{border-color:rgba(239,138,60,.45);background:rgba(239,138,60,.1)}.ht .hr.win{border-color:rgba(90,169,240,.5);background:rgba(90,169,240,.1)}.ht .hn2{min-width:0;cursor:pointer}.ht .hn2 b{display:block;font-size:14.5px}.ht .hn2 span{display:flex;align-items:center;gap:3px;font-size:11.5px;color:var(--p-fg2)}.ht .on .hn2 span{color:#ef8a3c}.ht .win .hn2 span{color:#5aa9f0}
.ht .hi2{font-size:20px;font-weight:700;font-variant-numeric:tabular-nums}.ht .hc{display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.06);border-radius:999px;padding:3px}.ht .hc button{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.08)}.ht .hc button:disabled{opacity:.3}.ht .hc em{font-style:normal;font-weight:700;min-width:46px;text-align:center;font-variant-numeric:tabular-nums}
.ht .hbt{display:flex;gap:8px;margin-top:10px}.ht .hbt button{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:11px;border-radius:14px;border:1px solid var(--p-line);font-size:14px;font-weight:650}
`;
const P_nav = (items, base) => items && items.length ? `<nav class="nav">${items.map(n => { const p = n.path.startsWith('/') ? n.path : `${base || ''}/${n.path}`, on = location.pathname === p || location.pathname.startsWith(p + '/');
  return `<a class="${on ? 'on' : ''}" data-act="nav" data-p="${P_esc(p)}">${P_icon(n.icon || 'mdi:circle', 22)}${P_esc(n.name)}</a>`; }).join('')}</nav>` : '';
class HandyCard extends HTMLElement {
  setConfig(c) { this.c = { persons: [], waste: [], waste_days: 1, ...c }; this._k = null; if (this.root) this.build(); }
  set hass(h) {
    this._hass = h; if (this._live) this._live.hass = h; if (this._wr) this._wr.hass = h; if (!this.root) { this.root = this.attachShadow({ mode: 'open' }); this.build(); }
    if (this.c.weather && !this._unsub) this.subFc();
    const k = this.keys(); if (k === this._k) return; this._k = k; this.render();
  }
  getCardSize() { return 8; }
  s(e) { return e && this._hass ? this._hass.states[e] : null; }
  n(e) { const s = this.s(e); const v = s ? parseFloat(s.state) : NaN; return isNaN(v) ? null : v; }
  keys() {
    const c = this.c, W = c.weather || {}, D = c.door || {}, E = c.energy || {};
    const ents = [W.entity, W.temperature, W.max, W.min, W.wind, W.wind_gust, W.wind_bearing, W.rain_rate, W.rain_day, W.humidity, W.warning, W.prewarning, W.sun || 'sun.sun', D.lock, D.battery, D.contact, W.pressure, W.pressure_trend, W.dew_point, W.uv, ...Object.values(E), ...c.persons.map(p => p.entity), ...c.waste.map(w => w.entity)];
    const xs = [c.price_chart && c.price_chart.entity, E.windows && Object.values(E.windows), E.eave_led, c.wallbox && Object.values(c.wallbox), c.car && Object.values(c.car), c.garden_status && c.garden_status.map(g => g.entity), c.camera && c.camera.entity, c.door && c.door.bell, (c.security_cams || []).map(x => [x.entity, x.battery])].flat(3).filter(e => typeof e === 'string' && e.includes('.'));
    const xk = xs.map(e => { const s = this.s(e); return s ? s.state + (s.attributes.entity_picture || '') : '-'; }).join('|') + (c.hints ? JSON.stringify(this.hintList()) : '');
    const al = this.s((c.alarm || {}).entity), ak = al ? al.state + JSON.stringify([al.attributes.open_sensors, al.attributes.delay, al.attributes.changed_by, al.last_changed]) : '-';
    const hk = c.heating ? c.heating.rooms.map(r => { const s = this.s(r.entity), A = s ? s.attributes : {}; return [s && s.state, A.current_temperature, A.temperature, A.hvac_action, ...(r.windows || []).map(w => (this.s(w) || {}).state)].join(','); }).join('|') + (this.s('scene.heizung_vorher') ? 'S' : '') : '';
    if (c.calendar && (!this._calAt || Date.now() - this._calAt > 6e5)) this.loadCal();
    return ents.map(e => { const s = this.s(e); return s ? s.state + (s.attributes.entity_picture || '') : '-'; }).join('|') + ak + xk + (this._calK || '') + hk + new Date().toDateString() + new Date().getHours();
  }
  build() {
    this.root.innerHTML = `<style>${P_CSS}</style><div class="wrap" id="w"></div>`;
    this.root.addEventListener('click', (ev) => this.onClick(ev));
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
    else if (a === 'alarm') {
      const sv = t.dataset.sv, al = this.s(e), A = al ? al.attributes : {};
      if (sv === 'alarm_disarm' && !window.confirm(al && al.state === 'triggered' ? 'Alarm stoppen und Anlage ausschalten?' : 'Alarmanlage wirklich ausschalten?')) return;
      const data = { entity_id: e };
      if (A.code_format && (sv === 'alarm_disarm' || A.code_arm_required)) { const code = window.prompt('Code eingeben'); if (!code) return; data.code = code; }
      this.call('alarm_control_panel', sv, data);
    }
    else if (a === 'caladd') this.calForm();
    else if (a === 'month') this.month();
    else if (a === 'heat') this.heat();
    else if (a === 'more') this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: e } }));
  }
  render() {
    const c = this.c, out = [];
    out.push(this.hello());
    const sec = c.security && c.door && c.alarm;
    const S = {
      hints: () => c.hints && c.hints_style !== 'bell' && this.hints(), quick: () => c.quick && !(sec && c.quick_in_security) && this.quick(), persons: () => c.persons.length && this.persons(),
      security: () => sec ? this.security() : [c.live_cam && this.liveCam(), c.door && this.door(), c.alarm && this.alarm()].filter(Boolean).join(''),
      weather: () => c.weather && this.weather(), energy: () => c.energy && this.energy(), camera: () => c.camera && this.camera(),
      car: () => (c.car || c.garden_status || c.wallbox) && this.carGarden(), price: () => c.price_chart && this.priceChart(), calendar: () => c.calendar && this.calendar(), waste: () => c.waste.length && this.waste(),
    };
    const order = c.order || ['hints', 'quick', 'persons', ...(sec ? ['security', 'weather', 'energy'] : ['weather', 'energy', 'security']), 'camera', 'car', 'waste'];
    order.forEach(k => { const h = S[k] && S[k](); if (h) out.push(h); });
    if (c.nav) out.push(P_nav(c.nav, c.base_path));
    const w = this.root.getElementById('w'); w.classList.toggle('hasnav', !!c.nav);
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
    const u = this._hass.user && this._hass.user.name ? `, ${this._hass.user.name.split(' ')[0]}` : '';
    const d = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
    let bell = '', list = '';
    if (this.c.hints && this.c.hints_style === 'bell') {
      const l = this.hintList(), lv = l.some(x => x[2] === 'bad' || x[2] === 'alarm') ? 'bad' : l.some(x => x[2] === 'warn') ? 'warn' : 'info';
      if (!l.length) this._hOpen = false;
      if (l.length) bell = `<button class="mn bl ${lv} ${this._hOpen ? 'op' : ''}" data-act="bell" aria-label="Hinweise">${P_icon(this._hOpen ? 'mdi:bell-ring' : 'mdi:bell-outline', 20)}<b>${l.length}</b></button>`;
      const em = l.filter(x => x[2] === 'alarm'), H = this.c.hints || {};
      if (em.length) list += `<div class="alm">${em.map(([ic, t, v, e]) => `<div class="ai" data-act="more" data-e="${e}">${P_icon(ic, 22)}<b>${P_esc(t)}</b></div>`).join('')}${H.alarm_stop ? `<button data-act="alstop" data-e="${H.alarm_stop}">${P_icon('mdi:alarm-light-off', 18)}Alarm quittieren</button>` : ''}</div>`;
      if (this._hOpen && l.length) list += `<div class="hn hdd">${l.map(([ic, t, v, e]) => `<div class="hi ${v}" data-act="more" data-e="${e}">${P_icon(ic, 17)}<span>${P_esc(t)}</span></div>`).join('')}</div>`;
    }
    const cn = this.c.calendar && (this._cal || []).filter(x => x.s.toDateString() === new Date().toDateString() || (x.s < new Date() && x.e > new Date())).length, hn = this.c.heating && this.c.heating.rooms.filter(r => ((this.s(r.entity) || {}).attributes || {}).hvac_action === 'heating').length, hb = this.c.heating ? `<button class="mn bl hb2" data-act="heat" aria-label="Heizung">${P_icon(hn ? 'mdi:fire' : 'mdi:radiator', 20)}${hn ? `<b>${hn}</b>` : ''}</button>` : '', cb = this.c.calendar ? `<button class="mn bl cb" data-act="month" aria-label="Kalender">${P_icon('mdi:calendar-month-outline', 20)}${cn ? `<b>${cn}</b>` : ''}</button>` : '';
    return `<div class="full hello"><div><div class="g">${g}${P_esc(u)}</div><div class="d">${d}</div></div><div class="hb">${hb}${cb}${bell}<button class="mn" data-act="menu" aria-label="Menü">${P_icon('mdi:menu', 20)}</button></div>${list}</div>`;
  }
  persons() {
    const pic = (s) => { const p = s && s.attributes.entity_picture; return p ? (this._hass.hassUrl ? this._hass.hassUrl(p) : p) : null; };
    return `<div class="t full" ${this.c.persons_style === 'compact' ? 'style="padding:8px"' : ''}><div class="ppl ${this.c.persons_style === 'compact' ? 'cp' : ''}">${this.c.persons.map(p => {
      const s = this.s(p.entity), home = s && s.state === 'home', u = pic(s), name = p.name || (s && s.attributes.friendly_name) || '';
      const where = !s ? '–' : home ? 'zu Hause' : s.state === 'not_home' ? 'unterwegs' : s.state;
      return `<div class="pp ${home ? 'home' : ''}" data-act="more" data-e="${p.entity}"><div class="av">${u ? `<img src="${P_esc(u)}" alt="">` : P_esc(name[0] || '?')}<i>${P_icon(home ? 'mdi:home' : 'mdi:walk', 12)}</i></div><div style="min-width:0;max-width:100%"><div class="n">${P_esc(name)}</div><div class="s">${P_esc(where)}</div></div></div>`;
    }).join('')}</div></div>`;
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
      const dd = end ? Math.round((new Date(new Date(end).toDateString()) - new Date(new Date().toDateString())) / 864e5) : 0;
      const bis = !end ? '' : ` bis ${dd === 1 ? 'morgen ' : dd > 1 ? new Date(end).toLocaleDateString('de-DE', { weekday: 'short' }) + ' ' : ''}${tm(end)}`;
      warn = `<div class="warn" style="background:${col}" data-act="more" data-e="${wc ? W.warning : W.prewarning}">${P_icon('mdi:alert', 15)}${wc ? '' : 'Vorwarnung: '}${P_esc(evt)}${bis}${others > 0 ? ` (+${others})` : ''}</div>`;
    }
    const fc = (this._fc || []).filter(f => new Date(f.datetime) > Date.now() - 36e5).slice(0, 12);
    const wet = (f) => (f.precipitation || 0) >= .1 || (f.precipitation_probability || 0) >= 50 || ['rainy', 'pouring', 'snowy', 'snowy-rainy', 'hail', 'lightning-rainy'].includes(f.condition);
    const snowy = (f) => ['snowy', 'snowy-rainy', 'hail'].includes(f.condition) || (f.temperature != null && f.temperature <= 0.5);
    const hr = (f) => `${new Date(f.datetime).getHours()} Uhr`, nowRain = this.n(W.rain_rate) > 0 || ['rainy', 'pouring', 'snowy', 'snowy-rainy', 'hail', 'lightning-rainy'].includes(key);
    let rtxt = '', ric = 'mdi:weather-cloudy', dry = false;
    if (fc.length) {
      if (nowRain || wet(fc[0])) { const e = fc.findIndex(f => !wet(f)), what = snowy(fc[0]) ? 'Schnee' : 'Regen'; ric = snowy(fc[0]) ? 'mdi:weather-snowy' : 'mdi:weather-pouring'; rtxt = e > 0 ? `${what} hört gegen ${hr(fc[e])} auf` : e === 0 ? `${what} hört bald auf` : `${what} in den nächsten ${fc.length} Std.`; }
      else { const b = fc.findIndex(wet); if (b > 0) { const f = fc[b], what = snowy(f) ? 'Schnee' : 'Regen'; ric = snowy(f) ? 'mdi:weather-snowy' : 'mdi:umbrella'; rtxt = `${what} ab ca. ${hr(f)}${f.precipitation_probability ? ` (${f.precipitation_probability} %)` : ''}`; } else { dry = true; ric = 'mdi:umbrella-closed-outline'; rtxt = `Kein Regen in den nächsten ${fc.length} Stunden`; } }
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
      ${meas}${dry && warn && W.merge_rows ? `<div class="r2">${rain}${warn}</div>` : rain + warn}</div>`;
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
  quick() { return `<div class="full qk">${this.c.quick.map((q, i) => `<button data-act="quick" data-i="${i}" style="--qc:${q.color || '#5aa9ff'}"><i>${P_icon(q.icon || 'mdi:gesture-tap', 21)}</i>${P_esc(q.name)}</button>`).join('')}</div>`; }
  runQuick(i) {
    const q = this.c.quick[i]; if (!q) return;
    const lights = (q.lights === 'all' ? this.c.lights || [] : q.lights || []).filter(e => !P_PROTECT.includes(e) && (this.s(e) || {}).state === 'on');
    const steps = [lights.length ? `${lights.length} ${lights.length === 1 ? 'Licht' : 'Lichter'} ausschalten` : '', q.lock && this.c.door ? 'Haustür abschließen' : '', q.alarm && this.c.alarm ? `Alarmanlage: ${{ home: 'Zuhause', away: 'Abwesend', night: 'Nacht' }[q.alarm] || q.alarm}` : ''].filter(Boolean);
    if (!steps.length) { window.alert(`${q.name}: nichts zu tun – alles schon erledigt.`); return; }
    if (!window.confirm(`${q.name}?\n\n• ${steps.join('\n• ')}`)) return;
    const byDom = {}; lights.forEach(e => (byDom[e.split('.')[0]] = byDom[e.split('.')[0]] || []).push(e));
    Object.entries(byDom).forEach(([d, ids]) => this.call(d === 'switch' ? 'switch' : 'light', 'turn_off', { entity_id: ids }));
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
    const star = cheap ? `<text x="${(cheap.t.getHours() * bw + bw / 2).toFixed(1)}" y="${(y(cheap.v) - 3).toFixed(1)}" text-anchor="middle" style="font-size:9px;fill:#3ddc97">★</text>` : '';
    const ticks = [0, 6, 12, 18].map(h => `<text x="${(h * bw + 1).toFixed(1)}" y="${H - 2}" style="font-size:9px;fill:var(--p-fg2)">${h} Uhr</text>`).join('');
    const fc = (v) => P_fmt(v, 1) + ' ct';
    return `<div class="t full pc"><div class="ph"><div class="k">${P_icon('mdi:chart-bar', 14)}Strompreis</div>${hasTom ? `<div class="pt"><button class="${sel ? '' : 'on'}" data-act="pday" data-d="0">Heute</button><button class="${sel ? 'on' : ''}" data-act="pday" data-d="1">Morgen</button></div>` : ''}</div>
      ${!sel && cur != null ? `<div class="pn" data-act="more" data-e="${P.entity}"><b style="color:${col(cur)}">${fc(cur)}</b><span>jetzt</span></div>` : ''}
      <svg viewBox="0 0 ${W} ${H}">${band}${bars}${star}${ticks}</svg>
      <div class="pl2">${cheap ? `<div>${P_icon('mdi:star', 13)}<span>Günstigste Stunde${sel ? '' : ' (ab jetzt)'}</span><b>${fmt(cheap.t)}–${fmt(new Date(+cheap.t + 36e5))} Uhr · ${fc(cheap.v)}</b></div>` : ''}
        ${best ? `<div>${P_icon('mdi:washing-machine', 13)}<span>Beste ${blk} Std. am Stück</span><b>${fmt(best.a)}–${fmt(best.b)} Uhr · Ø ${fc(best.m)}</b></div>` : ''}
        ${peak ? `<div class="pk">${P_icon('mdi:arrow-up-bold', 13)}<span>Am teuersten</span><b>${fmt(peak.t)}–${fmt(new Date(+peak.t + 36e5))} Uhr · ${fc(peak.v)}</b></div>` : ''}</div></div>`;
  }
  carGarden() {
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
  calForm(pre) {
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
  }
  heat() {
    const o = document.createElement('div'); o.className = 'cfm mo ht'; o.innerHTML = '<div class="ms"></div>'; this._ho = o; this._hp = {};
    o.addEventListener('click', (ev) => {
      const t = ev.target.closest('[data-h]'); if (ev.target === o || (t && t.dataset.h === 'x')) { o.remove(); this._ho = null; return; } if (!t) return;
      const H = this.c.heating, h = t.dataset.h, e = t.dataset.e, R = H.rooms;
      if (h === 'p' || h === 'm') { const s = this.s(e); if (!s) return; const A = s.attributes, st = H.step || .5, cur = this._hp[e] ?? A.temperature, v = Math.min(A.max_temp || 30, Math.max(A.min_temp || 5, Math.round((cur + (h === 'p' ? st : -st)) * 10) / 10)); this._hp[e] = v; this.call('climate', 'set_temperature', { entity_id: e, temperature: v }); this.heatDraw(); }
      else if (h === 'r') { o.remove(); this._ho = null; this.nav(t.dataset.p, 1); }
      else if (h === 'eco') { const d = H.eco || 1; if (!window.confirm(`Alle Räume um ${d} °C absenken?\n\n„Alle zurück“ stellt die jetzigen Werte wieder her.`)) return; const es = R.map(r => r.entity).filter(x => this.s(x));
        this._hass.callService('scene', 'create', { scene_id: 'heizung_vorher', snapshot_entities: es }).then(() => es.forEach(x => { const A = this.s(x).attributes; this.call('climate', 'set_temperature', { entity_id: x, temperature: Math.max(A.min_temp || 5, A.temperature - d) }); })); }
      else if (h === 'back') { this.call('scene', 'turn_on', { entity_id: 'scene.heizung_vorher' }); this._hp = {}; }
    });
    this.root.appendChild(o); this.heatDraw();
  }
  heatDraw() {
    const o = this._ho; if (!o) return; const H = this.c.heating, f = (v) => v == null ? '–' : Number(v).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    let n = 0, sum = 0, cnt = 0;
    const rows = H.rooms.map(r => { const s = this.s(r.entity); if (!s) return ''; const A = s.attributes, off = s.state === 'off' || s.state === 'unavailable', heat = A.hvac_action === 'heating', win = (r.windows || []).some(w => (this.s(w) || {}).state === 'on'), tg = this._hp[r.entity] ?? A.temperature;
      if (this._hp[r.entity] === A.temperature) delete this._hp[r.entity]; if (heat) n++; if (A.current_temperature != null) { sum += A.current_temperature; cnt++; }
      return `<div class="hr ${heat ? 'on' : ''} ${win ? 'win' : ''}"><div class="hn2" data-h="r" data-p="${P_esc(r.path || '')}"><b>${P_esc(r.name)}</b><span>${win ? `${P_icon('mdi:window-open-variant', 13)}Fenster offen` : off ? 'aus' : heat ? `${P_icon('mdi:fire', 13)}heizt` : 'Temperatur erreicht'}</span></div><div class="hi2">${f(A.current_temperature)}°</div>
        <div class="hc"><button data-h="m" data-e="${r.entity}" ${off ? 'disabled' : ''}>${P_icon('mdi:minus', 18)}</button><em>${f(tg)}°</em><button data-h="p" data-e="${r.entity}" ${off ? 'disabled' : ''}>${P_icon('mdi:plus', 18)}</button></div></div>`; }).join('');
    o.querySelector('.ms').innerHTML = `<div class="mh"><span></span><b>Heizung</b><span></span><button data-h="x">${P_icon('mdi:close', 20)}</button></div>
      <div class="hs">${n ? `${P_icon('mdi:fire', 16)}${n} von ${H.rooms.length} Räumen heizen` : 'Kein Raum heizt gerade'}${cnt ? ` · Ø ${f(sum / cnt)} °C` : ''}</div>${rows}
      <div class="hbt"><button data-h="eco">${P_icon('mdi:thermometer-minus', 18)}Alle −${H.eco || 1} °C</button>${this.s('scene.heizung_vorher') ? `<button data-h="back">${P_icon('mdi:restore', 18)}Alle zurück</button>` : ''}</div>`;
  }
  month() {
    const n = new Date(); this._mv = [n.getFullYear(), n.getMonth()]; this._msel = n.toDateString(); this._mc = {};
    const o = document.createElement('div'); o.className = 'cfm mo'; o.innerHTML = '<div class="ms"></div>'; this._mo = o;
    o.addEventListener('click', (ev) => {
      const t = ev.target.closest('[data-m]'); if (ev.target === o || (t && t.dataset.m === 'x')) { o.remove(); this._mo = null; return; } if (!t) return;
      const m = t.dataset.m; if (m === 'p' || m === 'n') { const [y, mo] = this._mv, d = new Date(y, mo + (m === 'n' ? 1 : -1), 1); this._mv = [d.getFullYear(), d.getMonth()]; }
      else if (m === 'd') this._msel = t.dataset.d; else if (m === 'a') { const d = new Date(this._msel), p = (v) => String(v).padStart(2, '0'); this.calForm(`${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`); return; }
      this.monthDraw();
    });
    this.root.appendChild(o); this.monthDraw();
  }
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
  waste() {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const parse = (v) => { if (!v) return null; const m = String(v).match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/); const d = m ? new Date(+m[3], +m[2] - 1, +m[1]) : new Date(v); return isNaN(d) ? null : d; };
    const COL = { 'mdi:trash-can': ['#454b55', '#2a2e35'], 'mdi:recycle': ['#e9b80c', '#f5cd2e'], 'mdi:leaf': ['#6b4a2b', '#4f8a3c'], 'mdi:package-variant': ['#2c6fc9', '#3f86e0'] };
    const items = this.c.waste.map(w => { const s = this.s(w.entity), d = parse(s && s.state); return { ...w, d, days: d ? Math.round((d - today) / 864e5) : null }; })
      .sort((a, b) => (a.days ?? 999) - (b.days ?? 999));
    if (this.c.waste_style === 'compact') {
      const img = (w) => { const [col, lid] = w.color ? [w.color, w.lid || w.color] : COL[w.icon] || COL['mdi:trash-can']; return w.image ? `<img src="${P_esc(this._hass.hassUrl ? this._hass.hassUrl(w.image) : w.image)}" alt="">` : this.bin(col, lid); };
      const soon = items.filter(w => w.days != null && w.days <= this.c.waste_days), day = (w) => w.days == null ? '–' : w.days === 0 ? 'heute' : w.days === 1 ? 'morgen' : w.d.toLocaleDateString('de-DE', { weekday: 'short' }) + ' ' + w.d.getDate() + '.';
      return `<div class="t full wc"><div class="h">${P_icon('mdi:calendar-month', 14)}Müllabfuhr</div>${soon.map(w => `<div class="soon" data-act="more" data-e="${w.entity}">${img(w)}<div><b>${w.days === 0 ? 'Heute' : 'Morgen'}: ${P_esc(w.name)}</b><span>${w.days === 0 ? 'wird heute abgeholt' : 'heute Abend rausstellen'}</span></div></div>`).join('')}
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
