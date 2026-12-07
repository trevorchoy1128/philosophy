/* 思辨之路：學習功能（學習中心、單元測驗與印章、思想實驗投票、哲學立場問卷、辯論擂台、讀書計劃、首頁小工具）
   所有資料存於 S.f；CSS 前綴 zf-。 */
(function(){
'use strict';
const VIEWS=window.VIEWS=window.VIEWS||{};
const HW=window.HOME_WIDGETS=window.HOME_WIDGETS||[];
const NUM=['壹','貳','參','肆','伍','陸','柒','捌','玖','拾','拾壹','拾貳','拾參','拾肆','拾伍','拾陸','拾柒','拾捌'];

/* ================= CSS ================= */
const css=`
.zf{--zf-ok:light-dark(#1d7a46,#5cc98a);--zf-seal:var(--red);--zf-card:var(--paper)}
.zf-wrap{max-width:1180px;margin:0 auto}
.zf-head{display:flex;gap:22px;align-items:center;flex-wrap:wrap}
.zf-head .zf-hs{flex:none;width:76px;height:76px}
.zf-crumb{font-size:14px;color:var(--soft)}.zf-crumb a{color:var(--red);text-decoration:none}
.zf-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 20px;border-radius:999px;font-weight:700;border:1px solid var(--line);background:var(--paper);color:var(--ink);text-decoration:none;font-size:15.5px;line-height:1.3}
.zf-btn:hover{border-color:var(--soft)}
.zf-btn.p{background:var(--red);border-color:var(--red);color:#fff}.zf-btn.p:hover{filter:brightness(1.07)}
.zf-btn.ink{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.zf-btn:disabled{opacity:.4;cursor:default;filter:none}
.zf-btn.sm{min-height:44px;padding:0 14px;font-size:14.5px}
.zf-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.zf-note{font-size:14px;color:var(--soft);line-height:1.7}
.zf-chip{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;padding:2px 10px;border-radius:999px;background:var(--wash);color:var(--soft);white-space:nowrap}
.zf-chip.on{background:color-mix(in srgb,var(--red) 14%,var(--paper));color:var(--red)}
.zf-chip.ok{background:color-mix(in srgb,var(--zf-ok) 16%,var(--paper));color:var(--zf-ok)}
.zf-card{border:1px solid var(--line);border-radius:18px;background:var(--zf-card);padding:clamp(18px,2.6vw,28px)}
.zf-panel{background:var(--wash);border-radius:18px;padding:clamp(18px,2.6vw,28px)}
.zf-h2{font-size:clamp(22px,2.6vw,28px);font-weight:900;margin:0 0 6px}
.zf-k{display:block;color:var(--red);font:700 13.5px "Noto Sans TC",sans-serif;letter-spacing:.06em;margin-bottom:4px}
.zf-meter{height:8px;border-radius:8px;background:var(--line);overflow:hidden}.zf-meter b{display:block;height:100%;background:var(--red);border-radius:8px;transition:width .9s cubic-bezier(.3,.8,.3,1)}
.zf-fade{animation:zfIn .45s ease both}@keyframes zfIn{from{opacity:0;translate:0 10px}}
.zf textarea{width:100%;min-height:120px;font:16px/1.75 "Noto Sans TC",sans-serif;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink);resize:vertical}
.zf textarea:focus{border-color:var(--red);outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--red) 20%,transparent)}
.zf-msg{min-height:1.6em;font-size:14px;color:var(--red);margin-top:6px}
/* study hub */
.zf-hub{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:18px}
.zf-ent{position:relative;display:flex;flex-direction:column;gap:6px;text-decoration:none;border:1px solid var(--line);border-radius:20px;padding:22px 22px 18px;background:var(--paper);transition:border-color .2s,translate .25s,box-shadow .25s;overflow:hidden}
.zf-ent:hover{border-color:var(--red);translate:0 -3px;box-shadow:0 14px 34px -18px rgb(0 0 0/.35)}
.zf-ent .zf-ic{width:58px;height:58px;color:var(--ink);margin-bottom:6px}
.zf-ent .zf-ic .r{color:var(--red)}
.zf-ent h3{font-size:22px;margin:0}
.zf-ent p{margin:0;color:var(--soft);font-size:15px;line-height:1.7}
.zf-ent .zf-st{margin-top:auto;padding-top:12px;border-top:1px dashed var(--line);display:flex;justify-content:space-between;gap:10px;align-items:center;font-size:14px;color:var(--soft)}
.zf-ent .zf-st b{color:var(--ink)}
.zf-ent .zf-go{color:var(--red);font-weight:700;white-space:nowrap}
.zf-ent::after{content:"";position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:var(--wash);z-index:-1}
.zf-ent{isolation:isolate}
.zf-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:8px 0 26px}
.zf-stat{background:var(--wash);border-radius:16px;padding:14px 18px}
.zf-stat b{display:block;font:900 30px/1.15 "Noto Serif TC",serif}.zf-stat span{font-size:13.5px;color:var(--soft)}
/* seals */
.zf-seal{display:block;width:100%;height:auto;overflow:visible}
.zf-stamp{animation:zfStamp .75s cubic-bezier(.2,.9,.25,1.15) both}
@keyframes zfStamp{0%{opacity:0;scale:2.3;rotate:-16deg}55%{opacity:1;scale:.93;rotate:-3deg}75%{scale:1.03}100%{scale:1;rotate:-4deg}}
.zf-ink{animation:zfInk 1.2s ease-out .45s both}@keyframes zfInk{from{opacity:.0;scale:.6}to{opacity:0;scale:1.6}}
/* exam */
.zf-ugrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:14px}
.zf-u{display:grid;grid-template-columns:62px minmax(0,1fr);gap:14px;align-items:center;text-align:start;border:1px solid var(--line);background:var(--paper);border-radius:16px;padding:14px;min-height:96px;transition:border-color .2s,translate .2s}
.zf-u:hover:not(:disabled){border-color:var(--red);translate:0 -2px}
.zf-u:disabled{opacity:.5;cursor:default}
.zf-u b{font:700 17px/1.35 "Noto Serif TC",serif;display:block}.zf-u small{display:block;color:var(--soft);font-size:13px;line-height:1.5}
.zf-q{max-width:780px;margin:0 auto}
.zf-qtop{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;font-size:14px;color:var(--soft);flex-wrap:wrap}
.zf-dots{display:flex;gap:5px;flex-wrap:wrap}.zf-dots i{width:22px;height:6px;border-radius:6px;background:var(--line)}.zf-dots i.c{background:var(--zf-ok)}.zf-dots i.w{background:var(--red)}.zf-dots i.n{background:var(--ink)}
.zf-qt{font:700 clamp(20px,2.4vw,24px)/1.55 "Noto Serif TC",serif;margin:8px 0 18px}
.zf-opts{display:grid;gap:10px}
.zf-opt{display:grid;grid-template-columns:34px minmax(0,1fr) 24px;gap:12px;align-items:center;min-height:54px;padding:10px 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--paper);text-align:start;line-height:1.55;transition:border-color .15s,background .25s}
.zf-opt:hover:not(:disabled){border-color:var(--soft)}
.zf-opt i{font:700 15px "Noto Serif TC",serif;font-style:normal;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--wash);color:var(--soft)}
.zf-opt em{font-style:normal;font-weight:700;text-align:center}
.zf-opt:disabled{cursor:default}
.zf-opt.ok{border-color:var(--zf-ok);background:color-mix(in srgb,var(--zf-ok) 12%,var(--paper))}.zf-opt.ok i{background:var(--zf-ok);color:#fff}.zf-opt.ok em{color:var(--zf-ok)}
.zf-opt.no{border-color:var(--red);background:color-mix(in srgb,var(--red) 10%,var(--paper))}.zf-opt.no i{background:var(--red);color:#fff}.zf-opt.no em{color:var(--red)}
.zf-opt.dim{opacity:.55}
.zf-fb{margin-top:16px;padding:14px 16px;border-radius:14px;border-left:4px solid var(--zf-ok);background:var(--wash)}
.zf-fb.no{border-left-color:var(--red)}
.zf-fb b{display:block;margin-bottom:2px}.zf-fb a{color:var(--red);font-size:14px}
.zf-res{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;align-items:center;max-width:860px;margin:0 auto}
.zf-ring{width:min(240px,70vw);margin:0 auto;display:block}
.zf-ring .bar{transition:stroke-dashoffset 1.3s cubic-bezier(.3,.8,.3,1)}
.zf-sealbox{position:relative;width:min(220px,62vw);margin:0 auto}
.zf-sealbox .zf-ink{position:absolute;inset:-12%;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--red) 40%,transparent),transparent 65%)}
.zf-review{max-width:860px;margin:26px auto 0}
.zf-review details{border-top:1px solid var(--line);padding:4px 0}
.zf-review summary{cursor:pointer;padding:10px 0;display:grid;grid-template-columns:28px minmax(0,1fr);gap:8px;font-weight:500;list-style:none}
.zf-review summary span{font-weight:700}
.zf-review .ok{color:var(--zf-ok)}.zf-review .no{color:var(--red)}
.zf-review .ans{padding:0 0 12px 36px;font-size:15px;color:var(--soft)}
@media(max-width:700px){.zf-res{grid-template-columns:1fr}}
/* badges */
.zf-album{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,190px),1fr));gap:clamp(12px,2vw,22px)}
.zf-bd{text-align:center;padding:18px 12px 14px;border-radius:16px;background:var(--paper);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;gap:6px}
.zf-bd .zf-sw{width:min(130px,80%)}
.zf-bd b{font:700 16px/1.4 "Noto Serif TC",serif}.zf-bd small{font-size:13px;color:var(--soft);line-height:1.5}
.zf-bd .zf-btn{margin-top:6px}
.zf-grand{display:grid;grid-template-columns:200px minmax(0,1fr);gap:clamp(18px,3vw,36px);align-items:center}
@media(max-width:620px){.zf-grand{grid-template-columns:1fr;text-align:center}.zf-grand .zf-sw{margin:0 auto}}
/* vote */
.zf-vlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,520px),1fr));gap:18px}
.zf-v{display:flex;flex-direction:column;gap:10px}
.zf-v h3{font-size:21px;margin:0}
.zf-v .zf-sc{margin:0;font-size:15.5px;line-height:1.8}
.zf-vopts{display:grid;gap:8px}
.zf-vo{min-height:48px;padding:8px 16px;border-radius:12px;border:1.5px solid var(--line);background:var(--paper);text-align:start;font-weight:500;line-height:1.5}
.zf-vo:hover{border-color:var(--red);color:var(--red)}
.zf-vo small{display:block;font-weight:400;color:var(--soft);font-size:13.5px}
.zf-bars{display:grid;gap:10px;margin-top:4px}
.zf-bar{display:grid;gap:4px}
.zf-bar .lb{display:flex;justify-content:space-between;gap:8px;font-size:14.5px}
.zf-bar .lb span{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.zf-bar .lb b{font-variant-numeric:tabular-nums;white-space:nowrap}
.zf-bar .tr{height:14px;border-radius:7px;background:var(--wash);overflow:hidden}
.zf-bar .tr i{display:block;height:100%;width:0;border-radius:7px;background:color-mix(in srgb,var(--ink) 55%,var(--paper));transition:width 1.1s cubic-bezier(.25,.8,.25,1)}
.zf-bar.me .tr i{background:var(--red)}
.zf-bar.me .lb{font-weight:700}
.zf-vfoot{margin-top:auto;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:end;font-size:13.5px;color:var(--soft)}
.zf-link{color:var(--red);font-size:14px;font-weight:700;text-decoration:none}.zf-link:hover{text-decoration:underline}
.zf-lnk{background:none;border:0;padding:0;min-height:44px;color:var(--soft);font-size:14px;text-decoration:underline}
/* survey */
.zf-sv{display:grid;gap:12px;max-width:860px}
.zf-si{border:1px solid var(--line);border-radius:16px;padding:16px 18px;background:var(--paper);transition:border-color .2s}
.zf-si.on{border-color:color-mix(in srgb,var(--red) 35%,var(--line))}
.zf-si p{margin:0 0 10px;font-weight:500}
.zf-si p small{color:var(--soft);font-weight:700;margin-right:8px;font-size:13px}
.zf-lk{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.zf-lk button{min-height:46px;border-radius:12px;border:1.5px solid var(--line);background:var(--paper);font-size:13.5px;line-height:1.25;padding:4px 2px;color:var(--soft)}
.zf-lk button:hover{border-color:var(--soft);color:var(--ink)}
.zf-lk button.on{background:var(--red);border-color:var(--red);color:#fff;font-weight:700}
.zf-sbar{position:sticky;top:64px;z-index:5;background:color-mix(in srgb,var(--paper) 94%,transparent);backdrop-filter:blur(6px);padding:10px 0;margin-bottom:6px;border-bottom:1px solid var(--line);display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.zf-sbar .zf-meter{flex:1 1 160px}
.zf-dims{display:grid;gap:22px}
.zf-dim .zt{display:flex;justify-content:space-between;gap:10px;font-size:14.5px;margin-bottom:6px;flex-wrap:wrap}
.zf-dim .zt b{font:700 17px "Noto Serif TC",serif}
.zf-dim .sc{position:relative;height:12px;border-radius:6px;background:linear-gradient(90deg,color-mix(in srgb,var(--ink) 22%,var(--wash)),var(--wash) 50%,color-mix(in srgb,var(--red) 28%,var(--wash)))}
.zf-dim .sc::after{content:"";position:absolute;left:50%;top:-4px;bottom:-4px;width:1.5px;background:var(--soft);opacity:.5}
.zf-dim .mk{position:absolute;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:var(--red);border:3px solid var(--paper);box-shadow:0 1px 6px rgb(0 0 0/.3);left:50%;transition:left 1.1s cubic-bezier(.3,.8,.3,1)}
.zf-dim .ends{display:flex;justify-content:space-between;gap:12px;font-size:13.5px;color:var(--soft);margin-top:8px}
.zf-dim .ends span:last-child{text-align:end}
.zf-rgrid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(18px,3vw,34px);align-items:start}
@media(max-width:860px){.zf-rgrid{grid-template-columns:1fr}}
.zf-radar{max-width:340px;margin:0 auto;display:block}
.zf-radar .poly{transform-origin:170px 175px;animation:zfGrow 1s cubic-bezier(.3,.8,.3,1) both}
@keyframes zfGrow{from{scale:0;opacity:0}}
.zf-match{display:grid;gap:10px}
.zf-pm{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:14px;align-items:center;border:1px solid var(--line);border-radius:16px;padding:12px;background:var(--paper);text-align:start;width:100%}
.zf-pm:hover{border-color:var(--red)}
.zf-pm b{font:700 18px "Noto Serif TC",serif}.zf-pm small{display:block;color:var(--soft);font-size:13.5px;line-height:1.55}
.zf-pm .pc{font:900 22px "Noto Serif TC",serif;color:var(--red);white-space:nowrap}
.zf-pm .pc small{text-align:end;font:400 12.5px "Noto Sans TC",sans-serif}
.zf-reads{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:10px}
.zf-reads a{display:block;border:1px solid var(--line);border-radius:14px;padding:12px 14px;text-decoration:none;background:var(--paper)}
.zf-reads a:hover{border-color:var(--red)}
.zf-reads a b{display:block;font:700 16.5px "Noto Serif TC",serif}.zf-reads a small{color:var(--soft);font-size:13.5px;line-height:1.5;display:block}
/* debate */
.zf-dlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:14px}
.zf-dt{display:flex;flex-direction:column;gap:8px;text-align:start;border:1px solid var(--line);border-radius:18px;padding:18px;background:var(--paper);transition:border-color .2s,translate .2s;min-height:150px}
.zf-dt:hover{border-color:var(--red);translate:0 -2px}
.zf-dt h3{font-size:19px;margin:0;line-height:1.45}
.zf-dt p{margin:0;color:var(--soft);font-size:14.5px;line-height:1.65}
.zf-dt .zf-row{margin-top:auto}
.zf-steps{display:flex;gap:6px;margin:6px 0 20px;flex-wrap:wrap}
.zf-steps span{font-size:13px;padding:4px 10px;border-radius:999px;background:var(--wash);color:var(--soft)}
.zf-steps span.on{background:var(--ink);color:var(--paper);font-weight:700}
.zf-steps span.dn{background:color-mix(in srgb,var(--red) 14%,var(--paper));color:var(--red)}
.zf-sides{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.zf-side{min-height:110px;border-radius:18px;border:2px solid var(--line);background:var(--paper);padding:16px;text-align:start;display:flex;flex-direction:column;gap:6px;transition:border-color .2s,background .2s}
.zf-side:hover{border-color:var(--red)}
.zf-side b{font:900 22px "Noto Serif TC",serif}.zf-side small{color:var(--soft);font-size:14px;line-height:1.6}
.zf-side .tg{font-size:13px;font-weight:700;color:var(--red)}
@media(max-width:560px){.zf-sides{grid-template-columns:1fr}}
.zf-thread{display:grid;gap:14px;max-width:820px}
.zf-bub{border-radius:18px;padding:16px 18px;background:var(--wash)}
.zf-bub.me{background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--ink)}
.zf-bub.op{border-left:4px solid var(--red)}
.zf-bub h4{margin:0 0 4px;font-size:13.5px;color:var(--soft);font-family:"Noto Sans TC",sans-serif}
.zf-bub.op h4{color:var(--red)}
.zf-bub p{margin:0;white-space:pre-wrap}
.zf-sum{display:grid;grid-template-columns:1fr 1fr;gap:16px}
@media(max-width:700px){.zf-sum{grid-template-columns:1fr}}
.zf-sum .zf-card h3{font-size:19px;margin:0 0 4px}
.zf-sum .zf-card .hl{font:700 16.5px/1.7 "Noto Serif TC",serif;margin:0 0 8px}
.zf-sum ul{margin:0;padding-inline-start:1.2em}.zf-sum li{margin:.35em 0;font-size:15px}
.zf-ctx{border-left:4px solid var(--line);padding:4px 0 4px 14px;color:var(--soft);font-size:15px;margin:0 0 18px;max-width:820px}
/* plan */
.zf-pace{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.zf-pace button{min-height:76px;border-radius:16px;border:2px solid var(--line);background:var(--paper);padding:10px;text-align:start}
.zf-pace button b{display:block;font:700 18px "Noto Serif TC",serif}.zf-pace button small{color:var(--soft);font-size:13px}
.zf-pace button.on{border-color:var(--red);background:color-mix(in srgb,var(--red) 7%,var(--paper))}
@media(max-width:560px){.zf-pace{grid-template-columns:1fr}.zf-pace button{min-height:60px}}
.zf-date{min-height:48px;padding:0 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:inherit;font-size:16px;max-width:100%}
.zf-today{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px}
@media(max-width:820px){.zf-today{grid-template-columns:1fr}}
.zf-tl{display:grid;gap:8px;margin-top:10px}
.zf-tl a{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;background:var(--paper);border:1px solid var(--line);text-decoration:none}
.zf-tl a:hover{border-color:var(--red)}
.zf-tl a small{color:var(--soft);font-size:13px;display:block}
.zf-tl a .tick{width:20px;height:20px}
.zf-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin-top:10px;max-width:320px}
.zf-cal i{aspect-ratio:1;border-radius:6px;background:var(--line);display:block}
.zf-cal i.on{background:var(--red)}.zf-cal i.td{outline:2px solid var(--ink);outline-offset:1px}
.zf-cal span{font-size:12.5px;color:var(--soft);text-align:center}
.zf-sched{max-width:900px}
.zf-mon{margin:18px 0 6px;font:700 17px "Noto Serif TC",serif;display:flex;justify-content:space-between;gap:10px;border-bottom:2px solid var(--ink);padding-bottom:4px}
.zf-mon small{font:400 13px "Noto Sans TC",sans-serif;color:var(--soft)}
.zf-sr{display:grid;grid-template-columns:104px minmax(0,1fr) 22px;gap:12px;align-items:center;padding:8px 6px;border-bottom:1px solid var(--line);text-decoration:none;font-size:15px}
.zf-sr:hover{background:var(--wash)}
.zf-sr .d{color:var(--soft);font-size:14px;font-variant-numeric:tabular-nums}
.zf-sr small{color:var(--soft);font-size:13px;margin-right:6px}
.zf-sr.td{background:color-mix(in srgb,var(--red) 8%,var(--paper));border-radius:8px}
.zf-sr.td .d{color:var(--red);font-weight:700}
.zf-sr.late .d{color:var(--red)}
.zf-sr .tick{width:18px;height:18px}
@media(max-width:520px){.zf-sr{grid-template-columns:84px minmax(0,1fr) 20px;gap:8px;font-size:14.5px}.zf-sr .d{font-size:13.5px}.zf-tl a{grid-template-columns:24px minmax(0,1fr)}.zf-tl a>.zf-chip{grid-column:2;justify-self:start}}
.zf-exp{width:100%;min-height:200px;font:14px/1.6 ui-monospace,Menlo,Consolas,monospace!important}
/* home widget */
.zf-hw{padding-top:0}
.zf-hwc{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.6fr) auto;gap:clamp(16px,3vw,34px);align-items:center;border:1px solid var(--line);border-radius:22px;padding:clamp(18px,2.6vw,28px);background:linear-gradient(135deg,var(--wash),var(--paper) 70%)}
.zf-hwc h2{font-size:clamp(22px,2.4vw,28px);margin:0 0 4px}
.zf-hwc p{margin:0;color:var(--soft);font-size:14.5px;line-height:1.7}
.zf-hws{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) minmax(0,1fr);gap:12px}
.zf-hws>div{border-left:2px solid var(--line);padding:2px 0 2px 14px;min-width:0}
.zf-hws small{display:block;font-size:13px;color:var(--soft)}
.zf-hws b{font:900 26px/1.2 "Noto Serif TC",serif}
.zf-hws a{color:var(--ink);font:700 16px/1.5 "Noto Serif TC",serif;text-decoration:none;display:block;overflow-wrap:anywhere}
.zf-hws a:hover{color:var(--red)}
.zf-mini{display:flex;gap:4px;margin-top:4px;flex-wrap:wrap}.zf-mini span{width:22px;height:22px;display:block}
@media(max-width:980px){.zf-hwc{grid-template-columns:1fr}.zf-hws{grid-template-columns:1fr 1fr 1fr}}
@media(max-width:560px){.zf-hws{grid-template-columns:1fr 1fr}.zf-hws>div:first-child{grid-column:1/-1}}
@media (prefers-reduced-motion:reduce){.zf-stamp{rotate:-4deg}}
`;
if(!document.getElementById('zf-css')){const st=document.createElement('style');st.id='zf-css';st.textContent=css;document.head.appendChild(st);}

/* ================= helpers ================= */
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=s=>{const m=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s||''));return m?new Date(+m[1],+m[2]-1,+m[3]):new Date()};
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const WD='日一二三四五六';
const fmtD=s=>{const d=parse(s);return `${d.getMonth()+1}月${d.getDate()}日（${WD[d.getDay()]}）`};
const fmtFull=s=>{const d=parse(s);return `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`};
const today=()=>ymd(new Date());
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const strip=s=>String(s||'').replace(/<[^>]+>/g,'');
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const SITEX=()=>window.SITE;
function st(SITE){SITE=SITE||SITEX();const S=SITE.S;if(!S.f||typeof S.f!=='object')S.f={};const f=S.f;
  ['badges','votes','survey','debates','doneDates'].forEach(k=>{if(!f[k]||typeof f[k]!=='object')f[k]={}});
  if(!('plan' in f))f.plan=null;return f;}
