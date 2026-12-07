/* 動畫第一批：通用引擎 + 單元一、二 */
(function(){
const LIB=window.ANIM_LIB||{},stepper=LIB.stepper,reduce=LIB.reduce||(()=>false);
const PP=id=>(window.PEOPLE||[]).find(p=>p.id==id);
const av=(id,s)=>window.AVATAR&&PP(id)?window.AVATAR(PP(id),s):'';
const css=t=>{const s=document.createElement('style');s.textContent=t;document.head.appendChild(s)};
const head=(k,t)=>`<div class="an-h"><b>${k}</b><span>${t}</span></div>`;
const AN=window.ANIMS=window.ANIMS||{},AT=window.ANIM_AT=window.ANIM_AT||{};
const at=(lid,si,name)=>{((AT[lid]=AT[lid]||{})[si]=AT[lid][si]||[]).push(name)};
window.ANIM_KIT={PP,av,css,head,at,stepper,reduce};

css(`
.dg{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:18px}
.dg-log{max-height:440px;min-height:260px;overflow:auto;padding-right:4px;scroll-behavior:smooth}
.dg-m{display:flex;gap:10px;align-items:flex-start;margin:0 0 12px}.dg-m.r{flex-direction:row-reverse;text-align:right}
.dg-m>div{background:#24201b;border-radius:14px;padding:10px 14px;max-width:85%}.dg-m.r>div{background:#2c2a35}
.dg-m b{display:block;font-size:13px;color:#a8a294}.dg-m p{margin:2px 0 0;color:#f2eee4;font-size:16.5px;line-height:1.7}.dg-m p small{display:block;color:#a8a294;font-size:14px;margin-top:4px}
.dg-m.new{animation:dgIn .45s ease-out}@keyframes dgIn{from{opacity:0;translate:0 12px}}
.dg-ini{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:#fff;font:900 17px "Noto Serif TC",serif;flex:none}
.dg-n0{text-align:center;color:#a8a294;font-size:14.5px;margin:4px 0 14px;font-style:italic}.dg-n0.new{animation:dgIn .45s}
.dg-board{background:#1c1915;border:1px solid #3a362f;border-radius:14px;padding:14px;align-self:start}
.dg-board h5{margin:0 0 10px;font:700 15px "Noto Serif TC",serif;color:#ff9b86}
.dg-it{border-radius:10px;padding:9px 12px;margin-bottom:8px;background:#26221d;font-size:15px;transition:all .4s}
.dg-it.broken{background:#3a1f1a;text-decoration:line-through;text-decoration-color:#ff7b62;color:#c9a39a}.dg-it.broken small{text-decoration:none;display:block;color:#ffb3a3}
.dg-it.good{background:#1f3326}.dg-it small{display:block;color:#a8a294;font-size:13px}
.dg-it.flash{animation:flash .9s}@keyframes flash{0%{box-shadow:0 0 0 0 rgb(255 123 98/.8)}100%{box-shadow:0 0 0 12px rgb(255 123 98/0)}}
.dg-n{color:#a8a294;font-size:14px}
@media(max-width:760px){.dg{grid-template-columns:1fr}.dg-log{max-height:360px}}
.hl-text{font:500 clamp(18px,2vw,21px)/2 "Noto Serif TC",serif;background:#1c1915;border-radius:14px;padding:18px 20px;color:#d6d0c3}
.hl-text span{transition:all .5s;border-radius:4px;padding:1px 2px}
.hl-text .on.c{background:#c2311d;color:#fff}.hl-text .on.p1,.hl-text .on.p2,.hl-text .on.p3{background:#2f5d8a;color:#fff}.hl-text .on.ind{color:#ffd23f;text-decoration:underline 3px;text-underline-offset:5px}
.hl-leg{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0;font-size:14px;color:#a8a294}.hl-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.hl-form{display:grid;gap:8px;margin-top:12px}
.hl-form div{display:grid;grid-template-columns:44px minmax(0,1fr);gap:8px;padding:10px 12px;border-radius:10px;background:#26221d;animation:dgIn .5s backwards}
.hl-form div.h{border:1.5px dashed #ffd23f;background:transparent}.hl-form div.c{background:#f2eee4;color:#14120f;font-weight:700}.hl-form div.bad{border:2px solid #ff7b62}
.hl-form i{font-style:normal;color:#a8a294;font-size:14px}.hl-form .c i{color:#6a655b}
.ck-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}.ck-tabs button{min-height:42px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4}.ck-tabs button.on{background:#f2eee4;color:#14120f;font-weight:700}
.ck{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:18px;align-items:start}
.ck-story{background:#1c1915;border-radius:14px;padding:16px;color:#d6d0c3}.ck-story svg{display:block;margin:0 auto 10px;max-width:220px;width:100%}
.ck-def{font:700 15px "Noto Serif TC",serif;color:#ff9b86;margin-bottom:10px}
.ck-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:#26221d;margin-bottom:8px;opacity:.35;transition:opacity .4s}
.ck-row.on{opacity:1}.ck-row b{font-size:20px;line-height:1}.ck-row .y{color:#7fd49a}.ck-row .n{color:#ff7b62}
.ck-res{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px}.ck-res div{border-radius:10px;padding:10px;background:#26221d;text-align:center;opacity:0;transition:opacity .5s}.ck-res div.on{opacity:1}.ck-res small{display:block;color:#a8a294;font-size:12.5px}.ck-res b{font:900 19px "Noto Serif TC",serif}
.ck-stamp{margin-top:10px;padding:10px 12px;border-radius:10px;font-weight:700;opacity:0;transform:scale(.92);transition:all .45s cubic-bezier(.3,1.6,.5,1)}.ck-stamp.on{opacity:1;transform:none}.ck-stamp.bad{background:#ffd23f;color:#14120f}.ck-stamp.ok{background:#1d7a46;color:#fff}
.ck-note{color:#d6d0c3;font-size:15px;margin:8px 0 0}
@media(max-width:760px){.ck{grid-template-columns:1fr}}
.so-card{background:#f2eee4;color:#14120f;border-radius:16px;padding:20px 22px;font:700 clamp(18px,2.2vw,22px)/1.6 "Noto Serif TC",serif;min-height:110px;display:grid;place-items:center;text-align:center;transition:transform .55s cubic-bezier(.5,0,.3,1),opacity .55s}
.so-card.fly{opacity:0}.so-card.shake{animation:shake .45s}@keyframes shake{25%{translate:-10px 0}75%{translate:10px 0}}
.so-bins{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:14px}
.so-bins button{min-height:58px;border-radius:12px;border:1px solid #4a463e;background:#1c1915;color:#f2eee4;padding:6px;line-height:1.3;position:relative}
.so-bins button b{display:block;font-size:12px;color:#a8a294;font-weight:400}.so-bins button.ok{background:#1d7a46;border-color:#1d7a46}.so-bins button.ok b{color:#d7f5e2}.so-bins button.no{background:#5a2a22}
.so-top{display:flex;justify-content:space-between;color:#a8a294;font-size:14px;margin-bottom:8px}
.so-fb{min-height:52px;color:#d6d0c3;margin-top:10px}
@media(max-width:620px){.so-bins{grid-template-columns:repeat(2,minmax(0,1fr))}}
.sp{position:relative;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.sp button{min-height:84px;border-radius:14px;border:2px solid #4a463e;background:#1c1915;color:#f2eee4;padding:12px;text-align:start;font:700 17px/1.5 "Noto Serif TC",serif;transition:all .5s}
.sp button small{display:block;font:400 13px "Noto Sans TC",sans-serif;color:#a8a294}
.sp.tense button{animation:tense 1.6s ease-in-out infinite}@keyframes tense{50%{border-color:#ff7b62}}
.sp button.drop{opacity:.35;transform:translateY(10px) rotate(-2deg);border-style:dashed;animation:none}.sp button.drop::after{content:" ✕";color:#ff7b62}
.sp-out{margin-top:14px;min-height:80px;background:#1c1915;border-radius:14px;padding:14px 16px;color:#d6d0c3}.sp-out b{color:#ff9b86}
`);

/* ========== 引擎：對話 ========== */
function dialogue(o){return el=>{
  el.innerHTML=head('對話',o.title)+`<div class="dg"><div class="dg-log" aria-live="polite"></div><div class="dg-board"><h5>${o.boardTitle}</h5><div class="dg-bd"></div></div></div>
  <div class="an-ctl"><button class="an-b" data-a="-1">← 上一句</button><span class="dg-n"></span><button class="an-b p" data-a="1">下一句 →</button></div>`;
  let i=0;const log=el.querySelector('.dg-log'),bd=el.querySelector('.dg-bd');
  const render=fresh=>{
    log.innerHTML=o.lines.slice(0,i+1).map((ln,k)=>{const nw=fresh&&k==i?' new':'';if(ln.w=='_')return `<p class="dg-n0${nw}">${ln.t}</p>`;
      const c=o.cast[ln.w];return `<div class="dg-m ${c.side||'l'}${nw}">${c.id?av(c.id,42):`<span class="dg-ini" style="background:${c.c}">${c.n[0]}</span>`}<div><b>${c.n}</b><p>${ln.t}</p></div></div>`}).join('');
    log.scrollTop=log.scrollHeight;
    const items=[];o.lines.slice(0,i+1).forEach((ln,k)=>(ln.b||[]).forEach(ev=>{const f=items.find(x=>x.id==ev.id);if(f)Object.assign(f,ev,{fl:k==i});else items.push({...ev,fl:k==i})}));
    bd.innerHTML=items.length?items.map(x=>`<div class="dg-it ${x.s||''} ${x.fl&&fresh?'flash':''}">${x.t}${x.why?`<small>${x.why}</small>`:''}</div>`).join(''):'<p class="dg-n0" style="margin:0">（隨對話更新）</p>';
    el.querySelector('.dg-n').textContent=`${i+1} / ${o.lines.length}`;
    el.querySelector('[data-a="-1"]').disabled=i==0;el.querySelector('[data-a="1"]').textContent=i==o.lines.length-1?'重新開始 ↺':'下一句 →';};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const d=+b.dataset.a;i=d>0&&i==o.lines.length-1?0:Math.max(0,i+d);render(d>0)});
  render(false);}}

