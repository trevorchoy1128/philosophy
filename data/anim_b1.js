/* 第二批動畫：單元一至三，每課第二個動畫（前綴 zb1-，名稱前綴 b_） */
(function(){const K=window.ANIM_KIT,E=window.ANIM_ENGINES;if(!K||!E)return;const {css,head,at,stepper,reduce,av,PP}=K,AN=window.ANIMS;

/* ---------- 共用樣式 ---------- */
css(`.zb1-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.zb1-tabs button{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4;line-height:1.3}.zb1-tabs button.on{background:#f2eee4;color:#14120f;font-weight:700}
.zb1-svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.zb1-cap{min-height:0;padding:12px 2px 2px}.zb1-cap p{margin:0 0 6px;color:#d6d0c3}.zb1-cap b{color:#ffd23f}
.zb1-so6 .so-bins{grid-template-columns:repeat(3,minmax(0,1fr))}.zb1-so3 .so-bins{grid-template-columns:repeat(3,minmax(0,1fr))}
.zb1-so3 .so-bins button,.zb1-so6 .so-bins button{min-height:60px}.so-bins button small{display:block;font-size:12.5px;color:#a8a294;line-height:1.3}.so-bins button.ok small{color:#d7f5e2}.zb1-so3 .so-fb small,.zb1-so6 .so-fb small{display:none}
@media(max-width:620px){.zb1-so6 .so-bins{grid-template-columns:repeat(2,minmax(0,1fr))}.zb1-so3 .so-bins button{font-size:14px;padding:4px}}
.zb1-after{margin:12px 0 0;padding:10px 14px;border-radius:10px;background:#1c1915;color:#d6d0c3;font-size:15px;border-left:3px solid #c9b458}.zb1-after b{color:#ffd23f}
.zb1-fade{animation:zb1In .5s ease-out both}@keyframes zb1In{from{opacity:0;translate:0 8px}}
.zb1-pulse{animation:zb1P 1.6s ease-in-out infinite}@keyframes zb1P{50%{opacity:.45}}
.zb1-draw{stroke-dasharray:var(--len,600);stroke-dashoffset:var(--len,600);animation:zb1D 1s ease-out forwards}@keyframes zb1D{to{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){.zb1-fade,.zb1-draw,.zb1-pulse{animation:none!important;stroke-dashoffset:0!important}}`);
const tabs=(items,on)=>`<div class="zb1-tabs">${items.map((t,k)=>`<button data-t="${k}" class="${k==on?'on':''}">${t}</button>`).join('')}</div>`;
/* sorter 的包裝：加欄位樣式與結尾提示 */
const sort2=(o,cls,after)=>el=>{E.sorter(o)(el);el.classList.add(cls);if(after)el.insertAdjacentHTML('beforeend',`<p class="zb1-after">${after}</p>`)};

/* ================= 分岔樹小引擎 =================
 o={title,kind,root:{t,s},paths:[{lab,col,nodes:[{t,s,tag}]}×2],merge?,ends?[{t,s,tag}×2],alt?{t,s,tag,from:[ids]},steps:[{t,d,on:'id id',hi:'a'|'b'}]}
 節點 id：r、a0…、b0…、m、ae、be、alt。on 是累積的。*/
css(`.zb1-br{position:relative;margin-top:4px}
.zb1-br>svg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.zb1-br-g{position:relative;display:grid;gap:30px 14px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.zb1-col{display:grid;gap:30px;align-content:start}
.zb1-pk{min-height:46px;border-radius:999px;border:1.5px solid var(--c);background:transparent;color:var(--c);font-weight:700;padding:4px 10px;line-height:1.3;position:relative;z-index:1}
.zb1-pk.on{background:var(--c);color:#14120f}
.zb1-n{position:relative;z-index:1;background:#26221d;border:1.5px solid #3a362f;border-radius:12px;padding:9px 12px;font-size:15px;line-height:1.55;color:#d6d0c3;opacity:.1;transition:opacity .55s,border-color .4s,box-shadow .4s,background .4s}
.zb1-n.on{opacity:1}.zb1-n.dim{opacity:.55}
.zb1-n b{display:block;font:700 15.5px/1.5 "Noto Serif TC",serif;color:#f2eee4}
.zb1-n small{display:block;color:#a8a294;font-size:13.5px;margin-top:3px}
.zb1-n i{font-style:normal;display:inline-block;font-size:12.5px;padding:0 8px;border-radius:999px;margin-bottom:4px;background:#3a362f;color:#f2eee4}
.zb1-n.root,.zb1-n.wide{grid-column:1/-1;justify-self:center;max-width:560px;width:100%;text-align:center}
.zb1-n.root{background:#f2eee4;border-color:#f2eee4}.zb1-n.root b{color:#14120f}.zb1-n.root small{color:#6a655b}
.zb1-n.hi{border-color:var(--c);box-shadow:0 0 0 3px rgb(255 255 255/.06),0 0 22px -4px var(--c)}
.zb1-n.bad{background:#3a1f1a}.zb1-n.good{background:#1f3326}.zb1-n.alt{border-style:dashed}
.zb1-ln{fill:none;stroke:#4a463e;stroke-width:2;opacity:0;transition:opacity .5s}
.zb1-ln.on{opacity:1}.zb1-ln.dash{stroke-dasharray:6 6}
.zb1-ln.hi{stroke:var(--c);stroke-width:3;stroke-dasharray:10 8;animation:zb1Flow 1.1s linear infinite}@keyframes zb1Flow{to{stroke-dashoffset:-18}}
@media(prefers-reduced-motion:reduce){.zb1-ln.hi{animation:none}}
@media(max-width:620px){.zb1-n{font-size:14px;padding:8px 9px}.zb1-n b{font-size:14.5px}.zb1-n small{font-size:13px}.zb1-br-g{gap:26px 10px}}`);
function branch(o){return el=>{
  const P=o.paths,col=k=>P[k].col,nd=(id,x,cls,c)=>x?`<div class="zb1-n ${cls||''}" data-id="${id}" ${c?`style="--c:${c}"`:''}>${x.tag?`<i>${x.tag}</i>`:''}<b>${x.t}</b>${x.s?`<small>${x.s}</small>`:''}</div>`:'';
  el.innerHTML=head(o.kind||'動畫',o.title)+`<div class="zb1-br"><svg aria-hidden="true"></svg><div class="zb1-br-g">
   ${nd('r',o.root,'root')}
   ${P.map((p,k)=>`<div class="zb1-col"><button class="zb1-pk" data-pk="${'ab'[k]}" style="--c:${p.col}">${p.lab}</button>${p.nodes.map((x,j)=>nd('ab'[k]+j,x,x.cls,p.col)).join('')}</div>`).join('')}
   ${o.merge?nd('m',o.merge,'wide '+(o.merge.cls||''),'#f2eee4'):''}
   ${o.ends?o.ends.map((x,k)=>nd('ab'[k]+'e',x,x.cls,col(k))).join(''):''}
   ${o.alt?nd('alt',o.alt,'wide alt '+(o.alt.cls||''),'#c9b458'):''}
  </div></div><div class="an-cap" aria-live="polite" style="min-height:120px"></div>
  <div class="an-ctl"><button class="an-b" data-d="-1">← 上一步</button><div class="an-dots">${o.steps.map((s,j)=>`<button data-j="${j}" aria-label="第 ${j+1} 步：${s.t}"></button>`).join('')}</div><button class="an-b p" data-d="1">下一步 →</button></div>`;
  const wrap=el.querySelector('.zb1-br'),svg=wrap.querySelector('svg'),cap=el.querySelector('.an-cap');
  const ids=['r'];P.forEach((p,k)=>p.nodes.forEach((_,j)=>ids.push('ab'[k]+j)));
  const edges=[];P.forEach((p,k)=>{const L='ab'[k];edges.push(['r',L+'0']);p.nodes.forEach((_,j)=>{if(j)edges.push([L+(j-1),L+j])});const last=L+(p.nodes.length-1);
    if(o.merge){edges.push([last,'m']);if(o.ends)edges.push(['m',L+'e'])}else if(o.ends)edges.push([last,L+'e'])});
  if(o.alt)(o.alt.from||['r']).forEach(f=>edges.push([f,'alt','dash']));
  const grp=id=>id=='r'||id=='m'?'ab':id=='alt'?'':id[0];
  let i=0,vis=new Set(),hi=null;
  const draw=()=>{const R=wrap.getBoundingClientRect();svg.setAttribute('viewBox',`0 0 ${R.width} ${R.height}`);
    const box=id=>{const n=wrap.querySelector(`[data-id="${id}"]`);if(!n)return null;const b=n.getBoundingClientRect();return {x:b.left-R.left+b.width/2,t:b.top-R.top,b:b.bottom-R.top}};
    svg.innerHTML=edges.map(([a,b,d])=>{const A=box(a),B=box(b);if(!A||!B)return '';const y1=A.b,y2=B.t,my=(y1+y2)/2;
      const on=vis.has(a)&&vis.has(b),h=on&&hi&&grp(a).includes(hi)&&grp(b).includes(hi);const c=h?(hi=='a'?col(0):col(1)):'';
      return `<path class="zb1-ln ${on?'on':''} ${h?'hi':''} ${d||''}" style="${c?`--c:${c}`:''}" d="M${A.x},${y1} C${A.x},${my} ${B.x},${my} ${B.x},${y2}"/>`}).join('')};
  const go=j=>{i=Math.max(0,Math.min(o.steps.length-1,j));const s=o.steps[i];vis=new Set();o.steps.slice(0,i+1).forEach(x=>(x.on||'').split(' ').filter(Boolean).forEach(id=>vis.add(id)));hi=s.hi||null;
    wrap.querySelectorAll('.zb1-n').forEach(n=>{const id=n.dataset.id,on=vis.has(id);n.classList.toggle('on',on);n.classList.toggle('hi',!!(on&&hi&&grp(id).includes(hi)&&id!='r'));n.classList.toggle('dim',!!(on&&hi&&!grp(id).includes(hi)))});
    wrap.querySelectorAll('.zb1-pk').forEach(b=>b.classList.toggle('on',b.dataset.pk==hi));
    cap.innerHTML=`<span class="an-n">第 ${i+1} / ${o.steps.length} 步</span><h4>${s.t}</h4><p>${s.d}</p>`;
    el.querySelectorAll('.an-dots button').forEach((b,k)=>b.classList.toggle('on',k==i));
    el.querySelector('[data-d="-1"]').disabled=i==0;el.querySelector('[data-d="1"]').textContent=i==o.steps.length-1?'重新開始 ↺':'下一步 →';draw()};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.d){const d=+b.dataset.d;go(d>0&&i==o.steps.length-1?0:i+d)}else if(b.dataset.j)go(+b.dataset.j);
    else if(b.dataset.pk){const k=o.steps.findIndex(s=>s.hi==b.dataset.pk);if(k>=0)go(k)}});
  const ro=new ResizeObserver(()=>{if(!el.isConnected){ro.disconnect();return}draw()});ro.observe(wrap);
  go(0);}}