const unitNo=(SITE,u)=>NUM[SITE.UNITS.indexOf(u)]||String(SITE.UNITS.indexOf(u)+1);
const lessonLink=(SITE,id,extra)=>{const l=SITE.byId[id];if(!l)return '';return `<a href="#${id}"><b>${SITE.esc(l.title)}</b><small>單元${unitNo(SITE,l.u)} · ${SITE.esc(l.u.title)}${extra?' · '+extra:''}</small></a>`};
const head=(SITE,title,desc,sealChars,back=true)=>`<div class="page-h zf"><div class="zf-head">${sealChars?`<div class="zf-hs">${seal(sealChars,{style:sealChars.length>2?'zhu':'bai'})}</div>`:''}<div style="flex:1 1 300px">${back?`<div class="zf-crumb"><a href="#study">學習中心</a> · ${title}</div>`:''}<h1>${title}</h1><p>${desc}</p></div></div></div>`;

/* ---- done-date tracking ---- */
function sync(){const SITE=SITEX();if(!SITE||!SITE.S||!Array.isArray(SITE.S.done))return;const S=SITE.S,f=st(SITE),t=today();let ch=false;
  if(!f.trackStart){f.trackStart=t;S.done.forEach(id=>{if(!(id in f.doneDates))f.doneDates[id]=''});ch=true}
  S.done.forEach(id=>{if(!(id in f.doneDates)){f.doneDates[id]=t;ch=true}});
  Object.keys(f.doneDates).forEach(id=>{if(!S.done.includes(id)){delete f.doneDates[id];ch=true}});
  if(ch)SITE.save();}
window.addEventListener('DOMContentLoaded',()=>{sync();setInterval(sync,4000)});
window.addEventListener('hashchange',sync);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#db'))setTimeout(sync,0)});
const daySet=f=>new Set(Object.values(f.doneDates).filter(Boolean));
function streak(f){const s=daySet(f);let d=new Date();if(!s.has(ymd(d))){d=addDays(d,-1);if(!s.has(ymd(d)))return 0}let n=0;while(s.has(ymd(d))){n++;d=addDays(d,-1)}return n}
function bestStreak(f){const days=[...daySet(f)].sort();let best=0,cur=0,prev=null;for(const s of days){const d=parse(s);cur=prev&&ymd(addDays(prev,1))===s?cur+1:1;best=Math.max(best,cur);prev=d}return best}