/* ========== 引擎：文字拆解 ========== */
function highlight(o){return el=>{
  el.innerHTML=head('拆解',o.title)+`<div class="hl-text">${o.text.map(([s,t])=>t?`<span class="${t}">${s}</span>`:s).join('')}</div>
   <div class="hl-leg"><span><i style="background:#c2311d"></i>結論</span><span><i style="background:#2f5d8a"></i>前提</span><span><i style="background:#ffd23f"></i>指示詞</span><span><i style="border:1.5px dashed #ffd23f"></i>隱藏前提</span></div>
   <div class="an-cap" style="min-height:0"></div><div class="hl-form"></div>
   <div class="an-ctl"><button class="an-b" data-a="-1">← 上一步</button><span class="dg-n"></span><button class="an-b p" data-a="1">下一步 →</button></div>`;
  let i=0;const cap=el.querySelector('.an-cap'),form=el.querySelector('.hl-form');
  const render=()=>{const st=o.steps[i],shown=new Set(o.steps.slice(0,i+1).flatMap(s=>s.show||[]));
    el.querySelectorAll('.hl-text span').forEach(s=>s.classList.toggle('on',[...s.classList].some(c=>shown.has(c))));
    cap.innerHTML=`<span class="an-n">第 ${i+1} / ${o.steps.length} 步</span><h4>${st.t}</h4><p>${st.d}</p>`;
    const f=st.form;form.innerHTML=f?[...f.p.map((x,k)=>`<div class="${(f.hidden||[]).includes(k)?'h':''} ${(f.bad||[]).includes(k)?'bad':''}" style="animation-delay:${k*.15}s"><i>P${k+1}</i><span>${x}${(f.hidden||[]).includes(k)?' <small style="color:#ffd23f">（隱藏前提）</small>':''}</span></div>`),`<div class="c" style="animation-delay:${f.p.length*.15}s"><i>結論</i><span>${f.c}</span></div>`].join(''):'';
    el.querySelector('.dg-n').textContent=`${i+1} / ${o.steps.length}`;el.querySelector('[data-a="-1"]').disabled=i==0;el.querySelector('[data-a="1"]').textContent=i==o.steps.length-1?'重新開始 ↺':'下一步 →';};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const d=+b.dataset.a;i=d>0&&i==o.steps.length-1?0:Math.max(0,i+d);render()});render();}}