/* ================= l1-1 哲學地圖：分類遊戲 ================= */
AN.b_map=sort2({title:'哲學地圖：這個問題屬於哪一個分支？',bins:['形上學<small>甚麼真實存在</small>','知識論<small>我們能知道甚麼</small>','倫理學<small>對錯與好生活</small>','政治哲學<small>國家與正義</small>','邏輯<small>怎樣推理才正確</small>','美學<small>美與藝術</small>'],cards:[
{t:'時間真的會「流逝」嗎？還是過去、現在、未來同樣真實？',a:0,why:'問的是時間本身是怎樣的存在，屬於形上學。'},
{t:'如果一切早已由物理定律決定，人還有自由意志嗎？',a:0,why:'自由意志與決定論是形上學的經典問題（第三單元會談）。它也牽涉倫理學中的責任問題。'},
{t:'我怎樣確定自己現在不是在做夢？',a:1,why:'這是笛卡兒的夢的論證，問的是我們能否確知外在世界，屬於知識論。'},
{t:'只見過白色的天鵝，憑甚麼說「所有天鵝都是白色」？',a:1,why:'這是歸納能否帶來知識的問題，屬於知識論（也牽涉科學哲學）。'},
{t:'為了令朋友開心而說謊，是錯的嗎？',a:2,why:'問的是行為的對錯，屬於倫理學。'},
{t:'人類對動物有沒有道德責任？',a:2,why:'道德關懷的範圍有多大，是倫理學問題。'},
{t:'政府憑甚麼可以強制我交稅、服從法律？',a:3,why:'這是國家權力的正當性問題，政治哲學的核心。'},
{t:'社會財富應該怎樣分配才算公平？',a:3,why:'分配正義屬於政治哲學。它和倫理學關係密切，但焦點是制度。'},
{t:'「如果下雨，地面會濕；地面濕了，所以下過雨。」這個推理對嗎？',a:4,why:'這是「肯定後件」，推理形式出錯，屬於邏輯（第二單元會談）。'},
{t:'一句話可以同時既真又假嗎？',a:4,why:'這涉及「不矛盾律」，是邏輯最基本的原則之一。'},
{t:'一首歌好聽，是歌本身的性質，還是只是聽者的感受？',a:5,why:'美是客觀還是主觀，是美學的核心問題。'},
{t:'一件工廠生產的日用品放進美術館，就成了藝術品嗎？',a:5,why:'「甚麼是藝術」屬於美學（藝術哲學）。'}]},'zb1-so6','<b>提示：</b>分支之間的界線並不嚴格。自由意志屬於形上學，卻直接影響倫理學中的責任問題；分配正義既是倫理學也是政治哲學。哲學的地圖是為了方便出發，不是互不往來的國界。');
at('l1-1',2,'b_map');

/* ================= l1-2 游敘弗倫兩難：分岔樹 ================= */
AN.b_euthyphro=branch({kind:'動畫',title:'游敘弗倫兩難：兩條路，各有代價',
root:{t:'一件事是因為本身是好的，所以神命令它？還是因為神命令它，它才是好的？',s:'改寫自柏拉圖《游敘弗倫篇》'},
paths:[{lab:'甲：因為好，所以神命令',col:'#7fb0e6',nodes:[
  {tag:'推論',t:'「好」有一個獨立於神的意志的標準',s:'神的命令只是在「報告」甚麼是好的。'},
  {tag:'後果',t:'不信神的人，原則上也能憑理性找到這個標準',s:'道德不必以宗教為基礎。'},
  {tag:'代價',t:'神似乎要服從一個在祂之外的標準',s:'神不再是道德的最終來源。',cls:'bad'}]},
 {lab:'乙：因為神命令，所以是好',col:'#ff9b86',nodes:[
  {tag:'推論',t:'在神命令之前，沒有甚麼本身是好或壞',s:'好與壞完全由神的意志決定。'},
  {tag:'後果',t:'假如神命令殘忍，殘忍就會變成好事',s:'道德變得任意。'},
  {tag:'代價',t:'「神是善的」變成空話',s:'它只等於說：神命令祂自己所命令的。',cls:'bad'}]}],
alt:{tag:'第三條路？',t:'好根植於神的本性：既不在神之外，也不是神任意的意志',s:'批評者追問：神的本性是「好」的，是因為它符合好的標準，還是只因為它是神的本性？兩難似乎換個形式再次出現。',from:['a2','b2']},
steps:[
{t:'原本的問題',on:'r',d:'游敘弗倫自信知道甚麼是「虔誠」，蘇格拉底於是問：虔誠的事是因為虔誠，所以被眾神喜愛；還是因為被眾神喜愛，所以才算虔誠？換成現代版本，就是上面這個問題。按左右兩個按鈕，可以直接走其中一條路。'},
{t:'甲路：神的命令依據「好」',on:'a0',hi:'a',d:'游敘弗倫本人選了這一邊：虔誠的事因為本身虔誠，所以被眾神喜愛。這樣說，「好」就有自己的標準，神的命令是根據它而發出的。'},
{t:'甲路的後果與代價',on:'a1 a2',hi:'a',d:'標準既然獨立於神，人原則上可以直接研究這個標準。蘇格拉底指出，「被眾神喜愛」只是虔誠的一個附帶特點，沒有說出虔誠<b>是甚麼</b>。對有神論者來說，代價是神的權威似乎被一個外在標準限制了。'},
{t:'乙路：命令本身創造了「好」',on:'b0',hi:'b',d:'另一個選擇是神聖命令論的強版本：一件事之所以好，正正因為神命令了它。這保住了神作為道德最終來源的地位。'},
{t:'乙路的後果與代價',on:'b1 b2',hi:'b',d:'如果「好」只等於「被命令」，那麼神若命令折磨無辜，折磨就會是好的。我們讚美「神是善的」，也變成同義反覆：神做祂自己所做的事。很多有神論者也不接受這個結果。'},
{t:'能否走第三條路？',on:'alt',d:'一些有神論哲學家主張：好不在神之外，也不是任意的意志，而是神本性的一部分；神的命令必然出於這種本性。這是重要的回應，但批評者認為兩難只是轉移到「神的本性」身上。'},
{t:'兩難的力量',on:'r a0 a1 a2 b0 b1 b2 alt',d:'一個好的兩難，令對方無論選哪一邊都要付出代價。蘇格拉底並沒有用它證明神不存在，而是逼我們弄清楚：「好」與「被命令」到底是甚麼關係。這個問題至今仍是倫理學與宗教哲學的核心。'}]});
at('l1-2',3,'b_euthyphro');

/* ================= l1-3 線喻 ================= */
css(`.zb1-line .seg{transition:opacity .6s,filter .6s}.zb1-line .seg.dim{opacity:.18}.zb1-line .seg.on{filter:drop-shadow(0 0 8px var(--c))}
.zb1-line .lab{transition:opacity .6s}.zb1-line .lab.dim{opacity:.3}
.zb1-line .scene{opacity:0;transition:opacity .7s}.zb1-line .scene.on{opacity:1}
.zb1-line .eq{opacity:0;transition:opacity .6s}.zb1-line.eqon .eq{opacity:1}`);
const LN=[
{k:'eik',n:'想像',g:'eikasia',y0:310,h:40,c:'#8f897c',o:'影子、水中倒影',cave:'牆上的影子'},
{k:'pis',n:'信念',g:'pistis',y0:270,h:60,c:'#c9b458',o:'動物、植物、一切人造物',cave:'火光與矮牆後的器物'},
{k:'dia',n:'數學推理',g:'dianoia',y0:210,h:60,c:'#7fb0e6',o:'借圖形思考的數學對象',cave:'洞外的影子與倒影'},
{k:'noe',n:'理性直觀',g:'noesis',y0:150,h:90,c:'#ffd23f',o:'理型本身，直至「善」',cave:'事物本身、星月、太陽'}];
const lnScene={
eik:`<rect x="390" y="40" width="230" height="270" rx="12" fill="#120f0c"/><rect x="410" y="60" width="190" height="150" fill="#2a2018"/><path d="M450,190 q6,-30 20,-34 l8,-14 l10,12 q18,6 18,36Z" fill="#0b0907"/><path d="M520,190 l8,-40 l14,0 l8,40Z" fill="#0b0907"/><g fill="#3a2e22"><circle cx="440" cy="250" r="10"/><path d="M428,262 h24 l4,38 h-32Z"/><circle cx="500" cy="250" r="10"/><path d="M488,262 h24 l4,38 h-32Z"/><circle cx="560" cy="250" r="10"/><path d="M548,262 h24 l4,38 h-32Z"/></g><path d="M420,274 H590" stroke="#8a7c62" stroke-width="2" stroke-dasharray="4 3"/>`,
pis:`<rect x="390" y="40" width="230" height="270" rx="12" fill="#1a120b"/><ellipse cx="505" cy="250" rx="70" ry="40" fill="#ff8c3a" opacity=".18"/><path class="fl" d="M490,282 q-10,-26 8,-46 q2,18 12,8 q2,-14 -4,-26 q26,18 18,52 q-4,14 -34,12Z" fill="#ff9b3a"/><path class="fl f2" d="M498,282 q-4,-16 6,-26 q6,10 10,4 q8,14 -2,22Z" fill="#ffd23f"/><rect x="400" y="200" width="210" height="18" fill="#3a2a1c"/><g fill="#9a7a52"><path d="M430,200 q-4,-20 6,-30 v-8 h12 v8 q10,10 6,30Z"/><path d="M540,200 l2,-22 q10,-6 24,-4 l8,-12 l6,2 l-2,12 l6,8 l-6,2 l-2,14h-4v-12h-26l-2,12Z"/><circle cx="490" cy="168" r="7"/><path d="M482,176 h16 l-2,24 h-12Z"/></g><text x="505" y="70" text-anchor="middle" fill="#ffb27a" font-size="14">投出影子的實物</text>`,
dia:`<rect x="390" y="40" width="230" height="270" rx="12" fill="#2e5a7a"/><rect x="390" y="200" width="230" height="110" fill="#3f8a5a"/><ellipse cx="505" cy="250" rx="90" ry="24" fill="#5aa0d8"/><g opacity=".55" transform="translate(0,500) scale(1,-1)"><path d="M500,250 v-30 M480,226 l20,-40 l20,40Z" stroke="#1f4a2a" fill="#2f7a40" stroke-width="3"/></g><path d="M500,200 v-30 M478,176 l22,-48 l22,48Z" stroke="#4a3220" fill="#2f7a40" stroke-width="3" opacity=".25"/><path d="M528,204 l60,-6 l-56,14Z" fill="#1e3a26" opacity=".6"/><text x="505" y="70" text-anchor="middle" fill="#e6f2ff" font-size="14">先看倒影，眼睛才不刺痛</text>`,
noe:`<rect x="390" y="40" width="230" height="270" rx="12" fill="#3a6ea0"/><rect x="390" y="230" width="230" height="80" fill="#4a9a5e"/><circle cx="560" cy="96" r="30" fill="#ffd23f"/><circle cx="560" cy="96" r="44" fill="#ffd23f" opacity=".25" class="zb1-pulse"/><path d="M470,232 v-36 M444,204 l26,-56 l26,56Z" stroke="#4a3220" fill="#2f7a40" stroke-width="4"/><circle cx="420" cy="70" r="2" fill="#fff"/><circle cx="450" cy="58" r="1.6" fill="#fff"/><circle cx="500" cy="80" r="1.6" fill="#fff"/><text x="560" y="150" text-anchor="middle" fill="#14120f" font-size="14" font-weight="700">太陽 = 善</text>`};
const LNS=[
{t:'一條被分成兩段的線',d:'在《理想國》第六卷，緊接洞穴寓言之前，柏拉圖請我們想像一條線：先分成不相等的兩段，下段代表<b>可見世界</b>，上段代表<b>可知世界</b>。然後兩段再按同一比例各分為二，得出四段，由下而上，越來越清楚、越來越真實。'},
{t:'第一段：想像（eikasia）',d:'最低一段的對象是影子和水中、光滑表面上的倒影。把影像當作真實，就是最模糊的心靈狀態。對應洞穴：囚徒一生只見過牆上的影子。'},
{t:'第二段：信念（pistis）',d:'第二段是影像的原物：我們周圍的動物、植物和一切人造物。對它們的把握比影子可靠，但仍屬感官世界，只是「意見」（doxa）。對應洞穴：囚徒轉身，看見火光和矮牆後被舉起的器物。'},
{t:'第三段：數學推理（dianoia）',d:'進入可知世界。數學家借助畫出來的正方形、對角線思考，但他關心的是「正方形本身」；他由假設出發向下推出結論，卻不追問假設本身。對應洞穴（常見解讀）：剛走出洞口，先看洞外事物的影子與倒影。'},
{t:'第四段：理性直觀（noesis）',d:'最高一段完全不用圖像，以辯證法由假設向上追問，直到一個「無假設的第一原理」，也就是「善」。對應洞穴：直接看事物本身、晚上看星月，最後直視太陽。太陽令萬物可見，善令理型可知。'},
{t:'一個留給讀者的謎',d:'按柏拉圖的分法，四段的比例是 A：B ＝ C：D ＝（A＋B）：（C＋D）。算一算就會發現：<b>中間兩段（信念與數學推理）必然一樣長</b>。這是否有意為之？學者至今爭論不休。至於線與洞穴如何逐一對應，柏拉圖只說洞穴可以「套用」到前面的說法上，細節屬後人解讀。'}];
AN.b_line=el=>{stepper(el,'柏拉圖的線喻：由影子到善（《理想國》第六卷）',LNS,(stage,i)=>{
  if(!stage.firstChild){stage.innerHTML=`<svg class="zb1-svg zb1-line" viewBox="0 0 640 330" role="img" aria-label="線喻四段與洞穴各階段對應">
    <text x="20" y="30" fill="#a8a294" font-size="13">由下而上：更清楚、更真實</text>
    <path d="M44,316 V50" stroke="#4a463e" stroke-width="2" marker-end="url(#zb1ar)"/><defs><marker id="zb1ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#4a463e"/></marker></defs>
    ${LN.map(s=>`<rect class="seg" data-k="${s.k}" style="--c:${s.c}" x="70" y="${s.y0-s.h}" width="22" height="${s.h}" fill="${s.c}" stroke="#14120f" stroke-width="2"/>
      <g class="lab" data-k="${s.k}"><text x="104" y="${s.y0-s.h/2-4}" fill="${s.c}" font-size="17" font-weight="700">${s.n} <tspan font-size="13" fill="#a8a294" font-style="italic">${s.g}</tspan></text><text x="104" y="${s.y0-s.h/2+16}" fill="#d6d0c3" font-size="13.5">${s.o}</text></g>`).join('')}
        <path d="M66,308 H58 V212 H66" stroke="#a8a294" fill="none" stroke-width="1.5"/><text x="30" y="260" text-anchor="middle" fill="#a8a294" font-size="13" transform="rotate(-90 30 260)">可見世界・意見</text>
    <path d="M66,208 H58 V62 H66" stroke="#a8a294" fill="none" stroke-width="1.5"/><text x="30" y="135" text-anchor="middle" fill="#a8a294" font-size="13" transform="rotate(-90 30 135)">可知世界・知識</text>
    <g class="eq"><path d="M98,270 h272 M98,210 h272 M98,150 h272" stroke="#ff7b62" stroke-dasharray="4 4"/><text x="352" y="245" fill="#ff9b86" font-size="14" font-weight="700">＝</text><text x="352" y="185" fill="#ff9b86" font-size="14" font-weight="700">＝</text></g>
    ${LN.map(s=>`<g class="scene" data-k="${s.k}">${lnScene[s.k]}<rect x="390" y="290" width="230" height="30" fill="#14120f" opacity=".75"/><text x="505" y="310" text-anchor="middle" fill="#f2eee4" font-size="14">洞穴：${s.cave}</text></g>`).join('')}
    <g class="scene" data-k="all"><rect x="390" y="40" width="230" height="270" rx="12" fill="#26221d"/><text x="505" y="150" text-anchor="middle" fill="#d6d0c3" font-size="15">比例 2：3</text><text x="505" y="176" text-anchor="middle" fill="#a8a294" font-size="13.5">可見：可知 ＝ 2：3</text><text x="505" y="198" text-anchor="middle" fill="#a8a294" font-size="13.5">每段再按 2：3 細分</text><text x="505" y="240" text-anchor="middle" fill="#a8a294" font-size="13">（示意比例，柏拉圖只說「不相等」）</text></g>
   </svg>`}
  const on=i>=1&&i<=4?LN[i-1].k:null,sv=stage.querySelector('svg');
  sv.querySelectorAll('.seg,.lab').forEach(x=>{x.classList.toggle('dim',!!on&&x.dataset.k!=on);x.classList.toggle('on',x.dataset.k==on)});
  if(i==0||i==5)sv.querySelectorAll('.seg,.lab').forEach(x=>x.classList.remove('dim','on'));
  if(i==5)['pis','dia'].forEach(k=>sv.querySelector(`.seg[data-k="${k}"]`).classList.add('on'));
  sv.querySelectorAll('.scene').forEach(g=>g.classList.toggle('on',g.dataset.k==(on||(i==0||i==5?'all':''))));
  sv.classList.toggle('eqon',i==5);})(0);};