/* ================= seals ================= */
const UNIT_SEAL={1:'驚奇',2:'明辨',3:'求知',4:'問心',5:'正義',6:'道源',7:'問生'};
const EXTRA_SEAL=['格物','觀象','慎思','篤行','博學','審問','窮理','會通','明德','致知','知言'];
const sealOf=u=>UNIT_SEAL[u.id]||EXTRA_SEAL[(u.id-8+EXTRA_SEAL.length*4)%EXTRA_SEAL.length];
let sealN=0;
function rng(seed){let x=seed*9301+49297;return()=>{x=(x*9301+49297)%233280;return x/233280}}
function seal(chars,o={}){const id='zfs'+(++sealN),style=o.style||'bai',got=o.got!==false;
  const seed=[...chars].reduce((a,c)=>a+c.charCodeAt(0),0)%997+1,r=rng(seed);
  const fill=got?'var(--red)':'color-mix(in srgb,var(--soft) 28%,var(--paper))';
  const ff=`font-family="'Noto Serif TC','Songti TC',serif" font-weight="900"`;
  let glyphs='';
  if(chars.length<=2){const cs=[...chars];const xs=cs.length==1?[50]:[71,29];
    glyphs=cs.map((c,i)=>`<text transform="translate(${xs[i]} 50) scale(${cs.length==1?1.2:1} ${cs.length==1?1.2:1.8})" text-anchor="middle" dominant-baseline="central" font-size="${cs.length==1?50:34}" ${ff}>${c}</text>`).join('');}
  else{const cs=[...chars].slice(0,4);const pos=[[71,29],[71,71],[29,29],[29,71]];
    glyphs=cs.map((c,i)=>`<text transform="translate(${pos[i][0]} ${pos[i][1]}) scale(1 1.08)" text-anchor="middle" dominant-baseline="central" font-size="37" ${ff}>${c}</text>`).join('');}
  let specks='';for(let i=0;i<9;i++)specks+=`<circle cx="${(8+r()*84).toFixed(1)}" cy="${(8+r()*84).toFixed(1)}" r="${(0.6+r()*1.6).toFixed(1)}"/>`;
  let chips='';for(let i=0;i<5;i++){const side=Math.floor(r()*4),t=10+r()*80;const p=side==0?[t,6]:side==1?[94,t]:side==2?[t,94]:[6,t];chips+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(1+r()*2.2).toFixed(1)}"/>`}
  const filt=`<filter id="${id}f" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="${got?2.6:1.4}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  let body;
  if(style=='bai'){ /* 白文：紅底，字刻空 */
    body=`<mask id="${id}m"><rect width="100" height="100" fill="#fff"/><g fill="#000">${glyphs}${specks}${chips}</g></mask><g filter="url(#${id}f)"><rect x="6" y="6" width="88" height="88" rx="${4+r()*3}" fill="${fill}" mask="url(#${id}m)"/></g>`;
  }else{ /* 朱文：紅字紅框 */
    body=`<mask id="${id}m"><rect width="100" height="100" fill="#fff"/><g fill="#000">${chips}${specks}</g></mask><g filter="url(#${id}f)" mask="url(#${id}m)" fill="${fill}"><path fill-rule="evenodd" d="M6 6h88v88H6zM12.5 12.5v75h75v-75z"/><g>${glyphs}</g></g>`;
  }
  return `<svg class="zf-seal${o.anim?' zf-stamp':''}" viewBox="0 0 100 100" role="img" aria-label="${got?'印章':'未獲得的印章'}：${chars}" style="${got?'':'opacity:.75'};rotate:${o.anim?'':(o.tilt??-4)+'deg'}"><defs>${filt}</defs>${body}</svg>`;}
const GRAND='思辨之路';

/* ================= exam ================= */
let EX=null,pendingUnit=null;
const unitQs=u=>u.lessons.flatMap(l=>(l.quiz||[]).filter(z=>Array.isArray(z)&&Array.isArray(z[1])).map(z=>({l,q:z[0],o:z[1],a:z[2],w:z[3]||''})));
function prepQ(x){const keep=x.o.some(t=>/以上|以下皆|兩者皆|皆是|皆非|都對|都錯/.test(strip(t)));const idx=x.o.map((_,i)=>i);if(!keep)shuffle(idx);return {...x,o:idx.map(i=>x.o[i]),a:idx.indexOf(x.a)};}
function startExam(SITE,u){const qs=shuffle(unitQs(u)).slice(0,10).map(prepQ);EX={uid:u.id,qs,i:0,picks:[],state:'q'};}
const badgeOf=(f,u)=>f.badges[u.id]||null;
const earned=(f,u)=>{const b=badgeOf(f,u);return !!(b&&b.best>=70)};
const allDone=SITE=>SITE.L.length>0&&SITE.L.every(l=>SITE.isDone(l.id));

function examPick(SITE){const f=st(SITE),E=SITE.esc;
  return `${head(SITE,'單元測驗','選一個單元，從該單元所有課堂的小測中隨機抽出最多 10 題，選項次序亦會打亂。答對七成或以上，就可以獲得該單元的印章。',null)}
  <section class="band zf" style="padding-top:8px"><div class="zf-wrap"><div class="zf-ugrid">${SITE.UNITS.map(u=>{const n=unitQs(u).length,b=badgeOf(f,u),g=earned(f,u);
    return `<button class="zf-u" data-unit="${u.id}" ${n?'':'disabled'}><span style="width:62px">${seal(sealOf(u),{got:g})}</span><span><small>單元${unitNo(SITE,u)} · ${n} 題題庫</small><b>${E(u.title)}</b><small>${b?`最佳成績 ${b.best}%${g?' · 已獲印章':''} · 已考 ${b.tries} 次`:'未嘗試'}</small></span></button>`}).join('')}</div>
  <p class="zf-note" style="margin-top:18px">提示：測驗前先讀完該單元的課堂會比較有把握。已收集的印章可在 <a class="zf-link" href="#badges">印章冊</a> 查看。</p></div></section>`;}
function examQ(SITE){const E=SITE.esc,u=SITE.UNITS.find(x=>x.id==EX.uid),q=EX.qs[EX.i],pk=EX.picks[EX.i],ans=pk!=null;
  const dots=EX.qs.map((_,i)=>`<i class="${i<EX.picks.length?(EX.picks[i]==EX.qs[i].a?'c':'w'):i==EX.i?'n':''}"></i>`).join('');
  return `${head(SITE,`單元${unitNo(SITE,u)}測驗`,E(u.title),null)}
  <section class="band zf" style="padding-top:4px"><div class="zf-q zf-card ${ans?'':'zf-fade'}" id="zf-qc">
   <div class="zf-qtop"><span>第 <b style="color:var(--ink)">${EX.i+1}</b> / ${EX.qs.length} 題 · 出自〈${E(q.l.title)}〉</span><div class="zf-dots" aria-hidden="true">${dots}</div></div>
   <div class="zf-qt">${q.q}</div>
   <div class="zf-opts" role="group" aria-label="選項">${q.o.map((t,j)=>{let c='';if(ans){if(j==q.a)c='ok';else if(j==pk)c='no';else c='dim'}
     return `<button class="zf-opt ${c}" data-j="${j}" ${ans?'disabled':''}><i>${'甲乙丙丁戊己'[j]||j+1}</i><span>${t}</span><em>${c=='ok'?'✓':c=='no'?'✗':''}</em></button>`}).join('')}</div>
   <div aria-live="polite">${ans?`<div class="zf-fb ${pk==q.a?'':'no'} zf-fade"><b>${pk==q.a?'答對了。':'不是這個。'}</b>${q.w}<br><a href="#${q.l.id}">重溫〈${E(q.l.title)}〉</a></div>
   <div class="zf-row" style="justify-content:flex-end;margin-top:16px"><button class="zf-btn p" data-act="next">${EX.i+1<EX.qs.length?'下一題 →':'看結果'}</button></div>`:''}</div>
  </div><div class="zf-q" style="margin-top:12px"><button class="zf-lnk" data-act="quit">放棄這次測驗，返回單元列表</button></div></section>`;}
function examResult(SITE){const E=SITE.esc,f=st(SITE),u=SITE.UNITS.find(x=>x.id==EX.uid);
  const right=EX.qs.filter((q,i)=>EX.picks[i]==q.a).length,pct=Math.round(right/EX.qs.length*100),pass=pct>=70;
  const C=2*Math.PI*84;
  return `${head(SITE,`單元${unitNo(SITE,u)}測驗結果`,E(u.title),null)}
  <section class="band zf" style="padding-top:4px"><div class="zf-card zf-wrap"><div class="zf-res">
   <div style="text-align:center"><svg class="zf-ring" viewBox="0 0 200 200" role="img" aria-label="得分 ${pct}%"><circle cx="100" cy="100" r="84" fill="none" stroke="var(--line)" stroke-width="14"/><circle class="bar" cx="100" cy="100" r="84" fill="none" stroke="${pass?'var(--red)':'var(--soft)'}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${(C*(1-pct/100)).toFixed(1)}" transform="rotate(-90 100 100)"/><text x="100" y="98" text-anchor="middle" font-size="46" font-weight="900" fill="var(--ink)" font-family="'Noto Serif TC',serif">${pct}%</text><text x="100" y="130" text-anchor="middle" font-size="15" fill="var(--soft)">答對 ${right} / ${EX.qs.length}</text></svg></div>
   <div style="text-align:center">${pass?`<div class="zf-sealbox"><div class="zf-ink"></div>${seal(sealOf(u),{anim:!reduce()})}</div><h2 class="zf-h2" style="margin-top:18px">獲得「${sealOf(u)}」印章</h2><p class="zf-note">已蓋在你的印章冊上。${allDone(SITE)?'':'完成全部課堂，還可以獲得總印章「思辨之路」。'}</p>`
     :`<div class="zf-sealbox" style="width:min(160px,50vw)">${seal(sealOf(u),{got:false})}</div><h2 class="zf-h2" style="margin-top:18px">差一點</h2><p class="zf-note">需要答對 70% 才可以獲得印章。看看下面答錯的題目，重溫相關課堂，再試一次。</p>`}
   </div></div>
   <div class="zf-row" style="justify-content:center;margin-top:20px"><button class="zf-btn p" data-act="again">再考一次</button><button class="zf-btn" data-act="units">選另一個單元</button><a class="zf-btn" href="#badges">查看印章冊</a></div></div>
   <div class="zf-review"><h3 style="font-size:20px">逐題回顧</h3>${EX.qs.map((q,i)=>{const ok=EX.picks[i]==q.a;return `<details ${ok?'':'open'}><summary><span class="${ok?'ok':'no'}">${ok?'✓':'✗'}</span><span style="font-weight:500">${i+1}. ${q.q}</span></summary><div class="ans">${ok?'':`你的答案：${q.o[EX.picks[i]]}<br>`}正確答案：<b style="color:var(--ink)">${q.o[q.a]}</b><br>${q.w} <a class="zf-link" href="#${q.l.id}">〈${E(q.l.title)}〉</a></div></details>`}).join('')}</div>
  </section>`;}
function finishExam(SITE){const f=st(SITE),u=SITE.UNITS.find(x=>x.id==EX.uid);const right=EX.qs.filter((q,i)=>EX.picks[i]==q.a).length,pct=Math.round(right/EX.qs.length*100);
  const b=f.badges[u.id]||{best:0,tries:0};b.tries=(b.tries||0)+1;if(pct>=70&&!(b.best>=70))b.at=today();b.best=Math.max(b.best||0,pct);b.last=pct;f.badges[u.id]=b;
  if(allDone(SITE)&&!f.grandAt)f.grandAt=today();SITE.save();EX.state='r';}
VIEWS.exam={render(SITE){st(SITE);if(pendingUnit!=null){const u=SITE.UNITS.find(x=>x.id==pendingUnit);pendingUnit=null;if(u&&unitQs(u).length)startExam(SITE,u)}
    return `<div class="zf" id="zf-root">${!EX?examPick(SITE):EX.state=='q'?examQ(SITE):examResult(SITE)}</div>`},
  bind(app,SITE){const root=app.querySelector('#zf-root');
    const paint=(top)=>{root.innerHTML=!EX?examPick(SITE):EX.state=='q'?examQ(SITE):examResult(SITE);after();if(top)window.scrollTo(0,0)};
    const after=()=>{const bar=root.querySelector('.zf-ring .bar');if(bar)requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.strokeDashoffset=bar.dataset.off));};
    after();
    root.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
      if(t.dataset.unit){const u=SITE.UNITS.find(x=>x.id==t.dataset.unit);if(u){startExam(SITE,u);paint(true);const b=root.querySelector('.zf-opt');b&&b.focus({preventScroll:true})}return}
      if(t.classList.contains('zf-opt')&&EX&&EX.picks[EX.i]==null){EX.picks[EX.i]=+t.dataset.j;paint();const n=root.querySelector('[data-act=next]');n&&n.focus({preventScroll:true});return}
      const a=t.dataset.act;
      if(a=='next'){if(EX.i+1<EX.qs.length){EX.i++;paint();const q=root.querySelector('#zf-qc');q&&q.scrollIntoView({block:'nearest'});const b=root.querySelector('.zf-opt');b&&b.focus({preventScroll:true})}else{finishExam(SITE);paint(true)}}
      else if(a=='quit'||a=='units'){EX=null;paint(true)}
      else if(a=='again'){const u=SITE.UNITS.find(x=>x.id==EX.uid);startExam(SITE,u);paint(true)}
    });}};

/* ================= badges ================= */
VIEWS.badges={render(SITE){const f=st(SITE),E=SITE.esc,us=SITE.UNITS,got=us.filter(u=>earned(f,u)).length,done=SITE.L.filter(l=>SITE.isDone(l.id)).length,all=allDone(SITE);
    if(all&&!f.grandAt){f.grandAt=today();SITE.save()}
    return `<div class="zf" id="zf-root">${head(SITE,'印章冊','每完成一個單元測驗（答對七成或以上），就會在這裏蓋上一枚該單元的印章。讀完全部課堂，可以獲得總印章。',null)}
    <section class="band" style="padding-top:8px"><div class="zf-wrap">
     <div class="zf-stats"><div class="zf-stat"><b>${got} / ${us.length}</b><span>單元印章</span></div><div class="zf-stat"><b>${done} / ${SITE.L.length}</b><span>已完成課堂</span></div><div class="zf-stat"><b>${Math.round(got/Math.max(1,us.length)*100)}%</b><span>印章完成度</span></div></div>
     <div class="zf-meter" style="margin-bottom:26px" aria-hidden="true"><b style="width:${got/Math.max(1,us.length)*100}%"></b></div>
     <div class="zf-panel"><div class="zf-album">${us.map(u=>{const b=badgeOf(f,u),g=earned(f,u);return `<div class="zf-bd"><div class="zf-sw">${seal(sealOf(u),{got:g,tilt:g?(u.id%2?-4:3):0})}</div><small>單元${unitNo(SITE,u)}</small><b>${E(u.title)}</b><small>${g?`「${sealOf(u)}」· ${b.at?fmtFull(b.at):''} · 最佳 ${b.best}%`:b?`最佳 ${b.best}%，未達 70%`:'未嘗試'}</small>${g?'':`<button class="zf-btn sm" data-unit="${u.id}">去測驗</button>`}</div>`}).join('')}</div></div>
     <div class="zf-card" style="margin-top:22px"><div class="zf-grand"><div class="zf-sw" style="width:min(200px,60vw)">${seal(GRAND,{style:'zhu',got:all,tilt:all?-3:0})}</div>
      <div><span class="zf-k">總印章</span><h2 class="zf-h2">思辨之路</h2><p class="zf-note" style="font-size:15.5px">${all?`恭喜，你在 ${fmtFull(f.grandAt||today())} 讀完了全部 ${SITE.L.length} 課。哲學不會在這裏結束——回到任何一課，重讀原典，你會讀出新的東西。`:`讀完全部 ${SITE.L.length} 課即可獲得。你已完成 ${done} 課，還差 ${SITE.L.length-done} 課。`}</p>
      <div class="zf-meter" style="max-width:420px"><b style="width:${done/Math.max(1,SITE.L.length)*100}%"></b></div></div></div></div>
    </div></section></div>`},
  bind(app,SITE){app.querySelector('#zf-root').addEventListener('click',e=>{const b=e.target.closest('[data-unit]');if(b){pendingUnit=+b.dataset.unit;EX=null;location.hash='exam'}})}};

/* ================= vote ================= */
/* 數據：Bourget, D. & Chalmers, D. (2023). Philosophers on Philosophy: The 2020 PhilPapers Survey. Philosophers' Imprint 23.
   及 https://survey2020.philpeople.org/survey/results/all （全部 1785 名受訪者；百分比為「接受或傾向接受」，可多選）。 */
const VQ=[
 {id:'trolley',t:'電車難題',s:'一輛失控電車將撞死路軌上的五個人。你可以扳動道岔，令電車轉到側軌，但側軌上有一個人會因此被撞死。你會扳動道岔嗎？',o:[['扳動道岔',63.4],['不扳動',13.3]],n:1736,ls:['l5-2','l5-3']},
 {id:'xm',t:'經驗機器',s:'一部機器可以讓你終生體驗你想要的一切美好經驗，接上之後你不會知道自己身處機器之中。你會選擇永遠接上嗎？',o:[['會接上',13.3],['不會接上',76.9]],n:1642,ls:['l7-3']},
 {id:'tele',t:'傳送機',s:'傳送機掃描你的身體，在火星用全新的物質造出一個與你完全相同的人，地球上的原身則被分解。從火星傳送艙走出來的，是你（你存活了），還是你已經死去？',o:[['我存活了',35.2],['我已經死去',40.1]],n:1575,ls:['l3-6']},
 {id:'newcomb',t:'紐康姆問題',s:'桌上有兩個盒：透明盒裏有一千元；不透明盒裏可能有一百萬元，也可能是空的。一位預測一向極準的預測者，若預測你只拿不透明盒，便已放入一百萬；若預測你兩盒都拿，便放空盒。盒子已經封好，你拿一盒還是兩盒？',o:[['只拿一盒',31.2],['兩盒都拿',39.0]],n:1071,ls:[]},
 {id:'fw',t:'自由意志',s:'在以下三種立場中，你最接受哪一種？',o:[['相容論',59.2,'自由與決定論可以並存：行動出於自己的意願便是自由'],['自由意志論',18.8,'人有真正開放的選擇，決定論是錯的'],['沒有自由意志',11.2,'我們以為的自由選擇只是錯覺']],n:1758,ls:['l3-5']},
 {id:'mind',t:'心靈',s:'心靈最終是否只是物理的東西（例如大腦的狀態）？',o:[['物理主義',51.9,'心靈最終是物理的'],['非物理主義',32.1,'心靈有不能化約為物理的部分']],n:1733,ls:['l4-1','l4-2']},
 {id:'god',t:'上帝',s:'你傾向相信上帝存在嗎？',o:[['有神論',18.9],['無神論',66.9]],n:1770,ls:['l4-4']},
 {id:'meta',t:'道德實在論',s:'是否存在不依賴任何人觀點、態度或文化的客觀道德事實？',o:[['道德實在論',62.1,'存在客觀的道德事實'],['道德反實在論',26.1,'不存在這樣的事實']],n:1719,ls:['l5-1']},
 {id:'just',t:'知識的證成',s:'一個信念有沒有充分理由（證成），是否只取決於當事人反省就能察覺的內在理由（內在論）？還是也取決於外在因素，例如產生信念的過程是否可靠（外在論）？',o:[['內在論',35.7],['外在論',50.5]],n:1621,ls:['l3-4']},
 {id:'norm',t:'規範倫理學',s:'在三大倫理學理論中，你最接受哪一種？',o:[['義務論',32.1,'某些行為本身就對或錯，例如康德'],['後果主義',30.6,'對錯取決於後果，例如效益主義'],['德性倫理學',37.0,'核心是品格與人的興盛，例如亞里士多德']],n:1741,ls:['l5-2','l5-3','l5-4']},
 {id:'aes',t:'美是客觀的嗎？',s:'一幅畫、一首樂曲的美學價值，是客觀的，還是取決於欣賞者？',o:[['客觀',43.5],['主觀',40.6]],n:1700,ls:[]},
 {id:'zombie',t:'哲學殭屍',s:'設想一個在物理上與你完全相同、言行也一模一樣，卻完全沒有主觀感受的「殭屍」。這樣的存在——',o:[['不可設想',16.4,'這個設想本身是不融貫的'],['可設想，但形上學上不可能',36.5,'能想像，不代表真的可能'],['形上學上可能',24.4,'意識不能單靠物理事實決定']],n:1610,ls:['l4-2']}
];
const SRC1='https://survey2020.philpeople.org/survey/results/all',SRC2='https://philarchive.org/archive/BOUPOP-3';
function vCard(SITE,q,anim){const f=st(SITE),v=f.votes[q.id],E=SITE.esc,has=v!=null&&q.o[v];
  const top=q.o.reduce((m,o,i)=>o[1]>q.o[m][1]?i:m,0);
  const ls=q.ls.filter(id=>SITE.byId[id]);
  return `<article class="zf-card zf-v" data-q="${q.id}"><span class="zf-k">思想實驗 · ${VQ.indexOf(q)+1}</span><h3>${q.t}</h3><p class="zf-sc">${q.s}</p>
   ${has?`<div class="zf-bars" ${anim?'data-anim="1"':''}>${q.o.map((o,i)=>`<div class="zf-bar ${i==v?'me':''}"><div class="lb"><span>${o[0]}${i==v?' <span class="zf-chip on">你的選擇</span>':''}</span><b>${o[1].toFixed(1)}%</b></div><div class="tr"><i style="${anim?'':`width:${o[1]}%`}" data-w="${o[1]}"></i></div></div>`).join('')}</div>
   <p class="zf-note" style="margin:0">${v==top?'你與多數專業哲學家的看法一致。':`多數專業哲學家選了「${q.o[top][0]}」。`}專業哲學家的分佈：PhilPapers 2020 調查，${q.n} 人作答；可多選，其餘為「其他」（例如未決定、兩者皆非）。</p>
   <div class="zf-vfoot"><span style="display:grid;gap:2px">${ls.map(id=>`<a class="zf-link" href="#${id}">相關課堂：${E(SITE.byId[id].title)}</a>`).join('')}</span><button class="zf-lnk" data-re="${q.id}">改票</button></div>`
   :`<div class="zf-vopts">${q.o.map((o,i)=>`<button class="zf-vo" data-v="${i}">${o[0]}${o[2]?`<small>${o[2]}</small>`:''}</button>`).join('')}</div><p class="zf-note" style="margin:0">先投票，再看專業哲學家怎樣想。</p>`}
  </article>`;}
function vStats(SITE){const f=st(SITE);const vs=VQ.filter(q=>f.votes[q.id]!=null);const same=vs.filter(q=>{const top=q.o.reduce((m,o,i)=>o[1]>q.o[m][1]?i:m,0);return f.votes[q.id]==top}).length;return {n:vs.length,same}}
VIEWS.vote={render(SITE){st(SITE);const s=vStats(SITE);
    return `<div class="zf" id="zf-root">${head(SITE,'思想實驗投票','十二道哲學史上著名的難題。先憑你的思考投票，再對照專業哲學家在 PhilPapers 2020 調查中的答案。多數人的看法不等於正確答案——重要的是你的理由。',null)}
    <section class="band" style="padding-top:8px"><div class="zf-wrap">
     <div class="zf-stats" id="zf-vs"><div class="zf-stat"><b>${s.n} / ${VQ.length}</b><span>已投票</span></div><div class="zf-stat"><b>${s.same}</b><span>與多數哲學家相同</span></div><div class="zf-stat"><b>${s.n-s.same}</b><span>與多數不同</span></div></div>
     <div class="zf-vlist">${VQ.map(q=>vCard(SITE,q,false)).join('')}</div>
     <div class="zf-panel" style="margin-top:26px"><h3 style="font-size:18px;margin:0 0 6px">數據來源</h3><p class="zf-note" style="margin:0">David Bourget 與 David Chalmers，〈Philosophers on Philosophy: The 2020 PhilPapers Survey〉，<i>Philosophers' Imprint</i> 第 23 卷（2023 年）；調查於 2020 年進行，對象以英語世界大學哲學系教員為主，共 1785 人回應。百分比為「接受或傾向接受」該立場的受訪者比例，受訪者可同時接受多個選項，故不一定加起來等於 100%；未列出的部分為「其他」。數字取自 <a class="zf-link" href="${SRC1}" target="_blank" rel="noopener">PhilPapers 調查結果頁</a> 與 <a class="zf-link" href="${SRC2}" target="_blank" rel="noopener">論文全文</a>。你的投票只儲存在這個瀏覽器。</p></div>
    </div></section></div>`},
  bind(app,SITE){const root=app.querySelector('#zf-root');
    const grow=card=>{const bs=card.querySelectorAll('.zf-bars[data-anim] .tr i');requestAnimationFrame(()=>requestAnimationFrame(()=>bs.forEach(i=>i.style.width=i.dataset.w+'%')))};
    const stats=()=>{const s=vStats(SITE),el=root.querySelector('#zf-vs');if(el)el.innerHTML=`<div class="zf-stat"><b>${s.n} / ${VQ.length}</b><span>已投票</span></div><div class="zf-stat"><b>${s.same}</b><span>與多數哲學家相同</span></div><div class="zf-stat"><b>${s.n-s.same}</b><span>與多數不同</span></div>`};
    root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const card=b.closest('[data-q]');if(!card)return;const q=VQ.find(x=>x.id==card.dataset.q),f=st(SITE);
      if(b.dataset.v!=null){f.votes[q.id]=+b.dataset.v;SITE.save();card.outerHTML=vCard(SITE,q,true);const nc=root.querySelector(`[data-q="${q.id}"]`);grow(nc);stats();const fb=nc.querySelector('.zf-lnk');fb&&fb.focus({preventScroll:true})}
      else if(b.dataset.re){delete f.votes[q.id];SITE.save();card.outerHTML=vCard(SITE,q,false);stats();const nc=root.querySelector(`[data-q="${q.id}"] .zf-vo`);nc&&nc.focus({preventScroll:true})}});}};

/* ================= survey ================= */
const DIMS=[
 {k:'fw',t:'自由意志',l:'因果決定（相容論／決定論）',r:'選擇真正開放（自由意志論）',ls:['l3-5']},
 {k:'mind',t:'心靈',l:'物理主義',r:'二元論',ls:['l4-1','l4-2']},
 {k:'know',t:'知識的來源',l:'經驗主義',r:'理性主義',ls:['l3-2','l3-1','l3-3']},
 {k:'pol',t:'政治哲學',l:'個人自由與財產優先',r:'平等與再分配優先',ls:['l5-5']},
 {k:'god',t:'宗教',l:'自然主義',r:'有神論',ls:['l4-4']},
 {k:'self',t:'自我與人格',l:'無常、無我',r:'持續的自我',ls:['l3-6','l6-5']},
 {k:'mean',t:'人生意義',l:'由自己創造（主觀）',r:'有客觀標準',ls:['l7-4','l4-5']},
 {k:'nat',t:'人性',l:'需要禮法規範（荀子）',r:'本有善端（孟子）',ls:['l6-2']}
];
const ETH=[{k:'cons',t:'後果主義',ls:['l5-2']},{k:'deon',t:'義務論',ls:['l5-3']},{k:'virt',t:'德性倫理',ls:['l5-4']}];
const SQ=[
 ['q1','fw',1,'如果時光倒流、一切條件完全相同，我仍然可以作出另一個選擇。'],
 ['q2','fw',-1,'即使我的每個決定都有先前的原因，只要它出於我自己的意願而不是被強迫，我就是自由的。'],
 ['q3','mind',-1,'心靈最終只是大腦的活動。'],
 ['q4','mind',1,'即使完全了解大腦的物理運作，也解釋不了「痛是怎樣的感覺」。'],
 ['q5','know',-1,'我們的一切知識，最終都來自感官經驗。'],
 ['q6','know',1,'有些真理（例如數學）單靠理性就能知道，毋須依賴經驗。'],
 ['q7','cons',1,'一個行為的對錯，完全取決於它帶來的後果。'],
 ['q8','cons',1,'如果犧牲一個人能救五個人，就應該這樣做。'],
 ['q9','deon',1,'有些事情，例如利用無辜的人，即使能帶來更好的結果，也絕對不可以做。'],
 ['q10','deon',1,'答應了的事就應該做到，即使違背承諾會令結果稍好一點。'],
 ['q11','virt',1,'道德最核心的問題不是「該做甚麼」，而是「該成為怎樣的人」。'],
 ['q12','virt',1,'培養良好的品格與習慣，比熟記道德規則更重要。'],
 ['q13','pol',1,'政府有責任透過徵稅縮窄貧富差距。'],
 ['q14','pol',-1,'只要財產是以公平的方式取得，國家便無權強行拿走一部分去幫助他人。'],
 ['q15','god',1,'宇宙的存在需要一個超越自然的原因。'],
 ['q16','god',-1,'原則上，科學可以解釋世界上發生的一切。'],
 ['q17','self',1,'十年後的我與現在的我，嚴格來說是同一個人。'],
 ['q18','self',-1,'所謂「自我」只是一連串不斷變化的心理狀態，背後沒有不變的核心。'],
 ['q19','mean',-1,'人生的意義要由自己創造，不存在客觀的答案。'],
 ['q20','mean',1,'有些人生確實比另一些人生更有意義，這不只是當事人感覺的問題。'],
 ['q21','nat',1,'人天生就有向善的萌芽，只要好好培養就會成長。'],
 ['q22','nat',-1,'人若沒有禮法與教育的約束，自然會為利益而爭奪。']
];
const LK=['非常不同意','不同意','中立','同意','非常同意'];
/* 哲學家的大致位置（-2 至 +2；教學用的粗略概括，不代表他們對每個問題都有明確立場） */
const PROF={
 hume:{fw:-1.5,know:-2,god:-1.5,self:-2,cons:.8,virt:.5},
 kant:{fw:1.5,know:1,deon:2,cons:-1.5,god:1,mean:1},
 mill:{fw:-1,know:-2,cons:2,deon:-1,pol:0,mean:-.5},
 descartes:{fw:1.5,mind:2,know:2,god:2,self:2},
 aristotle:{virt:2,mean:1.5,know:-.5,god:.5,cons:-.5},
 sartre:{fw:2,god:-2,mean:-2,deon:-.5},
 camus:{god:-2,mean:-2,fw:.5},
 buddha:{self:-2,god:-1,virt:1,mean:.5},
 mencius:{nat:2,virt:1.5,mean:1,cons:-1},
 xunzi:{nat:-2,virt:1.2,god:-1},
 rawls:{pol:1.6,deon:1.2,cons:-1},
 nozick:{pol:-2,deon:1.2,mean:1,cons:-1},
 singer:{cons:2,pol:1,god:-1.5,deon:-1.2},
 chalmers:{mind:1.5,fw:-.5},
 aquinas:{god:2,virt:1.5,mean:2,fw:1,mind:1,self:1.5},
 spinoza:{fw:-2,know:2,god:0,self:-.5,mind:-.5},
 confucius:{virt:2,mean:1.5,nat:.6,self:.8},
 zhuangzi:{self:-1.5,mean:-1,god:-1,know:-1},
 locke:{know:-2,self:1,pol:-1.2,god:1.2,mind:.5},
 parfit:{self:-2,cons:1.5,mean:1,god:-1.5},
 hobbes:{fw:-1.5,mind:-2,nat:-1.5,pol:-1},
 nietzsche:{god:-2,mean:-2,cons:-1,deon:-1.5,fw:-1},
 marx:{pol:2,god:-2,mind:-1.5},
 wangyangming:{nat:2,virt:1.5,know:1},
 epicurus:{god:-1.2,mind:-2,cons:1.2,mean:-.5},
 searle:{mind:-1,fw:.5},
 augustine:{god:2,mind:1.5,fw:1,mean:2}
};
const PWHY={fw:'自由意志',mind:'心靈',know:'知識來源',pol:'政治哲學',god:'宗教',self:'自我',mean:'人生意義',nat:'人性',cons:'後果主義',deon:'義務論',virt:'德性倫理'};
function svScores(f){const a=(f.survey.ans)||{};const sum={},cnt={};
  SQ.forEach(([id,k,sg])=>{if(a[id]==null)return;const v=a[id]-2;sum[k]=(sum[k]||0)+(ETH.some(e=>e.k==k)?v:v*sg);cnt[k]=(cnt[k]||0)+1});
  const out={};Object.keys(sum).forEach(k=>out[k]=sum[k]/cnt[k]);return out;}
function svMatch(SITE,sc){const res=[];Object.entries(PROF).forEach(([id,pv])=>{const p=SITE.P[id];if(!p)return;const ks=Object.keys(pv).filter(k=>sc[k]!=null);if(ks.length<3)return;
  const ds=ks.map(k=>[k,Math.abs(sc[k]-pv[k])]);const avg=ds.reduce((a,b)=>a+b[1],0)/ds.length;
  res.push({p,pct:Math.round(Math.max(0,100-avg/4*100)),near:ds.filter(d=>d[1]<=1).sort((a,b)=>a[1]-b[1]).slice(0,3).map(d=>PWHY[d[0]]),far:ds.sort((a,b)=>b[1]-a[1]).filter(d=>d[1]>=1.5).slice(0,2).map(d=>PWHY[d[0]])})});
  return res.sort((a,b)=>b.pct-a.pct);}
function radar(sc){const cx=170,cy=175,R=110;const ang=i=>-Math.PI/2+i*2*Math.PI/3;const pt=(i,v)=>[cx+Math.cos(ang(i))*R*v,cy+Math.sin(ang(i))*R*v];
  const vals=ETH.map(e=>((sc[e.k]??0)+2)/4);
  const grid=[.25,.5,.75,1].map(s=>`<polygon points="${[0,1,2].map(i=>pt(i,s).join(',')).join(' ')}" fill="none" stroke="var(--line)" stroke-width="1.2"/>`).join('');
  const ax=[0,1,2].map(i=>{const [x,y]=pt(i,1),[lx,ly]=pt(i,1.2);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)"/><text x="${lx}" y="${ly+5}" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)" font-family="'Noto Serif TC',serif">${ETH[i].t}</text><text x="${lx}" y="${ly+25}" text-anchor="middle" font-size="13.5" fill="var(--soft)">${Math.round(vals[i]*100)}</text>`}).join('');
  const poly=vals.map((v,i)=>pt(i,Math.max(.04,v)).join(',')).join(' ');
  return `<svg class="zf-radar" viewBox="0 0 340 330" role="img" aria-label="倫理學三大理論傾向：${ETH.map((e,i)=>e.t+Math.round(vals[i]*100)).join('、')}">${grid}${ax}<polygon class="poly" points="${poly}" fill="color-mix(in srgb,var(--red) 28%,transparent)" stroke="var(--red)" stroke-width="2.5" stroke-linejoin="round"/>${vals.map((v,i)=>{const [x,y]=pt(i,Math.max(.04,v));return `<circle class="poly" cx="${x}" cy="${y}" r="5" fill="var(--red)"/>`}).join('')}</svg>`;}
