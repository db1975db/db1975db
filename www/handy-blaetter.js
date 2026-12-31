// Handy-Blätter – Fenster der Handy-Karte: Termin anlegen, Monatskalender, Heizung, Rollläden, „Haus heute“ und Haus-Kosten (Strom/Gas/Wasser), Kopfzeile mit Klartext-Kacheln und Nachrichten (v1.18.2: Lichtknopf-Symbol mittig; v1.18.1: Fotokacheln ohne hellen Rand unten, ohne Pfeil, „heizt“ höher; v1.18.0: Etagen-Kacheln mit Raumfotos aus den Bereichen; v1.17.1: Etagen-Kacheln enden über der unteren Leiste; v1.17.0: Etagen-Ansicht auf Tablet/iPad quer füllt den Bildschirm ohne Freiflächen; v1.16.0: Schoner-Preisdiagramm zeigt ab Verfügbarkeit auch die Preise für morgen; v1.15.6: Strom in Haus-Kosten optional direkt von Tibber über costs.power)
// Wird per Object.assign in HandyCard.prototype gemischt; P = Hilfsfunktionen aus handy-card.js
window.HandyBlaetter = function (P) {
  const { P_esc, P_icon } = P;
  const CSS = `.rtx{display:none}@media (min-width:1000px){.hello.hx:has(.qp>.hpc:only-child){grid-template-columns:1fr auto 1fr}.hello.hx .qp:has(>.hpc:only-child){justify-self:center;width:auto}.hello.hx:has(.qp>.hpc:only-child) .mn{justify-self:end}.qbg{background:var(--p-card);border:1px solid var(--p-line);border-radius:20px;padding:8px 10px;box-sizing:border-box}.qbg .ibg{display:flex;justify-content:space-between;align-items:center;gap:4px;width:100%}.qbg .rbd{background:none;border:none;box-shadow:none;padding:4px;border-radius:14px}.qbg .rbd:active{background:rgba(255,255,255,.08)}.qbg .rbd .ri,.qbg .rbd .ri svg{width:46px;height:46px}.qbg .rbd .bb{top:-5px;right:-6px}}.wxm{margin-top:6px}.wxm svg *{animation:none!important}.wxd{display:grid;border-radius:12px;background:rgba(0,0,0,.16);padding:4px 6px}.wxd{grid-template-columns:repeat(4,1fr)}.wxd>div{display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:3px;min-width:0;padding:0 2px}.wxd>div+div{border-left:1px solid rgba(255,255,255,.1)}.wxd svg{width:28px;height:28px;grid-row:span 2}.wxd span{font-size:11px;font-weight:650;white-space:nowrap;overflow:hidden}.wxd span em{font-style:normal;font-weight:600;color:#9fd3ff;margin-left:3px}.wxd b{font-size:12.5px;font-weight:700;white-space:nowrap}.wxd b i{font-style:normal;font-weight:500;opacity:.65;margin-left:3px}@media (min-width:1000px){.hx .qp:has(.ibg) .ppl.hpc{display:none}.qpc .ppl.hpc{display:flex;gap:8px;width:100%}.qpc .hpc .pp{flex:1 1 0;min-width:0;padding-right:10px}.qpc .hpc .pp .n,.qpc .hpc .pp .s,.qpc .hpc .pp .s u{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}@media all{.rbd.mob{display:flex}.rbd[data-act=lsheet]{order:1}.rbd[data-act=heat]{order:2}.rbd[data-act=cov]{order:3}.rbd[data-act=report]{order:4}.rbd[data-act=month]{order:5}.rbd[data-act=bell]{order:6}.ibg:has(.rbd) .rbd{padding:5px}.ibg:has(.rbd) .rbd b{display:none}}.rbd{flex:none;display:flex;align-items:center;gap:9px;font:inherit;color:var(--p-fg);cursor:pointer;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid var(--p-line);border-radius:18px;padding:5px 14px 5px 5px;box-shadow:0 2px 8px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.06)}.rbd.io{padding:5px}.rbd .ri{position:relative;display:block;width:40px;height:40px;flex:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}.rbd svg{display:block}.rbd b{font-size:16px;font-weight:700;white-space:nowrap;letter-spacing:-.01em}.rbd .bb{position:absolute;top:-6px;right:-7px;min-width:20px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;background:#ff3b30;color:#fff;font:700 12px/20px system-ui,sans-serif;font-style:normal;text-align:center;border:2px solid var(--p-bg,#0b0f17);box-shadow:0 1px 3px rgba(0,0,0,.4)}.rbd .bb.ok{background:#34c759}@media (max-width:999px){.ibg:has(.rbd){display:flex;justify-content:space-between}.rbd{flex:0 1 auto;min-width:0}.rbd b{font-size:15px}}.ibg{display:flex;gap:8px;min-width:0;margin-left:auto;align-items:center}.bdg{flex:none;display:flex;align-items:center;gap:8px;font:inherit;color:var(--p-fg);cursor:pointer;background:linear-gradient(135deg,color-mix(in srgb,var(--bc) 16%,var(--p-card)),var(--p-card) 75%);border:1px solid color-mix(in srgb,var(--bc) 40%,var(--p-line));border-radius:999px;padding:5px 14px 5px 5px}.bdg i{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:color-mix(in srgb,var(--bc) 24%,transparent);color:var(--bc);font-style:normal}.bdg b{font-size:15px;font-weight:700;white-space:nowrap}.bdg.nul{padding-right:5px}.bdg.nul b{display:none}.hx>.qp:has(.ibg){width:100%;justify-self:stretch}.qp:has(.ibg){flex-wrap:wrap}@media (max-width:999px){.ibg{width:100%;margin:0;display:flex;gap:8px}.bdg{flex:1 1 auto;justify-content:center;gap:6px;padding:4px 10px 4px 4px}.bdg i{width:30px;height:30px}.bdg b{font-size:14px;overflow:hidden;text-overflow:ellipsis}.bdg.nul{padding-right:4px}}@media (min-width:1000px){.qp:has(.ibg){flex-wrap:nowrap}.qp:has(.ibg) .hpc .pp{min-width:140px;padding-right:18px}}.hello.hx:has(>.ib){grid-template-areas:"g m" "q q" "b b"}.hx>.ib{grid-area:b}.ib{display:flex;gap:8px;min-width:0;overflow-x:auto;scrollbar-width:none;margin:0 -2px;padding:0 2px}.ib::-webkit-scrollbar{display:none}.ibp{flex:none;display:flex;align-items:center;gap:7px;min-width:0;font:inherit;color:var(--p-fg);background:var(--p-card);border:1px solid var(--p-line);border-radius:999px;padding:7px 11px 7px 9px;cursor:pointer}.ibp[data-act=month]{order:1}.ibp>ha-icon,.ibp>svg{color:var(--tc);flex:none}.ibp span{display:flex;align-items:baseline;gap:6px;min-width:0;white-space:nowrap;overflow:hidden}.ibp s,.ibp b,.ibp em{display:none}.ibp q{quotes:none;font-size:13px;font-weight:650;max-width:150px;overflow:hidden;text-overflow:ellipsis}.ibp.on q{color:var(--tc)}@media (min-width:1000px){.hello.hx:has(>.ib){grid-template-areas:"g q m" "b b b"}.ibp[data-act=month]{order:0}.ibp{flex:1 1 0;border-radius:12px;padding:8px 12px}.ibp s{display:block;flex:none;text-decoration:none;font-size:12px;color:var(--p-fg2)}.ibp b{display:block;flex:none;max-width:62%;font-size:14px;overflow:hidden;text-overflow:ellipsis}.ibp.on b{color:var(--tc)}.ibp q{display:none}.ibp em{display:block;flex:0 100 auto;min-width:0;font-style:normal;font-size:12px;color:var(--p-fg2);overflow:hidden;text-overflow:ellipsis}.ibp span{flex:1}}.qt s{text-decoration:none;font-size:10.5px;color:var(--p-fg2)}.qt em{font-style:normal;font-size:10.5px;color:var(--p-fg2);overflow:hidden;text-overflow:ellipsis}.qt.tx b{color:var(--p-fg);display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.qt.tx.on b{color:var(--tc)}.qp .ppl.hpc{display:flex;gap:6px;flex:none;width:auto}.hpc .pp{flex:none;flex-direction:row;gap:9px;padding:7px 14px 7px 8px;border-radius:16px;background:var(--p-card);border:1px solid var(--p-line)}.hpc .av{width:42px;height:42px;font-size:17px}.hpc .av i{display:none}.hpc .pp .n{font-size:14.5px;line-height:1.15}.hpc .pp .s{font-size:12px;line-height:1.25;color:var(--p-fg)}.hpc .pp.home .s{color:var(--p-ok)}.hpc .pp .s u{display:block;text-decoration:none;font-size:10.5px;color:var(--p-fg2)}@media(max-width:999px){.qp .ppl.hpc{width:100%}.hpc .pp{flex:1 1 0;min-width:0;padding-right:10px}.hpc .pp .n,.hpc .pp .s,.hpc .pp .s u{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}.qp:has(.hpc){display:flex;gap:10px;align-items:center;min-width:0}.nw{flex:1;min-width:0;overflow:hidden;white-space:nowrap;border-radius:12px;background:var(--p-card);border:1px solid var(--p-line);padding:8px 0;font-size:13px;color:var(--p-fg2);-webkit-mask:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 12px),transparent)}.nw>span{display:inline-block;padding-left:100%;animation:nwr 60s linear infinite}.nw b{color:#ff6b5e;margin-right:8px}.nw i{opacity:.45;margin:0 14px;font-style:normal}@keyframes nwr{to{transform:translateX(-100%)}}.cfm label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:650;color:var(--p-fg2)}.cfm input,.cfm select{font:inherit;font-size:16px;color:var(--p-fg);background:rgba(255,255,255,.06);border:1px solid var(--p-line);border-radius:12px;padding:10px 12px;width:100%;box-sizing:border-box;min-height:44px}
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
.rp .ms{max-width:560px;padding:14px}.rp .rh{display:grid;grid-template-columns:1fr 40px;align-items:center;margin-bottom:10px}.rp .rh b{display:block;font-size:19px}.rp .rh span{font-size:12px;color:var(--p-fg2)}
.rp .rc{border-radius:18px;background:rgba(255,255,255,.045);padding:12px 13px;margin-bottom:10px}.rp .rt{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--p-fg2);text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px}
.rp .hero{background:linear-gradient(140deg,#1d3a66,#142238);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:end}.rp .hv{font-size:38px;font-weight:800;line-height:1;letter-spacing:-.02em}.rp .hd{font-size:13px;margin-top:6px;color:#c9d6ea}.rp .hd b{color:#fff}.rp .up{color:#ff9b8f}.rp .dn{color:#7fe3b4}
.rp .sp{display:flex;align-items:flex-end;gap:4px;height:58px}.rp .sp i{width:12px;border-radius:3px 3px 1px 1px;background:rgba(255,255,255,.28)}.rp .sp i:last-child{background:#ffc23d}.rp .spl{display:flex;justify-content:space-between;font-size:10px;color:#9fb0c8;margin-top:3px}
.rp .hm{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;color:#c9d6ea;border-top:1px solid rgba(255,255,255,.1);padding-top:8px}.rp .hm b{color:#fff}
.rp .bar{display:flex;height:14px;border-radius:7px;overflow:hidden;background:rgba(255,255,255,.08);margin:2px 0 8px}.rp .bar i{display:block}.rp .lg{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;font-size:12.5px}.rp .lg span{white-space:nowrap}.rp .lg span{display:flex;align-items:center;gap:6px;cursor:pointer}.rp .lg u{width:9px;height:9px;border-radius:3px;flex:none}.rp .lg b{margin-left:auto;font-variant-numeric:tabular-nums}
.rp .two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}.rp .two .rc{margin:0}.rp .big{font-size:22px;font-weight:800}.rp .sm{font-size:12px;color:var(--p-fg2);margin-top:2px}
.rp .rv{border:1px solid var(--rc);background:color-mix(in srgb,var(--rc) 10%,transparent)}.rp .rv .vt{font-size:17px;font-weight:750;color:var(--rc)}.rp .rv p{margin:4px 0 8px;font-size:13.5px;line-height:1.4}
.rp .pt{display:flex;align-items:flex-end;gap:2px;height:44px}.rp .pt i{flex:1;border-radius:2px 2px 0 0;background:rgba(255,255,255,.18)}.rp .pt i.b{background:var(--rc)}.rp .pt i.n{outline:2px solid #fff;outline-offset:-1px}.rp .ptl{display:flex;justify-content:space-between;font-size:10px;color:var(--p-fg2);margin-top:3px}
.rp .now{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center}.rp .now div{cursor:pointer}.rp .now b{display:block;font-size:16px;font-variant-numeric:tabular-nums}.rp .now span{font-size:11px;color:var(--p-fg2)}
.ss .srp{display:flex;justify-content:center;gap:12px 44px;flex-wrap:wrap;margin-top:18px;padding-top:14px;border-top:1px solid rgba(255,255,255,.12)}.ss .srp div{display:flex;flex-direction:column;align-items:center;gap:2px}.ss .srp span{font-size:15px;color:#aeb6c4}.ss .srp b{font-size:30px;font-weight:700;font-variant-numeric:tabular-nums}.ss .srp em{font-style:normal;font-size:14px;color:#aeb6c4}
.ss .srv{display:flex;align-items:center;gap:10px;margin-top:14px;padding:9px 18px;border-radius:999px;font-size:18px;color:#e9edf3;background:color-mix(in srgb,var(--rc) 16%,transparent);border:1px solid color-mix(in srgb,var(--rc) 45%,transparent)}.ss .srv b{color:var(--rc)}.ss .srv ha-icon{color:var(--rc)}.hk{cursor:pointer}.hkh{display:flex;justify-content:space-between;align-items:center;gap:8px}.hkh span{font-size:12px;color:var(--p-fg2)}.hkv{display:flex;align-items:baseline;gap:2px;font-size:34px;font-weight:750;letter-spacing:-.02em;line-height:1.1;margin:4px 0 8px}.hkv small{font-size:18px;font-weight:600;color:var(--p-fg2)}.hkv em,.hkx{display:flex;align-items:center;gap:6px;font-style:normal;font-size:12px;font-weight:600;color:var(--p-fg2);letter-spacing:0}.hkv em{margin-left:auto}.hkv em u,.hkx u{width:8px;height:8px;border-radius:50%;background:#7d8594;flex:none}.hkv em u,.hkx.on u{background:#3ddc97;box-shadow:0 0 0 3px rgba(61,220,151,.22)}.hkb{display:flex;gap:2px;height:10px;border-radius:5px;overflow:hidden;background:rgba(255,255,255,.08)}.hkb i{display:block;min-width:3px}.hkl{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:8px;font-size:12.5px;color:var(--p-fg2)}.hkl span{display:flex;align-items:center;gap:5px;white-space:nowrap}.hkl b{color:var(--p-fg);font-variant-numeric:tabular-nums}.hkl u{width:9px;height:9px;border-radius:3px;flex:none}.hkw{display:flex;align-items:center;gap:9px;margin-top:9px;padding:9px 11px;border-radius:12px;font-size:13px;line-height:1.35;background:rgba(255,80,70,.12);border:1px solid rgba(255,90,80,.45)}.hkw b{color:#ff9b8f}.hkw>svg,.hkw>ha-icon{flex:none;color:#ff9b8f}.hkw.o{background:rgba(255,170,40,.1);border-color:rgba(255,170,40,.45)}.hkw.o b,.hkw.o>svg,.hkw.o>ha-icon{color:#ffc46b}.rp.hkw0 .ms{max-width:720px}.rp .hkw{margin:0 0 10px}.rp .hkhero{background:linear-gradient(140deg,#262b38,#181c26)}.hkt{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;margin-bottom:10px}.hkt span{font-size:12.5px;color:var(--p-fg2)}.hkt b{color:var(--p-fg)}.hkt .hv2{font-size:24px;font-weight:750;line-height:1.15}.hk3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:10px}.hk3 .rc{margin:0}.hkm .big{cursor:pointer}.hkm .sm{min-height:15px}.hkr{display:flex;justify-content:space-between;flex-wrap:wrap;gap:2px 8px;font-size:12px;color:var(--p-fg2);border-top:1px solid rgba(255,255,255,.08);margin-top:8px;padding-top:7px}.hkr b{color:var(--p-fg)}.hkr span{cursor:pointer}.hkx{margin-top:6px;font-weight:500;cursor:pointer}.hkd{color:#f5b301;font-weight:650}@media(max-width:640px){.hk3{grid-template-columns:1fr}.hkm{display:grid;grid-template-columns:1fr auto;column-gap:10px}.hkm .rt,.hkm .hkr,.hkm .hkx{grid-column:1/-1}.hkm .big{grid-row:2;font-size:20px}.hkm .sm{grid-row:2;align-self:center;text-align:right}}.hkg{display:flex;align-items:flex-end;gap:8px;height:150px;padding-top:4px}.hkc{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;min-width:0}.hkc em{font-style:normal;font-size:11px;color:var(--p-fg2);margin-bottom:3px;font-variant-numeric:tabular-nums}.hks{width:100%;max-width:38px;display:flex;flex-direction:column;gap:2px;border-radius:4px 4px 0 0;overflow:hidden}.hks i{display:block;min-height:2px}.hkc span{font-size:11px;color:var(--p-fg2);margin-top:4px}.hkc.td span,.hkc.td em{color:var(--p-fg);font-weight:700}.hkc:not(.td) .hks{opacity:.82}.hka{display:grid;grid-template-columns:1.1fr 1.3fr 1.5fr 1fr;gap:6px;align-items:center;font-size:13px;padding:5px 0}.hka+.hka{border-top:1px solid rgba(255,255,255,.07)}.hka span:first-child{display:flex;align-items:center;gap:6px;font-weight:650}.hka u{width:9px;height:9px;border-radius:3px}.hka span{color:var(--p-fg2)}.hka b{color:var(--p-fg)}.hka .up{color:#ff9b8f;text-align:right}.hka .dn{color:#7fe3b4;text-align:right}@media(max-width:640px){.hka{grid-template-columns:1fr 1fr;font-size:12.5px}}`;
  // v1.17.0: Etagen-Ansicht (handy-floor) auf breiten Bildschirmen (Tablet/iPad quer) ohne Freiflächen – Kacheln füllen die ganze Höhe, Reihen werden gleichmäßig aufgeteilt und gestreckt
  const FLCSS = `@media (min-width:1000px){.wrap.fl,.wrap.fl.hasnav{max-width:none;height:100vh;box-sizing:border-box;padding:14px 16px 92px;gap:14px;align-content:stretch}.fl .rm,.fl .gi{padding:20px 22px;min-height:0;gap:6px}.fl .rm .ic,.fl .gi .ic{width:58px!important;height:58px!important;border-radius:18px!important}.fl .rm .ic ha-icon,.fl .gi .ic ha-icon{--mdc-icon-size:32px!important}.fl .rm .tmp{font-size:46px}.fl .rm .tmp small{font-size:22px}.fl .rm .nm,.fl .gi .nm{font-size:25px!important;margin-top:6px}.fl .rm .nm ha-icon{--mdc-icon-size:24px!important}.fl .rm .inf{font-size:18px;gap:12px}.fl .rm .inf ha-icon{--mdc-icon-size:19px!important}.fl .rm .bdg{font-size:15px;padding:4px 11px;border-radius:10px}.fl .rm .bdg ha-icon{--mdc-icon-size:16px!important}.fl .rm .lb2{width:66px;height:66px}.fl .rm .lb2 ha-icon{--mdc-icon-size:32px!important;width:32px!important;height:32px!important}.fl .gi .v{font-size:30px!important;font-weight:700;margin-top:auto}.fl .gi .s{font-size:18px}.fl .ph{background:linear-gradient(to top,rgba(8,11,18,.94) 0%,rgba(8,11,18,.62) 38%,rgba(8,11,18,.12) 70%,rgba(8,11,18,.3) 100%),var(--pic) center/cover no-repeat,#1c2333!important;background-origin:border-box!important;border-color:rgba(255,255,255,.1)!important;padding:16px 18px!important;justify-content:flex-start!important;gap:4px!important}.fl .ph .nm ha-icon{display:none!important}.fl .ph .ic{display:none!important}.fl .ph .tp{flex-direction:column;align-items:flex-end;gap:2px}.fl .ph .bt2{margin-top:6px!important}.fl .ph .tmp{font-size:44px;line-height:1;text-shadow:0 2px 10px rgba(0,0,0,.6)}.fl .ph .nm{margin-top:auto!important;font-size:24px!important;text-shadow:0 2px 8px rgba(0,0,0,.6)}.fl .ph .inf{color:#d3dbe8}.fl .ph .bdg.heat{background:#f7a35c;color:#2a1405;font-size:13px;padding:4px 10px;order:2}.fl .ph .bdg.bad{background:rgba(120,200,255,.22);color:#9ad8ff}.fl .ph .lb2{width:54px;height:54px;background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border-color:rgba(255,255,255,.28);color:#fff}.fl .ph.lit{box-shadow:0 0 0 2px rgb(var(--lc)),0 0 26px rgba(var(--lc),.45)}.fl .ph.lit .lb2{background:rgb(var(--lc));color:#2a1a05;border-color:transparent}.fl .gi.ph .v{margin-top:4px!important}.fl .gi.ph .s{color:#cfd7e4}}`;
  const HF = customElements.get('handy-floor');
  if (HF && !HF.prototype._fl) {
    // v1.18.0: Raumfotos aus den Bereichen (hass.areas) als Kachelhintergrund – Raum über `area`, sonst gleicher Name; Garten-Kacheln: Pool → Bereich pool, sonst garden; `picture:` übersteuert
    HF.prototype.flPic = function (w) {
      const H = this._hass || {}, AR = H.areas || {}, A = Object.values(AR), byI = i => (AR[i] || {}).picture, byN = n => (A.find(a => a.name === n) || {}).picture, c = this.c;
      const set = (t, p) => { if (p) { t.classList.add('ph'); t.style.setProperty('--pic', `url("${p}")`); } else t.classList.remove('ph'); };
      w.querySelectorAll('.rm').forEach((t, i) => { const r = (c.rooms || [])[i] || {}; set(t, r.picture || (r.area ? byI(r.area) : byN(r.name))); const hb = t.querySelector('.bt2 .bdg.heat'), tp = t.querySelector('.tp'); if (hb && tp && t.classList.contains('ph')) tp.appendChild(hb); });
      w.querySelectorAll('.gi').forEach((t, i) => { const g = (c.garden || [])[i] || {}; set(t, g.picture || byI(g.area || (g.type === 'pool' ? 'pool' : 'garden')) || byN(g.name)); });
    };
    const r0 = HF.prototype.render; HF.prototype._fl = 1;
    HF.prototype.render = function () { r0.call(this); this.flFit(); };
    HF.prototype.flFit = function () {
      const w = this.root && this.root.getElementById('w'); if (!w) return;
      if (!this._flr) { this._flr = 1; window.addEventListener('resize', () => this.flFit()); }
      if (!this.root.getElementById('flcss')) { const st = document.createElement('style'); st.id = 'flcss'; st.textContent = FLCSS; this.root.appendChild(st); }
      const T = [...w.querySelectorAll('.rm,.gi')], on = window.innerWidth >= 1000 && window.innerWidth > window.innerHeight && T.length > 1;
      w.classList.toggle('fl', on); if (!on) { w.style.gridTemplateColumns = w.style.gridTemplateRows = w.style.height = w.style.paddingBottom = ''; T.forEach(t => { t.style.gridColumn = ''; t.classList.remove('ph'); }); return; }
      this.flPic(w);
      const rows = T.length <= 4 ? 1 : T.length <= 8 ? 2 : 3, cnt = []; let left = T.length;
      for (let r = 0; r < rows; r++) { const k = Math.ceil(left / (rows - r)); cnt.push(k); left -= k; }
      const gcd = (a, b) => b ? gcd(b, a % b) : a, L = cnt.reduce((a, b) => a * b / gcd(a, b), 1); let i = 0;
      cnt.forEach(k => { for (let j = 0; j < k; j++) T[i++].style.gridColumn = `span ${L / k}`; });
      w.style.gridTemplateColumns = `repeat(${L},minmax(0,1fr))`; w.style.gridTemplateRows = `auto repeat(${rows},minmax(0,1fr))`;
      // v1.17.1: Höhe und Abstand zur unteren Leiste messen statt 100vh/92px (iPad: 100vh ist größer als der sichtbare Bereich)
      const H = window.innerHeight, nv = this.root.querySelector('.nav'), y0 = Math.max(0, w.getBoundingClientRect().top), nb = nv ? Math.max(0, H - nv.getBoundingClientRect().top) + 12 : 16;
      w.style.height = Math.max(300, H - y0) + 'px'; w.style.paddingBottom = nb + 'px';
    };
  }
  return {
  // Bildschirmschoner: Strompreis-Stufe relativ zum heutigen Tag (günstigste bis teuerste Stunde) und Tagesverlauf als Balken
  ssPrice(G, Rd) {
    const E = this.c.energy || {}, PS = this.s((this.c.price_chart || {}).entity || E.price), d0 = new Date(); d0.setHours(0, 0, 0, 0);
    const d1 = new Date(d0); d1.setDate(d1.getDate() + 1); const d2 = new Date(d1); d2.setDate(d2.getDate() + 1);
    const QA = ((PS || {}).attributes || {}).outlook_quarters, QS = QA && QA.prices && QA.start ? +new Date(QA.start) : 0, QM = ((QA || {}).minutes || 15) * 6e4;
    const PQ2 = QS ? QA.prices.map((v, i) => ({ t: new Date(QS + i * QM), v })).filter(h => h.v != null && h.t >= d0 && h.t < d2) : [], PQ = PQ2.filter(h => h.t < d1);
    const PH2 = PQ.length >= 48 ? PQ2 : (((PS || {}).attributes || {}).outlook_hours || []).map(h => ({ t: new Date(h.start), v: h.price_mean ?? h.price_median })).filter(h => h.v != null && h.t >= d0 && h.t < d2), isQ = PH2 === PQ2;
    const PH = PH2.filter(h => h.t < d1), PT = PH2.filter(h => h.t >= d1), two = PT.length >= (isQ ? 80 : 20); // morgen erst zeigen, wenn (fast) der ganze Tag da ist
    if (!PH.length) return {};
    const span = (A) => { const a = Math.min(...A.map(h => h.v)), b = Math.max(...A.map(h => h.v)); return [a, b, (x) => b - a < .01 ? .5 : (x - a) / (b - a)]; };
    const [, , rel] = span(PH), CH = two ? PH.concat(PT) : PH, [mn, mx, rc] = span(CH); // Stufe im Ring bleibt „für heute“, Diagramm-Farben über beide Tage
    const lvl = (x) => { const r = rel(x); return r <= .2 ? [G, 'sehr günstig'] : r <= .4 ? [G, 'günstig'] : r <= .6 ? ['#e9edf3', 'normal'] : r <= .8 ? ['#ffb27a', 'teuer'] : [Rd, 'sehr teuer']; };
    const GS = [[0, G], [.45, '#f4e285'], [.72, '#ffb27a'], [1, Rd]].map(([p, c]) => [p, [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16))]);
    const gc = (x) => { const r = Math.max(0, Math.min(1, rc(x))); let k = 1; while (k < GS.length - 1 && r > GS[k][0]) k++; const [p0, a] = GS[k - 1], [p1, b] = GS[k], u = (r - p0) / (p1 - p0); return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * u)).join(',')})`; }; // fließender Farbverlauf grün → gelb → orange → rot
    const f0 = (x) => Number(x).toLocaleString('de-DE', { maximumFractionDigits: 0 }), nH = new Date().getHours(), pN = parseFloat((this.s(E.price) || {}).state), nS = Date.now(), cur = (h) => isQ ? nS >= +h.t && nS < +h.t + QM : +h.t >= +d0 && +h.t < +d1 && h.t.getHours() === nH, past = (h) => isQ ? +h.t + QM <= nS : +h.t < +d1 && h.t.getHours() < nH;
    const bar = (h) => `<i class="${cur(h) ? 'n' : past(h) ? 'p' : ''}" style="height:${(18 + rc(h.v) * 82).toFixed(0)}%;background:${gc(h.v)}">${cur(h) ? `<b>${f0(isNaN(pN) ? h.v : pN)} ct</b>` : ''}</i>`;
    const CSS2 = `.ss .pcb{margin-top:26px}.ss .pcb i{position:relative}.ss .pcb i.n{opacity:1;outline:3px solid #ff3b3b;outline-offset:2px;box-shadow:0 0 14px rgba(255,59,59,.7)}.ss .pcb i.n b{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);margin-bottom:7px;font-size:18px;font-weight:800;color:#ff6b6b;white-space:nowrap}.ss .pcb.q{gap:1px}.ss .pcb.q i{border-radius:2px 2px 0 0}.ss .pcb.q i.n{outline-width:3px;outline-offset:1px;z-index:1}.ss .pcb.d2 i{border-radius:1px 1px 0 0}.ss .pcb.d2 i.n{outline-width:2px}.ss .pcb .md{flex:none;width:2px;align-self:stretch;margin:-22px 4px 0;background:rgba(255,255,255,.4);border-radius:1px}.ss .pcl2{position:relative;height:36px;margin-top:4px;font-size:14px;color:#7c8696}.ss .pcl2 span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}.ss .pcl2 span:first-child{transform:none}.ss .pcl2 span.e{transform:translateX(-100%)}.ss .pcl2 em{position:absolute;top:18px;font-style:normal;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#aeb6c4;transform:translateX(-50%)}`;
    const ax = two ? `<div class="pcl2">${['0', '6', '12', '18'].map((l, i) => `<span style="left:${i * 12.5}%">${l}</span>`).join('')}${['0', '6', '12', '18'].map((l, i) => `<span style="left:calc(50% + ${i * 12.5}%)">${l}</span>`).join('')}<span class="e" style="left:100%">24 Uhr</span><em style="left:25%">heute</em><em style="left:75%">morgen</em></div>` : `<div class="pcl"><span>0</span><span>6</span><span>12</span><span>18</span><span>24 Uhr</span></div>`;
    const html = PH.length < 12 ? '' : `<div class="pc"><style>${CSS2}</style><div class="pch"><span>${P_icon('mdi:chart-bar', 16)}Strompreis heute${two ? ' + morgen' : ''}${isQ ? ' · je ¼ Std.' : ''}</span><em>${f0(mn)}–${f0(mx)} ct</em></div><div class="pcb${isQ ? ' q' : ''}${two ? ' d2' : ''}">${PH.map(bar).join('')}${two ? `<s class="md"></s>${PT.map(bar).join('')}` : ''}</div>${ax}</div>`;
    return { lvl, html };
  },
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
      else if (h === 'lt' && !/hwr_steckdose/.test(e)) this.call('homeassistant', 'toggle', { entity_id: e });
      else if (h === 'loff') this.call('homeassistant', 'turn_off', { entity_id: e.split(',').filter(x => !/hwr_steckdose/.test(x)) });
      else if (h === 'back') { this.call('scene', 'turn_on', { entity_id: 'scene.heizung_vorher' }); this._hp = {}; }
    });
    this.root.appendChild(o); this.heatDraw();
  },
  heatDraw() {
    const o = this._ho; if (!o) return; this._hp = this._hp || {}; if (this._hm === 'c') return this.covDraw(o); if (this._hm === 'l') return this.lightDraw(o); const H = this.c.heating, f = (v) => v == null ? '–' : Number(v).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    let n = 0, sum = 0, cnt = 0;
    const rows = H.rooms.map(r => { const s = this.s(r.entity); if (!s) return ''; const A = s.attributes, off = s.state === 'off' || s.state === 'unavailable', heat = A.hvac_action === 'heating', win = (r.windows || []).some(w => (this.s(w) || {}).state === 'on'), tg = this._hp[r.entity] ?? A.temperature;
      if (this._hp[r.entity] === A.temperature) delete this._hp[r.entity]; if (heat) n++; if (A.current_temperature != null) { sum += A.current_temperature; cnt++; }
      return `<div class="hr ${heat ? 'on' : ''} ${win ? 'win' : ''}"><div class="hn2" data-h="r" data-p="${P_esc(r.path || '')}"><b>${P_esc(r.name)}</b><span>${win ? `${P_icon('mdi:window-open-variant', 13)}Fenster offen` : off ? 'aus' : heat ? `${P_icon('mdi:fire', 13)}heizt` : 'Temperatur erreicht'}</span></div><div class="hi2">${f(A.current_temperature)}°</div>
        <div class="hc"><button data-h="m" data-e="${r.entity}" ${off ? 'disabled' : ''}>${P_icon('mdi:minus', 18)}</button><em>${f(tg)}°</em><button data-h="p" data-e="${r.entity}" ${off ? 'disabled' : ''}>${P_icon('mdi:plus', 18)}</button></div></div>`; }).join('');
    o.querySelector('.ms').innerHTML = `${this.tabs('h')}
      <div class="hs">${n ? `${P_icon('mdi:fire', 16)}${n} von ${H.rooms.length} Räumen heizen` : 'Kein Raum heizt gerade'}${cnt ? ` · Ø ${f(sum / cnt)} °C` : ''}</div>${rows}
      <div class="hbt"><button data-h="eco">${P_icon('mdi:thermometer-minus', 18)}Alle −${H.eco || 1} °C</button>${this.s('scene.heizung_vorher') ? `<button data-h="back">${P_icon('mdi:restore', 18)}Alle zurück</button>` : ''}</div>`;
  },
  tabs(m) { return `<div class="mh"><span></span><b>${m === 'h' ? 'Heizung' : m === 'l' ? 'Licht' : 'Rollläden'}</b><span></span><button data-h="x">${P_icon('mdi:close', 20)}</button></div>`; },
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
  // Licht-Fenster (Badge auf dem iPhone): alle Innenlichter aus `lights`, einzeln schalten oder alle aus; FRITZ!Box-Steckdose fest gesperrt
  lightDraw(o) {
    const L = (this.c.lights || []).filter(e => !/hwr_steckdose/.test(e) && this.s(e)), on = L.filter(e => this.s(e).state === 'on'), off = L.filter(e => this.s(e).state !== 'on');
    const row = (e) => { const s = this.s(e), is = s.state === 'on', na = s.state === 'unavailable';
      return `<div class="cr"><div class="cn"><b>${P_esc((this.c.light_names || {})[e] || s.attributes.friendly_name || e)}</b><span>${na ? 'nicht erreichbar' : is ? 'an' : 'aus'}</span></div><div class="cb2"><button data-h="lt" data-e="${e}" ${na ? 'disabled' : ''} style="${is ? 'background:#ffc23d;color:#1c1c1e' : ''}">${P_icon(is ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline', 18)}</button></div></div>`; };
    o.querySelector('.ms').innerHTML = `${this.tabs('l')}<div class="hs">${on.length ? `${P_icon('mdi:lightbulb-on', 16)}${on.length} von ${L.length} Lichtern an` : 'Alle Lichter sind aus'}</div>
      ${on.length ? `<div class="hbt" style="margin:0 0 10px"><button data-h="loff" data-e="${on.join(',')}">${P_icon('mdi:lightbulb-group-off-outline', 18)}Alle aus</button></div><div class="dy">An</div>${on.map(row).join('')}` : ''}${off.length ? `<div class="dy">Aus</div>${off.map(row).join('')}` : ''}`;
  },
  // Haus-Kosten: Strom, Gas und Wasser (Kachel `costs` auf der Startseite + Fenster); Strom aus `costs.power` (Tibber: today/month/amount), sonst aus `report`; Gas/Wasser aus `costs`
  hkCalc() {
    if (!this._hass) return null; const c = this.c, K = c.costs || {}, R = c.report || {}, E = c.energy || {}, n = (e) => this.n(e), G = K.gas || {}, W = K.water || {}, B = K.budget || {}, PW = K.power || {};
    const F = (v, d) => v == null ? '–' : Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }), eur = (v) => F(v, 2) + ' €';
    const lp = (e) => { const v = parseFloat(((this.s(e) || {}).attributes || {}).last_period); return isNaN(v) ? null : v; };
    const now = new Date(), day0 = new Date(now); day0.setHours(0, 0, 0, 0); const ms0 = new Date(now.getFullYear(), now.getMonth(), 1), d7 = new Date(day0); d7.setDate(d7.getDate() - 7);
    const ids = [R.cost_today, G.meter, W.meter].filter(Boolean);
    if (this._hass.callWS && (!this._hkT || Date.now() - this._hkT > 6e5)) { this._hkT = Date.now();
      this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(Math.min(+ms0, +d7)).toISOString(), period: 'day', statistic_ids: ids, types: ['change'] }).then(r => { this._hkS = r || {}; this._k = null; try { if (this._ho) this.hkDraw(); else this.render(); } catch (e) { this.hkErr(e); } }, () => { this._hkT = 0; }); }
    const RS = this._hkS || {}, ch = (e, d) => { const x = (RS[e] || []).find(x => x.start === +d); return x && x.change != null ? x.change : null; };
    const M = [{ k: 'st', nm: 'Strom', ic: 'mdi:lightning-bolt', col: '#d28e05', t: n(PW.today) ?? n(R.cost_today), m: n(PW.month) ?? n(R.cost_month), y: lp(R.cost_today), d: (d) => ch(R.cost_today, d), e: PW.today || R.cost_today, em: PW.month || R.cost_month },
      { k: 'ga', nm: 'Gas', ic: 'mdi:fire', col: '#e24d8b', t: n(G.cost), m: n(G.month), y: null, yl: lp(G.amount) != null && G.price ? lp(G.amount) * G.price : null, d: (d) => { const v = ch(G.meter, d); return v != null && G.price ? v * G.price : null; }, e: G.cost, em: G.month, q: n(G.amount), u: 'm³', p: G.price, b: B.gas, fl: n(G.flow), fe: G.flow },
      { k: 'wa', nm: 'Wasser', ic: 'mdi:water', col: '#338ced', t: n(W.cost), m: n(W.month), y: null, d: (d) => { const v = ch(W.meter, d); return v != null && W.price ? v * W.price : null; }, e: W.cost, em: W.month, q: n(W.amount), u: W.amount_unit || 'l', p: W.price, b: B.water, fl: n(W.flow), fe: W.flow }];
    const yd = new Date(day0); yd.setDate(yd.getDate() - 1);
    M.forEach(x => { if (x.y == null) x.y = x.d(yd) ?? x.yl ?? null;
      // 7 Tage (heute = Live-Wert); Schnitt aus vollen Tagen ohne den ersten Messtag
      x.D7 = []; for (let k = 6; k >= 0; k--) { const d = new Date(day0); d.setDate(d.getDate() - k); x.D7.push(k ? x.d(d) : x.t); }
      const L = x.D7.slice(0, 6), f = L.findIndex(v => v != null), full = L.filter((v, i) => v != null && i > f); x.avg = full.length ? full.reduce((a, v) => a + v, 0) / full.length : null; x.avgN = full.length; });
    const sum = (a) => a.some(v => v != null) ? a.reduce((s, v) => s + (v || 0), 0) : null;
    const T = sum(M.map(x => x.t)), Y = M.every(x => x.y != null) ? sum(M.map(x => x.y)) : null, MT = sum(M.map(x => x.m));
    const dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(), el = (now.getDate() - 1) + (now.getHours() * 60 + now.getMinutes()) / 1440, fr = (now.getHours() * 60 + now.getMinutes()) / 1440;
    M.forEach(x => { const a = x.avg != null ? x.avg : x.t != null && fr > .4 ? x.t / fr : null; x.pr = x.m != null && a != null ? x.m + a * (dim - el) : null; });
    const PR = M.every(x => x.pr != null) ? sum(M.map(x => x.pr)) : null;
    const D7 = [0, 1, 2, 3, 4, 5, 6].map(i => M.map(x => x.D7[i])), m7 = Math.max(1, ...D7.map(a => a.reduce((s, v) => s + (v || 0), 0)));
    // Warnungen: Wasser läuft lange am Stück, Gas/Strom deutlich über üblich
    const wr = this.s(W.running), wMin = wr && wr.state === 'on' ? (now - new Date(wr.last_changed)) / 6e4 : 0, WN = [];
    if (wMin >= (W.alert_min || 45)) WN.push(['mdi:water-alert', `Wasser läuft seit ${Math.round(wMin)} Min.`, 'durchgehend – Leck oder Hahn offen?', 'r']);
    const g = M[1]; if (g.q != null && g.avg != null && g.avgN >= 3 && G.price && g.q > 2 && g.q > 1.6 * g.avg / G.price) WN.push(['mdi:fire-alert', `Gas heute deutlich höher`, `${F(g.q, 1)} m³ statt sonst ca. ${F(g.avg / G.price, 1)} m³ am Tag`, 'r']);
    const s = M[0]; if (s.t != null && s.avg != null && s.avgN >= 3 && s.t > 2 && s.t > 1.6 * s.avg) WN.push(['mdi:flash-alert', 'Strom heute deutlich höher', `${eur(s.t)} statt sonst ca. ${eur(s.avg)} am Tag`, 'o']);
    return { M, T, Y, MT, PR, D7, m7, F, eur, now, dim, WN, wMin, E, n, mon: now.toLocaleDateString('de-DE', { month: 'long' }) };
  },
  // Fehler der Haus-Kosten einmal pro Seite ins HA-Log schreiben (Karte läuft mit „Strom heute“ weiter)
  hkErr(e) { if (this._hkE) return; this._hkE = 1; try { this._hass.callService('system_log', 'write', { message: 'handy-card Haus-Kosten: ' + ((e && e.stack) || e), level: 'error', logger: 'handy_card.kosten' }); } catch (x) { /* egal */ } },
  // Blitz-Knopf: Haus-Kosten-Fenster, bei Fehler das alte Strom-Fenster
  hkOpen() { try { this.costWin(); } catch (e) { this.hkErr(e); if (this._hko) { this._hko.remove(); this._hko = null; } this.reportWin(); } },
  hkBar(M, T) { return T ? `<div class="hkb">${M.filter(x => x.t > 0).map(x => `<i style="flex:${x.t};background:${x.col}"></i>`).join('')}</div>` : '<div class="hkb"></div>'; },
  // Kachel auf der Startseite
  costs() {
    this.blCss(); const V = this.hkCalc(); if (!V) return ''; const { M, T, Y, F, eur, WN } = V, live = M.filter(x => x.fl > 0).map(x => x.nm);
    return `<div class="t full hk" data-act="costs"><div class="hkh"><div class="k">${P_icon('mdi:home-currency-usd', 14)}Haus-Kosten heute</div>${Y != null ? `<span>gestern ${eur(Y)}</span>` : ''}</div>
      <div class="hkv">${T != null ? F(T, 2) : '–'}<small> €</small>${live.length ? `<em><u></u>${live.join(' + ')} läuft</em>` : ''}</div>${this.hkBar(M, T)}
      <div class="hkl">${M.map(x => `<span><u style="background:${x.col}"></u>${x.nm} <b>${x.t != null ? eur(x.t) : '–'}</b></span>`).join('')}</div>
      ${WN.map(w => `<div class="hkw ${w[3]}">${P_icon(w[0], 16)}<span><b>${w[1]}</b> ${w[2]}</span></div>`).join('')}</div>`;
  },
  // Fenster „Haus-Kosten“
  costWin() {
    this.blCss(); const o = document.createElement('div'); o.className = 'cfm mo rp hkw0'; o.innerHTML = '<div class="ms"></div>'; this._hko = o;
    o.addEventListener('click', (ev) => { const t = ev.target.closest('[data-r]'), m = ev.target.closest('[data-hm]'); if (ev.target.closest('[data-sd]')) { o.remove(); this._hko = null; clearInterval(this._hT); this.reportWin(); return; } if (m) { this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: m.dataset.hm } })); return; } if (ev.target === o || t) { o.remove(); this._hko = null; clearInterval(this._hT); } });
    this.root.appendChild(o); this.hkDraw(); clearInterval(this._hT); this._hT = setInterval(() => { try { this.hkDraw(); } catch (e) { this.hkErr(e); } }, 15000);
  },
  hkDraw() {
    const o = this._hko; if (!o) return; const V = this.hkCalc(); if (!V) return; const { M, T, Y, MT, PR, D7, m7, F, eur, now, WN, E, n, mon } = V;
    const mo = (e) => e ? `data-hm="${e}"` : '', wd = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    const liveTxt = (x) => { if (x.k === 'st') { const h = n(E.home), p = n(E.pv); return [h > 0, `jetzt ${h != null ? F(h, 0) + ' W' : '–'}${p > 15 ? ` · Solar ${F(p, 0)} W` : ''}`]; }
      if (x.k === 'ga') return [x.fl > 0, x.fl > 0 ? `Heizung/Gas läuft · ${F(x.fl, 2)} m³/h` : 'gerade kein Gasverbrauch'];
      return [x.fl > 0, x.fl > 0 ? `Wasser läuft gerade${V.wMin >= 1 ? ` · seit ${Math.round(V.wMin)} Min.` : ''}` : 'kein Wasser läuft']; };
    const tile = (x) => { const [on, lt] = liveTxt(x), sub = x.k === 'st' ? (() => { const g = n(((this.c.costs || {}).power || {}).amount) ?? n((this.c.report || {}).import_today); return g != null ? `${F(g, 1)} kWh vom Netz${g > .1 && x.t != null ? ` · Ø ${F(x.t / g * 100, 0)} ct/kWh` : ''}` : ''; })() : x.q != null ? `${F(x.q, x.u === 'm³' ? 2 : 0)} ${x.u} · ${F(x.p, 2)} €/m³` : '';
      return `<div class="rc hkm" style="--hc:${x.col}"><div class="rt" style="color:var(--p-fg)"><span style="color:${x.col};display:flex">${P_icon(x.ic, 17)}</span>${x.nm}</div><div class="big" ${mo(x.e)}>${x.t != null ? eur(x.t) : '–'}</div><div class="sm">${sub}</div>
        <div class="hkr"><span>gestern <b>${x.y != null ? eur(x.y) : '–'}</b></span><span ${mo(x.em)}>${mon} <b>${x.m != null ? eur(x.m) : '–'}</b></span></div><div class="hkx ${on ? 'on' : ''}" ${mo(x.fe || E.home)}><u></u>${lt}</div>${x.k === 'st' && this.c.report ? '<div class="hkx hkd" data-sd="1">Strom-Details: Sonne, Ersparnis, Waschtipp ›</div>' : ''}</div>`; };
    const cH = 120, bars = D7.map((a, i) => { const d = new Date(now); d.setDate(d.getDate() - 6 + i); const tot = a.reduce((s, v) => s + (v || 0), 0), has = a.some(v => v != null);
      return `<div class="hkc ${i === 6 ? 'td' : ''}"><em>${has ? F(tot, tot >= 10 ? 0 : 1) : ''}</em><div class="hks" style="height:${has ? Math.max(3, tot / m7 * cH) : 0}px">${a.map((v, k) => v > 0 ? `<i style="flex:${v};background:${M[k].col}"></i>` : '').reverse().join('')}</div><span>${i === 6 ? 'heute' : wd[d.getDay()]}</span></div>`; }).join('');
    const bud = M.filter(x => x.b), budH = bud.length ? `<div class="rc"><div class="rt">${P_icon('mdi:cash-check', 15)}Abschlag pro Monat</div>${bud.map(x => { const d = x.pr != null ? x.pr - x.b : null;
      return `<div class="hka"><span><u style="background:${x.col}"></u>${x.nm}</span><span>Abschlag <b>${eur(x.b)}</b></span><span>${mon} ≈ <b>${x.pr != null ? eur(x.pr) : '…'}</b></span><span class="${d == null ? '' : d > 0 ? 'up' : 'dn'}">${d == null ? '' : `${d > 0 ? '▲' : '▼'} ${eur(Math.abs(d))}`}</span></div>`; }).join('')}
      <div class="sm" style="margin-top:6px">Hochrechnung aus dem bisherigen Monat und dem Schnitt der letzten Tage.${bud.some(x => x.k === 'ga') && [10, 11, 0, 1, 2].includes(now.getMonth()) ? ' Gas liegt im Winter normal über dem Abschlag, im Sommer darunter.' : ''}</div></div>` : '';
    o.querySelector('.ms').innerHTML = `<div class="rh"><div><b>Haus-Kosten</b><span>${now.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })} · ${now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr</span></div><button data-r="x">${P_icon('mdi:close', 20)}</button></div>
      ${WN.map(w => `<div class="hkw ${w[3]}">${P_icon(w[0], 18)}<span><b>${w[1]}</b> ${w[2]}</span></div>`).join('')}
      <div class="rc hkhero"><div class="hkt"><div><span>Heute bisher</span><div class="hv">${T != null ? eur(T) : '–'}</div>${Y != null ? `<span>gestern ${eur(Y)}</span>` : ''}</div><div style="text-align:right"><span>${mon} bisher</span><div class="hv2">${MT != null ? eur(MT) : '–'}</div>${PR != null ? `<span>Hochrechnung ≈ <b>${F(PR, 0)} €</b></span>` : ''}</div></div>${this.hkBar(M, T)}</div>
      <div class="hk3">${M.map(tile).join('')}</div>
      <div class="rc"><div class="rt">${P_icon('mdi:chart-bar-stacked', 15)}Letzte 7 Tage</div><div class="hkg">${bars}</div>
        <div class="hkl">${M.map(x => `<span><u style="background:${x.col}"></u>${x.nm}</span>`).join('')}</div>${M.some(x => x.D7.slice(0, 6).filter(v => v != null).length < 6) ? '<div class="sm" style="margin-top:6px">Gas- und Wasserzähler messen erst seit 9. Dezember – der Verlauf füllt sich jeden Tag.</div>' : ''}</div>
      ${budH}`;
  },
  // „Haus heute“: Tagesbericht rund ums Haus (Schnellstart-Knopf mit report: true)
  // Blitz-Knopf: mit Haus-Kosten das neue Fenster, sonst (oder über „Strom-Details“) das Strom-Fenster
  report() { if (this._hkOk && this.c.costs) return this.hkOpen(); return this.reportWin(); },
  reportWin() {
    this.blCss();
    const o = document.createElement('div'); o.className = 'cfm mo rp'; o.innerHTML = '<div class="ms"></div>'; this._ro = o;
    o.addEventListener('click', (ev) => { const t = ev.target.closest('[data-r]'); if (ev.target === o || t) { o.remove(); this._ro = null; clearInterval(this._rt); } });
    this.root.appendChild(o); this.reportDraw(); clearInterval(this._rt); this._rt = setInterval(() => this.reportDraw(), 20000);
  },
  // Werte für „Haus heute“ (Fenster und Bildschirmschoner)
  repCalc() {
    if (!this._hass) return null; const c = this.c, E = c.energy || {}, R = c.report || {}, n = (e) => this.n(e);
    const F = (v, d) => v == null ? '–' : Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
    const kw = (w) => w == null ? '–' : Math.abs(w) >= 1000 ? F(w / 1000, 1) + ' kW' : F(w, 0) + ' W', kwh = (v) => F(v, 1) + ' kWh', eur = (v) => F(v, 2) + ' €', hh = (d) => d.getHours() + (d.getMinutes() ? ':' + String(d.getMinutes()).padStart(2, '0') : '') + ' Uhr', mo = (e, x) => e ? `data-act="more" data-e="${e}"` : '';
    const pv = Math.max(0, n(E.pv) || 0), home = Math.max(0, n(E.home) || 0), imp = n(E.grid_import) || 0, exp = n(E.grid_export) || 0, soc = n(E.battery_soc), sur = pv - home;
    const use = n(R.consumption_today), gi = n(R.import_today), ge = n(R.export_today), pvd = n(E.pv_today), cost = n(R.cost_today), fM = n(E.forecast_tomorrow);
    const now = new Date(), day0 = new Date(now); day0.setHours(0, 0, 0, 0); const ms0 = new Date(now.getFullYear(), now.getMonth(), 1), d7 = new Date(day0); d7.setDate(d7.getDate() - 7);
    // Statistik (alle 10 min): Tageswerte für 7-Tage-Balken, Monats-Ersparnis, Auto
    const ids = [R.cost_today, R.consumption_today, R.import_today, R.car_cost].filter(Boolean);
    if (this._hass.callWS && (!this._rsT || Date.now() - this._rsT > 6e5)) { this._rsT = Date.now();
      this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(Math.min(+ms0 - 864e5, +d7)).toISOString(), period: 'day', statistic_ids: ids, types: ['change', 'max'] }).then(r => { this._rs = r || {}; if (this._ro) this.reportDraw(); else if (this._ssOn) this.ssDraw(); }).catch(() => { this._rsT = 0; }); }
    if (R.cost_today && this._hass.callWS && (!this._ryT || Date.now() - this._ryT > 6e5)) { this._ryT = Date.now(); const y0 = new Date(day0); y0.setDate(y0.getDate() - 1);
      this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: y0.toISOString(), end_time: day0.toISOString(), period: 'hour', statistic_ids: [R.cost_today], types: ['state'] }).then(r => { this._ry = (r || {})[R.cost_today] || []; if (this._ro) this.reportDraw(); else if (this._ssOn) this.ssDraw(); }).catch(() => { this._ryT = 0; }); }
    const RS = this._rs || {}, sumC = (e, from) => (RS[e] || []).filter(x => x.start >= +from && x.start < +day0).reduce((a, x) => a + (x.change || 0), 0);
    const maxB = (e, t) => { const l = (RS[e] || []).filter(x => x.start < +t && x.max != null); return l.length ? l[l.length - 1].max : null; };
    const lp = (e) => { const v = parseFloat(((this.s(e) || {}).attributes || {}).last_period); return isNaN(v) ? null : v; };
    const cm = n(R.cost_month), dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(), el = (now.getDate() - 1) + (now.getHours() * 60 + now.getMinutes()) / 1440, proj = cm != null && el > .5 ? cm / el * dim : null;
    const cy = lp(R.cost_today), cpm = lp(R.cost_month), mon = now.toLocaleDateString('de-DE', { month: 'long' });
    const own = use != null && gi != null ? Math.max(0, use - gi) : null, pD = cost && gi ? cost / gi : null, savD = own != null && pD ? own * pD : null;
    const gM = sumC(R.import_today, ms0) + (gi || 0), oM = sumC(R.consumption_today, ms0) + (use || 0) - gM, savM = cm && gM ? Math.max(0, oM) * cm / gM : null;
    const cc = n(R.car_cost), a1 = maxB(R.car_cost, day0), a2 = maxB(R.car_cost, ms0), carD = cc != null && a1 != null ? Math.max(0, cc - a1) : null, carM = cc != null && a2 != null ? Math.max(0, cc - a2) : null;
    const D7 = []; for (let k = 6; k >= 0; k--) { const d = new Date(day0); d.setDate(d.getDate() - k); D7.push(k ? ((RS[R.cost_today] || []).find(x => x.start === +d) || {}).change : cost); }
    const m7 = Math.max(1, ...D7.map(v => v || 0));
    // Gestern um diese Zeit: zwischen den Stundenwerten interpolieren (Wert am Stundenende = state)
    let cyNow = null; { const ty = +now - 864e5, y0 = +day0 - 864e5, P = [[y0, 0], ...(this._ry || []).map(x => [x.end || x.start + 36e5, x.state]).filter(p => p[1] != null)]; for (let i = 1; i < P.length; i++) if (P[i][0] >= ty) { const [t0, v0] = P[i - 1], [t1, v1] = P[i]; cyNow = v0 + (v1 - v0) * Math.max(0, Math.min(1, (ty - t0) / Math.max(1, t1 - t0))); break; } }
    const ddNow = cost != null && cyNow != null, dd = ddNow ? cost - cyNow : cost != null && cy != null ? cost - cy : null;
    // Größere Verbraucher: günstigstes 2-h-Fenster zwischen 7 und 22 Uhr (heute ab jetzt, sonst morgen)
    const PS = this.s((c.price_chart || {}).entity || E.price), lvl = (this.s(E.price_level) || {}).state, [h0, h1] = R.hours || [7, 22], wh = R.wash_hours || 2, wk = R.wash_kwh || 1;
    const QA = ((PS || {}).attributes || {}).outlook_quarters, QM = ((QA || {}).minutes || 15) * 6e4, QS = QA && QA.prices && QA.start ? +new Date(QA.start) : 0, QQ = QS ? QA.prices.map((v, i) => ({ t: new Date(QS + i * QM), v })).filter(h => h.v != null) : [];
    const S = QQ.length >= 48 ? QM : 36e5, ws = Math.max(1, Math.round(wh * 36e5 / S)); // Viertelstunden (Tibber rechnet je 15 Min. ab), sonst Stunden
    const all = QQ.length >= 48 ? QQ : (((PS || {}).attributes || {}).outlook_hours || []).map(h => ({ t: new Date(h.start), v: h.price_mean ?? h.price_median })).filter(h => h.v != null);
    const pNow = n(E.price) ?? ((all.find(h => +h.t <= +now && +h.t + S > +now) || {}).v);
    const dayH = (d) => all.filter(h => h.t.toDateString() === d.toDateString() && h.t.getHours() >= h0 && h.t.getHours() < h1);
    const bestIn = (L) => { let b = null; for (let i = 0; i + ws <= L.length; i++) { const w = L.slice(i, i + ws); if (w.every((h, k) => !k || h.t - w[k - 1].t === S) && +w[0].t + S > +now) { const m = w.reduce((a, h) => a + h.v, 0) / ws; if (!b || m < b.m) b = { m, a: w[0].t }; } } return b; };
    const tom = new Date(day0); tom.setDate(tom.getDate() + 1);
    let Ld = dayH(now), best = now.getHours() < h1 - 1 ? bestIn(Ld) : null, tmr = false;
    if (!best) { Ld = dayH(tom); best = bestIn(Ld); tmr = true; }
    let vc, vt, vs, vp = '';
    if (sur > (R.surplus_w || 1200) || exp > 800) { vc = '#3ddc97'; vt = 'Jetzt einschalten'; vs = `Die Sonne liefert gerade ${kw(Math.max(sur, exp))} mehr, als das Haus braucht – Waschmaschine, Trockner oder Spülmaschine laufen praktisch mit eigenem Strom.`; }
    else if (best && pNow != null && best.m < pNow * .9 && +best.a - now > 45 * 60e3) { vc = '#e2b400'; vt = `${tmr ? 'Morgen' : 'Heute'} ab ${hh(best.a)} am günstigsten`; vp = `ca. ${F(best.m, 1)} ct statt jetzt ${F(pNow, 1)} ct`; vs = `Dann ca. ${F(best.m, 1)} ct statt jetzt ${F(pNow, 1)} ct je kWh. Ein Waschgang (~${F(wk, 1)} kWh) kostet dann ca. ${eur(best.m * wk / 100)} statt ${eur(pNow * wk / 100)}.`; }
    else { const TD = all.filter(h => h.t.toDateString() === now.toDateString()), tMn = TD.length ? Math.min(...TD.map(h => h.v)) : null, tMx = TD.length ? Math.max(...TD.map(h => h.v)) : null, low = pNow != null && tMn != null && (tMx - tMn < .01 || (pNow - tMn) / (tMx - tMn) <= .4);
      vc = low ? '#3ddc97' : '#5aa9ff'; vt = low ? 'Jetzt ist ein guter Zeitpunkt' : `Bis ${h1} Uhr wird es nicht günstiger`; vp = pNow != null ? `jetzt ${F(pNow, 1)} ct` : ''; vs = pNow != null ? `Bis ${h1} Uhr wird es nicht deutlich günstiger (jetzt ${F(pNow, 1)} ct). Ein Waschgang kostet ca. ${eur(pNow * wk / 100)}.` : 'Kein Strompreis verfügbar.'; }
    if (fM != null && fM >= (R.sunny_kwh || 8) && vc !== '#3ddc97') vs += ` Morgen sind ${kwh(fM)} Sonne angesagt – mittags einschalten spart noch mehr.`;
    const pmx = Math.max(...Ld.map(h => h.v), 1), pmn = Math.min(...Ld.map(h => h.v), pmx), bi = best ? Ld.findIndex(h => +h.t === +best.a) : -1;
    const pt = Ld.length ? `<div class="pt">${Ld.map((h, i) => `<i class="${i >= bi && i < bi + ws && bi > -1 ? 'b' : ''} ${+h.t <= +now && +h.t + S > +now ? 'n' : ''}" style="height:${(25 + (h.v - pmn) / Math.max(.01, pmx - pmn) * 75).toFixed(0)}%"></i>`).join('')}</div><div class="ptl"><span>${h0} Uhr</span><span>${tmr ? 'morgen' : 'heute'}</span><span>${h1} Uhr</span></div>` : '';
    // Woher kommt der Strom heute
    const sh = use ? Math.round(Math.min(own, use) / use * 100) : 0;
    return { ddNow, cyNow, c, E, R, F, kw, kwh, eur, mo, pv, home, imp, exp, soc, use, gi, ge, pvd, cost, fM, now, mon, cm, proj, cpm, cy, own, savD, savM, carD, carM, D7, m7, dd, vc, vt, vp, vs, pt, sh, pNow };
  },
  reportDraw() {
    const o = this._ro; if (!o) return; const V = this.repCalc(); if (!V) return; const { ddNow, cyNow, c, E, R, F, kw, kwh, eur, mo, pv, home, imp, exp, soc, use, gi, ge, pvd, cost, fM, now, mon, cm, proj, cpm, cy, own, savD, savM, carD, carM, D7, m7, dd, vc, vt, vs, pt, sh, pNow } = V;
    o.querySelector('.ms').innerHTML = `<div class="rh"><div><b>Haus heute</b><span>${now.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })} · ${now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr</span></div><button data-r="x">${P_icon('mdi:close', 20)}</button></div>
      <div class="rc hero"><div ${mo(R.cost_today)}><div class="rt" style="color:#9fb0c8">${P_icon('mdi:lightning-bolt', 15)}Strom heute</div><div class="hv">${cost != null ? eur(cost) : '–'}</div>
        <div class="hd">${dd != null ? `<span class="${dd > 0 ? 'up' : 'dn'}">${dd > 0 ? '▲' : '▼'} ${eur(Math.abs(dd))}</span> ${dd > 0 ? 'mehr' : 'weniger'} als gestern ${ddNow ? `um diese Zeit (${eur(cyNow)}) · ganzer Tag ${eur(cy)}` : `(${eur(cy)})`}` : ''}</div></div>
        <div><div class="sp">${D7.map(v => `<i style="height:${v != null ? Math.max(4, v / m7 * 58) : 4}px"></i>`).join('')}</div><div class="spl"><span>7 Tage</span><span>heute</span></div></div>
        <div class="hm" ${mo(R.cost_month)}><span>${mon}: <b>${cm != null ? eur(cm) : '–'}</b></span>${proj != null ? `<span>Hochrechnung: <b>≈ ${eur(proj)}</b></span>` : ''}${cpm != null ? `<span>Vormonat: <b>${eur(cpm)}</b></span>` : ''}</div></div>
      <div class="rc"><div class="rt">${P_icon('mdi:home-lightning-bolt-outline', 15)}Woher kommt der Strom heute</div><div class="bar"><i style="width:${sh}%;background:#ffc23d"></i><i style="width:${100 - sh}%;background:#ff7a6b"></i></div>
        <div class="lg"><span ${mo(E.pv_today)}><u style="background:#ffc23d"></u>Sonne/Akku<b>${own != null ? kwh(own) : '–'}</b></span><span ${mo(R.import_today)}><u style="background:#ff7a6b"></u>Netz<b>${gi != null ? kwh(gi) : '–'}</b></span>
        <span ${mo(R.consumption_today)}><u style="background:#5aa9ff"></u>Verbrauch<b>${use != null ? kwh(use) : '–'}</b></span><span ${mo(E.pv_today)}><u style="background:#ffd65a"></u>Solar<b>${pvd != null ? kwh(pvd) : '–'}</b></span></div></div>
      <div class="two"><div class="rc" ${mo(E.pv_today)}><div class="rt">${P_icon('mdi:piggy-bank-outline', 15)}Gespart</div><div class="big" style="color:#3ddc97">${savD != null ? eur(savD) : '–'}</div><div class="sm">heute · Monat ${savM != null ? eur(savM) : '…'}</div></div>
        ${R.car_cost ? `<div class="rc" ${mo(R.car_cost)}><div class="rt">${P_icon('mdi:car-electric', 15)}Auto laden</div><div class="big" style="color:#5aa9ff">${carD != null ? eur(carD) : '…'}</div><div class="sm">heute · Monat ${carM != null ? eur(carM) : '…'}</div></div>` : `<div class="rc"><div class="rt">${P_icon('mdi:transmission-tower-export', 15)}Eingespeist</div><div class="big">${ge != null ? kwh(ge) : '–'}</div><div class="sm">heute</div></div>`}</div>
      <div class="rc rv" style="--rc:${vc}"><div class="rt" style="color:inherit">${P_icon('mdi:washing-machine', 15)}Größere Verbraucher</div><div class="vt">${vt}</div><p>${vs}</p>${pt}</div>
      <div class="rc"><div class="rt">${P_icon('mdi:flash', 15)}Jetzt</div><div class="now"><div ${mo(E.home)}><b>${kw(home)}</b><span>Haus</span></div><div ${mo(E.pv)}><b style="color:${pv > 15 ? '#ffc23d' : 'inherit'}">${kw(pv)}</b><span>Solar</span></div>
        <div ${mo(exp > imp ? E.grid_export : E.grid_import)}><b style="color:${exp > imp ? '#3ddc97' : imp > 15 ? '#ff7a6b' : 'inherit'}">${kw(exp > imp ? exp : imp)}</b><span>${exp > imp ? 'Einspeisung' : 'Netz'}</span></div><div ${mo(E.price)}><b>${pNow != null ? F(pNow, 1) + ' ct' : '–'}</b><span>Strompreis</span></div></div>
        ${fM != null ? `<div class="sm" style="margin-top:8px;text-align:center">Morgen erwartet: ${kwh(fM)} Sonne${soc != null ? ` · Akku jetzt ${F(soc, 0)} %` : ''}</div>` : ''}</div>`;
  },
  // Kurzfassung für den Bildschirmschoner
  reportMini() {
    if (!this.c.report) return ''; this.blCss(); const V = this.repCalc(); if (!V) return ''; const { F, eur, mon, cost, dd, cm, proj, savD, savM, vc, vt, vp } = V;
    return `<div class="srp"><div><span>Strom heute</span><b>${cost != null ? eur(cost) : '–'}</b><em>${dd != null ? `${dd > 0 ? '▲' : '▼'} ${eur(Math.abs(dd))} ${dd > 0 ? 'mehr' : 'weniger'} als gestern` : ''}</em></div>
      <div><span>${mon} bisher</span><b>${cm != null ? eur(cm) : '–'}</b><em>${proj != null ? `Hochrechnung ≈ ${F(proj, 0)} €` : ''}</em></div>
      <div><span>Gespart</span><b style="color:#7fe3b4">${savD != null ? eur(savD) : '–'}</b><em>${savM != null ? `Monat ${eur(savM)}` : ''}</em></div></div>
      <div class="srv" style="--rc:${vc}">${P_icon('mdi:washing-machine', 20)}<span>Größere Verbraucher: <b>${vt}</b>${vp ? ` · ${vp}` : ''}</span></div>`;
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
  },
  // Kopfzeile: Kacheln in Klartext (Name oben, Wert, Zusatz); Farbe nur, wenn etwas Aufmerksamkeit braucht
  hInfo() {
    const c = this.c, T = [], eur = (v) => v.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
    const tile = (act, ic, lbl, val, sub, col, sh) => T.push({ act, ic, lbl, val, sub, col, sh });
    let hkV = null; if (c.report && c.costs) { try { hkV = this.hkCalc(); } catch (er) { this.hkErr(er); } } this._hkOk = !!(hkV && hkV.T != null);
    if (this._hkOk) tile('report', 'mdi:lightning-bolt', 'Haus-Kosten heute', eur(hkV.T), hkV.Y != null ? 'gestern ' + eur(hkV.Y) : '');
    else if (c.report) { const e = c.report.cost_today, v = this.n(e), y = parseFloat(((this.s(e) || {}).attributes || {}).last_period); tile('report', 'mdi:lightning-bolt', 'Stromkosten heute', v != null ? eur(v) : '–', isNaN(y) ? '' : 'gestern ' + eur(y)); }
    if (c.covers) { const A = this.covAll(), o = A.filter(e => { const s = this.s(e); return s && (s.attributes.current_position ?? (s.state === 'open' ? 100 : 0)) > 0; }).length;
      tile('cov', 'mdi:window-shutter' + (o ? '-open' : ''), 'Rollläden', !o ? 'alle zu' : o === A.length ? 'alle offen' : `${o} von ${A.length} offen`, '', '', !o ? 'alle zu' : o === A.length ? 'alle offen' : `${o}/${A.length} offen`); }
    if (c.calendar) { const now = new Date(), d0 = new Date(now); d0.setHours(0, 0, 0, 0); const d1 = new Date(+d0 + 864e5), L = (this._cal || []).filter(x => x.s < d1 && x.e > now), f = L[0];
      tile('month', 'mdi:calendar-month-outline', 'Heute', f ? f.t : 'keine Termine', f ? (f.ad ? 'ganztägig' : f.s.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr') + (L.length > 1 ? ` · +${L.length - 1} weitere` : '') : ''); }
    if (c.hints && c.hints_style === 'bell') { const l = this.hintList(), lv = l.some(x => x[2] === 'bad' || x[2] === 'alarm') ? '#e34948' : l.some(x => x[2] === 'warn') ? '#ef8a3c' : '', t = l.find(x => x[2] !== 'info') || l[0];
      tile('bell', l.length ? 'mdi:bell-ring-outline' : 'mdi:bell-outline', 'Hinweise', !l.length ? 'alles in Ordnung' : l.length === 1 ? '1 Hinweis' : l.length + ' Hinweise', t ? t[1] : '', lv, !l.length ? 'alles ok' : l.length === 1 ? '1 Hinweis' : l.length + ' Hinweise'); }
    return T;
  },
  hTiles() {
    this.blCss(); return this.hInfo().map(x => `<button class="qt tx ${x.col ? 'on' : ''}" data-act="${x.act}" style="--tc:${x.col || '#5aa9ff'}"><i>${P_icon(x.ic, 18)}</i><span><s>${x.lbl}</s><b>${P_esc(x.val)}</b>${x.sub ? `<em>${P_esc(x.sub)}</em>` : ''}</span></button>`);
  },
  // Kopfzeile: schmale Infozeile unter Begrüßung/Personen (Tablet: 4 gleich breite Felder, iPhone: wischbare Pillen)
  hBar() {
    if (this.c.info_style === 'badges') return ''; this.blCss(); return `<div class="ib">${this.hInfo().map(x => `<button class="ibp ${x.col ? 'on' : ''}" data-act="${x.act}" style="--tc:${x.col || 'var(--p-fg2)'}">${P_icon(x.ic, 16)}<span><s>${x.lbl}</s><b>${P_esc(x.val)}</b><q>${P_esc(x.sh || x.val)}</q>${x.sub ? `<em>${P_esc(x.sub)}</em>` : ''}</span></button>`).join('')}</div>`;
  },
  // Kopfzeile: Badges neben den Personen – info_look: real = gezeichnete Symbole (Strom, Fenster mit Rollladen, Kalenderblatt, Glocke)
  hBadges() {
    if (this.c.info_look !== 'real') return this.hBadgesFlat();
    const I = Object.fromEntries(this.hInfo().map(x => [x.act, x])), now = new Date(), uid = 'b' + (this._bid = (this._bid || 0) + 1), out = [];
    const ico = (svg) => `<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">${svg}</svg>`, bub = (n, ok) => n ? `<em class="bb">${n}</em>` : ok ? `<em class="bb ok">✓</em>` : '';
    const tx = (l, v) => `<i class="rtx"><small>${P_esc(l)}</small><span>${P_esc(v)}</span></i>`, TX = {};
    const btn = (act, svg, val, extra, title) => out.push(`<button class="rbd ${val ? '' : 'io'}" data-act="${act}" title="${P_esc(title)}"><span class="ri">${ico(svg)}${extra || ''}</span>${val ? `<b>${P_esc(val)}</b>` : ''}${TX[act] || ''}</button>`);
    if (I.report) TX.report = tx(this._hkOk ? 'Kosten heute' : 'Strom heute', I.report.val); if (I.cov) TX.cov = tx('Rollläden', I.cov.val); if (I.month) TX.month = tx('Heute', I.month.val);
    if (I.bell) TX.bell = I.bell.val === 'alles in Ordnung' ? tx('Hinweise', 'alles in Ordnung') : tx(I.bell.val, I.bell.sub || I.bell.val);
    if (I.report) btn('report', `<defs><linearGradient id="${uid}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe17a"/><stop offset="1" stop-color="#f08c00"/></linearGradient></defs><rect x="1" y="1" width="38" height="38" rx="10" fill="url(#${uid}s)"/><path d="M3 12 Q20 3 37 12 V10 Q37 1 28 1 H12 Q3 1 3 10Z" fill="#fff" opacity=".35"/><path d="M22.5 6 L11 22.5 H19 L16.5 34 L29 16.5 H21Z" fill="#fff" stroke="#c26a00" stroke-width="1.2" stroke-linejoin="round"/>`, I.report.val.replace(' €', ' €'), '', I.report.lbl);
    if (I.cov) { const A = this.covAll(), ps = A.map(e => this.s(e)).filter(Boolean).map(s => s.attributes.current_position ?? (s.state === 'open' ? 100 : 0)), avg = ps.length ? ps.reduce((a, v) => a + v, 0) / ps.length : 100, cl = Math.round((100 - avg) / 100 * 22);
      const sl = []; for (let y = 10; y < 10 + cl; y += 3) sl.push(`<rect x="8" y="${y}" width="24" height="2.4" rx=".6" fill="#d5dae2"/>`);
      btn('cov', `<defs><linearGradient id="${uid}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#e6f5ff"/></linearGradient></defs><rect x="1" y="1" width="38" height="38" rx="10" fill="#3a4458"/><rect x="6" y="7" width="28" height="28" rx="2.5" fill="#f3f5f8"/><rect x="8" y="10" width="24" height="22" fill="url(#${uid}w)"/><circle cx="26" cy="15" r="3" fill="#ffd34d"/><path d="M8 29 Q14 24 20 28 T32 26 V32 H8Z" fill="#7ccf8a"/><path d="M20 10 V32 M8 21 H32" stroke="#f3f5f8" stroke-width="1.6"/><rect x="8" y="10" width="24" height="${cl}" fill="#aab2bf"/>${sl.join('')}<rect x="5" y="5" width="30" height="5" rx="1.5" fill="#c3c9d3"/>`,
        I.cov.val === 'alle zu' ? 'zu' : I.cov.val === 'alle offen' ? 'offen' : (I.cov.sh || '').replace(' offen', ''), '', I.cov.lbl); }
    if (I.month) { const m = /\+(\d+)/.exec(I.month.sub || ''), n = I.month.val === 'keine Termine' ? 0 : m ? +m[1] + 1 : 1;
      btn('month', `<rect x="1" y="1" width="38" height="38" rx="10" fill="#fff"/><path d="M1 13 V11 Q1 1 11 1 H29 Q39 1 39 11 V13Z" fill="#ff3b30"/><text x="20" y="10.2" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff" font-family="system-ui,sans-serif" letter-spacing=".6">${now.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '').toUpperCase()}</text><text x="20" y="32.5" text-anchor="middle" font-size="19" font-weight="700" fill="#1c1c1e" font-family="system-ui,sans-serif">${now.getDate()}</text>`, '', bub(n), n ? `${n} Termin${n > 1 ? 'e' : ''} heute${I.month.val !== 'keine Termine' ? ': ' + I.month.val : ''}` : 'Heute keine Termine'); }
    if (I.bell) { const n = I.bell.val === 'alles in Ordnung' ? 0 : parseInt(I.bell.val) || 0, rc = I.bell.col || (n ? '#ff3b30' : '');
      btn('bell', `<defs><linearGradient id="${uid}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#e0a100"/></linearGradient></defs><rect x="1" y="1" width="38" height="38" rx="10" fill="#323b4f"/><path d="M20 8 C14 8 12.5 13 12.5 17 V23 L9.5 27 H30.5 L27.5 23 V17 C27.5 13 26 8 20 8Z" fill="url(#${uid}b)" stroke="#b47f00" stroke-width="1"/><circle cx="20" cy="7.5" r="1.8" fill="#e0a100"/><path d="M16.5 28.5 A3.5 3.5 0 0 0 23.5 28.5Z" fill="#e0a100"/><path d="M15.5 14 Q16 11 18.5 10.2" stroke="#fff" stroke-width="1.3" fill="none" opacity=".7" stroke-linecap="round"/>`, '', n ? `<em class="bb" style="background:${rc}">${n}</em>` : bub(0, 1), n ? I.bell.sub || I.bell.val : 'Alles in Ordnung'); }
    const LL = (this.c.lights || []).filter(e => !/hwr_steckdose/.test(e) && this.s(e)), lon = LL.filter(e => this.s(e).state === 'on').length;
    if (LL.length) out.push(`<button class="rbd io mob" data-act="lsheet" title="${lon ? lon + ' Lichter an' : 'Alle Lichter aus'}"><span class="ri">${ico(`<defs><radialGradient id="${uid}l" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#fff6c2"/><stop offset="1" stop-color="#ffc21a"/></radialGradient></defs><rect x="1" y="1" width="38" height="38" rx="10" fill="#323b4f"/>${lon ? '<circle cx="20" cy="16" r="13" fill="#ffd34d" opacity=".22"/>' : ''}<path d="M20 6.5 A9.5 9.5 0 0 0 14.5 23.8 V27 H25.5 V23.8 A9.5 9.5 0 0 0 20 6.5Z" fill="${lon ? `url(#${uid}l)` : '#8a94a3'}" stroke="${lon ? '#d99a00' : '#6b7383'}" stroke-width="1"/><path d="M17.5 22 V17 L20 19.5 L22.5 17 V22" stroke="${lon ? '#c97d00' : '#5d6574'}" stroke-width="1.1" fill="none"/><rect x="14.5" y="27" width="11" height="2.4" rx="1" fill="#c3c9d3"/><rect x="15" y="29.6" width="10" height="2.4" rx="1" fill="#a9b0bc"/><path d="M17 32.2 H23 L21.5 34.5 H18.5Z" fill="#8a94a3"/>`)}${lon ? `<em class="bb" style="background:#ff9f0a">${lon}</em>` : ''}</span>${tx('Licht', lon ? `${lon} an` : 'alle aus')}</button>`);
    const HR = ((this.c.heating || {}).rooms || []).filter(r => this.s(r.entity)), hn = HR.filter(r => this.s(r.entity).attributes.hvac_action === 'heating').length;
    if (HR.length) out.push(`<button class="rbd io mob" data-act="heat" title="${hn ? hn + ' Räume heizen' : 'Kein Raum heizt'}"><span class="ri">${ico(`<defs><linearGradient id="${uid}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hn ? '#ffb15c' : '#f1f3f6'}"/><stop offset="1" stop-color="${hn ? '#e2502a' : '#aeb5c1'}"/></linearGradient></defs><rect x="1" y="1" width="38" height="38" rx="10" fill="#323b4f"/>${hn ? '<path d="M14 11 Q12 8.5 14 6 M20 11 Q18 8.5 20 6 M26 11 Q24 8.5 26 6" stroke="#ff9b5c" stroke-width="1.6" fill="none" stroke-linecap="round"/>' : ''}${[8, 13.2, 18.4, 23.6, 28.8].map(x => `<rect x="${x}" y="13" width="4" height="19" rx="2" fill="url(#${uid}h)" stroke="${hn ? '#b8401f' : '#8a94a3'}" stroke-width=".7"/>`).join('')}<rect x="7" y="16" width="26.5" height="2" rx="1" fill="${hn ? '#c94a24' : '#9aa2ae'}"/><rect x="7" y="27" width="26.5" height="2" rx="1" fill="${hn ? '#c94a24' : '#9aa2ae'}"/><rect x="9" y="32" width="2.4" height="3" fill="#8a94a3"/><rect x="29" y="32" width="2.4" height="3" fill="#8a94a3"/>`)}${hn ? `<em class="bb" style="background:#ff6a3d">${hn}</em>` : ''}</span>${tx('Heizung', hn ? `${hn} ${hn > 1 ? 'Räume heizen' : 'Raum heizt'}` : 'aus')}</button>`);
    return `<div class="ibg">${out.join('')}</div>`;
  },
  hBadgesFlat() {
    const BC = { report: '#f5b301', cov: '#5aa9ff', month: '#a78bfa', bell: '#1baf7a' };
    return `<div class="ibg">${this.hInfo().map(x => { const c = x.col || BC[x.act] || '#8a94a3', m = /\+(\d+)/.exec(x.sub || '');
      const v = x.act === 'report' ? x.val.replace(' €', ' €') : x.act === 'cov' ? (x.val === 'alle zu' ? 'zu' : x.val === 'alle offen' ? 'offen' : (x.sh || '').replace(' offen', '')) : x.act === 'month' ? String(x.val === 'keine Termine' ? 0 : m ? +m[1] + 1 : 1) : x.act === 'bell' ? String(x.val === 'alles in Ordnung' ? 0 : parseInt(x.val) || 0) : x.val;
      return `<button class="bdg ${v === '0' ? 'nul' : ''}" data-act="${x.act}" style="--bc:${c}" title="${P_esc(x.lbl)}"><i>${P_icon(x.act === 'bell' && v === '0' ? 'mdi:check' : x.ic, 18)}</i><b>${P_esc(v)}</b></button>`; }).join('')}</div>`;
  },
  hChips() {
    const c = this.c;
    const pic = (st) => { const u = st && st.attributes.entity_picture; return u ? (this._hass.hassUrl ? this._hass.hassUrl(u) : u) : null; };
    const since = (st) => { const t = new Date(st.last_changed), n = new Date(), d0 = new Date(n); d0.setHours(0, 0, 0, 0); return t >= d0 ? 'seit ' + t.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : t >= +d0 - 864e5 ? 'seit gestern' : 'seit ' + t.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', ''); };
    const pc = `<div class="ppl cp hpc">${c.persons.map(p => { const st = this.s(p.entity), home = st && st.state === 'home', u = pic(st), name = p.name || (st && st.attributes.friendly_name) || '';
      const where = !st ? '–' : home ? 'zu Hause' : st.state === 'not_home' ? this.place(p, st) || 'unterwegs' : st.state;
      return `<div class="pp ${home ? 'home' : ''}" data-act="more" data-e="${p.entity}"><div class="av">${u ? `<img src="${P_esc(u)}" alt="">` : P_esc(name[0] || '?')}</div><div style="min-width:0"><div class="n">${P_esc(name)}</div><div class="s">${P_esc(where)}${st ? `<u>${since(st)}</u>` : ''}</div></div></div>`; }).join('')}</div>`;
    return pc;
  },
  // Tablet: 4-Tage-Vorschau unten in der Wetterkarte
  wxMore(fc) {
    const c = this.c, W = c.weather || {}; if (!(c.wide_columns && window.innerWidth >= 1000) || W.more === false) return ''; this.blCss();
    const cn = this._hass && this._hass.connection;
    if (!this._ud && cn) { this._ud = 1; cn.subscribeMessage((m) => { this._fd = (m && m.forecast) || []; this._k = null; this.render(); }, { type: 'weather/subscribe_forecast', forecast_type: 'daily', entity_id: W.forecast || W.entity }).catch(() => null); }
    const F = (v, d = 0) => v == null || isNaN(v) ? '–' : ((+Number(v).toFixed(d)) || 0).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
    const td = new Date().toDateString(), D = (this._fd || []).filter(f => new Date(f.datetime) >= new Date().setHours(0, 0, 0, 0)).slice(0, 4);
    const days = D.length ? `<div class="wxd">${D.map(f => { const d = new Date(f.datetime), p = f.precipitation_probability; return `<div>${this.wicon(f.condition, true)}<span>${d.toDateString() === td ? 'Heute' : d.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '')}${p >= 20 ? `<em>${F(p)}%</em>` : ''}</span><b>${F(f.temperature)}°<i>${F(f.templow)}°</i></b></div>`; }).join('')}</div>` : '';
    return days && `<div class="wxm">${days}</div>`;
  },
  // Tablet mit Badges: eine Karte mit den 6 gezeichneten Badges (nur Symbole) über dem Wetter (Familie bleibt oben in der Kopfzeile, mittig)
  hChipsCol() {
    const c = this.c; if (!(c.person_chips && c.info_bar && c.info_style === 'badges' && window.innerWidth >= 1000)) return ''; this.blCss();
    return `<div class="full qbg">${this.hBadges()}</div>`;
  },
  // Kopfzeile: Personen als kleine Chips (Ort nur unterwegs), daneben Nachrichten-Laufband (nur breite Bildschirme)
  hHead() {
    const c = this.c; if (!c.person_chips) return this.persons(1); this.blCss();
    const pc = this.hChips();
    const N = (c.news || []).map(e => (this.s(e) || {}).state).filter(x => x && !['unknown', 'unavailable', ''].includes(x));
    if (c.info_bar && c.info_style === 'badges') return window.innerWidth >= 1000 && c.wide_columns ? pc : pc + this.hBadges();
    return pc + (N.length && window.innerWidth >= 1000 ? `<div class="nw"><span><b>${P_esc(c.news_title || 'rbb24')}</b>${N.map(P_esc).join('<i>•</i>')}</span></div>` : '');
  },
  // Laufband läuft gleichmäßig weiter, auch wenn die Kopfzeile neu gezeichnet wird (fester Takt ab Seitenstart)
  hSync() {
    const sp = this.root && this.root.querySelector('.nw>span'); if (!sp) return; const D = Math.max(20, sp.scrollWidth / 55);
    if (!window._nw0) window._nw0 = Date.now(); sp.style.animationDuration = D + 's'; sp.style.animationDelay = -(((Date.now() - window._nw0) / 1000) % D) + 's';
  }
  };
};
window.dispatchEvent(new Event('handy-blaetter'));