at('l1-3',1,'b_line');

/* ================= l1-4 善意原則：對話 ================= */
AN.b_charity=E.dialogue({title:'先打稻草人，再回應最強版本：「動物園應該關閉嗎？」',boardTitle:'論點看板',
cast:{q:{n:'阿晴',c:'#2f7a5a',side:'l'},l:{n:'阿樂',c:'#7a4b8c',side:'r'}},
lines:[
{w:'_',t:'哲學學會的辯論練習。題目：城市裏的動物園應該關閉嗎？'},
{w:'q',t:'我認為動物園應該關閉。動物被困在遠小於自然棲息地的空間，長期受苦；而動物園聲稱的保育和教育好處，可以用其他方法達到。',b:[{id:1,t:'阿晴的論點：圈養令動物受苦，而好處可用其他方法達到 ⇒ 應關閉'}]},
{w:'l',t:'即是你想把所有動物放回野外？在動物園出生的老虎一放出去就會餓死！你根本不關心動物。',b:[{id:2,t:'阿樂的回應：「放生」會害死動物'},{id:3,t:'「你根本不關心動物」'}]},
{w:'q',t:'我沒有說要放回野外。動物可以轉到空間大得多的保護區，也可以停止再繁殖展覽用的動物。'},
{w:'_',t:'停一停：阿樂打倒的，是一個比阿晴原意弱得多的版本；最後一句更是針對人而不是論點。',b:[{id:2,s:'broken',why:'稻草人：阿晴說的是「關閉動物園」，不是「把動物放回野外」。'},{id:3,s:'broken',why:'人身攻擊：說對方不關心動物，不能削弱論點本身。'}]},
{w:'l',t:'好，我重新說一次你的論點，你看看對不對：動物園最大的問題是圈養帶來的痛苦；而它的好處，例如保育和教育，不需要圈養也能做到；所以應該關閉。',b:[{id:4,s:'good',t:'最強版本：① 圈養帶來痛苦；② 好處不必靠圈養也能達到；⇒ 應關閉'}]},
{w:'q',t:'對，你說得比我自己還清楚。'},
{w:'l',t:'那我要挑戰的是第二點。有些物種在野外已經絕跡，例如普氏野馬，是靠圈養族群繁殖，後來才重新放歸野外。這類繁殖計劃目前很難用別的方法取代。',b:[{id:5,s:'good',t:'針對前提 ② 的反例：圈養繁殖計劃'}]},
{w:'q',t:'這個反駁很有力。我修正一下：應該關閉以展覽和娛樂為主的動物園，保留以保育為主、空間足夠的繁殖中心。',b:[{id:1,s:'good',t:'修正後的論點：關閉以展覽為主的動物園，保留保育繁殖中心'}]},
{w:'_',t:'打稻草人，雙方甚麼都學不到；回應最強的版本，批評才真正有力，論點也因此進步。這就是善意原則的價值。'}]});
at('l1-4',1,'b_charity');

/* ================= l2-1 三段論的集合圖：拖動 S 找反例 ================= */
css(`.zb1-vn svg{touch-action:none}.zb1-vn .s{cursor:grab}.zb1-vn .s:active{cursor:grabbing}
.zb1-vn-row{display:grid;grid-template-columns:1fr;gap:12px}.zb1-vn-row>div{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:10px;align-items:start}.zb1-vn-row>div .zb1-vn-st{margin:0}
.zb1-vn-arg{background:#1c1915;border-radius:12px;padding:12px 14px;font-size:15.5px;line-height:1.7}
.zb1-vn-arg div{display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid #2c2822}.zb1-vn-arg div:last-of-type{border:0;font-weight:700}
.zb1-vn-arg em{font-style:normal;font-weight:700}.zb1-vn-arg .y{color:#7fd49a}.zb1-vn-arg .n{color:#ff7b62}
.zb1-vn-st{margin-top:10px;padding:10px 12px;border-radius:10px;font-weight:700;transition:background .4s}.zb1-vn-st.ok{background:#1d7a46;color:#fff}.zb1-vn-st.bad{background:#ffd23f;color:#14120f}.zb1-vn-st.wait{background:#26221d;color:#d6d0c3;font-weight:400}
@media(max-width:620px){.zb1-vn-row>div{grid-template-columns:1fr}}`);
const VN=[
{n:'所有…所有…（有效）',valid:1,P:[300,170,140],M:[300,180,92],S:[300,190,38],rule:'in',
 ab:['所有 M 都是 P','所有 S 都是 M','所有 S 都是 P'],ex:['所有貓都是哺乳類','所有波斯貓都是貓','所有波斯貓都是哺乳類'],lab:{P:'哺乳類',M:'貓',S:'波斯貓'},
 tip:'S 被困在 M 之內，而 M 整個在 P 之內。無論你把 S 拖到哪裏，它都走不出 P：前提一真，結論就必然為真。這就是<b>有效</b>。'},
{n:'中詞不周延（無效）',valid:0,M:[300,170,145],P:[220,170,58],S:[220,170,40],rule:'in',
 ab:['所有 P 都是 M','所有 S 都是 M','所有 S 都是 P'],ex:['所有狗都是哺乳類','所有貓都是哺乳類','所有貓都是狗'],lab:{P:'狗',M:'哺乳類',S:'貓'},
 tip:'兩個前提只說 S 和 P 都在 M 裏面，卻沒有說 S 與 P 之間的關係。把 S 拖離 P，前提仍然全真，結論卻假了：一個反例就足以證明這個形式<b>無效</b>。'},
{n:'「有些」…「有些」（無效）',valid:0,M:[300,175,85],P:[390,175,70],S:[300,100,60],rule:'ov',
 ab:['有些 S 是 M','有些 M 是 P','有些 S 是 P'],ex:['有些學生是運動員','有些運動員是職業球員','有些學生是職業球員'],lab:{P:'職業球員',M:'運動員',S:'學生'},
 tip:'（這裏用「重疊」表示「有些」。）S 與 M 重疊、M 與 P 重疊，但兩個重疊可以在 M 的不同部分。只要 S 不碰到 P，前提全真而結論為假，所以這個形式<b>無效</b>。現實中結論碰巧是真的，也不能令推理變得有效。'}];