function svForm(SITE){const f=st(SITE),a=f.survey.ans||{},n=SQ.filter(q=>a[q[0]]!=null).length;
  return `${head(SITE,'我的哲學立場','二十二道陳述，選出你同意的程度。完成後會看到你在八個哲學維度上的位置、倫理學三大理論的傾向、與你最接近的哲學家，以及建議你接著讀的課堂。',null)}
  <section class="band" style="padding-top:0"><div class="zf-wrap">
   <p class="zf-note" style="max-width:860px">這只是一個學習工具：題目經過簡化，哲學家的位置也只是粗略概括。它的用處是讓你看清自己的直覺，再到課堂裏檢驗這些直覺背後的理由，而不是給你貼標籤。沒有對錯，憑第一反應作答即可。答案只儲存在這個瀏覽器。</p>
   <div class="zf-sbar" style="max-width:860px"><span><b id="zf-sn">${n}</b> / ${SQ.length}</span><div class="zf-meter"><b id="zf-sm" style="width:${n/SQ.length*100}%"></b></div><button class="zf-btn p sm" data-act="result" ${n<SQ.length?'disabled':''}>看結果</button></div>
   <div class="zf-sv">${SQ.map(([id,k,,t],i)=>`<div class="zf-si ${a[id]!=null?'on':''}" data-id="${id}"><p><small>${i+1}</small>${t}</p><div class="zf-lk" role="radiogroup" aria-label="第 ${i+1} 題同意程度">${LK.map((x,j)=>`<button role="radio" aria-checked="${a[id]==j}" class="${a[id]==j?'on':''}" data-v="${j}">${x}</button>`).join('')}</div></div>`).join('')}</div>
   <div class="zf-row" style="margin-top:20px;max-width:860px;justify-content:space-between"><button class="zf-lnk" data-act="clear">清除所有答案</button><button class="zf-btn p" data-act="result" ${n<SQ.length?'disabled':''}>看結果</button></div>
   <div class="zf-msg" id="zf-smsg" aria-live="polite"></div>
  </div></section>`;}
