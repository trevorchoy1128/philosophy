/* 第二批動畫（單元四至七，每課第二個動畫）。CSS 前綴 zb2-，動畫名稱前綴 c_ */
(function(){const K=window.ANIM_KIT,E=window.ANIM_ENGINES;if(!K||!E)return;const {css,head,at,stepper,reduce,av,PP}=K,AN=window.ANIMS;

/* ---------- 共用工具 ---------- */
css(`.zb2-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.zb2-tabs button{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4;line-height:1.3}.zb2-tabs button.on{background:#f2eee4;color:#14120f;font-weight:700}
.zb2-svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.zb2-q{background:#1c1915;border-left:3px solid #c9a230;border-radius:10px;padding:12px 16px;margin:10px 0;font:500 clamp(16px,1.9vw,18px)/1.9 "Noto Serif TC",serif;color:#f2eee4}
.zb2-q small{display:block;font:400 14.5px/1.7 "Noto Sans TC",sans-serif;color:#b8b2a4;margin-top:6px}
.zb2-q mark{background:#c9a230;color:#14120f;border-radius:3px;padding:0 2px;transition:background .4s}
.zb2-src{font-size:13px;color:#8f897c;margin:6px 0 0}
.zb2-g2{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px;align-items:start}
@media(max-width:760px){.zb2-g2{grid-template-columns:minmax(0,1fr)}}
.zb2-btns{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.zb2-cap{min-height:0}
.zb2-in{animation:zb2In .5s ease-out backwards}@keyframes zb2In{from{opacity:0;translate:0 10px}}
.zb2-rng{display:grid;grid-template-columns:minmax(0,7em) minmax(0,1fr) minmax(0,4.6em);gap:8px;align-items:center;font-size:14px;color:#d6d0c3}
.zb2-rng input{width:100%;height:32px;accent-color:#ff7b62;min-width:0}.zb2-rng b{text-align:right;color:#ffd23f;font-weight:700}`);
const tabs=(items,on)=>`<div class="zb2-tabs">${items.map((t,k)=>`<button data-k="${k}" class="${k==on?'on':''}">${t}</button>`).join('')}</div>`;
const setTab=(box,k)=>box.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j==k));
const loop=(el,fn)=>{let last=performance.now();const f=t=>{if(!el.isConnected)return;const dt=Math.min(.05,(t-last)/1000);last=t;fn(dt,t/1000);requestAnimationFrame(f)};requestAnimationFrame(f)};
const fitCanvas=(cv,ctx)=>{const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=Math.max(1,r.width*d);cv.height=Math.max(1,r.height*d);ctx.setTransform(d,0,0,d,0,0);return [r.width,r.height]};

/* ---------- 引擎：分岔樹 ---------- */
css(`.zb2-tr-path{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13.5px;color:#8f897c;margin-bottom:10px;min-height:26px}
.zb2-tr-path span{background:#26221d;border-radius:999px;padding:3px 11px;color:#d6d0c3}
.zb2-tr-ch{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:8px;margin-top:12px}
.zb2-tr-ch button{min-height:62px;border-radius:12px;border:1.5px solid #4a463e;background:#1c1915;color:#f2eee4;padding:8px 14px;text-align:start;font:700 16.5px/1.4 "Noto Serif TC",serif;transition:border-color .3s,background .3s}
.zb2-tr-ch button small{display:block;font:400 13.5px/1.4 "Noto Sans TC",sans-serif;color:#a8a294;margin-top:2px}
.zb2-tr-ch button:hover,.zb2-tr-ch button:focus-visible{border-color:#ff9b86;background:#24201b}
.zb2-tr-v{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px;margin-top:10px}
.zb2-tr-v div{background:#26221d;border-radius:12px;padding:10px 13px;font-size:15px;line-height:1.65;color:#d6d0c3;animation:zb2In .5s ease-out backwards}
.zb2-tr-v b{color:#ffd23f;display:block;font-size:14px;margin-bottom:2px}`);
function tree(o){return el=>{let path=[o.start];
  el.innerHTML=head(o.kind||'互動',o.title)+(o.intro?`<p class="ck-note" style="margin:0 0 10px">${o.intro}</p>`:'')+`<div class="zb2-tr-path" aria-label="你的選擇路徑"></div><div class="zb2-tr-box" aria-live="polite"></div>
   <div class="an-ctl"><button class="an-b" data-tb>← 上一步</button><button class="an-b" data-tr>重新開始 ↺</button></div>`;
  const box=el.querySelector('.zb2-tr-box'),pt=el.querySelector('.zb2-tr-path');
  const draw=()=>{const id=path[path.length-1],n=o.nodes[id],R=reduce();
    pt.innerHTML=path.length>1?'<span>起點</span>→'+path.slice(1).map(p=>`<span>${o.nodes[p].lab||o.nodes[p].t}</span>`).join('→'):'<span>起點</span>';
    box.innerHTML=`<div class="zb2-in">${n.pic?(typeof n.pic=='function'?n.pic(id):n.pic):''}<div class="an-cap zb2-cap"><h4>${n.t}</h4>${n.d}</div>
      ${n.v?`<div class="zb2-tr-v">${n.v.map(([w,x],k)=>`<div style="animation-delay:${R?0:.2+k*.25}s"><b>${w}</b>${x}</div>`).join('')}</div>`:''}
      ${n.ch?`<div class="zb2-tr-ch">${n.ch.map(([l,to,s])=>`<button data-to="${to}">${l}${s?`<small>${s}</small>`:''}</button>`).join('')}</div>`:''}</div>`;
    el.querySelector('[data-tb]').disabled=path.length<2;};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.to){path.push(b.dataset.to);draw()}else if(b.hasAttribute('data-tb')){if(path.length>1)path.pop();draw()}else if(b.hasAttribute('data-tr')){path=[o.start];draw()}});
  draw();}}

/* ================= 4-1 伊莉莎白與笛卡兒的通信 ================= */
AN.c_elisabeth=E.dialogue({title:'伊莉莎白公主與笛卡兒的通信（1643）',boardTitle:'交互問題的論證',
cast:{e:{id:'elisabeth',n:'伊莉莎白',side:'l'},d:{id:'descartes',n:'笛卡兒',side:'r'}},
lines:[
{w:'_',t:'1643 年 5 至 6 月，二十四歲的伊莉莎白公主與笛卡兒通信。以下是本站根據書信內容撮要意譯、改寫成的對話，並非逐字原文。'},
{w:'e',t:'你說靈魂只是一個會思想的東西，完全沒有廣延。那麼請告訴我：它怎樣能夠決定身體的精氣，做出自願的動作？',b:[{id:'q',t:'問題：沒有廣延的心靈，怎樣推動身體？'}]},
{w:'e',t:'一切運動的決定，似乎都來自推動：被推的東西要被接觸，而接觸需要表面與廣延。可是你把廣延完全排除在靈魂的概念之外。',b:[{id:'p1',t:'P1　推動需要接觸'},{id:'p2',t:'P2　接觸需要廣延'},{id:'p3',t:'P3　靈魂沒有廣延'},{id:'c',t:'結論　靈魂不能推動身體？',s:'broken',why:'但我們每天都在自願地舉手、走路'}]},
{w:'d',t:'殿下問的，正是人們最有理由問我的問題。我想我們心中有幾個「原始概念」，其他一切知識都以它們為模型。',b:[{id:'pn',t:'笛卡兒的回應：三個原始概念',s:'good'}]},
{w:'d',t:'屬於身體的，是廣延；屬於靈魂的，是思想；屬於兩者結合的，是靈魂推動身體、身體引起感覺和情緒的概念。每一個都只能憑它自己去理解。',b:[{id:'n1',t:'廣延 → 用來理解身體'},{id:'n2',t:'思想 → 用來理解靈魂'},{id:'n3',t:'心身結合 → 用來理解兩者的互動'}]},
{w:'d',t:'錯誤在於用一個概念去理解另一個。例如人們把「重」想像成一種不必接觸就能令物體下墜的性質。這用在物體上是錯的，但這個概念原本也許正是讓我們理解靈魂怎樣推動身體的。',b:[{id:'pn',t:'笛卡兒：不要用「推撞」模型理解心身互動',s:'good'}]},
{w:'e',t:'可是你自己也說，把「重」理解為不靠接觸的力量是錯的。一個錯的想法，怎能幫我理解一個無形之物推動身體？',b:[{id:'pn',t:'笛卡兒：不要用「推撞」模型理解心身互動',why:'伊莉莎白：這個類比本身已被你否定'}]},
{w:'e',t:'我必須承認：要我接受一個非物質的東西能推動身體、又被身體推動，倒不如讓我承認靈魂有物質和廣延，還比較容易。',b:[{id:'p3',t:'P3　靈魂沒有廣延',s:'broken',why:'伊莉莎白寧願放棄這一點'}]},
{w:'d',t:'心身結合，純粹理智只能模糊地認識，加上想像也不太清楚，但憑感官卻認識得很清楚。所以從不研究哲學、只用感官的人，從不懷疑靈魂推動身體。',b:[{id:'u',t:'笛卡兒：心身結合要在日常生活中體會',s:'good'}]},
{w:'d',t:'我自己的習慣是：每天只用很少時間做需要想像的思考，每年只用很少時間做純理智的思考，其餘時間讓感官休息、讓心靈放鬆。殿下若願意把物質和廣延歸給靈魂，也無妨，這正是在構想它與身體的結合。',b:[{id:'u',t:'笛卡兒：心身結合要在日常生活中體會',s:'good',why:'但他仍堅持心靈與身體是兩種實體'}]},
{w:'_',t:'伊莉莎白之後的回信仍然表示未能理解。兩人繼續通信至笛卡兒 1650 年去世；笛卡兒的《哲學原理》（1644）就是獻給她的。'},
{w:'_',t:'這個「交互問題」至今仍是實體二元論最大的難題：說心身確實互動並不難，難在說明怎樣互動。',b:[{id:'res',t:'交互問題：至今懸而未決',why:'物理主義者正是由此出發，主張心靈本身就是物理的'}]}]});
at('l4-1',1,'c_elisabeth');

/* ================= 4-2 蝙蝠的回聲定位 ================= */
css(`.zb2-bat{position:relative;border-radius:12px;overflow:hidden;background:#0b0d14;height:clamp(240px,36vw,340px)}
.zb2-bat canvas{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair}
.zb2-bat-hud{position:absolute;left:10px;top:10px;font-size:13.5px;color:#cfe3ff;background:rgb(10 14 24/.78);padding:6px 10px;border-radius:8px;line-height:1.6;pointer-events:none;max-width:calc(100% - 20px);transition:opacity .5s}
.zb2-bat-q{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:20px;font:700 clamp(19px,2.6vw,26px)/1.6 "Noto Serif TC",serif;color:#fff;opacity:0;transition:opacity .9s;pointer-events:none;text-shadow:0 2px 12px #000}
.zb2-bat-q small{display:block;font:400 15px "Noto Sans TC",sans-serif;color:#d6d0c3}
.zb2-bat.m2 .zb2-bat-q{opacity:1}.zb2-bat.m2 .zb2-bat-hud{opacity:0}`);
AN.c_bat=el=>{let mode=0;
  el.innerHTML=head('互動','回聲定位：科學能描述的，與描述不到的')+tabs(['物理描述：可以量度的','想像自己是蝙蝠','蝙蝠自己的感受？'],0)+
   `<div class="zb2-bat"><canvas role="img" aria-label="蝙蝠發出聲波，碰到飛蛾後反彈回來"></canvas><div class="zb2-bat-hud">等待回聲……</div><div class="zb2-bat-q"><span>對蝙蝠來說，<br>這是怎樣的感覺？<small>這一格，任何畫面都畫不出來</small></span></div></div>
   <p class="zb2-src">點擊畫面可以移動飛蛾。動畫中的聲波速度已大幅放慢。</p><div class="an-cap" style="min-height:120px"></div>`;
  const box=el.querySelector('.zb2-bat'),cv=el.querySelector('canvas'),ctx=cv.getContext('2d'),hud=el.querySelector('.zb2-bat-hud'),cap=el.querySelector('.an-cap');
  let W=0,H=0,t=0,next=.3,pulses=[],moth={x:.72,y:.45,tx:.72,ty:.45},trail=[],lastD=null;const M=8;/* 畫面闊度代表 8 米 */
  const size=()=>{[W,H]=fitCanvas(cv,ctx)};size();addEventListener('resize',()=>{if(el.isConnected)size()});
  cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();moth.tx=Math.max(.3,Math.min(.95,(e.clientX-r.left)/W));moth.ty=Math.max(.12,Math.min(.88,(e.clientY-r.top)/H))});
  const CAP=[`<h4>第三人稱的描述</h4><p>蝙蝠發出人耳聽不到的高頻叫聲，聲波碰到飛蛾後反彈。由發聲到收到回聲的時間差，就能算出距離：<b>距離 ＝ 聲速 × 時間差 ÷ 2</b>。科學可以把這一切量度得很精確：頻率、時間差、耳朵與大腦怎樣處理回聲。這些都是任何人、從任何角度都可以核實的客觀事實。</p>`,
   `<h4>你能做的想像，其實還是「你」</h4><p>你可以想像自己手臂上長了蹼、倒掛在屋簷下、黃昏時四處飛、用嘴捕蟲，甚至把回聲想像成一幅綠色的雷達圖。內格爾指出：這只告訴你，<b>你</b>像蝙蝠一樣生活會是怎樣，而不是蝙蝠自己的感受。把回聲「畫」成圖，已經把它翻譯成人類的視覺了。</p>`,
   `<h4>描述不到的那一格</h4><p>如果蝙蝠有意識，那麼「作為一隻蝙蝠」就有某種感覺，而這種感覺只能從蝙蝠的觀點把握。客觀描述每多走一步，就離那個主觀觀點遠一步。內格爾的結論不是「物理主義一定錯」，而是：我們目前<b>根本不明白</b>「心理狀態就是物理狀態」這句話怎樣可能為真。</p>`];
  const bat=(x,y,f)=>{const flap=Math.sin(t*14)*.5;ctx.save();ctx.translate(x,y);ctx.fillStyle=mode==2?'#3a3a48':'#5b5470';
    for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*18,-20-flap*16,s*40,-8-flap*20);ctx.quadraticCurveTo(s*34,2,s*30,6);ctx.quadraticCurveTo(s*22,0,s*18,8);ctx.quadraticCurveTo(s*10,2,0,6);ctx.fill()}
    ctx.beginPath();ctx.ellipse(0,2,7,10,0,0,6.28);ctx.fill();ctx.beginPath();ctx.moveTo(-5,-6);ctx.lineTo(-7,-15);ctx.lineTo(-1,-8);ctx.moveTo(5,-6);ctx.lineTo(7,-15);ctx.lineTo(1,-8);ctx.fill();
    ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(-2.5,-3,1.2,0,6.28);ctx.arc(2.5,-3,1.2,0,6.28);ctx.fill();ctx.restore()};
  const mothD=(x,y)=>{ctx.save();ctx.translate(x,y);const f=Math.sin(t*22)*.6;ctx.fillStyle=mode==1?'#7fffb0':'#e8d9b0';
    ctx.beginPath();ctx.ellipse(-6,0,8,5*(1-f*.4),-.5,0,6.28);ctx.ellipse(6,0,8,5*(1-f*.4),.5,0,6.28);ctx.fill();ctx.fillStyle=mode==1?'#4fd98a':'#a89870';ctx.fillRect(-1.5,-6,3,12);ctx.restore()};
  const draw=dt=>{t+=dt;const R=reduce();
    moth.x+=(moth.tx-moth.x)*Math.min(1,dt*1.6)+Math.sin(t*1.3)*.0008;moth.y+=(moth.ty-moth.y)*Math.min(1,dt*1.6)+Math.cos(t*1.7)*.001;
    const bx=W*.13,by=H*.5,mx=moth.x*W,my=moth.y*H,v=W*.3;
    if(t>next){pulses.push({x:bx,y:by,r:0,k:'o',t0:t,hit:false});next=t+1.6}
    ctx.fillStyle=mode==1?'#04140c':'#0b0d14';ctx.fillRect(0,0,W,H);
    if(mode!=1){ctx.fillStyle='#141a2a';for(let i=0;i<40;i++){ctx.fillRect((i*137)%W,(i*71)%H,1.5,1.5)}}
    if(mode==1){ctx.strokeStyle='rgba(80,220,140,.22)';ctx.lineWidth=1;for(let r=60;r<W;r+=60){ctx.beginPath();ctx.arc(bx,by,r,-1.2,1.2);ctx.stroke()}
      const a=(t*1.2)%2.4-1.2;ctx.strokeStyle='rgba(120,255,170,.5)';ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+Math.cos(a)*W,by+Math.sin(a)*W);ctx.stroke()}
    for(const p of pulses){p.r+=v*dt*(R?6:1);
      const al=Math.max(0,1-p.r/(W*.95));
      ctx.lineWidth=p.k=='o'?2.5:2;ctx.strokeStyle=p.k=='o'?`rgba(127,176,230,${al})`:`rgba(255,155,134,${Math.min(1,al*1.6)})`;
      ctx.beginPath();if(p.k=='o')ctx.arc(p.x,p.y,p.r,-1.1,1.1);else ctx.arc(p.x,p.y,p.r,Math.PI-.9,Math.PI+.9);ctx.stroke();
      if(p.k=='o'&&!p.hit&&p.r>=Math.hypot(mx-p.x,my-p.y)){p.hit=true;pulses.push({x:mx,y:my,r:0,k:'e',src:p,hit:false});trail.push({x:mx,y:my,a:1})}
      if(p.k=='e'&&!p.hit&&p.r>=Math.hypot(bx-p.x,by-p.y)){p.hit=true;const dm=Math.hypot(bx-p.x,by-p.y)/W*M;lastD=dm}}
    pulses=pulses.filter(p=>p.r<W*1.1);
    if(mode==1)trail.forEach(q=>{q.a-=dt*.35;ctx.fillStyle=`rgba(120,255,170,${Math.max(0,q.a)})`;ctx.beginPath();ctx.arc(q.x,q.y,10,0,6.28);ctx.fill()});trail=trail.filter(q=>q.a>0);
    if(mode==2){ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(0,0,W,H)}
    bat(bx,by);if(mode!=2)mothD(mx,my);
    if(mode==0&&lastD!=null)hud.innerHTML=`距離約 <b>${lastD.toFixed(1)} 米</b>　回聲延遲約 <b>${(2*lastD/343*1000).toFixed(1)} 毫秒</b><br>聲速約 343 米／秒`;
    else if(mode==1)hud.innerHTML='你把回聲想像成「看見」：這是人類視覺的翻譯';};
  loop(el,draw);
  const show=()=>{setTab(el.querySelector('.zb2-tabs'),mode);box.classList.toggle('m2',mode==2);cap.innerHTML=CAP[mode];if(mode==0&&lastD==null)hud.textContent='等待回聲……'};
  el.querySelector('.zb2-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){mode=+b.dataset.k;show()}});show();};
at('l4-2',0,'c_bat');

/* ================= 4-3 圖靈的模仿遊戲 ================= */
css(`.zb2-tu{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:14px}
.zb2-tu-qs{display:grid;gap:6px;align-content:start}.zb2-tu-qs button{min-height:48px;border-radius:10px;border:1px solid #4a463e;background:#1c1915;color:#f2eee4;text-align:start;padding:6px 12px;font-size:14.5px;line-height:1.45}
.zb2-tu-qs button:disabled{opacity:.4}.zb2-tu-qs p{margin:0 0 4px;color:#a8a294;font-size:13.5px}
.zb2-tu-log{background:#1c1915;border-radius:12px;padding:12px;min-height:250px;max-height:420px;overflow:auto}
.zb2-tu-m{margin:0 0 12px;animation:zb2In .4s ease-out}.zb2-tu-m .q{color:#ffd23f;font-weight:700;font-size:15px;margin-bottom:6px}
.zb2-tu-m .a{display:grid;grid-template-columns:34px minmax(0,1fr);gap:8px;margin:4px 0;align-items:start}
.zb2-tu-m .a i{font-style:normal;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;font-weight:900;color:#14120f}
.zb2-tu-m .a span{background:#26221d;border-radius:10px;padding:6px 10px;font-size:15px;line-height:1.6}
.zb2-tu-m .a span.typing{color:#8f897c}.zb2-tu-m .n{font-size:14px;color:#cfe8d6;background:#1f3326;border-radius:10px;padding:8px 10px;margin-top:6px}
.zb2-tu-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.zb2-tu-g button{min-height:52px;border-radius:12px;border:1.5px solid #4a463e;background:#26221d;color:#f2eee4;font:700 16px "Noto Serif TC",serif}
.zb2-tu-g button:disabled{opacity:.35}.zb2-tu-r{margin-top:10px;border-radius:12px;padding:12px 14px;animation:zb2In .5s}
@media(max-width:760px){.zb2-tu{grid-template-columns:minmax(0,1fr)}}`);
const TQ=[
{q:'34957 加 70764 是多少？',m:'（停頓約三十秒）105621。',h:'（心算了好一會）105721。希望沒算錯。',n:'105621 是錯的（正確答案是 105721）。這正是圖靈 1950 年論文裏設想的機器回答：停頓三十秒，再給一個錯的答案。機器若要冒充人，就不能算得太快太準。'},
{q:'請以蘇格蘭的福夫橋為題，寫一首十四行詩。',m:'這個請放過我，我從來不會寫詩。',h:'十四行？給我半小時吧……先說好，押韻我不保證，而且我沒見過那座橋。',n:'機器的回答同樣出自圖靈的示例：推辭不寫，反而最像人。'},
{q:'下棋題：我只剩一隻王在 K1，你有王在 K6、車在 R1，輪到你走。你怎樣走？',m:'（停頓約十五秒）車走到 R8，將死。',h:'這是舊式記譜法？我要畫個棋盤……嗯，把車推到底線，應該就將死了。',n:'也出自圖靈的示例。兩個答案意思一樣，一個乾脆，一個囉嗦。單憑這一題分不出來。'},
{q:'你今天早餐吃了甚麼？',m:'常餐，火腿通粉加炒蛋，凍奶茶少甜。',h:'沒吃，趕著出門。現在好餓。',n:'機器的答案具體生動，但它根本不吃早餐。要通過測試，機器必須說謊。這引出一個問題：圖靈測試考的是「思考」，還是「扮演」？'},
{q:'你怎樣證明自己是人？',m:'我想我證明不了。你又怎樣向我證明你是人？',h:'我可以告訴你我小學班主任的名字，但你也沒法核實……這問題好難。',n:'這正是圖靈的論點：我們判斷別人有思想，同樣只能根據對方的言行。哲學上稱為「他心問題」。'},
{q:'形容一下草莓的味道。',m:'甜中帶酸，熟透的有點花香，籽在舌頭上有點粗糙。',h:'甜，有點酸。籽成日卡在牙縫，好煩。',n:'兩個都說得通。機器能描述草莓，但它嘗過嗎？這把我們帶回上一課的感質問題，也預告了下一節塞爾的中文房間。'}];
AN.c_turing=el=>{let mA,asked,done,games=0,right=0;
  el.innerHTML=head('遊戲','模仿遊戲：A 和 B，哪一個是機器？')+`<p class="ck-note" style="margin:0 0 10px">你是裁判。A 和 B 一個是人，一個是機器，你只能看到文字回答。從左邊揀問題發問（至少問三條），然後作出判斷。每局會重新隨機分配 A、B。</p>
   <div class="zb2-tu"><div class="zb2-tu-qs"><p>問題清單</p></div><div><div class="zb2-tu-log" aria-live="polite"></div><div class="zb2-tu-g"><button data-g="A">A 是機器</button><button data-g="B">B 是機器</button></div><div class="zb2-tu-out"></div></div></div>
   <p class="zb2-src">回答由本站虛構；第 1 至 3 題的機器回答仿照圖靈〈計算機器與智能〉（1950）中的示例。</p>`;
  const qs=el.querySelector('.zb2-tu-qs'),log=el.querySelector('.zb2-tu-log'),out=el.querySelector('.zb2-tu-out'),gb=[...el.querySelectorAll('[data-g]')];
  const reset=()=>{mA=Math.random()<.5;asked=[];done=false;
    qs.innerHTML='<p>問題清單</p>'+TQ.map((q,k)=>`<button data-q="${k}">${q.q}</button>`).join('');
    log.innerHTML='<p style="color:#8f897c;margin:0">（對話會在這裏出現）</p>';out.innerHTML='';upd()};
  const upd=()=>gb.forEach(b=>b.disabled=done||asked.length<3);
  const ans=(k,who)=>{const q=TQ[k],isM=who=='A'?mA:!mA;return isM?q.m:q.h};
  const col={A:'#7fb0e6',B:'#e6b87f'};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.q!=null&&!done){const k=+b.dataset.q;b.disabled=true;asked.push(k);if(asked.length==1)log.innerHTML='';
      const d=document.createElement('div');d.className='zb2-tu-m';d.dataset.k=k;
      d.innerHTML=`<div class="q">問：${TQ[k].q}</div>${['A','B'].map(w=>`<div class="a"><i style="background:${col[w]}">${w}</i><span class="typing" data-w="${w}">正在輸入……</span></div>`).join('')}`;log.appendChild(d);log.scrollTop=log.scrollHeight;
      const R=reduce();['A','B'].forEach((w,j)=>setTimeout(()=>{if(!el.isConnected)return;const s=d.querySelector(`[data-w="${w}"]`);s.classList.remove('typing');s.textContent=ans(k,w);log.scrollTop=log.scrollHeight},R?0:500+j*500+Math.random()*400));upd()}
    else if(b.dataset.g&&!done){done=true;games++;const g=b.dataset.g,mach=mA?'A':'B',ok=g==mach;if(ok)right++;upd();
      log.querySelectorAll('.zb2-tu-m').forEach(d=>{const k=+d.dataset.k;d.insertAdjacentHTML('beforeend',`<div class="n">${TQ[k].n}</div>`)});
      log.querySelectorAll('.a').forEach(a=>{const w=a.querySelector('i').textContent;a.querySelector('i').title=w==mach?'機器':'人';a.querySelector('span').insertAdjacentHTML('afterbegin',`<b style="color:${w==mach?'#ff9b86':'#7fd49a'}">${w==mach?'【機器】':'【人】'}</b> `)});
      out.innerHTML=`<div class="zb2-tu-r" style="background:${ok?'#1f3326':'#3a1f1a'}"><b style="font:700 18px 'Noto Serif TC',serif">${ok?'答對了':'答錯了'}：${mach} 是機器。</b>
       <p style="margin:6px 0;color:#d6d0c3">你已玩 ${games} 局，答對 ${right} 局。圖靈在 1950 年預測：約五十年後，普通的提問者在五分鐘對話後，能正確辨認的機會不會超過七成。他的重點不是預言，而是建議：與其爭論「思考」的定義，不如看行為能否分辨。</p>
       <p style="margin:0;color:#d6d0c3">反過來想：如果你分不出來，這是否就證明機器在思考？下一節塞爾會說：不。</p><button class="an-b p" data-re style="margin-top:10px">再玩一局</button></div>`;
      out.scrollIntoView({block:'nearest',behavior:reduce()?'auto':'smooth'})}
    else if(b.hasAttribute('data-re'))reset();});
  reset();};