AN.b_venn=el=>{let k=0,S=[0,0,0],moved=0,ex=true;
  el.innerHTML=head('實驗','三段論的集合圖：拖動 S，試試能否令結論變假')+tabs(VN.map(v=>v.n),0)+`<div class="zb1-vn"><div class="zb1-vn-row"><svg class="zb1-svg" viewBox="0 0 600 340" role="img" aria-label="集合圖：可拖動的 S 圓"></svg>
   <div><div class="zb1-vn-arg"></div><div class="zb1-vn-st wait" aria-live="polite"></div></div></div>
   <div class="an-ctl"><button class="an-b" data-a="ex">切換：例子／符號</button><button class="an-b" data-a="rnd">隨機放一個位置</button><button class="an-b p" data-a="re">重置</button></div><div class="zb1-cap"></div></div>`;
  const sv=el.querySelector('svg'),argB=el.querySelector('.zb1-vn-arg'),st=el.querySelector('.zb1-vn-st'),cap=el.querySelector('.zb1-cap');
  const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const clamp=(p)=>{const v=VN[k],M=v.M;let [x,y]=p;const r=S[2];const dx=x-M[0],dy=y-M[1],L=Math.hypot(dx,dy)||1;
    const lim=v.rule=='in'?M[2]-r-2:M[2]+r-14;if(L>lim){x=M[0]+dx/L*lim;y=M[1]+dy/L*lim}
    x=Math.max(r+4,Math.min(596-r,x));y=Math.max(r+4,Math.min(336-r,y));return [x,y]};
  const concl=()=>{const v=VN[k];return v.rule=='in'?d(S,v.P)<=v.P[2]-S[2]+0.5:d(S,v.P)<S[2]+v.P[2]-8};
  const name=c=>ex?VN[k].lab[c]:c;
  const draw=()=>{const v=VN[k],c=concl();
    const circ=(C,col,lab,ly)=>`<circle cx="${C[0]}" cy="${C[1]}" r="${C[2]}" fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="2.5"/><text x="${C[0]+(v.rule=='ov'&&C==v.P?40:0)}" y="${ly}" text-anchor="middle" fill="${col}" font-size="17" font-weight="700">${lab}</text>`;
    const pY=v.rule=='ov'?v.P[1]-v.P[2]-8:v.P[1]-v.P[2]+20,mY=v.rule=='ov'?v.M[1]+v.M[2]+20:v.M[1]-v.M[2]+20;
    sv.innerHTML=(v.M[2]>v.P[2]?circ(v.M,'#c9b458','M：'+name('M'),mY)+circ(v.P,'#7fb0e6','P：'+name('P'),pY):circ(v.P,'#7fb0e6','P：'+name('P'),pY)+circ(v.M,'#c9b458','M：'+name('M'),mY))
     +`<g class="s" tabindex="0" role="slider" aria-label="S 圓，可用方向鍵移動"><circle cx="${S[0]}" cy="${S[1]}" r="${S[2]}" fill="${c?'#7fd49a':'#ff7b62'}" fill-opacity=".35" stroke="${c?'#7fd49a':'#ff7b62'}" stroke-width="3"/><text x="${S[0]}" y="${S[1]+5}" text-anchor="middle" fill="#fff" font-size="16" font-weight="700" pointer-events="none">S：${name('S')}</text></g>
     <text x="12" y="330" fill="#8f897c" font-size="15">拖動 S（或用方向鍵）</text>`;
    const L=ex?v.ex:v.ab;argB.innerHTML=`<div><span>前提一：${L[0]}</span><em class="y">真</em></div><div><span>前提二：${L[1]}</span><em class="y">真</em></div><div><span>結論：${L[2]}</span><em class="${c?'y':'n'}">${c?'真':'假'}</em></div>`;
    if(!moved){st.className='zb1-vn-st wait';st.textContent='在保持兩個前提為真的情況下，移動 S。'}
    else if(!c){st.className='zb1-vn-st bad';st.textContent='找到反例！前提全真，結論卻假 ⇒ 這個形式無效。'}
    else{st.className='zb1-vn-st '+(v.valid?'ok':'wait');st.textContent=v.valid?'結論仍然成立。你找不到反例：這個形式有效。':'這個位置結論成立，但再試試別的位置……'}
    cap.innerHTML=moved>2||!c?`<p>${v.tip}</p>`:`<p>圖中每個圓代表一類東西，S 必須留在符合前提的位置。問題是：<b>前提全真時，結論可不可能是假？</b></p>`};
  const set=j=>{k=j;S=[...VN[k].S];moved=0;el.querySelectorAll('.zb1-tabs button').forEach((b,q)=>b.classList.toggle('on',q==k));S=[...clamp(S),S[2]];draw()};
  const toSvg=e=>{const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(sv.getScreenCTM().inverse());return [q.x,q.y]};
  let drag=null;
  sv.addEventListener('pointerdown',e=>{if(!e.target.closest('.s'))return;const q=toSvg(e);drag=[q[0]-S[0],q[1]-S[1]];sv.setPointerCapture(e.pointerId);e.preventDefault()});
  sv.addEventListener('pointermove',e=>{if(!drag)return;const q=toSvg(e);const n=clamp([q[0]-drag[0],q[1]-drag[1]]);S=[n[0],n[1],S[2]];moved++;draw()});
  const up=()=>{drag=null};sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
  sv.addEventListener('keydown',e=>{const m={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(!m)return;e.preventDefault();const n=clamp([S[0]+m[0],S[1]+m[1]]);S=[n[0],n[1],S[2]];moved+=3;draw();sv.querySelector('.s').focus()});
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t)set(+b.dataset.t);
    if(b.dataset.a=='ex'){ex=!ex;draw()}if(b.dataset.a=='re')set(k);
    if(b.dataset.a=='rnd'){const n=clamp([40+Math.random()*520,40+Math.random()*260]);S=[n[0],n[1],S[2]];moved+=3;draw()}});
  set(0);};
at('l2-1',2,'b_venn');

/* ================= l2-2 有效／健全：分類遊戲 ================= */
AN.b_validsort=sort2({title:'有效、健全，還是無效？',bins:['有效且健全<small>形式對、前提真</small>','有效但不健全<small>形式對、有假前提</small>','無效<small>形式錯</small>'],cards:[
{t:'所有哺乳類都是動物；所有鯨魚都是哺乳類；所以，所有鯨魚都是動物。',a:0,why:'形式是「所有 M 是 P，所有 S 是 M，所以所有 S 是 P」，有效；兩個前提都真，所以健全。'},
{t:'所有魚都會飛；三文魚是魚；所以，三文魚會飛。',a:1,why:'形式完全正確，但「所有魚都會飛」是假的。有效不保證結論真。'},
{t:'如果香港在日本，香港就在亞洲；香港在日本；所以，香港在亞洲。',a:1,why:'肯定前件，形式有效；但「香港在日本」是假的。留意：結論碰巧是真的，論證仍然不健全。'},
{t:'所有貓都是狗；所有狗都是哺乳類；所以，所有貓都是哺乳類。',a:1,why:'形式有效，結論也真，但前提「所有貓都是狗」是假的，所以不健全。'},
{t:'有些人是老師；我是人；所以，我是老師。',a:2,why:'由「有些人」推不出關於「我」的結論。就算你真的是老師，推理形式仍然無效。'},
{t:'如果下雨，地面會濕；地面濕了；所以，下過雨。',a:2,why:'肯定後件：地面濕也可能是因為灑水。前提真而結論可以假，所以無效。'},
{t:'如果一個數是 4 的倍數，它就是雙數；10 不是 4 的倍數；所以，10 不是雙數。',a:2,why:'否定前件。兩個前提都真，結論卻假（10 是雙數），這正好證明形式無效。'},
{t:'所有正方形都有四條邊；三角形沒有四條邊；所以，三角形不是正方形。',a:0,why:'否定後件，形式有效；前提都真，所以健全，結論必然為真。'}]},'zb1-so3','<b>記住兩條規則：</b>有效只看形式，與前提真假無關；只有「有效 ＋ 前提全真」才保證結論為真。所以「結論是真的」既不代表論證有效，也不代表論證健全。');
at('l2-2',0,'b_validsort');

/* ================= l2-3 古德曼「綠藍」：年份滑桿 ================= */
css(`.zb1-gr input[type=range]{width:100%;accent-color:#7fd49a;height:36px}
.zb1-gr .gem{transition:opacity .4s}.zb1-gr .fut{opacity:0;transition:opacity .6s}.zb1-gr.show .fut{opacity:1}
.zb1-gr-lab{display:flex;justify-content:space-between;color:#d6d0c3;font-size:15px;flex-wrap:wrap;gap:6px}`);
AN.b_grue=el=>{let now=1960,show=false,lang=0;const Y0=1900,Y1=2060,X=y=>40+(y-Y0)/(Y1-Y0)*560;
  const obs=Array.from({length:22},(_,j)=>1904+j*5.8|0);const fut=[2034,2040,2046,2052,2058];
  el.innerHTML=head('互動','古德曼的新歸納之謎：「綠」與「綠藍」')+tabs(['用「綠／藍」說話','用「綠藍／藍綠」說話'],0)+`<div class="zb1-gr"><svg class="zb1-svg" viewBox="0 0 640 300" role="img" aria-label="綠寶石觀察與兩種預測的時間線"></svg>
   <div class="zb1-gr-lab"><label for="zb1-gry">觀察到哪一年：<b class="zb1-gr-y"></b></label><span class="zb1-gr-n"></span></div>
   <input id="zb1-gry" type="range" min="1900" max="2029" value="1960" aria-label="觀察到哪一年">
   <div class="an-ctl"><button class="an-b p" data-a="f">顯示 2030 年後的預測</button></div><div class="zb1-cap" aria-live="polite"></div></div>`;
  const sv=el.querySelector('svg'),wrap=el.querySelector('.zb1-gr'),cap=el.querySelector('.zb1-cap');
  const gem=(x,y,c,cls)=>`<g class="${cls}" transform="translate(${x},${y})"><path d="M-8,-4 L-4,-10 L4,-10 L8,-4 L0,9Z" fill="${c}" stroke="#14120f" stroke-width="1"/><path d="M-8,-4 H8 M-4,-10 L0,-4 L4,-10" stroke="#fff" stroke-opacity=".5" stroke-width="1" fill="none"/></g>`;
  const G='#3fbf6a',B='#4a8fe6';
  const draw=()=>{const seen=obs.filter(y=>y<=now);
    const nm=lang?['假說甲：綠寶石 2030 年前「綠藍」，之後「藍綠」','假說乙：所有綠寶石都是「綠藍」']:['假說甲：所有綠寶石都是綠色','假說乙：所有綠寶石都是「綠藍」'];
    sv.innerHTML=`<rect x="${X(2030)}" y="24" width="${600-X(2030)}" height="236" fill="#26221d"/>
     <line x1="${X(2030)}" y1="20" x2="${X(2030)}" y2="262" stroke="#ff7b62" stroke-dasharray="5 5" stroke-width="2"/><text x="${X(2030)+6}" y="40" fill="#ff9b86" font-size="14" font-weight="700">2030</text>
     <line x1="${X(2026)}" y1="250" x2="${X(2026)}" y2="262" stroke="#f2eee4"/><text x="${X(2026)}" y="292" text-anchor="middle" fill="#a8a294" font-size="13">今天</text>
     <line x1="40" y1="262" x2="600" y2="262" stroke="#4a463e" stroke-width="2"/>${[1900,1950,2000,2050].map(y=>`<text x="${X(y)}" y="280" text-anchor="middle" fill="#8f897c" font-size="13">${y}</text>`).join('')}
     <line x1="${X(now)}" y1="44" x2="${X(now)}" y2="262" stroke="#7fd49a" stroke-width="1.5" opacity=".6"/>
     <text x="40" y="70" fill="#f2eee4" font-size="14.5" font-weight="700">${nm[0]}</text><text x="40" y="170" fill="#f2eee4" font-size="14.5" font-weight="700">${nm[1]}</text>
     ${seen.map(y=>gem(X(y),105,G,'gem')+gem(X(y),205,G,'gem')).join('')}
     ${fut.map(y=>gem(X(y),105,G,'fut')+gem(X(y),205,B,'fut')).join('')}
     <g class="fut"><text x="${(X(2030)+600)/2}" y="135" text-anchor="middle" fill="${G}" font-size="13.5">預測：綠色</text><text x="${(X(2030)+600)/2}" y="235" text-anchor="middle" fill="${B}" font-size="13.5">預測：藍色</text></g>`;
    wrap.classList.toggle('show',show);
    el.querySelector('.zb1-gr-y').textContent=now;el.querySelector('.zb1-gr-n').textContent=`已觀察 ${seen.length} 顆，全部是綠色`;
    el.querySelector('[data-a="f"]').textContent=show?'隱藏預測':'顯示 2030 年後的預測';
    cap.innerHTML=lang==0?(show?`<p><b>兩個假說在 2030 年後分道揚鑣。</b>一顆在 2031 年首次被觀察的綠寶石，假說甲預測它是綠色，假說乙預測它是「綠藍」，即藍色。但直到今天為止，兩者得到的支持<b>完全一樣</b>。我們憑甚麼只相信甲？</p>`
      :`<p>「綠藍」的定義：<b>2030 年前觀察到而且是綠色，或者之後觀察到而且是藍色</b>。拖動滑桿：每一顆在 2030 年前觀察到的綠色綠寶石，既是綠色，也是「綠藍」，同時支持兩個假說。</p>`)
     :`<p>再定義「藍綠」：2030 年前觀察到而且是藍色，或之後觀察到而且是綠色。對一個從小用「綠藍／藍綠」說話的人來說，<b>我們的「綠」才是古怪的、會隨年份轉變的概念</b>（見上方假說甲的寫法）。所以不能簡單說「綠藍」提到時間就不合格。古德曼自己的回應是：「綠」在我們過去的預測中一再被使用，已經「根深蒂固」，所以可以投射；但這是否只是習慣，仍有爭議。</p>`};
  el.querySelector('input').addEventListener('input',e=>{now=+e.target.value;draw()});
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a=='f'){show=!show;draw()}if(b.dataset.t){lang=+b.dataset.t;if(lang)show=true;el.querySelectorAll('.zb1-tabs button').forEach((x,q)=>x.classList.toggle('on',q==lang));draw()}});
  draw();};
at('l2-3',2,'b_grue');

