/* 動畫第二批：單元三、四 */
(function(){
const K=window.ANIM_KIT,E=window.ANIM_ENGINES;if(!K||!E)return;
const {css,head,at,stepper,reduce,av}=K,AN=window.ANIMS;

/* ================= 3-1 笛卡兒的懷疑 ================= */
css(`.db{position:relative;min-height:330px;border-radius:14px;background:radial-gradient(circle at 50% 60%,#2a241d,#14120f);padding:18px;overflow:hidden}
.db-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;position:relative;z-index:1}
.db-c{background:#f2eee4;color:#14120f;border-radius:10px;padding:10px 12px;font:700 15.5px/1.45 "Noto Serif TC",serif;transition:all .8s cubic-bezier(.5,0,.3,1);box-shadow:0 4px 10px rgb(0 0 0/.35)}
.db-c small{display:block;font:400 12px "Noto Sans TC",sans-serif;color:#6a655b}
.db-c.gone{opacity:.08;transform:translateY(30px) rotate(-6deg) scale(.9);filter:blur(1px)}
.db-c.me{grid-column:1/-1;text-align:center;font-size:20px}.db-c.me.glow{background:#ffd23f;box-shadow:0 0 0 6px rgb(255 210 63/.25),0 0 50px rgb(255 210 63/.6);transform:scale(1.03)}
.db-dm{position:absolute;right:-30px;top:-20px;width:240px;opacity:0;transition:opacity 1.2s;z-index:0;pointer-events:none}.db.demon .db-dm{opacity:.85}
.db-wave{position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgb(255 123 98/.25),transparent);transform:translateX(-100%);z-index:2;pointer-events:none}.db-wave.go{animation:wave 1.1s ease-in}@keyframes wave{to{transform:translateX(100%)}}
@media(max-width:620px){.db-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}`);
const DB=[['遠處那座塔是圓的','感官',1],['水中的筷子是彎的','感官',1],['我正坐在火爐旁','身體與世界',2],['我有一雙手','身體與世界',2],['窗外有一棵樹','身體與世界',2],['這張紙就在我面前','身體與世界',2],['2 + 3 = 5','數學',3],['正方形有四條邊','數學',3],['1 + 1 = 2','數學',3],['天空是藍色的','身體與世界',2],['我小時候住在法國','記憶',2]];
const DBS=[
{t:'我相信的一切',d:'笛卡兒要把自小接受的信念全部倒出來，只保留絕對不能懷疑的。這些是一個普通人會相信的事。',m:'不需要逐一檢查每個信念，只要攻擊它們的「基礎」。'},
{t:'第一波：感官會出錯',d:'遠看圓的塔，走近原來是方的；筷子放進水裏看似彎曲。感官騙過我一次，就不應完全信任它。',m:'但這只令我們懷疑遠處、細小、不清楚的東西。'},
{t:'第二波：夢的論證',d:'我曾經在夢中以為自己坐在火爐旁，醒來才知道躺在床上。沒有可靠的標記能分辨夢與醒，所以身體和外在世界的一切都可能是夢。',m:'但即使在夢中，2 + 3 仍然等於 5。'},
{t:'第三波：惡魔假設',d:'假設有一個全能而狡猾的惡魔，用盡力量欺騙我，令我每次計算 2 + 3 時都算錯。那麼連數學也可以懷疑。',m:'懷疑推到最極端：還有甚麼是惡魔碰不到的？'},
{t:'不能懷疑的一點',d:'就算惡魔在欺騙我，被欺騙的那個「我」也必須存在。懷疑本身就是一種思想，有思想就有思想者。「我是，我存在」。',m:'這就是笛卡兒重建一切知識的「阿基米德點」。'}];
AN.doubt=el=>{el.classList.add('an-db');stepper(el,'笛卡兒的三波懷疑',DBS,(stage,i)=>{
  if(!stage.firstChild){stage.innerHTML=`<div class="db"><svg class="db-dm" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="dmG"><stop offset="0" stop-color="#5a1f1a"/><stop offset="1" stop-color="#14120f" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="100" fill="url(#dmG)"/><path d="M60,150 Q50,80 80,60 L70,30 L92,52 Q100,48 108,52 L130,30 L120,60 Q150,80 140,150Z" fill="#0b0908"/><path d="M82,92 l14,6 l-14,4Z M118,92 l-14,6 l14,4Z" fill="#ff5a3c"/></svg><div class="db-wave"></div>
   <div class="db-grid">${DB.map(([t,c,w])=>`<div class="db-c" data-w="${w}">${t}<small>${c}</small></div>`).join('')}<div class="db-c me">我在懷疑，所以我在思想；我思想，所以我存在<small>我是，我存在</small></div></div></div>`}
  const db=stage.querySelector('.db');db.classList.toggle('demon',i>=3);
  stage.querySelectorAll('.db-c[data-w]').forEach(c=>c.classList.toggle('gone',+c.dataset.w<=i));
  stage.querySelector('.me').classList.toggle('glow',i==4);
  const w=stage.querySelector('.db-wave');w.classList.remove('go');if(i>=1&&i<=3&&!reduce()){void w.offsetWidth;w.classList.add('go')}})(0);};
at('l3-1',1,'doubt');

/* ================= 3-2 經驗主義三幕 ================= */
css(`.em svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.em-hl{animation:emL 3s ease-in-out forwards}.em-hr{animation:emR 3s ease-in-out forwards}
@keyframes emL{0%,25%{translate:0 0}60%,100%{translate:150px 0}}@keyframes emR{0%,25%{translate:0 0}60%,100%{translate:-150px 0}}
.em-bub{opacity:0;animation:emB .6s 2.2s forwards}@keyframes emB{to{opacity:1}}
.steam{animation:steam 2s ease-in-out infinite}@keyframes steam{50%{translate:0 -6px;opacity:.4}}
.bk-lid{transform-box:fill-box;transform-origin:50% 0;animation:lid 8s infinite}@keyframes lid{0%,20%{scale:1 0}25%,70%{scale:1 1}75%,100%{scale:1 0}}
.bk-tree{animation:tree 8s infinite}@keyframes tree{0%,22%{opacity:1}35%,45%{opacity:.12}55%,100%{opacity:1}}
.bk-out{opacity:0;animation:out 8s infinite}@keyframes out{0%,25%{opacity:0}35%,45%{opacity:1}55%,100%{opacity:0}}
.bk-god{opacity:0;animation:god 8s infinite}@keyframes god{0%,42%{opacity:0}50%,68%{opacity:1}76%,100%{opacity:0}}
.hm-a{animation:hmA 3.2s infinite}.hm-b{animation:hmB 3.2s infinite}@keyframes hmA{0%{translate:0 0}40%,100%{translate:236px 0}}@keyframes hmB{0%,40%{translate:0 0}80%,100%{translate:240px 0}}
.hm-tags span{display:inline-block;margin:4px 6px 0 0;padding:3px 10px;border-radius:999px;background:#26221d;font-size:14px;opacity:.25;transition:opacity .5s}.hm-tags span.on{opacity:1}.hm-tags span.q{background:#5a2a22}
.hm-m{margin-top:8px;font-size:14px;color:#a8a294}.hm-m i{display:block;height:8px;border-radius:5px;background:#3a362f;margin-top:4px;overflow:hidden}.hm-m b{display:block;height:100%;width:0;background:#ffd23f;transition:width .6s}`);
const EMS=[
{t:'洛克：同一盆水，一冷一熱',d:'一隻手先浸熱水，另一隻先浸冰水，然後同時放進中間那盆暖水。熱手覺得它冷，冷手覺得它熱。但兩隻手都同意：盆是圓的，水有這麼多。',m:'冷熱、顏色、味道是「第二性質」，只是物體在我們心中引起的感受；形狀、大小、數量是「第一性質」，真的屬於物體。'},
{t:'柏克萊：沒有人看的時候，樹還在嗎？',d:'柏克萊說，連形狀也只是心中的觀念，我們從未感知過「物質本身」。存在就是被感知。那麼沒有人看的時候，樹會消失嗎？柏克萊的答案是：不會，因為上帝一直在看。',m:'這是觀念論：世上只有心靈和觀念。'},
{t:'休謨：你真的看見了「因果」嗎？',d:'一個桌球撞向另一個，第二個球動了。看多少次都一樣。仔細問自己：你實際看見的是甚麼？只有兩個球接觸、一先一後，而且每次都這樣。「必然連繫」本身，你一次也沒有看見。',m:'所謂因果必然性，是看多了之後心中產生的期待習慣。每重複一次，習慣就加深一點。'}];
AN.empiric=el=>{let hits=0,timer;stepper(el,'經驗主義三幕：洛克、柏克萊、休謨',EMS,(stage,i)=>{clearInterval(timer);
  if(i==0)stage.innerHTML=`<div class="em"><svg viewBox="0 0 600 260" role="img" aria-label="洛克的三盆水">
    ${[[100,'#c2311d','熱水'],[300,'#c9b458','暖水'],[500,'#2f5d8a','冰水']].map(([x,c,t])=>`<path d="M${x-70},150 Q${x-66},214 ${x},214 Q${x+66},214 ${x+70},150Z" fill="#3a362f" stroke="#6a655b" stroke-width="2"/><ellipse cx="${x}" cy="150" rx="70" ry="12" fill="${c}" opacity=".85"/><text x="${x}" y="244" text-anchor="middle" fill="#a8a294" font-size="16">${t}</text>`).join('')}
    <path class="steam" d="M80,128 q-8,-14 0,-28 q8,-14 0,-28 M110,128 q-8,-14 0,-28" stroke="#d9d2c3" stroke-width="2" fill="none" opacity=".7"/>
    <path d="M478,146 l14,-10 l10,12Z M516,148 l10,-12 l12,10Z" fill="#cfe8ff"/>
    <g class="em-hl"><path d="M100,150 L100,70 Q100,56 112,56 L116,56 Q126,56 126,70 L126,150" fill="#f0d2b0" stroke="#6b5a45" stroke-width="1.5"/><path d="M100,150 L100,128 L126,128 L126,150" fill="#e08a70" opacity=".7"/></g>
    <g class="em-hr"><path d="M474,150 L474,70 Q474,56 486,56 L490,56 Q500,56 500,70 L500,150" fill="#f0d2b0" stroke="#6b5a45" stroke-width="1.5"/><path d="M474,150 L474,128 L500,128 L500,150" fill="#8ab4e0" opacity=".7"/></g>
    <g class="em-bub"><rect x="170" y="14" width="110" height="36" rx="18" fill="#cfe8ff"/><text x="225" y="38" text-anchor="middle" font-size="17" font-weight="700" fill="#14120f">好凍！</text><rect x="320" y="14" width="110" height="36" rx="18" fill="#ffc4b0"/><text x="375" y="38" text-anchor="middle" font-size="17" font-weight="700" fill="#14120f">好熱！</text>
     <text x="300" y="196" text-anchor="middle" fill="#f2eee4" font-size="15">形狀：圓 ✓　份量：一盆 ✓</text></g></svg></div>`;
  if(i==1)stage.innerHTML=`<div class="em"><svg viewBox="0 0 600 260" role="img" aria-label="柏克萊的樹">
    <rect width="600" height="260" fill="#1c1915"/><path d="M0,220 L600,220 L600,260 L0,260Z" fill="#2a3a24"/>
    <g class="bk-god"><circle cx="470" cy="60" r="42" fill="#ffd23f" opacity=".15"/><path d="M440,60 Q470,36 500,60 Q470,84 440,60Z" fill="#fff6d8"/><circle cx="470" cy="60" r="9" fill="#14120f"/><text x="470" y="122" text-anchor="middle" fill="#ffd23f" font-size="15">上帝一直在感知</text></g>
    <g class="bk-tree"><path d="M340,220 L336,150 L348,150 L344,220Z" fill="#6b4a33"/><circle cx="342" cy="128" r="36" fill="#4f7a39"/><circle cx="318" cy="146" r="24" fill="#5c8a42"/><circle cx="366" cy="146" r="24" fill="#456e32"/></g>
    <g class="bk-out"><circle cx="342" cy="138" r="46" fill="none" stroke="#a8a294" stroke-width="2" stroke-dasharray="5 6"/><text x="342" y="98" text-anchor="middle" fill="#a8a294" font-size="15">還存在嗎？</text></g>
    <g transform="translate(140,220)"><circle cx="0" cy="-92" r="14" fill="#f0d2b0"/><path d="M-14,-76 Q0,-82 14,-76 L16,-30 L-16,-30Z" fill="#33465a"/><path d="M-8,-30 L-10,0 M8,-30 L10,0" stroke="#33465a" stroke-width="7" stroke-linecap="round"/><ellipse cx="6" cy="-94" rx="4" ry="3" fill="#fff"/><circle cx="7" cy="-94" r="1.8" fill="#14120f"/><rect class="bk-lid" x="1" y="-98" width="10" height="8" fill="#f0d2b0"/></g>
    <path d="M160,128 L290,138" stroke="#ffd23f" stroke-width="1.5" stroke-dasharray="4 6" opacity=".5"/><text x="140" y="248" text-anchor="middle" fill="#a8a294" font-size="14">觀察者</text></svg></div>`;
  if(i==2){hits=0;stage.innerHTML=`<div class="em"><svg viewBox="0 0 600 200" role="img" aria-label="休謨的桌球"><rect x="10" y="10" width="580" height="180" rx="16" fill="#1f3b2c" stroke="#4a3322" stroke-width="10"/>
    <g class="hm-a"><circle cx="60" cy="100" r="22" fill="#f2eee4"/><circle cx="53" cy="92" r="6" fill="#fff" opacity=".7"/></g><g class="hm-b"><circle cx="320" cy="100" r="22" fill="#c2311d"/><circle cx="313" cy="92" r="6" fill="#fff" opacity=".5"/></g>
    <text x="300" y="40" text-anchor="middle" fill="#a8a294" font-size="15" class="hm-n">第 1 次</text></svg>
    <div class="hm-tags"><span data-t="0">接觸 ✓</span><span data-t="1">一先一後 ✓</span><span data-t="2">恆常相伴 ✓</span><span class="q" data-t="3">必然連繫？從未看見</span></div><div class="hm-m">心中的期待習慣<i><b></b></i></div></div>`;
    const tags=[...stage.querySelectorAll('.hm-tags span')];const tick=()=>{hits++;stage.querySelector('.hm-n').textContent=`第 ${hits} 次`;tags.forEach((t,j)=>t.classList.toggle('on',j<Math.min(4,hits)));stage.querySelector('.hm-m b').style.width=Math.min(100,hits*16)+'%'};
    tick();timer=setInterval(()=>{if(!el.isConnected){clearInterval(timer);return}tick()},3200);}})(0);};
at('l3-2',2,'empiric');

/* ================= 3-3 康德的眼鏡 ================= */
css(`.kt-tg{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.kt-tg button{min-height:46px;padding:0 16px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4}.kt-tg button[aria-pressed=true]{background:#ffd23f;color:#14120f;border-color:#ffd23f;font-weight:700}
.kt svg{display:block;width:100%;height:auto;border-radius:12px;background:#14120f}
.kt .fl{animation:kfl 4s linear infinite}@keyframes kfl{from{translate:0 0}to{translate:var(--L) 0}}
.kt .pane{transition:opacity .5s}.kt .pane.off{opacity:.15}
.kt .out>g{opacity:0;transition:opacity .6s}.kt .out>g.on{opacity:1}
.kt .q{animation:qd 5s ease-in-out infinite alternate}@keyframes qd{to{translate:10px -8px}}`);
AN.kant=el=>{let tsp=true,cat=true;
  const blob=(n,L,y0,kind,x0)=>Array.from({length:n},(_,k)=>{const d=-(k/n)*4,y=y0+((k*37)%90)-45;return kind=='fog'?`<circle class="fl" style="--L:${L}px;animation-delay:${d}s" cx="${x0}" cy="${y}" r="${5+k%3*2}" fill="#8f897c" opacity=".35"/>`:kind=='sq'?`<rect class="fl" style="--L:${L}px;animation-delay:${d}s" x="${x0-5}" y="${y-5}" width="10" height="10" fill="#7fb0e6"/>`:`<g class="fl" style="--L:${L}px;animation-delay:${d}s"><rect x="${x0-6}" y="${y-6}" width="12" height="12" rx="2" fill="#ffd23f"/><path d="M${x0+6},${y} l10,0" stroke="#ffd23f" stroke-width="2"/></g>`}).join('');
  el.innerHTML=K.head('互動','康德的眼鏡：心靈怎樣塑造經驗')+`<div class="kt-tg"><button data-f="t" aria-pressed="true">鏡片一：時間與空間</button><button data-f="c" aria-pressed="true">鏡片二：範疇（因果、實體……）</button></div><div class="kt"><svg viewBox="0 0 820 300" role="img" aria-label="物自身經過兩塊鏡片成為現象"></svg></div><div class="an-cap" style="min-height:96px"></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap');
  const draw=()=>{sv.innerHTML=`
    <text x="90" y="34" text-anchor="middle" fill="#a8a294" font-size="15">物自身</text><text x="90" y="54" text-anchor="middle" fill="#6a655b" font-size="12">（不可知）</text>
    <circle cx="90" cy="160" r="70" fill="#2a2620"/>${['?','?','?','?','?'].map((q,k)=>`<text class="q" style="animation-delay:${-k}s" x="${60+k*16}" y="${140+(k%2)*40}" fill="#6a655b" font-size="26" font-weight="900">${q}</text>`).join('')}
    <g>${blob(10,140,160,'fog',165)}</g>
    <g class="pane ${tsp?'':'off'}"><rect x="315" y="60" width="18" height="200" rx="6" fill="#7fb0e6" opacity=".55"/><text x="324" y="48" text-anchor="middle" fill="#7fb0e6" font-size="14">時空</text></g>
    <g>${blob(8,140,160,tsp?'sq':'fog',345)}</g>
    <g class="pane ${cat?'':'off'}"><rect x="495" y="60" width="18" height="200" rx="6" fill="#ffd23f" opacity=".55"/><text x="504" y="48" text-anchor="middle" fill="#ffd23f" font-size="14">範疇</text></g>
    <g>${blob(6,90,160,tsp&&cat?'cat':tsp?'sq':'fog',525)}</g>
    <text x="720" y="34" text-anchor="middle" fill="#f2eee4" font-size="15">我們經驗到的現象</text>
    <rect x="630" y="58" width="180" height="210" rx="12" fill="#1c1915" stroke="#3a362f"/>
    <g class="out">
     <g class="${!tsp?'on':''}"><circle cx="720" cy="160" r="50" fill="#8f897c" opacity=".25"/><text x="720" y="166" text-anchor="middle" fill="#a8a294" font-size="14">一片混沌</text></g>
     <g class="${tsp&&!cat?'on':''}">${[0,1,2,3,4,5].map(k=>`<rect x="${650+(k%3)*52}" y="${100+Math.floor(k/3)*70}" width="16" height="16" fill="#7fb0e6"/><text x="${658+(k%3)*52}" y="${134+Math.floor(k/3)*70}" text-anchor="middle" fill="#6a655b" font-size="11">t${k+1}</text>`).join('')}<text x="720" y="258" text-anchor="middle" fill="#a8a294" font-size="12.5">零散的感覺，沒有聯繫</text></g>
     <g class="${tsp&&cat?'on':''}"><circle cx="672" cy="130" r="16" fill="#f2eee4"/><path d="M690,130 L746,130" stroke="#ffd23f" stroke-width="3"/><path d="M746,124 l10,6 l-10,6Z" fill="#ffd23f"/><rect x="760" y="104" width="34" height="52" fill="#7fb0e6" opacity=".5" stroke="#cfe8ff"/><path d="M770,116 l10,14 l-6,10 M786,120 l-8,12" stroke="#fff" stroke-width="1.5"/>
       <text x="718" y="118" text-anchor="middle" fill="#ffd23f" font-size="13">因為 → 所以</text><text x="672" y="166" text-anchor="middle" fill="#a8a294" font-size="12">實體</text><text x="777" y="174" text-anchor="middle" fill="#a8a294" font-size="12">實體</text>
       <text x="720" y="214" text-anchor="middle" fill="#f2eee4" font-size="13.5">球打破了窗</text><text x="720" y="236" text-anchor="middle" fill="#a8a294" font-size="12">（在某時某地，有因有果）</text></g>
     <g class="${!tsp&&cat?'on':''}"><text x="720" y="200" text-anchor="middle" fill="#ff9b86" font-size="12.5">沒有時空，範疇無處可用</text></g>
    </g>`;
    cap.innerHTML=tsp&&cat?'<h4>兩塊鏡片都戴上</h4><p>雜亂的材料先被排進時間和空間，再由「因果」、「實體」等範疇組織起來，成為一個有秩序的世界。所以「每一事件都有原因」對一切<b>可能的經驗</b>必然有效：不是世界本身保證的，而是我們經驗世界的方式保證的。</p>'
     :tsp?'<h4>只有時空</h4><p>感覺被排進了時間和空間，但它們之間沒有任何聯繫：只是「這裏、那時」的一連串印象。這有點像休謨描述的世界：看見先後，卻沒有因果。</p>'
     :cat?'<h4>只有範疇</h4><p>概念沒有直觀就是空的。康德說：「思想無內容則空，直觀無概念則盲。」沒有時空提供材料，範疇甚麼也組織不了。</p>'
     :'<h4>脫下所有鏡片？</h4><p>我們根本做不到。康德的重點是：時空和範疇是人類經驗的條件，我們永遠戴著這副眼鏡。物自身（左邊）是甚麼樣子，我們無法知道。</p>';};
  el.querySelector('.kt-tg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.f=='t')tsp=!tsp;else cat=!cat;b.setAttribute('aria-pressed',b.dataset.f=='t'?tsp:cat);draw()});draw();};
at('l3-3',2,'kant');

/* ================= 3-4 葛梯爾 ================= */
const clock=(stop)=>`<svg viewBox="0 0 120 90"><circle cx="60" cy="45" r="38" fill="#f2eee4" stroke="#6a655b" stroke-width="3"/>${Array.from({length:12},(_,k)=>`<path d="M${60+Math.cos(k/6*3.1416)*32},${45+Math.sin(k/6*3.1416)*32} L${60+Math.cos(k/6*3.1416)*36},${45+Math.sin(k/6*3.1416)*36}" stroke="#6a655b" stroke-width="2"/>`).join('')}<path d="M60,45 L60,20" stroke="#14120f" stroke-width="3" stroke-linecap="round"/><path d="M60,45 L80,45" stroke="#14120f" stroke-width="4" stroke-linecap="round"/>${stop?'<path d="M30,20 L52,40 L44,46 L70,70" stroke="#c2311d" stroke-width="2" fill="none"/><text x="60" y="88" text-anchor="middle" font-size="11" fill="#ff9b86">昨晚已停</text>':'<text x="60" y="88" text-anchor="middle" font-size="11" fill="#7fd49a">正常運作</text>'}</svg>`;
AN.gettier=E.checker({title:'葛梯爾問題：有證成的真信念就是知識嗎？',def:'傳統定義：S 知道 p，當且僅當 p 為真、S 相信 p、S 有充分理由相信 p。',cols:['p 是真的','S 相信 p','S 有充分理由相信 p'],yes:'知道',no:'不知道',start:1,cases:[
{n:'準確的鐘',pic:clock(0),story:'你看了一眼一向準確的鐘，它顯示三點，你相信現在是三點。現在真的是三點。',vals:[1,1,1],intu:1,note:'三個條件都滿足，直覺也說你知道。'},
{n:'停了的鐘',pic:clock(1),story:'同一個鐘其實昨晚已經停在三點，你不知道。你剛好在下午三點看它，相信現在是三點。',vals:[1,1,1],intu:0,tag:'葛梯爾反例：三個條件都滿足，卻不是知識',note:'你的理由（看鐘）一向可靠，信念也碰巧為真，但真與理由之間的連結是<b>運氣</b>。'},
{n:'史密斯的硬幣',story:'史密斯有充分證據相信「瓊斯會得到工作，而且瓊斯口袋有十個硬幣」，於是推出「得到工作的人口袋有十個硬幣」。結果得到工作的是史密斯自己，而他口袋碰巧也有十個硬幣。',vals:[1,1,1],intu:0,tag:'葛梯爾反例',note:'這是葛梯爾 1963 年原文的第一個例子。史密斯的推理經過一個假前提。'},
{n:'假穀倉縣',story:'你開車經過一個縣，那裏九成「穀倉」都是拍電影用的布景。你碰巧看着唯一一間真穀倉，說：「那是一間穀倉。」',vals:[1,1,1],intu:0,tag:'反例：連「沒有錯誤前提」也不夠',note:'這次你沒有經過任何假前提，只是直接看見。但只要你看的是旁邊那間，你就會錯。這個例子挑戰了「加上無錯誤前提」的修補方案。'},
{n:'亂猜',story:'你沒有看天氣預報，亂猜「明天會下雨」，結果真的下雨。',vals:[1,1,0],intu:0,note:'定義與直覺一致：沒有理由的真信念不是知識。這就是傳統定義要加入第三個條件的原因。'}]});
at('l3-4',1,'gettier');

/* ================= 3-5 拉普拉斯妖 ================= */
css(`.lp-fig{position:relative;height:clamp(240px,34vw,340px);border-radius:14px;overflow:hidden;background:#1f3b2c;border:8px solid #4a3322}.lp-fig canvas{position:absolute;inset:0;width:100%;height:100%}
.lp-tg{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.lp-tg button{min-height:46px;padding:0 16px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4}.lp-tg button.on{background:#f2eee4;color:#14120f;font-weight:700}
.lp-msg{min-height:72px;color:#d6d0c3}`);
AN.laplace=el=>{
  el.innerHTML=K.head('實驗','拉普拉斯妖：把宇宙倒帶再播一次')+`<div class="lp-tg"><button data-m="det" class="on">決定論宇宙</button><button data-m="rnd">加入隨機（量子擲骰）</button></div>
   <div class="lp-fig"><canvas></canvas></div><div class="an-ctl"><button class="an-b p" data-a="run">▶ 開始</button><button class="an-b" data-a="re" disabled>⟲ 倒帶，從完全相同的起點再播一次</button></div><div class="lp-msg" aria-live="polite"><p>紅球代表「你的選擇」。按開始，看它的軌跡。拉普拉斯妖知道所有球的位置和速度，所以它在開始前已經畫出了紅球的整條路線（虛線）。</p></div>`;
  const cv=el.querySelector('canvas'),ctx=cv.getContext('2d');let W=0,H=0,mode='det',prev=null,cur=null,frame=0,raf=0,runs=0;
  const N=7,T=420;
  const seedRng=s=>()=>{s=(s*16807)%2147483647;return(s-1)/2147483646};
  const sim=noisy=>{const r=seedRng(7),b=Array.from({length:N},(_,k)=>({x:.12+((k*0.37)%0.76),y:.18+((k*0.53)%0.64),vx:(r()-.5)*.012,vy:(r()-.5)*.012}));b[0].vx=.009;b[0].vy=.004;const out=[];
    for(let t=0;t<T;t++){for(const p of b){p.x+=p.vx;p.y+=p.vy;if(p.x<.04||p.x>.96)p.vx*=-1;if(p.y<.06||p.y>.94)p.vy*=-1}
      for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=b[i],c=b[j],dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy);if(d<.07&&d>0){const nx=dx/d,ny=dy/d,p=(a.vx-c.vx)*nx+(a.vy-c.vy)*ny;if(p>0){a.vx-=p*nx;a.vy-=p*ny;c.vx+=p*nx;c.vy+=p*ny;if(noisy){a.vx+=(Math.random()-.5)*.003;a.vy+=(Math.random()-.5)*.003}}}}
      out.push(b.map(p=>[p.x,p.y]))}return out};
  const size=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);paint()};
  const path=(tr,upto,style,dash)=>{ctx.beginPath();for(let t=0;t<upto;t++){const[x,y]=tr[t][0];t?ctx.lineTo(x*W,y*H):ctx.moveTo(x*W,y*H)}ctx.strokeStyle=style;ctx.setLineDash(dash||[]);ctx.lineWidth=2.5;ctx.stroke();ctx.setLineDash([])};
  const paint=()=>{ctx.clearRect(0,0,W,H);const R=Math.max(8,Math.min(W,H)*.035);
    if(mode=='det'&&cur)path(cur,T,'rgba(255,210,63,.45)',[4,7]);
    if(prev)path(prev,T,'rgba(242,238,228,.35)');
    if(cur){path(cur,frame,'#ff7b62');cur[Math.min(frame,T-1)].forEach(([x,y],k)=>{ctx.fillStyle=k?'#e9e6df':'#c2311d';ctx.beginPath();ctx.arc(x*W,y*H,R,0,6.28);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(x*W-R*.3,y*H-R*.3,R*.3,0,6.28);ctx.fill()})}};
  const play=()=>{cancelAnimationFrame(raf);frame=0;const st=()=>{frame=Math.min(T,frame+(reduce()?T:3));paint();if(frame<T)raf=requestAnimationFrame(st);else done()};st()};
  const done=()=>{const m=el.querySelector('.lp-msg');el.querySelector('[data-a="re"]').disabled=false;
    if(!prev){m.innerHTML='<p>紅球走完了它的路線，而且完全沿著拉普拉斯妖預先畫好的虛線。現在按「倒帶」：所有球回到<b>完全相同</b>的位置和速度，再播一次。紅球能「選擇」別的路嗎？</p>';return}
    const same=prev[T-1][0][0].toFixed(6)==cur[T-1][0][0].toFixed(6);
    m.innerHTML=same?'<p><b style="color:#ffd23f">兩次完全重疊。</b>在決定論的宇宙裏，同樣的起點必然產生同樣的結果，倒帶一百次也一樣。如果你的大腦也是這樣運作的，那麼在同樣條件下，你「本來可以選擇別的」嗎？這就是不相容論者的挑戰。</p>'
      :'<p><b style="color:#ffd23f">這次路線不同了。</b>但想一想：令它不同的，是碰撞時的隨機擲骰，而不是紅球「自己的決定」。如果你的選擇只是由大腦中的隨機事件決定，那也不像是自由。這就是自由意志論面對的兩難：<b>隨機不等於自主</b>。相容論者會說：自由從來不在於「沒有原因」，而在於行動是否出自你自己的理由。</p>';};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.m){mode=b.dataset.m;el.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));prev=null;cur=sim(mode=='rnd');frame=0;paint();el.querySelector('[data-a="re"]').disabled=true;el.querySelector('.lp-msg').innerHTML=mode=='det'?'<p>決定論宇宙：拉普拉斯妖已預先畫出紅球的路線（虛線）。按開始。</p>':'<p>隨機宇宙：每次碰撞都會加入一點真正的隨機。拉普拉斯妖再也無法預測（所以沒有虛線）。按開始。</p>';return}
    if(b.dataset.a=='run'){prev=null;cur=sim(mode=='rnd');play()}
    if(b.dataset.a=='re'){prev=cur;cur=sim(mode=='rnd');play()}});
  cur=sim(false);new ResizeObserver(size).observe(cv);size();};