function svResult(SITE){const f=st(SITE),E=SITE.esc,sc=svScores(f),m=svMatch(SITE,sc);
  const top=m.slice(0,3),far=m[m.length-1];
  const strong=DIMS.filter(d=>Math.abs(sc[d.k]||0)>=1).sort((a,b)=>Math.abs(sc[b.k])-Math.abs(sc[a.k]));
  const ethTop=ETH.slice().sort((a,b)=>(sc[b.k]||0)-(sc[a.k]||0))[0];
  const readIds=[];const addR=(id,why)=>{if(SITE.byId[id]&&!readIds.some(r=>r[0]==id))readIds.push([id,why])};
  strong.forEach(d=>d.ls.forEach(id=>addR(id,`你在「${d.t}」立場鮮明，讀讀另一方的理由`)));
  DIMS.filter(d=>Math.abs(sc[d.k]||0)<.5).forEach(d=>addR(d.ls[0],`你在「${d.t}」仍未決定，這課可幫你整理`));
  ETH.filter(e=>e!==ethTop).forEach(e=>addR(e.ls[0],`與你最傾向的${ethTop.t}對照`));
  const mk=p=>`<button class="zf-pm" data-person="${p.p.id}">${SITE.AV(p.p,64)}<span><b>${E(p.p.n)}</b><small>${E(p.p.yr||'')}${p.p.short?' · '+E(strip(p.p.short)):''}</small><small>${p.near.length?`相近：${p.near.join('、')}`:''}${p.far.length?`${p.near.length?'；':''}分歧：${p.far.join('、')}`:''}</small></span><span class="pc">${p.pct}%<small>相近度</small></span></button>`;
  return `${head(SITE,'我的哲學立場：結果',`完成於 ${fmtFull(f.survey.at||today())}。記住：這不是測驗，而是一面鏡子。`,null)}
  <section class="band zf" style="padding-top:4px"><div class="zf-wrap">
   <div class="zf-rgrid">
    <div class="zf-card"><span class="zf-k">八個維度</span><h2 class="zf-h2" style="margin-bottom:18px">你站在哪裏</h2><div class="zf-dims">${DIMS.map(d=>{const v=sc[d.k]||0,pos=(v+2)/4*100;return `<div class="zf-dim"><div class="zt"><b>${d.t}</b><span class="soft">${Math.abs(v)<.5?'中間 / 未決定':(v<0?'偏向「'+d.l+'」':'偏向「'+d.r+'」')}</span></div><div class="sc" role="img" aria-label="${d.t}：${pos.toFixed(0)}%（左為${d.l}，右為${d.r}）"><span class="mk" data-l="${pos.toFixed(1)}"></span></div><div class="ends"><span>${d.l}</span><span>${d.r}</span></div></div>`}).join('')}</div></div>
    <div style="display:grid;gap:18px">
     <div class="zf-card"><span class="zf-k">倫理學</span><h2 class="zf-h2">三大理論的傾向</h2>${radar(sc)}<p class="zf-note" style="margin:0">數值為同意程度（0–100）。三者並不互相排斥：很多人（包括不少哲學家）同時接受幾種理論的部分想法。你最傾向的是<b style="color:var(--ink)">${ethTop.t}</b>。</p></div>
    </div>
   </div>
   <div class="zf-rgrid" style="margin-top:20px">
    <div class="zf-card"><span class="zf-k">思想上的鄰居</span><h2 class="zf-h2">最接近你的哲學家</h2><div class="zf-match" style="margin-top:12px">${top.map(mk).join('')}</div>
     ${far&&!top.includes(far)?`<h3 style="font-size:17px;margin:20px 0 8px">與你分歧最大的</h3><div class="zf-match">${mk(far)}</div>`:''}
     <p class="zf-note" style="margin:12px 0 0">相近度根據你的答案與本站對各哲學家立場的粗略概括計算，只比較他們有明確立場的維度。點擊頭像查看人物介紹（頭像為示意插畫）。</p></div>
    <div class="zf-card"><span class="zf-k">下一步</span><h2 class="zf-h2">建議閱讀</h2><p class="zf-note">最好的學習，是認真讀一讀你不同意的一方。</p><div class="zf-reads">${readIds.slice(0,6).map(([id,w])=>lessonLink(SITE,id,'')+'').map((h,i)=>h.replace('</small></a>',`</small><small style="color:var(--red)">${readIds[i][1]}</small></a>`)).join('')}</div></div>
   </div>
   <div class="zf-row" style="margin-top:22px"><button class="zf-btn" data-act="edit">修改答案</button><button class="zf-btn" data-act="reset">重新作答</button><a class="zf-btn" href="#vote">去思想實驗投票</a></div>
  </div></section>`;}
let svView='form';
VIEWS.survey={render(SITE){const f=st(SITE);svView=f.survey.at&&svView!=='edit'?'result':'form';if(svView=='edit')svView='form';
    return `<div class="zf" id="zf-root">${svView=='result'?svResult(SITE):svForm(SITE)}</div>`},
  bind(app,SITE){const root=app.querySelector('#zf-root');
    const anim=()=>{const ms=root.querySelectorAll('.mk[data-l]');requestAnimationFrame(()=>requestAnimationFrame(()=>ms.forEach(m=>m.style.left=m.dataset.l+'%')))};anim();
    const paint=()=>{root.innerHTML=svView=='result'?svResult(SITE):svForm(SITE);window.scrollTo(0,0);anim()};
    root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const f=st(SITE);
      const it=b.closest('.zf-si');
      if(it&&b.dataset.v!=null){f.survey.ans=f.survey.ans||{};f.survey.ans[it.dataset.id]=+b.dataset.v;SITE.save();
        it.classList.add('on');it.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});
        const n=SQ.filter(q=>f.survey.ans[q[0]]!=null).length;root.querySelector('#zf-sn').textContent=n;root.querySelector('#zf-sm').style.width=n/SQ.length*100+'%';root.querySelectorAll('[data-act=result]').forEach(x=>x.disabled=n<SQ.length);
        const msg=root.querySelector('#zf-smsg');if(msg)msg.textContent=n<SQ.length?'':'全部完成，可以看結果了。';return}
      const a=b.dataset.act;
      if(a=='result'){f.survey.at=today();SITE.save();svView='result';paint()}
      else if(a=='edit'){svView='form';paint()}
      else if(a=='reset'||a=='clear'){if(a=='clear'&&!confirm('確定清除所有答案？'))return;f.survey={};SITE.save();svView='form';paint()}
    });}};