/* ========== 引擎：定義檢驗 ========== */
function checker(o){return el=>{
  el.innerHTML=head('檢驗',o.title)+`<div class="ck-tabs">${o.cases.map((c,k)=>`<button data-k="${k}">${c.n}</button>`).join('')}</div>
  <div class="ck"><div class="ck-story"></div><div><div class="ck-def">${o.def}</div>${o.cols.map((c,k)=>`<div class="ck-row" data-c="${k}"><span>${c}</span><b></b></div>`).join('')}
  <div class="ck-res"><div class="r1"><small>按定義判斷</small><b></b></div><div class="r2"><small>我們的直覺</small><b></b></div></div><div class="ck-stamp"></div><p class="ck-note"></p></div></div>`;
  let timers=[];
  const show=k=>{timers.forEach(clearTimeout);timers=[];const c=o.cases[k],R=reduce();
    el.querySelectorAll('.ck-tabs button').forEach((b,j)=>b.classList.toggle('on',j==k));
    el.querySelector('.ck-story').innerHTML=(c.pic||'')+`<p style="margin:0">${c.story}</p>`;
    const rows=[...el.querySelectorAll('.ck-row')];rows.forEach(r=>{r.classList.remove('on');r.querySelector('b').textContent=''});
    const r1=el.querySelector('.r1'),r2=el.querySelector('.r2'),st=el.querySelector('.ck-stamp'),nt=el.querySelector('.ck-note');[r1,r2,st].forEach(x=>x.classList.remove('on'));nt.textContent='';
    const defYes=c.vals.every(Boolean),mis=defYes!=c.intu;
    const seq=[...rows.map((r,j)=>()=>{r.classList.add('on');const b=r.querySelector('b');b.textContent=c.vals[j]?'✓':'✗';b.className=c.vals[j]?'y':'n'}),
      ()=>{r1.classList.add('on');r1.querySelector('b').textContent=defYes?o.yes:o.no},
      ()=>{r2.classList.add('on');r2.querySelector('b').textContent=c.intu?o.yes:o.no},
      ()=>{st.className='ck-stamp on '+(mis?'bad':'ok');st.textContent=mis?(c.tag||'反例！定義與直覺不一致'):'定義與直覺一致';nt.innerHTML=c.note||''}];
    seq.forEach((f,j)=>R?f():timers.push(setTimeout(f,300+j*550)));};
  el.querySelector('.ck-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.k)});show(o.start||0);}}

/* ========== 引擎：分類遊戲 ========== */
function sorter(o){return el=>{
  let order=[],i=0,score=0,lock=false;
  let counts=o.bins.map(()=>0);const reset=()=>{order=o.cards.map((_,k)=>k).sort(()=>Math.random()-.5);i=0;score=0;counts=o.bins.map(()=>0);draw()};
  el.innerHTML=head('遊戲',o.title)+`<div class="so-top"><span class="so-c"></span><span class="so-s"></span></div><div class="so-card" aria-live="polite"></div>
   <div class="so-bins">${o.bins.map((b,k)=>`<button data-b="${k}">${b}<b>0</b></button>`).join('')}</div><div class="so-fb" aria-live="polite"></div>`;
  const card=el.querySelector('.so-card'),fb=el.querySelector('.so-fb'),bins=[...el.querySelectorAll('.so-bins button')];
  const draw=()=>{bins.forEach((b,k)=>{b.classList.remove('ok','no');const c=b.querySelector('b:last-of-type')||b.querySelector('b');if(c)c.textContent=counts[k]});card.className='so-card';card.style.transform='';fb.innerHTML='';
    el.querySelector('.so-s').textContent=`答對 ${score}`;
    if(i>=order.length){card.innerHTML=`完成！你答對了 ${score} / ${order.length} 題。<br><button class="an-b p" style="margin-top:12px" data-re>再玩一次</button>`;el.querySelector('.so-c').textContent='';return}
    el.querySelector('.so-c').textContent=`第 ${i+1} / ${order.length} 張`;card.textContent=o.cards[order[i]].t;};
  el.addEventListener('click',e=>{if(e.target.closest('[data-re]')){reset();return}const b=e.target.closest('[data-b]');if(!b||lock||i>=order.length)return;
    const c=o.cards[order[i]],k=+b.dataset.b,ok=k==c.a;lock=true;
    if(ok){score++;counts[k]++;const r=b.getBoundingClientRect(),q=card.getBoundingClientRect();card.style.transform=`translate(${r.left+r.width/2-q.left-q.width/2}px,${r.top-q.top}px) scale(.2)`;card.classList.add('fly');b.classList.add('ok')}
    else{card.classList.add('shake');b.classList.add('no');bins[c.a].classList.add('ok')}
    fb.innerHTML=`<b style="color:${ok?'#7fd49a':'#ffd23f'}">${ok?'答對了。':'不是這個，答案是「'+o.bins[c.a]+'」。'}</b>${c.why}`;
    setTimeout(()=>{i++;lock=false;const keep=fb.innerHTML;draw();if(i<order.length)fb.innerHTML=`<span style="color:#8f897c">上一題：</span>${keep}`},ok?1600:2600);});
  reset();}}

/* ========== 引擎：矛盾組合 ========== */
function setpick(o){return el=>{
  el.innerHTML=head('互動',o.title)+`<p style="color:#d6d0c3;margin:0 0 12px">${o.intro}</p><div class="sp tense">${o.props.map((p,k)=>`<button data-k="${k}">${p.t}<small>${p.s||''}</small></button>`).join('')}</div><div class="sp-out" aria-live="polite">${o.hint}</div>`;
  const sp=el.querySelector('.sp'),out=el.querySelector('.sp-out');
  sp.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k,on=b.classList.contains('drop');
    sp.querySelectorAll('button').forEach(x=>x.classList.remove('drop'));
    if(on){sp.classList.add('tense');out.innerHTML=o.hint;return}
    b.classList.add('drop');sp.classList.remove('tense');out.innerHTML=`<b>放棄「${o.props[k].t}」：</b>${o.props[k].v}`;});}}

window.ANIM_ENGINES={dialogue,highlight,checker,sorter,setpick};

/* ================= 單元一 ================= */
/* 1-1 萬物本原：粒子 */
css(`.ar-btns{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:12px}.ar-btns button{min-height:58px;border-radius:12px;border:1px solid #4a463e;background:transparent;color:#f2eee4;line-height:1.3}.ar-btns button b{display:block;font:700 16px "Noto Serif TC",serif}.ar-btns button small{color:#a8a294;font-size:12.5px}.ar-btns button.on{background:#f2eee4;color:#14120f}.ar-btns button.on small{color:#6a655b}
.ar-fig{position:relative;height:clamp(260px,36vw,380px);border-radius:14px;overflow:hidden;background:#0f0d0b}.ar-fig canvas{position:absolute;inset:0;width:100%;height:100%}
.ar-q{position:absolute;left:16px;bottom:12px;right:16px;font:700 clamp(17px,2vw,21px)/1.5 "Noto Serif TC",serif;color:#fff;text-shadow:0 2px 8px #000}
@media(max-width:620px){.ar-btns{grid-template-columns:repeat(2,minmax(0,1fr))}}`);
const ARCHE=[
{k:'water',n:'泰利斯',s:'萬物源於水',q:'水會蒸發成雲、凝結成冰、滋養生命。也許一切都是水的不同形態？',d:'泰利斯用一種常見的自然物質解釋萬物，不再訴諸神話。'},
{k:'apeiron',n:'阿那克西曼德',s:'無定（apeiron）',q:'如果萬物源於水，火從何而來？根源應是一種沒有固定性質的東西，冷熱乾濕都由它分化。',d:'第一次出現「以更抽象的原理解釋具體事物」的思路。'},
{k:'fire',n:'赫拉克利特',s:'萬物流變',q:'世界像一團永恆的活火，不斷燃燒又熄滅。沒有甚麼是靜止的，人不能兩次踏進同一條河流。',d:'實在的本質是變化，而變化背後有一個規律（logos）。'},
{k:'one',n:'巴門尼德',s:'存在是不變的「一」',q:'「無」不能存在，所以變化不可能。你看見的流動只是感官的錯覺，理性告訴你：存在是完整、不動的一。',d:'理性與感官第一次正面衝突：該相信哪一方？'}];
AN.arche=el=>{
  el.innerHTML=head('互動','萬物的本原是甚麼？四位早期哲學家的答案')+`<div class="ar-btns">${ARCHE.map((a,k)=>`<button data-k="${k}"><b>${a.n}</b><small>${a.s}</small></button>`).join('')}</div>
  <div class="ar-fig"><canvas></canvas><div class="ar-q"></div></div><p class="ck-note"></p>`;
  const cv=el.querySelector('canvas'),ctx=cv.getContext('2d');let W=0,H=0,mode='water',parts=[],vis=false,raf=0,t=0;
  const size=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);init()};
  const init=()=>{parts=Array.from({length:mode=='one'?140:110},(_,k)=>({x:Math.random()*W,y:Math.random()*H,v:Math.random(),a:Math.random()*6.28,s:1+Math.random()*3,k}))};
  const frame=()=>{t+=.016;ctx.clearRect(0,0,W,H);
    if(mode=='water'){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0d1a2b');g.addColorStop(1,'#123a5a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#2a6aa0';ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W;x+=8)ctx.lineTo(x,H*.72+Math.sin(x/40+t*2)*8+Math.sin(x/17+t*3)*3);ctx.lineTo(W,H);ctx.fill();
      ctx.fillStyle='rgba(180,220,255,.55)';ctx.beginPath();for(let x=0;x<=W;x+=60){ctx.ellipse(x+((t*20)%60),H*.18+Math.sin(x/90)*10,46,14,0,0,6.28)}ctx.fill();
      parts.forEach(p=>{p.y+=1.2+p.s*.9;if(p.y>H*.72){p.y=H*.2;p.x=Math.random()*W}ctx.fillStyle='rgba(150,205,255,.85)';ctx.beginPath();ctx.ellipse(p.x,p.y,1.4,3.4,0,0,6.28);ctx.fill()});}
    if(mode=='apeiron'){ctx.fillStyle='#12100e';ctx.fillRect(0,0,W,H);
      parts.forEach((p,i)=>{p.a+=.004+p.v*.006;const x=W/2+Math.cos(p.a+i)*W*.32*Math.sin(t*.3+i),y=H/2+Math.sin(p.a*1.3+i)*H*.32;
        const hot=Math.sin(t*.8+i)>.4,wet=Math.cos(t*.6+i)>.5;const col=hot?'255,140,70':wet?'110,170,230':'200,195,185';
        const g=ctx.createRadialGradient(x,y,0,x,y,22+p.s*8);g.addColorStop(0,`rgba(${col},.35)`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(x-60,y-60,120,120)});}
    if(mode=='fire'){ctx.fillStyle='#140b06';ctx.fillRect(0,0,W,H);
      ctx.strokeStyle='rgba(90,150,210,.5)';ctx.lineWidth=2;for(let r=0;r<4;r++){ctx.beginPath();for(let x=0;x<=W;x+=10)ctx.lineTo(x,H*.82+r*7+Math.sin(x/30-t*4+r)*4);ctx.stroke()}
      parts.forEach(p=>{p.y-=1+p.s*.8;p.x+=Math.sin(t*3+p.k)*.8;if(p.y<H*.1){p.y=H*.8;p.x=W*.3+Math.random()*W*.4}const life=(H*.8-p.y)/(H*.7);
        ctx.fillStyle=`rgba(255,${Math.round(220-life*180)},${Math.round(80-life*80)},${1-life})`;ctx.beginPath();ctx.arc(p.x,p.y,p.s*2.4*(1-life*.6),0,6.28);ctx.fill()});}
    if(mode=='one'){ctx.fillStyle='#0f0d0b';ctx.fillRect(0,0,W,H);const R=Math.min(W,H)*.3;
      parts.forEach(p=>{const tx=W/2+Math.cos(p.k*2.4)*R*Math.sqrt(p.k/parts.length),ty=H/2+Math.sin(p.k*2.4)*R*Math.sqrt(p.k/parts.length);p.x+=(tx-p.x)*.05;p.y+=(ty-p.y)*.05;ctx.fillStyle='rgba(242,238,228,.5)';ctx.fillRect(p.x,p.y,2,2)});
      const g=ctx.createRadialGradient(W/2-R*.3,H/2-R*.3,R*.1,W/2,H/2,R);g.addColorStop(0,'#fffdf4');g.addColorStop(1,'#a8a294');ctx.globalAlpha=Math.min(1,t*.6);ctx.fillStyle=g;ctx.beginPath();ctx.arc(W/2,H/2,R,0,6.28);ctx.fill();ctx.globalAlpha=1;}
    if(vis&&!reduce())raf=requestAnimationFrame(frame);};
  const set=k=>{const a=ARCHE[k];mode=a.k;t=0;init();el.querySelectorAll('.ar-btns button').forEach((b,j)=>b.classList.toggle('on',j==k));el.querySelector('.ar-q').textContent=a.q;el.querySelector('.ck-note').textContent=a.d;cancelAnimationFrame(raf);frame()};
  el.querySelector('.ar-btns').addEventListener('click',e=>{const b=e.target.closest('button');if(b)set(+b.dataset.k)});
  new ResizeObserver(()=>{size();cancelAnimationFrame(raf);frame()}).observe(cv);
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;cancelAnimationFrame(raf);if(vis)frame()}).observe(el);
  size();set(0);};