at('l4-3',0,'c_turing');

/* ================= 4-4 帕斯卡的賭注 ================= */
css(`.zb2-pw{display:grid;gap:6px}
.zb2-pw .r{display:grid;gap:6px}
.zb2-pw .h{background:transparent;color:#a8a294;font-size:13.5px;display:grid;place-items:center;text-align:center;padding:6px;line-height:1.35}
.zb2-pw .c{min-height:86px;border-radius:12px;background:#26221d;display:grid;place-items:center;text-align:center;padding:8px;perspective:600px;position:relative;line-height:1.4}
.zb2-pw .c .in{transition:opacity .5s,transform .6s;opacity:0;transform:rotateX(80deg)}.zb2-pw .c.on .in{opacity:1;transform:none}
.zb2-pw .c b{display:block;font:900 clamp(20px,3vw,28px) "Noto Serif TC",serif}.zb2-pw .c small{font-size:13px;color:#d6d0c3}
.zb2-pw .c.pos{background:#1f3a2a}.zb2-pw .c.neg{background:#3e1f1a}.zb2-pw .c.pos b{color:#7fd49a}.zb2-pw .c.neg b{color:#ff9b86}.zb2-pw .c.fin b{color:#e6dcc0}
.zb2-pw .c::before{content:"?";position:absolute;font:900 28px serif;color:#4a463e;transition:opacity .4s}.zb2-pw .c.on::before{opacity:0}
.zb2-pw .rh{color:#f2eee4;font-weight:700;font-size:14.5px;display:grid;place-items:center;text-align:center;line-height:1.35}`);
AN.c_pascal=el=>{let mode=0,shown=0;
  const M0={cols:['上帝存在','上帝不存在'],rows:['相信','不信'],cells:[['+∞','永恆的幸福','pos'],['−有限','少了一些享樂和時間','fin'],['−∞ ?','失去無限的幸福','neg'],['+有限','多了一些自由和享樂','fin']]};
  const M1={cols:['神甲存在<br><small>只接納信甲的人</small>','神乙存在<br><small>只接納信乙的人</small>','沒有神'],rows:['信神甲','信神乙','都不信'],cells:[['+∞','','pos'],['−∞','','neg'],['−有限','','fin'],['−∞','','neg'],['+∞','','pos'],['−有限','','fin'],['−∞','','neg'],['−∞','','neg'],['+有限','','fin']]};
  el.innerHTML=head('互動','帕斯卡的賭注：一張得失表')+tabs(['帕斯卡的矩陣','多神問題','為了得益而信？'],0)+`<div class="zb2-pw-box"></div><div class="an-ctl" style="justify-content:flex-start"><button class="an-b p" data-nx>揭示下一格</button><button class="an-b" data-all>全部揭示</button></div><div class="an-cap" style="min-height:120px"></div>`;
  const bx=el.querySelector('.zb2-pw-box'),cap=el.querySelector('.an-cap'),nx=el.querySelector('[data-nx]'),all=el.querySelector('[data-all]');
  const grid=M=>{const n=M.cols.length;return `<div class="zb2-pw"><div class="r" style="grid-template-columns:minmax(0,.8fr) repeat(${n},minmax(0,1fr))"><span></span>${M.cols.map(c=>`<span class="h">${c}</span>`).join('')}</div>
    ${M.rows.map((r,i)=>`<div class="r" style="grid-template-columns:minmax(0,.8fr) repeat(${n},minmax(0,1fr))"><span class="rh">${r}</span>${M.cells.slice(i*n,i*n+n).map((c,j)=>`<div class="c ${c[2]}" data-i="${i*n+j}"><div class="in"><b>${c[0]}</b>${c[1]?`<small>${c[1]}</small>`:''}</div></div>`).join('')}</div>`).join('')}</div>`};
  const CAPS0=['<p>帕斯卡不嘗試證明上帝存在，而是把信仰當作一場不能不下注的賭局：你不得不選，因為「不選」本身就等於不信。逐格揭示，看看四種可能結果。</p>',
   '<p><b>信，而上帝存在：</b>得到無限的永恆幸福。</p>','<p><b>信，而上帝不存在：</b>損失是有限的：也許少了一些享樂，多花了一些時間在宗教生活上。</p>','<p><b>不信，而上帝存在：</b>失去無限的幸福（有些詮釋說是無限的懲罰）。</p>',
   `<p><b>不信，而上帝不存在：</b>得益同樣有限。</p><p><b>關鍵的計算：</b>只要上帝存在的機會不是零，「相信」一欄就包含一個無限的得益，乘以任何正數的機會，期望值仍然是無限；而另一邊只有有限的得失。所以帕斯卡說：理性的人應該下注相信。</p>`];
  const CAP1='<p><b>多神問題：</b>帕斯卡的表只有兩欄，彷彿只有「他的上帝」或「沒有神」兩種可能。可是如果有兩位（或更多）互不相容的神，每一位只接納信祂的人，那麼<b>每一行都包含 −∞</b>，計算再也不能告訴你該信哪一位。批評者甚至可以設想一位只獎勵誠實懷疑者的神。</p><p><b>辯護者的回應：</b>有人說，只需考慮對你來說「真正有可能」的選項（詹姆士所說的「活的假設」），不必計算憑空捏造的神；也有人主張不同的神有不同的可信程度，計算仍可比較。</p>';
  const CAP2='<p><b>為了得益而相信，算是真正的信仰嗎？</b>批評者問：一位全知的神，會欣賞一個為了計算得失而信祂的人嗎？而且信念似乎不能單憑意志決定：你能命令自己相信明天會下雪嗎？</p><p><b>帕斯卡的回答：</b>他承認不能直接決定去信，所以建議人由行動開始：像已經信的人那樣生活，用聖水、參加彌撒，習慣會慢慢改變內心。<b>批評：</b>這是刻意令自己相信一件未有充分證據的事，是否違反理智上的誠實？克利福德（W. K. Clifford）就主張：在證據不足時相信任何事，在任何地方、對任何人都是錯的。</p>';
  const draw=()=>{setTab(el.querySelector('.zb2-tabs'),mode);
    if(mode==2){bx.innerHTML=`<svg class="zb2-svg" viewBox="0 0 640 200" role="img" aria-label="行動與信念"><defs><marker id="zb2ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#ffd23f"/></marker></defs>
      ${[['計算得失','覺得應該信'],['像信徒一樣生活','聖水、彌撒、習慣'],['信念慢慢形成','真心，還是自我說服？']].map(([a,b],k)=>`<g class="zb2-in" style="animation-delay:${k*.35}s"><rect x="${20+k*212}" y="56" width="180" height="88" rx="14" fill="${k==2?'#3a3520':'#26221d'}" stroke="${k==2?'#ffd23f':'#4a463e'}"/><text x="${110+k*212}" y="94" text-anchor="middle" fill="#f2eee4" font-size="17" font-weight="700">${a}</text><text x="${110+k*212}" y="120" text-anchor="middle" fill="#a8a294" font-size="13.5">${b}</text></g>${k<2?`<path d="M${202+k*212},100 L${230+k*212},100" stroke="#ffd23f" stroke-width="3" marker-end="url(#zb2ar)"/>`:''}`).join('')}</svg>`;
      cap.innerHTML=CAP2;nx.hidden=all.hidden=true;return}
    nx.hidden=all.hidden=false;const M=mode?M1:M0;bx.innerHTML=grid(M);
    const cells=[...bx.querySelectorAll('.c')];cells.forEach((c,k)=>c.classList.toggle('on',k<shown));
    nx.disabled=all.disabled=shown>=cells.length;
    cap.innerHTML=mode==0?CAPS0[Math.min(shown,4)]:(shown>=cells.length?CAP1:'<p>現在有兩位互不相容的神。逐格揭示：每一個選擇的結果是甚麼？</p>');};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.closest('.zb2-tabs')){mode=+b.dataset.k;shown=0;draw()}else if(b.hasAttribute('data-nx')){shown++;draw()}else if(b.hasAttribute('data-all')){shown=99;draw()}});
  draw();};
at('l4-4',4,'c_pascal');

/* ================= 4-5 尼采：永恆輪迴 ================= */
css(`.zb2-er svg{display:block;width:100%;height:auto;border-radius:12px;background:#17141f}
.zb2-er .ch{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.zb2-er .ch button{min-height:56px;border-radius:12px;font:700 17px "Noto Serif TC",serif;border:1.5px solid #4a463e;background:#1c1915;color:#f2eee4}
.zb2-er .ch button.yes{border-color:#c9a230}.zb2-er .ch button.no{border-color:#8a3a2c}.zb2-er .ch button.on{background:#f2eee4;color:#14120f}`);
const DAY=[[0,7,'睡覺','#2a2f4a'],[7,15.5,'上學','#3a5a6a'],[15.5,17.5,'課外','#4a6a3a'],[17.5,19.5,'晚飯','#6a4a3a'],[19.5,22,'溫習','#5a3a5a'],[22,24,'手機','#3a3a3a']];
AN.c_recur=el=>{let ang=0,n=1,speed=.55,choice=-1;
  const arc=(a0,a1,r0,r1)=>{const p=(a,r)=>[200+Math.sin(a)*r,160-Math.cos(a)*r];const [x0,y0]=p(a0,r1),[x1,y1]=p(a1,r1),[x2,y2]=p(a1,r0),[x3,y3]=p(a0,r0),lg=a1-a0>Math.PI?1:0;
    return `M${x0},${y0} A${r1},${r1} 0 ${lg} 1 ${x1},${y1} L${x2},${y2} A${r0},${r0} 0 ${lg} 0 ${x3},${y3}Z`};
  el.innerHTML=head('思想實驗','永恆輪迴：你願意這一天再過無數次嗎？')+`<div class="zb2-er"><svg viewBox="0 0 640 320" role="img" aria-label="一天的循環轉盤">
    ${DAY.map(([a,b,t,c])=>{const a0=a/24*6.283,a1=b/24*6.283,m=(a0+a1)/2;return `<path d="${arc(a0,a1,62,138)}" fill="${c}" stroke="#17141f" stroke-width="2"/><text x="${200+Math.sin(m)*101}" y="${165-Math.cos(m)*101}" text-anchor="middle" fill="#f2eee4" font-size="13.5">${t}</text>`}).join('')}
    <circle cx="200" cy="160" r="58" fill="#221d2c" stroke="#4a3f5a"/><text class="zb2-er-n" x="200" y="158" text-anchor="middle" fill="#ffd23f" font-size="26" font-weight="900">第 1 次</text><text x="200" y="182" text-anchor="middle" fill="#a8a294" font-size="13">同一天</text>
    <g class="zb2-er-h"><path d="M200,160 L200,14" stroke="#ff7b62" stroke-width="4" stroke-linecap="round"/><circle cx="200" cy="18" r="7" fill="#ff7b62"/></g>
    <g transform="translate(470,40)"><path d="M-40,0 L40,0 L6,60 L40,120 L-40,120 L-6,60Z" fill="none" stroke="#c9a230" stroke-width="3"/><path class="zb2-er-sand" d="M-30,8 L30,8 L4,56 L-4,56Z" fill="#e6c76a"/><path class="zb2-er-sand2" d="M-30,112 L30,112 L0,90Z" fill="#e6c76a"/><text x="0" y="150" text-anchor="middle" fill="#a8a294" font-size="13.5">存在的永恆沙漏</text><text x="0" y="170" text-anchor="middle" fill="#a8a294" font-size="13.5">一再翻轉</text></g>
    <text x="470" y="250" text-anchor="middle" fill="#d6d0c3" font-size="14">每一次都一模一樣：</text><text x="470" y="272" text-anchor="middle" fill="#d6d0c3" font-size="14">同樣的痛苦、快樂、念頭</text><text x="470" y="294" text-anchor="middle" fill="#d6d0c3" font-size="14">連次序也不變</text></svg>
   <div class="zb2-q">「假如某日某夜，一個惡魔悄悄潛入你最孤寂的孤寂之中，對你說：『你現在過著、過去過著的這種生活，你將要再過一次，還要再過無數次。其中不會有任何新的東西，每一種痛苦、每一種快樂、每一個念頭和嘆息……都會以同樣的次序回到你身上。』你會撲倒在地，咬牙切齒，詛咒這個說話的惡魔嗎？還是你曾經歷過一個無比美妙的時刻，令你會回答他：『你是神，我從未聽過比這更神聖的話！』」<small>尼采《快樂的科學》第 341 節〈最重的負擔〉（1882），本站意譯</small></div>
   <div class="ch"><button class="no" data-c="0">詛咒這個惡魔</button><button class="yes" data-c="1">「再來一次！」</button></div></div><div class="an-cap" style="min-height:110px"><p>轉盤每轉一圈，就是同一天再過一次，而且會越轉越快。想想你昨天的生活，然後作出選擇。</p></div>`;
  const hand=el.querySelector('.zb2-er-h'),num=el.querySelector('.zb2-er-n'),cap=el.querySelector('.an-cap'),sd=el.querySelector('.zb2-er-sand'),sd2=el.querySelector('.zb2-er-sand2');
  const R=reduce();if(R){num.textContent='第 ∞ 次'}
  loop(el,dt=>{if(R)return;ang+=dt*speed*6.283;if(ang>=6.283){ang-=6.283;n++;speed=Math.min(6,speed*1.18);num.textContent=n>999?'第 ∞ 次':`第 ${n} 次`}
    hand.setAttribute('transform',`rotate(${ang/6.283*360} 200 160)`);const f=ang/6.283;sd.setAttribute('opacity',(1-f*.85).toFixed(2));sd2.setAttribute('opacity',(.15+f*.85).toFixed(2))});
  el.querySelector('.ch').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;choice=+b.dataset.c;el.querySelectorAll('.ch button').forEach(x=>x.classList.toggle('on',x==b));
    cap.innerHTML=choice==1?`<h4>肯定生命：amor fati</h4><p>能夠全心說「再來一次」的人，連痛苦和失敗也一併肯定，因為它們都是令這一生成為這一生的部分。尼采在同一本書（第 276 節）寫道，他想學會把事物中必然的看作美的，並把這稱為「愛命運」（amor fati）。</p><p>但要誠實地問自己：你說「再來一次」，是真心肯定，還是只是不想輸給惡魔？</p>`
      :`<h4>詛咒，也是一種診斷</h4><p>如果這個想法令你崩潰，它在揭示：你的生活裏，有多少是你並不真正想要、只是在忍受的？尼采說，這個問題（「你還想要這個再來一次、再來無數次嗎？」）會作為<b>最重的負擔</b>壓在你每一個行動上。</p><p>他的用意不是要你絕望，而是要你<b>改變活法</b>，直至有一天你能夠說「再來一次」。</p>`;
    cap.innerHTML+=`<p class="zb2-src">尼采是否真的相信宇宙會循環重複，學者有不同看法；多數人把它讀作一個檢驗人生態度的思想實驗。</p>`});};