at('l3-5',0,'laplace');

/* ================= 3-6 忒修斯之船與傳送機 ================= */
css(`.th-tabs{display:flex;gap:8px;margin-bottom:12px}.th-tabs button{min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4}.th-tabs button.on{background:#f2eee4;color:#14120f;font-weight:700}
.th svg{display:block;width:100%;height:auto;border-radius:12px;background:linear-gradient(#20324a,#14202e)}
.th input[type=range]{width:100%;accent-color:#ff7b62;height:32px}
.th-pl{transition:fill .6s}.th-ship2{transition:opacity 1s,translate 1.2s}.th-ship2.hide{opacity:0;translate:0 30px}
.th-vote[hidden]{display:none}.th-vote{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}.th-vote button{min-height:56px;border-radius:12px;border:1px solid #4a463e;background:#1c1915;color:#f2eee4;padding:6px 10px;line-height:1.35}.th-vote button.on{background:#ffd23f;color:#14120f}
.tp-p{transition:opacity .9s}.tp-beam{opacity:0;transition:opacity .4s}.tp.scan .tp-beam{opacity:1}
.tp .px{transition:opacity .5s}
@media(max-width:620px){.th-vote{grid-template-columns:1fr}}`);
AN.theseus=el=>{let tab='ship',n=0,built=false;
  el.innerHTML=K.head('互動','你還是你嗎？忒修斯之船與傳送機')+`<div class="th-tabs"><button data-t="ship" class="on">忒修斯之船</button><button data-t="tp">帕菲特的傳送機</button></div><div class="th"></div>`;
  const box=el.querySelector('.th');
  const hull=(x,planks,cls,old)=>`<g class="${cls||''}" transform="translate(${x},0)"><clipPath id="hc-${cls||'a'}"><path d="M20,150 L260,150 L230,205 L50,205Z"/></clipPath>
    <path d="M140,150 L140,40" stroke="#5a4634" stroke-width="5"/><path d="M144,46 L144,140 L220,136Z" fill="#efe9dc" opacity=".9"/><path d="M136,52 L136,140 L80,136Z" fill="#e3dccb" opacity=".8"/>
    <g clip-path="url(#hc-${cls||'a'})">${Array.from({length:10},(_,k)=>`<rect class="th-pl" data-k="${k}" x="${20+k*24}" y="150" width="24" height="56" fill="${old||k>=planks?'#6b4f36':'#d9a466'}" stroke="#2b2118" stroke-width="1.5"/>`).join('')}</g>
    <path d="M20,150 L260,150 L230,205 L50,205Z" fill="none" stroke="#2b2118" stroke-width="2.5"/></g>`;
  const ship=()=>{box.innerHTML=`<svg viewBox="0 0 640 260" role="img" aria-label="忒修斯之船"><path d="M0,200 Q160,192 320,200 T640,200 L640,260 L0,260Z" fill="#2a5a86" opacity=".8"/>
     <rect x="360" y="196" width="280" height="18" fill="#4a3322"/><text x="500" y="240" text-anchor="middle" fill="#a8a294" font-size="13">碼頭：換下來的舊木板</text>
     <g class="th-pile">${Array.from({length:10},(_,k)=>`<rect class="px" data-k="${k}" x="${380+(k%5)*48}" y="${186-Math.floor(k/5)*10}" width="44" height="9" rx="2" fill="#6b4f36" stroke="#2b2118" opacity="0"/>`).join('')}</g>
     ${hull(10,n,'th-ship1')}${hull(330,0,'th-ship2 hide',1)}
     <text x="150" y="28" text-anchor="middle" fill="#f2eee4" font-size="16" class="th-l1">忒修斯之船</text><text x="470" y="28" text-anchor="middle" fill="#f2eee4" font-size="16" class="th-l2" opacity="0">舊木板砌回的船</text></svg>
     <label style="display:block;margin-top:10px;color:#d6d0c3">已更換的木板：<b class="th-n">0</b> / 10</label><input type="range" min="0" max="10" value="${n}" aria-label="更換木板數目">
     <div class="an-cap" style="min-height:70px"></div><div class="an-ctl"><button class="an-b p" data-a="build" disabled>用舊木板砌回一艘船</button></div><div class="th-vote" hidden><button data-v="0">港口那艘（全新木板）才是</button><button data-v="1">舊木板砌回的才是</button><button data-v="2">兩艘都是，或都不是</button></div><p class="ck-note th-vo"></p>`;
    const upd=()=>{box.querySelector('.th-n').textContent=n;box.querySelectorAll('.th-ship1 .th-pl').forEach(p=>p.setAttribute('fill',+p.dataset.k<n?'#d9a466':'#6b4f36'));box.querySelectorAll('.th-pile .px').forEach(p=>p.setAttribute('opacity',!built&&+p.dataset.k<n?1:0));
      box.querySelector('[data-a="build"]').disabled=n<10||built;
      box.querySelector('.an-cap').innerHTML=n==0?'<p>拖動滑桿，把船上的木板一塊一塊換掉。換了一塊之後，它還是忒修斯之船嗎？</p>':n<10?`<p>已換了 ${n} 塊。大部分人覺得它仍然是同一艘船：小小的替換不會令它變成另一艘。可是在哪一塊之後，它就不是了？</p>`:built?'':'<p>全部木板都換過了。港口那艘船沒有一塊原來的木板，但它的歷史是連續的。現在，有人把碼頭上的舊木板收集起來……</p>'};
    box.querySelector('input').addEventListener('input',e=>{n=+e.target.value;upd()});
    box.querySelector('[data-a="build"]').addEventListener('click',()=>{built=true;box.querySelector('.th-ship2').classList.remove('hide');box.querySelector('.th-l2').setAttribute('opacity',1);box.querySelector('.th-vote').hidden=false;box.querySelector('input').disabled=true;upd();box.querySelector('.an-cap').innerHTML='<p>霍布斯加入的轉折：舊木板按原樣砌回了一艘船。現在有兩艘船，<b>哪一艘才是忒修斯之船？</b></p>'});
    box.querySelector('.th-vote').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;box.querySelectorAll('.th-vote button').forEach(x=>x.classList.toggle('on',x===b));
      box.querySelector('.th-vo').innerHTML=['你重視<b>時空上的連續性</b>：一件事物逐步改變，仍然是同一件事物。洛克式的人格同一觀也是這種思路：重要的是連續，而不是材料。','你重視<b>構成的材料</b>。但這樣一來，你身體的原子幾年間大部分都換過了，你還是你嗎？','你可能同意帕菲特：「同一」這個概念在這裏崩潰了，也許它根本不是我們真正在乎的東西。轉到「傳送機」看看這個想法用在人身上會怎樣。'][+b.dataset.v]});
    upd();};
  const tp=()=>{box.innerHTML=`<svg viewBox="0 0 640 260" class="tp" role="img" aria-label="傳送機"><rect width="640" height="260" fill="#0f1626"/>${Array.from({length:30},(_,k)=>`<circle cx="${(k*83)%640}" cy="${(k*47)%120}" r="1.2" fill="#fff" opacity=".6"/>`).join('')}
     <circle cx="120" cy="300" r="140" fill="#2a5a86"/><circle cx="520" cy="310" r="130" fill="#b3532c"/><text x="120" y="250" text-anchor="middle" fill="#cfe8ff" font-size="14">地球</text><text x="520" y="250" text-anchor="middle" fill="#ffd0b8" font-size="14">火星</text>
     <ellipse cx="120" cy="186" rx="44" ry="8" fill="#7fb0e6" opacity=".6"/><ellipse cx="520" cy="190" rx="44" ry="8" fill="#ff9b86" opacity=".6"/>
     <path class="tp-beam" d="M160,150 Q320,60 480,150" stroke="#ffd23f" stroke-width="3" stroke-dasharray="6 8" fill="none"/>
     ${['e','m'].map((w,j)=>`<g class="tp-p tp-${w}" transform="translate(${j?520:120},186)" opacity="${j?0:1}">${Array.from({length:24},(_,k)=>`<rect class="px" x="${-12+(k%4)*6}" y="${-76+Math.floor(k/4)*12}" width="6" height="12" fill="${Math.floor(k/4)==0?'#f0d2b0':'#efe8d8'}"/>`).join('')}<path d="M-6,-4 L-6,-4 M-8,0 L-6,-4" stroke="#efe8d8"/><text x="0" y="-86" text-anchor="middle" fill="#f2eee4" font-size="13" class="tp-n"></text></g>`).join('')}
     </svg><div class="an-ctl"><button class="an-b p" data-a="go">正常傳送</button><button class="an-b" data-a="bug">傳送機故障</button><button class="an-b" data-a="reset">重來</button></div><div class="an-cap" style="min-height:90px"><p>傳送機會掃描你身體每一個原子，在地球上把你銷毀，再在火星用新原子完全重組。走出機器的人有你的全部記憶和性格。</p></div>`;
    const e=box.querySelector('.tp-e'),m=box.querySelector('.tp-m'),sv=box.querySelector('svg'),cap=box.querySelector('.an-cap');
    const dissolve=(g,on,cb)=>{const px=[...g.querySelectorAll('.px')];px.sort(()=>Math.random()-.5).forEach((p,k)=>setTimeout(()=>p.style.opacity=on?1:0,reduce()?0:k*40));setTimeout(cb||(()=>{}),reduce()?0:px.length*40+200)};
    const reset=()=>{e.setAttribute('opacity',1);m.setAttribute('opacity',0);e.querySelectorAll('.px').forEach(p=>p.style.opacity=1);m.querySelectorAll('.px').forEach(p=>p.style.opacity=0);e.querySelector('.tp-n').textContent='你';m.querySelector('.tp-n').textContent='';sv.classList.remove('scan')};
    box.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;reset();if(b.dataset.a=='reset'){cap.innerHTML='<p>選擇正常傳送或故障。</p>';return}
      sv.classList.add('scan');m.setAttribute('opacity',1);m.querySelectorAll('.px').forEach(p=>p.style.opacity=0);
      if(b.dataset.a=='go'){dissolve(e,false,()=>{dissolve(m,true,()=>{sv.classList.remove('scan');m.querySelector('.tp-n').textContent='你？';e.querySelector('.tp-n').textContent='';cap.innerHTML='<p>地球上的身體被銷毀，火星上出現一個與你心理上完全連續的人。很多人覺得：這就像坐一趟很快的飛機，走出來的仍然是你。如果是這樣，令你成為你的，是<b>心理連續性</b>，不是那些原子。</p>'})})}
      else{dissolve(m,true,()=>{sv.classList.remove('scan');e.querySelector('.tp-n').textContent='你？';m.querySelector('.tp-n').textContent='你？';cap.innerHTML='<p><b style="color:#ffd23f">故障了：地球上的你沒有被銷毀。</b>現在有兩個人，都有你全部的記憶和性格，與原來的你關係完全對稱。兩個都是你？不可能，他們之後會過不同的人生。只有一個是你？沒有理由選哪一個。帕菲特的結論：「同一性」不是生存中真正重要的東西，重要的是心理上的連續。</p>'})}});};
  const draw=()=>{el.querySelectorAll('.th-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t==tab));tab=='ship'?ship():tp()};
  el.querySelector('.th-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){tab=b.dataset.t;draw()}});draw();};
at('l3-6',0,'theseus');

/* ================= 4-1 功能主義 ================= */
css(`.fn-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.fn-tabs button{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4}.fn-tabs button.on{background:#f2eee4;color:#14120f;font-weight:700}
.fn svg{display:block;width:100%;height:auto;border-radius:12px;background:#14120f}.fn .wire{stroke-dasharray:6 10;animation:wr 1s linear infinite}@keyframes wr{to{stroke-dashoffset:-16}}
.fn .x{opacity:0;transition:opacity .5s}.fn.id .x.show{opacity:1}`);
AN.func=el=>{let sub=0,view='fn';
  const SUB=[['人類','C 纖維與神經元'],['章魚','分散在觸手的神經節'],['機械人','矽晶片電路']];
  const inner=k=>k==0?Array.from({length:9},(_,j)=>`<circle cx="${290+(j%3)*30}" cy="${110+Math.floor(j/3)*30}" r="7" fill="#ff9b86"/>`).join('')+'<path d="M290,110 L320,140 L350,110 M290,170 L320,140 L350,170 M290,140 L350,140" stroke="#ff9b86" stroke-width="2" fill="none"/>'
    :k==1?'<circle cx="320" cy="140" r="16" fill="#b97ad1"/>'+Array.from({length:8},(_,j)=>{const a=j/8*6.28;return `<path d="M320,140 Q${320+Math.cos(a)*30},${140+Math.sin(a)*20} ${320+Math.cos(a)*48},${140+Math.sin(a)*40}" stroke="#b97ad1" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${320+Math.cos(a)*48}" cy="${140+Math.sin(a)*40}" r="4" fill="#d9a6f0"/>`}).join('')
    :'<rect x="282" y="104" width="76" height="72" rx="6" fill="#2f5d8a" stroke="#7fb0e6"/>'+Array.from({length:6},(_,j)=>`<path d="M${290+j*12},104 v-10 M${290+j*12},176 v10" stroke="#7fb0e6" stroke-width="2"/>`).join('')+'<rect x="300" y="122" width="40" height="36" fill="#1c2f45" stroke="#7fb0e6"/>';
  el.innerHTML=K.head('互動','痛是甚麼？功能主義 vs 心腦同一論')+`<div class="fn-tabs" data-g="s">${SUB.map((s,k)=>`<button data-s="${k}">${s[0]}<small style="display:block;font-size:11.5px;opacity:.7">${s[1]}</small></button>`).join('')}</div>
   <div class="fn-tabs" data-g="v"><button data-v="fn" class="on">用功能主義看</button><button data-v="id">用心腦同一論看</button></div><div class="fn"><svg viewBox="0 0 640 280" role="img" aria-label="痛的功能流程"></svg></div><div class="an-cap" style="min-height:90px"></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap'),fn=el.querySelector('.fn');
  const draw=()=>{el.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',+b.dataset.s==sub));el.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v==view));fn.classList.toggle('id',view=='id');
    sv.innerHTML=`<g><rect x="20" y="110" width="140" height="60" rx="12" fill="#26221d"/><text x="90" y="138" text-anchor="middle" fill="#f2eee4" font-size="16" font-weight="700">輸入</text><text x="90" y="158" text-anchor="middle" fill="#a8a294" font-size="13">身體受損（被針刺）</text></g>
     <path class="wire" d="M160,140 L250,140" stroke="#ffd23f" stroke-width="3"/>
     <rect x="250" y="70" width="140" height="140" rx="16" fill="#1c1915" stroke="#ffd23f" stroke-width="2"/><text x="320" y="62" text-anchor="middle" fill="#ffd23f" font-size="15" font-weight="700">「痛」的狀態</text>${inner(sub)}
     <text x="320" y="232" text-anchor="middle" fill="#a8a294" font-size="13">由${SUB[sub][1]}實現</text>
     ${['縮手、逃開','發出痛苦的叫聲','想令痛停止'].map((t,j)=>`<path class="wire" d="M390,140 Q430,${80+j*60} 460,${80+j*60}" stroke="#ffd23f" stroke-width="3" fill="none"/><rect x="460" y="${60+j*60}" width="160" height="40" rx="10" fill="#26221d"/><text x="540" y="${86+j*60}" text-anchor="middle" fill="#f2eee4" font-size="14.5">${t}</text>`).join('')}
     <g class="x ${sub>0?'show':''}"><rect x="250" y="70" width="140" height="140" rx="16" fill="rgb(20 18 15/.7)"/><path d="M270,90 L370,190 M370,90 L270,190" stroke="#ff7b62" stroke-width="6" stroke-linecap="round"/><text x="320" y="252" text-anchor="middle" fill="#ff9b86" font-size="13.5" font-weight="700">沒有 C 纖維，所以不算「痛」？</text></g>`;
    cap.innerHTML=view=='fn'?`<h4>功能主義：只要功能一樣，就是痛</h4><p>不論由神經元、章魚的神經節還是矽晶片實現，只要這個內在狀態由身體受損引起、令系統想逃避、產生痛苦行為，它就是「痛」。就像捕鼠器可以用木、鐵或膠做，只要能捉老鼠。</p>`
      :sub==0?'<h4>心腦同一論：痛就是 C 纖維興奮</h4><p>對人類來說，這個理論說得通：痛與某種腦狀態一一對應，就像閃電就是放電。現在切換去章魚或機械人看看。</p>':`<h4>多重實現的問題</h4><p>${SUB[sub][0]}沒有人類的 C 纖維。按心腦同一論，牠／它就不可能感到痛。但章魚被弄傷時明顯會逃避、保護傷口，說牠不痛很難令人信服。這就是普特南的「多重實現」反駁，也是功能主義興起的原因。</p>`;};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-s],[data-v]');if(!b)return;if(b.dataset.s!=null)sub=+b.dataset.s;else view=b.dataset.v;draw()});draw();};
at('l4-1',2,'func');

/* ================= 4-2 瑪莉的房間 ================= */
css(`.mr svg{display:block;width:100%;height:auto;border-radius:12px}.mr .col{transition:opacity 2.2s}.mr .door{transform-box:fill-box;transform-origin:0 50%;transition:transform 1.2s}.mr.open .door{transform:scaleX(.15)}
.mr .mary{transition:translate 2s cubic-bezier(.5,0,.3,1)}.mr .eq{animation:eq 4s ease-in-out infinite alternate}@keyframes eq{to{translate:0 -8px}}.mr .bub{opacity:0;transition:opacity .8s 1.6s}.mr.out .bub{opacity:1}.mr .light{opacity:0;transition:opacity 1s}.mr.open .light{opacity:.5}`);
const MRS=[
{t:'黑白房間裏的科學家',d:'瑪莉是頂尖的色彩神經科學家。她知道關於顏色視覺的所有物理事實：光的波長、視網膜的錐狀細胞、大腦哪個部分在處理顏色。但她一生住在黑白的房間，只透過黑白螢幕學習。',m:'她知道「看見紅色時大腦裏發生的一切」。'},
{t:'門打開了',d:'有一天，房門打開。外面是她從未親眼見過的世界。',m:'她已經擁有完整的物理知識。走出去，還有甚麼可以學？'},
{t:'第一次看見紅色',d:'她走出房間，看見一個熟透的番茄。「原來紅色是這樣的！」',m:'傑克遜問：她學到新東西了嗎？如果有，她學到的「紅色看起來是這樣」不是物理事實，所以物理主義是錯的。'},
{t:'三種回答',d:'一、學到新事實：存在非物理的事實（感質），物理主義錯了。二、能力假說：她學到的是新能力（辨認、想像、記住紅色），不是新事實。三、現象概念策略：她學到一個新概念，指向一個她早已知道的物理事實，就像知道「晨星」原來就是「暮星」。',m:'有趣的是，傑克遜本人後來也轉而接受物理主義。'}];
AN.mary=el=>{stepper(el,'瑪莉的房間（傑克遜，1982）',MRS,(stage,i)=>{
  if(!stage.firstChild){const out=c=>`<rect x="330" y="0" width="310" height="260" fill="${c?'#8fc0ee':'#9a9a9a'}"/><circle cx="590" cy="44" r="22" fill="${c?'#ffe27a':'#e0e0e0'}"/><path d="M330,190 Q480,170 640,186 L640,260 L330,260Z" fill="${c?'#5f8a3e':'#6e6e6e'}"/>
     <path d="M470,196 L470,150" stroke="${c?'#4f7a39':'#555'}" stroke-width="4"/>${[[456,160],[484,170],[470,140],[452,182],[490,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="${c?'#d9302a':'#7a7a7a'}"/><path d="M${x-3},${y-10} l3,4 l3,-4" stroke="${c?'#3e7a2a':'#555'}" stroke-width="2" fill="none"/>`).join('')}
     ${[[380,210,'#f2c94c'],[560,214,'#b97ad1'],[600,206,'#ff9bb0']].map(([x,y,cc])=>`<circle cx="${x}" cy="${y}" r="7" fill="${c?cc:'#bdbdbd'}"/>`).join('')}`;
    stage.innerHTML=`<div class="mr"><svg viewBox="0 0 640 260" role="img" aria-label="瑪莉的房間"><g>${out(0)}</g><g class="col" opacity="0">${out(1)}</g>
     <rect x="0" y="0" width="330" height="260" fill="#d6d6d6"/><rect x="0" y="210" width="330" height="50" fill="#a0a0a0"/>
     <rect x="40" y="70" width="120" height="84" rx="6" fill="#2b2b2b"/><rect x="48" y="78" width="104" height="68" fill="#e8e8e8"/><circle cx="100" cy="112" r="20" fill="#5a5a5a"/><text x="100" y="168" text-anchor="middle" font-size="11" fill="#444">番茄：波長約 620–750 nm</text>
     <g class="eq" fill="#555" font-size="13"><text x="180" y="50">λ ≈ 700 nm</text><text x="200" y="80">L 錐狀細胞 ↑</text><text x="176" y="110">V4 區活躍</text></g>
     <rect class="light" x="300" y="60" width="160" height="150" fill="#fff6d8"/>
     <rect x="300" y="60" width="30" height="150" fill="#bdbdbd"/><rect class="door" x="300" y="60" width="30" height="150" fill="#7a7a7a" stroke="#555"/>
     <g class="mary"><g transform="translate(220,210)"><circle cx="0" cy="-82" r="13" fill="#cfcfcf" stroke="#555"/><path d="M-13,-84 Q-14,-100 0,-100 Q14,-100 13,-84 Q16,-60 10,-60 L-10,-60 Q-16,-60 -13,-84Z" fill="#555"/><path d="M-14,-66 Q0,-72 14,-66 L18,-20 L-18,-20Z" fill="#9a9a9a"/><path d="M-8,-20 L-9,0 M8,-20 L9,0" stroke="#9a9a9a" stroke-width="7" stroke-linecap="round"/>
       <g class="bub"><rect x="-70" y="-160" width="180" height="40" rx="20" fill="#fff"/><path d="M-6,-120 l6,12 l8,-12Z" fill="#fff"/><text x="20" y="-134" text-anchor="middle" font-size="16" font-weight="700" fill="#c2311d">原來紅色是這樣的！</text></g></g></g></svg></div>`}
  const mr=stage.querySelector('.mr');mr.classList.toggle('open',i>=1);mr.classList.toggle('out',i>=2);
  stage.querySelector('.col').setAttribute('opacity',i>=2?1:0);stage.querySelector('.mary').style.translate=i>=2?'250px 0':'0 0';})(0);};
at('l4-2',1,'mary');

/* ================= 4-3 中文房間 ================= */
css(`.cr-tg{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.cr-tg button{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4}.cr-tg button[aria-pressed=true]{background:#f2eee4;color:#14120f;font-weight:700}
.cr svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.cr .nin{animation:nin 9s infinite}@keyframes nin{0%{translate:0 0;opacity:1}18%{translate:170px 0;opacity:1}22%,100%{translate:170px 0;opacity:0}}
.cr .nwork{opacity:0;animation:nwork 9s infinite}@keyframes nwork{0%,20%{opacity:0}24%,55%{opacity:1}58%,100%{opacity:0}}
.cr .page{transform-box:fill-box;transform-origin:0 50%;animation:page 9s infinite}@keyframes page{0%,26%{scale:1 1}30%{scale:-1 1}34%{scale:1 1}38%{scale:-1 1}42%{scale:1 1}46%,100%{scale:1 1}}
.cr .nout{opacity:0;animation:nout 9s infinite}@keyframes nout{0%,56%{opacity:0;translate:0 0}60%{opacity:1;translate:0 0}78%,100%{opacity:1;translate:170px 0}}
.cr .wow{opacity:0;animation:wow 9s infinite}@keyframes wow{0%,78%{opacity:0}82%,96%{opacity:1}100%{opacity:0}}
.cr .zh,.cr .sq{transition:opacity .4s}.cr.inside .zh{opacity:0}.cr:not(.inside) .sq{opacity:0}
.cr .think{opacity:0;transition:opacity .4s}.cr.inside .think{opacity:1}.cr .sys{opacity:0;transition:opacity .5s}.cr.sys .sys{opacity:1}`);
AN.room=el=>{let inside=false,sys=false;
  const note=(x,y,zh,cls)=>`<g class="${cls}"><g transform="translate(${x},${y})"><rect x="0" y="0" width="96" height="40" rx="4" fill="#f2eee4"/><text class="zh" x="48" y="26" text-anchor="middle" font-size="15" fill="#14120f">${zh}</text><text class="sq" x="48" y="27" text-anchor="middle" font-size="16" fill="#14120f">⌇◇⊓ ⟟⌖◫</text></g></g>`;
  el.innerHTML=K.head('動畫','塞爾的中文房間')+`<div class="cr-tg"><button data-a="in" aria-pressed="false">切換：從房間裏面看</button><button data-a="sys" aria-pressed="false">顯示「系統回應」</button></div>
  <div class="cr"><svg viewBox="0 0 680 280" role="img" aria-label="中文房間">
   <rect x="200" y="40" width="280" height="200" rx="8" fill="#2a2620" stroke="#6a655b" stroke-width="3"/><rect x="192" y="120" width="16" height="44" fill="#14120f"/><rect x="472" y="120" width="16" height="44" fill="#14120f"/>
   <text x="200" y="112" text-anchor="end" fill="#a8a294" font-size="12">入口</text><text x="482" y="112" fill="#a8a294" font-size="12">出口</text>
   <rect x="300" y="170" width="110" height="10" fill="#5a4634"/><path d="M310,180 v40 M400,180 v40" stroke="#5a4634" stroke-width="5"/>
   <g transform="translate(280,170)"><circle cx="0" cy="-58" r="13" fill="#f0d2b0"/><path d="M-13,-60 Q-12,-74 0,-74 Q12,-74 13,-62" fill="#4a3a2c"/><path d="M-14,-44 Q0,-50 14,-44 L16,0 L-16,0Z" fill="#33465a"/><path d="M12,-36 L44,-12" stroke="#f0d2b0" stroke-width="5" stroke-linecap="round"/></g>
   <g transform="translate(330,146)"><rect x="0" y="0" width="34" height="24" fill="#c2311d"/><rect class="page" x="34" y="0" width="34" height="24" fill="#e9c7a2" stroke="#8a5a2c"/><text x="34" y="-6" text-anchor="middle" fill="#ffd23f" font-size="11">規則書</text></g>
   <g class="think"><rect x="220" y="52" width="240" height="44" rx="12" fill="#f2eee4"/><text x="340" y="72" text-anchor="middle" font-size="13" fill="#14120f">一個字也看不懂……</text><text x="340" y="89" text-anchor="middle" font-size="12" fill="#6a655b">只是照規則把形狀配對起來</text></g>
   ${note(20,122,'你喜歡甚麼顏色？','nin')}
   <g class="nwork"><g transform="translate(240,196)"><rect width="70" height="28" rx="3" fill="#f2eee4"/><text class="zh" x="35" y="19" text-anchor="middle" font-size="11" fill="#14120f">你喜歡甚麼顏色？</text><text class="sq" x="35" y="19" text-anchor="middle" font-size="12" fill="#14120f">⌇◇⊓⟟⌖◫</text></g></g>
   ${note(400,122,'我喜歡藍色。','nout')}
   <g transform="translate(70,240)"><circle cx="0" cy="-54" r="12" fill="#f0d2b0"/><path d="M-12,-56 Q0,-72 12,-56" fill="#2b2622"/><path d="M-13,-40 Q0,-46 13,-40 L15,0 L-15,0Z" fill="#7a4b8c"/></g>
   <g transform="translate(620,240)"><circle cx="0" cy="-54" r="12" fill="#f0d2b0"/><path d="M-12,-56 Q0,-72 12,-56" fill="#2b2622"/><path d="M-13,-40 Q0,-46 13,-40 L15,0 L-15,0Z" fill="#2f5d8a"/>
    <g class="wow"><rect x="-74" y="-118" width="132" height="36" rx="18" fill="#ffd23f"/><text x="-8" y="-95" text-anchor="middle" font-size="14" font-weight="700" fill="#14120f">房裏的人懂中文！</text></g></g>
   <g class="sys"><rect x="186" y="30" width="308" height="222" rx="14" fill="none" stroke="#7fd49a" stroke-width="2.5" stroke-dasharray="8 6"/><text x="340" y="272" text-anchor="middle" fill="#7fd49a" font-size="13.5" font-weight="700">系統回應：人 + 規則書 + 紙筆 = 整個系統懂中文？</text></g>
  </svg></div><div class="an-cap" style="min-height:80px"></div>`;
  const cr=el.querySelector('.cr'),cap=el.querySelector('.an-cap');
  const upd=()=>{cr.classList.toggle('inside',inside);cr.classList.toggle('sys',sys);
    cap.innerHTML=sys?'<p><b>系統回應：</b>房裏的人不懂，但整個系統（人＋規則書＋紙筆）也許懂，就像你的單個神經元不懂中文，你卻懂。塞爾反駁：那就讓我把整本規則書背熟，在腦中運算，我還是不懂中文。</p>'
      :inside?'<p><b>從裏面看：</b>房裏的人看到的只是一堆陌生的形狀。他翻查規則書，把形狀配對、拼出另一串形狀遞出去。他只處理<b>語法</b>（符號的形式），完全不涉及<b>語意</b>（符號的意思）。塞爾說：電腦程式就是這樣運作的。</p>'
      :'<p><b>從外面看：</b>問題寫在紙上遞進房間，一會兒後，一個完美的中文回答遞了出來。外面的人以為房內有人懂中文。單看輸入和輸出，這個房間能通過圖靈測試。</p>';
    el.querySelector('[data-a="in"]').setAttribute('aria-pressed',inside);el.querySelector('[data-a="sys"]').setAttribute('aria-pressed',sys)};
  el.querySelector('.cr-tg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a=='in')inside=!inside;else sys=!sys;upd()});upd();};
at('l4-3',1,'room');

/* ================= 4-4 惡的問題 ================= */
AN.evil=E.setpick({title:'惡的問題：五個命題不能同時為真',intro:'以下五個命題，每一個單獨看都很合理，但合起來卻互相矛盾。邊框閃動代表張力。點擊你願意放棄的一個，看看誰持這個立場，以及要付出甚麼代價。',
hint:'提示：大部分有神論哲學家放棄的是最後一個。',props:[
{t:'上帝是全能的',s:'能做任何邏輯上可能的事',v:'有些神學家（例如「過程神學」）主張上帝的能力有限，祂盡力而為，卻不能阻止所有惡。<br><b>代價：</b>這已不是傳統宗教所說的全能上帝，有人會問這樣的神是否值得崇拜。'},
{t:'上帝是全知的',s:'知道一切，包括所有惡的發生',v:'如果上帝不知道惡會發生，就不能怪祂。<br><b>代價：</b>世上很多惡顯而易見，很難說一位神會不知道；這也大幅削弱傳統的上帝觀。'},
{t:'上帝是全善的',s:'愛世人，希望人免於痛苦',v:'也許上帝並不關心人類的痛苦。<br><b>代價：</b>一位不善的神與大多數宗教的核心信念相反，也不值得敬拜。'},
{t:'世上確實存在惡',s:'無辜者受苦、天災、殘暴',v:'有人主張惡只是幻象，或像奧古斯丁所說，惡只是「善的缺乏」，本身並不真實存在。<br><b>代價：</b>對正在受苦的人來說，說痛苦不真實很難令人信服。'},
{t:'全善者會盡可能消除一切惡',s:'這是論證中常被忽略的前提',v:'這是最多有神論者選擇的出路。<b>自由意志辯護</b>（普蘭丁格）：一個有真正自由的人的世界，比一個機械人的世界更有價值，而自由必然包含作惡的可能。另一種是「靈魂塑造」辯護：苦難令品格成長。<br><b>代價：</b>它較難解釋地震、疾病這些與人的選擇無關的「自然之惡」，以及惡的數量為何這麼多。'}]});
at('l4-4',3,'evil');

/* ================= 4-5 薛西弗斯 ================= */
css(`.sy svg{display:block;width:100%;height:auto;border-radius:12px}.sy .sky{transition:fill 1.5s}
.sy .man{animation:syM 7s linear infinite}.sy .rock{animation:syR 7s linear infinite}
@keyframes syM{0%{translate:0 0;scale:1 1}66%{translate:360px -150px;scale:1 1}66.1%,80%{translate:372px -155px;scale:-1 1}100%{translate:0 0;scale:-1 1}}
@keyframes syR{0%{translate:0 0;rotate:0deg}66%{translate:360px -150px;rotate:720deg}80%{translate:0 0;rotate:-60deg}100%{translate:0 0;rotate:0deg}}
.sy .q{opacity:0;transition:opacity 1s}.sy.ask .q{opacity:1}.sy .q text{animation:qq 3s ease-in-out infinite alternate}@keyframes qq{to{translate:0 -6px}}
.sy .smile{opacity:0;transition:opacity 1s}.sy.happy .smile{opacity:1}.sy .frown{transition:opacity 1s}.sy.happy .frown{opacity:0}
.sy .sun{opacity:0;transition:opacity 1.5s}.sy.happy .sun{opacity:1}`);
const SYS=[
{t:'永無止境的勞役',d:'在希臘神話中，薛西弗斯被眾神懲罰：把一塊巨石推上山頂。石頭一到山頂就會滾回山腳，他必須再推一次，永無止境。',m:'卡繆說：這就是現代人的處境。上班、下班、吃飯、睡覺……周而復始。'},
{t:'荒謬的覺醒',d:'某一天，「為甚麼？」這個問題出現了。人渴望意義和清晰的解釋，世界卻沉默不答。這種衝突，卡繆稱為「荒謬」。',m:'荒謬不在人，也不在世界，而在兩者的相遇。'},
{t:'想像薛西弗斯是快樂的',d:'卡繆最感興趣的是石頭滾下去之後、薛西弗斯走下山的那段時間。那一刻他是清醒的：他知道自己的處境，不再寄望眾神，也不逃避。他的命運屬於他自己，石頭是他的事。卡繆在書末提出，我們應該想像薛西弗斯是快樂的。',m:'回應荒謬的方法不是自殺，也不是跳進某種保證一切有意義的體系，而是清醒地反抗：全情投入地活下去。'}];
AN.sisyphus=el=>{let laps=0;stepper(el,'卡繆的薛西弗斯',SYS,(stage,i)=>{
  if(!stage.firstChild){stage.innerHTML=`<div class="sy"><svg viewBox="0 0 640 280" role="img" aria-label="薛西弗斯推石上山"><rect class="sky" width="640" height="280" fill="#3a3548"/><g class="sun"><circle cx="560" cy="60" r="70" fill="#ffd860" opacity=".25"/><circle cx="560" cy="60" r="26" fill="#ffe8a0"/></g>
    <path d="M0,280 L0,250 L130,250 L520,92 L560,92 L640,120 L640,280Z" fill="#4a3f33"/><path d="M130,250 L520,92" stroke="#6a5a48" stroke-width="3"/>
    <g class="rock"><g transform="translate(150,226)"><circle cx="0" cy="0" r="22" fill="#7a6e60" stroke="#3a3228" stroke-width="2"/><path d="M-10,-8 l8,4 l6,-6 M-4,10 l10,-2" stroke="#3a3228" stroke-width="2" fill="none"/></g></g>
    <g class="man"><g transform="translate(118,250)"><g transform="rotate(-20)"><circle cx="0" cy="-58" r="10" fill="#e0b48c"/><path d="M-6,-66 Q2,-74 10,-64" fill="#3a2a1e"/><path d="M-10,-48 Q0,-52 10,-46 L12,-18 L-12,-18Z" fill="#8a6a4a"/><path d="M6,-42 L26,-30" stroke="#e0b48c" stroke-width="5" stroke-linecap="round"/><path d="M-6,-18 L-14,0 M6,-18 L10,0" stroke="#8a6a4a" stroke-width="6" stroke-linecap="round"/>
      <path class="frown" d="M3,-53 q4,-2 7,0" stroke="#3a2a1e" stroke-width="1.6" fill="none"/><path class="smile" d="M3,-54 q4,3 7,0" stroke="#3a2a1e" stroke-width="1.6" fill="none"/></g></g></g>
    <g class="q">${['為甚麼？','有甚麼意義？','為甚麼？'].map((t,k)=>`<text x="${200+k*140}" y="${60+k*20}" fill="#ffd0c4" font-size="18" font-weight="700" style="animation-delay:${-k}s">${t}</text>`).join('')}</g>
    <text class="lap" x="20" y="30" fill="#f2eee4" font-size="14">第 1 次</text></svg></div>`;
    stage.querySelector('.man').addEventListener('animationiteration',()=>{laps++;const t=stage.querySelector('.lap');if(t)t.textContent=`第 ${laps+1} 次`});}
  const sy=stage.querySelector('.sy');sy.classList.toggle('ask',i==1);sy.classList.toggle('happy',i==2);stage.querySelector('.sky').setAttribute('fill',i==2?'#e9a46a':i==1?'#24202e':'#3a3548');})(0);};
at('l4-5',3,'sisyphus');
})();