/* ================= debate ================= */
const DT=[
 {id:'euth',t:'應否容許自願安樂死？',A:'應該容許',B:'不應容許',ctx:'這裏指有行為能力的成年病人，經嚴格程序，自願要求醫生協助結束生命。各地法律不同：荷蘭、比利時、加拿大等地設有不同形式的合法安排，香港則不容許。',
  ra:['滑坡：一旦容許，適用範圍可能逐步擴大，由末期病人延伸到長期病患或精神病患，界線愈來愈鬆。','弱勢者的壓力：長者或殘疾人士可能覺得自己是家人的負擔，所謂「自願」未必真正自由。','醫療的角色：醫生的職責是醫治與紓緩；參與結束生命可能損害醫患信任，而良好的紓緩治療已能減輕大部分痛苦。'],
  rb:['自主：一個清醒的成年人經深思熟慮，決定自己的生命如何結束，國家憑甚麼強迫他繼續承受痛苦？（可參考穆勒的傷害原則）','一致性：法律已容許病人拒絕維生治療而死去；主動協助與停止治療，在道德上真的有根本分別嗎？','防範濫用：多名醫生評估、冷靜期、公開數據等制度可減低濫用；不能因為可能被濫用，就否定所有人的選擇。'],
  sa:'尊重個人自主、減少無法紓緩的痛苦，而且與容許拒絕治療的做法一致。',sb:'弱勢者可能在壓力下「被自願」，制度一旦開閘難以收窄，也會改變醫療的角色。',ls:['l7-1','l5-2','l5-3']},
 {id:'animal',t:'動物應否擁有道德權利？',A:'應該擁有',B:'不應擁有',ctx:'「權利」在這裏指某些不可以為了他人利益而被犧牲的保障，例如不被當作純粹工具。注意：辛格是效益主義者，他主張的是「平等考慮利益」，而不是嚴格意義的權利；為動物權利辯護的代表是雷根（Tom Regan）。',
  ra:['權利與責任相連：動物不能理解或履行道德義務，把「權利」套用到牠們身上，似乎混淆了概念。','界線難劃：如果能感受痛苦就有權利，昆蟲、魚類算不算？權利的範圍會變得模糊而難以執行。','毋須權利語言：我們可以說虐待動物是錯的（造成不必要的痛苦、顯示殘忍的品格），而不必承認牠們有權利。'],
  rb:['邊緣個案：嬰兒與嚴重智障人士同樣不能履行義務，我們卻不會說他們沒有權利；以此標準排除動物並不一致。','物種歧視：辛格指出，痛苦就是痛苦；只因物種不同而忽視牠們的痛苦，與種族歧視的結構相似。','道德圈的擴展：權利的範圍曾逐步擴展到奴隸、女性、兒童；今天覺得「荒謬」的擴展，後來往往被視為進步。'],
  sa:'能感受痛苦的生命，其利益值得平等考慮；以物種劃界，與以種族劃界同樣任意。',sb:'權利與道德能力和互惠責任相連；保護動物可以靠仁慈與福利規範，不必賦予「權利」。',ls:['l5-6','l5-2','l5-3']},
 {id:'ai',t:'人工智能能否擁有意識？',A:'原則上可以',B:'不可能',ctx:'問題不是今天的 AI 是否已有意識，而是「原則上」機器能否擁有主觀經驗。',
  ra:['中文房間：塞爾指出，按規則處理符號不等於理解；程式只有語法，沒有語意。','模仿不等於擁有：語言模型能流暢地談論感受，是因為學習了大量人類文字，不代表它有任何主觀經驗。','困難問題：我們連大腦為何會產生意識都未能解釋，憑甚麼斷定矽晶片也能做到？'],
  rb:['功能主義：如果心靈取決於功能組織而不是材料，以矽實現同一組織的系統，沒有理由不能有心靈。','逐步替換：把大腦的神經元逐一換成功能相同的晶片，意識會在哪一刻消失？很難指出一條不任意的界線。','他心問題：我們判斷別人有意識，也只能憑行為與結構推斷；對機器採用更嚴格的標準，需要額外理由。'],
  sa:'若意識取決於功能組織，材料便不是關鍵；我們對他人意識的判斷本來就依賴行為與結構。',sb:'符號處理不等於理解，模仿感受不等於擁有感受；意識可能依賴生物系統的特性。',ls:['l4-3','l4-2','l4-1']},
 {id:'exam',t:'考試是否公平的評估方式？',A:'是公平的',B:'不是公平的',ctx:'可以想想羅爾斯對「形式上的機會平等」（職位向所有人開放）與「公平的機會平等」（才能與意願相若的人應有相若的前景）的區分。',
  ra:['起點不同：家境較好的學生可以補習、有安靜的溫習環境；同一份試卷不等於同一條起跑線。','量度範圍狹窄：限時筆試主要量度記憶與應試技巧，難以反映合作、創意與實踐能力。','偶然因素：考試當天的健康與焦慮程度可以大幅影響成績，「一試定生死」並不可靠。'],
  rb:['程序公平：同一份卷、同一時間、匿名評改，比依賴老師印象或人脈的評估更少偏見。','替代方案也有問題：校本評核、面試、作品集同樣受家庭資源影響，甚至更容易被「包裝」。','公平不等於完美：考試量度不了一切，不代表它在所量度的範圍內不公平；應該改良，而非廢除。'],
  sa:'統一、匿名、規則清楚，令評估較少受人情與偏見影響。',sb:'形式上的平等掩蓋了起點的不平等，量度範圍又狹窄，偶然因素影響大。',ls:['l5-5','l2-5']},
 {id:'lie',t:'說謊是否永遠是錯的？',A:'永遠是錯的',B:'並非永遠',ctx:'康德在〈論出於仁愛而說謊的假想權利〉中主張，即使面對追問朋友下落的殺手，也不應說謊；這是倫理學裏最著名的爭論之一。',
  ra:['門前殺手：殺手問你朋友躲在哪裏，說真話等於協助謀殺；堅持不說謊顯得冷酷甚至荒謬。','善意的謊言：對病危的親人說「你今天氣色好」，沒有傷害任何人，反而帶來安慰。','義務衝突：「不說謊」與「保護無辜」衝突時，只執著其中一條，等於忽視了另一條同樣重要的義務。'],
  rb:['尊重理性：說謊操控對方的判斷，把他當作達成目的的工具；即使出於好意，也是不尊重。','信任：每一個「例外」都削弱人際信任，而社會合作建基於大家一般會說真話。','自我開脫：人很容易把自私的謊言包裝成「善意」；而且除了說謊，往往還有沉默或迴避等選擇。'],
  sa:'說謊操控他人的理性、損害信任；一旦開了例外，很難避免自我開脫。',sb:'道德規則之間會衝突；為保護無辜而說謊，比讓人受害更符合道德的整體要求。',ls:['l5-3','l5-2','l5-4']},
 {id:'free',t:'人有沒有自由意志？',A:'有',B:'沒有',ctx:'先分清兩種「自由」：「本可以作出另一選擇」的自由，以及「行動出於自己的理由、不受強迫」的自由。',
  ra:['決定論：每個念頭都有大腦中的物理原因，這些原因又由更早的原因決定；「本可以另選」似乎只是錯覺。','隨機不等於自由：即使物理世界有不確定性，隨機發生的決定也不是「我」所控制的。','神經科學：利貝特的實驗被一些人詮釋為大腦活動先於我們意識到自己的「決定」——雖然這個詮釋本身仍有很大爭議。'],
  rb:['相容論：自由不是不受因果影響，而是行動出於自己的理由與意願、不受外力強迫；這種自由與決定論可以並存。','法蘭克福反例：即使你無法作出另一選擇，只要你是基於自己的理由行動，我們仍會認為你要負責。','實踐的觀點：思考「該怎樣做」時，我們不可能不把自己當作能選擇的人；連「接受否定自由意志的論證」本身也像一個選擇。'],
  sa:'相容論式的自由（按自己的理由行事）與科學世界觀並不衝突，也足以支撐道德責任。',sb:'若一切由先前原因決定或純屬偶然，「本可以另選」意義上的自由便難以成立。',ls:['l3-5']},
 {id:'death',t:'應否保留死刑？',A:'應該保留',B:'應該廢除',ctx:'香港最後一次執行死刑在 1966 年，並於 1993 年正式廢除死刑；世界上仍有不少國家保留死刑。',
  ra:['冤案無法挽回：司法制度不可能完全不出錯，執行死刑後才發現錯判，再也無法補救。','阻嚇力存疑：不少研究未能確立死刑比長期監禁有更明顯的阻嚇作用。','國家權力：國家以殺人來表達殺人是錯的，似乎自相矛盾，而且這種權力可能被濫用。'],
  rb:['應得：報應主義認為刑罰應與罪行相稱，康德本人便支持對謀殺判處死刑；最嚴重的罪行若不以最嚴重的刑罰回應，是對受害者的不公。','受害者的角度：對受害者家屬而言，監禁可能未能體現正義的嚴肅性。','冤案是程序問題：可以只在證據極其確鑿的案件使用，而不是全面廢除。'],
  sa:'報應正義要求刑罰與罪行相稱，最嚴重的罪行需要最嚴重的回應。',sb:'冤案不可逆轉，阻嚇力未獲確立，國家剝奪生命的權力風險極大。',ls:['l5-3','l5-2','l5-5']},
 {id:'give',t:'富裕的人有沒有道德責任，捐出大量金錢幫助遠方的窮人？',A:'有這個責任',B:'沒有這個責任',ctx:'辛格在〈饑荒、富裕與道德〉（1972）提出「溺水兒童」類比，是這場討論的起點。',
  ra:['要求過高：如果每多一元都應捐出，直至自己與窮人一樣貧窮，這種道德會吞噬個人的生活與計劃。','特殊關係：我們對家人、朋友與社群負有特殊責任，對遠方陌生人的責任不可能同等。','援助成效：援助未必有效，有時會造成依賴或助長腐敗；捐錢不一定真的救到人。'],
  rb:['溺水兒童：看見小孩在淺水池遇溺，即使弄髒衣服也應去救；距離遠近本身似乎不應改變道德結論。','溫和版本已足夠：即使不接受「捐到同樣貧窮」，捐出收入的一小部分也幾乎無損自己，卻能拯救生命。','成效可以評估：已有機構專門評估慈善項目的成效；援助的問題是要選擇有效的方法，而不是不捐。'],
  sa:'能以很小的代價防止極大的痛苦，便應去做；地理距離本身沒有道德重要性。',sb:'道德不應要求我們放棄一切個人計劃；我們對親近的人有特殊責任，援助成效也有疑問。',ls:['l5-6','l5-2','l5-5']},
 {id:'nature',t:'人性本善嗎？',A:'人性本善',B:'並非本善',ctx:'這是孟子與荀子的經典爭論。留意兩人都重視教化：分歧在於善的根源在內還是在外。',
  ra:['荀子說：「人之性惡，其善者偽也。」人生而好利、有嫉妒，順著本性只會爭奪，善要靠禮義教化。','歷史與心理學：人在群體壓力或權威之下，很容易做出殘忍的事。','如果人性本善，為何需要那麼多教育與法律？惡的普遍需要解釋。'],
  rb:['孟子說：「今人乍見孺子將入於井，皆有怵惕惻隱之心。」這種反應不是為了結交孩子的父母，也不是為了名聲。','「本善」指萌芽，而非完成：四端需要擴充；惡來自環境與欲望的蒙蔽，不能否定善端的存在。','荀子自己也承認人能「化性起偽」：如果人性中完全沒有向善的能力，教化從何入手？'],
  sa:'惻隱之心人皆有之，善有內在根源；教育是擴充，而不是灌輸。',sb:'人生而好利，順性則爭；善是人為努力（「偽」）的成果，禮法教化不可缺少。',ls:['l6-2','l6-1']},
 {id:'godmoral',t:'沒有上帝，道德還站得住嗎？',A:'站不住',B:'站得住',ctx:'問題不是「無神論者能否有道德」，而是道德的客觀性與約束力需要甚麼根據。',
  ra:['游敘弗倫兩難：善是因為上帝命令才成為善，還是上帝因為它善才命令？前者令道德任意，後者表示善獨立於上帝。','世俗理論：效益主義、康德倫理學、德性倫理學，都嘗試在不訴諸上帝的情況下說明道德的根據。','經驗觀察：無神論者同樣能分辨是非、過有道德的生活，道德認知似乎不依賴信仰。'],
  rb:['客觀性問題：如果宇宙只有物質與演化，道德上的「應該」從何而來？它似乎只是演化出來的感受。','權威問題：沒有立法者的「法律」似乎缺乏約束力；上帝為道德義務提供最終來源。','化解兩難：一些神學家認為善植根於上帝的本性，而不是任意的命令，因此兩難的兩邊都不必接受。'],
  sa:'若沒有超越的根源，道德的客觀性與約束力難以說明。',sb:'游敘弗倫兩難顯示善不能只靠命令；世俗倫理學提供了獨立的道德根據。',ls:['l4-4','l1-2','l5-1']},
 {id:'happy',t:'快樂是否人生唯一真正重要的東西？',A:'是',B:'不是',ctx:'「快樂主義」可以指快樂是唯一具有內在價值的東西；注意不同哲學家對「快樂」的理解差異很大。',
  ra:['經驗機器：諾齊克問，若機器能給你一生最美好的經驗，你會否永遠接上？多數人說不會，似乎我們在乎真實。','質的分別：穆勒主張做不滿足的蘇格拉底勝過做滿足的蠢人；如果快樂有高低之分，衡量標準似乎不只是快樂本身。','成就與關係：我們想真正完成一件事、真正被愛，而不只是擁有「完成了」或「被愛」的感覺。'],
  rb:['最終理由：追問你為何追求知識、友誼與成就，答案最終似乎都歸結到它們令人生活得好、感到滿足。','直覺可能有偏差：有研究把經驗機器倒轉提問（你其實已在機器中，要不要離開？），不少人同樣選擇留下，顯示拒絕接上或許只是維持現狀的偏好。','寬闊的快樂觀：伊壁鳩魯式的快樂重視平靜、友誼與免於痛苦，而不是放縱；很多反例只是針對狹窄的快樂觀。'],
  sa:'一切其他價值，最終似乎都因為令人生活得好、感到滿足而重要。',sb:'我們在乎真實、成就與關係本身，而不只是它們帶來的感受。',ls:['l7-3','l5-2','l7-4']},
 {id:'gene',t:'應否容許以基因技術增強下一代？',A:'應該容許',B:'不應容許',ctx:'很多人區分「治療」（避免嚴重遺傳病）與「增強」（提升智力、體能、外貌），對兩者的態度並不相同。',
  ra:['加劇不平等：只有富裕家庭負擔得起，社會不平等可能被寫進下一代的基因。','孩子的自主：父母替尚未出生的孩子決定特徵，孩子無法同意，可能限制了他「開放的未來」。','未知風險：基因之間互相影響，改動可能帶來難以預料的後果，甚至遺傳給後代。'],
  rb:['與教育的連續性：父母本來就用營養、教育、補習「增強」孩子；基因方法在道德上有根本分別嗎？','減少痛苦：若技術能避免嚴重疾病，拒絕使用便是讓本可避免的痛苦發生。','不平等可以靠政策處理：公共資助可令技術普及，問題在分配制度，而非技術本身。'],
  sa:'讓下一代更健康、更有能力，與教育和醫療的目標一致；不平等可以用政策處理。',sb:'可能加劇不平等、損害孩子的開放未來，而且風險難以預料。',ls:['l5-6','l5-4','l5-3']}
];
let DB=null; /* {id,view:'list'|'run'} */
const dSave=(f,id)=>f.debates[id]||(f.debates[id]={side:null,arg:'',rep:[],step:0});
const STEPS=['選立場','寫論點','反駁一','反駁二','反駁三','總結'];
function dList(SITE){const f=st(SITE);
  return `${head(SITE,'辯論擂台','選一個題目，表明立場，寫下你的論點。然後逐一面對三個常見反駁，每一個都要寫出回應。最後對照雙方最強的論點。真正的思考，是在反駁之下仍站得住。',null)}
  <section class="band" style="padding-top:8px"><div class="zf-wrap"><div class="zf-dlist">${DT.map((d,i)=>{const s=f.debates[d.id];const done=s&&s.step>=5,go=s&&s.side&&!done;
    return `<button class="zf-dt" data-d="${d.id}"><span class="zf-k">辯題 ${i+1}</span><h3>${d.t}</h3><p>${d.A} · ${d.B}</p><div class="zf-row">${done?`<span class="zf-chip ok">已完成 · 立場：${s.side=='A'?d.A:d.B}</span><span class="zf-chip">重看</span>`:go?`<span class="zf-chip on">進行中：${STEPS[s.step]}</span>`:'<span class="zf-chip">未開始</span>'}</div></button>`}).join('')}</div>
  <p class="zf-note" style="margin-top:18px">你寫的內容只儲存在這個瀏覽器。反駁與論點摘要力求平衡，代表各方常見的理由，並非本站立場。</p></div></section>`;}