at('l4-5',1,'c_recur');

/* ================= 5-1 後設倫理分類 ================= */
AN.c_metaeth=E.sorter({title:'這句話屬於哪一種立場？',bins:['描述相對主義','規範相對主義','道德實在論','情緒主義'],cards:[
{t:'人類學家記錄到：有些社會認為火葬父母是對的，有些社會認為那是大逆不道。',a:0,why:'這只是描述各文化「事實上」相信甚麼，沒有說誰對誰錯。希羅多德記載的正是這類觀察。'},
{t:'在一個接受奴隸制的社會裏，蓄奴就是對的；在不接受的社會裏，蓄奴就是錯的。',a:1,why:'它主張對錯「取決於」所在文化是否接受，這是規範相對主義。'},
{t:'「虐待無辜者是錯的」就像「水在海平面 100°C 沸騰」一樣，不論人們怎樣想，都是真的。',a:2,why:'道德實在論認為存在獨立於人們看法的道德事實。'},
{t:'說「說謊是錯的」，其實只是表達「說謊，呸！」這種厭惡，無所謂真假。',a:3,why:'艾耶爾的情緒主義：道德語句表達情緒，不陳述事實。'},
{t:'調查顯示，不同國家的人對安樂死的接受程度差異很大。',a:0,why:'統計事實的描述，沒有判斷安樂死本身對錯。'},
{t:'到了一個國家，對錯就要按當地人的標準來決定，因為道德本來就是由文化決定的。',a:1,why:'「入鄉隨俗」作為禮貌建議無妨；但若主張對錯「由」文化決定，就是規範相對主義。'},
{t:'即使全世界的人都贊成虐待兒童，虐待兒童仍然是錯的。',a:2,why:'對錯不由多數意見決定，這是實在論的典型主張。'},
{t:'兩個人爭論吃肉對不對，其實不是爭論事實，而是表達不同的態度，並嘗試影響對方。',a:3,why:'情緒主義（例如史蒂文森）認為道德分歧主要是態度上的分歧。'},
{t:'廢除奴隸制是道德上真正的進步，不只是口味改變。',a:2,why:'「道德進步」預設有一個客觀標準可以衡量；規範相對主義很難說明改革者為何是對的。'},
{t:'某社會的改革者反對自己社會接受的習俗，按定義他就是錯的。',a:1,why:'這正是規範相對主義的推論，也是它最受批評的地方：所有改革者都變成了「錯」。'}]});
at('l5-1',3,'c_metaeth');

/* ================= 5-2 邊沁的快樂計算 ================= */
css(`.zb2-fc{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.zb2-fc .o{background:#1c1915;border-radius:14px;padding:12px;display:grid;gap:4px}.zb2-fc h5{margin:0 0 4px;font:700 16px "Noto Serif TC",serif}
.zb2-fc .A h5{color:#7fb0e6}.zb2-fc .B h5{color:#e6b87f}
.zb2-fc-bar{margin-top:12px;display:grid;gap:8px}.zb2-fc-bar div{display:grid;grid-template-columns:minmax(0,4.5em) minmax(0,1fr) minmax(0,5em);gap:8px;align-items:center;font-size:14px}
.zb2-fc-bar i{display:block;height:22px;border-radius:6px;transition:width .5s cubic-bezier(.3,1.2,.5,1);min-width:2px}.zb2-fc-bar b{text-align:right}
.zb2-fc-v{margin-top:10px;padding:10px 14px;border-radius:12px;background:#26221d;font-weight:700}
@media(max-width:700px){.zb2-fc{grid-template-columns:minmax(0,1fr)}}`);
const FD=[['強度','i',1,10,1,v=>v],['持續','d',1,10,1,v=>['幾分鐘','十幾分鐘','半小時','一兩小時','半天','一天','幾天','幾星期','幾個月','數年'][v-1]],['確定性','c',10,100,10,v=>v+'%'],['遠近','p',0,3,1,v=>['即時','幾天後','幾個月後','幾年後'][v]],['繁衍性','f',0,5,1,v=>v?'+'+v:'0'],['隨後痛苦','u',0,5,1,v=>v?'−'+v:'0'],['影響人數','n',0,6,1,v=>[1,2,5,10,50,100,1000][v]+' 人']];
const FP=[{n:'通宵打機 vs 早睡溫習',A:['通宵打機',{i:8,d:4,c:90,p:0,f:0,u:4,n:0}],B:['早睡溫習',{i:3,d:7,c:60,p:2,f:4,u:0,n:1}]},
{n:'吃一頓大餐 vs 捐款救災',A:['自己吃大餐',{i:7,d:3,c:95,p:0,f:0,u:1,n:0}],B:['把錢捐給救災',{i:6,d:7,c:50,p:1,f:2,u:0,n:4}]},
{n:'放煙花 vs 種一排樹',A:['節日放煙花',{i:7,d:2,c:95,p:0,f:0,u:1,n:6}],B:['在社區種樹',{i:2,d:10,c:70,p:3,f:3,u:0,n:4}]}];
AN.c_felicific=el=>{let pre=0,S={};
  el.innerHTML=head('互動','邊沁的快樂計算：兩個選擇，哪一個快樂更多？')+tabs(FP.map(p=>p.n),0)+`<div class="zb2-fc">${['A','B'].map(s=>`<div class="o ${s}"><h5></h5>${FD.map(([lab,k,mn,mx,st])=>`<label class="zb2-rng"><span>${lab}</span><input type="range" min="${mn}" max="${mx}" step="${st}" data-s="${s}" data-k="${k}" aria-label="${s} ${lab}"><b data-o="${s}${k}"></b></label>`).join('')}</div>`).join('')}</div>
   <div class="zb2-fc-bar"><div><span class="nA" style="color:#7fb0e6"></span><i class="bA" style="background:#7fb0e6"></i><b class="vA"></b></div><div><span class="nB" style="color:#e6b87f"></span><i class="bB" style="background:#e6b87f"></i><b class="vB"></b></div></div><div class="zb2-fc-v" aria-live="polite"></div>
   <div class="an-cap" style="min-height:0"><p>邊沁列出計算快樂時要考慮的七個面向：<b>強度、持續、確定性、遠近、繁衍性</b>（會否帶來更多快樂）、<b>純度</b>（會否夾雜痛苦），以及<b>廣度</b>（影響多少人）。他沒有給出精確公式；這裏的乘法只是本站的簡化示意：每人淨值 ＝ 強度 × 持續 × 確定性 × 遠近折扣 ＋ 繁衍 − 隨後痛苦，再乘以人數。</p><p><b>試試看：</b>改變人數或確定性，結論會怎樣翻轉？你給「強度」的數字，別人會同意嗎？不同人的快樂能用同一把尺比較嗎？這正是下一節穆勒和批評者要處理的問題。</p></div>`;
  const val=o=>{const per=o.i*[1,2,3,4,5,6,7,8,9,10][o.d-1]*o.c/100*[1,.85,.7,.55][o.p]+o.f*6-o.u*6;return per*[1,2,5,10,50,100,1000][o.n]};
  const load=()=>{const p=FP[pre];S={A:{...p.A[1]},B:{...p.B[1]}};['A','B'].forEach(s=>{el.querySelector(`.${s} h5`).textContent=`${s}：${p[s][0]}`;el.querySelector('.n'+s).textContent=p[s][0];
      FD.forEach(([,k])=>{el.querySelector(`[data-s="${s}"][data-k="${k}"]`).value=S[s][k]})});calc()};
  const calc=()=>{['A','B'].forEach(s=>FD.forEach(([,k,,,,f])=>el.querySelector(`[data-o="${s}${k}"]`).textContent=f(S[s][k])));
    const a=val(S.A),b=val(S.B),mx=Math.max(Math.abs(a),Math.abs(b),1),sc=v=>Math.sign(v)*Math.sqrt(Math.abs(v)/mx);
    [['A',a],['B',b]].forEach(([s,v])=>{const bar=el.querySelector('.b'+s);bar.style.width=Math.max(1,Math.abs(sc(v))*100)+'%';bar.style.opacity=v<0?.45:1;el.querySelector('.v'+s).textContent=(v>=0?'':'−')+Math.round(Math.abs(v))});
    const p=FP[pre],w=Math.abs(a-b)<Math.max(Math.abs(a),Math.abs(b))*.05?'':a>b?p.A[0]:p.B[0];
    el.querySelector('.zb2-fc-v').innerHTML=w?`按這個簡化計算，邊沁會建議：<span style="color:${a>b?'#7fb0e6':'#e6b87f'}">${w}</span>`:'兩者差不多：計算未能分出高下';};
  el.querySelector('.zb2-fc').addEventListener('input',e=>{const i=e.target;if(!i.dataset.s)return;S[i.dataset.s][i.dataset.k]=+i.value;calc()});
  el.querySelector('.zb2-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pre=+b.dataset.k;setTab(el.querySelector('.zb2-tabs'),pre);load()});load();};
at('l5-2',0,'c_felicific');

/* ================= 5-3 門口的殺手：分岔 ================= */
const doorPic=s=>{const killer=s=='ask'||s=='shut'||s=='truth'||s=='lie',inside=s=='truth',park=s=='lie_out'||s=='lie_in',closed=s=='shut',friendOut=s=='lie_out';
  const person=(x,y,c,sc=1,extra='')=>`<g transform="translate(${x},${y}) scale(${sc})"><circle cx="0" cy="-62" r="11" fill="#e0b48c"/><path d="M-12,-50 Q0,-55 12,-50 L14,-14 L-14,-14Z" fill="${c}"/><path d="M-6,-14 L-7,0 M6,-14 L7,0" stroke="${c}" stroke-width="6" stroke-linecap="round"/>${extra}</g>`;
  const kil=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-16,-74 L16,-74 L12,-80 L-12,-80Z" fill="#111"/><rect x="-20" y="-76" width="40" height="4" fill="#111"/><circle cx="0" cy="-64" r="11" fill="#c9a28a"/><path d="M-15,-52 Q0,-58 15,-52 L18,-10 L-18,-10Z" fill="#26222a"/><path d="M-6,-10 L-7,0 M6,-10 L7,0" stroke="#26222a" stroke-width="7" stroke-linecap="round"/><path d="M-4,-66 l3,1 M5,-66 l-3,1" stroke="#3a1a1a" stroke-width="2"/></g>`;
  return `<svg class="zb2-svg" viewBox="0 0 640 230" role="img" aria-label="門口的殺手情境"><rect width="640" height="230" fill="#1c1915"/>
   <rect x="0" y="0" width="380" height="230" fill="#2a2520"/><rect x="0" y="196" width="380" height="34" fill="#3a3128"/>
   <rect x="380" y="0" width="260" height="230" fill="${park?'#1a2a1e':'#141a22'}"/>${park?`<path d="M380,200 L640,200" stroke="#2f4a33" stroke-width="40"/>${[430,520,600].map(x=>`<g><rect x="${x-3}" y="120" width="6" height="60" fill="#4a3a2a"/><circle cx="${x}" cy="112" r="26" fill="#2f5a33"/></g>`).join('')}<rect x="560" y="150" width="60" height="22" rx="3" fill="#5a4a2a"/><text x="590" y="166" text-anchor="middle" fill="#f2eee4" font-size="13">公園</text>`:''}
   <rect x="30" y="70" width="70" height="126" rx="4" fill="#5a4634" stroke="#3a2a1e" stroke-width="2"/><path d="M65,72 L65,194" stroke="#3a2a1e" stroke-width="2"/><circle cx="58" cy="134" r="3" fill="#c9a230"/><circle cx="72" cy="134" r="3" fill="#c9a230"/>
   ${!friendOut&&!park?`<text x="65" y="60" text-anchor="middle" fill="#ffd23f" font-size="13">朋友躲在衣櫃裏</text>`:''}
   ${s=='lie_in'?`<text x="65" y="60" text-anchor="middle" fill="#7fd49a" font-size="13">朋友仍安全地躲著</text>`:''}
   <rect x="150" y="40" width="60" height="44" fill="#141a22" stroke="#5a4634" stroke-width="4"/>${friendOut?`<text x="180" y="30" text-anchor="middle" fill="#ff9b86" font-size="13">朋友已從後窗溜走</text>`:''}
   <rect x="360" y="60" width="20" height="136" fill="#14120f"/>${closed?'<rect x="344" y="60" width="36" height="136" fill="#6a4a30" stroke="#3a2a1e" stroke-width="2"/>':'<path d="M360,60 L330,70 L330,190 L360,196Z" fill="#6a4a30"/>'}
   ${person(inside?250:300,196,'#33465a',1)}<text x="${inside?250:300}" y="220" text-anchor="middle" fill="#a8a294" font-size="13">你</text>
   ${killer?kil(inside?170:430,196):''}${s=='truth'?'<rect x="20" y="64" width="90" height="136" rx="6" fill="none" stroke="#ff7b62" stroke-width="3" stroke-dasharray="6 5"/>':''}
   ${s=='ask'?`<g><rect x="440" y="40" width="186" height="46" rx="14" fill="#f2eee4"/><path d="M450,86 l0,12 l14,-12Z" fill="#f2eee4"/><text x="533" y="68" text-anchor="middle" fill="#14120f" font-size="14.5">請問你的朋友在嗎？</text></g>`:''}
   ${closed?`<text x="510" y="60" text-anchor="middle" fill="#ff9b86" font-size="14">咚！咚！咚！</text>`:''}
   ${park?kil(s=='lie_out'?560:470,196):''}${s=='lie_out'?person(600,196,'#7a4b8c',1)+'<text x="560" y="30" text-anchor="middle" fill="#ff9b86" font-size="14">殺手在公園遇上朋友</text>':''}
   ${s=='lie_in'?'<text x="510" y="30" text-anchor="middle" fill="#7fd49a" font-size="14">殺手在公園撲了個空</text>':''}</svg>`};
AN.c_murderer=tree({title:'門口的殺手：你會怎樣回答？',start:'root',nodes:{
root:{t:'有人敲門',pic:doorPic('ask'),d:'<p>你的朋友剛才慌張地跑進你家，躲進衣櫃。不久，一個神色兇狠的人敲門，客氣地問：「請問你的朋友在這裏嗎？」你清楚知道他是來殺人的。這是貢斯當在 1797 年向康德提出的例子。</p>',ch:[['說真話','truth','「他在衣櫃裏。」'],['說謊','lie','「他往公園那邊跑了。」'],['拒絕回答','shut','沉默、反問，或者關門']]},
truth:{lab:'說真話',t:'你說了真話',pic:doorPic('truth'),d:'<p>殺手推門而入，衣櫃就在眼前。朋友很可能遇害；也可能鄰居聽到聲響趕來，把殺手制服。後果並不全在你控制之內。</p>',v:[
 ['康德（1797）','誠實是無條件的義務。如果殺手因此行兇，罪責在殺手，不在你：你只是做了應該做的事。康德還說，你說了真話之後，也許鄰居會趕來把殺手捉住。'],
 ['效益主義','幾乎肯定是最壞的選擇：一個無辜的人可能因此喪命，換來的只是「沒有說謊」。'],
 ['大多數讀者的直覺','這正是很多人（包括不少康德學者）認為康德本人在此處錯了的地方。']]},
lie:{lab:'說謊',t:'你說他往公園跑了',pic:doorPic('lie'),d:'<p>殺手道謝，轉身往公園走去。故事完了嗎？康德提出一個令人不安的追問：<b>你其實不知道朋友此刻在哪裏。</b></p>',ch:[['朋友仍在衣櫃裏','lie_in'],['朋友剛才已從後窗溜走','lie_out','而且正好往公園跑']]},
lie_in:{lab:'朋友仍在屋內',t:'謊言救了朋友',pic:doorPic('lie_in'),d:'<p>殺手撲了個空，朋友安全。這是大多數人直覺上的「正確答案」。</p>',v:[
 ['康德','即使結果好，說謊仍然是錯的：若人人都在方便時說謊，言語就失去了可信性；而且你在操控殺手的意志，而不是把他當作理性的人來對待。'],
 ['效益主義','最佳結果：一句謊話換回一條生命。行為效益主義者會毫不猶豫。'],
 ['科斯嘉的康德式修正','殺手以欺騙的方式（裝作普通訪客）利用你的誠實。「當有人以欺騙要我協助謀殺時，我就說謊」這個準則普遍化後，並不會自我瓦解，所以康德的理論本身容許說謊。']]},
lie_out:{lab:'朋友已溜走',t:'謊言把殺手引向了朋友',pic:doorPic('lie_out'),d:'<p>殺手在公園遇上剛逃出去的朋友。這正是康德在文章中設想的情況：你說謊，而朋友恰巧已經離開，殺手因你的謊話遇上他，那麼你就要為這個後果負責。</p>',v:[
 ['康德','說真話的人不必為後果負責，因為後果由別人的自由行為造成；說謊的人卻把自己捲入了後果，要為它負責。後果難以預料，所以最穩妥的是永不說謊。'],
 ['效益主義','行為的對錯取決於「可預期」的後果。在你所知的情況下，說謊仍然是期望最好的選擇；運氣不好，並不改變這個判斷。'],
 ['反思','這個分支顯示了後果主義的難處：我們從來不能確知後果。但康德的結論也很難令人接受：說謊者真的比殺手更要為死亡負責嗎？']]},
shut:{lab:'拒絕回答',t:'你拒絕回答，或者關上門',pic:doorPic('shut'),d:'<p>「我沒有義務告訴你。」殺手可能悻悻離開，也可能起了疑心，強行闖入。</p>',v:[
 ['康德學者','康德禁止的是「說謊」，並不要求你說出所有真相。拒絕回答、沉默、關門，都沒有違反誠實的義務。不少學者認為這是最符合康德的出路。'],
 ['效益主義','要看這個做法令朋友獲救的機會有多大。若殺手會因此起疑而闖入，說謊也許更好。'],
 ['羅斯（顯見義務）','誠實與保護無辜者都是「初步的」義務。這裏保護生命的義務明顯更重；若沉默保護不了朋友，就應該說謊。']]}}});
at('l5-3',3,'c_murderer');

/* ================= 5-4 「為甚麼？」鏈 ================= */
css(`.zb2-wy{display:flex;flex-wrap:wrap;align-items:center;gap:6px 4px;min-height:120px;background:#1c1915;border-radius:14px;padding:14px}
.zb2-wy .nd{background:#26221d;border:1.5px solid #4a463e;border-radius:12px;padding:8px 12px;font:700 16px "Noto Serif TC",serif;animation:zb2Pop .45s cubic-bezier(.3,1.6,.5,1) backwards}
.zb2-wy .nd small{display:block;font:400 12.5px "Noto Sans TC",sans-serif;color:#a8a294}
.zb2-wy .nd.end{background:#c9a230;color:#14120f;border-color:#ffd23f;box-shadow:0 0 0 0 rgb(255 210 63/.6);animation:zb2Pop .45s cubic-bezier(.3,1.6,.5,1) backwards,zb2Gl 2s 1s infinite}.zb2-wy .nd.end small{color:#3a3520}
.zb2-wy .nd.inf{border-style:dashed;color:#8f897c}
.zb2-wy .ar{color:#ffd23f;font-weight:900;animation:zb2Pop .3s backwards}
@keyframes zb2Pop{from{opacity:0;scale:.6}}@keyframes zb2Gl{50%{box-shadow:0 0 0 10px rgb(255 210 63/0)}}
.zb2-wy-ask{font:900 22px "Noto Serif TC",serif}`);
const WY={'讀書':[['讀書',''],['考好試','為了'],['入大學','為了'],['找一份好工作','為了'],['賺錢','為了'],['生活安穩，可以做想做的事','為了'],['活得好（eudaimonia）','為了']],
'做運動':[['做運動',''],['身體健康','為了'],['有精神做喜歡的事','為了'],['活得好（eudaimonia）','為了']],
'交朋友':[['交朋友',''],['有人陪伴、互相扶持','為了'],['活得好（eudaimonia）','為了']]};
AN.c_why=el=>{let st='讀書',k=0,inf=false;
  el.innerHTML=head('互動','一直問「為甚麼？」，最後會停在哪裏？')+tabs(Object.keys(WY),0)+`<div class="zb2-wy" aria-live="polite"></div>
   <div class="an-ctl" style="justify-content:flex-start"><button class="an-b p zb2-wy-ask" data-ask>為甚麼？</button><button class="an-b" data-inf>如果永遠問不完？</button><button class="an-b" data-re>重來</button></div><div class="an-cap" style="min-height:110px"></div>`;
  const ch=el.querySelector('.zb2-wy'),cap=el.querySelector('.an-cap'),ask=el.querySelector('[data-ask]');
  const draw=()=>{const L=WY[st];ch.innerHTML=L.slice(0,k+1).map(([t],j)=>`${j?'<span class="ar">→</span>':''}<span class="nd ${j==L.length-1?'end':''}" style="animation-delay:${j==k&&!reduce()?0:0}s">${t}${j==L.length-1?'<small>本身就是目的</small>':j==0?'<small>你現在做的事</small>':''}</span>`).join('')+(inf?Array.from({length:4},(_,j)=>`<span class="ar">→</span><span class="nd inf" style="animation-delay:${j*.25}s">？</span>`).join('')+'<span class="ar">→ ……</span>':'');
    const end=k==L.length-1;ask.disabled=end&&!inf;ask.textContent=end?'為甚麼要活得好？':'為甚麼？';
    cap.innerHTML=inf?`<h4>無窮後退</h4><p>亞里士多德在《尼各馬可倫理學》開頭指出：如果我們選擇每一樣東西都是為了另一樣東西，這條鏈就會無窮延續下去，一切慾望都會變得空洞而徒勞。所以必定有一個<b>最終的目的</b>，我們為了它本身而追求它，而其他一切都是為了它。</p>`
      :end?`<h4>停下來了</h4><p>問到「為甚麼要活得好？」，就問不下去了：沒有人會說「我想活得好，是為了別的東西」。亞里士多德說，所有人都同意這個最終目的叫 <b>eudaimonia</b>（幸福、活得好、興盛）。榮譽、快樂、知識，我們既為了它們本身而選擇，也為了幸福而選擇；但沒有人為了它們而選擇幸福。</p>${st=='讀書'?'<p>留意中途的「賺錢」：亞里士多德說，賺錢的生活是迫不得已的，財富顯然不是我們追求的善，因為它只是有用，為了別的東西。</p>':''}<p>換一個起點試試，三條鏈最後都會停在同一個地方。</p>`
      :k==0?'<p>選一件你今天會做的事，然後一直按「為甚麼？」。</p>':`<p>「${L[k][0]}」本身是最終目的嗎？還是又為了別的東西？繼續問。</p>`};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.closest('.zb2-tabs')){st=b.textContent;k=0;inf=false;setTab(el.querySelector('.zb2-tabs'),+b.dataset.k)}
    else if(b.hasAttribute('data-ask')){if(inf)inf=false;else k=Math.min(WY[st].length-1,k+1)}
    else if(b.hasAttribute('data-inf'))inf=!inf;else if(b.hasAttribute('data-re')){k=0;inf=false}draw()});draw();};