at('l1-1',1,'arche');

/* 1-2 反詰法 */
AN.socratic=dialogue({title:'蘇格拉底的反詰法：甚麼是勇氣？（改編自柏拉圖《拉凱斯篇》）',boardTitle:'定義的命運',
cast:{so:{n:'蘇格拉底',id:'socrates',side:'l'},la:{n:'拉凱斯（雅典將軍）',c:'#2f5d8a',side:'r'}},
lines:[
{w:'_',t:'兩位雅典將軍在討論應否讓孩子學習武裝格鬥。蘇格拉底把話題轉向一個更根本的問題。'},
{w:'so',t:'拉凱斯，你是身經百戰的將軍。告訴我，甚麼是勇氣？'},
{w:'la',t:'這很容易。一個人在戰場上守住崗位、不退縮、抵抗敵人，他就是勇敢的。',b:[{id:1,t:'定義一：勇氣 = 守住崗位，不退縮'}]},
{w:'so',t:'說得好。但有些騎兵一邊撤退一邊作戰，佯裝敗退再回頭反攻。他們不勇敢嗎？',b:[{id:1,s:'broken',why:'反例：佯退反擊的騎兵也很勇敢'}]},
{w:'la',t:'嗯……你說得對，我只想到了步兵的例子。'},
{w:'so',t:'我想問的是所有情況下的勇氣：戰場上的、海上的、面對疾病和貧窮的，甚至抵抗慾望和享樂的。它們共同的是甚麼？'},
{w:'la',t:'那麼，勇氣就是靈魂的一種堅持。',b:[{id:2,t:'定義二：勇氣 = 靈魂的堅持'}]},
{w:'so',t:'勇氣是美好的事嗎？'},{w:'la',t:'當然，是最美好的事之一。'},
{w:'so',t:'那麼愚蠢的堅持呢？明知是錯還固執到底，甚至傷害自己和別人，這也美好嗎？'},
{w:'la',t:'不，那是有害的。',b:[{id:2,s:'broken',why:'反例：愚蠢的堅持不美好，所以不是勇氣'}]},
{w:'so',t:'所以不是所有堅持都是勇氣。也許是「有智慧的堅持」？',b:[{id:3,t:'定義三：勇氣 = 有智慧的堅持'}]},
{w:'so',t:'一個人知道援軍快到、敵人比自己弱，於是堅持作戰；另一個人沒有這些把握，仍然堅持下去。誰更勇敢？'},
{w:'la',t:'當然是後者。'},
{w:'so',t:'可是後者的堅持比較「不智慧」。我們剛才說有智慧的堅持才是勇氣，現在卻說較不智慧的更勇敢。',b:[{id:3,s:'broken',why:'矛盾：越有把握，反而越不勇敢？'}]},
{w:'la',t:'我……竟然說不出心中明明知道的東西。真令人惱火！'},
{w:'_',t:'對話以困惑（aporia）結束。三個定義都倒下了，但他們清楚知道了：「勇氣」比他們以為的複雜得多。這就是蘇格拉底說的「自知無知」。'}]});
at('l1-2',1,'socratic');