function dRun(SITE){const f=st(SITE),E=SITE.esc,d=DT.find(x=>x.id==DB.id),s=dSave(f,d.id),side=s.side,mine=side=='A'?d.A:d.B,other=side=='A'?d.B:d.A,rs=side=='A'?d.ra:d.rb;
  const steps=`<div class="zf-steps" aria-label="進度">${STEPS.map((t,i)=>`<span class="${i==s.step?'on':i<s.step?'dn':''}">${i+1}. ${t}</span>`).join('')}</div>`;
  let body='';
  if(s.step==0){body=`<h2 class="zf-h2">你的立場是？</h2><div class="zf-sides" style="margin-top:12px"><button class="zf-side" data-side="A"><span class="tg">正方</span><b>${d.A}</b><small>${d.sa}</small></button><button class="zf-side" data-side="B"><span class="tg">反方</span><b>${d.B}</b><small>${d.sb}</small></button></div><p class="zf-note">以上一句只是起點。選一邊，即使你未完全確定——辯論的目的，是看看這個立場能走多遠。</p>`;}
  else{const thread=[`<div class="zf-bub me"><h4>你的立場：${mine}</h4>${s.step>1?`<p>${E(s.arg)}</p>`:''}</div>`];
    for(let i=0;i<Math.min(s.step-1,3);i++){thread.push(`<div class="zf-bub op zf-fade"><h4>反駁 ${i+1}</h4><p>${rs[i]}</p></div>`);if(s.step-2>i)thread.push(`<div class="zf-bub me"><h4>你的回應</h4><p>${E(s.rep[i]||'')}</p></div>`)}
    if(s.step==1)body=`<div class="zf-thread">${thread.join('')}<div><label for="zf-ta" style="font-weight:700;display:block;margin-bottom:6px">寫下你最有力的論點（盡量給出理由，而不只是結論）</label><textarea id="zf-ta" placeholder="我認為……，因為……">${E(s.arg)}</textarea><div class="zf-msg" id="zf-dm" aria-live="polite"></div><div class="zf-row" style="justify-content:space-between"><button class="zf-lnk" data-act="back">改選立場</button><button class="zf-btn p" data-act="next">提交，迎接反駁 →</button></div></div></div>`;
    else if(s.step<=4)body=`<div class="zf-thread">${thread.join('')}<div><label for="zf-ta" style="font-weight:700;display:block;margin-bottom:6px">你怎樣回應反駁 ${s.step-1}？（可以反駁它的前提、修正自己的立場，或承認它的力量）</label><textarea id="zf-ta" placeholder="這個反駁……">${E(s.rep[s.step-2]||'')}</textarea><div class="zf-msg" id="zf-dm" aria-live="polite"></div><div class="zf-row" style="justify-content:flex-end"><button class="zf-btn p" data-act="next">${s.step<4?'回應，看下一個反駁 →':'回應，看總結 →'}</button></div></div></div>`;
    else{const ls=d.ls.filter(id=>SITE.byId[id]);
      body=`<div class="zf-thread" style="max-width:none">${thread.join('')}</div>
      <h2 class="zf-h2" style="margin-top:30px">雙方最強的論點</h2><p class="zf-note">看看你在回應中處理了多少對方的理由，又有沒有遺漏自己一方的重要論點。</p>
      <div class="zf-sum"><div class="zf-card" style="${side=='A'?'border-color:var(--ink)':''}"><span class="zf-k">正方${side=='A'?' · 你的立場':''}</span><h3>${d.A}</h3><p class="hl">${d.sa}</p><ul>${d.rb.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="zf-card" style="${side=='B'?'border-color:var(--ink)':''}"><span class="zf-k">反方${side=='B'?' · 你的立場':''}</span><h3>${d.B}</h3><p class="hl">${d.sb}</p><ul>${d.ra.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
      ${ls.length?`<h3 style="font-size:19px;margin:26px 0 10px">相關課堂</h3><div class="zf-reads">${ls.map(id=>lessonLink(SITE,id,'')).join('')}</div>`:''}
      <div class="zf-row" style="margin-top:22px"><button class="zf-btn p" data-act="copy">複製我的辯詞</button><button class="zf-btn" data-act="swap">換站「${other}」再辯一次</button><button class="zf-btn" data-act="reset">重新開始</button><button class="zf-btn" data-act="list">返回辯題列表</button></div><div class="zf-msg" id="zf-dm" aria-live="polite"></div><textarea class="zf-exp" id="zf-cpbox" hidden readonly></textarea>`;}
  }
  return `${head(SITE,'辯論擂台',d.t,null)}<section class="band zf" style="padding-top:0"><div class="zf-wrap">${steps}<p class="zf-ctx">${d.ctx}</p>${body}${s.step<5?`<div style="margin-top:20px"><button class="zf-lnk" data-act="list">返回辯題列表（進度已自動儲存）</button></div>`:''}</div></section>`;}
VIEWS.debate={render(SITE){st(SITE);return `<div class="zf" id="zf-root">${DB&&DB.view=='run'?dRun(SITE):dList(SITE)}</div>`},
  bind(app,SITE){const root=app.querySelector('#zf-root');const paint=()=>{root.innerHTML=DB&&DB.view=='run'?dRun(SITE):dList(SITE);window.scrollTo(0,0);const ta=root.querySelector('#zf-ta');if(ta)ta.focus({preventScroll:true})};
    root.addEventListener('input',e=>{if(e.target.id!='zf-ta'||!DB)return;const f=st(SITE),s=dSave(f,DB.id);if(s.step==1)s.arg=e.target.value;else if(s.step>=2&&s.step<=4)s.rep[s.step-2]=e.target.value;s.at=today();SITE.save()});
    root.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const f=st(SITE);
      if(b.dataset.d){DB={id:b.dataset.d,view:'run'};paint();return}
      if(!DB)return;const d=DT.find(x=>x.id==DB.id),s=dSave(f,DB.id);
      if(b.dataset.side){s.side=b.dataset.side;s.step=1;s.at=today();SITE.save();paint();return}
      const a=b.dataset.act,msg=root.querySelector('#zf-dm');
      if(a=='next'){const v=(root.querySelector('#zf-ta')||{}).value||'';if(v.trim().length<8){if(msg)msg.textContent='多寫幾句吧：至少給出一個理由（最少 8 個字）。';return}s.step++;if(s.step>=5)s.doneAt=today();SITE.save();paint();}
      else if(a=='back'){s.step=0;SITE.save();paint()}
      else if(a=='list'){DB=null;paint()}
      else if(a=='reset'){f.debates[d.id]={side:null,arg:'',rep:[],step:0};SITE.save();paint()}
      else if(a=='swap'){f.debates[d.id]={side:s.side=='A'?'B':'A',arg:'',rep:[],step:1,at:today()};SITE.save();paint()}
      else if(a=='copy'){const rs=s.side=='A'?d.ra:d.rb;const txt=`【辯題】${d.t}\n【我的立場】${s.side=='A'?d.A:d.B}\n\n【我的論點】\n${s.arg}\n\n`+rs.map((r,i)=>`【反駁 ${i+1}】${r}\n【我的回應】${s.rep[i]||''}`).join('\n\n')+`\n\n—— 思辨之路 · 辯論擂台`;
        try{await navigator.clipboard.writeText(txt);msg.textContent='已複製到剪貼簿。'}catch(err){const bx=root.querySelector('#zf-cpbox');bx.hidden=false;bx.value=txt;bx.focus();bx.select();msg.textContent='瀏覽器不允許自動複製，已在下面列出全文，請手動選取複製。'}}
    });}};

/* ================= plan ================= */
const PACES={d1:{t:'每日 1 課',s:'每天一課，最快完成',days:[0,1,2,3,4,5,6]},w5:{t:'每週 5 課',s:'星期一至五，週末休息',days:[1,2,3,4,5]},w3:{t:'每週 3 課',s:'星期一、三、五',days:[1,3,5]}};
function schedule(SITE,plan){const out=[],days=(PACES[plan.pace]||PACES.w5).days;let d=parse(plan.start),g=0;
  for(const l of SITE.L){while(!days.includes(d.getDay())&&g++<3000)d=addDays(d,1);out.push({date:ymd(d),l});d=addDays(d,1)}return out;}
function planInfo(SITE){const f=st(SITE);if(!f.plan||!f.plan.start)return null;const sch=schedule(SITE,f.plan),t=today();
  const todays=sch.filter(x=>x.date==t),late=sch.filter(x=>x.date<t&&!SITE.isDone(x.l.id));
  const due=sch.filter(x=>x.date<=t).length,done=SITE.L.filter(l=>SITE.isDone(l.id)).length;
  const next=sch.find(x=>!SITE.isDone(x.l.id)&&x.date>t);
  return {sch,todays,late,due,done,next,end:sch.length?sch[sch.length-1].date:t};}
function planText(SITE,pi){const f=st(SITE),E=x=>x;let cur='',out=[`思辨之路 · 讀書計劃（${PACES[f.plan.pace].t}，由 ${fmtFull(f.plan.start)} 開始）`,''];
  pi.sch.forEach(x=>{if(x.l.u.title!==cur){cur=x.l.u.title;out.push('',`單元${unitNo(SITE,x.l.u)}　${cur}`)}out.push(`${x.date}（${WD[parse(x.date).getDay()]}）　${SITE.isDone(x.l.id)?'[✓]':'[　]'} 第 ${x.l.i+1} 課　${E(x.l.title)}`)});
  out.push('',`共 ${pi.sch.length} 課，預計 ${fmtFull(pi.end)} 完成。`);return out.join('\n');}
let planEdit=false;
function planSetup(SITE){const f=st(SITE),p=f.plan||{pace:'w5',start:today()};
  return `<div class="zf-card" style="max-width:860px"><span class="zf-k">${f.plan?'修改計劃':'第一步'}</span><h2 class="zf-h2">選擇你的節奏</h2>
   <div class="zf-pace" role="radiogroup" aria-label="學習節奏" style="margin:14px 0 18px">${Object.entries(PACES).map(([k,v])=>`<button role="radio" aria-checked="${p.pace==k}" class="${p.pace==k?'on':''}" data-pace="${k}"><b>${v.t}</b><small>${v.s}</small></button>`).join('')}</div>
   <label for="zf-start" style="font-weight:700;display:block;margin-bottom:6px">開始日期</label><input type="date" id="zf-start" class="zf-date" value="${p.start}">
   <p class="zf-note" id="zf-pv"></p>
   <div class="zf-row"><button class="zf-btn p" data-act="make">${f.plan?'更新計劃':'生成讀書計劃'}</button>${f.plan?'<button class="zf-btn" data-act="cancel">取消</button>':''}</div></div>`;}