at('l5-4',0,'c_why');

/* ================= 5-5 霍布斯的自然狀態 ================= */
css(`.zb2-hb{position:relative;border-radius:12px;overflow:hidden;background:#1e2418;height:clamp(250px,38vw,360px)}
.zb2-hb canvas{position:absolute;inset:0;width:100%;height:100%}
.zb2-hb-m{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px}.zb2-hb-m div{background:#1c1915;border-radius:12px;padding:8px 10px}
.zb2-hb-m small{display:block;color:#a8a294;font-size:12.5px}.zb2-hb-m b{font:900 20px "Noto Serif TC",serif}
@media(max-width:620px){.zb2-hb-m{grid-template-columns:repeat(2,minmax(0,1fr))}}`);
AN.c_hobbes=el=>{let lev=false,W=0,H=0,ag=[],food=[],fl=[],cnt={fight:0,death:0,harv:0},t=0,build=0,fear=0;
  el.innerHTML=head('模擬','自然狀態：沒有政府，人們會怎樣？')+tabs(['自然狀態','建立利維坦'],0)+`<div class="zb2-hb"><canvas role="img" aria-label="人們爭奪資源的模擬"></canvas></div>
   <div class="zb2-hb-m"><div><small>衝突次數</small><b class="m0" style="color:#ff9b86">0</b></div><div><small>暴力死亡</small><b class="m1" style="color:#ff7b62">0</b></div><div><small>收成</small><b class="m2" style="color:#7fd49a">0</b></div><div><small>恐懼指數</small><b class="m3" style="color:#ffd23f">0</b></div></div>
   <div class="an-cap" style="min-height:120px"></div>`;
  const cv=el.querySelector('canvas'),ctx=cv.getContext('2d'),cap=el.querySelector('.an-cap');
  const init=()=>{[W,H]=fitCanvas(cv,ctx);if(!ag.length)ag=Array.from({length:22},()=>({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,hp:3,cd:0,dead:0,c:`hsl(${25+Math.random()*30} 45% ${55+Math.random()*15}%)`}))};
  init();addEventListener('resize',()=>{if(el.isConnected)[W,H]=fitCanvas(cv,ctx)});
  const CAP=[`<h4>人人對人人的戰爭</h4><p>每個人大致一樣強，都想自保，資源又不夠。霍布斯在《利維坦》第十三章指出三個爭鬥的原因：<b>競爭</b>（為了得益）、<b>猜疑</b>（為了安全，先下手為強）、<b>榮譽</b>（為了名聲）。留意閃光：即使沒有人「天生邪惡」，爭奪和猜疑就足以令衝突不斷。這裏沒有農業、沒有房屋，因為誰也不能確定明天還擁有今天種下的東西。</p>`,
   `<h4>利維坦：一把高懸的劍</h4><p>每個人都同意放棄自行其是的權利，交給一個主權者。現在誰動手，誰就受罰，於是人們不再需要先下手為強。衝突停止，收成開始累積，房屋出現：和平令合作、工業和文化成為可能。</p><p><b>代價與批評：</b>主權者的權力是絕對的。洛克嘲諷說：人們小心提防臭鼬和狐狸的傷害，卻甘心、甚至以為安全地被獅子吞掉。如果利維坦本身變成暴君，誰來約束它？這就是下一節洛克與盧梭的問題。</p>`];
  const show=()=>{setTab(el.querySelector('.zb2-tabs'),lev?1:0);cap.innerHTML=CAP[lev?1:0]};
  el.querySelector('.zb2-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){lev=b.dataset.k=='1';show()}});show();
  const R=reduce();
  loop(el,dt=>{if(!W){[W,H]=fitCanvas(cv,ctx);return}t+=dt;const sp=R?.3:1;
    if(Math.random()<dt*(lev?3.2:2.2)&&food.length<14)food.push({x:20+Math.random()*(W-40),y:20+Math.random()*(H-40)});
    fear=Math.max(0,Math.min(100,fear+(lev?-30:6)*dt));if(lev)build=Math.min(1,build+dt*.05);else build=Math.max(0,build-dt*.2);
    ag.forEach(a=>{if(a.dead){a.dead-=dt;if(a.dead<=0){a.dead=0;a.hp=3;a.x=Math.random()*W;a.y=Math.random()*H}return}
      let tg=null,bd=1e9;food.forEach(f=>{const d=Math.hypot(f.x-a.x,f.y-a.y);if(d<bd){bd=d;tg=f}});
      let ax=0,ay=0;if(tg){ax=(tg.x-a.x)/bd;ay=(tg.y-a.y)/bd}
      if(lev)ag.forEach(b=>{if(b!=a&&!b.dead){const d=Math.hypot(b.x-a.x,b.y-a.y);if(d<26&&d>0){ax-=(b.x-a.x)/d*.9;ay-=(b.y-a.y)/d*.9}}});
      a.vx=a.vx*.9+ax*.1*W*.0028*60*dt+(Math.random()-.5)*.4;a.vy=a.vy*.9+ay*.1*W*.0028*60*dt+(Math.random()-.5)*.4;
      a.x=Math.max(8,Math.min(W-8,a.x+a.vx*sp));a.y=Math.max(8,Math.min(H-8,a.y+a.vy*sp));a.cd=Math.max(0,a.cd-dt);
      if(tg&&bd<8){food.splice(food.indexOf(tg),1);cnt.harv++}});
    if(!lev)for(let i=0;i<ag.length;i++)for(let j=i+1;j<ag.length;j++){const a=ag[i],b=ag[j];if(a.dead||b.dead||a.cd||b.cd)continue;
      if(Math.hypot(a.x-b.x,a.y-b.y)<18&&Math.random()<.5){a.cd=b.cd=1.2;cnt.fight++;const l=Math.random()<.5?a:b;l.hp--;fl.push({x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:4,a:1});
        if(l.hp<=0){l.dead=3;cnt.death++}}}
    ctx.fillStyle=lev?'#26301f':'#1e2418';ctx.fillRect(0,0,W,H);
    if(build>0){ctx.globalAlpha=build;for(let i=0;i<6;i++){const x=W*(.1+i*.16),y=H*.86;ctx.fillStyle='#5a4634';ctx.fillRect(x-14,y-14,28,18);ctx.fillStyle='#8a3a2c';ctx.beginPath();ctx.moveTo(x-18,y-14);ctx.lineTo(x,y-28);ctx.lineTo(x+18,y-14);ctx.fill()}
      ctx.strokeStyle='#4f6a33';ctx.lineWidth=2;for(let r=0;r<4;r++){ctx.beginPath();ctx.moveTo(W*.04,H*.1+r*8);ctx.lineTo(W*.28,H*.1+r*8);ctx.stroke()}ctx.globalAlpha=1}
    food.forEach(f=>{ctx.fillStyle='#c2311d';ctx.beginPath();ctx.arc(f.x,f.y,4.5,0,6.28);ctx.fill();ctx.fillStyle='#4f7a39';ctx.fillRect(f.x-1,f.y-8,2,4)});
    ag.forEach(a=>{if(a.dead){ctx.globalAlpha=Math.min(1,a.dead/3)*.5;ctx.fillStyle='#555';ctx.beginPath();ctx.ellipse(a.x,a.y,7,3,0,0,6.28);ctx.fill();ctx.globalAlpha=1;return}
      ctx.fillStyle=a.c;ctx.beginPath();ctx.arc(a.x,a.y-7,4.5,0,6.28);ctx.fill();ctx.fillRect(a.x-4,a.y-3,8,10);
      if(!lev&&a.cd){ctx.strokeStyle='#ff7b62';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(a.x,a.y,11,0,6.28);ctx.stroke()}});
    fl=fl.filter(f=>(f.a-=dt*1.6)>0);fl.forEach(f=>{f.r+=dt*50;ctx.strokeStyle=`rgba(255,210,63,${f.a})`;ctx.lineWidth=3;ctx.beginPath();for(let k=0;k<8;k++){const an=k/8*6.28;ctx.moveTo(f.x+Math.cos(an)*f.r*.4,f.y+Math.sin(an)*f.r*.4);ctx.lineTo(f.x+Math.cos(an)*f.r,f.y+Math.sin(an)*f.r)}ctx.stroke()});
    if(lev){const x=W/2,y=34,g=1+Math.sin(t*2)*.03;ctx.save();ctx.translate(x,y);ctx.scale(g,g);ctx.fillStyle='#c9a230';ctx.beginPath();ctx.moveTo(-16,-6);ctx.lineTo(-10,-20);ctx.lineTo(-4,-8);ctx.lineTo(0,-22);ctx.lineTo(4,-8);ctx.lineTo(10,-20);ctx.lineTo(16,-6);ctx.fill();
      ctx.fillStyle='#3a3248';ctx.fillRect(-18,-6,36,30);for(let i=0;i<12;i++){ctx.fillStyle='#d9c79a';ctx.beginPath();ctx.arc(-13+(i%4)*8.6,0+Math.floor(i/4)*8,2.4,0,6.28);ctx.fill()}
      ctx.strokeStyle='#e6e6e6';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(22,20);ctx.lineTo(38,-18);ctx.stroke();ctx.restore();
      ctx.fillStyle='#f2eee4';ctx.font='13px "Noto Sans TC",sans-serif';ctx.textAlign='center';ctx.fillText('主權者（由眾人組成）',x,H>0?78:78)}
    el.querySelector('.m0').textContent=cnt.fight;el.querySelector('.m1').textContent=cnt.death;el.querySelector('.m2').textContent=cnt.harv;el.querySelector('.m3').textContent=Math.round(fear);});};
at('l5-5',0,'c_hobbes');

/* ================= 5-6 道德關懷圈的擴展 ================= */
css(`.zb2-mc svg{display:block;width:100%;height:auto;max-width:560px;margin:0 auto}.zb2-mc .rg{transition:opacity .8s,fill .6s,stroke .6s}.zb2-mc .lb{transition:opacity .8s}`);
const MCR=[['我',''],['家人','#7a4b3a'],['鄉里、族群','#7a5f3a'],['國家、同胞','#5f6a3a'],['全人類','#3a6a5a'],['有感受的動物','#3a5a7a'],['AI？','#5a4a7a']];
const MCS=[
{t:'由自己出發',d:'道德關懷最初出現在最親近的人之間。古代斯多葛學者希羅克勒斯用一組同心圓描述人際關係：自己、家人、親戚、同鄉、同胞，最外是全人類；他勸人把外圈的人「拉近」一點，待遠親如近親。'},
{t:'家人',d:'照顧家人幾乎是所有文化共同的起點。孔子講「仁者愛人」，也主張由親及疏、愛有差等。'},
{t:'鄉里、族群',d:'在大部分歷史中，「我們」與「他們」的界線往往就在部落或族群的邊緣：對圈外人做的事，在圈內可能是罪行。'},
{t:'國家、同胞',d:'法律與公民身份把義務擴展到素未謀面的同胞。但歷史上，奴隸、外族、婦女常被排除在完整的關懷之外。'},
{t:'全人類',d:'普世人權的理念主張，不論國籍、種族、性別，每一個人都有同等的尊嚴。1948 年的《世界人權宣言》第一條說：人人生而自由，在尊嚴和權利上一律平等。十九世紀的歷史學家萊基（W. E. H. Lecky）已把道德史描述為一個由家庭、國家、人類，最後延伸到動物的擴展過程。'},
{t:'有感受的動物',d:'邊沁說，問題不在牠們能否推理或說話，而在<b>牠們能否受苦</b>。辛格在《動物解放》（1975）把這延伸為對「物種歧視」的批評，又在《擴展的圈》（1981）中借用了萊基的意象。批評者則認為人類有特殊的道德地位，或主張不同物種應有不同程度的關懷。'},
{t:'下一圈是 AI？',d:'如果將來某些機器可能有感受，它們該不該進入圈內？困難在於：我們連怎樣判斷一部機器有沒有感受都不知道（回想第四單元的困難問題）。有人主張寧可謹慎，有人認為現在談這些言之過早。用上面的準則切換看看：不同理論會畫出不同的圈（虛線表示是否包括在內仍有爭議）。'}];
const MCC=[['只看「能否受苦」（邊沁、辛格）',[1,1,1,1,1,1,.35],'只要能受苦，就有被考慮的利益；AI 要看它是否真的有感受，現在無從確定（虛線）。'],['只看「是否理性」（康德）',[1,1,1,1,1,.35,.35],'只有理性存在者有完整的道德地位；殘忍對待動物仍然是錯的，但主要因為它敗壞人的品格（間接義務）。一部真正理性的 AI 呢？康德式理論要認真面對這個問題。'],['愛有差等（儒家）',[1,1,.8,.6,.45,.3,.15],'圈都要照顧，但由近而遠，濃淡不同。孟子說「親親而仁民，仁民而愛物」：對萬物也有愛，只是方式和程度不同。']];
AN.c_circle=el=>{let s=0,cr=-1;
  el.innerHTML=head('互動','道德關懷的圈，一直在擴大嗎？')+`<div class="zb2-mc"><svg viewBox="0 0 560 400" role="img" aria-label="道德關懷的同心圓"></svg></div>
   <div class="an-ctl"><button class="an-b" data-d="-1">← 收窄</button><span class="dg-n"></span><button class="an-b p" data-d="1">擴展 →</button></div><div class="an-cap" style="min-height:110px"></div>
   <div class="zb2-mc-c" hidden><p class="zb2-src" style="margin:6px 0">換一種準則，看看誰在圈內：</p>${tabs(MCC.map(c=>c[0]),-1)}<p class="ck-note zb2-mc-n"></p></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap'),cc=el.querySelector('.zb2-mc-c');
  const draw=()=>{const rs=[30,62,92,120,146,170,194];
    sv.innerHTML=MCR.map((_,j)=>j).reverse().map(j=>{const on=j<=s,r=rs[j],op=cr>=0?MCC[cr][1][j]:1,dash=(j==6)||(cr>=0&&op<.4&&op>0)?'7 6':'';
      return `<circle class="rg" cx="280" cy="200" r="${r}" fill="${j==0?'#c9a230':MCR[j][1]}" fill-opacity="${on?(cr>=0?op*.9:.85):0}" stroke="${on?'#f2eee4':'#3a362f'}" stroke-opacity="${on?.5:.4}" stroke-width="1.5" ${dash?`stroke-dasharray="${dash}"`:''}/>`}).join('')+
      MCR.map(([n],j)=>{const r=j?(rs[j-1]+rs[j])/2:0;return `<text class="lb" x="280" y="${j==0?205:200-r+5}" text-anchor="middle" fill="${j==0?'#14120f':'#f2eee4'}" font-size="${j==0?15:13.5}" font-weight="700" opacity="${j<=s?1:0}">${n}</text>`}).join('');
    cap.innerHTML=`<span class="an-n">第 ${s+1} / 7 圈</span><h4>${MCS[s].t}</h4><p>${MCS[s].d}</p>`;
    el.querySelector('.dg-n').textContent=`${s+1} / 7`;el.querySelector('[data-d="-1"]').disabled=s==0;el.querySelector('[data-d="1"]').disabled=s==6;
    cc.hidden=s<6;setTab(cc.querySelector('.zb2-tabs'),cr);cc.querySelector('.zb2-mc-n').innerHTML=cr>=0?MCC[cr][2]:''};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d){s=Math.max(0,Math.min(6,s+ +b.dataset.d));if(s<6)cr=-1}else if(b.closest('.zb2-tabs')){cr=+b.dataset.k}draw()});draw();};
at('l5-6',1,'c_circle');

/* ================= 6-1 必也正名乎 ================= */
AN.c_zhengming=E.dialogue({title:'《論語·子路》：必也正名乎！',boardTitle:'名不正的連鎖反應',
cast:{z:{n:'子路',c:'#5b7f4a',side:'l'},c:{id:'confucius',n:'孔子',side:'r'}},
lines:[
{w:'_',t:'背景（據傳統注解）：衛國國君衛出公輒與父親蒯聵爭奪君位，父不像父，子不像子。子路當時在衛國做官。'},
{w:'z',t:'衛君待子而為政，子將奚先？<small>衛國國君等著您去治理政事，您打算先做甚麼？</small>'},
{w:'c',t:'必也正名乎！<small>一定要先端正名分吧！</small>',b:[{id:'m',t:'正名：先端正名分',s:'good'}]},
{w:'z',t:'有是哉，子之迂也！奚其正？<small>您竟然迂腐到這個地步！為甚麼要端正名分呢？</small>',b:[{id:'m',t:'正名：先端正名分',why:'子路：太迂腐了吧？'}]},
{w:'c',t:'野哉，由也！君子於其所不知，蓋闕如也。<small>由啊，你真粗野！君子對於自己不懂的事，大概會保留存疑，不亂說。</small>'},
{w:'c',t:'名不正，則言不順；言不順，則事不成；<small>名分不正，說話就不順當合理；說話不順當，事情就辦不成；</small>',b:[{id:'1',t:'名不正',s:'broken',why:'名分與實際不符'},{id:'2',t:'→ 言不順',s:'broken',why:'說的話站不住腳'},{id:'3',t:'→ 事不成',s:'broken',why:'政事無法推行'}]},
{w:'c',t:'事不成，則禮樂不興；禮樂不興，則刑罰不中；刑罰不中，則民無所措手足。<small>事情辦不成，禮樂制度就興盛不起來；禮樂不興，刑罰就不會恰當；刑罰不恰當，百姓就連手腳都不知道放在哪裏好。</small>',b:[{id:'4',t:'→ 禮樂不興',s:'broken',why:'社會秩序失去根基'},{id:'5',t:'→ 刑罰不中',s:'broken',why:'賞罰失去標準'},{id:'6',t:'→ 民無所措手足',s:'broken',why:'百姓無所適從'}]},
{w:'c',t:'故君子名之必可言也，言之必可行也。君子於其言，無所苟而已矣。<small>所以君子定下一個名分，一定要說得通；說得通，就一定行得通。君子對於自己的言論，絕不苟且馬虎。</small>',b:[{id:'g',t:'名之必可言，言之必可行',s:'good',why:'由名到言到行，環環相扣'}]},
{w:'_',t:'正名不是咬文嚼字。「君君，臣臣，父父，子子」（《論語·顏淵》）：君要像君，父要像父。一個名分帶著相應的責任；名實相符，言語和制度才有依據。'},
{w:'_',t:'想一想：今天當一個機構的名稱與實際做的事不符（例如叫「獨立調查」卻不獨立），會不會也出現「言不順，則事不成」？'}]});
at('l6-1',3,'c_zhengming');

/* ================= 6-2 孟告之辯三回合 ================= */
css(`.zb2-gz .pic{position:relative}.zb2-gz svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.zb2-gz .sp{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
.zb2-gz .who{font:700 14px "Noto Sans TC",sans-serif;color:#a8a294;margin-bottom:2px}.zb2-gz .who b{color:#ffd23f}
@media(max-width:700px){.zb2-gz .sp{grid-template-columns:minmax(0,1fr)}}
.zb2-gz .flow{stroke-dasharray:10 8;animation:zb2fl 0.8s linear infinite}@keyframes zb2fl{to{stroke-dashoffset:-18}}
.zb2-gz .fade{transition:opacity .7s}.zb2-gz .splash{animation:zb2sp 1.2s ease-out infinite}@keyframes zb2sp{0%{translate:0 20px;opacity:0}40%{opacity:1}100%{translate:0 -10px;opacity:0}}`);
const GZ=[
{n:'第一回合：杞柳與桮棬',g:'告子曰：「性，猶杞柳也；義，猶桮棬也。以人性為仁義，猶以杞柳為桮棬。」',gb:'人的本性好比杞柳，義好比杯盤。用人的本性去成就仁義，就像用杞柳做成杯盤。（桮棬：杯盤一類的木器）',
 m:'孟子曰：「子能順杞柳之性而以為桮棬乎？將戕賊杞柳而後以為桮棬也？如將戕賊杞柳而以為桮棬，則亦將戕賊人以為仁義與？率天下之人而禍仁義者，必子之言夫！」',mb:'你是順著杞柳的本性做成杯盤，還是要先砍削損傷杞柳，才做成杯盤？如果要損傷杞柳才能做成杯盤，難道也要損傷人才能成就仁義嗎？帶領天下人去禍害仁義的，一定是你這種說法！（戕賊：傷害）',
 b:[['看告子的比喻','0'],['看孟子的追問','1']],
 a:['<b>告子：</b>道德是後天加工的成品，本性只是原材料，本身無所謂仁義。','<b>孟子的回應是一種歸謬：</b>如果成就仁義必須「傷害」人性，人們就會把仁義看成禍害，避之則吉。<b>但留意：</b>荀子正會欣然接受告子的比喻：道德的確要矯正本性，所以叫「化性起偽」。孟子的追問，攻擊的是比喻的後果，而不是證明人性本善。']},
{n:'第二回合：湍水',g:'告子曰：「性猶湍水也，決諸東方則東流，決諸西方則西流。人性之無分於善不善也，猶水之無分於東西也。」',gb:'人性好比急流的水，在東邊開缺口就向東流，在西邊開缺口就向西流。人性沒有善與不善之分，就像水沒有東與西之分。',
 m:'孟子曰：「水信無分於東西，無分於上下乎？人性之善也，猶水之就下也。人無有不善，水無有不下。今夫水，搏而躍之，可使過顙；激而行之，可使在山。是豈水之性哉？其勢則然也。人之可使為不善，其性亦猶是也。」',mb:'水確實不分東西，難道也不分上下嗎？人性向善，就像水向下流。人沒有不善的，水沒有不向下流的。拍打水使它濺起，可以高過額頭；堵截水使它倒流，可以引上山崗。這難道是水的本性嗎？是形勢使它這樣。人可以被迫做壞事，他的本性也是這樣被扭曲的。（顙：額頭）',
 b:[['決諸東方','e'],['決諸西方','w'],['孟子：水之就下','d'],['搏而躍之','s']],
 a:['<b>告子：</b>水往哪裏流，取決於在哪裏開缺口；人變好變壞，取決於環境。','<b>告子：</b>換一邊開缺口，水就換一個方向。','<b>孟子：</b>接受同一個比喻，卻指出水在「上下」這個方向上有固定的傾向。人性向善，就像水向下。','<b>孟子：</b>水可以被拍得濺過額頭，但那是外力（勢），不是本性。人做壞事也是被環境所迫。<br><b>評估：</b>雙方用同一比喻得出相反結論。關鍵在於：「向下」與「向善」的相似真的成立嗎？批評者會說，孟子只是換了比喻的另一個面向，並未證明人性真的向善。']},
{n:'第三回合：生之謂性',g:'告子曰：「生之謂性。」',gb:'天生具有的就叫做性。',
 m:'孟子曰：「生之謂性也，猶白之謂白與？」曰：「然。」「白羽之白也，猶白雪之白；白雪之白，猶白玉之白與？」曰：「然。」「然則犬之性，猶牛之性；牛之性，猶人之性與？」',mb:'孟子問：天生的叫做性，就像凡是白的都叫做白嗎？告子說：是的。孟子問：白羽毛的白，就像白雪的白；白雪的白，就像白玉的白嗎？告子說：是的。孟子問：那麼，狗的性就像牛的性，牛的性就像人的性嗎？',
 b:[['白羽、白雪、白玉','0'],['犬、牛、人','1']],
 a:['<b>告子同意：</b>不同東西的「白」是同一種白。按「生之謂性」，性也只是一切生物與生俱來的東西。','<b>孟子的歸謬：</b>如果性只是「天生的」，那麼狗、牛、人的性就沒有分別了，這顯然荒謬。孟子的意思是：人之所以為人，不在於與禽獸共有的食色本能，而在於人獨有的「四端」。原文沒有記下告子對最後一問的回答。']}];
AN.c_gaozi=el=>{let r=0,st={};
  el.innerHTML=head('辯論','孟告之辯：同一個比喻，兩個結論')+tabs(GZ.map(g=>g.n),0)+`<div class="zb2-gz"><div class="pic"></div><div class="zb2-btns"></div><div class="sp"><div class="zb2-q gq"></div><div class="zb2-q mq"></div></div><div class="an-cap" style="min-height:90px" aria-live="polite"></div><p class="zb2-src">原文見《孟子·告子上》；白話為本站翻譯。</p></div>`;
  const pic=el.querySelector('.pic'),bt=el.querySelector('.zb2-btns'),cap=el.querySelector('.an-cap');
  const willow=s=>`<svg viewBox="0 0 640 230" role="img" aria-label="杞柳與杯盤"><rect width="640" height="230" fill="#1c1915"/><path d="M0,200 L640,200" stroke="#3a3128" stroke-width="30"/>
    <g><path d="M150,200 Q146,140 152,90" stroke="#6b4a33" stroke-width="12" fill="none"/>${Array.from({length:9},(_,k)=>{const x=110+k*10;return `<path d="M152,90 Q${x-10},${70} ${x-20+k*2},${150+((k*7)%20)}" stroke="#7fae5a" stroke-width="3" fill="none" opacity="${s=='1'?.35:1}"/>`}).join('')}
    ${s=='1'?'<g stroke="#ff7b62" stroke-width="5" stroke-linecap="round"><path d="M120,100 l30,30 M150,100 l-30,30"/><path d="M170,120 l26,26 M196,120 l-26,26"/></g><text x="155" y="64" text-anchor="middle" fill="#ff9b86" font-size="15" font-weight="700">戕賊：要先砍削傷害</text>':'<text x="155" y="64" text-anchor="middle" fill="#a8a294" font-size="14">杞柳（人性）</text>'}</g>
    <path d="M250,140 L380,140" stroke="#ffd23f" stroke-width="3" stroke-dasharray="${s=='1'?'0':'6 6'}" class="${s=='1'?'':'flow'}"/><path d="M380,140 l-12,-7 v14Z" fill="#ffd23f"/><text x="315" y="128" text-anchor="middle" fill="#ffd23f" font-size="14">${s=='1'?'順其性？':'加工'}</text>
    <g transform="translate(470,150)">${[0,1,2].map(k=>`<g transform="translate(${k*58-58},${k==1?-18:0})"><path d="M-24,-10 Q-22,22 0,24 Q22,22 24,-10Z" fill="#a8743f" stroke="#6b4a33" stroke-width="2"/><ellipse cx="0" cy="-10" rx="24" ry="6" fill="#c08a52" stroke="#6b4a33" stroke-width="2"/></g>`).join('')}<text x="0" y="56" text-anchor="middle" fill="#a8a294" font-size="14">桮棬（仁義）</text></g></svg>`;
  const water=s=>`<svg viewBox="0 0 640 240" role="img" aria-label="湍水"><rect width="640" height="240" fill="#1c1915"/>
    <path d="M120,60 L520,60 L520,200 L120,200Z" fill="${s=='d'||s=='s'?'#3a3128':'#2a2520'}"/>
    <ellipse cx="320" cy="100" rx="70" ry="26" fill="#2f5d8a"/><text x="320" y="106" text-anchor="middle" fill="#cfe8ff" font-size="14">湍水</text>
    <text x="40" y="110" fill="#a8a294" font-size="14">西</text><text x="584" y="110" fill="#a8a294" font-size="14">東</text>
    <path d="M250,100 L80,100" stroke="#7fb0e6" stroke-width="${s=='w'?10:3}" opacity="${s=='w'?1:.2}" class="${s=='w'?'flow':''}"/><path d="M390,100 L560,100" stroke="#7fb0e6" stroke-width="${s=='e'?10:3}" opacity="${s=='e'?1:.2}" class="${s=='e'?'flow':''}"/>
    ${s=='d'?'<path d="M320,126 Q330,170 300,230" stroke="#7fb0e6" stroke-width="10" fill="none" class="flow"/><text x="350" y="200" fill="#7fd49a" font-size="15" font-weight="700">水之就下：本性的方向</text><text x="120" y="40" fill="#ffd23f" font-size="14">東西不定，上下卻有定向</text>':''}
    ${s=='s'?`<g transform="translate(220,200)"><circle cx="0" cy="-70" r="11" fill="#e0b48c"/><path d="M-12,-58 Q0,-62 12,-58 L14,-20 L-14,-20Z" fill="#5a4a3a"/><path d="M12,-50 L40,-30" stroke="#e0b48c" stroke-width="5" stroke-linecap="round"/></g><g class="splash">${[0,1,2,3,4].map(k=>`<circle cx="${262+k*12}" cy="${120-k%2*16}" r="5" fill="#7fb0e6"/>`).join('')}</g><path d="M200,128 L360,128" stroke="#ffd23f" stroke-dasharray="4 4"/><text x="370" y="132" fill="#ffd23f" font-size="13.5">過顙（高過額頭）</text><text x="370" y="170" fill="#ff9b86" font-size="14" font-weight="700">其勢則然：是外力，不是本性</text>`:''}
    ${s=='e'||s=='w'?`<text x="320" y="170" text-anchor="middle" fill="#ffd23f" font-size="15">決諸${s=='e'?'東':'西'}方則${s=='e'?'東':'西'}流：方向由缺口決定</text>`:''}</svg>`;
  const white=s=>{const items=s=='1'?[['犬','dog'],['牛','ox'],['人','man']]:[['白羽','f'],['白雪','sn'],['白玉','j']];
    const ic={f:'<path d="M-6,22 Q-20,-10 6,-26 Q16,0 -6,22Z" fill="#f2eee4"/><path d="M-6,22 L4,-18" stroke="#bbb" stroke-width="1.5"/>',sn:Array.from({length:6},(_,k)=>`<path d="M0,0 L${Math.cos(k*1.047)*24},${Math.sin(k*1.047)*24}" stroke="#f2eee4" stroke-width="3"/>`).join('')+'<circle r="5" fill="#f2eee4"/>',j:'<path d="M-22,0 L0,-22 L22,0 L0,22Z" fill="#e8f0e6" stroke="#bcd0b8" stroke-width="2"/><circle r="6" fill="#1c1915"/>',
      dog:'<ellipse cx="0" cy="4" rx="22" ry="11" fill="#b08a5a"/><circle cx="22" cy="-8" r="9" fill="#b08a5a"/><path d="M26,-14 l6,-8 l2,10Z" fill="#8a6a3a"/><path d="M-14,12 v12 M14,12 v12" stroke="#b08a5a" stroke-width="4"/>',ox:'<ellipse cx="0" cy="4" rx="26" ry="14" fill="#6a5a4a"/><circle cx="26" cy="-6" r="10" fill="#6a5a4a"/><path d="M22,-14 q-6,-10 2,-12 M30,-14 q6,-10 -2,-12" stroke="#e6dcc0" stroke-width="2.5" fill="none"/><path d="M-16,14 v12 M16,14 v12" stroke="#6a5a4a" stroke-width="5"/>',man:'<circle cx="0" cy="-16" r="9" fill="#e0b48c"/><path d="M-10,-6 Q0,-10 10,-6 L12,22 L-12,22Z" fill="#33465a"/>'};
    return `<svg viewBox="0 0 640 220" role="img" aria-label="${s=='1'?'犬牛人之性':'白羽白雪白玉'}"><rect width="640" height="220" fill="#1c1915"/>${items.map(([t,k],j)=>`<g transform="translate(${140+j*180},96)"><circle r="44" fill="#26221d"/>${ic[k]}<text y="74" text-anchor="middle" fill="#f2eee4" font-size="15" font-weight="700">${t}${s=='1'?'之性':'之白'}</text></g>`).join('')}
     ${[0,1].map(j=>`<text x="${230+j*180}" y="106" text-anchor="middle" font-size="30" font-weight="900" fill="${s=='1'?'#ff7b62':'#7fd49a'}">${s=='1'?'≠ ?':'＝'}</text>`).join('')}
     <text x="320" y="210" text-anchor="middle" fill="${s=='1'?'#ff9b86':'#7fd49a'}" font-size="14">${s=='1'?'若「生之謂性」，牠們的性就沒有分別？':'告子：「然。」同樣是白'}</text></svg>`};
  const draw=()=>{const g=GZ[r];setTab(el.querySelector('.zb2-tabs'),r);const s=st[r]??g.b[0][1];
    pic.innerHTML=r==0?willow(s):r==1?water(s):white(s);
    bt.innerHTML=g.b.map(([t,v])=>`<button class="an-b ${v==s?'p':''}" data-s="${v}">${t}</button>`).join('');
    el.querySelector('.gq').innerHTML=`<div class="who"><b>告子</b></div>${g.g}<small>${g.gb}</small>`;el.querySelector('.mq').innerHTML=`<div class="who"><b>孟子</b></div>${g.m}<small>${g.mb}</small>`;
    cap.innerHTML='<p>'+g.a[g.b.findIndex(x=>x[1]==s)]+'</p>'};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.closest('.zb2-tabs'))r=+b.dataset.k;else if(b.dataset.s!=null)st[r]=b.dataset.s;else return;draw()});draw();};
at('l6-2',2,'c_gaozi');

/* ================= 6-3 水滴石穿：柔弱勝剛強 ================= */
css(`.zb2-wd svg{display:block;width:100%;height:auto;border-radius:12px;background:#151a1f}`);
AN.c_water=el=>{let mode=0,drops=0,sp=1,y=0,rip=[],flow=0;
  el.innerHTML=head('動畫','天下莫柔弱於水')+tabs(['水滴石穿','水往低處流'],0)+`<div class="zb2-wd"><svg viewBox="0 0 640 280" role="img" aria-label="水滴與石頭"></svg></div>
   <div class="an-ctl zb2-wd-c" style="justify-content:flex-start"><span style="color:#a8a294;font-size:14px">時間：</span><button class="an-b p" data-sp="1">正常速度</button><button class="an-b" data-sp="20">快進</button><button class="an-b" data-sp="100">極速快進</button><button class="an-b" data-re>重來</button></div>
   <div class="zb2-q zb2-wd-q"></div><div class="an-cap" style="min-height:90px"></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap'),q=el.querySelector('.zb2-wd-q'),ctl=el.querySelector('.zb2-wd-c');
  const Q=['天下莫柔弱於水，而攻堅強者莫之能勝，其無以易之。弱之勝強，柔之勝剛，天下莫不知，莫能行。<small>天下沒有比水更柔弱的東西，但攻擊堅強的東西，沒有甚麼能勝過水，因為沒有東西能代替它。弱勝強，柔勝剛，天下沒有人不知道，卻沒有人能實行。</small><span class="zb2-src" style="display:block">《道德經》第七十八章（王弼本；河上公本作「以其無以易之」）</span>',
   '上善若水。水善利萬物而不爭，處眾人之所惡，故幾於道。<small>最高的善就像水。水善於滋養萬物而不與萬物相爭，停留在眾人都厭惡的低處，所以接近於道。</small><span class="zb2-src" style="display:block">《道德經》第八章</span>'];
  const CAP=['<p>一滴水打在石上，似乎毫無作用；但持之以恆，堅硬的石頭也會被滴穿。按上面的按鈕快進時間，看看石頭的變化。老子的「柔弱」不是軟弱無力，而是<b>不爭、持久、不可代替</b>：剛強的東西一擊不中就會折斷，柔弱的東西卻能長久地起作用。（成語「水滴石穿」見於宋代羅大經《鶴林玉露》，不是《道德經》原文，但正好說明這種道理。）</p>',
   '<p>水總是流向最低的地方，那是眾人都不想去的位置；但正因如此，江海成為百川匯聚之處。《道德經》第六十六章說：「江海所以能為百谷王者，以其善下之。」在政治和人生上，老子主張謙下、不爭：最能容納的，往往不是站得最高的。<b>批評：</b>這種處下不爭的智慧，在面對不義時會否變成消極退讓？</p>'];
  const rock=d=>{const dd=Math.min(46,d);return `<path d="M120,280 L120,${200} Q${160},${196} ${200-dd*.9-10},200 Q${210},${200+dd} ${220+dd*.9+10},200 Q${300},196 ${360},${204} L360,280Z" fill="#6a6560"/><path d="M120,280 L120,200 L360,204 L360,280Z" fill="none"/><path d="M140,230 l30,8 M290,240 l40,-6 M180,262 l50,4" stroke="#55504a" stroke-width="2"/>`};
  const scene0=()=>{const d=Math.sqrt(drops)*.6;return `<rect width="640" height="280" fill="#151a1f"/><path d="M0,0 L380,0 L380,40 Q300,50 230,46 L212,58 L200,48 Q120,50 0,44Z" fill="#3a3530"/>
     ${rock(d)}<circle cx="210" cy="${64+y}" r="${5}" fill="#9cc8ee" opacity="${y<140?1:0}"/>${rip.map(r=>`<ellipse cx="210" cy="${200+Math.min(46,d)*.6}" rx="${r.r}" ry="${r.r*.3}" fill="none" stroke="#9cc8ee" opacity="${r.a}"/>`).join('')}
     <g transform="translate(420,70)"><text fill="#f2eee4" font-size="17" font-weight="700">已滴下：${drops.toLocaleString()} 滴</text><text y="28" fill="#a8a294" font-size="14">真實世界要以年計（此為示意）</text>
     <text y="62" fill="#a8a294" font-size="14">石頭凹陷：${Math.min(46,d).toFixed(1)}</text><rect y="72" width="160" height="10" rx="5" fill="#26221d"/><rect y="72" width="${Math.min(46,d)/46*160}" height="10" rx="5" fill="#9cc8ee"/>${d>=46?'<text y="110" fill="#7fd49a" font-size="15" font-weight="700">滴穿了。</text>':''}</g>`};
  const scene1=()=>`<rect width="640" height="280" fill="#151a1f"/><path d="M0,40 L120,40 Q220,60 300,140 Q360,200 640,210 L640,280 L0,280Z" fill="#3a3530"/><path d="M0,0 L640,0 L640,40 L0,40Z" fill="#1a2028"/>
     ${[[160,70],[250,112],[330,170]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="26" ry="14" fill="#6a6560"/>`).join('')}
     <path d="M0,46 Q120,46 180,82 Q220,92 236,124 Q270,140 300,160 Q340,196 420,214 Q500,226 640,226" stroke="#7fb0e6" stroke-width="7" fill="none" stroke-dasharray="14 10" stroke-dashoffset="${-flow}"/>
     <ellipse cx="560" cy="240" rx="${60+Math.min(40,flow/40)}" ry="16" fill="#2f5d8a"/><text x="560" y="272" text-anchor="middle" fill="#cfe8ff" font-size="14">江海：百谷匯聚之處</text>
     <text x="20" y="30" fill="#a8a294" font-size="14">高處</text><text x="460" y="190" fill="#a8a294" font-size="14">眾人之所惡的低處</text><text x="180" y="200" fill="#ffd23f" font-size="14">繞過石頭，不與之爭</text>`;
  const show=()=>{setTab(el.querySelector('.zb2-tabs'),mode);q.innerHTML=Q[mode];cap.innerHTML=CAP[mode];ctl.style.visibility=mode?'hidden':'visible';ctl.querySelectorAll('[data-sp]').forEach(b=>b.classList.toggle('p',+b.dataset.sp==sp))};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.closest('.zb2-tabs'))mode=+b.dataset.k;else if(b.dataset.sp)sp=+b.dataset.sp;else if(b.hasAttribute('data-re')){drops=0;y=0;sp=1}show()});show();
  if(reduce()){drops=4000;sv.innerHTML=scene0()}
  loop(el,dt=>{if(reduce()){sv.innerHTML=mode?scene1():scene0();return}
    if(mode==0){if(sp==1){y+=dt*260;if(y>140){y=0;drops++;rip.push({r:4,a:1})}}else{drops+=Math.round(sp*dt*30);y=(y+dt*500)%140;if(Math.random()<.3)rip.push({r:4,a:1})}
      if(Math.sqrt(drops)*.6>=46)sp=1;rip=rip.filter(r=>(r.a-=dt*1.5)>0);rip.forEach(r=>r.r+=dt*40);sv.innerHTML=scene0()}
    else{flow+=dt*40;sv.innerHTML=scene1()}});};
at('l6-3',1,'c_water');

/* ================= 6-4 守株待兔 ================= */
css(`.zb2-sz svg{display:block;width:100%;height:auto;border-radius:12px}
.zb2-sz .rab{transition:translate 1.1s cubic-bezier(.5,0,.8,.6)}.zb2-sz .rb{transform-box:fill-box;transform-origin:center;transition:rotate .4s 1.05s}.zb2-sz .sky{transition:fill 1s}
.zb2-sz .cyc{animation:zb2cyc 4s linear infinite;transform-origin:320px 240px}@keyframes zb2cyc{to{rotate:360deg}}
.zb2-sz .weed{transition:scale 1.2s;transform-box:fill-box;transform-origin:50% 100%}.zb2-sz .lau{animation:zb2lau .6s ease-in-out infinite alternate}@keyframes zb2lau{to{translate:0 -4px}}`);
const SZQ=['宋人有耕者，','田中有株，','兔走觸株，折頸而死，','因釋其耒而守株，','冀復得兔，','兔不可復得，','而身為宋國笑。','今欲以先王之政，治當世之民，皆守株之類也。'];
const SZS=[
{t:'宋人有耕者，田中有株',h:[0,1],d:'宋國有一個農夫在耕田，田中有一截樹樁。（株：露出地面的樹樁）'},
{t:'兔走觸株，折頸而死',h:[2],d:'一隻兔子奔跑時撞上樹樁，折斷頸項死了。農夫白白得到一隻兔。'},
{t:'因釋其耒而守株，冀復得兔',h:[3,4],d:'於是他放下手中的農具，守在樹樁旁邊，希望再撿到兔子。日出日落，一天又一天。（釋：放下；耒：翻土的農具；冀：希望）'},
{t:'兔不可復得，而身為宋國笑',h:[5,6],d:'兔子再也沒有出現，田地荒廢，他自己成了宋國人的笑柄。'},
{t:'今欲以先王之政，治當世之民',h:[7],d:'韓非的寓意：現在想用古代先王的政治方法，去治理今天的百姓，都是守株待兔一類的做法。他指出古今環境不同：古時人少而財物有餘，今天「人民眾而貨財寡」，所以人們相爭。世道不同，事情就不同，治理的方法也要跟著改變。',m:'韓非這裏針對的是儒家、墨家稱頌堯舜、主張效法先王的德治。你同意嗎？一個政治理想，會否因為「古老」就一定過時？'}];
AN.c_shouzhu=el=>{stepper(el,'守株待兔（《韓非子·五蠹》）',SZS,(stage,i)=>{
  if(!stage.firstChild){stage.innerHTML=`<div class="zb2-sz"><svg viewBox="0 0 640 260" role="img" aria-label="守株待兔"><rect class="sky" width="640" height="260" fill="#4a6a8a"/>
    <g class="cyc" opacity="0"><circle cx="320" cy="40" r="18" fill="#ffd860"/><circle cx="320" cy="440" r="14" fill="#e6e6f0"/></g>
    <path d="M0,170 L640,170 L640,260 L0,260Z" fill="#6a5a3a"/>${Array.from({length:9},(_,k)=>`<path d="M${k*76},176 L${k*76+120},256" stroke="#5a4a2e" stroke-width="3"/>`).join('')}
    <g class="crops">${Array.from({length:14},(_,k)=>`<path d="M${30+k*44},200 l-4,-18 M${30+k*44},200 l4,-16" stroke="#7fae5a" stroke-width="3"/>`).join('')}</g>
    <g class="weeds">${Array.from({length:22},(_,k)=>`<path class="weed" d="M${10+k*29},${232-(k%3)*10} q-6,-30 2,-50 q4,24 6,50Z" fill="#4f6a2a" style="scale:1 0"/>`).join('')}</g>
    <g transform="translate(380,186)"><path d="M-22,0 L-18,-30 L18,-30 L22,0Z" fill="#7a5a3a"/><ellipse cx="0" cy="-30" rx="18" ry="6" fill="#c8a070"/><path d="M-10,-30 a10,4 0 0 0 20,0" stroke="#7a5a3a" fill="none"/><text x="0" y="28" text-anchor="middle" fill="#f2eee4" font-size="13">株</text></g>
    <g class="rab" style="translate:300px 0"><g transform="translate(360,176)"><g class="rb"><ellipse cx="0" cy="0" rx="14" ry="9" fill="#d8ccb8"/><circle cx="-12" cy="-6" r="7" fill="#d8ccb8"/><path d="M-14,-12 l-4,-16 l5,2 Z M-9,-12 l0,-16 l4,3Z" fill="#d8ccb8"/><circle cx="14" cy="-2" r="4" fill="#fff"/></g></g></g>
    <g class="far"><g class="far-w" transform="translate(180,180)"><circle cx="0" cy="-64" r="11" fill="#e0b48c"/><path d="M-14,-70 Q0,-84 14,-70Z" fill="#c8a860"/><path d="M-12,-52 Q0,-56 12,-52 L14,-18 L-14,-18Z" fill="#8a6a4a"/><path d="M-6,-18 L-8,0 M6,-18 L8,0" stroke="#8a6a4a" stroke-width="6" stroke-linecap="round"/><g class="lei"><path d="M10,-44 L44,6" stroke="#6b4a33" stroke-width="4"/><path d="M44,6 l6,-2 l-2,10 Z" fill="#888"/></g></g>
      <g class="far-s" opacity="0" transform="translate(330,190)"><circle cx="0" cy="-44" r="11" fill="#e0b48c"/><path d="M-14,-50 Q0,-64 14,-50Z" fill="#c8a860"/><path d="M-12,-32 Q0,-36 12,-32 L16,-6 L-16,-6Z" fill="#8a6a4a"/><path d="M-14,-6 L14,-6" stroke="#8a6a4a" stroke-width="8"/><path d="M0,-40 l3,2" stroke="#3a2a1e"/></g>
      <g class="lei2" opacity="0"><path d="M120,200 L176,192" stroke="#6b4a33" stroke-width="4"/></g></g>
    <g class="laugh" opacity="0">${[540,580,612].map((x,k)=>`<g class="lau" style="animation-delay:${k*.15}s"><g transform="translate(${x},170)"><circle cx="0" cy="-40" r="9" fill="#e0b48c"/><path d="M-9,-30 Q0,-34 9,-30 L10,0 L-10,0Z" fill="${['#7a4b8c','#2f5d8a','#8a3a2c'][k]}"/></g></g>`).join('')}<text x="566" y="104" text-anchor="middle" fill="#ffd23f" font-size="16" font-weight="700">哈哈哈</text></g>
    <g class="era" opacity="0"><rect width="640" height="260" fill="#14120f" opacity=".92"/>
     <g transform="translate(160,0)"><text x="0" y="40" text-anchor="middle" fill="#f2eee4" font-size="17" font-weight="700">先王之世</text><text x="0" y="62" text-anchor="middle" fill="#a8a294" font-size="13.5">人少，財物有餘</text>${[[-40,140],[0,140],[40,140]].map(([x,y])=>`<g transform="translate(${x},${y})"><circle cy="-30" r="8" fill="#e0b48c"/><path d="M-8,-22 L8,-22 L9,0 L-9,0Z" fill="#8a6a4a"/></g>`).join('')}${Array.from({length:12},(_,k)=>`<circle cx="${-60+(k%6)*24}" cy="${180+Math.floor(k/6)*20}" r="7" fill="#c2311d"/>`).join('')}</g>
     <g transform="translate(480,0)"><text x="0" y="40" text-anchor="middle" fill="#f2eee4" font-size="17" font-weight="700">當世</text><text x="0" y="62" text-anchor="middle" fill="#a8a294" font-size="13.5">人民眾而貨財寡</text>${Array.from({length:12},(_,k)=>`<g transform="translate(${-88+(k%6)*35},${120+Math.floor(k/6)*34})"><circle cy="-22" r="7" fill="#e0b48c"/><path d="M-7,-15 L7,-15 L8,2 L-8,2Z" fill="#8a6a4a"/></g>`).join('')}${[0,1].map(k=>`<circle cx="${-12+k*24}" cy="210" r="7" fill="#c2311d"/>`).join('')}</g>
     <path d="M320,80 L320,230" stroke="#4a463e" stroke-dasharray="5 5"/><text x="320" y="252" text-anchor="middle" fill="#ffd23f" font-size="14">世異則事異：用舊方法治新世界，就是守株</text></g></svg></div>
    <div class="zb2-q zb2-sz-q"></div><p class="zb2-src">原文據香港教育局建議篇章；《韓非子》另有版本作「宋人有耕田者」。</p>`}
  const g=s=>stage.querySelector(s),R=reduce();
  g('.rab').style.transition=R?'none':'';g('.rab').style.translate=i>=1?'0 0':'300px 0';g('.rab').style.rotate='0deg';g('.rb').style.rotate=i>=1?'160deg':'0deg';g('.rb').style.transition=R?'none':'';
  g('.far-w').setAttribute('opacity',i<=1?1:0);g('.far-s').setAttribute('opacity',i>=2?1:0);g('.lei2').setAttribute('opacity',i>=2?1:0);
  g('.cyc').setAttribute('opacity',i==2||i==3?1:0);g('.cyc').style.animationPlayState=R?'paused':'running';
  g('.sky').setAttribute('fill',i==2?'#2a3a5a':i==3?'#5a5a6a':'#4a6a8a');g('.crops').setAttribute('opacity',i>=3?.2:1);
  stage.querySelectorAll('.weed').forEach(w=>w.style.scale=i>=3?'1 1':i==2?'1 .35':'1 0');
  g('.laugh').setAttribute('opacity',i==3?1:0);g('.era').setAttribute('opacity',i==4?1:0);
  g('.rab').setAttribute('opacity',i==0?0:i>=3?0:1);
  g('.zb2-sz-q').innerHTML=SZQ.map((s,k)=>SZS[i].h.includes(k)?`<mark>${s}</mark>`:s).join('');})(0);};
at('l6-4',2,'c_shouzhu');

/* ================= 6-5 神秀與惠能 ================= */
css(`.zb2-mr{position:relative;border-radius:12px;overflow:hidden;background:#1a1712;height:clamp(240px,36vw,320px)}.zb2-mr canvas{position:absolute;inset:0;width:100%;height:100%}
.zb2-mr-v{display:grid;grid-template-columns:1fr 1fr;gap:10px}.zb2-mr-v .zb2-q{margin:10px 0 0;transition:border-color .5s,opacity .5s;opacity:.55}.zb2-mr-v .zb2-q.on{opacity:1;border-left-color:#ff9b86}
.zb2-mr-v .who{font:700 14px "Noto Sans TC",sans-serif;color:#ffd23f}
@media(max-width:640px){.zb2-mr-v{grid-template-columns:minmax(0,1fr)}}`);
AN.c_mirror=el=>{let mode=0,dust=[],stuck=[],wipe=-1,fade=1,W=0,H=0,t=0;
  el.innerHTML=head('互動','時時勤拂拭，還是本來無一物？')+`<div class="zb2-mr"><canvas role="img" aria-label="明鏡台與塵埃"></canvas></div>
   <div class="an-ctl" style="justify-content:flex-start"><button class="an-b" data-m="1">神秀：時時勤拂拭</button><button class="an-b" data-m="2">惠能：本來無一物</button><button class="an-b" data-m="0">重新開始</button></div>
   <div class="zb2-mr-v"><div class="zb2-q" data-v="1"><div class="who">神秀</div>身是菩提樹，心如明鏡台，時時勤拂拭，勿使惹塵埃。<small>身體就像覺悟之樹，心就像明亮的鏡台；要時時勤加拂拭，不讓它沾上塵埃。</small></div>
   <div class="zb2-q" data-v="2"><div class="who">惠能</div>菩提本無樹，明鏡亦非台。本來無一物，何處惹塵埃。<small>覺悟本來沒有樹，明鏡也不是台。本來就沒有一物，塵埃可以沾在哪裏？</small></div></div>
   <div class="an-cap" style="min-height:100px"></div><p class="zb2-src">偈語據通行的宗寶本《六祖壇經》；較早的敦煌本中，惠能偈第三句作「佛性常清淨」。故事是否史實，學者有不同意見。</p>`;
  const cv=el.querySelector('canvas'),ctx=cv.getContext('2d'),cap=el.querySelector('.an-cap');
  const CAP=['<p>塵埃不停落下，鏡面漸漸蒙上一層灰，照不清楚了。塵埃象徵煩惱、妄念和慾望；明鏡象徵本來清淨的心。這是五祖弘忍要弟子寫偈、表達自己見解時的題目。</p>',
    '<p><b>神秀的漸修：</b>心本來像明鏡，但會被塵埃沾污，所以要時時勤力拂拭，一點一點去除煩惱。這很合常識，也很踏實。但留意：你一停手，灰塵又會積起來。修行變成一場永無止境的打掃，而且仍然預設了一個「要保護的鏡」和「要對付的塵」。</p>',
    '<p><b>惠能的頓悟：</b>如果鏡和台本來就不是實有的東西，塵埃又能落在哪裏？問題不是把鏡擦乾淨，而是看破「有一面鏡要擦」這個執著本身。這呼應上一節龍樹的「空」。據《壇經》記載，五祖因此把衣缽傳給了惠能。</p><p><b>平衡地看：</b>後來禪宗有「南頓北漸」之分。也有人指出，頓悟之後仍需修行，兩者未必互相排斥。</p>'];
  const show=()=>{el.querySelectorAll('[data-v]').forEach(v=>v.classList.toggle('on',+v.dataset.v==mode));cap.innerHTML=CAP[mode]};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=+b.dataset.m;
    if(m==1){mode=1;wipe=0;fade=1}else if(m==2){mode=2}else{mode=0;stuck=[];dust=[];fade=1;wipe=-1}show()});show();
  const R=reduce();if(R)for(let i=0;i<160;i++)stuck.push({u:Math.random()*2-1,v:Math.random()*2-1});
  loop(el,dt=>{if(!W||cv.width<2){[W,H]=fitCanvas(cv,ctx);if(!W)return}t+=dt;const cx=W/2,cy=H*.42,rx=Math.min(W*.18,110),ry=rx*1.05;
    if(mode==2)fade=Math.max(0,fade-dt*.6);
    if(!R&&Math.random()<dt*28)dust.push({x:cx+(Math.random()-.5)*W*.7,y:-5,vx:(Math.random()-.5)*8,vy:20+Math.random()*25});
    ctx.fillStyle='#1a1712';ctx.fillRect(0,0,W,H);
    const gr=ctx.createRadialGradient(cx,cy,10,cx,cy,W*.6);gr.addColorStop(0,'#2a241a');gr.addColorStop(1,'#1a1712');ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#2a2218';ctx.fillRect(0,H*.9,W,H*.1);
    ctx.globalAlpha=fade;
    ctx.fillStyle='#5a4028';ctx.fillRect(cx-8,cy+ry,16,H*.9-cy-ry);ctx.fillRect(cx-rx*.8,H*.88,rx*1.6,10);
    ctx.fillStyle='#8a6a3a';ctx.beginPath();ctx.ellipse(cx,cy,rx+10,ry+10,0,0,6.28);ctx.fill();
    const mg=ctx.createLinearGradient(cx-rx,cy-ry,cx+rx,cy+ry);mg.addColorStop(0,'#e8f0f4');mg.addColorStop(.5,'#9fb4c0');mg.addColorStop(1,'#dfe8ec');ctx.fillStyle=mg;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,6.28);ctx.fill();
    ctx.fillStyle='rgba(255,250,220,.9)';ctx.beginPath();ctx.arc(cx+rx*.25,cy-ry*.3,rx*.18,0,6.28);ctx.fill();
    const cover=Math.min(1,stuck.length/220);ctx.fillStyle=`rgba(110,96,76,${cover*.85})`;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,6.28);ctx.fill();
    ctx.fillStyle='#7a6a52';stuck.forEach(s=>{ctx.fillRect(cx+s.u*rx*.92,cy+s.v*ry*.92*Math.sqrt(1-s.u*s.u),2,2)});
    if(wipe>=0){wipe+=dt*1.3;const wx=cx-rx+wipe*rx*2;stuck=stuck.filter(s=>cx+s.u*rx>wx+20);ctx.fillStyle='#c8b89a';ctx.save();ctx.translate(wx,cy+Math.sin(wipe*18)*ry*.5);ctx.rotate(.3);ctx.fillRect(-16,-22,32,44);ctx.restore();if(wipe>1)wipe=-1}
    ctx.globalAlpha=1;
    dust.forEach(d=>{d.x+=d.vx*dt;d.y+=d.vy*dt;const u=(d.x-cx)/rx,v=(d.y-cy)/ry;
      if(fade>.5&&u*u+v*v<1&&Math.random()<.08){d.dead=1;if(stuck.length<400)stuck.push({u:u,v:v/Math.max(.2,Math.sqrt(1-u*u))})}if(d.y>H)d.dead=1;
      ctx.fillStyle='rgba(200,180,140,.7)';ctx.fillRect(d.x,d.y,2,2)});dust=dust.filter(d=>!d.dead);
    if(mode==2&&fade<.05){ctx.fillStyle='rgba(255,250,220,.95)';ctx.beginPath();ctx.arc(cx+rx*.25,cy-ry*.3,rx*.18,0,6.28);ctx.fill();ctx.fillStyle='#d6d0c3';ctx.font='15px "Noto Serif TC",serif';ctx.textAlign='center';ctx.fillText('本來無一物，何處惹塵埃',cx,H*.82)}
    if(mode==1&&wipe<0&&stuck.length>60){ctx.fillStyle='#ff9b86';ctx.font='14px "Noto Sans TC",sans-serif';ctx.textAlign='center';ctx.fillText('灰塵又積起來了……要再拂拭',cx,H*.82)}});};