/* 1-4 讀論證 */
AN.readarg=highlight({title:'拆解一段評論文字',
text:[['學校應該取消校服嗎？我認為應該。'],['研究顯示，學生穿著舒適衣服時更能專注上課','p1'],['。'],['而且','ind'],['，'],['校服每年為家庭帶來一筆不少的開支','p2'],['。'],['因此','ind'],['，'],['取消校服對學生和家庭都有好處','c'],['。']],
steps:[
{t:'先讀一次',d:'第一次閱讀，不要急著同意或反對。先問：作者想令我相信甚麼？'},
{t:'第一步：找結論',show:['c'],d:'「因此」之後的句子是作者真正想證明的。注意開頭的「我認為應該」只是立場的宣佈，論證要支持的是「取消校服對學生和家庭都有好處」。'},
{t:'第二步：找理由',show:['p1','p2','ind'],d:'「而且」、「因此」是指示詞。兩個理由：學生更專注，以及家庭省錢。'},
{t:'第三步：寫成標準形式',d:'把前提逐條列出，結論放在最後。',form:{p:['學生穿著舒適衣服時更能專注上課。','校服為家庭帶來一筆不少的開支。'],c:'取消校服對學生和家庭都有好處。'}},
{t:'第四步：補上隱藏前提',d:'由「有好處」怎樣去到開頭的立場「學校應該取消校服」？作者其實需要一條沒有說出口的前提。',form:{p:['學生穿著舒適衣服時更能專注上課。','校服為家庭帶來一筆不少的開支。','對學生和家庭有好處的改變，學校就應該實行。'],hidden:[2],c:'學校應該取消校服。'}},
{t:'第五步：評估',d:'隱藏前提 P3 太強了：有好處不代表沒有壞處。校服可能減少學生之間的攀比、增加歸屬感。一個公平的批評者會指出，作者需要說明好處大於壞處。另外，P1 的「研究」是甚麼研究？也值得追問。',form:{p:['學生穿著舒適衣服時更能專注上課。','校服為家庭帶來一筆不少的開支。','對學生和家庭有好處的改變，學校就應該實行。'],hidden:[2],bad:[2],c:'學校應該取消校服。'}}]});
at('l1-4',0,'readarg');