/* ================= l2-4 網上爭論：謬誤看板 ================= */
css(`.dg-it.zb1-fl{background:#33261a;border-left:4px solid #ffd23f}.dg-it.zb1-fl b{color:#ffd23f}`);
AN.b_netfallacy=E.dialogue({title:'網上討論區：每一句回覆犯了甚麼謬誤？',boardTitle:'謬誤看板',
cast:{x:{n:'小雯',c:'#2f5d8a',side:'l'},z:{n:'網友「真相哥」',c:'#8a3a2a',side:'r'}},
lines:[
{w:'_',t:'小雯在學校討論區貼文，建議把小息延長十分鐘。下面陸續有人回覆……'},
{w:'x',t:'我建議學校把小息延長十分鐘。理由有兩個：休息足夠，下一節課會更專注；而且大家有時間去洗手間和喝水。',b:[{id:0,s:'good',t:'小雯的兩個理由：① 更專注 ② 有時間處理生理需要'}]},
{w:'z',t:'你一個中學生懂甚麼教育？回去做功課吧。',b:[{id:1,s:'zb1-fl',t:'<b>人身攻擊</b>',why:'攻擊說話者的年齡和身份，沒有回應任何一個理由。'}]},
{w:'x',t:'我是學生沒錯，但我的理由是否成立，與我的年齡無關。你可以直接回應理由嗎？'},
{w:'z',t:'你即是想學生整天玩，不用上課啦！',b:[{id:2,s:'zb1-fl',t:'<b>稻草人</b>',why:'「延長十分鐘」被扭曲成「整天玩、不用上課」。'}]},
{w:'z',t:'今天延長小息，明天就會要求取消測驗，後天要求取消上課，學校遲早崩潰。',b:[{id:3,s:'zb1-fl',t:'<b>滑坡謬誤</b>',why:'沒有證明每一步都會必然發生。'}]},
{w:'z',t:'而且我身邊的朋友全部都反對你。',b:[{id:4,s:'zb1-fl',t:'<b>訴諸群眾</b>',why:'多少人反對，不決定一個主張是否正確。'}]},
{w:'z',t:'有位著名演員都說過，學生就應該刻苦。',b:[{id:5,s:'zb1-fl',t:'<b>訴諸權威</b>',why:'演員不是教育研究的專家；引述一句話也不是證據。'}]},
{w:'x',t:'這些都不是證據。關於休息與專注的關係，你有甚麼資料可以支持你的看法？'},
{w:'z',t:'你能證明延長小息一定不會令成績下降嗎？不能吧？所以它一定會令成績下降。',b:[{id:6,s:'zb1-fl',t:'<b>訴諸無知</b>',why:'「未能證明不會」不等於「證明了會」。'}]},
{w:'z',t:'總之，你要麼支持嚴格的學校，要麼就是支持放縱學生。',b:[{id:7,s:'zb1-fl',t:'<b>假兩難</b>',why:'可以既重視紀律，又認為適度休息有益。'}]},
{w:'x',t:'我整理一下：以上沒有一句回應了我的兩個理由。如果你能指出延長小息的真正代價，例如放學時間要延後，我們才有討論的基礎。',b:[{id:8,s:'good',t:'值得討論的真問題：延長小息的代價（例如放學延後）'}]},
{w:'_',t:'留意：小雯沒有說「你犯了滑坡謬誤，所以你輸了」，而是指出對方哪一步缺乏證據，再把討論帶回真正值得爭論的地方。謬誤標籤只是工具。'}]});
at('l2-4',3,'b_netfallacy');

/* ================= l2-5 家族相似：遊戲 × 特徵矩陣 ================= */
css(`.zb1-fm{display:grid;grid-template-columns:1fr;gap:12px}.zb1-fm>svg{max-width:520px;margin:0 auto}
.zb1-fm .node{transition:opacity .4s}.zb1-fm .node.dim{opacity:.22}.zb1-fm .edge{transition:opacity .4s,stroke .4s}.zb1-fm .edge.dim{opacity:.08}
.zb1-mx{display:grid;grid-template-columns:minmax(76px,1.4fr) repeat(6,minmax(0,1fr));gap:3px;font-size:13.5px}
.zb1-mx button{min-height:44px;border:0;border-radius:8px;background:#26221d;color:#f2eee4;padding:2px;line-height:1.25;font-size:13px}
.zb1-mx button.on{background:#f2eee4;color:#14120f;font-weight:700}
.zb1-mx .c{display:grid;place-items:center;border-radius:6px;background:#1c1915;min-height:32px;transition:background .35s,outline-color .35s;outline:2px solid transparent}
.zb1-mx .c.y::after{content:"";width:12px;height:12px;border-radius:50%;background:#c9b458}
.zb1-mx .c.hl{background:#3a3424}.zb1-mx .c.miss{outline-color:#ff7b62;background:#3a1f1a}.zb1-mx .c.y.hl::after{background:#ffd23f}
.zb1-mx .g{display:flex;align-items:center;font-size:13.5px;justify-content:flex-start;text-align:start;padding:2px 6px}
`);
const FG=['象棋','足球','單人紙牌','對牆拋接球','蛇梯棋','圍圈唱遊','奧運比賽'];
const FF=['有輸贏','有對手','講技巧','靠運氣','有規則','輕鬆好玩'];
const FM=[[1,1,1,0,1,1],[1,1,1,1,1,1],[1,0,1,1,1,1],[0,0,1,0,0,1],[1,1,0,1,1,1],[0,0,0,0,1,1],[1,1,1,0,1,0]];
AN.b_family=el=>{let f=-1,g=-1,timers=[];
  const pos=FG.map((_,j)=>{const a=-Math.PI/2+j*2*Math.PI/FG.length;return [200+Math.cos(a)*130,165+Math.sin(a)*105]});
  const share=(a,b)=>FM[a].reduce((s,v,j)=>s+(v&&FM[b][j]),0);
  el.innerHTML=head('互動','家族相似：「遊戲」有沒有一個共同本質？')+`<div class="zb1-fm"><svg class="zb1-svg" viewBox="0 0 400 340" role="img" aria-label="遊戲之間的相似網絡"></svg>
   <div><div class="zb1-mx"><span></span>${FF.map((x,j)=>`<button data-f="${j}" aria-label="特徵：${x}">${x}</button>`).join('')}
   ${FG.map((x,i)=>`<button class="g" data-g="${i}">${x}</button>${FM[i].map((v,j)=>`<span class="c ${v?'y':''}" data-i="${i}" data-j="${j}"></span>`).join('')}`).join('')}</div></div></div>
   <div class="an-ctl"><button class="an-b p" data-a="scan">逐一檢查：有沒有全部共有的特徵？</button><button class="an-b" data-a="clr">清除</button></div><div class="zb1-cap" aria-live="polite"></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.zb1-cap');
  const draw=()=>{let e='';for(let a=0;a<FG.length;a++)for(let b=a+1;b<FG.length;b++){const s=share(a,b);if(s<3)continue;
      const on=f>=0?FM[a][f]&&FM[b][f]:g>=0?(a==g||b==g):true;e+=`<line class="edge ${on?'':'dim'}" x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" stroke="${f>=0&&on?'#ffd23f':'#7a7262'}" stroke-width="${(s-2)*1.3}" stroke-opacity=".75"/>`}
    sv.innerHTML=e+FG.map((x,i)=>{const on=f>=0?FM[i][f]:g>=0?(i==g||share(i,g)>=3):true;const[px,py]=pos[i];
      return `<g class="node ${on?'':'dim'}"><circle cx="${px}" cy="${py}" r="${i==g?26:22}" fill="${f>=0&&on?'#ffd23f':'#2f5d8a'}" stroke="#f2eee4" stroke-width="${i==g?3:1.5}"/><text x="${px}" y="${py+(py>165?42:-30)}" text-anchor="middle" fill="#f2eee4" font-size="14">${x}</text></g>`}).join('')
      +`<text x="12" y="332" fill="#8f897c" font-size="13">線越粗＝共有特徵越多（只畫共有 3 項以上）</text>`;
    el.querySelectorAll('.zb1-mx [data-f]').forEach(b=>b.classList.toggle('on',+b.dataset.f==f));el.querySelectorAll('.zb1-mx [data-g]').forEach(b=>b.classList.toggle('on',+b.dataset.g==g));
    el.querySelectorAll('.zb1-mx .c').forEach(c=>{const i=+c.dataset.i,j=+c.dataset.j;c.classList.toggle('hl',j==f||i==g);c.classList.remove('miss')});};
  const capF=()=>{if(f<0&&g<0){cap.innerHTML='<p>點擊上方的<b>特徵</b>，看看哪些遊戲有它；點擊左邊的<b>遊戲</b>，看看它和誰最相似。維根斯坦說：不要先假定「一定有共同點」，而要「去看」。</p>';return}
    if(f>=0){const n=FM.filter(r=>r[f]).length,miss=FG.filter((_,i)=>!FM[i][f]);cap.innerHTML=`<p><b>${FF[f]}</b>：${FG.length} 個遊戲中有 ${n} 個。沒有這個特徵的：${miss.join('、')}。</p>`}
    else{const best=FG.map((_,i)=>i).filter(i=>i!=g).sort((a,b)=>share(g,b)-share(g,a)).slice(0,2);cap.innerHTML=`<p><b>${FG[g]}</b> 與「${FG[best[0]]}」共有 ${share(g,best[0])} 項特徵，與「${FG[best[1]]}」共有 ${share(g,best[1])} 項。它像這個的一部分，又像那個的另一部分。</p>`}};
  const clr=()=>{timers.forEach(clearTimeout);timers=[]};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;clr();
    if(b.dataset.f!=null){const j=+b.dataset.f;f=f==j?-1:j;g=-1;draw();capF()}
    else if(b.dataset.g!=null){const j=+b.dataset.g;g=g==j?-1:j;f=-1;draw();capF()}
    else if(b.dataset.a=='clr'){f=-1;g=-1;draw();capF()}
    else if(b.dataset.a=='scan'){g=-1;const R=reduce();
      const step=j=>{if(!el.isConnected)return;if(j>=FF.length){f=-1;draw();el.querySelectorAll('.zb1-mx .c').forEach(c=>{if(!c.classList.contains('y'))c.classList.add('miss')});
          cap.innerHTML='<p><b>結果：沒有一個特徵為全部遊戲所共有。</b>紅框是每一欄的「缺口」。遊戲之間只有交錯重疊的相似，就像一個家族的成員：有的像在鼻子，有的像在眼睛。維根斯坦說，一條繩子的強度不在於有一根纖維貫穿全長，而在於許多纖維互相交疊。你可以爭論個別格子該怎樣填，但要找到一個貫穿所有遊戲的特徵，並不容易。</p>';return}
        f=j;draw();const miss=FG.filter((_,i)=>!FM[i][j]);el.querySelectorAll(`.zb1-mx .c[data-j="${j}"]`).forEach(c=>{if(!c.classList.contains('y'))c.classList.add('miss')});
        cap.innerHTML=`<p>檢查「${FF[j]}」……不是全部都有：缺了${miss.join('、')}。</p>`;
        if(R)step(j+1);else timers.push(setTimeout(()=>step(j+1),1100))};step(0)}});
  draw();capF();};
at('l2-5',2,'b_family');