function planView(SITE){const f=st(SITE),E=SITE.esc,pi=planInfo(SITE),sk=streak(f),best=bestStreak(f),t=today();
  if(!pi||planEdit)return `${head(SITE,'讀書計劃','按單元次序，為全部課堂排出日程。選定節奏與開始日期，每天打開這裏就知道今天讀甚麼。',null)}<section class="band zf" style="padding-top:8px"><div class="zf-wrap">${planSetup(SITE)}</div></section>`;
  const ahead=pi.done-pi.due;
  const ds=daySet(f);let cal='';const start=addDays(new Date(),-27);for(let i=0;i<7;i++)cal+=`<span>${WD[addDays(start,i).getDay()]}</span>`;for(let i=0;i<28;i++){const d=ymd(addDays(start,i));cal+=`<i class="${ds.has(d)?'on':''} ${d==t?'td':''}" title="${fmtD(d)}${ds.has(d)?'：有完成課堂':''}"></i>`}
  const items=[...pi.late.slice(0,5).map(x=>[x,'補讀']),...pi.todays.map(x=>[x,'今日'])];
  let months='',cm='';pi.sch.forEach(x=>{const m=x.date.slice(0,7);if(m!==cm){cm=m;const[y,mo]=m.split('-');const n=pi.sch.filter(z=>z.date.startsWith(m)).length;months+=`<div class="zf-mon"><span>${y}年${+mo}月</span><small>${n} 課</small></div>`}
    const dn=SITE.isDone(x.l.id);months+=`<a class="zf-sr ${x.date==t?'td':''} ${x.date<t&&!dn?'late':''}" href="#${x.l.id}"><span class="d">${(d=>`${d.getMonth()+1}/${d.getDate()}（${WD[d.getDay()]}）`)(parse(x.date))}</span><span><small>${unitNo(SITE,x.l.u)}·${x.l.i+1}</small>${E(x.l.title)}</span><span class="tick ${dn?'on':''}">${dn?'✓':''}</span></a>`});
  return `${head(SITE,'讀書計劃',`${PACES[f.plan.pace].t}，由 ${fmtFull(f.plan.start)} 開始，預計 ${fmtFull(pi.end)} 讀完全部 ${pi.sch.length} 課。`,null)}
  <section class="band zf" style="padding-top:8px"><div class="zf-wrap">
   <div class="zf-stats"><div class="zf-stat"><b>${pi.done} / ${pi.sch.length}</b><span>已完成課堂</span></div><div class="zf-stat"><b>${sk} 日</b><span>連續學習${best>sk?`（最長 ${best} 日）`:''}</span></div><div class="zf-stat"><b>${ahead>0?'超前 '+ahead:ahead<0?'落後 '+(-ahead):'剛好'}</b><span>${ahead==0?'按計劃進行':'課（與計劃相比）'}</span></div><div class="zf-stat"><b>${Math.round(pi.done/Math.max(1,pi.sch.length)*100)}%</b><span>總進度</span></div></div>
   <div class="zf-today">
    <div class="zf-panel"><span class="zf-k">${fmtFull(t)}（${WD[new Date().getDay()]}）</span><h2 class="zf-h2">今日要讀</h2>
     ${items.length?`<div class="zf-tl">${items.map(([x,tag])=>{const dn=SITE.isDone(x.l.id);return `<a href="#${x.l.id}"><span class="tick ${dn?'on':''}">${dn?'✓':''}</span><span><b>${E(x.l.title)}</b><small>單元${unitNo(SITE,x.l.u)} · ${E(x.l.u.title)} · ${E(x.l.time||'')}</small></span><span class="zf-chip ${tag=='補讀'?'on':dn?'ok':''}">${tag=='補讀'?'補讀 · '+fmtD(x.date).replace(/（.）/,''):dn?'已完成':'今日'}</span></a>`}).join('')}</div>`
      :`<p class="zf-note">${parse(f.plan.start)>new Date()?`計劃由 ${fmtFull(f.plan.start)} 開始。`:'今天是休息日，沒有排課。'}${pi.next?`下一課：<a class="zf-link" href="#${pi.next.l.id}">${E(pi.next.l.title)}</a>（${fmtD(pi.next.date)}）。`:''}</p>`}
     ${pi.late.length>5?`<p class="zf-note" style="margin:10px 0 0">另有 ${pi.late.length-5} 課待補讀。</p>`:''}${pi.late.length>3?`<p class="zf-note" style="margin:10px 0 0">落後了不要緊，可以按「修改計劃」把開始日期改為今天，重新排程。</p>`:''}
    </div>
    <div class="zf-card"><span class="zf-k">最近四星期</span><h2 class="zf-h2" style="font-size:20px">學習日曆</h2><div class="zf-cal" aria-label="最近 28 日的學習紀錄">${cal}</div><p class="zf-note" style="margin:10px 0 0">紅色方格代表當天完成了至少一課。連續學習日數根據你按下「完成這一課」的日期計算${f.trackStart?`（由 ${fmtFull(f.trackStart)} 開始記錄）`:''}。</p></div>
   </div>
   <div class="zf-row" style="margin:24px 0 6px"><button class="zf-btn p" data-act="copy">複製日程（文字）</button><button class="zf-btn" data-act="edit">修改計劃</button><button class="zf-btn" data-act="clear">刪除計劃</button></div><div class="zf-msg" id="zf-pm" aria-live="polite"></div><textarea class="zf-exp" id="zf-ptx" hidden readonly aria-label="日程文字"></textarea>
   <div class="zf-sched"><h2 class="zf-h2" style="margin-top:20px">完整日程</h2>${months}</div>
  </div></section>`;}
VIEWS.plan={render(SITE){st(SITE);return `<div class="zf" id="zf-root">${planView(SITE)}</div>`},
  bind(app,SITE){const root=app.querySelector('#zf-root');let pace=(st(SITE).plan||{}).pace||'w5';
    const prev=()=>{const pv=root.querySelector('#zf-pv'),inp=root.querySelector('#zf-start');if(!pv||!inp)return;const s=/^\d{4}-\d{2}-\d{2}$/.test(inp.value)?inp.value:today();const sch=schedule(SITE,{pace,start:s});pv.textContent=sch.length?`共 ${sch.length} 課，預計 ${fmtFull(sch[sch.length-1].date)} 完成（第一課在 ${fmtD(sch[0].date)}）。`:''};
    const paint=()=>{root.innerHTML=planView(SITE);prev()};prev();
    root.addEventListener('input',e=>{if(e.target.id=='zf-start')prev()});
    root.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const f=st(SITE);
      if(b.dataset.pace){pace=b.dataset.pace;root.querySelectorAll('[data-pace]').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});prev();return}
      const a=b.dataset.act;
      if(a=='make'){const v=root.querySelector('#zf-start').value;f.plan={pace,start:/^\d{4}-\d{2}-\d{2}$/.test(v)?v:today()};SITE.save();planEdit=false;paint();window.scrollTo(0,0)}
      else if(a=='edit'){planEdit=true;paint()}
      else if(a=='cancel'){planEdit=false;paint()}
      else if(a=='clear'){if(confirm('確定刪除讀書計劃？（已完成的課堂不受影響）')){f.plan=null;SITE.save();planEdit=false;paint()}}
      else if(a=='copy'){const pi=planInfo(SITE),txt=planText(SITE,pi),msg=root.querySelector('#zf-pm');
        try{await navigator.clipboard.writeText(txt);msg.textContent='已複製全部日程，可貼到筆記或行事曆。'}catch(err){const bx=root.querySelector('#zf-ptx');bx.hidden=false;bx.value=txt;bx.focus();bx.select();msg.textContent='瀏覽器不允許自動複製，已在下面列出全文，請手動選取複製。'}}
    });}};

/* ================= study hub ================= */
const IC={
 exam:`<svg class="zf-ic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="8" width="34" height="46" rx="4"/><path d="M20 20h18M20 29h18M20 38h10"/><rect class="r" x="34" y="34" width="20" height="20" rx="3" fill="currentColor" stroke="none"/><path d="M39 44l3.5 3.5L49 40" stroke="#fff"/></svg>`,
 badges:`<svg class="zf-ic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect class="r" x="8" y="8" width="22" height="22" rx="3" fill="currentColor" stroke="none"/><rect x="34" y="8" width="22" height="22" rx="3"/><rect x="8" y="34" width="22" height="22" rx="3"/><rect class="r" x="34" y="34" width="22" height="22" rx="3" fill="currentColor" stroke="none"/><path d="M14 16h10M19 14v10M40 46h10M45 40v12" stroke="#fff"/></svg>`,
 vote:`<svg class="zf-ic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M8 54h48"/><rect x="12" y="30" width="9" height="24" rx="2"/><rect class="r" x="27" y="14" width="9" height="40" rx="2" fill="currentColor" stroke="none"/><rect x="42" y="38" width="9" height="16" rx="2"/><circle cx="16.5" cy="20" r="4"/></svg>`,
 survey:`<svg class="zf-ic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><polygon points="32,7 55,24 46,52 18,52 9,24"/><polygon points="32,18 44,27 39,43 24,43 20,27" opacity=".45"/><polygon class="r" points="32,12 47,27 36,46 22,40 17,25" fill="currentColor" fill-opacity=".25" stroke="currentColor"/></svg>`,
 debate:`<svg class="zf-ic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M6 12h28v18H18l-7 6v-6H6z"/><path class="r" d="M58 28H30v18h16l7 6v-6h5z" fill="currentColor" fill-opacity=".14"/><path d="M12 19h16M12 24h10" /><path class="r" d="M36 35h16M36 40h10"/></svg>`,
 plan:`<svg class="zf-ic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="12" width="48" height="44" rx="5"/><path d="M8 24h48M20 7v10M44 7v10"/><path d="M17 33h6M29 33h6M41 33h6M17 43h6M29 43h6"/><rect class="r" x="40" y="40" width="8" height="7" rx="1.5" fill="currentColor" stroke="none"/></svg>`
};
VIEWS.study={render(SITE){const f=st(SITE),us=SITE.UNITS,got=us.filter(u=>earned(f,u)).length,vs=vStats(SITE),dd=DT.filter(d=>f.debates[d.id]&&f.debates[d.id].step>=5).length,pi=planInfo(SITE),sk=streak(f),done=SITE.L.filter(l=>SITE.isDone(l.id)).length;
    const ent=(h,ic,t,p,stl,go)=>`<a class="zf-ent" href="#${h}">${IC[ic]}<h3>${t}</h3><p>${p}</p><div class="zf-st"><span>${stl}</span><span class="zf-go">${go} →</span></div></a>`;
    return `<div class="zf" id="zf-root"><div class="page-h"><div class="zf-head"><div class="zf-hs">${seal('學',{style:'bai'})}</div><div style="flex:1 1 300px"><h1>學習中心</h1><p>讀完課堂之後，在這裏測試、表態、辯論、計劃。哲學不是旁觀的學問：你要把自己的想法放上枱面，讓它接受檢驗。</p></div></div></div>
    <section class="band" style="padding-top:6px"><div class="zf-wrap">
     <div class="zf-stats"><div class="zf-stat"><b>${done} / ${SITE.L.length}</b><span>已完成課堂</span></div><div class="zf-stat"><b>${got} / ${us.length}</b><span>已收集印章</span></div><div class="zf-stat"><b>${sk} 日</b><span>連續學習</span></div><div class="zf-stat"><b>${pi?pi.todays.filter(x=>!SITE.isDone(x.l.id)).length+pi.late.length:'—'}</b><span>${pi?'今日待讀課堂':'尚未建立讀書計劃'}</span></div></div>
     <div class="zf-hub">
      ${ent('exam','exam','單元測驗','從單元題庫隨機抽出最多 10 題，即時回饋，逐題講解。答對七成即獲該單元印章。',`已考 <b>${Object.values(f.badges).reduce((a,b)=>a+(b.tries||0),0)}</b> 次`,'開始測驗')}
      ${ent('badges','badges','印章冊','每個單元一枚紅色篆刻印章。集齊所有單元、讀完全部課程，還有總印章。',`已收集 <b>${got} / ${us.length}</b>`,'打開印章冊')}
      ${ent('vote','vote','思想實驗投票','電車難題、經驗機器、哲學殭屍……投下你的一票，再對照專業哲學家的調查結果。',`已投 <b>${vs.n} / ${VQ.length}</b>`,'去投票')}
      ${ent('survey','survey','我的哲學立場','二十二道陳述，畫出你在八個維度上的位置，找出與你最接近的哲學家。',f.survey.at?`<b>已完成</b>（${fmtD(f.survey.at)}）`:'<b>未作答</b>',f.survey.at?'看結果':'開始問卷')}
      ${ent('debate','debate','辯論擂台','十二個辯題。選立場、寫論點，再逐一回應三個常見反駁，最後對照雙方最強論點。',`已完成 <b>${dd} / ${DT.length}</b>`,'上擂台')}
      ${ent('plan','plan','讀書計劃','選擇每日一課、每週三課或五課，自動排出全部課堂的日程，記錄你的連續學習日數。',pi?`今日 <b>${pi.todays.length?SITE.esc(pi.todays[0].l.title):'休息日'}</b>`:'<b>未建立</b>',pi?'看計劃':'建立計劃')}
     </div>
     <p class="zf-note" style="margin-top:22px">所有紀錄（印章、投票、問卷、辯詞、計劃）只儲存在你這個瀏覽器，不會上傳。清除瀏覽器資料會一併刪除。</p>
    </div></section></div>`}};

/* ================= home widget ================= */
HW.push(SITE=>{const f=st(SITE),E=SITE.esc,us=SITE.UNITS,got=us.filter(u=>earned(f,u)),sk=streak(f),pi=planInfo(SITE);
  let todayH;if(pi){const td=[...pi.late,...pi.todays].filter(x=>!SITE.isDone(x.l.id));const allT=pi.todays;
    todayH=td.length?`<a href="#${td[0].l.id}">${E(td[0].l.title)}</a><small>${td.length>1?`還有 ${td.length-1} 課待讀`:pi.late.length?'補讀':'今日計劃'}</small>`:allT.length?`<a href="#plan">今日已完成</a><small>做得好</small>`:`<a href="#plan">休息日</a><small>${pi.next?'下一課 '+fmtD(pi.next.date):'已讀完全部'}</small>`;}
  else todayH=`<a href="#plan">建立讀書計劃 →</a><small>每天知道讀哪一課</small>`;
  return `<section class="band zf zf-hw"><div class="wrap"><div class="zf-hwc">
   <div><h2>學習中心</h2><p>測驗集印章、思想實驗投票、辯論擂台、哲學立場問卷。</p></div>
   <div class="zf-hws"><div><small>今日計劃</small>${todayH}</div><div><small>已收集印章</small><b>${got.length}<span style="font-size:15px;color:var(--soft)"> / ${us.length}</span></b><div class="zf-mini" aria-hidden="true">${us.slice(0,8).map(u=>`<span>${seal(sealOf(u),{got:earned(f,u),tilt:0})}</span>`).join('')}</div></div><div><small>連續學習</small><b>${sk}<span style="font-size:15px;color:var(--soft)"> 日</span></b></div></div>
   <a class="zf-btn p" href="#study">進入學習中心 →</a>
  </div></div></section>`;});
})();
