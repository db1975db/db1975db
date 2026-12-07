// Raum-Karte – eigene Lovelace-Karte im Stil der Wetterstation (v2.10.0: optionaler Link-Knopf neben Zurück)
const R_fmt = (v, d = 1) => (v == null || isNaN(v)) ? '–' : Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const R_icon = (i, s = 18) => `<ha-icon icon="${i}" style="--mdc-icon-size:${s}px;width:${s}px;height:${s}px"></ha-icon>`;
const R_esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const R_hue = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };

const R_FAN = (sz) => `<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="2" opacity=".55"/><g class="fbl">${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a} 20 20)" d="M20 20C17 15 16.5 9 20 5.5C24.5 7 25 13 20 20Z" fill="currentColor"/>`).join('')}</g><circle cx="20" cy="20" r="3.2" fill="currentColor"/><circle cx="20" cy="20" r="1.3" fill="rgba(0,0,0,.35)"/></svg>`;
const R_FCSS = `.wdw{position:relative}
.fanb{position:absolute;right:calc(100% + 30px);top:0;display:flex;flex-direction:column;align-items:center;gap:6px;padding:0;border:0;background:none;font:inherit;color:#fff;cursor:pointer}
.fanb .fc{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.16);color:#c9d1de;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);box-sizing:border-box}
.fanb.on .fc{background:linear-gradient(150deg,#ffd27a,#f6a94a);border-color:transparent;color:#3a2400;box-shadow:0 6px 18px rgba(246,169,74,.45)}
.fanb .fn{font-size:13px;font-weight:600;line-height:1;color:rgba(255,255,255,.85);white-space:nowrap}
.fanb.na{opacity:.45}
.fanb svg{width:70%!important;height:70%!important;max-width:none;margin:0;position:static;flex:none;display:block}
.fanb .fbl{transform-box:view-box;transform-origin:20px 20px}
.fanb.on .fbl{animation:rfspin 1.4s linear infinite}
.fanb:focus-visible{outline:2px solid var(--r-acc);outline-offset:4px;border-radius:8px}
@keyframes rfspin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.fanb.on .fbl{animation-duration:6s}}
@media (max-width:500px){.fanb{right:calc(100% + 24px)}.fanb .fc{width:38px;height:38px}.fanb .fn{font-size:12px}}
.pnl .wdw{display:flex;align-items:center;justify-content:center;gap:10px}.pnl .fanb{position:static;flex:none;gap:5px}.pnl .fanb .fc{width:40px;height:40px;background:rgba(0,0,0,.32);border-color:rgba(255,255,255,.4);color:#fff}.pnl .fanb.on .fc{background:linear-gradient(150deg,#ffd27a,#f6a94a);border-color:transparent;color:#3a2400}.pnl .fanb .fn{font-size:11.5px}.pnl .dial .wdw .wdf{width:min(var(--wd,236px),180px,calc(100vh - 400px));height:min(var(--wd,236px),180px,calc(100vh - 400px))}
`;
const R_CSS = `@media (min-width:1000px) and (max-height:900px){
.wrap.pnl{display:grid;grid-template-columns:clamp(250px,25vw,300px) minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:12px;max-width:none;padding:0;height:var(--pnh,calc(100vh - 16px));align-items:stretch}
.pnl [hidden]{display:none!important}
.wrap.pnl>.hero{grid-column:1/2;min-height:0;border-radius:22px;display:flex}
.pnl .hin{grid-template-columns:1fr;grid-template-rows:auto auto;align-content:start;padding:14px 16px 16px;gap:8px;width:100%}
.pnl .loc{display:none}.pnl .back{margin-bottom:4px}.pnl .title{font-size:22px}.pnl .big{font-size:44px}
.pnl .chips{margin-top:8px}.pnl .chip{font-size:11.5px}
.pnl .dial{align-self:start;justify-self:center;margin-top:10px;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}
/* Breite und Höhe ausdrücklich gleich: Safari/iPad ignoriert aspect-ratio hier und zieht das Display in die Höhe */
.pnl .dial .wdf{width:min(var(--wd,236px),218px,calc(100vh - 400px));height:min(var(--wd,236px),218px,calc(100vh - 400px));aspect-ratio:auto;flex:none;overflow:hidden}
.pnl .hero.hp .dial .wdf{width:min(var(--wd,150px),218px);height:min(var(--wd,150px),218px)}
.pnl .dial .row{width:100%;justify-content:center}
.wrap.pnl>.pn{grid-column:2/3}.pn{background:var(--r-surface);color:var(--r-fg);border:1px solid var(--r-line);border-radius:22px;padding:12px 14px;min-width:0;min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:12px}
.pcl{min-width:0;flex:none;display:flex;flex-direction:column;gap:8px}
.pcm{min-width:0;min-height:0;flex:1;display:grid;grid-template-columns:var(--mct,repeat(2,minmax(0,1fr)));grid-auto-rows:minmax(0,1fr);gap:10px;overflow-y:auto;scrollbar-width:none}.pcm::-webkit-scrollbar{display:none}
.pn .pcm>.media{display:contents}
.pcm .ply,.pcm .tvc,.pcm .md,.pcm>.pcp{min-height:0;min-width:0;border-radius:18px;box-shadow:none}
.pcm .tvc{display:flex;flex-direction:column;order:-1}
.pcm .tvc .pct{padding:8px 10px 2px;gap:6px}.pcm .tvc .pb{width:36px;height:36px}.pcm .tvc .pb.big{width:46px;height:46px}
.pcm .rmt{flex-wrap:nowrap;gap:8px;padding:4px 8px 2px;justify-content:center}.pcm .rpad{grid-template-columns:repeat(3,34px);grid-template-rows:repeat(3,34px);gap:2px;padding:6px}.pcm .rk{width:34px;height:34px}.pcm .rcol{grid-template-columns:repeat(2,34px);gap:6px}
.pcm .pfv{flex-wrap:nowrap;padding:4px 10px 10px;gap:6px}.pn.pw .pcm .pfv{flex-wrap:wrap;overflow:visible}.pcm .pvo{padding-top:2px;padding-bottom:2px}.pcm .tvc>.tvi{flex:1;min-height:92px;aspect-ratio:auto;max-height:none}
.pcm .ply{display:flex;flex-direction:column;justify-content:space-evenly}
.pcm .ply .pin{grid-template-columns:96px minmax(0,1fr);gap:12px;padding:12px 12px 4px}.pcm .ply .pcv{width:96px;height:96px;border-radius:16px}.pcm .ply .pti{font-size:16px}
.pn.tk .pcm .ply .pin{grid-template-columns:72px minmax(0,1fr)}.pn.tk .pcm .ply .pcv{width:72px;height:72px}
.pcp{display:flex;flex-direction:column}.pn .pcp>.ph{display:none}.pcp>#purifier{flex:1;min-height:0}
.pn .ph{display:flex;align-items:center;gap:8px;min-height:30px;font-size:15px;font-weight:650;flex:none}
.pn .ph+*{margin-top:-2px}.pn .ph:not(:first-child){margin-top:4px}
.pn .ph>span{margin-left:auto;display:flex;gap:6px}.pn .ph .btn{padding:4px 11px;font-size:12px}
.pn .fx{display:grid;grid-template-columns:repeat(var(--fcol,2),minmax(0,1fr));gap:8px;margin:0}
.pn .fxi{border-radius:18px;box-shadow:none}
.pn .fxi.on{background:radial-gradient(130% 100% at 50% 0%,rgba(var(--fc),.38) 0%,#141a28 70%)}
.pn .fxs{height:var(--fh,150px);padding:0 6px}
.pn .fxb{padding:4px 10px 9px;gap:6px 8px;grid-template-columns:minmax(0,1fr) auto}.pn .fxb>span{display:none}.pn .fxb .fxt{grid-area:1/1/2/2}.pn .fxb .fxp{grid-area:1/2/2/3}.pn .fxb input[type=range]{grid-area:2/1/3/3}
.pn .fxt .n{font-size:13.5px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pn .fxt .s{font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pn .fxp{width:36px;height:36px}
.pn .sw{display:none}
.pn .lights{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.pn .lt{min-height:0;height:auto;border-radius:14px;padding:7px 10px;display:grid;grid-template-columns:30px minmax(0,1fr);align-items:center;gap:2px 9px;box-shadow:none}
.pn .lt .ic{width:30px;height:30px}.pn .lt>input[type=range]{grid-column:1/-1;margin:2px 0 0;height:16px;width:100%}
.pn .lt .n{font-size:13px;font-weight:650;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pn .lt .s{font-size:11.5px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pn .scw{display:flex;gap:8px;align-items:center;min-width:0;flex:none}
.pn .scenes{flex:1;display:flex;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;gap:6px;min-width:0;-webkit-mask-image:linear-gradient(90deg,#000 92%,transparent)}.pn.scw2 .scenes{flex-wrap:wrap;-webkit-mask-image:none}
.pn .scenes::-webkit-scrollbar{display:none}
.pn .sc{flex:none;padding:5px 12px 5px 5px;font-size:12.5px}
.pn .scw:not(:has(#scenes>*)){display:none}
.pn .media{display:flex;flex-direction:column;gap:8px}
.pn .tvi{max-height:var(--tvh,170px)}
.pn .ply,.pn .tvc{border-radius:18px;box-shadow:none;flex:none}
.pn .md{flex:none}
.pn .bx>.blk{padding:10px 12px;border-radius:16px}
.pn #status{display:flex;flex-wrap:wrap;gap:6px}
.pn #status .pill.ok,.pn #status:not(:has(.bad)){display:none}
.pcl.scr{overflow-y:auto;flex:0 1 auto;min-height:0}
.pn.tk .pcm .tvc>.tvi{min-height:58px;flex:1 1 58px}.pn.tk .tvt,.pn.tk .tvb .par,.pn.tk .tvb .ppg{display:none}.pn.tk .tvb{bottom:8px}.pn.tk .tvb .pti{font-size:16px;-webkit-line-clamp:1}
.pn.tk .pcm .tvc .pct{padding:4px 8px 0}.pn.tk .pcm .tvc .pb{width:32px;height:32px}.pn.tk .pcm .tvc .pb.big{width:40px;height:40px}
.pn.tk .pcm .rmt{padding:2px 6px 0;gap:6px}.pn.tk .pcm .rpad{grid-template-columns:repeat(3,30px);grid-template-rows:repeat(3,30px);padding:4px}.pn.tk .pcm .rk{width:30px;height:30px}.pn.tk .pcm .rcol{grid-template-columns:repeat(2,30px);gap:4px}
.pn.tk .pcm .pvo{padding:0 10px}.pn.tk .pcm .pfv{padding:2px 10px 6px}.pn.tk .pcm .pfc{padding:4px 9px;font-size:12px}
.tvbg{display:none}
/* Tablet: Vorschaubild ganz zeigen (contain), Ränder mit unscharfer Kopie füllen */
.pcm .tvbg{display:block;position:absolute;inset:0;background-size:cover;background-position:center;filter:blur(16px) brightness(.55);transform:scale(1.2)}
.pcm .tvi img{object-fit:contain}
.pcm .tvg{background:linear-gradient(180deg,rgba(10,12,20,.35) 0%,rgba(10,12,20,0) 30%,rgba(10,12,20,0) 70%,rgba(10,12,20,.55) 100%)}
.pn.tks .pcm .tvc,.pn.tks .pcm .ply{overflow-y:auto;scrollbar-width:none}
.wrap.pnl>.hero.hp{flex-direction:column}
.pnl .hero>.kl{position:relative;padding:0 12px 12px;flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;color:#fff}
.pnl .klh{display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:650}
.pnl .klh>span{margin-left:auto;display:flex;gap:5px}.pnl .klh .btn{color:#fff;border-color:rgba(255,255,255,.28);padding:4px 10px;font-size:12px;gap:3px}
.pnl .hero .covers,.pnl .hero .covers.scene{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0}
.pnl .hero .cvs{flex:1 1 0;min-height:64px;max-height:132px;height:auto;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);padding:7px 8px 7px 7px;gap:4px 10px;border-radius:14px;background:rgba(0,0,0,.3);box-shadow:none;align-items:center;border:1px solid rgba(255,255,255,.08)}
.pnl .hero .cvw{grid-area:1/1/3/2;height:100%;min-height:0;max-width:96px}.pnl .hero .cvi{grid-area:1/2/2/3;align-self:end}.pnl .hero .cvb{grid-area:2/2/3/3;align-self:center}.pnl .hero .cvw svg{height:100%;width:auto;max-height:none}.pnl .hero .cvp{display:none}
.pnl .hero .cvi{min-width:0}.pnl .hero .cvi .n{font-size:14.5px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pnl .hero .cvi .s{font-size:12px;opacity:.75}
.pnl .hero .cvq,.pnl .hero .cvi .s+.s{display:none}
.pnl .hero .cvb{display:flex;gap:4px}.pnl .hero .ib2{width:40px;height:40px}
.pnl .hero .cv{flex:1 1 auto;min-height:0;max-height:132px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:stretch;padding:8px 8px 8px 8px;border-radius:14px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.08);color:#fff}.pnl .hero .cv input{display:none}
.pnl .hero .cv .win{height:100%;width:auto;aspect-ratio:3/5;min-height:0;max-height:116px;border-width:2px;border-color:rgba(255,255,255,.75);border-radius:9px}
.pnl .hero .cv>div:last-child{display:flex;flex-direction:column;justify-content:center;min-width:0}
.pnl .hero .cv .n{font-size:14.5px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pnl .hero .cv .s{font-size:12px;opacity:.75;color:inherit;margin:0}
.pnl .hero .cv .row{margin-top:6px;gap:6px;flex-wrap:nowrap}.pnl .hero .cv .ib{width:36px;height:36px;flex:none;color:#fff;border-color:rgba(255,255,255,.28)}.pnl .hero .cv .ib.sl.on{background:#fff;color:#141826;border-color:#fff}
.pn .aq{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;align-items:stretch;padding:12px;gap:8px;border-radius:18px;box-shadow:none;height:100%;box-sizing:border-box}
.pn .aqi{grid-area:1/1/2/2;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 8px;align-self:start}.pn .aql{display:block;font-size:11.5px;margin:0}.pn .aqq{font-size:17px;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;overflow-wrap:normal}.pn .aqs2{font-size:11.5px;opacity:.75;grid-column:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pn .aqp{grid-column:2;grid-row:1/span 3;width:40px;height:40px;align-self:center}
.pn .aqv{grid-area:2/1/3/2;min-height:0;display:flex;align-items:center;justify-content:center}.pn .aqs{width:auto;height:100%;max-height:150px;min-height:0}
.pn .aqm{grid-area:3/1/4/2;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.pn .aqb{padding:7px 8px;font-size:12.5px;justify-content:center;min-width:0;white-space:nowrap;overflow:hidden}
.pn .aqx,.pn .aqf{display:none}
}

.rsl{display:none}
:host{display:block;--r-surface:var(--ha-card-background,var(--card-background-color,#fff));--r-fg:var(--primary-text-color,#14191f);--r-fg2:var(--secondary-text-color,#5b6672);--r-line:var(--divider-color,rgba(0,0,0,.12));--r-acc:#3987e5;--r-warm:#ef8a3c;--r-ok:#1baf7a;--r-bad:#e34948}
*{box-sizing:border-box}
.wrap{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px;padding:4px 0 24px}
.wrap.pad{padding:max(16px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left))}
.full{grid-column:1/-1}.hc3,.hcol{display:contents}.half{grid-column:span 6}
.hero{position:relative;border-radius:28px;overflow:hidden;color:#fff;min-height:300px;background:#0d1328;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.glow{position:absolute;inset:-20%;filter:blur(60px);opacity:.95;transition:opacity 1.5s}
.glow i{position:absolute;width:45%;height:60%;border-radius:50%;animation:drift 22s ease-in-out infinite alternate;transition:background 1.5s}
.glow i:nth-child(2){animation-duration:28s;animation-delay:-6s}.glow i:nth-child(3){animation-duration:34s;animation-delay:-12s}.glow i:nth-child(4){animation-duration:26s;animation-delay:-3s}.glow i:nth-child(5){animation-duration:31s;animation-delay:-9s}
@keyframes drift{0%{transform:translate(0,0) scale(1)}50%{transform:translate(8%,-6%) scale(1.15)}100%{transform:translate(-6%,8%) scale(.95)}}
@media (prefers-reduced-motion:reduce){.glow i{animation:none}}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,10,24,.15),rgba(6,10,24,.55))}
.hin{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:18px;padding:24px 26px 22px}
.loc{font-size:14px;opacity:.9;font-weight:500;display:flex;align-items:center;gap:6px}
.rbr{display:flex;flex-wrap:wrap;column-gap:6px}.back.rlk{padding:5px 6px 5px 11px;gap:5px}.back{font:inherit;display:inline-flex;align-items:center;gap:2px;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.28);color:#fff;border-radius:999px;padding:5px 13px 5px 6px;font-size:13.5px;font-weight:600;cursor:pointer;backdrop-filter:blur(6px);margin-bottom:10px}
.title{font-size:clamp(30px,5vw,44px);font-weight:650;letter-spacing:-.02em;margin:4px 0 2px}
.big{font-size:clamp(56px,9vw,92px);font-weight:200;line-height:1;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.big small{font-size:.34em;font-weight:400;letter-spacing:0;opacity:.85;margin-left:6px;vertical-align:.9em}
.sub{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:15px;opacity:.95;margin-top:6px}
.sub span{display:inline-flex;align-items:center;gap:4px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
.chip{display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.24);border-radius:999px;padding:4px 11px;font-size:12px;font-weight:600;backdrop-filter:blur(6px)}
.chip.warn{background:rgba(227,73,72,.55)}.chip.heat{background:rgba(239,138,60,.6)}
.dial{display:flex;flex-direction:column;align-items:center;gap:8px}
.dial svg{width:200px;height:200px}
.dial .row{display:flex;gap:8px;align-items:center}
.rb{font:inherit;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.16);color:#fff;border-radius:999px;min-width:40px;height:40px;padding:0 14px;font-size:15px;font-weight:650;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;backdrop-filter:blur(6px)}
.rb:hover{background:rgba(255,255,255,.26)}.rb.on{background:rgba(239,138,60,.75);border-color:transparent}
.rb:focus-visible,.btn:focus-visible,.lt:focus-visible,.sc:focus-visible{outline:2px solid var(--r-acc);outline-offset:2px}
.blk{background:var(--r-surface);color:var(--r-fg);border-radius:24px;padding:18px 20px;border:1px solid var(--r-line);min-width:0}
.bh{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}
.bh h2{margin:0;font-size:18px;font-weight:650;letter-spacing:-.01em;display:flex;align-items:center;gap:8px}
.bh p{margin:0;color:var(--r-fg2);font-size:13px}
.btn{font:inherit;font-size:13px;font-weight:600;border:1px solid var(--r-line);background:transparent;color:var(--r-fg);border-radius:999px;padding:6px 14px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.btn:hover{background:var(--r-line)}
.lights{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
.lt{position:relative;border-radius:20px;padding:14px;min-height:128px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;border:1px solid var(--r-line);background:var(--r-surface);cursor:pointer;overflow:hidden;transition:background .6s,box-shadow .6s,color .3s;text-align:left;font:inherit;color:var(--r-fg)}
.lt.on{color:#1d1206;border-color:transparent}
.lt .ic{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--r-line)}
.lt.on .ic{background:rgba(255,255,255,.55)}
.lt .n{font-weight:650;font-size:14.5px}.lt .s{font-size:12.5px;opacity:.75}
.fx{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:12px;margin-bottom:12px}.fx:empty{display:none}
.fxi{border-radius:22px;overflow:hidden;background:radial-gradient(130% 100% at 50% 0%,#1d2438 0%,#0d111c 70%);color:#fff;display:flex;flex-direction:column;box-shadow:0 10px 26px rgba(0,0,0,.18)}
.fxs{height:190px;padding:0 10px}.fxs svg{width:100%;height:100%;display:block}
.fxb{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:14px;align-items:center;padding:10px 14px 14px}
.fxt{cursor:pointer}.fxt .n{font-weight:650;font-size:15px}.fxt .s{font-size:12.5px;opacity:.7;white-space:nowrap}
.fxb input[type=range]{width:100%;margin:0;accent-color:#ffd27a;cursor:pointer}.fxi:not(.on) .fxb input[type=range]{accent-color:#6b7385}
.sw{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:0 14px 14px}
.swb{width:25px;height:25px;border-radius:50%;border:2px solid rgba(255,255,255,.25);cursor:pointer;padding:0;flex:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)}
.swb.on{border-color:#fff;box-shadow:0 0 0 2px rgba(255,255,255,.35)}
.swd{width:1px;height:20px;background:rgba(255,255,255,.18);margin:0 2px}
.fxs{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation}
.fxp{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}.fxi.on .fxp{background:#ffd27a;color:#2a1a05;border-color:transparent}
.lt input[type=range]{width:100%;margin:0;accent-color:#fff;cursor:pointer}
.lt:not(.on) input[type=range]{accent-color:var(--r-fg2)}
.scenes{display:flex;flex-wrap:wrap;gap:8px}
.sc{font:inherit;font-size:13px;font-weight:600;border:1px solid var(--r-line);background:var(--r-surface);color:var(--r-fg);border-radius:999px;padding:6px 14px 6px 6px;display:inline-flex;align-items:center;gap:8px;cursor:pointer}
.sc i{width:22px;height:22px;border-radius:50%;flex:none}
.sc.on{background:var(--r-fg);color:var(--r-surface);border-color:transparent}
.covers{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.covers.scene{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.cvs{display:grid;grid-template-columns:112px minmax(0,1fr) auto;gap:14px;align-items:center;border-radius:22px;padding:14px;background:radial-gradient(130% 100% at 50% 0%,#1d2438 0%,#0d111c 70%);color:#fff;box-shadow:0 10px 26px rgba(0,0,0,.18)}
.cvw{position:relative;cursor:ns-resize;touch-action:none;-webkit-user-select:none;user-select:none}.cvw.np{cursor:default;touch-action:auto}.cvw svg{width:100%;height:auto;max-height:170px;display:block}
.cvp{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);background:rgba(10,14,24,.75);backdrop-filter:blur(6px);border-radius:999px;padding:2px 9px;font-size:12px;font-weight:700;white-space:nowrap;pointer-events:none}
.cvi .n{font-weight:650;font-size:15px}.cvi .s{font-size:12.5px;opacity:.7;margin-bottom:10px}
.cvq{display:flex;flex-wrap:wrap;gap:6px}.chq{font:inherit;font-size:12px;font-weight:600;border-radius:999px;padding:5px 10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;cursor:pointer}
.cvb{display:flex;flex-direction:column;gap:8px}.ib2{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}.ib2.mv{background:#ffd27a;color:#2a1a05;border-color:transparent;animation:cvpl 1s infinite}
@keyframes cvpl{50%{opacity:.55}}
.cv{display:grid;grid-template-columns:92px minmax(0,1fr);gap:14px;align-items:center}
.win{position:relative;height:118px;border-radius:12px;border:3px solid var(--r-fg2);overflow:hidden;background:linear-gradient(180deg,#9ad0ff,#e8f4ff)}
.win:after{content:"";position:absolute;left:50%;top:0;bottom:0;border-left:3px solid var(--r-fg2);opacity:.6}
.slats{position:absolute;left:0;right:0;top:0;background:repeating-linear-gradient(180deg,#8a95a3 0 7px,#6f7a88 7px 9px);transition:height 1s;z-index:1;box-shadow:0 2px 4px rgba(0,0,0,.3)}
.cv .n{font-weight:650}.cv .s{font-size:12.5px;color:var(--r-fg2);margin-bottom:8px}
.cv .row{display:flex;gap:6px;margin-top:8px}
.cv input[type=range]{width:100%;accent-color:var(--r-acc)}
.locks{display:flex;flex-direction:column;gap:12px}
.lk{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 16px;align-items:center}
.lk .lki{width:72px;height:72px;border-radius:22px;display:flex;align-items:center;justify-content:center;color:#fff;background:var(--lk);box-shadow:0 8px 22px color-mix(in srgb,var(--lk) 45%,transparent);cursor:pointer}
.lk .n{font-weight:650}.lk .v{font-size:22px;font-weight:650;color:var(--lk)}.lk .s{font-size:12.5px;color:var(--r-fg2);display:flex;align-items:center;gap:3px}
.lk .lkb{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}
.media{display:flex;flex-direction:column;gap:10px}
.ply{position:relative;border-radius:22px;overflow:hidden;color:#fff;background:#141826;box-shadow:0 12px 30px rgba(0,0,0,.22)}
.pbg{position:absolute;inset:-30px;background-size:cover;background-position:center;filter:blur(28px) saturate(1.4);opacity:.75;transform:scale(1.1)}
.psh{position:absolute;inset:0;background:linear-gradient(160deg,rgba(14,18,30,.35),rgba(14,18,30,.85))}
.ply>*:not(.pbg):not(.psh){position:relative}
.pin{display:grid;grid-template-columns:128px minmax(0,1fr);gap:18px;padding:18px 18px 10px;align-items:center}
.pcv{position:relative;width:128px;height:128px;border-radius:18px;overflow:hidden;background:linear-gradient(135deg,#3a4a8a,#8a3a7a);display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(0,0,0,.4)}
.pcv img{width:100%;height:100%;object-fit:cover}
.pst{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px;text-align:center}.pst b{font-size:19px;font-weight:800;line-height:1.1;letter-spacing:-.01em;overflow-wrap:anywhere}
.plb{font-size:12px;opacity:.75;display:flex;align-items:center;gap:5px;text-transform:none}
.pti{font-size:22px;font-weight:700;line-height:1.15;margin-top:4px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.par{font-size:14px;opacity:.8;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ppg{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:11.5px;opacity:.85;font-variant-numeric:tabular-nums}.pgb{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.2);overflow:hidden}.pgb i{display:block;height:100%;background:#fff;border-radius:3px}
.plive{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;background:rgba(255,255,255,.14);border-radius:999px;padding:3px 10px}.plive i{width:7px;height:7px;border-radius:50%;background:#ff5a5a}.ply.plyon .plive i{animation:cvpl 1.2s infinite}
.pct{display:flex;align-items:center;gap:10px;margin-top:12px}
.pb ha-icon,.rk ha-icon,.ib2 ha-icon,.fxp ha-icon{display:flex;align-items:center;justify-content:center;margin:auto}.pb,.rk,.ib2,.fxp{padding:0;line-height:1}
.pb{width:40px;height:40px;border-radius:50%;border:none;background:rgba(255,255,255,.1);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}.pb.big{width:58px;height:58px;background:#fff;color:#141826}.pb.act{background:#ffd27a;color:#2a1a05}.pb.sm{width:34px;height:34px;background:transparent}
.pvo{display:flex;align-items:center;gap:8px;padding:4px 18px 8px}.pvo input{flex:1;accent-color:#fff}.pvo span{font-size:12px;opacity:.8;min-width:38px;text-align:right;font-variant-numeric:tabular-nums}
.pfv{display:flex;gap:8px;overflow-x:auto;padding:4px 18px 16px;scrollbar-width:none}.pfv::-webkit-scrollbar{display:none}
.pfc{flex:none;font:inherit;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:7px 13px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#fff;cursor:pointer}.pfc.on{background:#fff;color:#141826;border-color:transparent}
.eq{position:absolute;right:8px;bottom:8px;display:flex;gap:2px;align-items:flex-end;height:16px;padding:3px 4px;border-radius:6px;background:rgba(0,0,0,.45)}.eq b{width:3px;background:#fff;border-radius:1px;animation:eqb 1s infinite ease-in-out}.eq b:nth-child(2){animation-delay:-.4s}.eq b:nth-child(3){animation-delay:-.7s}.eq b:nth-child(4){animation-delay:-.2s}
.eq.sm{position:static;background:none;padding:0;height:12px}.eq.sm b{background:#141826}
@keyframes eqb{0%,100%{height:25%}50%{height:100%}}
.tvc{position:relative;border-radius:22px;overflow:hidden;color:#fff;background:#11151f;box-shadow:0 12px 30px rgba(0,0,0,.22)}
.tvi{position:relative;aspect-ratio:16/9;max-height:260px;width:100%;background:radial-gradient(120% 120% at 30% 20%,#25304f,#0d111c);overflow:hidden}
.tvi img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.tvn{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:.35}
.tvg{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,12,20,.45) 0%,rgba(10,12,20,0) 35%,rgba(10,12,20,.15) 55%,rgba(10,12,20,.92) 100%)}
.tvt{position:absolute;left:14px;right:14px;top:12px;display:flex;gap:8px;align-items:center}.tvt .plive{margin-top:0}
.tvch{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;background:rgba(10,14,24,.6);backdrop-filter:blur(6px);border-radius:999px;padding:3px 10px}
.tvb{position:absolute;left:16px;right:16px;bottom:12px}.tvb .pti{font-size:24px;text-shadow:0 2px 8px rgba(0,0,0,.5)}
.tvl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:clamp(30px,8vw,54px);font-weight:800;letter-spacing:-.02em;opacity:.22;text-align:center;padding:0 20px}
.tvp{font-weight:800;opacity:.6;font-size:15px}
.rmt{display:flex;flex-wrap:wrap;justify-content:space-around;gap:12px;align-items:center;padding:6px 12px 4px}
.rpad{display:grid;grid-template-columns:repeat(3,40px);grid-template-rows:repeat(3,40px);gap:4px;background:rgba(255,255,255,.06);border-radius:50%;padding:8px}
.rpad .u{grid-column:2;grid-row:1}.rpad .l{grid-column:1;grid-row:2}.rpad .ok{grid-column:2;grid-row:2;background:#fff;color:#141826;font-weight:800;font-size:13px}.rpad .r{grid-column:3;grid-row:2}.rpad .d{grid-column:2;grid-row:3}
.rk{width:40px;height:40px;border-radius:50%;border:none;background:rgba(255,255,255,.1);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;font:inherit}.rpad .rk:not(.ok){background:transparent}
.rcol{display:grid;grid-template-columns:repeat(2,40px);gap:8px;justify-content:center}
.tvc2 .pct{padding:12px 16px 4px;margin-top:0;justify-content:center}
.aq{display:grid;grid-template-columns:120px minmax(0,1fr);gap:6px 16px;border-radius:22px;padding:16px;color:#fff;background:radial-gradient(120% 100% at 0% 0%,color-mix(in srgb,var(--aq) 22%,#1b2234) 0%,#0e121c 70%);box-shadow:0 12px 30px rgba(0,0,0,.2)}
.aqv{grid-row:span 1}.aqs{width:126px;height:auto;display:block}
.aqs .fl{opacity:0;animation:aqfl 2.4s infinite ease-out}.aqs .f1{animation-delay:.8s}.aqs .f2{animation-delay:1.6s}
@keyframes aqfl{0%{opacity:0;transform:translateY(8px)}30%{opacity:.9}100%{opacity:0;transform:translateY(-14px)}}
.aqi{align-self:center;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;align-items:center}.aqi>div{grid-column:1}.aqi .aqp{grid-column:2;grid-row:1/span 3}.aql{font-size:12px;opacity:.7;text-transform:uppercase;letter-spacing:.06em}.aqq{font-size:clamp(20px,5.2vw,28px);overflow-wrap:anywhere;font-weight:700;color:var(--aq);line-height:1.1;margin:2px 0 4px}.aqs2{font-size:13px;opacity:.8}
.aqp.on{background:var(--aq);color:#0c1a10;border-color:transparent}
.aqm,.aqx{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}
.aqb{font:inherit;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:7px 12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#fff;cursor:pointer}.aqb.on{background:var(--aq);color:#0c1a10;border-color:transparent}
.aqt{font:inherit;font-size:12.5px;display:inline-flex;align-items:center;gap:6px;border-radius:14px;padding:7px 10px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;cursor:pointer}.aqt b{font-weight:700;opacity:.8}.aqt.on{border-color:rgba(255,255,255,.4);background:rgba(255,255,255,.14)}
.aqf{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;align-items:center;margin-top:4px}.aqf>div:first-child{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;opacity:.85}.aqf>div:first-child span{display:inline-flex;align-items:center;gap:5px}
.aqf .mb{grid-column:1;height:6px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}.aqf .mb i{display:block;height:100%;background:var(--aq)}.aqr{grid-column:2;grid-row:1/span 2;color:#fff;border-color:rgba(255,255,255,.25)}
.md{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;border:1px solid var(--r-line);border-radius:18px;padding:10px 12px}
.md .ic{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:var(--r-line)}
.md.on .ic{background:var(--r-acc);color:#fff}
.md .n{font-weight:650}.md .s{font-size:12.5px;color:var(--r-fg2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.md .ctl{display:flex;gap:6px;align-items:center}
.md .x{grid-column:2/-1;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.md .x input[type=range]{flex:1;min-width:120px;accent-color:var(--r-acc)}
.md select{font:inherit;font-size:13px;border:1px solid var(--r-line);border-radius:10px;padding:5px 8px;background:var(--r-surface);color:var(--r-fg);max-width:180px}
.ib{font:inherit;border:1px solid var(--r-line);background:transparent;color:var(--r-fg);border-radius:12px;width:38px;height:38px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.ib:hover{background:var(--r-line)}.ib.on{background:var(--r-acc);color:#fff;border-color:transparent}
.pw{display:flex;flex-direction:column;gap:10px}
.pw .tot{display:flex;align-items:baseline;gap:6px}.pw .tot b{font-size:34px;font-weight:650;font-variant-numeric:tabular-nums}.pw .tot span{color:var(--r-fg2)}
.bar{display:flex;height:14px;border-radius:7px;overflow:hidden;background:var(--r-line);gap:2px}
.bar i{display:block;height:100%}
.pl{display:grid;grid-template-columns:12px minmax(0,1fr) auto;gap:8px;align-items:center;font-size:13.5px}
.pl i{width:12px;height:12px;border-radius:4px}.pl span:last-child{font-variant-numeric:tabular-nums;color:var(--r-fg2)}
.spark svg{display:block;width:100%;height:auto}
.ax{fill:var(--r-fg2);font-size:11px}.lb{fill:var(--r-fg);font-size:12px;font-weight:650}
.st{display:flex;flex-wrap:wrap;gap:8px}
.pill{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--r-line);border-radius:999px;padding:6px 12px;font-size:13px}
.pill.bad{border-color:var(--r-bad);color:var(--r-bad)}.pill.ok ha-icon{color:var(--r-ok)}
.msg{color:var(--r-fg2);font-size:13px}
@media (max-width:900px){.half{grid-column:1/-1}}
@media (max-width:640px){.hin{grid-template-columns:1fr;padding:20px 18px}.dial svg{width:170px;height:170px}.blk{padding:16px 14px}.lights{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* iPhone (schmal): kompaktere Kacheln, damit ein Raum nicht zu lang wird */
@media (max-width:500px){.fx>.fxi:only-child{grid-column:1/-1}.fx>.fxi:only-child .fxs{height:150px}.wrap{gap:10px;padding-bottom:16px}.wrap.pad{padding-left:max(10px,env(safe-area-inset-left));padding-right:max(10px,env(safe-area-inset-right))}
.hero{min-height:0;border-radius:22px}.hin{grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:14px 14px 14px}.back{margin-bottom:6px;font-size:12.5px;padding:3px 10px 3px 4px}.loc{font-size:12.5px}
.title{font-size:24px;margin:2px 0 0}.big{font-size:46px}.sub{font-size:13px;gap:2px 10px;margin-top:4px}.chips{gap:4px;margin-top:8px}.chip{font-size:11px;padding:3px 8px}
.dial{align-self:center;gap:4px}.dial svg{width:118px;height:118px}.dial .row{gap:4px}.dial .rb{min-width:32px;height:32px;padding:0 10px;font-size:13px}
.blk{padding:12px;border-radius:20px}.bh{margin-bottom:10px;gap:8px}.bh h2{font-size:16px}.bh p{font-size:12px}.btn{font-size:12px;padding:5px 11px}
.lights{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.lt{min-height:94px;padding:10px;border-radius:16px;gap:4px}.lt .ic{width:30px;height:30px}.lt .n{font-size:13px}.lt .s{font-size:11px}
.fx{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:8px}.fxi{border-radius:18px}.fxs{height:96px;padding:0 4px}
.fxb{grid-template-columns:minmax(0,1fr) auto;gap:6px 8px;padding:6px 10px 8px}.fxb input[type=range]{grid-column:1/-1;grid-row:2}.fxt .n{font-size:13px}.fxt .s{font-size:11px;white-space:normal}.fxp{width:32px;height:32px}
.sw{gap:4px;padding:0 10px 10px}.swb{width:19px;height:19px}.swd{display:none}
.scenes{gap:6px}.sc{font-size:12px;padding:4px 10px 4px 4px;gap:6px}.sc i{width:18px;height:18px}
.covers.scene,.covers{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.cvs{grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:10px;border-radius:18px}.cvw{grid-column:1/-1}.cvw svg{max-height:104px;margin:0 auto}.cvi .n{font-size:13px}.cvi .s{font-size:11px;margin-bottom:6px}.cvq{gap:4px}.chq{font-size:11px;padding:4px 7px}.cvb{flex-direction:row;grid-column:1/-1;justify-content:space-between}.ib2{width:34px;height:34px}
.media{gap:8px}.tvc,.ply{border-radius:18px}.tvi{max-height:170px}.tvb .pti{font-size:18px}.pti{font-size:17px}.par{font-size:12.5px}
.pin{grid-template-columns:76px minmax(0,1fr);gap:12px;padding:12px 12px 6px}.pcv{width:76px;height:76px;border-radius:14px}.pst b{font-size:13px}.pct{gap:6px;margin-top:8px}.pb{width:34px;height:34px}.pb.big{width:46px;height:46px}
.rmt{gap:8px;padding:4px 8px 2px}.rpad{grid-template-columns:repeat(3,34px);grid-template-rows:repeat(3,34px);gap:2px;padding:6px}.rk{width:34px;height:34px}.rcol{grid-template-columns:repeat(2,34px);gap:6px}
.pvo{padding:2px 12px 6px}.pfv{padding:2px 12px 12px;gap:6px}.pfc{font-size:12px;padding:5px 10px}
.aq{grid-template-columns:84px minmax(0,1fr);padding:12px;gap:6px 10px;border-radius:18px}.aqs{width:84px}.aqb{font-size:12px;padding:5px 9px}
.md{grid-template-columns:36px minmax(0,1fr) auto;gap:8px;padding:8px 10px;border-radius:16px}.md .ic{width:36px;height:36px;border-radius:12px}.ib{width:34px;height:34px}
.lk .lki{width:56px;height:56px;border-radius:18px}.lk .v{font-size:18px}
.pw .tot b{font-size:26px}.pl{font-size:12.5px}.pill{font-size:12px;padding:4px 10px}.st{gap:6px}}
.mwg{display:grid;grid-template-columns:minmax(120px,200px) 1fr;gap:18px;align-items:center}
.mwvis svg{width:100%;height:auto;display:block}
.mwv.run .gr{animation:mwgr 1.2s ease-in-out infinite}.mwv .g1{animation-delay:.4s!important}.mwv .g2{animation-delay:.8s!important}
@keyframes mwgr{0%,100%{opacity:.35}50%{opacity:1}}
.mwv .bl{transform-origin:86px 94px;animation:mwsp .6s linear infinite}@keyframes mwsp{to{transform:rotate(360deg)}}
.mwl{font-size:13px;color:var(--r-fg2);font-weight:600}.mws{font-size:26px;font-weight:700;letter-spacing:-.01em;margin:2px 0}.mwsub{font-size:13px;color:var(--r-fg2);margin-bottom:10px}
.mwbar{display:grid;grid-template-columns:1fr;gap:5px;margin-top:8px}.mwbar>div:first-child{display:flex;justify-content:space-between;align-items:center;font-size:13px}.mwbar span{display:inline-flex;align-items:center;gap:6px;color:var(--r-fg2)}.mwbar b{font-variant-numeric:tabular-nums}
.mwbar .mb{height:7px;border-radius:4px;background:var(--r-line);overflow:hidden}.mwbar .mb i{display:block;height:100%;border-radius:4px;transition:width .6s}.mwbar .mb i.chg{animation:mwch 1.4s ease-in-out infinite}@keyframes mwch{50%{opacity:.5}}
.mwc{grid-template-columns:1fr auto;column-gap:10px}.mwc>div:first-child,.mwc .mb{grid-column:1}.mwc .btn{grid-column:2;grid-row:1/span 2;align-self:center}
.mwbs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:16px}
.mwb{font:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:64px;border-radius:16px;border:1px solid var(--r-line);background:transparent;color:var(--r-fg);font-size:12.5px;font-weight:600;cursor:pointer;text-align:center;padding:8px 4px}
.mwb.on{background:#2fd27a22;border-color:#2fd27a88;color:#2fd27a}.mwb:disabled{opacity:.4;cursor:default}
.mwx ha-icon{flex-shrink:0}
.mwx{display:flex;align-items:center;gap:10px;border-radius:14px;padding:10px 12px;margin-top:14px;font-size:13px;font-weight:600;border:1px solid}
.mwx.ok{background:#2fd27a1a;border-color:#2fd27a55;color:#2fd27a}.mwx.warn{background:#f2b53b1a;border-color:#f2b53b66;color:#e0a32a}.mwx.bad{background:#5aa9f01f;border-color:#5aa9f066;color:#5aa9f0}.mwx.blue{background:#5aa9f01a;border-color:#5aa9f055;color:#5aa9f0}.mwx.mut{background:transparent;border-color:var(--r-line);color:var(--r-fg2)}
#mowplan .mwx,#mowcare>.mwx{margin-top:0}
.mwds{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:12px}
.mwd{font:inherit;font-size:13px;font-weight:700;height:40px;border-radius:12px;border:1px solid var(--r-line);background:transparent;color:var(--r-fg2);cursor:pointer}
.mwd.on{background:#2fd27a26;border-color:#2fd27a88;color:#2fd27a}.mwd.today{box-shadow:inset 0 -3px 0 var(--r-fg2)}
.mwsl{display:flex;flex-direction:column;gap:6px;margin-top:12px}
.mwse{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:12px;border:1px solid var(--r-line);cursor:pointer}.mwse>div{flex:1;display:flex;flex-direction:column}.mwse b{font-size:13.5px}.mwse span{font-size:12px;color:var(--r-fg2)}.mwse em{font-style:normal;font-weight:700;font-variant-numeric:tabular-nums}
.mwse.act{border-color:#2fd27a88;background:#2fd27a12}
.mwrow{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px;color:var(--r-fg2);cursor:pointer}.mwrow span{flex:1}
.mwset{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}
#mowcare .aqt{color:var(--r-fg);border-color:var(--r-line);background:transparent;justify-content:flex-start}#mowcare .aqt span{flex:1;text-align:left}#mowcare .aqt.on{border-color:#2fd27a88;background:#2fd27a1a}#mowcare .aqt.on b{color:#2fd27a}
#mowauto .pill{font:inherit;font-size:13px;font-weight:600;background:transparent;color:var(--r-fg2);cursor:pointer}#mowauto .pill.on{color:#2fd27a;border-color:#2fd27a88;background:#2fd27a1a}
@media (max-width:500px){.covers>.cvs:only-child{grid-column:1/-1;grid-template-columns:118px minmax(0,1fr) auto;gap:14px;padding:14px;border-radius:22px}.covers>.cvs:only-child .cvw{grid-column:auto}.covers>.cvs:only-child .cvw svg{max-height:150px}.covers>.cvs:only-child .cvi .n{font-size:18px}.covers>.cvs:only-child .cvi .s{font-size:13px;margin-bottom:10px}.covers>.cvs:only-child .cvq{display:grid;grid-template-columns:1fr 1fr;gap:6px}.covers>.cvs:only-child .chq{font-size:13px;padding:7px 4px}.covers>.cvs:only-child .cvb{flex-direction:column;grid-column:auto;gap:10px}.covers>.cvs:only-child .ib2{width:44px;height:44px}}
@media (max-width:500px){.mwg{grid-template-columns:110px 1fr;gap:12px}.mws{font-size:21px}.mwbs{gap:6px}.mwb{font-size:11px;min-height:58px}.mwset{grid-template-columns:1fr}}
@media (min-width:1000px) and (max-height:900px){.wrap{gap:10px;padding-bottom:16px}.wrap.pad{padding-left:max(10px,env(safe-area-inset-left));padding-right:max(10px,env(safe-area-inset-right))}
.hero{min-height:0;border-radius:22px}.hin{grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:14px 14px 14px}.back{margin-bottom:6px;font-size:12.5px;padding:3px 10px 3px 4px}.loc{font-size:12.5px}
.title{font-size:24px;margin:2px 0 0}.big{font-size:46px}.sub{font-size:13px;gap:2px 10px;margin-top:4px}.chips{gap:4px;margin-top:8px}.chip{font-size:11px;padding:3px 8px}
.dial{align-self:center;gap:4px}.dial svg{width:118px;height:118px}.dial .row{gap:4px}.dial .rb{min-width:32px;height:32px;padding:0 10px;font-size:13px}
.blk{padding:12px;border-radius:20px}.bh{margin-bottom:10px;gap:8px}.bh h2{font-size:16px}.bh p{font-size:12px}.btn{font-size:12px;padding:5px 11px}
.lights{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.lt{min-height:94px;padding:10px;border-radius:16px;gap:4px}.lt .ic{width:30px;height:30px}.lt .n{font-size:13px}.lt .s{font-size:11px}
.fx{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:8px}.fxi{border-radius:18px}.fxs{height:96px;padding:0 4px}
.fxb{grid-template-columns:minmax(0,1fr) auto;gap:6px 8px;padding:6px 10px 8px}.fxb input[type=range]{grid-column:1/-1;grid-row:2}.fxt .n{font-size:13px}.fxt .s{font-size:11px;white-space:normal}.fxp{width:32px;height:32px}
.sw{gap:4px;padding:0 10px 10px}.swb{width:19px;height:19px}.swd{display:none}
.scenes{gap:6px}.sc{font-size:12px;padding:4px 10px 4px 4px;gap:6px}.sc i{width:18px;height:18px}
.covers.scene,.covers{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.cvs{grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:10px;border-radius:18px}.cvw{grid-column:1/-1}.cvw svg{max-height:104px;margin:0 auto}.cvi .n{font-size:13px}.cvi .s{font-size:11px;margin-bottom:6px}.cvq{gap:4px}.chq{font-size:11px;padding:4px 7px}.cvb{flex-direction:row;grid-column:1/-1;justify-content:space-between}.ib2{width:34px;height:34px}
.media{gap:8px}.tvc,.ply{border-radius:18px}.tvi{max-height:170px}.tvb .pti{font-size:18px}.pti{font-size:17px}.par{font-size:12.5px}
.pin{grid-template-columns:76px minmax(0,1fr);gap:12px;padding:12px 12px 6px}.pcv{width:76px;height:76px;border-radius:14px}.pst b{font-size:13px}.pct{gap:6px;margin-top:8px}.pb{width:34px;height:34px}.pb.big{width:46px;height:46px}
.rmt{gap:8px;padding:4px 8px 2px}.rpad{grid-template-columns:repeat(3,34px);grid-template-rows:repeat(3,34px);gap:2px;padding:6px}.rk{width:34px;height:34px}.rcol{grid-template-columns:repeat(2,34px);gap:6px}
.pvo{padding:2px 12px 6px}.pfv{padding:2px 12px 12px;gap:6px}.pfc{font-size:12px;padding:5px 10px}
.aq{grid-template-columns:84px minmax(0,1fr);padding:12px;gap:6px 10px;border-radius:18px}.aqs{width:84px}.aqb{font-size:12px;padding:5px 9px}
.md{grid-template-columns:36px minmax(0,1fr) auto;gap:8px;padding:8px 10px;border-radius:16px}.md .ic{width:36px;height:36px;border-radius:12px}.ib{width:34px;height:34px}
.lk .lki{width:56px;height:56px;border-radius:18px}.lk .v{font-size:18px}
.pw .tot b{font-size:26px}.pl{font-size:12.5px}.pill{font-size:12px;padding:4px 10px}.st{gap:6px}
.wrap.pad{padding-top:max(10px,env(safe-area-inset-top));padding-left:14px;padding-right:14px}.hin{padding:12px 18px}.big{font-size:52px}.dial svg{width:112px;height:112px}
.hc3{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:start}.hcol{display:flex;flex-direction:column;gap:10px;min-width:0}
.lights{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.fx{grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}.fxs{height:112px}.tvi{max-height:110px}
.hcol .lights{grid-template-columns:repeat(3,minmax(0,1fr))}.hcol .lt{min-height:76px;padding:8px 10px}
.pin{grid-template-columns:54px minmax(0,1fr);gap:10px;padding:10px 10px 4px}.pcv{width:54px;height:54px;border-radius:12px}.pcv .pst b{font-size:10px}.pti{font-size:15px}.par{font-size:11.5px}.pct{margin-top:4px}.pb{width:30px;height:30px}.pb.big{width:38px;height:38px}
.pvo{padding:0 10px 4px}.pfv{padding:0 10px 10px}.pfc{font-size:11.5px;padding:4px 9px}.md{padding:6px 10px}.md .ic{width:30px;height:30px}}
@media (min-width:1000px) and (max-height:900px){.mwg{grid-template-columns:110px 1fr;gap:12px}.mws{font-size:21px}.mwbs{gap:6px}.mwb{font-size:11px;min-height:58px}.mwset{grid-template-columns:1fr}}
.wdf{position:relative;box-sizing:border-box;background:#efede8;border:1px solid rgba(0,0,0,.25);border-radius:8%;padding:7.5%;container-type:inline-size;cursor:pointer}.wdc{position:absolute;left:3.6%;top:48.7%;width:2.6%;height:2.6%;border-radius:50%;background:#15171c}
.wds{height:100%;box-sizing:border-box;background:#05070d;border-radius:2px;color:#dbe6ff;display:flex;flex-direction:column;align-items:center;padding:9cqw 5cqw 6cqw;line-height:1;font-weight:800;text-align:center}.wdt{font-size:22cqw;font-weight:800}.wdd{font-size:5.9cqw;font-weight:600;margin-top:3cqw}
.dial .wdf{width:200px;height:200px}@media (max-width:640px){.dial .wdf{width:170px;height:170px}}@media (max-width:500px){.dial .wdf{width:118px;height:118px}.dial.wdp{align-self:start}.dial.wdp>.row{display:none}.back+.loc{display:none}}@media (min-width:1000px) and (max-height:900px){.dial .wdf{width:112px;height:112px}}
.wdso{font-style:normal;font-size:8.6cqw;font-weight:700;margin-top:auto;white-space:nowrap}.wdso.h{color:#ffb25e}.wdso.o{color:#8a94a3}.wdb{display:flex;justify-content:space-between;width:100%;margin-top:auto;font-size:12.3cqw}
`;

class RaumCard extends HTMLElement {
  setConfig(c) {
    if (!c) throw new Error('Konfiguration fehlt');
    this.c = { lights: [], switches: [], sockets: [], covers: [], media: [], power: [], windows: [], batteries: [], locks: [], fixtures: [], ...c };
  }
  getCardSize() { return 16; }
  getGridOptions() { return { columns: 'full', rows: 'auto' }; }
  s(e) { return e && this._hass ? this._hass.states[e] : undefined; }
  n(e) { const s = this.s(e); const v = s ? parseFloat(s.state) : NaN; return isNaN(v) ? null : v; }
  call(d, sv, data) { return this._hass.callService(d, sv, data); }
  set hass(h) {
    this._hass = h;
    if (!this.root) this.build();
    if (this._hs && !this._hlT) this._hlT = setTimeout(() => { this._hlT = null; this.hLay(); }, 400);
    const parts = { hero: this.kHero(), locks: this.kLocks(), lights: this.kLights(), sockets: this.kSockets(), scenes: this.kScenes(), covers: this.kCovers(), purifier: this.kPurifier(), mower: this.kMower(), media: this.kMedia(), power: this.kPower(), status: this.kStatus() };
    for (const [k, v] of Object.entries(parts)) {
      if (this._k[k] === v) continue;
      if (this._busy === k) { this._dirty = true; continue; }
      this._k[k] = v; this['r_' + k]();
    }
    if (this._fit && !this._fitR) this._fitR = requestAnimationFrame(() => { this._fitR = 0; this._fit(); });
    if (this.c.history !== false && (!this._histAt || Date.now() - this._histAt > 10 * 60e3)) this.loadHist();
  }
  ks(list) { return list.map(e => { const s = this.s(e); return s ? s.state + JSON.stringify(s.attributes) : '-'; }).join('|'); }
  build() {
    this._k = {};
    this.root = this.attachShadow({ mode: 'open' });
    const c = this.c;
    this.root.innerHTML = `<style>${R_CSS}${R_FCSS}</style><div class="wrap ${c.inset === 'ipad' && /iPad/.test(navigator.userAgent) ? 'pad' : ''}">
      <div class="hero full" id="hero"><div class="glow" id="glow"><i></i><i></i><i></i><i></i><i></i></div><div class="shade"></div><div class="hin" id="hin"></div></div>
      ${c.mower ? `<div class="blk full mw" id="mowmain"></div><div class="blk half"><div class="bh"><h2>${R_icon('mdi:calendar-clock', 20)}Zeitplan</h2><div id="mowauto"></div></div><div id="mowplan"></div></div><div class="blk half"><div class="bh"><h2>${R_icon('mdi:wrench-cog', 20)}Wartung & Einstellungen</h2></div><div id="mowcare"></div></div>` : ''}
      ${c.lights.length || c.switches.length ? `<div class="blk full"><div class="bh"><h2>${R_icon('mdi:lightbulb-group', 20)}Licht</h2><div id="lact"></div></div><div class="fx" id="fixtures"></div><div class="lights" id="lights"></div></div>` : ''}
      ${c.sockets.length ? `<div class="blk full sk"><div class="bh"><h2>${R_icon(c.sockets_icon || 'mdi:power-socket-de', 20)}${R_esc(c.sockets_title || 'Steckdosen')}</h2></div><div class="lights" id="sockets"></div></div>` : ''}
      ${c.scene_select ? `<div class="blk full"><div class="bh"><h2>${R_icon('mdi:palette', 20)}Lichtszenen</h2><button class="btn" data-act="scmore" id="scmore"></button></div><div class="scenes" id="scenes"></div></div>` : ''}
      ${c.locks.length ? `<div class="blk half"><div class="bh"><h2>${R_icon('mdi:lock-smart', 20)}Türschloss</h2></div><div class="locks" id="locks"></div></div>` : ''}
      ${c.covers.length ? `<div class="blk half"><div class="bh"><h2>${R_icon('mdi:window-shutter', 20)}Rollläden</h2><div style="display:flex;gap:6px"><button class="btn" data-act="covall" data-sv="open_cover">${R_icon('mdi:arrow-up', 16)}Alle auf</button><button class="btn" data-act="covall" data-sv="close_cover">${R_icon('mdi:arrow-down', 16)}Alle zu</button></div></div><div class="covers" id="covers"></div></div>` : ''}
      ${c.purifier ? `<div class="blk half"><div class="bh"><h2>${R_icon('mdi:air-purifier', 20)}${R_esc(c.purifier.name || 'Luftreiniger')}</h2></div><div id="purifier"></div></div>` : ''}
      ${c.media.length ? `<div class="blk half"><div class="bh"><h2>${R_icon('mdi:television-play', 20)}Medien</h2></div><div class="media" id="media"></div></div>` : ''}
      ${c.power.length ? `<div class="blk half"><div class="bh"><h2>${R_icon('mdi:lightning-bolt', 20)}Strom jetzt</h2><p>Leistung der Messsteckdosen</p></div><div class="pw" id="power"></div></div>` : ''}
      ${c.temperature && c.history !== false ? `<div class="blk half"><div class="bh"><h2>${R_icon('mdi:chart-bell-curve', 20)}Raumklima · 24 h</h2><p id="histsub"></p></div><div class="spark" id="spark"><div class="msg">Lade Verlauf …</div></div></div>` : ''}
      ${c.windows.length || c.batteries.length ? `<div class="blk half"><div class="bh"><h2>${R_icon('mdi:shield-check-outline', 20)}Status</h2></div><div class="st" id="status"></div></div>` : ''}
    </div>`;
    if (!c.mower && c.tablet !== 'classic' && matchMedia('(min-width:1000px) and (max-height:900px)').matches) this.dash();
    else { const hs = [...this.root.querySelectorAll('.wrap>.half')], sk = matchMedia('(min-width:1000px) and (max-height:900px)').matches && this.root.querySelector('.wrap>.sk'); if (hs.length > 1) { if (sk) hs.push(sk); const b = document.createElement('div'); b.className = 'hc3'; b.innerHTML = '<div class="hcol"></div><div class="hcol"></div><div class="hcol"></div>'; hs[0].before(b); hs.forEach(h => b.firstChild.appendChild(h)); this._hs = hs; window.addEventListener('resize', () => this.hLay()); } }
    this.$ = (id) => this.root.getElementById(id);
    setInterval(() => { const t = this.root.querySelector('.wdt'); if (t) t.textContent = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); }, 20000);
    const R = this.root;
    R.addEventListener('click', (ev) => this.onClick(ev));
    R.addEventListener('pointerdown', (ev) => { const t = ev.target.closest('[data-busy]'); if (t) this._busy = t.dataset.busy; });
    const lpEnd = () => { clearTimeout(this._lpT); this._lpT = null; };
    R.addEventListener('pointerdown', (ev) => {
      const g = ev.target.closest('.fxs [data-act=toggle]'); if (!g) return;
      const x0 = ev.clientX, y0 = ev.clientY; this._lpXY = [x0, y0]; lpEnd();
      this._lpT = setTimeout(() => { this._lpT = null; this._lp = Date.now(); if (navigator.vibrate) navigator.vibrate(15); this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: g.dataset.e } })); }, 550);
    });
    R.addEventListener('pointermove', (ev) => { if (this._lpT && this._lpXY && Math.hypot(ev.clientX - this._lpXY[0], ev.clientY - this._lpXY[1]) > 10) lpEnd(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => R.addEventListener(n, lpEnd));
    R.addEventListener('contextmenu', (ev) => { if (ev.target.closest('.fxs')) ev.preventDefault(); });
    R.addEventListener('pointerdown', (ev) => {
      const sv = ev.target.closest('.cvsvg'); if (!sv) return;
      ev.preventDefault(); this._busy = 'covers'; const r = sv.getBoundingClientRect(), vb = sv.viewBox.baseVal, k = r.height / vb.height, gy = +sv.dataset.gy, gh = +sv.dataset.gh;
      const lab = sv.parentElement.querySelector('.cvp'), shg = sv.querySelector('.cvsh');
      const pos = (y) => Math.max(0, Math.min(100, Math.round((100 - ((y - r.top) / k - gy) / gh * 100) / 5) * 5));
      const draw = (p) => { lab.textContent = p >= 99 ? 'offen' : p <= 1 ? 'zu' : p + ' %'; shg.style.transition = 'none'; shg.setAttribute('transform', `translate(0 ${Math.round(gh * (100 - p) / 100) - gh})`); };
      let p = pos(ev.clientY); draw(p);
      const mvh = (e2) => { p = pos(e2.clientY); draw(p); };
      const up = () => { window.removeEventListener('pointermove', mvh); window.removeEventListener('pointerup', up); this.call('cover', 'set_cover_position', { entity_id: sv.dataset.e, position: p }); setTimeout(() => this.release(), 600); };
      window.addEventListener('pointermove', mvh); window.addEventListener('pointerup', up);
    });
    R.addEventListener('input', (ev) => { const t = ev.target; if (t.dataset.live) { const o = R.getElementById(t.dataset.live); if (o) o.textContent = t.value + (t.dataset.unit || ''); } });
    R.addEventListener('change', (ev) => this.onChange(ev));
    const ro = new ResizeObserver(() => { const el = this.$('spark'); if (el && this._hist && Math.abs(el.clientWidth - (this._sw || 0)) > 8) this.r_hist(); });
    if (this.$('spark')) ro.observe(this.$('spark'));
  }
  // Tablet quer: links Raumtafel, rechts ein Bedienfeld
  dash() {
    const R = this.root, w = R.querySelector('.wrap'), $ = (id) => R.getElementById(id), c = this.c;
    this._pn = 1; w.classList.add('pnl');
    const pn = document.createElement('div'); pn.className = 'pn';
    const L = document.createElement('div'), M = document.createElement('div'); L.className = 'pcl'; M.className = 'pcm';
    const ph = (to, ic, t, act = '') => { const d = document.createElement('div'); d.className = 'ph'; d.innerHTML = `${R_icon(ic, 18)}${t}<span>${act}</span>`; to.appendChild(d); return d; };
    const take = (to, id) => { const e = $(id); if (e) to.appendChild(e); return e; };
    if ($('fixtures') || $('lights')) { const h = ph(L, 'mdi:lightbulb-group', 'Licht'); h.lastChild.appendChild($('lact')); take(L, 'fixtures'); take(L, 'lights'); take(L, 'sockets'); }
    else if ($('sockets')) { ph(L, c.sockets_icon || 'mdi:power-socket-de', R_esc(c.sockets_title || 'Steckdosen')); take(L, 'sockets'); }
    if ($('scenes')) { const d = document.createElement('div'); d.className = 'scw'; d.append($('scenes'), $('scmore')); L.appendChild(d); }
    // Klima-Kachel links unter dem Wall Display: die Rollläden
    const hero = R.querySelector('.hero');
    if ($('covers')) { const kl = document.createElement('div'); kl.className = 'kl'; kl.innerHTML = `<div class="klh">${R_icon('mdi:window-shutter', 16)}Rollläden<span><button class="btn" data-act="covall" data-sv="open_cover" aria-label="Alle auf">${R_icon('mdi:arrow-up', 14)}Alle</button><button class="btn" data-act="covall" data-sv="close_cover" aria-label="Alle zu">${R_icon('mdi:arrow-down', 14)}Alle</button></span></div>`; kl.appendChild($('covers')); hero.appendChild(kl); hero.classList.add('hp'); }
    // darunter: Musik, TV und Luftreiniger nebeneinander
    take(M, 'media');
    if ($('purifier')) { const pb = $('purifier').closest('.blk'), d = document.createElement('div'); d.className = 'pcp'; M.appendChild(d); ph(d, 'mdi:air-purifier', R_esc(c.purifier.name || 'Luftreiniger')); take(d, 'purifier'); if (pb) pb.remove(); }
    const ex = ['locks'].map(id => $(id) && $(id).closest('.blk')).filter(Boolean); if (ex.length) { const bx = document.createElement('div'); bx.className = 'bx'; ex.forEach(b => bx.appendChild(b)); L.appendChild(bx); }
    take(L, 'status');
    [L, M].forEach(x => { if (x.children.length) pn.appendChild(x); });
    [...w.children].forEach(x => { if (!x.classList.contains('hero')) x.remove(); }); w.appendChild(pn);
    // Wall Display und Leuchten-Bilder so groß wie möglich, ohne dass links etwas scrollt
    const fit = () => {
      // Wall Display klein, Rollläden mind. 84 px
      if (hero.classList.contains('hp')) { const kl = hero.querySelector('.kl'), n = kl.querySelectorAll('.cvs,.cv').length, need = kl.firstChild.offsetHeight + 18 + n * 98; for (const wd of [150, 140, 130, 120, 110, 100]) { w.style.setProperty('--wd', wd + 'px'); if ($('hin').getBoundingClientRect().bottom + need <= hero.getBoundingClientRect().bottom) break; } }
      const top = Math.max(0, w.getBoundingClientRect().top), H = innerHeight - top - 8; w.style.setProperty('--pnh', H + 'px');
      const nf = L.querySelectorAll('.fxi').length; pn.style.setProperty('--fcol', nf <= 4 ? Math.max(1, nf) : Math.ceil(nf / 2)); L.classList.remove('scr'); pn.classList.remove('scw2');
      // Licht-Leiste so hoch wie möglich, Rest muss passen
      const mc = (M.querySelector('.media') ? M.querySelector('.media').children.length : 0) + M.querySelectorAll('.pcp').length; const tv = !!M.querySelector('.tvc.on'), k = Math.max(1, Math.min(3, mc)); pn.style.setProperty('--mct', tv && k > 1 ? `minmax(0,1.45fr) repeat(${k - 1},minmax(0,1fr))` : `repeat(${k},minmax(0,1fr))`);
      let tvMin = 0; const tvOk = () => { const ti = M.querySelector('.tvc.on .tvi'); return !ti || ti.offsetHeight >= tvMin; };
      const fits = () => !M.children.length || tvOk() && (M.scrollHeight <= M.clientHeight + 1 && [...M.querySelectorAll('.ply,.tvc,.md,.pcp')].every(x => { const bt = x.getBoundingClientRect().bottom + 1; return [...x.children].every(k => getComputedStyle(k).position === 'absolute' || k.getBoundingClientRect().bottom <= bt); }));
      // Kinder einzeln messen (.pbg zählt nicht)
      // sonst TV kompakter, Leuchten bis 60 px, zuletzt scrollen
      // Sender umbrechen (pw), sonst wischbare Reihe
      pn.classList.remove('tk', 'tks', 'pw'); let ok = false;
      const H1 = [176, 164, 152, 140, 128, 116], H2 = [116, 104, 92, 80, 70, 60];
      // TV-Vorschau mind. 110 px
      for (const [pw, tk, fh, mn] of [...H1.map(f => [1, 0, f, 110]), ...H2.slice(0, 3).map(f => [1, 1, f, 110]), ...H1.map(f => [0, 0, f, 110]), ...H2.map(f => [0, 1, f, 110]), ...H2.map(f => [0, 1, f, 0])]) { tvMin = mn; pn.classList.toggle('pw', !!pw); pn.classList.toggle('tk', !!tk); pn.style.setProperty('--fh', fh + 'px'); if (fits()) { ok = true; break; } }
      if (!ok) { pn.classList.add('tks'); if (L.scrollHeight > L.clientHeight + 1) L.classList.add('scr'); }
      else if (L.querySelector('.scw') && !pn.classList.contains('tk')) { pn.classList.add('scw2'); if (!fits()) pn.classList.remove('scw2'); }
    };
    this._fit = fit; requestAnimationFrame(fit); setTimeout(fit, 700); window.addEventListener('resize', () => { clearTimeout(this._fitT); this._fitT = setTimeout(fit, 200); });
  }
  // iPad quer: halbe Kacheln auf 3 Spalten verteilen
  hLay() {
    const b = this.root.querySelector('.hc3'); if (!b) return; const cols = [...b.children], grid = getComputedStyle(b).display === 'grid';
    let asg; if (grid) { const H = [0, 0, 0]; asg = this._hs.map(h => { const i = H.indexOf(Math.min(...H)); H[i] += h.offsetHeight + 10; return i; }); } else asg = this._hs.map(() => 0);
    const key = asg.join(); if (key === this._asg) return; this._asg = key; this._hs.forEach((h, k) => cols[asg[k]].appendChild(h));
  }
  release() { const was = this._busy; this._busy = null; if (this._dirty && was) { this._dirty = false; this._k[was] = null; this.hass = this._hass; } }
  onClick(ev) {
    const t = ev.target.closest('[data-act]'); if (!t || t.tagName === 'INPUT' || t.tagName === 'SELECT') return;
    if (ev.target.closest('input,select')) return;
    const a = t.dataset.act, e = t.dataset.e;
    if (a === 'link') { history.pushState(null, '', this.c.link.path); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); return; }
    if (a === 'back') { let f = new URLSearchParams(location.search).get('from'); if (!f) try { const m = JSON.parse(sessionStorage.getItem('nav-from') || 'null'); if (m && m.to === location.pathname) f = m.from; } catch (e) {} const p = f && f.startsWith('/') ? f : this.c.back.startsWith('/') ? this.c.back : `${this.c.base_path || ''}/${this.c.back}`; history.pushState(null, '', p); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); return; }
    if (this._lp && Date.now() - this._lp < 800) { this._lp = 0; return; }
    const ids = e && e.includes(',') ? e.split(',') : e;
    if (a === 'toggle') this.call(e.split('.')[0], 'toggle', { entity_id: e });
    else if (a === 'gtog') this.call('light', t.dataset.on === '1' ? 'turn_off' : 'turn_on', { entity_id: ids });
    else if (a === 'color') this.call('light', 'turn_on', t.dataset.k ? { entity_id: ids, color_temp_kelvin: +t.dataset.k } : { entity_id: ids, rgb_color: t.dataset.rgb.split(',').map(Number) });
    else if (a === 'alloff') this.call('homeassistant', 'turn_off', { entity_id: [...this.c.lights.map(x => x.entity), ...this.c.switches.filter(x => !x.keep).map(x => x.entity)] });
    else if (a === 'scene') this.call('select', 'select_option', { entity_id: this.c.scene_select, option: t.dataset.o });
    else if (a === 'scmore') { this._scAll = !this._scAll; this.r_scenes(); }
    else if (a === 'lock') { const sv = t.dataset.sv; if (sv !== 'lock' && !window.confirm(sv === 'open' ? 'Tür wirklich öffnen?' : 'Tür wirklich aufschließen?')) return; this.call('lock', sv, { entity_id: e }); }
    else if (a === 'cov') this.call('cover', t.dataset.sv, { entity_id: e });
    else if (a === 'covp') this.call('cover', 'set_cover_position', { entity_id: e, position: +t.dataset.p });
    else if (a === 'covall') this.call('cover', t.dataset.sv, { entity_id: this.c.covers.map(x => x.entity) });
    else if (a === 'temp') { const s = this.s(this.c.climate), st = s.attributes.target_temp_step || 0.5; const v = Math.round(((this._tgt ?? s.attributes.temperature) + st * +t.dataset.d) * 2) / 2; this._tgt = Math.min(s.attributes.max_temp, Math.max(s.attributes.min_temp, v)); this.r_hero(); clearTimeout(this._tt); this._tt = setTimeout(() => { this.call('climate', 'set_temperature', { entity_id: this.c.climate, temperature: this._tgt }); setTimeout(() => { this._tgt = null; }, 4000); }, 900); }
    else if (a === 'hvac') { const s = this.s(this.c.climate); this.call('climate', 'set_hvac_mode', { entity_id: this.c.climate, hvac_mode: s.state === 'off' ? (s.attributes.hvac_modes.find(m => m !== 'off') || 'heat') : 'off' }); }
    else if (a === 'mp') { const sv = t.dataset.sv, A = (this.s(e) || { attributes: {} }).attributes; this.call('media_player', sv, sv === 'shuffle_set' ? { entity_id: e, shuffle: !A.shuffle } : sv === 'repeat_set' ? { entity_id: e, repeat: A.repeat === 'off' ? 'all' : A.repeat === 'all' ? 'one' : 'off' } : sv === 'volume_mute' ? { entity_id: e, is_volume_muted: !A.is_volume_muted } : { entity_id: e }); }
    else if (a === 'msv') { if (t.dataset.q && !window.confirm(t.dataset.q)) return; this.call(t.dataset.d, t.dataset.sv, { entity_id: e, ...(t.dataset.x ? JSON.parse(t.dataset.x) : {}) }); }
    else if (a === 'pmode') this.call('fan', 'set_preset_mode', { entity_id: e, preset_mode: t.dataset.m });
    else if (a === 'freset') { if (window.confirm('Filter wirklich als neu gewechselt zurücksetzen?')) this.call('button', 'press', { entity_id: e }); }
    else if (a === 'rc') this.call('remote', 'send_command', { entity_id: e, command: t.dataset.c });
    else if (a === 'stn') this.call('music_assistant', 'play_media', { entity_id: e, media_id: t.dataset.u, media_type: 'radio' });
    else if (a === 'app') this.call('media_player', 'play_media', { entity_id: e, media_content_type: 'app', media_content_id: t.dataset.id });
    else if (a === 'srcb') this.call('media_player', 'select_source', { entity_id: e, source: t.dataset.o });
    else if (a === 'more') this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: e } }));
  }
  onChange(ev) {
    const t = ev.target, a = t.dataset.act, e = t.dataset.e;
    if (a === 'bri') this.call('light', 'turn_on', { entity_id: e.includes(',') ? e.split(',') : e, brightness_pct: +t.value });
    else if (a === 'pos') this.call('cover', 'set_cover_position', { entity_id: e, position: +t.value });
    else if (a === 'vol') this.call('media_player', 'volume_set', { entity_id: e, volume_level: +t.value / 100 });
    else if (a === 'src') this.call('media_player', 'select_source', { entity_id: e, source: t.value });
    setTimeout(() => this.release(), 600);
  }
  lightColor(s) {
    if (!s || s.state !== 'on') return null;
    const a = s.attributes;
    if (a.rgb_color) return a.rgb_color;
    if (a.color_temp_kelvin) { const k = a.color_temp_kelvin; return k < 3000 ? [255, 180, 107] : k < 4500 ? [255, 214, 170] : [235, 240, 255]; }
    return [255, 196, 122];
  }
  kHero() { const c = this.c; return this.ks([c.temperature, c.humidity, c.climate, c.scene_select, ...c.windows, ...c.lights.map(x => x.entity), ...c.switches.map(x => x.entity), ...c.media.map(x => x.entity), ...c.power.map(x => x.entity), ...(c.fan ? [c.fan.entity, c.fan.power] : [])]) + (this._tgt ?? ''); }
  r_hero() {
    const c = this.c, cl0 = this.s(c.climate), cl = cl0 && !['unavailable', 'unknown'].includes(cl0.state) ? cl0 : null, t = this.n(c.temperature) ?? (cl && cl.attributes.current_temperature), hum = this.n(c.humidity) ?? (cl && cl.attributes.current_humidity);
    const LL = [...c.lights, ...c.switches.filter(x => !x.keep)];
    const cols = LL.map(x => ({ rgb: this.lightColor(this.s(x.entity)), b: (this.s(x.entity) || { attributes: {} }).attributes.brightness || 200 })).filter(x => x.rgb);
    const blobs = this.$('glow').children, pos = [[5, 0], [50, -5], [20, 45], [60, 40], [35, 15]];
    for (let i = 0; i < blobs.length; i++) {
      const L = cols[i % (cols.length || 1)];
      blobs[i].style.left = pos[i][0] + '%'; blobs[i].style.top = pos[i][1] + '%';
      blobs[i].style.background = L ? `radial-gradient(circle,rgba(${L.rgb.join(',')},${0.55 + 0.45 * L.b / 255}) 0%,rgba(${L.rgb.join(',')},0) 70%)` : (i < 2 ? 'radial-gradient(circle,rgba(70,90,170,.55) 0%,rgba(70,90,170,0) 70%)' : 'none');
    }
    const chips = [], ch = (i, s, k = '') => chips.push(`<span class="chip ${k}">${R_icon(i, 15)}${s}</span>`);
    const onL = LL.filter(x => (this.s(x.entity) || {}).state === 'on').length;
    if (LL.length) ch(onL ? 'mdi:lightbulb-on' : 'mdi:lightbulb-off-outline', onL ? `${onL} von ${LL.length} Lichtern an` : 'Licht aus');
    const sc = this.s(c.scene_select); if (sc && onL && !['unknown', 'unavailable', ''].includes(sc.state)) ch('mdi:palette', R_esc(sc.state));
    c.locks.forEach(l => { const s = this.s(l.entity); if (s && ['unlocked', 'open', 'jammed'].includes(s.state)) ch(s.state === 'jammed' ? 'mdi:lock-alert' : 'mdi:lock-open-variant', `${l.name || 'Tür'} ${s.state === 'jammed' ? 'klemmt' : s.state === 'open' ? 'offen' : 'aufgeschlossen'}`, 'warn'); });
    const open = c.windows.filter(w => (this.s(w.entity) || {}).state === 'on'); if (open.length) ch('mdi:window-open-variant', open.map(w => w.name).join(', ') + ' offen', 'warn');
    if (cl && cl.attributes.hvac_action === 'heating' && !(this.c.climate_style ? this.c.climate_style === 'walldisplay' : /shellywalldisplay/.test(this.c.climate))) ch('mdi:fire', 'heizt', 'heat');
    c.media.forEach(m => { const s = this.s(m.entity); if (s && ['on', 'playing'].includes(s.state) && m.chip !== false) ch(m.icon || 'mdi:play', `${m.name} ${s.state === 'playing' ? 'spielt' : 'an'}`); });
    const pw = c.power.reduce((a, p) => a + (this.n(p.entity) || 0), 0); if (c.power.length) ch('mdi:flash', `${R_fmt(pw, 0)} W`);
    if (hum != null && hum >= 65 && !(c.outdoor ?? c.floor === 'Garten')) ch('mdi:water-alert', 'Lüften empfohlen', 'warn');
    let dial = '';
    if (cl) {
      const A = cl.attributes, tgt = this._tgt ?? A.temperature, lo = Math.max(A.min_temp, 12), hi = Math.min(A.max_temp, 28);
      const ang = (v) => -135 + 270 * (Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo), P = (a, r) => [100 + r * Math.sin(a * Math.PI / 180), 100 - r * Math.cos(a * Math.PI / 180)];
      const arc = (a0, a1, r) => { const [x0, y0] = P(a0, r), [x1, y1] = P(a1, r); return `M${x0.toFixed(1)},${y0.toFixed(1)}A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`; };
      const off = cl.state === 'off', at = ang(tgt), [kx, ky] = P(at, 80), [cx, cy] = P(ang(A.current_temperature), 80);
      const wd = this.c.climate_style ? this.c.climate_style === 'walldisplay' : /shellywalldisplay/.test(this.c.climate);
      if (wd) { const hu = this.s(this.c.humidity) ? R_fmt(+this.s(this.c.humidity).state, 0) : A.current_humidity != null ? R_fmt(A.current_humidity, 0) : null, ht = !off && A.hvac_action === 'heating', n = new Date();
        const F = this.c.fan, fs = F && this.s(F.entity), fon = fs && fs.state === 'on', fw = F && this.n(F.power), fl = `${F && F.name || 'Lüftung'} ${fon ? 'läuft' : fs && fs.state === 'unavailable' ? 'nicht erreichbar' : 'aus'}${fon && fw != null ? ' · ' + R_fmt(fw, fw < 10 ? 1 : 0) + ' W' : ''}`;
        const fan = fs ? `<button class="fanb ${fon ? 'on' : ''} ${fs.state === 'unavailable' ? 'na' : ''}" data-act="toggle" data-e="${F.entity}" title="${R_esc(fl)}" aria-label="${R_esc(fl)}" aria-pressed="${!!fon}"><span class="fc">${R_FAN(fon ? 30 : 28).replace('class="fbl"', `class="fbl" style="animation-delay:-${(Date.now() % 1400) / 1000}s"`)}</span><span class="fn">${R_esc(F.name || 'Lüfter')}</span></button>` : '';
        dial = `<div class="dial wdp"><div class="wdw">${fan}<div class="wdf" data-act="more" data-e="${this.c.climate}" role="img" aria-label="Wall Display"><i class="wdc"></i><div class="wds">
        <b class="wdt">${n.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</b><span class="wdd">${n.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
        <em class="wdso ${off ? 'o' : ht ? 'h' : ''}">${off ? 'Heizung aus' : `${ht ? 'heizt · ' : ''}Soll ${R_fmt(tgt)}°`}</em>
        <div class="wdb"><span>${R_fmt(A.current_temperature)}°</span>${hu != null ? `<span>${hu}%</span>` : ''}</div></div></div></div>
        <div class="row"><b class="rsl">Soll ${R_fmt(tgt)}°${ht ? ' · heizt' : ''}</b><button class="rb" data-act="temp" data-d="-1" aria-label="Kälter">${R_icon('mdi:minus', 18)}</button><button class="rb ${off ? '' : 'on'}" data-act="hvac">${R_icon('mdi:power', 16)}${off ? 'Aus' : 'Heizen'}</button><button class="rb" data-act="temp" data-d="1" aria-label="Wärmer">${R_icon('mdi:plus', 18)}</button></div></div>`;
      } else
      dial = `<div class="dial"><svg viewBox="0 0 200 200" role="img" aria-label="Thermostat"><defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#5fb3ff"/><stop offset=".5" stop-color="#ffc25e"/><stop offset="1" stop-color="#ff5a3c"/></linearGradient></defs>
        <path d="${arc(-135, 135, 80)}" stroke="rgba(255,255,255,.18)" stroke-width="14" fill="none" stroke-linecap="round"/>
        ${off ? '' : `<path d="${arc(-135, Math.max(at, -134), 80)}" stroke="url(#tg)" stroke-width="14" fill="none" stroke-linecap="round"/>`}
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4" fill="#fff" opacity=".7"/>
        <circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="11" fill="#fff" stroke="rgba(0,0,0,.2)"/>
        <text x="100" y="92" text-anchor="middle" fill="#fff" font-size="11" opacity=".8">${off ? 'Heizung aus' : A.hvac_action === 'heating' ? 'heizt auf' : 'Soll'}</text>
        <text x="100" y="124" text-anchor="middle" fill="#fff" font-size="36" font-weight="300">${off ? '–' : R_fmt(tgt)}<tspan font-size="14" dy="-14">°</tspan></text>
        <text x="100" y="146" text-anchor="middle" fill="#fff" font-size="11" opacity=".8">Ist ${R_fmt(A.current_temperature)} °C</text></svg>
        <div class="row"><button class="rb" data-act="temp" data-d="-1" aria-label="Kälter">${R_icon('mdi:minus', 18)}</button><button class="rb ${off ? '' : 'on'}" data-act="hvac">${R_icon('mdi:power', 16)}${off ? 'Aus' : 'Heizen'}</button><button class="rb" data-act="temp" data-d="1" aria-label="Wärmer">${R_icon('mdi:plus', 18)}</button></div></div>`;
    }
    this.$('hin').innerHTML = `<div>
      <div class="rbr">${c.back ? `<button class="back" data-act="back">${R_icon('mdi:chevron-left', 20)}${R_esc(c.back_label || 'Zurück')}</button>` : ''}${c.link && c.link.path ? `<button class="back rlk" data-act="link">${R_icon(c.link.icon || 'mdi:open-in-new', 16)}${R_esc(c.link.label || 'Mehr')}${R_icon('mdi:chevron-right', 18)}</button>` : ''}</div>
      <div class="loc">${R_icon(c.icon || 'mdi:sofa', 16)}${R_esc(c.floor || 'Raum')}</div>
      <div class="title">${R_esc(c.name || 'Raum')}</div>
      <div class="big">${R_fmt(t)}<small>°C</small></div>
      ${dial.includes('wdp') ? '' : `<div class="sub">${hum != null ? `<span>${R_icon('mdi:water-percent', 16)}${R_fmt(hum, 0)} % Feuchte</span>` : ''}${cl ? `<span>${R_icon('mdi:thermostat', 16)}Soll ${R_fmt(cl.attributes.temperature)} °C</span>` : ''}</div>`}
      <div class="chips">${chips.join('')}</div></div>${dial}`;
  }
  kLights() { return this.ks([...this.c.fixtures.flatMap(f => [f.entity, f.up, f.down, f.socket, f.power, ...(f.bulbs || [])]), ...this.c.lights.map(x => x.entity), ...this.c.lights.map(x => x.socket), ...this.c.switches.map(x => x.entity), ...this.c.switches.map(x => x.power)]); }
  kSockets() { return this.ks([...this.c.sockets.map(x => x.entity), ...this.c.sockets.map(x => x.power)]); }
  r_sockets() { const el = this.$('sockets'); if (!el) return; el.innerHTML = this.c.sockets.map(x => this.swTile(x)).join(''); this.keyNav(el); }
  r_lights() {
    const el = this.$('lights'); if (!el) return;
    const any = [...this.c.lights, ...this.c.switches.filter(x => !x.keep)].some(x => (this.s(x.entity) || {}).state === 'on');
    this.$('lact').innerHTML = any ? `<button class="btn" data-act="alloff">${R_icon('mdi:power', 16)}Alles aus</button>` : '';
    const fxE = new Set(this.c.fixtures.flatMap(f => [f.entity, f.up, f.down, ...(f.bulbs || [])]).filter(Boolean));
    const fxEl = this.$('fixtures'); if (fxEl) fxEl.innerHTML = this.c.fixtures.map(f => this.fixture(f)).join('');
    const tiles = this.c.lights.map(x => {
      const s = this.s(x.entity); if (!s || fxE.has(x.entity)) return '';
      const so = x.socket && this.s(x.socket);
      if (so && so.state !== 'on') return `<div class="lt" data-act="toggle" data-e="${x.socket}" role="button" tabindex="0" aria-pressed="false">
        <div class="ic">${R_icon(x.icon || 'mdi:lightbulb-outline', 22)}</div>
        <div><div class="n">${R_esc(x.name || s.attributes.friendly_name)}</div><div class="s">Steckdose aus · tippen zum Einschalten</div></div></div>`;
      const on = s.state === 'on', rgb = this.lightColor(s), pct = on && s.attributes.brightness ? Math.round(s.attributes.brightness / 2.55) : 0;
      const dim = (s.attributes.supported_color_modes || []).some(m => m !== 'onoff');
      const bg = on ? `background:linear-gradient(150deg,rgba(${rgb.join(',')},1) 0%,rgba(${rgb.join(',')},${0.45 + 0.4 * pct / 100}) 100%);box-shadow:0 10px 28px rgba(${rgb.join(',')},.45)` : '';
      return `<div class="lt ${on ? 'on' : ''}" style="${bg}" data-act="toggle" data-e="${x.entity}" role="button" tabindex="0" aria-pressed="${on}">
        <div class="ic">${R_icon(x.icon || (on ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline'), 22)}</div>
        <div><div class="n">${R_esc(x.name || s.attributes.friendly_name)}</div><div class="s" id="lv-${x.entity.replace(/\W/g, '')}">${on ? (dim ? pct + ' %' : 'an') : s.state === 'unavailable' ? 'nicht erreichbar' : 'aus'}</div></div>
        ${dim ? `<input type="range" min="1" max="100" value="${pct || 1}" data-act="bri" data-e="${x.entity}" data-busy="lights" data-live="lv-${x.entity.replace(/\W/g, '')}" data-unit=" %" aria-label="Helligkeit ${R_esc(x.name)}">` : ''}</div>`;
    });
    el.innerHTML = tiles.join('') + this.c.switches.filter(x => !fxE.has(x.entity)).map(x => this.swTile(x)).join('');
    this.keyNav(el);
  }
  fixture(f) {
    const st = (e) => this.s(e), on = (e) => (st(e) || {}).state === 'on', col = (e) => this.lightColor(st(e)), al = (e) => on(e) ? 0.35 + 0.65 * ((st(e).attributes.brightness || 255) / 255) : 0;
    const rgba = (c, a) => `rgba(${c.join(',')},${a.toFixed(2)})`;
    const id = (f.entity || f.up || (f.bulbs || [])[0] || 'fx').replace(/\W/g, '');
    let svg = '', ents = [];
    const RL = window.RaumLeuchten;
    if (!RL) { if (!this._rlw) { this._rlw = 1; window.addEventListener('raum-leuchten', () => { this._k.lights = undefined; this.r_lights(); }, { once: true }); } return ''; }
    const d = RL.draw(f, st, on, col, al, rgba, id); if (!d) return '';
    svg = d.svg; ents = d.ents; f = d.f;
    const virt = !f.entity && ents.length > 1, vOn = virt ? ents.filter(on) : [];
    const g = f.entity ? st(f.entity) : virt && st(ents[0]) ? { state: vOn.length ? 'on' : 'off', attributes: { ...st(ents[0]).attributes, brightness: vOn.length ? Math.max(...vOn.map(x => st(x).attributes.brightness || 0)) : null } } : null;
    const gE = f.entity || ents.join(','), nOn = ents.filter(on).length, gOn = f._sOff ? false : g ? g.state === 'on' : nOn > 0;
    const pct = g && gOn && g.attributes.brightness ? Math.round(g.attributes.brightness / 2.55) : 0;
    const sub = f._sOff ? `${f.type === 'lantern' ? 'Steckdose' : 'Strom'} aus · tippen zum Einschalten` : f.type === 'bar' ? [on(f.up) && 'oben', on(f.down) && 'unten'].filter(Boolean).join(' + ') || 'aus' : ents.length === 1 ? (nOn ? 'an' : (st(ents[0]) || {}).state === 'unavailable' ? 'nicht erreichbar' : 'aus') : nOn ? `${nOn} von ${ents.length} an` : 'aus';
    const tgl = f._sOff ? f.socket : (f.entity || ents[0]);
    const tA = virt ? `data-act="gtog" data-on="${gOn ? 1 : 0}" data-e="${gE}"` : `data-act="toggle" data-e="${tgl}"`;
    const fc = gOn ? (this.lightColor(st(ents.find(on) || tgl)) || [255, 196, 122]) : null;
    return `<div class="fxi ${gOn ? 'on' : ''}" ${fc ? `style="--fc:${fc.join(',')}"` : ''}><div class="fxs">${svg}</div>
      <div class="fxb"><div class="fxt" ${tA} role="button" tabindex="0"><div class="n">${R_esc(f.name || '')}</div><div class="s" id="lv-${id}">${sub}${pct ? ` · ${pct} %` : ''}${f.power && this.n(f.power) != null ? ` · ${R_fmt(this.n(f.power), this.n(f.power) < 10 ? 1 : 0)} W` : ''}</div></div>
      ${g && !f._sOff && gE.startsWith('light.') && (g.attributes.supported_color_modes || []).some(m => m !== 'onoff') ? `<input type="range" min="1" max="100" value="${pct || 1}" data-act="bri" data-e="${gE}" data-busy="lights" aria-label="Helligkeit ${R_esc(f.name || '')}">` : '<span></span>'}
      <button class="fxp" ${tA} aria-label="${R_esc(f.name || '')} schalten">${R_icon('mdi:power', 20)}</button></div>${f._sOff ? '' : this.swatches(gE, g)}</div>`;
  }
  swatches(e, s) {
    if (!e || !s) return '';
    const m = s.attributes.supported_color_modes || [], ct = m.includes('color_temp'), col = m.some(x => ['hs', 'xy', 'rgb', 'rgbw', 'rgbww'].includes(x));
    if (!ct && !col) return '';
    const cur = s.state === 'on' ? (s.attributes.color_mode === 'color_temp' ? 'k' + Math.round((s.attributes.color_temp_kelvin || 0) / 100) : (s.attributes.rgb_color || []).join(',')) : '';
    const W = ct ? [[2700, '#ffc98a', 'Warmweiß'], [4000, '#fff1dc', 'Neutralweiß'], [6000, '#e6efff', 'Tageslicht']] : [];
    const C = col ? [[[255, 120, 40], 'Orange'], [[255, 40, 40], 'Rot'], [[255, 60, 160], 'Pink'], [[150, 70, 255], 'Lila'], [[40, 90, 255], 'Blau'], [[40, 220, 90], 'Grün']] : [];
    const near = (k) => cur === 'k' + Math.round(k / 100);
    return `<div class="sw">${W.map(([k, c, n]) => `<button class="swb ${near(k) ? 'on' : ''}" style="background:${c}" data-act="color" data-e="${e}" data-k="${k}" title="${n}" aria-label="${n}"></button>`).join('')}${W.length && C.length ? '<i class="swd"></i>' : ''}${C.map(([c, n]) => `<button class="swb" style="background:rgb(${c.join(',')})" data-act="color" data-e="${e}" data-rgb="${c.join(',')}" title="${n}" aria-label="${n}"></button>`).join('')}</div>`;
  }
  keyNav(el) { el.querySelectorAll('.lt[role=button]').forEach(n => n.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); n.click(); } })); }
  swTile(x) {
      const s = this.s(x.entity); if (!s) return '';
      const on = s.state === 'on', w = this.n(x.power);
      return `<div class="lt ${on ? 'on' : ''}" style="${on ? 'background:linear-gradient(150deg,#ffd27a,#f6a94a);box-shadow:0 10px 28px rgba(246,169,74,.4)' : ''}" data-act="toggle" data-e="${x.entity}" role="button" tabindex="0" aria-pressed="${on}">
        <div class="ic">${R_icon(x.icon || 'mdi:power-socket-de', 22)}</div>
        <div><div class="n">${R_esc(x.name)}</div><div class="s">${on ? 'an' : s.state === 'unavailable' ? 'nicht erreichbar' : 'aus'}${w != null ? ` · ${R_fmt(w, w < 10 ? 1 : 0)} W` : ''}</div></div></div>`;
  }
  kScenes() { return this.ks([this.c.scene_select]) + this._scAll; }
  r_scenes() {
    const el = this.$('scenes'), s = this.s(this.c.scene_select); if (!el || !s) return;
    const fav = this.c.scene_favorites || [], opts = s.attributes.options || [];
    let list = [...fav.filter(f => opts.includes(f)), ...opts.filter(o => !fav.includes(o))];
    const N = 12, more = list.length > N;
    if (!this._scAll && more) { list = list.slice(0, N); if (!list.includes(s.state) && opts.includes(s.state)) list[N - 1] = s.state; }
    this.$('scmore').hidden = !more; this.$('scmore').textContent = this._scAll ? 'Weniger' : `Alle ${opts.length} anzeigen`;
    el.innerHTML = list.map(o => { const h = R_hue(o); return `<button class="sc ${o === s.state ? 'on' : ''}" data-act="scene" data-o="${R_esc(o)}"><i style="background:conic-gradient(from 40deg,hsl(${h} 75% 62%),hsl(${(h + 70) % 360} 80% 60%),hsl(${(h + 150) % 360} 70% 55%),hsl(${h} 75% 62%))"></i>${R_esc(o)}</button>`; }).join('');
  }
  kLocks() { return this.ks([...this.c.locks.map(x => x.entity), ...this.c.locks.map(x => x.battery)]); }
  r_locks() {
    const el = this.$('locks'); if (!el) return;
    const ST = { locked: ['verriegelt', 'mdi:lock', '#1baf7a'], unlocked: ['entriegelt', 'mdi:lock-open-variant', '#ef8a3c'], open: ['offen', 'mdi:door-open', '#ef8a3c'], opening: ['öffnet …', 'mdi:door-open', '#ef8a3c'], locking: ['verriegelt …', 'mdi:lock-clock', '#3987e5'], unlocking: ['entriegelt …', 'mdi:lock-clock', '#3987e5'], jammed: ['klemmt!', 'mdi:lock-alert', '#e34948'], unavailable: ['nicht erreichbar', 'mdi:lock-off-outline', '#8a94a3'] };
    el.innerHTML = this.c.locks.map(x => {
      const s = this.s(x.entity); if (!s) return '';
      const [txt, ic, col] = ST[s.state] || [s.state, 'mdi:lock-question', '#8a94a3'], b = this.n(x.battery), canOpen = (s.attributes.supported_features || 0) & 1;
      return `<div class="lk" style="--lk:${col}"><div class="lki" data-act="more" data-e="${x.entity}">${R_icon(ic, 34)}</div>
        <div class="lkt"><div class="n">${R_esc(x.name || s.attributes.friendly_name)}</div><div class="v">${txt}</div>${b != null ? `<div class="s">${R_icon(b > 20 ? 'mdi:battery' : 'mdi:battery-alert', 14)} ${R_fmt(b, 0)} %</div>` : ''}</div>
        <div class="lkb"><button class="btn" data-act="lock" data-sv="lock" data-e="${x.entity}">${R_icon('mdi:lock', 16)}Abschließen</button><button class="btn" data-act="lock" data-sv="unlock" data-e="${x.entity}">${R_icon('mdi:lock-open-variant', 16)}Aufschließen</button>${canOpen ? `<button class="btn" data-act="lock" data-sv="open" data-e="${x.entity}">${R_icon('mdi:door-open', 16)}Öffnen</button>` : ''}</div></div>`;
    }).join('');
  }
  kCovers() { return this.ks([...this.c.covers.map(x => x.entity), this.c.cover_style === 'scene' ? 'sun.sun' : null]); }
  coverScene(x, s, p) {
    const door = x.kind ? x.kind === 'door' : /tür/i.test(x.name || ''), day = (this.s('sun.sun') || {}).state !== 'below_horizon';
    const canPos = ((s.attributes.supported_features || 0) & 4) > 0;
    const pn = x.panes || (door ? 1 : 2), W = door && pn > 1 ? 184 : 120, H = door ? (pn > 1 ? 196 : 176) : 128, gy = 16, gh = H - gy - 6, id = x.entity.replace(/\W/g, ''), sh = Math.round(gh * (100 - p) / 100);
    const mv = s.state === 'opening' ? 'fährt hoch' : s.state === 'closing' ? 'fährt runter' : s.state === 'unavailable' ? 'nicht erreichbar' : p >= 99 ? 'offen' : p <= 1 ? 'geschlossen' : 'teilweise offen';
    const stars = day ? '' : [[20, 30], [44, 22], [88, 34], [70, 48], [100, 24], [30, 56]].map(([a, b]) => `<circle cx="${a}" cy="${b + gy}" r="1" fill="#fff" opacity=".8"/>`).join('');
    const sl = Array.from({ length: Math.ceil(gh / 6) }, (_, i) => `<rect x="6" y="${gy + i * 6}" width="${W - 12}" height="5" fill="${day ? '#9aa4b2' : '#4a5263'}"/>`).join('');
    const svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" class="${canPos ? 'cvsvg' : 'cvsvg0'}" data-e="${x.entity}" data-gy="${gy}" data-gh="${gh}">
      <defs><linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${day ? '#6fb8ff' : '#0a1230'}"/><stop offset="1" stop-color="${day ? '#dff0ff' : '#2a3a6a'}"/></linearGradient><clipPath id="${id}cl"><rect x="6" y="${gy}" width="${W - 12}" height="${gh}"/></clipPath></defs>
      <rect x="0" y="0" width="${W}" height="${H}" rx="6" fill="#2a2f3b"/>
      <g clip-path="url(#${id}cl)"><rect x="6" y="${gy}" width="${W - 12}" height="${gh}" fill="url(#${id}sky)"/>${stars}
        ${day ? `<circle cx="${W - 30}" cy="${gy + 26}" r="11" fill="#ffe38a"/><circle cx="${W - 30}" cy="${gy + 26}" r="18" fill="#ffe38a" opacity=".25"/>` : `<circle cx="${W - 32}" cy="${gy + 24}" r="9" fill="#f3f0dc"/><circle cx="${W - 28}" cy="${gy + 21}" r="8" fill="#0d1636"/>`}
        <path d="M6,${H - 6 - gh * .28} C${W * .25},${H - 6 - gh * .36} ${W * .42},${H - 6 - gh * .22} ${W * .62},${H - 6 - gh * .32} S${W * .92},${H - 6 - gh * .26} ${W - 6},${H - 6 - gh * .3} L${W - 6},${H - 6} L6,${H - 6} Z" fill="${day ? '#3f8a52' : '#13281c'}"/>
        <rect x="${W / 2 - 1.5}" y="${gy}" width="3" height="${gh}" fill="#e9edf2" opacity="${pn > 1 ? .9 : 0}"/>
        <rect x="${pn > 1 ? W / 2 + 4 : door ? W - 22 : 12}" y="${gy + gh * .5}" width="4" height="16" rx="2" fill="#e9edf2"/>
        <g class="cvsh" style="transition:transform .9s" transform="translate(0 ${sh - gh})"><rect x="6" y="${gy}" width="${W - 12}" height="${gh}" fill="${day ? '#6c7686' : '#2b313d'}"/>${sl}<rect x="6" y="${gy + gh - 4}" width="${W - 12}" height="4" fill="#3a4150"/></g></g>
      <rect x="0" y="0" width="${W}" height="${gy}" rx="6" fill="#1b1f29"/><rect x="0" y="${gy - 3}" width="${W}" height="3" fill="#11141b"/>
      <rect x="6" y="${gy}" width="${W - 12}" height="${gh}" fill="none" stroke="#e9edf2" stroke-width="2.5"/></svg>`;
    return `<div class="cvs"><div class="cvw ${canPos ? '' : 'np'}" title="${canPos ? 'Ziehen zum Verstellen' : ''}">${svg}<div class="cvp" id="cvp-${id}">${p >= 99 ? 'offen' : p <= 1 ? 'zu' : p + ' %'}</div></div>
      <div class="cvi"><div class="n">${R_esc(x.name)}</div><div class="s">${mv}</div>
        ${canPos ? `<div class="cvq"><button class="chq" data-act="covp" data-e="${x.entity}" data-p="100">Auf</button><button class="chq" data-act="covp" data-e="${x.entity}" data-p="50">Halb</button><button class="chq" data-act="covp" data-e="${x.entity}" data-p="20">Schlitze</button><button class="chq" data-act="covp" data-e="${x.entity}" data-p="0">Zu</button></div>` : '<div class="s">ohne Positionsangabe – nur hoch, runter, stopp</div>'}</div>
      <div class="cvb"><button class="ib2 ${s.state === 'opening' ? 'mv' : ''}" data-act="cov" data-sv="open_cover" data-e="${x.entity}" aria-label="Öffnen">${R_icon('mdi:arrow-up', 20)}</button><button class="ib2" data-act="cov" data-sv="stop_cover" data-e="${x.entity}" aria-label="Stopp">${R_icon('mdi:stop', 20)}</button><button class="ib2 ${s.state === 'closing' ? 'mv' : ''}" data-act="cov" data-sv="close_cover" data-e="${x.entity}" aria-label="Schließen">${R_icon('mdi:arrow-down', 20)}</button></div></div>`;
  }
  r_covers() {
    const el = this.$('covers'); if (!el) return;
    if (this.c.cover_style === 'scene' && !this._pn) { el.classList.add('scene'); el.innerHTML = this.c.covers.map(x => { const s = this.s(x.entity); if (!s) return ''; return this.coverScene(x, s, s.attributes.current_position ?? (s.state === 'open' ? 100 : 0)); }).join(''); return; }
    el.innerHTML = this.c.covers.map(x => {
      const s = this.s(x.entity); if (!s) return '';
      const p = s.attributes.current_position ?? (s.state === 'open' ? 100 : 0), mv = s.state === 'opening' ? 'fährt hoch' : s.state === 'closing' ? 'fährt runter' : p >= 99 ? 'offen' : p <= 1 ? 'geschlossen' : `${p} % offen`;
      return `<div class="cv"><div class="win"><div class="slats" style="height:${100 - p}%"></div></div><div>
        <div class="n">${R_esc(x.name)}</div><div class="s" id="cp-${x.entity.replace(/\W/g, '')}">${mv}</div>
        <input type="range" min="0" max="100" step="5" value="${p}" data-act="pos" data-e="${x.entity}" data-busy="covers" data-live="cp-${x.entity.replace(/\W/g, '')}" data-unit=" % offen" aria-label="Position ${R_esc(x.name)}">
        <div class="row"><button class="ib" data-act="cov" data-sv="open_cover" data-e="${x.entity}" aria-label="Öffnen">${R_icon('mdi:arrow-up')}</button><button class="ib" data-act="cov" data-sv="stop_cover" data-e="${x.entity}" aria-label="Stopp">${R_icon('mdi:stop')}</button><button class="ib" data-act="cov" data-sv="close_cover" data-e="${x.entity}" aria-label="Schließen">${R_icon('mdi:arrow-down')}</button>${this._pn && (s.attributes.supported_features & 4) ? `<button class="ib sl ${Math.abs(p - 20) <= 3 ? 'on' : ''}" data-act="covp" data-e="${x.entity}" data-p="20" aria-label="Schlitze">${R_icon('mdi:blinds-horizontal')}</button>` : ''}</div></div></div>`;
    }).join('');
  }
  kPurifier() { const p = this.c.purifier; return p ? this.ks([p.entity, p.air_quality, p.pm25, p.filter, p.light, p.child_lock, p.charging]) : ''; }
  r_purifier() {
    const el = this.$('purifier'), P = this.c.purifier; if (!el || !P) return;
    const f = this.s(P.entity); if (!f) { el.innerHTML = ''; return; }
    const on = f.state === 'on', pm = f.attributes.preset_mode, aq = (this.s(P.air_quality) || {}).state, pm25 = this.n(P.pm25), fh = this.n(P.filter), fmax = P.filter_max_h || 4380;
    const AQ = { excellent: ['Ausgezeichnet', '#2fd27a'], good: ['Gut', '#9bd23a'], moderate: ['Mäßig', '#f2a93b'], fair: ['Mäßig', '#f2a93b'], unhealthy: ['Schlecht', '#ef5a4c'], poor: ['Schlecht', '#ef5a4c'], very_poor: ['Sehr schlecht', '#d63a5a'] };
    const [aqt, aqc] = AQ[aq] || ['unbekannt', '#8a94a3'];
    const PM = { auto: ['Auto', 'mdi:fan-auto'], level_1: ['Stufe 1', 'mdi:fan-speed-1'], level_2: ['Stufe 2', 'mdi:fan-speed-2'], level_3: ['Stufe 3', 'mdi:fan-speed-3'], low: ['Niedrig', 'mdi:fan-speed-1'], medium: ['Mittel', 'mdi:fan-speed-2'], high: ['Hoch', 'mdi:fan-speed-3'], sleep: ['Schlaf', 'mdi:power-sleep'], pet: ['Haustier', 'mdi:paw'] };
    const modes = f.attributes.preset_modes || [], pmL = (m) => (PM[m] || [m])[0];
    const lt = this.s(P.light), cl = this.s(P.child_lock), ch = this.s(P.charging);
    const tog = (e, s2, ic, lb) => s2 && s2.state !== 'unavailable' ? `<button class="aqt ${s2.state === 'on' ? 'on' : ''}" data-act="toggle" data-e="${e}">${R_icon(ic, 18)}<span>${lb}</span><b>${s2.state === 'on' ? 'an' : s2.state === 'off' ? 'aus' : '–'}</b></button>` : '';
    const lon = lt && lt.state === 'on', chg = ch && ch.state === 'on';
    const svg = `<svg viewBox="0 0 140 170" class="aqs ${on ? 'on' : ''}" style="--aq:${aqc}"><defs>
      <linearGradient id="aqw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2c08a"/><stop offset=".55" stop-color="#cfa66b"/><stop offset="1" stop-color="#b88d55"/></linearGradient>
      <linearGradient id="aqb" x1="0" x2="1"><stop offset="0" stop-color="#d9dde3"/><stop offset=".35" stop-color="#fbfcfd"/><stop offset=".7" stop-color="#eef0f3"/><stop offset="1" stop-color="#c9ced6"/></linearGradient>
      <radialGradient id="aqg"><stop offset="0" stop-color="${lon ? '#ffb48a' : aqc}" stop-opacity=".85"/><stop offset="1" stop-color="${lon ? '#ffb48a' : aqc}" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="70" cy="164" rx="48" ry="4" fill="#000" opacity=".35"/>
      <path d="M24,56 L24,152 Q70,166 116,152 L116,56 Z" fill="url(#aqb)"/>
      ${Array.from({ length: 15 }, (_, i) => `<line x1="${27 + i * 6.2}" y1="92" x2="${27 + i * 6.2}" y2="${152 + (i < 3 || i > 11 ? 0 : 4)}" stroke="#c7ccd4" stroke-width="1.2"/>`).join('')}
      <rect x="40" y="102" width="60" height="44" rx="3" fill="#2a2f3a"/>${Array.from({ length: 12 }, (_, i) => `<line x1="${43 + i * 4.9}" y1="104" x2="${43 + i * 4.9}" y2="144" stroke="#e9ecf0" stroke-width="2"/>`).join('')}
      <line x1="40" y1="117" x2="100" y2="117" stroke="#e9ecf0" stroke-width="1.5"/><line x1="40" y1="131" x2="100" y2="131" stroke="#e9ecf0" stroke-width="1.5"/>
      <ellipse cx="70" cy="56" rx="46" ry="8" fill="${on || lon ? (lon ? '#ffcfb3' : aqc) : '#dfe3e8'}" opacity="${on || lon ? .9 : 1}"/>
      ${on || lon ? `<ellipse cx="70" cy="52" rx="60" ry="16" fill="url(#aqg)"/>` : ''}
      ${on ? [0, 1, 2].map(i => `<path class="fl f${i}" d="M${20 + i * 3},${48 - i} C${14},${36} ${18},${26} ${12 + i * 2},${16}" fill="none" stroke="${aqc}" stroke-width="2" stroke-linecap="round"/><path class="fl f${i}" d="M${120 - i * 3},${48 - i} C${126},${36} ${122},${26} ${128 - i * 2},${16}" fill="none" stroke="${aqc}" stroke-width="2" stroke-linecap="round"/>`).join('') : ''}
      <path d="M6,40 C6,30 34,24 70,24 C106,24 134,30 134,40 L134,44 C134,54 106,60 70,60 C34,60 6,54 6,44 Z" fill="#a87d49"/>
      <ellipse cx="70" cy="40" rx="64" ry="16" fill="url(#aqw)"/>
      <path d="M18,40 C40,34 70,46 118,36 M28,46 C55,40 85,50 112,44 M24,34 C50,30 80,36 110,31" stroke="#b58a52" stroke-width=".8" fill="none" opacity=".7"/>
      ${chg ? `<g transform="rotate(-12 92 36)"><rect x="80" y="26" width="26" height="14" rx="3" fill="#20242e"/><rect x="82" y="28" width="22" height="10" rx="2" fill="#3a3f55"/><circle cx="93" cy="33" r="3" fill="none" stroke="#3ddc84" stroke-width="1.2"/></g>` : ''}
      <circle cx="108" cy="66" r="1.8" fill="${aqc}"/></svg>`;
    el.innerHTML = `<div class="aq ${on ? 'on' : ''}" style="--aq:${aqc}"><div class="aqv">${svg}</div>
      <div class="aqi"><div class="aql">${this._pn ? R_esc(P.name || 'Luftreiniger') : 'Luftqualität'}</div><div class="aqq">${aqt}</div>
        <div class="aqs2">${pm25 != null ? `PM2,5 ${R_fmt(pm25, 0)} µg/m³ · ` : ''}${on ? `läuft · ${pmL(pm)}` : f.state === 'unavailable' ? 'nicht erreichbar' : 'aus'}</div>
        <button class="fxp aqp ${on ? 'on' : ''}" data-act="toggle" data-e="${P.entity}" aria-label="Ein/Aus">${R_icon('mdi:power', 20)}</button></div>
      <div class="aqm">${modes.map(m => `<button class="aqb ${on && m === pm ? 'on' : ''}" data-act="pmode" data-e="${P.entity}" data-m="${R_esc(m)}">${R_icon((PM[m] || [, 'mdi:fan'])[1], 18)}${R_esc(pmL(m))}</button>`).join('')}</div>
      <div class="aqx">${tog(P.light, lt, 'mdi:led-strip-variant', 'Licht')}${tog(P.child_lock, cl, 'mdi:lock', 'Kindersicherung')}${tog(P.charging, ch, 'mdi:battery-charging-wireless', 'Laden')}</div>
      ${fh != null ? `<div class="aqf"><div><span>${R_icon('mdi:air-filter', 16)}Filter</span><span>${R_fmt(fh, 0)} h · noch etwa ${Math.max(0, Math.round(100 - fh / fmax * 100))} %</span></div><div class="mb"><i style="width:${Math.max(0, Math.min(100, 100 - fh / fmax * 100))}%"></i></div>${P.filter_reset ? `<button class="btn aqr" data-act="freset" data-e="${P.filter_reset}">Filter gewechselt</button>` : ''}</div>` : ''}</div>`;
  }
  kMower() { const M = this.c.mower; if (!M) return ''; return this.ks([M.entity, M.battery, M.progress, M.status, M.task, M.charging, M.blade, M.brush, M.maintenance, M.rain_resume, M.automatik, M.incomplete, M.threshold, M.rain_prob, M.nowcast, M.station_rain, ...(M.days || []), ...(M.seasons || []).map(x => x.start), ...(M.settings || []).map(x => x.entity)]) + (this.s('sun.sun') || { attributes: {} }).attributes.next_setting + Math.floor(Date.now() / 300e3); }
  r_mower() {
    const M = this.c.mower, el = this.$('mowmain'), pl = this.$('mowplan'), ca = this.$('mowcare'), au = this.$('mowauto'); if (!el) return;
    const s = this.s(M.entity), off = !s || ['unavailable', 'unknown'].includes(s.state), st = off ? 'off' : s.state;
    const L = { mowing: ['Mäht', '#2fd27a', 'mdi:robot-mower'], docked: ['In der Station', '#5aa9f0', 'mdi:home-lightning-bolt-outline'], paused: ['Pausiert', '#f2b53b', 'mdi:pause-circle-outline'], returning: ['Fährt zur Station', '#5aa9f0', 'mdi:home-import-outline'], error: ['Fehler', '#ef5a4c', 'mdi:alert-circle-outline'], idle: ['Bereit', '#2fd27a', 'mdi:check-circle-outline'], off: ['Nicht verbunden', '#8a94a3', 'mdi:sleep'] };
    const [lab, col] = L[st] || [st, '#8a94a3'];
    const SM = { charging_complete: 'Akku voll', charging: 'Lädt', mowing: 'Mäht', paused: 'Pausiert', docked: 'Angedockt', idle: 'Bereit', standby: 'Standby', sleeping: 'Ruhemodus', returning: 'Kehrt zurück', returning_to_dock: 'Kehrt zur Station zurück', error: 'Fehler', off: 'Aus' };
    const raw = (this.s(M.status) || {}).state; let sub = off ? 'Integration ist deaktiviert – Winterpause' : raw && !['unknown', 'unavailable'].includes(raw) ? (SM[raw] || raw.replace(/_/g, ' ')) : '';
    if (sub === lab) sub = '';
    const b = off ? null : this.n(M.battery), p = off ? null : this.n(M.progress), chg = /charg/.test(raw || '') && !/complete/.test(raw || '');
    const bc = b == null ? '#8a94a3' : b >= 50 ? '#2fd27a' : b >= 20 ? '#f2b53b' : '#ef5a4c';
    const mow = st === 'mowing';
    const svg = `<svg viewBox="0 0 160 110" class="mwv ${mow ? 'run' : ''}" style="--mc:${col}">
      <ellipse cx="80" cy="100" rx="62" ry="6" fill="#000" opacity=".3"/>
      ${mow ? [0, 1, 2, 3, 4, 5, 6].map(i => `<path class="gr g${i % 3}" d="M${12 + i * 22},104 l3,-10 l3,10 M${20 + i * 22},104 l2,-7 l2,7" stroke="#3fae5a" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('') : ''}
      <circle cx="40" cy="84" r="17" fill="#1d2129"/><circle cx="40" cy="84" r="8" fill="#444b58"/>
      <circle cx="124" cy="88" r="12" fill="#1d2129"/><circle cx="124" cy="88" r="5" fill="#444b58"/>
      <path d="M18,78 C18,52 38,34 76,32 L116,32 C138,34 148,52 148,74 L148,82 C148,88 144,90 138,90 L24,90 C20,90 18,86 18,82 Z" fill="#e9ecf1"/>
      <path d="M24,70 C26,52 44,40 76,39 L114,39 C134,40 142,54 142,70 Z" fill="#2a2f3a"/>
      <path d="M60,39 C66,30 90,28 100,39" fill="#1d2129"/>
      <rect x="70" y="52" width="34" height="6" rx="3" fill="var(--mc)" opacity=".95"/>
      <circle cx="132" cy="60" r="3" fill="var(--mc)"/>
      ${mow ? `<g class="bl"><circle cx="86" cy="94" r="9" fill="none" stroke="#9aa3b2" stroke-width="2" stroke-dasharray="6 4"/></g>` : ''}
      ${chg ? `<path d="M86,10 l-8,14 h7 l-3,12 l10,-16 h-7 l3,-10 z" fill="#ffd23f"/>` : ''}</svg>`;
    const dis = off ? 'disabled' : '';
    const btn = (sv, d, ic, t, on) => `<button class="mwb ${on ? 'on' : ''}" data-act="msv" data-d="${d}" data-sv="${sv}" data-e="${M.entity}" ${dis}>${R_icon(ic, 22)}<span>${t}</span></button>`;
    const prob = this.n(M.rain_prob), thr = this.n(M.threshold), nc = this.n(M.nowcast), rr = this.n(M.station_rain);
    let wx = null;
    if (rr != null && rr >= 0.2) wx = ['bad', 'mdi:weather-pouring', `Es regnet gerade (${R_fmt(rr)} mm/h) – kein Mähwetter`];
    else if (nc != null && nc >= 0.1) wx = ['warn', 'mdi:weather-rainy', `Regen in der nächsten Stunde erwartet (${R_fmt(nc)} l/m²)`];
    else if (prob != null && thr != null && prob >= thr) wx = ['warn', 'mdi:weather-partly-rainy', `Regenwahrscheinlichkeit ${R_fmt(prob, 0)} % – über der Schwelle von ${R_fmt(thr, 0)} %`];
    else if (prob != null) wx = ['ok', 'mdi:weather-sunny', `Gutes Mähwetter · Regenwahrscheinlichkeit ${R_fmt(prob, 0)} %`];
    const rz = this.s(M.rain_resume), rzT = rz && !['unknown', 'unavailable', ''].includes(rz.state) ? new Date(rz.state) : null;
    el.innerHTML = `<div class="mwg"><div class="mwvis">${svg}</div>
      <div class="mwi"><div class="mwl">${R_esc(M.name || 'Mähroboter')}</div><div class="mws" style="color:${col}">${R_esc(lab)}</div><div class="mwsub">${R_esc(sub)}${rzT && !isNaN(rzT) ? ` · setzt nach Regen um ${rzT.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr fort` : ''}</div>
        <div class="mwbar"><div><span>${R_icon(chg ? 'mdi:battery-charging' : 'mdi:battery', 16)}Akku${chg ? ' · lädt' : ''}</span><b>${b != null ? R_fmt(b, 0) + ' %' : '–'}</b></div><div class="mb"><i class="${chg ? 'chg' : ''}" style="width:${b || 0}%;background:${bc}"></i></div></div>
        <div class="mwbar"><div><span>${R_icon('mdi:texture-box', 16)}Fortschritt${(this.s(M.incomplete) || {}).state === 'on' && !mow ? ' · Fläche noch offen' : ''}</span><b>${p != null ? R_fmt(p, 0) + ' %' : '–'}</b></div><div class="mb"><i style="width:${p || 0}%;background:#2fd27a"></i></div></div></div></div>
      <div class="mwbs">${btn('start_mowing', 'lawn_mower', 'mdi:play', 'Start', mow)}${btn('pause', 'lawn_mower', 'mdi:pause', 'Pause', st === 'paused')}${btn('dock', 'lawn_mower', 'mdi:home-import-outline', 'Zur Station', st === 'returning' || st === 'docked')}${M.recharge !== false ? btn('recharge', 'dreame_mower', 'mdi:home-clock-outline', 'Laden & später weiter', false) : ''}</div>
      ${wx ? `<div class="mwx ${wx[0]}">${R_icon(wx[1], 20)}<span>${R_esc(wx[2])}</span></div>` : ''}`;
    const auto = this.s(M.automatik), aOn = auto && auto.state === 'on';
    if (au) au.innerHTML = auto ? `<button class="pill ${aOn ? 'on' : ''}" data-act="toggle" data-e="${M.automatik}">${R_icon(aOn ? 'mdi:robot' : 'mdi:robot-off-outline', 16)}Automatik ${aOn ? 'an' : 'aus'}</button>` : '';
    const now = new Date(), mon = now.getMonth() + 1, wd = (now.getDay() + 6) % 7, DN = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
    const days = (M.days || []).map((d, i) => { const o = (this.s(d) || {}).state === 'on'; return `<button class="mwd ${o ? 'on' : ''} ${i === wd ? 'today' : ''}" data-act="toggle" data-e="${d}">${DN[i]}</button>`; }).join('');
    const ns = (this.s('sun.sun') || { attributes: {} }).attributes.next_setting, ssD = ns ? new Date(ns) : null;
    const hm = (d) => d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    const MN = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
    const seas = (M.seasons || []).map(x => { const v = (this.s(x.start) || {}).state, act = (x.months || []).includes(mon); const mr = x.months && x.months.length ? MN[x.months[0] - 1] + (x.months.length > 1 ? '–' + MN[x.months[x.months.length - 1] - 1] : '') : '';
      return `<div class="mwse ${act ? 'act' : ''}" data-act="more" data-e="${x.start}">${R_icon(x.icon || 'mdi:calendar', 18)}<div><b>${R_esc(x.name)}</b><span>${mr}</span></div><em>${v ? v.slice(0, 5) : '–'} Uhr</em></div>`; }).join('');
    const cur = (M.seasons || []).find(x => (x.months || []).includes(mon)), dayOn = (this.s((M.days || [])[wd]) || {}).state === 'on';
    const stT = cur ? ((this.s(cur.start) || {}).state || '').slice(0, 5) : '';
    let plan;
    if (!aOn) plan = ['mut', 'mdi:pause-circle-outline', 'Automatik ist aus – Robi startet nur von Hand'];
    else if (!cur) plan = ['blue', 'mdi:snowflake', 'Winterpause (November–März)'];
    else if (!dayOn) plan = ['mut', 'mdi:calendar-remove', `Heute kein Mähtag · ${cur.name}: Start ${stT} Uhr`];
    else plan = ['ok', 'mdi:calendar-check', `Heute Mähtag · Start ${stT} Uhr${ssD ? ` · zurück zur Station bei Sonnenuntergang (${hm(ssD)} Uhr)` : ''}`];
    if (pl) pl.innerHTML = `<div class="mwx ${plan[0]}">${R_icon(plan[1], 20)}<span>${R_esc(plan[2])}</span></div>
      <div class="mwds">${days}</div><div class="mwsl">${seas}</div>
      ${thr != null ? `<div class="mwrow" data-act="more" data-e="${M.threshold}">${R_icon('mdi:weather-rainy', 18)}<span>Start nur unter ${R_fmt(thr, 0)} % Regenwahrscheinlichkeit</span>${R_icon('mdi:chevron-right', 18)}</div>` : ''}`;
    const wear = (e, ic, t, item) => { const v = this.n(e); if (v == null && off) return ''; const c2 = v == null ? '#8a94a3' : v >= 40 ? '#2fd27a' : v >= 15 ? '#f2b53b' : '#ef5a4c';
      return `<div class="mwbar mwc"><div><span>${R_icon(ic, 16)}${t}</span><b style="color:${c2}">${v != null ? 'noch ' + R_fmt(v, 0) + ' %' : '–'}</b></div><div class="mb"><i style="width:${v || 0}%;background:${c2}"></i></div>${item && !off ? `<button class="btn" data-act="msv" data-d="dreame_mower" data-sv="reset_consumable" data-e="${M.entity}" data-x='{"item":"${item}"}' data-q="${t} wirklich als neu zurücksetzen?">gewechselt</button>` : ''}</div>`; };
    const sets = (M.settings || []).map(x => { const s2 = this.s(x.entity); if (!s2 || s2.state === 'unavailable') return ''; const o = s2.state === 'on'; return `<button class="aqt ${o ? 'on' : ''}" data-act="toggle" data-e="${x.entity}">${R_icon(x.icon || 'mdi:cog', 18)}<span>${R_esc(x.name)}</span><b>${o ? 'an' : 'aus'}</b></button>`; }).join('');
    if (ca) ca.innerHTML = off ? `<div class="mwx mut">${R_icon('mdi:power-sleep', 20)}<span>Robi ist in der Winterpause. Verschleiß und Einstellungen erscheinen wieder, sobald die Integration aktiviert ist.</span></div>`
      : `${wear(M.blade, 'mdi:fan', 'Klingen', 'blade')}${wear(M.brush, 'mdi:brush-variant', 'Bürste', 'brush')}${wear(M.maintenance, 'mdi:wrench-check', 'Wartung', 'robot')}${sets ? `<div class="mwset">${sets}</div>` : ''}`;
  }
  kMedia() { return this.ks(this.c.media.map(x => x.entity)); }
  r_media() {
    const el = this.$('media'); if (!el) return;
    if (this._fit) { clearTimeout(this._fitM); this._fitM = setTimeout(this._fit, 60); }
    el.innerHTML = this.c.media.map(x => {
      const s = this.s(x.entity); if (!s || (this._pn && x.tablet === false)) return '';
      if (x.style === 'player') return this.player(x, s);
      if (x.style === 'tv') return this.tv(x, s);
      const A = s.attributes, on = !['off', 'standby', 'unavailable', 'unknown'].includes(s.state), pl = s.state === 'playing';
      const st = { on: 'an', off: 'aus', playing: 'spielt', paused: 'pausiert', idle: 'bereit', standby: 'Standby', unavailable: 'nicht erreichbar' }[s.state] || s.state;
      const info = [st, A.media_title, A.source].filter(Boolean).map(R_esc).join(' · ');
      const vol = A.volume_level != null ? Math.round(A.volume_level * 100) : null, id = 'mv-' + x.entity.replace(/\W/g, '');
      return `<div class="md ${on ? 'on' : ''}"><div class="ic">${R_icon(x.icon || 'mdi:speaker', 22)}</div>
        <div style="min-width:0"><div class="n">${R_esc(x.name)}</div><div class="s">${info}</div></div>
        <div class="ctl">${x.play !== false && on ? `<button class="ib" data-act="mp" data-sv="media_play_pause" data-e="${x.entity}" aria-label="Play/Pause">${R_icon(pl ? 'mdi:pause' : 'mdi:play')}</button>` : ''}${x.power !== false ? `<button class="ib ${on ? 'on' : ''}" data-act="mp" data-sv="toggle" data-e="${x.entity}" aria-label="Ein/Aus">${R_icon('mdi:power')}</button>` : ''}</div>
        ${on && (vol != null || (x.sources && A.source_list)) ? `<div class="x">${vol != null ? `${R_icon('mdi:volume-medium', 18)}<input type="range" min="0" max="100" value="${vol}" data-act="vol" data-e="${x.entity}" data-busy="media" data-live="${id}" data-unit=" %" aria-label="Lautstärke ${R_esc(x.name)}"><span id="${id}" class="s" style="min-width:42px">${vol} %</span>` : ''}
          ${x.sources && A.source_list ? `<select data-act="src" data-e="${x.entity}" data-busy="media" aria-label="Quelle">${['', ...(x.sources === true ? A.source_list : x.sources)].map(o => `<option ${o === A.source ? 'selected' : ''} value="${R_esc(o)}">${o ? R_esc(o) : 'Quelle …'}</option>`).join('')}</select>` : ''}</div>` : ''}</div>`;
    }).join('');
  }
  player(x, s) {
    const A = s.attributes, F = A.supported_features || 0, on = !['off', 'standby', 'unavailable', 'unknown'].includes(s.state), pl = s.state === 'playing';
    const st = { playing: 'spielt', paused: 'pausiert', idle: 'bereit', off: 'aus', standby: 'Standby', unavailable: 'nicht erreichbar' }[s.state] || s.state;
    const curSt = (x.stations || []).find(st => (A.media_content_id || '').includes(st.url) || (A.media_album_name === st.name && /radio/.test(A.media_content_id || '')));
    const junk = (t) => !t || /^(no name|livestream|unknown|untitled)$/i.test(String(t).trim());
    const pic = A.entity_picture || (curSt && curSt.image), title = (!junk(A.media_title) && A.media_title) || (curSt && curSt.name) || A.source || (on ? 'Bereit' : 'Aus'), sub = [A.media_artist, A.media_album_name].filter(v => !junk(v) && v !== title).join(' · ') || (A.media_channel && A.media_channel !== title ? A.media_channel : '');
    const vol = A.volume_level != null ? Math.round(A.volume_level * 100) : null, id = 'mv-' + x.entity.replace(/\W/g, ''), e = x.entity;
    const dur = A.media_duration, pos = A.media_position != null ? A.media_position + (pl && A.media_position_updated_at ? (Date.now() - new Date(A.media_position_updated_at)) / 1000 : 0) : null;
    const t = (v) => `${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, '0')}`;
    const radio = /radio|stream|x-rincon-mp3radio|tunein/i.test(A.media_content_id || '') || (!dur && A.media_channel);
    const favs = x.sources === false ? [] : (Array.isArray(x.sources) ? x.sources : A.source_list || []);
    const b = (sv, ic, lb, cls = '') => `<button class="pb ${cls}" data-act="mp" data-sv="${sv}" data-e="${e}" aria-label="${lb}">${R_icon(ic, cls.includes('big') ? 30 : 22)}</button>`;
    return `<div class="ply ${pl ? 'plyon' : ''}">${pic ? `<div class="pbg" style="background-image:url('${pic}')"></div>` : ''}<div class="psh"></div>
      <div class="pin"><div class="pcv" ${!pic && curSt ? `style="background:linear-gradient(135deg,hsl(${[...curSt.name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7)} 65% 48%),hsl(${([...curSt.name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7) + 50) % 360} 55% 26%))"` : ''}>${pic ? `<img src="${pic}" alt="">` : curSt ? `<div class="pst">${R_icon('mdi:radio-tower', 22)}<b>${R_esc(curSt.name)}</b></div>` : R_icon(x.icon || 'mdi:speaker', 44)}${pl ? '<i class="eq"><b></b><b></b><b></b><b></b></i>' : ''}</div>
        <div class="pmt"><div class="plb">${R_icon(x.icon || 'mdi:speaker', 14)}${R_esc(x.name)} · ${radio ? 'Radio' : st}${radio && on ? ` · ${st}` : ''}</div>
          <div class="pti">${R_esc(title)}</div>${sub ? `<div class="par">${R_esc(sub)}</div>` : ''}
          ${dur ? `<div class="ppg"><span>${t(Math.min(pos || 0, dur))}</span><div class="pgb" data-pos="${pos || 0}" data-dur="${dur}" data-at="${pl ? Date.now() : 0}"><i style="width:${Math.min(100, (pos || 0) / dur * 100)}%"></i></div><span>${t(dur)}</span></div>` : radio && on ? '<div class="plive"><i></i>Live</div>' : ''}
          <div class="pct">${F & 32768 && !radio ? b('shuffle_set', 'mdi:shuffle-variant', 'Zufall', A.shuffle ? 'act' : '') : ''}${F & 16 && !radio ? b('media_previous_track', 'mdi:skip-previous', 'Zurück') : ''}${b('media_play_pause', pl ? 'mdi:pause' : 'mdi:play', 'Play/Pause', 'big')}${F & 32 && !radio ? b('media_next_track', 'mdi:skip-next', 'Weiter') : ''}${F & 262144 && !radio ? b('repeat_set', A.repeat === 'one' ? 'mdi:repeat-once' : 'mdi:repeat', 'Wiederholen', A.repeat && A.repeat !== 'off' ? 'act' : '') : ''}</div></div></div>
      ${vol != null ? `<div class="pvo"><button class="pb sm" data-act="mp" data-sv="volume_mute" data-e="${e}" aria-label="Stumm">${R_icon(A.is_volume_muted ? 'mdi:volume-off' : vol < 30 ? 'mdi:volume-low' : vol < 70 ? 'mdi:volume-medium' : 'mdi:volume-high', 18)}</button><input type="range" min="0" max="100" value="${vol}" data-act="vol" data-e="${e}" data-busy="media" data-live="${id}" data-unit=" %" aria-label="Lautstärke ${R_esc(x.name)}"><span id="${id}">${vol} %</span></div>` : ''}
      ${x.stations && x.stations.length ? `<div class="pfv">${x.stations.map(st => { const act = (A.media_content_id || '').includes(st.url) || (A.media_album_name === st.name && /radio/.test(A.media_content_id || '')); return `<button class="pfc ${act ? 'on' : ''}" data-act="stn" data-e="${e}" data-u="${R_esc(st.url)}">${act && pl ? '<i class="eq sm"><b></b><b></b><b></b></i>' : R_icon('mdi:radio', 14)}${R_esc(st.name)}</button>`; }).join('')}</div>` : ''}
      ${favs.length && !x.stations ? `<div class="pfv">${favs.map(o => `<button class="pfc ${o === A.source ? 'on' : ''}" data-act="srcb" data-e="${e}" data-o="${R_esc(o)}">${o === A.source && pl ? '<i class="eq sm"><b></b><b></b><b></b></i>' : R_icon('mdi:radio', 14)}${R_esc(o)}</button>`).join('')}</div>` : ''}</div>`;
  }
  tv(x, s) {
    const A = s.attributes, on = !['off', 'standby', 'unavailable', 'unknown'].includes(s.state), e = x.entity;
    const k = x.sky && this.s(x.sky), K = k ? k.attributes : {}, kon = k && !['off', 'standby', 'unavailable', 'unknown'].includes(k.state), kpl = k && k.state === 'playing';
    const pic = kon ? (K.entity_picture_local || K.entity_picture) : null, live = K.skyq_media_type === 'live';
    const own = !k && on && (A.media_channel || A.media_title), chNo = own && A.media_content_type === 'channel' && A.media_content_id ? String(+A.media_content_id || A.media_content_id) : '';
    const title = kon ? (K.media_series_title || K.media_title || K.media_channel) : own ? (A.media_title || A.media_channel) : on ? (A.source || 'Fernseher an') : 'Fernseher aus';
    const sub = kon && K.media_series_title && K.media_title && K.media_title !== K.media_channel && K.media_title !== K.media_series_title ? K.media_title : '';
    const ch = kon ? [K.skyq_channelno, K.media_channel].filter(Boolean).join(' · ') : own ? [chNo, A.media_channel].filter(Boolean).join(' · ') : '';
    const dur = own && A.media_duration, pos = dur && A.media_position != null ? Math.min(dur, A.media_position + (A.media_position_updated_at ? (Date.now() - new Date(A.media_position_updated_at)) / 1000 : 0)) : null;
    const hue = [...(A.media_channel || x.name || 'TV')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
    const F = A.supported_features || 0, srm = !x.remote && kon ? x.sky_remote : null, rm = x.remote || srm;
    const SKY = { Up: 'up', Down: 'down', Left: 'left', Right: 'right', Confirm: 'select', Return: 'backup', Home: 'home', EPG: 'tvguide', Options: 'i', ChannelUp: 'channelup', ChannelDown: 'channeldown' };
    const SAM = { Up: 'KEY_UP', Down: 'KEY_DOWN', Left: 'KEY_LEFT', Right: 'KEY_RIGHT', Confirm: 'KEY_ENTER', Return: 'KEY_RETURN', Home: 'KEY_HOME', EPG: 'KEY_GUIDE', Options: 'KEY_TOOLS', VolumeUp: 'KEY_VOLUP', VolumeDown: 'KEY_VOLDOWN', ChannelUp: 'KEY_CHUP', ChannelDown: 'KEY_CHDOWN', Tv: 'KEY_TV' };
    const kc = (cmd) => srm ? SKY[cmd] || cmd : x.remote_type === 'samsung' ? SAM[cmd] || cmd : cmd;
    const rb = (cmd, ic, lb, cls = '') => srm && /^Volume/.test(cmd) ? `<button class="rk ${cls}" data-act="mp" data-sv="${cmd === 'VolumeUp' ? 'volume_up' : 'volume_down'}" data-e="${e}" aria-label="${lb}">${R_icon(ic, 20)}</button>` : `<button class="rk ${cls}" data-act="rc" data-e="${rm}" data-c="${kc(cmd)}" aria-label="${lb}">${ic.startsWith('mdi:') ? R_icon(ic, 20) : ic}</button>`;
    const vol = A.volume_level != null ? Math.round(A.volume_level * 100) : null, id = 'mv-' + e.replace(/\W/g, '');
    const KF = K.supported_features || 0, apps = x.sources === true ? (A.source_list || []) : (x.sources || []);
    const b = (ent, sv, ic, lb, cls = '') => `<button class="pb ${cls}" data-act="mp" data-sv="${sv}" data-e="${ent}" aria-label="${lb}">${R_icon(ic, cls.includes('big') ? 30 : 22)}</button>`;
    return `<div class="tvc ${on ? 'on' : ''}"><div class="tvi" ${own ? `style="background:radial-gradient(120% 130% at 20% 10%,hsl(${hue} 55% 38%),hsl(${(hue + 40) % 360} 45% 14%) 70%)"` : ''}>${pic ? `<div class="tvbg" style="background-image:url('${pic}')"></div><img src="${pic}" alt="">` : own ? `<div class="tvl">${R_esc(A.media_channel || '')}</div>` : `<div class="tvn">${R_icon(x.icon || 'mdi:television', 54)}</div>`}<div class="tvg"></div>
        <div class="tvt">${ch ? `<span class="tvch">${R_icon(kon ? 'mdi:satellite-variant' : 'mdi:television-classic', 14)}${R_esc(ch)}</span>` : ''}${kon && live ? '<span class="plive"><i></i>Live</span>' : kon ? `<span class="tvch">${kpl ? 'läuft' : 'pausiert'}</span>` : ''}</div>
        <div class="tvb"><div class="pti">${R_esc(title)}</div>${sub ? `<div class="par">${R_esc(sub)}</div>` : ''}${dur ? `<div class="ppg"><span>${new Date(Date.now() - pos * 1000).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</span><div class="pgb"><i style="width:${Math.round(pos / dur * 100)}%"></i></div><span>${new Date(Date.now() + (dur - pos) * 1000).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</span></div>` : ''}</div></div>
      <div class="tvc2"><div class="pct">${b(e, on ? 'turn_off' : 'turn_on', 'mdi:power', 'Fernseher ein/aus', on ? 'act' : '')}${k ? `${KF & 16 ? b(x.sky, 'media_previous_track', 'mdi:rewind', 'Zurück') : ''}${b(x.sky, 'media_play_pause', kpl ? 'mdi:pause' : 'mdi:play', 'Play/Pause', 'big')}${KF & 32 ? b(x.sky, 'media_next_track', 'mdi:fast-forward', 'Vor') : ''}${b(x.sky, kon ? 'turn_off' : 'turn_on', 'mdi:satellite-variant', 'Receiver ein/aus', kon ? 'act' : '')}` : on && !rm ? `${F & 16 ? b(e, 'media_previous_track', 'mdi:chevron-down', 'Programm zurück') : ''}<span class="tvp">P</span>${F & 32 ? b(e, 'media_next_track', 'mdi:chevron-up', 'Programm vor') : ''}` : ''}</div>
      ${on && rm ? `<div class="rmt"><div class="rpad">${rb('Up', 'mdi:chevron-up', 'Hoch', 'u')}${rb('Left', 'mdi:chevron-left', 'Links', 'l')}${rb('Confirm', 'OK', 'OK', 'ok')}${rb('Right', 'mdi:chevron-right', 'Rechts', 'r')}${rb('Down', 'mdi:chevron-down', 'Runter', 'd')}</div>
        <div class="rcol">${rb('Return', 'mdi:keyboard-return', 'Zurück')}${rb('Home', 'mdi:home', 'Home')}${rb('EPG', 'mdi:television-guide', 'Programmführer')}${rb('Options', 'mdi:dots-horizontal', 'Optionen')}</div>
        <div class="rcol">${rb('VolumeUp', 'mdi:volume-plus', 'Lauter')}${rb('VolumeDown', 'mdi:volume-minus', 'Leiser')}${rb('ChannelUp', '<b>P+</b>', 'Programm +')}${rb('ChannelDown', '<b>P−</b>', 'Programm −')}</div></div>` : ''}
      ${on && vol != null ? `<div class="pvo"><button class="pb sm" data-act="mp" data-sv="volume_mute" data-e="${e}" aria-label="Stumm">${R_icon(A.is_volume_muted ? 'mdi:volume-off' : vol < 30 ? 'mdi:volume-low' : vol < 70 ? 'mdi:volume-medium' : 'mdi:volume-high', 18)}</button><input type="range" min="0" max="100" value="${vol}" data-act="vol" data-e="${e}" data-busy="media" data-live="${id}" data-unit=" %" aria-label="Lautstärke ${R_esc(x.name)}"><span id="${id}">${vol} %</span></div>` : ''}
      ${on && (apps.length || rm || (x.apps || []).length) ? `<div class="pfv">${x.remote && !apps.includes('TV') ? `<button class="pfc" data-act="rc" data-e="${x.remote}" data-c="${kc('Tv')}">${R_icon('mdi:television-classic', 14)}TV</button>` : ''}${apps.map(o => `<button class="pfc ${o === A.source ? 'on' : ''}" data-act="srcb" data-e="${e}" data-o="${R_esc(o)}">${R_esc(String(o).split(' – ')[0])}</button>`).join('')}${(x.apps || []).map(ap => `<button class="pfc" data-act="app" data-e="${e}" data-id="${R_esc(ap.id)}">${R_icon(ap.icon || 'mdi:apps', 14)}${R_esc(ap.name)}</button>`).join('')}</div>` : ''}</div></div>`;
  }
  kPower() { return this.ks(this.c.power.map(x => x.entity)); }
  r_power() {
    const el = this.$('power'); if (!el) return;
    const COL = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4', '#6250d6'];
    const rows = this.c.power.map((x, i) => ({ ...x, w: Math.max(0, this.n(x.entity) || 0), col: COL[i % COL.length] })), tot = rows.reduce((a, r) => a + r.w, 0);
    el.innerHTML = `<div class="tot"><b>${R_fmt(tot, 0)}</b><span>W gesamt</span></div>
      <div class="bar">${tot > 0 ? rows.filter(r => r.w > 0).map(r => `<i style="width:${r.w / tot * 100}%;background:${r.col}" title="${R_esc(r.name)}"></i>`).join('') : ''}</div>
      ${rows.map(r => `<div class="pl"><i style="background:${r.col}"></i><span>${R_esc(r.name)}</span><span>${R_fmt(r.w, r.w < 10 ? 1 : 0)} W</span></div>`).join('')}`;
  }
  kStatus() { return this.ks([...this.c.windows.map(x => x.entity), ...this.c.batteries.map(x => x.entity)]); }
  r_status() {
    const el = this.$('status'); if (!el) return;
    const w = this.c.windows.map(x => { const s = this.s(x.entity), o = s && s.state === 'on'; return `<span class="pill ${o ? 'bad' : 'ok'}">${R_icon(o ? 'mdi:window-open-variant' : 'mdi:window-closed-variant', 16)}${R_esc(x.name)} ${o ? 'offen' : 'zu'}</span>`; });
    const b = this.c.batteries.map(x => { const v = this.n(x.entity), low = v != null && v <= 20; return `<span class="pill ${low ? 'bad' : 'ok'}">${R_icon(v == null ? 'mdi:battery-unknown' : low ? 'mdi:battery-alert' : v > 80 ? 'mdi:battery' : 'mdi:battery-50', 16)}${R_esc(x.name)} ${R_fmt(v, 0)} %</span>`; });
    el.innerHTML = [...w, ...b].join('');
  }
  async loadHist() {
    this._histAt = Date.now(); const c = this.c; if (!c.temperature || !this.$('spark')) return;
    try {
      const now = new Date(), st = new Date(now - 24 * 36e5), ids = [c.temperature, c.humidity].filter(Boolean);
      const r = await this._hass.callWS({ type: 'history/history_during_period', start_time: st.toISOString(), end_time: now.toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true });
      const conv = (a) => (a || []).map(x => [x.lu != null ? x.lu * 1000 : Date.parse(x.last_updated), parseFloat(x.s != null ? x.s : x.state)]).filter(x => !isNaN(x[1]));
      this._hist = { t: conv(r[c.temperature]), h: conv(r[c.humidity]), from: st.getTime(), to: now.getTime() };
      this.r_hist();
    } catch (err) { this.$('spark').innerHTML = `<div class="msg">Verlauf nicht verfügbar: ${R_esc(err && err.message || err)}</div>`; }
  }
  r_hist() {
    const el = this.$('spark'), H = this._hist; if (!el || !H) return;
    const W = Math.max(el.clientWidth || 500, 260); this._sw = W;
    const top = 16, ph = 110, gap = 30, ph2 = 60, B = 22, HT = top + ph + gap + ph2 + B, L = 34, Rr = 8;
    const x = (t) => L + (W - L - Rr) * (t - H.from) / (H.to - H.from);
    const line = (pts, y) => pts.length ? 'M' + pts.map(p => `${x(Math.max(p[0], H.from)).toFixed(1)},${y(p[1]).toFixed(1)}`).join('L') + `L${x(H.to).toFixed(1)},${y(pts[pts.length - 1][1]).toFixed(1)}` : '';
    let s = '';
    if (H.t.length) {
      const v = H.t.map(p => p[1]), lo = Math.floor(Math.min(...v) - 0.5), hi = Math.ceil(Math.max(...v) + 0.5), y = (q) => top + ph * (1 - (q - lo) / (hi - lo));
      for (let q = lo; q <= hi; q++) if ((hi - lo) <= 6 || q % 2 === 0) s += `<line x1="${L}" x2="${W - Rr}" y1="${y(q)}" y2="${y(q)}" stroke="var(--r-line)"/><text x="${L - 6}" y="${y(q) + 4}" text-anchor="end" class="ax">${q}°</text>`;
      const d = line(H.t, y);
      s += `<defs><linearGradient id="tf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ef8a3c" stop-opacity=".35"/><stop offset="1" stop-color="#ef8a3c" stop-opacity="0"/></linearGradient></defs>`;
      s += `<path d="${d}L${x(H.to)},${top + ph}L${x(Math.max(H.t[0][0], H.from))},${top + ph}Z" fill="url(#tf)"/><path d="${d}" fill="none" stroke="#ef8a3c" stroke-width="2.2"/>`;
      const mx = H.t.reduce((a, p) => p[1] > a[1] ? p : a), mn = H.t.reduce((a, p) => p[1] < a[1] ? p : a);
      s += `<text x="${Math.min(x(mx[0]), W - 60)}" y="${y(mx[1]) - 6}" class="lb">↑ ${R_fmt(mx[1])}°</text><text x="${Math.min(x(mn[0]), W - 60)}" y="${y(mn[1]) + 16}" class="lb">↓ ${R_fmt(mn[1])}°</text>`;
    }
    if (H.h.length) {
      const y2 = (q) => top + ph + gap + ph2 * (1 - (Math.min(80, Math.max(20, q)) - 20) / 60), d = line(H.h, y2);
      [40, 60].forEach(q => s += `<line x1="${L}" x2="${W - Rr}" y1="${y2(q)}" y2="${y2(q)}" stroke="var(--r-line)" stroke-dasharray="3 4"/><text x="${L - 6}" y="${y2(q) + 4}" text-anchor="end" class="ax">${q}%</text>`);
      s += `<rect x="${L}" y="${y2(60)}" width="${W - L - Rr}" height="${y2(40) - y2(60)}" fill="#1baf7a" opacity=".08"/><path d="${d}" fill="none" stroke="#3987e5" stroke-width="2"/>`;
      s += `<text x="${L}" y="${top + ph + gap - 6}" class="ax">Luftfeuchte · grün = Wohlfühlbereich 40–60 %</text>`;
    }
    for (let k = 0; k <= 4; k++) { const t = H.from + k * (H.to - H.from) / 4; s += `<text x="${x(t)}" y="${HT - 6}" text-anchor="${k === 0 ? 'start' : k === 4 ? 'end' : 'middle'}" class="ax">${new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</text>`; }
    el.innerHTML = `<svg width="${W}" height="${HT}" viewBox="0 0 ${W} ${HT}">${s}</svg>`;
    const sub = this.$('histsub'); if (sub && H.t.length) { const v = H.t.map(p => p[1]); sub.textContent = `${R_fmt(Math.min(...v))} bis ${R_fmt(Math.max(...v))} °C`; }
  }
}
if (!customElements.get('raum-card')) customElements.define('raum-card', RaumCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'raum-card', name: 'Raum-Karte', description: 'Raumansicht mit Lichtstimmung, Thermostat, Szenen, Rollläden, Medien und Strom' });