/* ================= l3-1 笛卡兒循環 ================= */
css(`.zb1-cc [data-min]{transition:opacity .6s}.zb1-cc .loop{transform-box:view-box;transform-origin:320px 190px}
.zb1-cc.st3 .loop{animation:zb1Spin 6s linear infinite}@keyframes zb1Spin{to{rotate:360deg}}
.zb1-cc .ar{transition:stroke .5s}.zb1-cc.st3 .ar{stroke:#ff7b62}.zb1-cc.st3 .arl{fill:#ff9b86}
@media(prefers-reduced-motion:reduce){.zb1-cc.st3 .loop{animation:none}}`);
const CCS=[
{t:'起點：我思，我在',d:'在三波懷疑之後，笛卡兒找到一個確定的起點。他接著問：為甚麼我這麼肯定「我在」？因為我<b>清楚而分明</b>地認識它。於是他提出一條一般規則：凡我清楚分明地認識的，都是真的。'},
{t:'但規則還不安全',d:'笛卡兒自己承認：只要還有一個可能欺騙我的全能者，即使是清楚分明的認識，例如 2＋3＝5，也可能出錯。所以他必須先證明上帝存在，而且不是騙子。'},
{t:'第一支箭：用規則證明上帝',d:'第三沉思的證明：我心中有「無限完美者」的觀念；原因所含的實在性至少要和結果一樣多；所以這個觀念只能來自真正無限完美的上帝。這些前提，笛卡兒都說是憑「自然之光」清楚分明地看見的。'},
{t:'第二支箭：上帝保證規則',d:'完美的上帝不會欺騙，因為欺騙出於缺陷。祂給我的認識能力，只要用得正確（只同意清楚分明的東西），就不會出錯。於是「清楚分明 ⇒ 真」得到保證。'},
{t:'阿爾諾：這是一個圓圈！',d:'神學家阿爾諾在《第四組反駁》（1641）中指出：我們只因為清楚分明地認識到上帝存在，才肯定上帝存在；但要相信清楚分明的認識可靠，又先要肯定上帝存在。兩支箭互相支撐，整個圓圈卻懸在半空。'},
{t:'笛卡兒的回應：當下與記憶',d:'笛卡兒回應：當我<b>正在專注地</b>清楚分明地認識某事時，根本無法懷疑它，所以這一刻不需要上帝。上帝要保證的，是我<b>記得</b>以前證明過、但此刻沒有在專注的結論。這樣第一支箭不依賴上帝，圓圈就斷開了。'},
{t:'回應成功嗎？',d:'批評者追問：如果當下清楚分明的認識連惡魔也動搖不了，第一沉思中對 2＋3＝5 的懷疑還算數嗎？而且證明上帝的論證有好幾步，不可能「一眼看盡」，本身也要依賴記憶。另一些學者則認為，笛卡兒追求的是一種不會被任何理由推翻的穩固信念，循環並不致命。這仍是笛卡兒研究中的熱門爭論。'}];
AN.b_circle=el=>{stepper(el,'笛卡兒循環：上帝與「清楚分明」互相支撐？',CCS,(stage,i)=>{
  if(!stage.firstChild){stage.innerHTML=`<svg class="zb1-svg zb1-cc" viewBox="0 0 640 340" role="img" aria-label="清楚分明規則與上帝存在之間的循環">
   <defs><marker id="zb1mk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10Z" fill="context-stroke"/></marker></defs>
   <g data-min="0"><rect x="250" y="16" width="140" height="40" rx="20" fill="#ffd23f"/><text x="320" y="42" text-anchor="middle" fill="#14120f" font-size="16" font-weight="700">我思，我在</text>
    <path d="M270,58 C220,90 180,110 160,146" class="ar" stroke="#a8a294" stroke-width="2" fill="none" stroke-dasharray="5 5" marker-end="url(#zb1mk)"/><text x="160" y="96" fill="#a8a294" font-size="13" text-anchor="middle">歸納出規則</text></g>
   <g data-min="0"><rect x="20" y="150" width="230" height="84" rx="14" fill="#26221d" stroke="#7fb0e6" stroke-width="2"/><text x="135" y="182" text-anchor="middle" fill="#7fb0e6" font-size="15" font-weight="700">規則</text><text x="135" y="206" text-anchor="middle" fill="#f2eee4" font-size="14.5">凡清楚分明地認識的</text><text x="135" y="225" text-anchor="middle" fill="#f2eee4" font-size="14.5">都是真的</text></g>
   <g data-min="1"><rect x="390" y="150" width="230" height="84" rx="14" fill="#26221d" stroke="#c9b458" stroke-width="2"/><text x="505" y="182" text-anchor="middle" fill="#c9b458" font-size="15" font-weight="700">上帝</text><text x="505" y="206" text-anchor="middle" fill="#f2eee4" font-size="14.5">存在，而且完美、</text><text x="505" y="225" text-anchor="middle" fill="#f2eee4" font-size="14.5">不會欺騙</text></g>
   <g data-min="1" data-max="1"><text x="505" y="270" text-anchor="middle" fill="#ff9b86" font-size="14">？還沒有證明</text></g>
   <g data-min="2"><path class="ar" d="M200,148 C260,96 380,96 440,148" stroke="#7fb0e6" stroke-width="3" fill="none" marker-end="url(#zb1mk)"/><text class="arl" x="320" y="102" text-anchor="middle" fill="#7fb0e6" font-size="14">① 用清楚分明的前提證明上帝</text></g>
   <g data-min="3"><path class="ar" d="M440,236 C380,290 260,290 200,236" stroke="#c9b458" stroke-width="3" fill="none" marker-end="url(#zb1mk)"/><text class="arl" x="320" y="306" text-anchor="middle" fill="#c9b458" font-size="14" data-max="4" data-min="3">② 上帝保證規則可靠</text><text class="arl" x="320" y="306" text-anchor="middle" fill="#c9b458" font-size="14" data-min="5">② 上帝保證「記得的」證明可靠</text></g>
   <g data-min="4" data-max="4"><g class="loop"><circle cx="320" cy="190" r="34" fill="none" stroke="#ff7b62" stroke-width="2.5" stroke-dasharray="12 8"/></g><text x="320" y="196" text-anchor="middle" fill="#ff9b86" font-size="16" font-weight="700">循環</text></g>
   <g data-min="5"><rect x="262" y="172" width="116" height="38" rx="8" fill="#1f3326" stroke="#7fd49a"/><text x="320" y="196" text-anchor="middle" fill="#7fd49a" font-size="13.5">當下專注：不可疑</text></g>
   <g data-min="6"><text x="320" y="332" text-anchor="middle" fill="#a8a294" font-size="13">爭論未完：證明本身也要靠記憶嗎？</text></g>
  </svg>`}
  const sv=stage.querySelector('svg');sv.classList.toggle('st3',i==4);
  sv.querySelectorAll('[data-min]').forEach(g=>{const mn=+g.dataset.min,mx=g.dataset.max!=null?+g.dataset.max:99;g.style.opacity=i>=mn&&i<=mx?1:0});})(0);};
at('l3-1',3,'b_circle');

/* ================= l3-2 休謨之叉：分類遊戲 ================= */
AN.b_humefork=sort2({title:'休謨之叉：觀念的關係、事實的問題，還是扔進火裏？',bins:['觀念的關係<small>否定會自相矛盾</small>','事實的問題<small>只能靠經驗</small>','扔進火裏<small>兩者皆非</small>'],cards:[
{t:'三乘五等於三十的一半。',a:0,why:'這是休謨自己的例子。單憑思考就能確知，否定它會自相矛盾。'},
{t:'三角形的內角和等於兩直角。',a:0,why:'幾何證明只靠觀念之間的關係，不需要量度任何真實的三角形。'},
{t:'所有單身漢都未婚。',a:0,why:'只要明白詞語的意思就知道是真的；否定它會自相矛盾。'},
{t:'太陽明天會升起。',a:1,why:'休謨的名例：「太陽明天不會升起」同樣可以清楚設想，並不矛盾，所以只能靠經驗。'},
{t:'火會燒傷人的手。',a:1,why:'我們由經驗知道火與灼傷恆常相伴，單憑思考「火」的觀念推不出來。'},
{t:'凱撒在羅馬被刺殺。',a:1,why:'歷史事實，依賴文獻與見證，否定它不會自相矛盾。'},
{t:'靈魂是一種單一、不可毀滅的非物質實體。（經院形上學）',a:2,why:'既不是關於數量的推理，也沒有任何經驗可以檢驗。休謨會說：扔進火裏。'},
{t:'單憑分析「最完美者」這個概念，就能證明它在現實中存在。',a:2,why:'休謨認為，任何事物存在與否都是事實問題，可以設想它不存在而不矛盾，所以不可能單憑概念證明。這種推理他會扔進火裏。'},
{t:'在一切性質背後，有一個永遠感知不到的「實體」承托著它們。',a:2,why:'找不到任何對應的印象，也不是數學推理。休謨認為這類說法沒有內容。'}]},'zb1-so3','<b>想一想：</b>「一切有意義的知識都屬於這兩類」這句話本身，是觀念的關係，還是事實的問題？二十世紀的邏輯實證論繼承了休謨之叉，也面對同一個質疑。');
at('l3-2',2,'b_humefork');

/* ================= l3-3 分析／綜合 × 先驗／後驗 ================= */
css(`.zb1-kg{display:grid;grid-template-columns:64px minmax(0,1fr) minmax(0,1fr);gap:8px}
.zb1-kg .h{display:grid;place-items:center;font:700 15px "Noto Serif TC",serif;color:#a8a294;text-align:center;line-height:1.3}.zb1-kg .h small{display:block;font:400 12.5px "Noto Sans TC",sans-serif}
.zb1-kg .cell{position:relative;min-height:128px;border-radius:12px;border:1.5px dashed #4a463e;background:#1c1915;padding:28px 8px 8px;display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start;cursor:pointer;transition:background .4s,border-color .4s,box-shadow .4s;color:inherit;font:inherit;text-align:start}
.zb1-kg .cell>em{position:absolute;left:10px;top:6px;font-style:normal;font-size:13px;color:#a8a294}
.zb1-kg .cell.sel{border-color:#f2eee4}.zb1-kg .cell.sa{border-color:#ffd23f}.zb1-kg .cell.sa>em{color:#ffd23f}
.zb1-kg .cell.no{background:repeating-linear-gradient(45deg,#1c1915 0 10px,#221e19 10px 20px)}
.zb1-kg .cell.hx::after{content:"休謨：不存在";position:absolute;inset:0;display:grid;place-items:center;background:rgb(58 31 26/.88);color:#ffb3a3;font-weight:700;border-radius:12px}
.zb1-kg .cell.glow{box-shadow:0 0 0 3px rgb(255 210 63/.25),0 0 26px rgb(255 210 63/.3)}
.zb1-kc{background:#f2eee4;color:#14120f;border-radius:999px;padding:6px 12px;font:700 14.5px/1.3 "Noto Serif TC",serif;border:2px solid transparent;min-height:40px}
.zb1-kc.pick{border-color:#ff7b62;box-shadow:0 0 0 3px rgb(255 123 98/.3)}.zb1-kc.in{animation:zb1In .5s;padding:4px 10px;font-size:13.5px;min-height:0}
.zb1-kc.shake{animation:shake .45s}
.zb1-pool{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 4px;min-height:44px}
@media(max-width:520px){.zb1-kg{grid-template-columns:44px minmax(0,1fr) minmax(0,1fr);gap:6px}.zb1-kg .h{font-size:13.5px}}`);
const KC=[
{t:'所有物體都有廣延',a:'aa',w:'康德自己的例子。「物體」的概念本身已包含「佔有空間」，分析概念就知道，不必經驗。'},
{t:'所有單身漢都未婚',a:'aa',w:'「未婚」已包含在「單身漢」之中。'},
{t:'三角形有三條邊',a:'aa',w:'「三條邊」是「三角形」定義的一部分。'},
{t:'所有物體都有重量',a:'sp',w:'康德自己的例子。「重量」不包含在「物體」的概念中，要靠經驗才知道，所以是綜合、後驗。'},
{t:'這朵玫瑰是紅色的',a:'sp',w:'增加了新資訊，而且只能看一看才知道。'},
{t:'7 + 5 = 12',a:'sa',w:'康德認為「12」並不包含在「7、5 與相加」的概念中（所以是綜合），但我們不必數蘋果就確知它必然為真（所以是先驗）。'},
{t:'每一事件都有原因',a:'sa',w:'這正是休謨質疑的因果原則。康德認為「原因」不在「事件」的概念之中，但它是任何經驗得以可能的條件，所以先驗地必然。'},
{t:'兩點之間，直線最短',a:'sa',w:'康德的例子：「直」只是關於方向的概念，不包含「最短」這個量的概念；但我們先驗地確知它。'}];
const KCELL={aa:['分析・先驗','單靠分析概念就知道'],ap:['分析・後驗','空的'],sa:['綜合・先驗','康德的關鍵'],sp:['綜合・後驗','經驗知識']};
AN.b_kantgrid=el=>{let pick=-1,placed=new Set(),view=0;
  el.innerHTML=head('遊戲','把判斷放進康德的 2 × 2 格子')+tabs(['康德的版圖','休謨的版圖'],0)+`<p style="color:#d6d0c3;margin:0 0 8px">先點一張判斷卡，再點它所屬的格子。</p>
   <div class="zb1-kg"><span></span><div class="h">先驗<small>不靠經驗</small></div><div class="h">後驗<small>要靠經驗</small></div>
   <div class="h">分析<small>謂詞在主詞內</small></div><button class="cell" data-c="aa"><em>${KCELL.aa[0]}</em></button><button class="cell no" data-c="ap"><em>${KCELL.ap[0]}</em></button>
   <div class="h">綜合<small>增加新資訊</small></div><button class="cell sa" data-c="sa"><em>${KCELL.sa[0]}</em></button><button class="cell" data-c="sp"><em>${KCELL.sp[0]}</em></button></div>
   <div class="zb1-pool"></div><div class="zb1-cap" aria-live="polite"></div><div class="an-ctl"><span></span><button class="an-b" data-a="re">重來</button></div>`;
  const pool=el.querySelector('.zb1-pool'),cap=el.querySelector('.zb1-cap');
  const drawPool=()=>{pool.innerHTML=KC.map((c,k)=>placed.has(k)?'':`<button class="zb1-kc ${k==pick?'pick':''}" data-k="${k}">${c.t}</button>`).join('')||'<span style="color:#7fd49a">全部放好了！</span>'};
  const setView=()=>{el.querySelectorAll('.zb1-tabs button').forEach((b,q)=>b.classList.toggle('on',q==view));const sa=el.querySelector('[data-c="sa"]');sa.classList.toggle('hx',view==1);sa.classList.toggle('glow',view==0&&placed.size==KC.length);
    if(view==1)cap.innerHTML='<p><b>休謨的版圖</b>只有兩格有東西：觀念的關係（分析、先驗）與事實的問題（綜合、後驗）。所以在休謨看來，「每一事件都有原因」不能先驗地確知，只是習慣。康德的整個計劃，就是要證明左下角那一格<b>不是空的</b>。</p>';
    else if(placed.size<KC.length)cap.innerHTML='<p>提示：先問「謂詞是否已包含在主詞之中？」（分析或綜合），再問「要不要經驗才知道？」（先驗或後驗）。</p>'};
  const done=()=>{cap.innerHTML='<p><b>全部完成。</b>左下角的「先驗綜合判斷」是康德的關鍵：數學和因果原則既增加新知，又必然為真。《純粹理性批判》要解釋它們怎樣可能。右上角一直是空的：既然單靠分析就知道，便不需要經驗。</p><p style="color:#a8a294;font-size:14.5px">後世爭論：弗雷格等人認為算術其實可以化約為邏輯，屬分析；非歐幾何出現後，「直線最短」是否先驗也受到質疑。康德的分類仍是討論的起點，但他的例子並非沒有爭議。</p>';setView()};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.t){view=+b.dataset.t;setView();return}
    if(b.dataset.a=='re'){placed.clear();pick=-1;el.querySelectorAll('.cell .zb1-kc').forEach(x=>x.remove());drawPool();setView();cap.innerHTML='<p>提示：先問「謂詞是否已包含在主詞之中？」（分析或綜合），再問「要不要經驗才知道？」（先驗或後驗）。</p>';return}
    if(b.dataset.k!=null){pick=+b.dataset.k;drawPool();cap.innerHTML=`<p>已選：「${KC[pick].t}」。現在點一個格子。</p>`;return}
    if(b.dataset.c){if(view==1){view=0;setView()}const c=b.dataset.c;if(pick<0){cap.innerHTML=c=='ap'?'<p><b>分析・後驗是空的：</b>如果單靠分析概念就知道，就不需要經驗。</p>':`<p>${KCELL[c][0]}：${KCELL[c][1]}。先在下面選一張卡。</p>`;return}
      const card=KC[pick];
      if(card.a==c){placed.add(pick);b.insertAdjacentHTML('beforeend',`<span class="zb1-kc in">${card.t}</span>`);cap.innerHTML=`<p><b style="color:#7fd49a">正確。</b>${card.w}</p>`;pick=-1;drawPool();if(placed.size==KC.length)done()}
      else{const ch=pool.querySelector(`[data-k="${pick}"]`);if(ch){ch.classList.remove('shake');void ch.offsetWidth;ch.classList.add('shake')}
        cap.innerHTML=c=='ap'?'<p><b>這一格是空的。</b>如果單靠分析概念就知道，就不需要經驗。再想想。</p>':`<p><b style="color:#ffd23f">再想想。</b>${c[0]=='a'?'謂詞真的已包含在主詞之中嗎？':'它真的增加了主詞以外的新資訊嗎？'}${c[1]=='a'?'不靠經驗真的能確知嗎？':'真的需要經驗才知道嗎？'}</p>`}}});
  drawPool();setView();};