at('l6-5',4,'c_mirror');

/* ================= 6-6 鵝湖之會 ================= */
AN.c_ehu=E.dialogue({title:'鵝湖之會（1175）：讀書窮理，還是先明本心？',boardTitle:'兩種為學方法',
cast:{l:{n:'呂祖謙',c:'#6a5a8a',side:'l'},z:{id:'zhuxi',n:'朱熹',side:'r'},j:{n:'陸九齡',c:'#5b7f4a',side:'l'},x:{id:'luxiangshan',n:'陸九淵',side:'l'}},
lines:[
{w:'_',t:'1175 年，呂祖謙約朱熹與陸九齡、陸九淵兄弟在信州鵝湖寺相會，希望調和雙方的學說。以下對話由本站根據《陸九淵集·年譜》等記載改編，詩句與年譜引文為原文，其餘為改寫。'},
{w:'l',t:'諸位都志在聖人之學，只是入手不同。今日不妨各抒己見。'},
{w:'j',t:'（陸九齡先誦詩）孩提知愛長知欽，古聖相傳只此心。<small>小孩子天生懂得愛父母，長大懂得敬兄長；古代聖人代代相傳的，就是這顆心。</small>',b:[{id:'lu',t:'陸氏兄弟：聖學的根本在「心」'}]},
{w:'x',t:'家兄的詩很好，只是第二句還未十分妥當。我也和了一首，其中兩句是：易簡工夫終久大，支離事業竟浮沉。<small>簡易直截的工夫，終會長久而廣大；支離瑣碎的學問事業，最後只會載浮載沉。</small>',b:[{id:'lu',t:'陸氏兄弟：聖學的根本在「心」',why:'陸九淵：「易簡」勝於「支離」'}]},
{w:'z',t:'（改寫）讀書窮理，正是為了明白此心所具之理。若不先廣泛觀察、博覽群書，所謂「本心」，恐怕只是空疏的想像。',b:[{id:'zhu',t:'朱熹：先泛觀博覽，而後歸之約',why:'由博返約，一件一件格物，積累而後貫通'}]},
{w:'x',t:'（改寫）先發明人的本心，讀書才有主宰；否則讀得越多，越是支離破碎。',b:[{id:'lux',t:'陸九淵：先發明本心，而後使之博覽',why:'先立其大者，心即理'}]},
{w:'_',t:'據記載，陸九淵還想反問朱熹：「堯舜之前何書可讀？」意思是聖人未必靠讀書成聖。但他被兄長陸九齡勸止了。'},
{w:'_',t:'年譜記載會面的結果：「朱以陸之教人為太簡，陸以朱之教人為支離，此頗不合。」<small>朱熹認為陸氏的教法太簡略，陸氏認為朱熹的教法太支離，雙方頗不相合。</small>',b:[{id:'zhu',t:'朱熹：先泛觀博覽，而後歸之約',s:'broken',why:'陸批評：支離'},{id:'lux',t:'陸九淵：先發明本心，而後使之博覽',s:'broken',why:'朱批評：太簡'}]},
{w:'z',t:'（數年後和陸九齡的詩）舊學商量加邃密，新知培養轉深沉。<small>舊有的學問經過互相切磋，更加精深周密；新的見識經過培養，變得更加深沉。</small>',b:[{id:'res',t:'分歧未消，但彼此仍然敬重、切磋',s:'good'}]},
{w:'_',t:'兩派的分歧，常被概括為《中庸》「尊德性而道問學」兩者孰先：朱熹重「道問學」，陸九淵重「尊德性」。三百年後，王陽明繼承陸九淵，發展出「心即理」與「致良知」。',b:[{id:'zy',t:'尊德性（陸） vs 道問學（朱）',s:'good',why:'目標相同：成聖成賢；分歧在入手的次序'}]}]});
at('l6-6',2,'c_ehu');