/* ================= 單元二 ================= */
AN.queue=highlight({title:'寫出隱藏前提',
text:[['他每天都遲到','p1'],['，'],['所以','ind'],['他不重視這份工作','c'],['。']],
steps:[
{t:'一句日常說話',d:'看起來很有道理？先別急。'},
{t:'找出結論與前提',show:['c','p1','ind'],d:'「所以」之後是結論，之前是前提。'},
{t:'前提和結論之間有一道缺口',d:'只由「每天遲到」，邏輯上推不出「不重視工作」。中間需要一座橋。',form:{p:['他每天都遲到。'],c:'他不重視這份工作。'}},
{t:'補上隱藏前提',d:'要令論證有效，必須加上一條作者沒有說的前提。',form:{p:['他每天都遲到。','每天遲到的人都不重視自己的工作。'],hidden:[1],c:'他不重視這份工作。'}},
{t:'攻擊最弱的一環',d:'寫出來之後，P2 明顯太強：他可能要照顧家人、交通特別差、身體有病。大部分壞論證的問題，都藏在沒有說出口的前提裏。',form:{p:['他每天都遲到。','每天遲到的人都不重視自己的工作。'],hidden:[1],bad:[1],c:'他不重視這份工作。'}}]});
at('l2-1',1,'queue');