at('l3-3',1,'b_kantgrid');

/* ================= l3-4 假穀倉縣 ================= */
css(`.zb1-bn input[type=range]{width:100%;accent-color:#ff7b62;height:36px}
.zb1-bn .truth{opacity:0;transition:opacity .6s}.zb1-bn.rev .truth{opacity:1}.zb1-bn.rev .fake .front{opacity:.55}
.zb1-bn .front{transition:opacity .6s}.zb1-bn .bub{transition:opacity .3s}
.zb1-bn-t{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:10px}
.zb1-bn-t div{background:#26221d;border-radius:10px;padding:8px 6px;text-align:center;font-size:13px;color:#a8a294}.zb1-bn-t b{display:block;font:900 19px "Noto Serif TC",serif;color:#f2eee4}
.zb1-bn-t .y b{color:#7fd49a}.zb1-bn-t .n b{color:#ff7b62}.zb1-bn-t .q b{color:#ffd23f}
@media(max-width:520px){.zb1-bn-t{grid-template-columns:repeat(3,minmax(0,1fr))}}`);
AN.b_barns=el=>{const BX=Array.from({length:8},(_,j)=>70+j*72),REAL=5;let county=1,car=20,rev=false,raf=0;
  const barn=(x,k)=>{const real=county==0||k==REAL;return `<g class="${real?'real':'fake'}" transform="translate(${x},0)">
    <g class="truth">${real?`<path d="M22,226 L40,214 L40,168 L22,150Z" fill="#7a2418"/><path d="M0,150 L-4,150 L22,124 L40,140 L22,150" fill="#5a1a12"/><text x="4" y="241" text-anchor="middle" fill="#7fd49a" font-size="13" font-weight="700">真穀倉</text>`
     :`<path d="M10,226 L34,186 M-10,226 L-30,186" stroke="#a07a4a" stroke-width="4"/><path d="M34,186 L18,150 M-30,186 L-16,150" stroke="#a07a4a" stroke-width="3"/><text x="0" y="241" text-anchor="middle" fill="#ff9b86" font-size="13" font-weight="700">布景</text>`}</g>
    <g class="front"><path d="M-24,226 V156 L0,128 L24,156 V226Z" fill="#b0331f" stroke="#5a1a12" stroke-width="2"/><path d="M-10,226 V188 H10 V226" fill="#f2eee4"/><path d="M-10,188 L10,226 M10,188 L-10,226" stroke="#b0331f" stroke-width="2"/><rect x="-6" y="150" width="12" height="12" fill="#f2eee4"/></g></g>`};
  el.innerHTML=head('實驗','假穀倉縣：看得清楚、信念為真，卻是知識嗎？')+tabs(['普通的縣','假穀倉縣'],1)+`<div class="zb1-bn"><svg class="zb1-svg" viewBox="0 46 640 254" role="img" aria-label="汽車駛過一排穀倉"></svg>
    <label for="zb1-bnr" style="display:block;color:#d6d0c3;margin-top:8px">移動汽車：</label><input id="zb1-bnr" type="range" min="20" max="620" value="20">
    <div class="an-ctl"><button class="an-b p" data-a="go">開車經過</button><button class="an-b" data-a="rev">從背後看</button></div>
    <div class="zb1-bn-t"></div><div class="zb1-cap" aria-live="polite"></div></div>`;
  const sv=el.querySelector('svg'),wrap=el.querySelector('.zb1-bn'),cap=el.querySelector('.zb1-cap'),tb=el.querySelector('.zb1-bn-t'),rng=el.querySelector('input');
  const near=()=>{let k=-1,d=30;BX.forEach((x,j)=>{if(Math.abs(x-car)<d){d=Math.abs(x-car);k=j}});return k};
  const draw=()=>{const k=near();
    sv.innerHTML=`<defs><linearGradient id="zb1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6ea0"/><stop offset="1" stop-color="#9cc2de"/></linearGradient></defs>
     <rect y="46" width="640" height="254" fill="url(#zb1sky)"/><path d="M0,200 Q120,150 260,190 T520,180 T640,190 V300 H0Z" fill="#6a9a4e"/><rect y="226" width="640" height="74" fill="#5a8a44"/>
     ${BX.map((x,j)=>barn(x,j)).join('')}
     <rect y="248" width="640" height="40" fill="#3a362f"/><path d="M0,268 H640" stroke="#d6d0c3" stroke-width="2" stroke-dasharray="16 14"/>
     <g transform="translate(${car},0)"><path d="M-30,270 V254 Q-28,246 -18,246 L-10,234 H14 L24,246 Q32,248 32,256 V270Z" fill="#e0a43a" stroke="#14120f" stroke-width="1.5"/><path d="M-6,238 H12 L19,246 H-12Z" fill="#cfe8ff"/><circle cx="2" cy="242" r="5" fill="#f0d2b0"/><circle cx="-16" cy="272" r="7" fill="#14120f"/><circle cx="18" cy="272" r="7" fill="#14120f"/></g>
     ${k>=0?`<g class="bub"><rect x="${Math.min(520,Math.max(8,car-60))}" y="74" width="112" height="34" rx="17" fill="#f2eee4"/><text x="${Math.min(520,Math.max(8,car-60))+56}" y="97" text-anchor="middle" fill="#14120f" font-size="15" font-weight="700">「那是穀倉。」</text><path d="M${car},108 L${car},122" stroke="#f2eee4" stroke-width="2"/></g>`:''}
     <text x="12" y="66" fill="#14120f" font-size="14" font-weight="700">${county?'假穀倉縣：只有一間是真的':'普通的縣：全部都是真穀倉'}</text>`;
    wrap.classList.toggle('rev',rev);el.querySelector('[data-a="rev"]').textContent=rev?'回到亨利的視角':'從背後看';rng.value=car;
    const real=k>=0&&(county==0||k==REAL);
    const cell=(n,v,cls)=>`<div class="${cls}">${n}<b>${v}</b></div>`;
    tb.innerHTML=k<0?'':cell('相信','✓','y')+cell('信念為真',real?'✓':'✗',real?'y':'n')+cell('有證成','✓','y')+cell('環境中可靠',county?'✗':'✓',county?'n':'y')+cell('是知識？',!real?'✗':county?'？':'✓',!real?'n':county?'q':'y');
    cap.innerHTML=k<0?`<p>亨利開車經過鄉郊，視力正常、天色良好。每看見一間，他就想：「那是穀倉。」移動汽車，或按「開車經過」。${county?'他不知道，這個縣大部分「穀倉」只是從公路上看起來像真的布景板。':''}</p>`
     :!real?'<p>這是一塊布景板。亨利的信念是<b>假</b>的，所以當然不是知識。從公路上看，它和真穀倉一模一樣。</p>'
     :county==0?'<p>在普通的縣，亨利看見穀倉、相信那是穀倉，而且是真的。我們毫不猶豫地說：他<b>知道</b>那是穀倉。</p>'
     :'<p>亨利碰巧看著<b>唯一的真穀倉</b>。信念為真、有證成、也沒有經過任何錯誤推理，和普通的縣裏的情況在他看來完全一樣。但在這個環境，他只要稍稍望向別處，就會被騙。很多人的直覺是：他<b>不知道</b>，只是碰巧對了。可靠論者（高德曼，1976）解釋：在這個環境中，「憑外觀認穀倉」不是一個可靠的過程。</p>'};
  const stop=()=>{cancelAnimationFrame(raf);raf=0};
  const go=()=>{stop();if(reduce()){car=BX[REAL];draw();return}if(car>=615)car=20;let last=0,hold=0;
    const f=t=>{if(!el.isConnected){stop();return}const dt=last?Math.min(50,t-last):0;last=t;
      if(t<hold){raf=requestAnimationFrame(f);return}const prev=car;car+=dt*.08;
      if(BX.some(x=>prev<x&&car>=x)){car=BX.find(x=>prev<x&&car>=x);hold=t+650}
      if(car>=620){car=620;draw();stop();return}draw();raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  rng.addEventListener('input',e=>{stop();car=+e.target.value;draw()});
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.t){county=+b.dataset.t;el.querySelectorAll('.zb1-tabs button').forEach((x,q)=>x.classList.toggle('on',q==county));draw()}
    if(b.dataset.a=='go')go();if(b.dataset.a=='rev'){rev=!rev;draw()}});
  draw();};