/* ================= 7-1 威廉斯：永生的厭倦 ================= */
css(`.zb2-td svg{display:block;width:100%;height:auto;border-radius:12px;background:#17151d}`);
AN.c_tedium=el=>{let mode=0,v=40;
  const yrs=v=>Math.round(Math.pow(10,v/100*4)),X=y=>60+Math.log10(1+y)/Math.log10(10001)*550,Y=e=>230-e*190;
  const F=[y=>y<80?.3+.55*Math.min(1,y/25):Math.max(.06,.85*Math.exp(-(y-80)/260)),y=>.72+.06*Math.sin(Math.log(1+y)*5),y=>y<80?.3+.55*Math.min(1,y/25):.45+.4*Math.exp(-(y-80)/300)];
  const C=y=>Math.exp(-Math.max(0,y-20)/160);
  el.innerHTML=head('互動','長生不死好嗎？威廉斯的「永生的厭倦」')+tabs(['性格不變','性格不斷改變','反駁：可重複的快樂'],0)+`<div class="zb2-td"><svg viewBox="0 0 640 280" role="img" aria-label="隨年歲變化的投入程度示意圖"></svg></div>
   <label class="zb2-rng" style="margin-top:8px"><span>活到</span><input type="range" min="0" max="100" value="40" aria-label="年歲"><b class="zb2-td-y"></b></label><div class="an-cap" style="min-height:110px"></div><p class="zb2-src">曲線只是示意，不是實證數據。</p>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap'),inp=el.querySelector('input');
  const path=f=>{let d='';for(let i=0;i<=120;i++){const y=Math.pow(10,i/120*4)-1;d+=(i?'L':'M')+X(y).toFixed(1)+','+Y(f(y)).toFixed(1)}return d};
  const draw=()=>{const y=yrs(v),f=F[mode];setTab(el.querySelector('.zb2-tabs'),mode);el.querySelector('.zb2-td-y').textContent=y+' 歲';
    sv.innerHTML=`<line x1="60" y1="230" x2="615" y2="230" stroke="#4a463e"/><line x1="60" y1="30" x2="60" y2="230" stroke="#4a463e"/>
     ${[1,10,80,342,1000,10000].map(t=>`<line x1="${X(t)}" y1="230" x2="${X(t)}" y2="236" stroke="#6a655b"/><text x="${X(t)}" y="252" text-anchor="middle" fill="#a8a294" font-size="13">${t}</text>`).join('')}
     <text x="338" y="274" text-anchor="middle" fill="#a8a294" font-size="13">年歲（對數尺度）</text><text x="20" y="130" fill="#a8a294" font-size="13" transform="rotate(-90 20 130)" text-anchor="middle">${mode==1?'投入程度／心理連結':'對人生的投入（定然欲望）'}</text>
     <line x1="${X(342)}" y1="34" x2="${X(342)}" y2="230" stroke="#c9a230" stroke-dasharray="4 5"/><text x="${X(342)-6}" y="48" text-anchor="end" fill="#e6c76a" font-size="13">瑪克羅普洛斯：342 歲</text>
     ${mode==0?`<rect x="${X(600)}" y="${Y(.2)}" width="${615-X(600)}" height="${230-Y(.2)}" fill="#ff7b62" opacity=".12"/><text x="${X(2500)}" y="${Y(.2)+18}" text-anchor="middle" fill="#ff9b86" font-size="13.5">厭倦與冷漠</text>`:''}
     <path d="${path(f)}" stroke="#7fb0e6" stroke-width="3.5" fill="none"/>
     ${mode==1?`<path d="${path(C)}" stroke="#ff9b86" stroke-width="3" fill="none" stroke-dasharray="7 5"/><text x="${X(1500)}" y="${Y(.12)}" fill="#ff9b86" font-size="13.5" text-anchor="middle">與今天的「你」的心理連結</text><circle cx="${X(y)}" cy="${Y(C(y))}" r="6" fill="#ff9b86"/>`:''}
     ${mode==2?`<path d="${path(F[0])}" stroke="#7fb0e6" stroke-width="2" fill="none" opacity=".3" stroke-dasharray="3 5"/>`:''}
     <circle cx="${X(y)}" cy="${Y(f(y))}" r="8" fill="#7fb0e6" stroke="#fff" stroke-width="2"/>`;
    cap.innerHTML=mode==0?(y<120?`<p><b>${y} 歲：</b>你仍有很多想做的事：愛的人、想完成的事業、想去的地方。威廉斯稱這些令人想活下去的欲望為<b>「定然欲望」</b>（categorical desires）：它們不以「我會活著」為前提，反而是「我想活下去」的理由。</p>`
      :`<p><b>${y} 歲：</b>捷克作家恰佩克的劇作（後改編為楊納切克的歌劇）中，瑪克羅普洛斯服了長生藥，活到 342 歲，最後對一切都感到極度厭倦和冷漠，寧願不再服藥。威廉斯（1973）認為：一個性格不變的人，在無窮的時間裏終會窮盡一切定然欲望。永生不是無盡的美好，而是無盡的厭倦。</p>`)
      :mode==1?`<p><b>另一條出路：</b>讓性格不斷改變，就會不斷有新的欲望，投入程度可以維持。但看看紅色虛線：到了 ${y} 歲，那個人與今天的你在記憶、性格、價值觀上的連結已${C(y)<.2?'所剩無幾':'在減弱'}。威廉斯問：那個活到一萬歲的人，還是「我」嗎？若不是，「我」得到永生又有甚麼意思？</p>`
      :`<p><b>反駁：</b>費舍（John Martin Fischer）等人認為，有些快樂是<b>可以重複</b>的：一頓好飯、一首喜歡的歌、與朋友的長談，不會因為經歷過就失去價值。若永生的人懂得在這些活動之間轉換，未必會陷入徹底的厭倦。你認為呢？有哪些事你願意做一千次？</p>`};
  inp.addEventListener('input',()=>{v=+inp.value;draw()});el.querySelector('.zb2-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){mode=+b.dataset.k;draw()}});draw();};
at('l7-1',3,'c_tedium');

/* ================= 7-2 愛的替換問題 ================= */
css(`.zb2-rp{display:grid;grid-template-columns:1fr 1fr;gap:12px}.zb2-rp .cd{background:#1c1915;border-radius:14px;padding:12px;border:2px solid transparent;transition:border-color .4s}
.zb2-rp .cd.win{border-color:#ffd23f}.zb2-rp h5{margin:0 0 6px;font:700 17px "Noto Serif TC",serif;display:flex;align-items:center;gap:8px}
.zb2-rp .tr{display:grid;grid-template-columns:4.5em minmax(0,1fr) 2em;gap:6px;align-items:center;font-size:14px;margin:4px 0;min-height:32px}
.zb2-rp .tr i{display:block;height:12px;border-radius:6px;background:#7fb0e6;transition:width .4s}.zb2-rp .tr.h i{background:#ff9b86}.zb2-rp .tr input{width:100%;height:32px;accent-color:#e6b87f;min-width:0}
.zb2-rp-st{margin-top:10px;padding:10px 14px;border-radius:12px;font-weight:700;transition:background .4s}
@media(max-width:620px){.zb2-rp{grid-template-columns:minmax(0,1fr)}}`);
const RPT=['善良','幽默','聰明'];
AN.c_replace=el=>{let view=0,B=[7,6,7],clone=false;const A=[7,6,7];
  const face=c=>`<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="17" fill="${c}"/><circle cx="17" cy="14" r="6" fill="#f0d2b0"/><path d="M7,30 Q17,20 27,30" fill="#f0d2b0"/></svg>`;
  el.innerHTML=head('思想實驗','如果出現一個「更好」的人，你會換嗎？')+tabs(['特質觀','歷史觀','法蘭克福','亞里士多德'],0)+`<div class="zb2-rp"><div class="cd a"><h5>${face('#2f5d8a')}A：你的摯友／伴侶</h5><div class="ta"></div></div><div class="cd b"><h5>${face('#8a5a2f')}B：<span class="bn">剛認識的人</span></h5><div class="tb"></div></div></div>
   <div class="an-ctl" style="justify-content:flex-start"><button class="an-b" data-up>把 B 調成全面更好</button><button class="an-b" data-cl>完美複製人</button><button class="an-b" data-rs>重設</button></div><div class="zb2-rp-st" aria-live="polite"></div><div class="an-cap" style="min-height:110px"></div>`;
  const ta=el.querySelector('.ta'),tb=el.querySelector('.tb'),st=el.querySelector('.zb2-rp-st'),cap=el.querySelector('.an-cap');
  const hist=v=>view==1||view==3;
  const draw=()=>{setTab(el.querySelector('.zb2-tabs'),view);el.querySelector('.bn').textContent=clone?'A 的完美複製人':'剛認識的人';
    ta.innerHTML=RPT.map((t,k)=>`<div class="tr"><span>${t}</span><i style="width:${A[k]*10}%"></i><b>${A[k]}</b></div>`).join('')+(hist()?`<div class="tr h"><span>${view==3?'品格相知':'共同經歷'}</span><i style="width:80%"></i><b>8 年</b></div>`:'');
    tb.innerHTML=RPT.map((t,k)=>`<div class="tr"><span>${t}</span><input type="range" min="1" max="10" value="${B[k]}" data-k="${k}" aria-label="B 的${t}"><b>${B[k]}</b></div>`).join('')+(hist()?`<div class="tr h"><span>${view==3?'品格相知':'共同經歷'}</span><i style="width:0"></i><b>0</b></div>${clone?'<p class="zb2-src">複製人「記得」A 的一切，但那些記憶不是和你一起經歷的。</p>':''}`:'');
    const sa=A.reduce((a,b)=>a+b),sb=B.reduce((a,b)=>a+b),bb=sb>sa;
    el.querySelector('.cd.a').classList.toggle('win',view>0||!bb);el.querySelector('.cd.b').classList.toggle('win',view==0&&bb);
    const S=[bb?['#5a2a22','特質觀的結論：B 在每方面都更好，你「應該」換成 B。這明顯不是愛。這就是替換問題。']:sb==sa?['#3a3520','特質觀的結論：A 和 B 一樣好，換不換都無所謂？這同樣奇怪。']:['#26221d','A 的特質較好，特質觀暫時沒有問題。試試把 B 調高。'],
      ['#1f3326','歷史觀：B 沒有和你一起走過這些年，共同經歷無法以特質補償。A 不可替換。'],
      ['#1f3326','法蘭克福：不是因為 A 有價值你才愛 A，而是愛令 A 對你有價值。B 的分數再高，也不會自動變成你所愛的人。'],
      ['#1f3326','亞里士多德：最好的友誼愛的是對方的品格，而品格要經過長時間相處才能真正認識。B 的「分數」只是紙上的。']][view];
    st.style.background=S[0];st.textContent=S[1];
    cap.innerHTML=['<p>如果我們愛一個人，是因為他善良、幽默、聰明，那麼遇到一個在這些方面都更勝一籌的人，似乎就有理由「升級」。拖動 B 的滑桿，或按「完美複製人」：一個與 A 特質完全相同的人，你會無所謂嗎？</p>',
      '<p><b>歷史觀</b>認為愛不只建基於特質，還建基於共同的經歷：一起捱過的考試、一起笑過的晚上。<b>批評：</b>如果愛只靠歷史，那麼一段早已變質、充滿傷害的關係，是否也因為歷史長而值得維持？剛開始的愛又怎樣解釋？</p>',
      '<p><b>法蘭克福</b>把方向倒轉：就像父母愛孩子，不是因為孩子比別人優秀；愛本身令對方成為我們重視的人。<b>批評：</b>如果愛不需要理由，它會否變得任意？當對方變成一個殘忍的人，我們不應該停止愛他嗎？</p>',
      '<p><b>亞里士多德</b>說，最完美的友誼是兩個好人因對方的品格而相愛；而俗語說，人要一起「吃過足夠的鹽」才能真正相知。品格是一個人之所以是他的核心，不是可以逐項比較的分數。<b>批評：</b>我們愛的人往往並不完美，愛是否只限於「好人」之間？</p>'][view];};
  el.addEventListener('input',e=>{const i=e.target;if(i.dataset.k!=null){B[+i.dataset.k]=+i.value;clone=false;draw()}});
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.closest('.zb2-tabs'))view=+b.dataset.k;else if(b.hasAttribute('data-up')){B=[9,9,9];clone=false}else if(b.hasAttribute('data-cl')){B=[...A];clone=true}else if(b.hasAttribute('data-rs')){B=[5,7,6];clone=false}else return;draw()});
  B=[5,7,6];draw();};
at('l7-2',2,'c_replace');

/* ================= 7-3 經驗機器 ================= */
css(`.zb2-em svg{display:block;width:100%;height:auto;border-radius:12px;background:#10141a}.zb2-em .bub{transition:opacity .8s}.zb2-em .gl{animation:zb2gl 2.4s ease-in-out infinite alternate}@keyframes zb2gl{to{opacity:.55}}
.zb2-em-q{background:#1c1915;border-radius:14px;padding:14px 16px;margin-top:10px}.zb2-em-q h5{margin:0 0 6px;font:700 18px "Noto Serif TC",serif;color:#ffd23f}.zb2-em-q p{margin:0;color:#d6d0c3}
.zb2-em-c{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.zb2-em-c button{min-height:54px;border-radius:12px;border:1.5px solid #4a463e;background:#26221d;color:#f2eee4;font:700 16px "Noto Serif TC",serif}
.zb2-em-c button.on{background:#f2eee4;color:#14120f}.zb2-em-r{margin-top:10px;color:#d6d0c3;animation:zb2In .5s}`);
const EMQ=[
{q:'終生接駁',p:'神經科學家可以刺激你的大腦，令你終生體驗任何你想要的經驗：寫出一部偉大的小說、交到知心朋友、贏得獎項。你會一直浮在缸裏，但完全不會知道自己在機器中，感覺和真實的一模一樣。你會接駁嗎？',
 y:'你和享樂主義者一致：如果感受完全一樣，真實與否有甚麼分別？這是一個一致的立場，但要接受一個後果：你「寫出的小說」從來不存在，你的「朋友」也不認識你。',n:'你和大多數人一樣拒絕。諾齊克認為這說明我們在乎的不只是內在感受。'},
{q:'只接駁兩年',p:'改一改：機器每兩年讓你出來一次，你可以檢視過去、為下一段時間揀選新的經驗，然後再接駁。你會接駁嗎？',
 y:'可以出來檢視，似乎保留了一些自主。但你在機器裏的兩年，仍然沒有真正做過任何事。',n:'即使可以出來，你仍然拒絕。那麼令你抗拒的，不只是「永遠失去控制」。'},
{q:'倒轉過來',p:'假設你剛被告知：你的人生其實一直在機器裏。你現在可以拔掉，回到真實的世界，但那裏的生活比你現在習慣的平淡得多。你會拔掉嗎？',
 y:'你堅持選擇真實，即使代價是快樂減少。這與「重視真實」的解釋一致。',n:'有趣：你選擇留下。後來有研究把問題這樣倒轉（例如德布里加德，2010），發現不少受訪者也選擇留下。這提示：我們拒絕接駁，也許部分只是因為不想離開熟悉的生活（維持現狀的偏見），而不完全因為重視真實。'}];
AN.c_machine=el=>{let k=0,ans=[];
  el.innerHTML=head('思想實驗','諾齊克的經驗機器：你會接駁嗎？')+`<div class="zb2-em"><svg viewBox="0 0 640 230" role="img" aria-label="經驗機器"></svg><div class="zb2-em-box" aria-live="polite"></div></div>`;
  const sv=el.querySelector('svg'),box=el.querySelector('.zb2-em-box');
  const pic=(inM)=>`<rect width="640" height="230" fill="#10141a"/>
    <g transform="translate(200,120)"><rect x="-70" y="-90" width="140" height="190" rx="60" fill="#1c3a4a" stroke="#7fb0e6" stroke-width="3" opacity=".9"/><rect x="-60" y="-80" width="120" height="170" rx="52" fill="#2f6a8a" opacity=".45" class="gl"/>
     <g opacity="${inM?1:.25}"><circle cx="0" cy="-30" r="14" fill="#e0b48c"/><path d="M-6,-32 q3,2 6,0 M2,-32 q3,2 6,0" stroke="#3a2a1e" stroke-width="1.6" fill="none"/><path d="M-16,-14 Q0,-20 16,-14 L18,40 L-18,40Z" fill="#c8d8e0"/>${[-30,0,30].map(x=>`<path d="M${x/3},-44 Q${x},-110 ${x*3},-120" stroke="#ffd23f" stroke-width="2" fill="none"/>`).join('')}</g>
     <rect x="-90" y="100" width="180" height="16" rx="4" fill="#3a3f4a"/></g>
    <g class="bub" opacity="${inM?1:0}"><ellipse cx="460" cy="80" rx="150" ry="62" fill="#26221d" stroke="#ffd23f" stroke-width="2"/><circle cx="300" cy="120" r="8" fill="#26221d" stroke="#ffd23f" stroke-width="2"/><circle cx="282" cy="140" r="5" fill="#26221d" stroke="#ffd23f" stroke-width="2"/>
     <text x="460" y="62" text-anchor="middle" fill="#ffd23f" font-size="15" font-weight="700">完美的經驗</text><text x="460" y="88" text-anchor="middle" fill="#f2eee4" font-size="14">寫成小說、贏得掌聲、</text><text x="460" y="108" text-anchor="middle" fill="#f2eee4" font-size="14">知心朋友、無盡快樂</text></g>
    <g opacity="${inM?0:1}" class="bub"><g transform="translate(470,190)"><circle cx="0" cy="-70" r="12" fill="#e0b48c"/><path d="M-13,-56 Q0,-62 13,-56 L15,-18 L-15,-18Z" fill="#5a7a4a"/><path d="M-6,-18 L-8,0 M6,-18 L8,0" stroke="#5a7a4a" stroke-width="6" stroke-linecap="round"/></g><text x="470" y="40" text-anchor="middle" fill="#7fd49a" font-size="15" font-weight="700">真實但不完美的人生</text><text x="470" y="62" text-anchor="middle" fill="#a8a294" font-size="13.5">會失敗，但做的事是真的</text></g>`;
  const draw=()=>{const last=ans[ans.length-1];sv.innerHTML=pic(k<3?(k==2?true:false):!ans[2]);
    if(k<3){const q=EMQ[k];box.innerHTML=`<div class="zb2-em-q zb2-in"><span class="an-n">問題 ${k+1} / 3</span><h5>${q.q}</h5><p>${q.p}</p></div><div class="zb2-em-c"><button data-a="1">${k==2?'拔掉，回到真實':'接駁'}</button><button data-a="0">${k==2?'留在機器裏':'不接駁'}</button></div>${ans.length>k?'':''}`;}
    else{const tally=ans.map((a,j)=>j==2?!a:a);
      box.innerHTML=`<div class="zb2-em-q zb2-in"><h5>你的選擇</h5>${EMQ.map((q,j)=>`<p style="margin:4px 0">${q.q}：<b style="color:${(j==2?!ans[j]:ans[j])?'#ffd23f':'#7fd49a'}">${j==2?(ans[j]?'拔掉，選擇真實':'留在機器裏'):(ans[j]?'接駁':'不接駁')}</b></p>`).join('')}</div>
       <div class="an-cap zb2-cap"><p><b>諾齊克的解釋（撮要）：</b>拒絕接駁，顯示我們在乎三件經驗以外的事：一、我們想<b>真正去做</b>某些事，而不只是有做事的感覺；二、我們想<b>成為</b>某種人（勇敢、仁慈），而浮在缸裏的人甚麼都不是；三、我們不想被限制在一個人造的現實中，想與更深的真實接觸。</p>
       <p>${tally[0]&&tally[2]?'你的選擇前後一致地重視感受：你是一個徹底的享樂主義者。':!tally[0]&&!tally[2]?'你兩次都選了「不在機器裏」，這支持諾齊克的結論。':!tally[0]&&tally[2]?'你拒絕接駁，卻又選擇留下：你的直覺可能部分受「維持現狀」影響。這不代表你錯，但值得想想你真正重視的是甚麼。':'你的答案在不同版本間有變化：留意是甚麼因素令你改變主意。'}</p></div><div class="an-ctl"><span></span><button class="an-b p" data-re>重新回答</button></div>`}};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.a!=null&&k<3){const a=b.dataset.a=='1',q=EMQ[k];ans[k]=a;b.classList.add('on');b.parentNode.querySelectorAll('button').forEach(x=>x.disabled=true);
      sv.innerHTML=pic(k==2?!a:a);
      box.insertAdjacentHTML('beforeend',`<p class="zb2-em-r">${(k==2?a:a)?q.y:q.n}</p><div class="an-ctl"><span></span><button class="an-b p" data-nx>${k==2?'看總結':'下一題 →'}</button></div>`)}
    else if(b.hasAttribute('data-nx')){k++;draw()}else if(b.hasAttribute('data-re')){k=0;ans=[];draw()}});
  draw();};
at('l7-3',1,'c_machine');

/* ================= 7-4 沃爾夫的意義格子 ================= */
css(`.zb2-wf svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915;touch-action:none}
.zb2-wf-cards{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.zb2-wf-cards button{min-height:44px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4;padding:4px 14px;font-size:14.5px}.zb2-wf-cards button.on{background:#f2eee4;color:#14120f;font-weight:700}
.zb2-wf .pt{transition:cx .7s cubic-bezier(.3,1.3,.5,1),cy .7s cubic-bezier(.3,1.3,.5,1)}`);
const WFC=[['熱愛教學的老師',.86,.84],['一生收集瓶蓋，只為數量',.9,.12],['勉強當醫生，心如死灰',.14,.82],['整天躺在沙發上，無所用心',.1,.12],['用心照顧年老的家人',.8,.78],['日夜研究，一心找出新藥的科學家',.88,.92]];
const WFQ=[['有意義的人生','主觀上全情投入，而投入的對象客觀上值得。沃爾夫說：當主觀的吸引遇上客觀的吸引力，意義就出現了。'],['投入但不值得','你真心熱愛，生活也許很快樂，但所投入的事缺乏客觀價值。沃爾夫認為這樣的人生缺少了意義，雖然不一定不快樂。'],['值得但疏離','做的事很有價值，但你毫無感覺、甚至感到異化。別人受惠，你自己卻覺得空洞。'],['無所用心','沒有投入，也沒有價值。沃爾夫用「the Blob」形容這種隨波逐流、對一切都無所謂的生活。']];
AN.c_wolf=el=>{let px=.5,py=.5,sel=-1;
  el.innerHTML=head('互動','沃爾夫：意義 ＝ 主觀投入 × 客觀價值')+`<div class="zb2-wf"><svg viewBox="0 0 640 346" role="img" aria-label="主觀投入與客觀價值的四格圖"></svg>
   <div class="zb2-wf-cards">${WFC.map((c,k)=>`<button data-k="${k}">${c[0]}</button>`).join('')}</div>
   <label class="zb2-rng"><span>主觀投入</span><input type="range" min="0" max="100" data-x aria-label="主觀投入"><b class="vx"></b></label><label class="zb2-rng"><span>客觀價值</span><input type="range" min="0" max="100" data-y aria-label="客觀價值"><b class="vy"></b></label>
   <p class="zb2-src">點選例子，或拖動圓點與滑桿放置你自己的一項活動。</p></div><div class="an-cap" style="min-height:120px"></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap'),ix=el.querySelector('[data-x]'),iy=el.querySelector('[data-y]');
  const L=70,T=20,S=290,Wd=550;
  sv.innerHTML=`<rect x="${L}" y="${T}" width="${Wd/2}" height="${S/2}" fill="#2a2a3a"/><rect x="${L+Wd/2}" y="${T}" width="${Wd/2}" height="${S/2}" fill="#1f3a2a"/><rect x="${L}" y="${T+S/2}" width="${Wd/2}" height="${S/2}" fill="#262320"/><rect x="${L+Wd/2}" y="${T+S/2}" width="${Wd/2}" height="${S/2}" fill="#3a2a22"/>
    <text x="${L+Wd*.75}" y="${T+28}" text-anchor="middle" fill="#7fd49a" font-size="16" font-weight="700">有意義</text><text x="${L+Wd*.25}" y="${T+28}" text-anchor="middle" fill="#a8a8d0" font-size="15" font-weight="700">值得但疏離</text>
    <text x="${L+Wd*.75}" y="${T+S-14}" text-anchor="middle" fill="#ff9b86" font-size="15" font-weight="700">投入但不值得</text><text x="${L+Wd*.25}" y="${T+S-14}" text-anchor="middle" fill="#a8a294" font-size="15" font-weight="700">無所用心</text>
    <text x="${L+Wd/2}" y="${T+S+24}" text-anchor="middle" fill="#d6d0c3" font-size="14">主觀投入 →</text><text x="26" y="${T+S/2}" text-anchor="middle" fill="#d6d0c3" font-size="14" transform="rotate(-90 26 ${T+S/2})">客觀價值 →</text>
    <circle class="pt" cx="0" cy="0" r="13" fill="#ffd23f" stroke="#14120f" stroke-width="3" style="cursor:grab"/><text class="pl" x="0" y="0" text-anchor="middle" fill="#f2eee4" font-size="14" font-weight="700"></text>`;
  const pt=sv.querySelector('.pt'),pl=sv.querySelector('.pl');
  const draw=()=>{const cx=L+px*Wd,cy=T+(1-py)*S;pt.setAttribute('cx',cx);pt.setAttribute('cy',cy);pl.setAttribute('x',Math.max(L+70,Math.min(L+Wd-70,cx)));pl.setAttribute('y',cy>T+40?cy-22:cy+32);pl.textContent=sel>=0?WFC[sel][0]:'你的活動';
    ix.value=Math.round(px*100);iy.value=Math.round(py*100);el.querySelector('.vx').textContent=Math.round(px*100);el.querySelector('.vy').textContent=Math.round(py*100);
    el.querySelectorAll('.zb2-wf-cards button').forEach((b,j)=>b.classList.toggle('on',j==sel));
    const q=px>=.5&&py>=.5?0:px>=.5?1:py>=.5?2:3;
    cap.innerHTML=`<h4>${WFQ[q][0]}</h4><p>${WFQ[q][1]}</p>${q==0?'<p><b>批評：</b>誰有權決定甚麼「客觀上值得」？批評者認為這有精英主義之嫌：一個熱愛砌模型的人，憑甚麼說他的人生意義較少？沃爾夫承認很難列出準確的清單，但她認為，我們對某些例子（例如幫助他人、追求知識、創作）比對另一些更有把握，而且大多數人自己也希望所投入的事「真的值得」。</p>':''}`};
  el.querySelector('.zb2-wf-cards').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sel=+b.dataset.k;[,px,py]=WFC[sel];draw()});
  ix.addEventListener('input',()=>{px=ix.value/100;sel=-1;draw()});iy.addEventListener('input',()=>{py=iy.value/100;sel=-1;draw()});
  let drag=false;const mv=e=>{if(!drag)return;const r=sv.getBoundingClientRect(),sx=640/r.width;px=Math.max(0,Math.min(1,((e.clientX-r.left)*sx-L)/Wd));py=Math.max(0,Math.min(1,1-((e.clientY-r.top)*sx-T)/S));sel=-1;pt.style.transition='none';draw()};
  sv.addEventListener('pointerdown',e=>{drag=true;sv.setPointerCapture(e.pointerId);mv(e)});sv.addEventListener('pointermove',mv);sv.addEventListener('pointerup',()=>{drag=false;pt.style.transition=''});
  draw();};
at('l7-4',2,'c_wolf');

/* ================= 7-5 社交媒體與真我 ================= */
css(`.zb2-sm{display:grid;grid-template-columns:minmax(0,260px) minmax(0,1fr);gap:16px;align-items:start}
.zb2-ph{background:#0c0b0a;border:3px solid #3a362f;border-radius:28px;padding:14px 12px;min-height:360px}
.zb2-ph .bar{height:6px;width:60px;border-radius:3px;background:#3a362f;margin:0 auto 10px}
.zb2-post{background:#f7f4ec;color:#14120f;border-radius:14px;padding:10px;animation:zb2In .5s}
.zb2-post .img{height:110px;border-radius:10px;margin-bottom:8px;display:grid;place-items:center;font-size:13px;color:#fff;text-shadow:0 1px 4px #000}
.zb2-post p{margin:0 0 6px;font-size:14px;line-height:1.5}.zb2-post .lk{font-weight:900;color:#c2311d}.zb2-post .cm{font-size:13px;color:#5a554b;border-top:1px solid #ddd6c6;padding-top:6px;margin-top:6px}
.zb2-drafts{display:grid;gap:8px}.zb2-drafts button{min-height:56px;border-radius:12px;border:1.5px solid #4a463e;background:#1c1915;color:#f2eee4;text-align:start;padding:8px 12px;font-size:14.5px;line-height:1.45}.zb2-drafts button.on{border-color:#ffd23f;background:#26221d}
.zb2-mt{display:grid;grid-template-columns:6.5em minmax(0,1fr);gap:8px;align-items:center;font-size:14px;margin-top:8px}.zb2-mt i{display:block;height:14px;border-radius:7px;transition:width .9s cubic-bezier(.3,1.2,.5,1)}
@media(max-width:700px){.zb2-sm{grid-template-columns:minmax(0,1fr)}.zb2-ph{min-height:0}}`);
const SMP=[
{d:'修圖後的打卡照：「完美的一天 #人生贏家」',img:'linear-gradient(135deg,#f6a06a,#d9488a)',txt:'完美的一天 #人生贏家',lk:214,gap:.85,cm:['好美！','好羨慕你']},
{d:'跟風挑戰：「大家都在做，我也來！#挑戰」',img:'linear-gradient(135deg,#4a9ad9,#7a4bd9)',txt:'大家都在做，我也來！#挑戰',lk:156,gap:.6,cm:['哈哈哈','下一個輪到你']},
{d:'真實但平淡：「今天考試失手，有點失落。幸好和朋友吃了一碗很好吃的車仔麵。」',img:'linear-gradient(135deg,#8a7a5a,#5a4a3a)',txt:'今天考試失手，有點失落。幸好和朋友吃了一碗很好吃的車仔麵。',lk:23,gap:.1,cm:['下次一定可以！','下次記得叫我一起去']}];
const SML=[['海德格','<b>「人們」（das Man）：</b>大家怎樣拍，我就怎樣拍；大家覺得甚麼值得分享，我就分享甚麼。海德格說，日常的我們大多活在這種無名的「人們」之中。讚好數正是「人們」的聲音被量化了。本真不是拒絕一切社交，而是意識到自己可以選擇，並為選擇負責。'],
['沙特','<b>自欺：</b>如果你說「我不得不這樣發，因為大家都這樣」，你就是在假裝自己沒有選擇。沙特還會說：「真我」不是藏在背後、等待被發現的東西，而是由你的選擇造成的。你每一次發文，都在塑造自己是怎樣的人。'],
['亞里士多德','<b>讚好算是友誼嗎？</b>一個只靠讚好維繫的關係，大多屬於快樂之交或利益之交：對方喜歡的是你帶來的愉快或用處，關係也隨之容易消散。留意第三則貼文下的留言：讚好少，但那是真正關心你的人。'],
['另一種看法','<b>社會學家高夫曼</b>在《日常生活中的自我呈現》（1959）指出：人在任何場合都在「表演」，有前台也有後台，見老師、見朋友、見家人時本來就不一樣。照此看，網上修飾自己未必等於虛偽。更值得問的是：你是否知道自己在表演？你有沒有一個可以卸下面具的「後台」？']];
AN.c_selfie=el=>{let p=-1,lens=0,tm=0;
  el.innerHTML=head('互動','發文之前：給「人們」看的我，還是真實的我？')+`<div class="zb2-sm"><div class="zb2-ph"><div class="bar"></div><div class="zb2-ph-c"><p style="color:#8f897c;font-size:14px;text-align:center;margin:40px 8px">選一則草稿發佈</p></div></div>
   <div><div class="zb2-drafts">${SMP.map((s,k)=>`<button data-p="${k}">${s.d}</button>`).join('')}</div>
   <div class="zb2-mt"><span>讚好數</span><i class="m1" style="width:0;background:#ff7b62"></i></div><div class="zb2-mt"><span>與真實自己的距離</span><i class="m2" style="width:0;background:#7fb0e6"></i></div></div></div>
   <div style="margin-top:12px">${tabs(SML.map(l=>l[0]),0)}</div><div class="an-cap" style="min-height:110px"></div>`;
  const ph=el.querySelector('.zb2-ph-c'),cap=el.querySelector('.an-cap');
  const showL=()=>{setTab(el.querySelector('.zb2-tabs'),lens);cap.innerHTML='<p>'+SML[lens][1]+'</p>'};
  const post=()=>{const s=SMP[p];el.querySelectorAll('[data-p]').forEach((b,j)=>b.classList.toggle('on',j==p));clearInterval(tm);
    ph.innerHTML=`<div class="zb2-post"><div class="img" style="background:${s.img}">${p==2?'（沒有修圖）':'（濾鏡 ×3）'}</div><p>${s.txt}</p><p class="lk">♥ <span>0</span></p><div class="cm">${s.cm.map(c=>`<div>${c}</div>`).join('')}</div></div>`;
    const sp=ph.querySelector('.lk span');let n=0;if(reduce())sp.textContent=s.lk;else tm=setInterval(()=>{if(!el.isConnected){clearInterval(tm);return}n=Math.min(s.lk,n+Math.ceil(s.lk/30));sp.textContent=n;if(n>=s.lk)clearInterval(tm)},50);
    el.querySelector('.m1').style.width=s.lk/214*100+'%';el.querySelector('.m2').style.width=s.gap*100+'%'};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p!=null){p=+b.dataset.p;post()}else if(b.closest('.zb2-tabs')){lens=+b.dataset.k;showL()}});showL();};
at('l7-5',3,'c_selfie');

})();