/* 2-3 天鵝 */
css(`.sw-fig{position:relative;border-radius:14px;overflow:hidden;background:linear-gradient(#1b2b40,#0f1a28)}.sw-fig svg{display:block;width:100%;height:auto}
.sw{transition:opacity .5s,transform .6s cubic-bezier(.3,1.5,.5,1)}.sw.hide{opacity:0;transform:translateY(-20px)}
.sw-claim{display:flex;justify-content:space-between;gap:12px;align-items:center;margin-top:12px;flex-wrap:wrap}
.sw-card{font:700 19px "Noto Serif TC",serif;background:#f2eee4;color:#14120f;border-radius:12px;padding:10px 16px;transition:all .6s;position:relative}
.sw-card.crack{background:#5a2a22;color:#ffd0c4;text-decoration:line-through;transform:rotate(-2deg)}
.sw-meter{flex:1 1 220px}.sw-meter span{display:flex;justify-content:space-between;font-size:13.5px;color:#a8a294}.sw-meter i{display:block;height:10px;border-radius:6px;background:#3a362f;overflow:hidden}.sw-meter b{display:block;height:100%;background:#7fd49a;transition:width .5s,background .5s}`);
AN.swans=el=>{
  const SW=(x,y,black,k)=>`<g class="sw hide" data-k="${k}" transform="translate(${x},${y})"><path d="M0,0 Q-6,-26 8,-30 Q16,-31 16,-24 L22,-22 L15,-20 Q10,-26 6,-22 Q2,-10 14,-4 Q38,-14 46,-2 Q40,10 14,10 Q-2,10 0,0Z" fill="${black?'#1a1a1f':'#f4f2ec'}" stroke="${black?'#55556a':'#c9c4b6'}" stroke-width="1.5"/><path d="M15,-24 L22,-22 L15,-20Z" fill="#e05a2a"/><path d="M-8,12 Q20,18 52,12" stroke="#6aa2d4" stroke-width="2" fill="none" opacity=".6"/></g>`;
  const pos=Array.from({length:12},(_,k)=>[40+(k%6)*92,70+Math.floor(k/6)*80]);
  el.innerHTML=head('互動','天鵝都是白色的嗎？歸納的力量與限度')+`<div class="sw-fig"><svg viewBox="0 0 600 260" role="img" aria-label="天鵝觀察">
   <text x="18" y="26" fill="#a8a294" font-size="15" class="sw-place">歐洲的湖泊</text>
   ${pos.map(([x,y],k)=>SW(x,y,false,k)).join('')}${SW(480,220,true,'b')}</svg></div>
   <div class="sw-claim"><div class="sw-card">「所有天鵝都是白色的」</div><div class="sw-meter"><span><em class="sw-n">已觀察 0 隻</em><em class="sw-p">信心 0%</em></span><i><b style="width:0"></b></i></div></div>
   <div class="an-cap" style="min-height:90px"></div><div class="an-ctl"><button class="an-b" data-a="one">觀察一隻天鵝</button><button class="an-b" data-a="ten">一次過觀察</button><button class="an-b p" data-a="aus" disabled>1697 年，到西澳洲去</button><button class="an-b" data-a="re">重來</button></div>`;
  let n=0;const cap=el.querySelector('.an-cap');
  const upd=()=>{const p=n?Math.round((1-1/(n+1))*100):0;el.querySelector('.sw-n').textContent=`已觀察 ${n} 隻`;el.querySelector('.sw-p').textContent=`信心 ${p}%`;el.querySelector('.sw-meter b').style.width=p+'%';el.querySelector('[data-a="aus"]').disabled=n<6;
    cap.innerHTML=n==0?'<p>按「觀察一隻天鵝」。每看到一隻白天鵝，我們對「所有天鵝都是白色」的信心就增加一點。</p>':n<6?`<p>又一隻白天鵝。信心上升了，但留意：<b>信心永遠到不了 100%</b>，因為下一隻可能不同。</p>`:`<p>觀察了 ${n} 隻，全部是白色。幾千年來歐洲人都這樣相信。這是一個合理的歸納結論，但它的結論超出了前提：我們只看過<b>一部分</b>天鵝。</p>`};
  const show=()=>{el.querySelectorAll('.sw[data-k]').forEach(s=>{if(s.dataset.k!='b')s.classList.toggle('hide',+s.dataset.k>=n)})};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a=='one'&&n<12){n++;show();upd()}
    if(a=='ten'){const go=()=>{if(n<12){n++;show();upd();setTimeout(go,reduce()?0:180)}};go()}
    if(a=='aus'){el.querySelector('.sw[data-k="b"]').classList.remove('hide');el.querySelector('.sw-place').textContent='歐洲的湖泊 …… 西澳洲的天鵝河';el.querySelector('.sw-card').classList.add('crack');el.querySelector('.sw-meter b').style.cssText='width:0;background:#ff7b62';el.querySelector('.sw-p').textContent='信心 0%';
      cap.innerHTML='<p><b style="color:#ffd23f">一隻黑天鵝就推翻了結論。</b>荷蘭探險家在 1697 年於西澳洲見到黑天鵝。無論多少正面例子都不能<b>證明</b>全稱命題，但一個反例就能<b>否證</b>它，這正是波普爾否證論的核心。休謨更進一步問：連「未來會像過去」本身，我們也無法證明。</p>';b.disabled=true}
    if(a=='re'){n=0;el.querySelector('.sw[data-k="b"]').classList.add('hide');el.querySelector('.sw-card').classList.remove('crack');el.querySelector('.sw-place').textContent='歐洲的湖泊';el.querySelector('.sw-meter b').style.background='';show();upd()}});
  upd();};