at('l3-4',2,'b_barns');

/* ================= l3-5 法蘭克福案例：分岔樹 ================= */
AN.b_frankfurt=branch({kind:'動畫',title:'法蘭克福案例：兩條路，同一票，責任不同',
root:{t:'布萊克已在瓊斯腦中裝好裝置。選舉日，瓊斯會怎樣投票？',s:'裝置只在瓊斯打算不投候選人甲時才會啟動'},
paths:[{lab:'實際發生：瓊斯自己決定',col:'#7fd49a',nodes:[
  {tag:'考慮',t:'瓊斯按自己的理由考慮',s:'例如他認同候選人甲的政綱。'},
  {tag:'決定',t:'他自己決定投甲；裝置在旁監察，從未啟動',cls:'good'}]},
 {lab:'假如：瓊斯傾向不投甲',col:'#ff9b86',nodes:[
  {tag:'偵測',t:'裝置偵測到他想改投別人',s:'瓊斯自己的考慮被中途截斷。'},
  {tag:'介入',t:'裝置啟動，令他改變主意',cls:'bad'}]}],
merge:{t:'瓊斯投票給候選人甲',s:'無論走哪條路，結果都一樣：瓊斯沒有「不投甲」的可能。'},
ends:[{tag:'直覺',t:'要負責',s:'投票出於他自己的理由；裝置只是備而不用。',cls:'good'},{tag:'直覺',t:'不用負責（至少責任大減）',s:'決定是裝置製造的，不是出於他自己。',cls:'bad'}],
alt:{tag:'反駁',t:'「自由的閃光」',s:'裝置要靠某種先兆判斷瓊斯的打算。瓊斯至少還可以出現「不同的先兆」，所以仍保留一點點另有可能。支持法蘭克福的人回應：這麼微弱的可能，似乎不足以成為負責與否的根據。',from:['ae','be']},
steps:[
{t:'傳統原則：要負責，就要能夠另有選擇',on:'r',d:'這條原則稱為「另有可能原則」：一個人只有在本來可以作出其他選擇時，才須為所做的事負責。決定論者與自由意志論者都曾以它為前提。法蘭克福在 1969 年設計了一個反例。'},
{t:'實際發生的路',on:'a0 a1',hi:'a',d:'瓊斯按自己的理由，決定投候選人甲。布萊克的裝置一直在監察，但因為瓊斯本來就打算投甲，所以完全沒有啟動。'},
{t:'結果：他投了甲，而且要負責',on:'m ae',hi:'a',d:'在這條路上，我們評價瓊斯時，看的是他自己的理由與決定。裝置在不在，似乎與他的責任無關。'},
{t:'沒有發生的路',on:'b0 b1',hi:'b',d:'假如瓊斯開始傾向投別人，裝置會立即介入，令他改變主意。這條路實際上沒有發生，但它的存在意味著：瓊斯<b>無論如何</b>都會投甲。'},
{t:'結果相同，責任不同',on:'be',hi:'b',d:'在這條路上，投甲是裝置造成的，我們會說瓊斯不用負責。同一張票，兩條路的責任截然不同：差別在於<b>實際上</b>是甚麼令他投票。'},
{t:'結論：責任不需要「另有可能」',d:'瓊斯不能不投甲（第二條路堵死了），但在實際發生的第一條路上，他仍要負責。所以「另有可能原則」是錯的：責任看的是行為實際上怎樣產生，不是本來可否不同。這對相容論非常有利。'},
{t:'反駁與回應',on:'alt',d:'批評者把焦點放在裝置怎樣「預知」瓊斯的打算。這場爭論至今未完，但法蘭克福案例已改變了自由意志討論的方向：許多哲學家不再只問「能否另作選擇」，而是問行為是否真正出於行動者自己。'}]});
at('l3-5',3,'b_frankfurt');

/* ================= l3-6 里德的老將軍 ================= */
css(`.zb1-rd [data-min]{transition:opacity .6s}.zb1-rd .mem{stroke-dasharray:var(--l);stroke-dashoffset:var(--l);transition:stroke-dashoffset 1.2s ease-out}.zb1-rd .mem.on{stroke-dashoffset:0}
.zb1-rd.st5 .eqbad{animation:zb1Fl 1s ease-in-out 2}@keyframes zb1Fl{50%{opacity:.3}}
@media(prefers-reduced-motion:reduce){.zb1-rd .mem{transition:none}}`);
const RDS=[
{t:'洛克的準則',d:'洛克說：一個人能記得做過某事，做那件事的就是他。記憶延伸到哪裏，人格就延伸到哪裏。里德在《論人的理智能力》（1785）中，用一個勇敢軍官的一生來檢驗這條準則。'},
{t:'小孩：偷果園被罰',d:'一個小孩在學校讀書時，因為偷果園的果子而被鞭打。'},
{t:'軍官：奪得敵旗',d:'他長大後成為軍官，在第一次出征時奪得敵人的軍旗。這時他還清楚記得小時候被鞭打。按洛克的準則：<b>軍官 ＝ 小孩</b>。'},
{t:'將軍：晚年',d:'到了晚年，他成為將軍，記得年輕時奪旗的光榮。按洛克的準則：<b>將軍 ＝ 軍官</b>。'},
{t:'但將軍忘記了童年',d:'將軍已經完全不記得小時候被鞭打。按洛克的準則：<b>將軍 ≠ 小孩</b>。'},
{t:'違反傳遞性',d:'同一性是傳遞的：如果 A＝B，B＝C，那麼必然 A＝C。由前兩步得出「將軍＝小孩」，洛克的準則卻說「將軍≠小孩」。一個理論推出矛盾，必定有地方出錯。'},
{t:'修正：重疊的記憶鏈',d:'後來的心理說修正為：不要求直接記憶，只要求<b>重疊的心理連續</b>。將軍記得軍官時期，軍官記得童年，一環扣一環，像鏈子一樣把將軍與小孩連起來。這樣既保留了洛克的洞見，又避開里德的反例。帕菲特將由此進一步追問：如果連續性有程度之分，同一性還那麼重要嗎？'}];
const rdP=(x,k)=>{const s=k==0?.72:1;return `<g transform="translate(${x},228) scale(${s})">
  ${k==2?'<path d="M-16,-70 L-18,-6 M16,-70 L18,-6" stroke="#2a2a3a" stroke-width="9" stroke-linecap="round"/>':'<path d="M-8,-40 L-10,0 M8,-40 L10,0" stroke="#3a3a4a" stroke-width="8" stroke-linecap="round"/>'}
  <path d="M-20,-96 Q0,-104 20,-96 L22,-38 L-22,-38Z" fill="${k==0?'#6a8ab0':k==1?'#b0331f':'#2a3a6a'}"/>
  ${k>0?'<path d="M-20,-96 L20,-60 M20,-96 L-20,-60" stroke="#f2eee4" stroke-width="2" opacity=".6"/>':''}${k==2?'<circle cx="-10" cy="-78" r="3.5" fill="#ffd23f"/><circle cx="-2" cy="-78" r="3.5" fill="#ffd23f"/><circle cx="6" cy="-78" r="3.5" fill="#c9b458"/>':''}
  <circle cx="0" cy="-114" r="15" fill="#f0d2b0" stroke="#6b5a45" stroke-width="1.4"/>
  ${k==0?'<path d="M-15,-118 Q-12,-132 0,-131 Q12,-132 15,-118 Q6,-124 -15,-118Z" fill="#5a3a22"/><circle cx="26" cy="-70" r="8" fill="#c2311d"/><path d="M26,-78 l2,-5" stroke="#4a3220" stroke-width="2"/>'
   :k==1?'<path d="M-17,-122 H17 L12,-136 H-12Z" fill="#14120f"/><path d="M-15,-114 Q0,-120 15,-114" stroke="#5a3a22" stroke-width="4" fill="none"/><path d="M24,-40 V-150" stroke="#8a7c62" stroke-width="3"/><path d="M24,-150 L66,-140 L24,-124Z" fill="#2f5d8a"/>'
   :'<path d="M-15,-118 Q0,-134 15,-118 Q14,-108 15,-104 Q8,-116 -15,-110Z" fill="#d8d4cc"/><path d="M-8,-102 Q0,-96 8,-102" stroke="#d8d4cc" stroke-width="3" fill="none"/><path d="M-19,-122 H19 L14,-140 H-14Z" fill="#14120f"/><path d="M-14,-131 H14" stroke="#ffd23f" stroke-width="2"/>'}
  </g>`};
AN.b_reid=el=>{stepper(el,'里德的勇敢軍官：記憶理論與傳遞性',RDS,(stage,i)=>{
  if(!stage.firstChild){const X=[110,320,530],arc=(a,b,h,col,cls,dash)=>{const L=Math.abs(b-a)*1.25+60;return `<path class="mem ${cls}" style="--l:${L}" d="M${a},96 C${a},${96-h} ${b},${96-h} ${b},96" stroke="${col}" stroke-width="3" fill="none" ${dash?'stroke-dasharray="7 7"':''}/>`};
   stage.innerHTML=`<svg class="zb1-svg zb1-rd" viewBox="0 0 640 362" role="img" aria-label="小孩、軍官、將軍之間的記憶連結">
    <line x1="30" y1="252" x2="610" y2="252" stroke="#4a463e" stroke-width="2"/>
    ${['小孩・少年時','軍官・青年時','將軍・晚年'].map((t,k)=>`<g data-min="${k+1}">${rdP(X[k],k)}<text x="${X[k]}" y="276" text-anchor="middle" fill="#f2eee4" font-size="17" font-weight="700">${t}</text><text x="${X[k]}" y="297" text-anchor="middle" fill="#a8a294" font-size="15">${['因偷果被鞭打','奪得敵旗','位極將軍'][k]}</text></g>`).join('')}
    <g data-min="0" data-max="0"><text x="320" y="150" text-anchor="middle" fill="#ffd23f" font-size="18" font-weight="700">記得做過某事 ⇒ 做那件事的就是我</text></g>
    ${arc(X[1],X[0],62,'#7fd49a','m1')}<g data-min="2"><text x="215" y="40" text-anchor="middle" fill="#7fd49a" font-size="16">記得被鞭打 ⇒ 同一人</text></g>
    ${arc(X[2],X[1],62,'#7fd49a','m2')}<g data-min="3"><text x="425" y="40" text-anchor="middle" fill="#7fd49a" font-size="16">記得奪旗 ⇒ 同一人</text></g>
    <g data-min="4" data-max="5"><path d="M110,318 H530" stroke="#ff7b62" stroke-width="3" fill="none" stroke-dasharray="7 7"/><path d="M110,306 v24 M530,306 v24" stroke="#ff7b62" stroke-width="3"/><circle cx="320" cy="318" r="13" fill="#14120f" stroke="#ff7b62" stroke-width="2"/><text x="320" y="324" text-anchor="middle" fill="#ff7b62" font-size="16" font-weight="900">✕</text></g>
    <g data-min="4" data-max="4"><text x="320" y="350" text-anchor="middle" fill="#ff9b86" font-size="14">將軍不記得童年 ⇒ 將軍 ≠ 小孩？</text></g>
    <g data-min="5" data-max="5" class="eqbad"><text x="320" y="350" text-anchor="middle" fill="#ffd23f" font-size="15" font-weight="700">將軍＝軍官，軍官＝小孩 ⇒ 將軍＝小孩；洛克卻說 ≠</text></g>
    <g data-min="6">${Array.from({length:14},(_,j)=>{const a=110+j*29,b=a+46;return `<path d="M${a},248 Q${(a+b)/2},${232+(j%2)*4} ${b},248" stroke="#c9b458" stroke-width="2.5" fill="none" opacity=".9"/>`}).join('')}<text x="320" y="330" text-anchor="middle" fill="#c9b458" font-size="14">一環扣一環的重疊記憶：將軍與小孩仍然連在一起</text></g>
   </svg>`}
  const sv=stage.querySelector('svg');sv.classList.toggle('st5',i==5);
  sv.querySelectorAll('[data-min]').forEach(g=>{const mn=+g.dataset.min,mx=g.dataset.max!=null?+g.dataset.max:99;g.style.opacity=i>=mn&&i<=mx?1:0});
  sv.querySelector('.m1').classList.toggle('on',i>=2);sv.querySelector('.m2').classList.toggle('on',i>=3);})(0);};
at('l3-6',1,'b_reid');
})();