at('l2-3',0,'swans');

/* 2-4 謬誤分類 */
AN.fallacy=sorter({title:'謬誤偵探：把每句話放進正確的分類',bins:['人身攻擊','稻草人','訴諸權威','滑坡謬誤','假兩難','循環論證','事後歸因','訴諸群眾'],cards:[
{t:'「他連大學都沒讀過，他對環保政策的意見不值一聽。」',a:0,why:'攻擊說話者的學歷，而不是他的論點。'},
{t:'「你說要減少功課？即是你覺得學生甚麼都不用學！」',a:1,why:'把「減少功課」扭曲成「甚麼都不用學」。'},
{t:'「這位人氣歌手說這種保健品能預防感冒，所以一定有效。」',a:2,why:'歌手不是醫學專家，而且權威不能取代證據。'},
{t:'「如果容許上課飲水，下一步就會有人吃零食，然後課堂就會變成茶餐廳。」',a:3,why:'沒有證明每一步都必然發生。'},
{t:'「你不是支持我，就是反對我。」',a:4,why:'忽略了「部分同意」或「中立」等其他可能。'},
{t:'「這個人說的話可信，因為他是一個誠實的人；我知道他誠實，因為他自己說的。」',a:5,why:'用他的話證明他可信，又用他可信證明他的話。'},
{t:'「自從新校長上任，學校的成績就進步了，可見都是校長的功勞。」',a:6,why:'先後發生不等於因果，可能有其他原因。'},
{t:'「全班都說這部電影好看，所以它一定是好電影。」',a:7,why:'多數人相信不等於是真的。'},
{t:'「你批評這家公司的做法？你自己都用它的產品！」',a:0,why:'這是「你也一樣」，屬於人身攻擊的一種：他是否使用產品，與批評是否成立無關。'},
{t:'「我穿紅色襪子那天考試特別好，以後考試都要穿。」',a:6,why:'一次巧合不能證明因果關係。'}]});
at('l2-4',3,'fallacy');

/* 2-5 定義檢驗 */
const ICON={
man:'<svg viewBox="0 0 120 90"><circle cx="60" cy="22" r="12" fill="#f0d2b0"/><path d="M46,36 Q60,30 74,36 L76,66 L44,66Z" fill="#e6dccb"/><path d="M52,66 L50,88 M68,66 L70,88" stroke="#e6dccb" stroke-width="7" stroke-linecap="round"/></svg>',
chicken:'<svg viewBox="0 0 120 90"><ellipse cx="60" cy="50" rx="26" ry="20" fill="#f2c6b0"/><circle cx="82" cy="30" r="10" fill="#f2c6b0"/><path d="M90,30 l8,3 l-8,3Z" fill="#e0a43a"/><path d="M80,20 q3,-8 6,0 q3,-8 6,0" fill="#d9442a"/><path d="M52,68 L50,86 M66,68 L68,86" stroke="#e0a43a" stroke-width="4"/><circle cx="84" cy="28" r="1.6" fill="#222"/></svg>',
chair:'<svg viewBox="0 0 120 90"><circle cx="58" cy="18" r="11" fill="#f0d2b0"/><path d="M46,32 Q58,26 70,32 L72,58 L46,58Z" fill="#e6dccb"/><circle cx="52" cy="72" r="16" fill="none" stroke="#a8a294" stroke-width="4"/><path d="M44,58 L80,58 L84,76" stroke="#a8a294" stroke-width="4" fill="none"/></svg>',
penguin:'<svg viewBox="0 0 120 90"><ellipse cx="60" cy="52" rx="20" ry="30" fill="#1c1c22"/><ellipse cx="60" cy="58" rx="12" ry="22" fill="#f4f2ec"/><circle cx="60" cy="24" r="12" fill="#1c1c22"/><path d="M60,28 l10,3 l-10,2Z" fill="#e0a43a"/><path d="M52,82 l-6,4 h10Z M68,82 l6,4 h-10Z" fill="#e0a43a"/></svg>'};
AN.defs=checker({title:'用反例檢驗定義：「人是沒有羽毛的兩足動物」',def:'定義：X 是人，當且僅當 X 沒有羽毛，而且用兩足行走。',cols:['沒有羽毛','用兩足行走'],yes:'是人',no:'不是人',cases:[
{n:'蘇格拉底',pic:ICON.man,story:'一個普通的雅典人。',vals:[1,1],intu:1,note:'定義與直覺一致。但只檢查順利的例子是不夠的。'},
{n:'拔了毛的雞',pic:ICON.chicken,story:'傳說第歐根尼把一隻雞拔光了毛，帶到柏拉圖的學園：「這就是柏拉圖的人！」',vals:[1,1],intu:0,tag:'反例：定義太寬',note:'牠符合定義的所有條件，卻明顯不是人。所以這兩個條件<b>不是充分條件</b>。'},
{n:'坐輪椅的人',pic:ICON.chair,story:'一個因意外失去雙腿行走能力的人。',vals:[1,0],intu:1,tag:'反例：定義太窄',note:'他明顯是人，卻不符合定義。所以「用兩足行走」<b>不是必要條件</b>。'},
{n:'企鵝',pic:ICON.penguin,story:'兩足行走的鳥。',vals:[0,1],intu:0,note:'定義與直覺一致：企鵝有羽毛，所以不是人。'}],start:1});
at('l2-5',1,'defs');
})();
