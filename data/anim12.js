/* 單元十二（教育哲學）與單元十三（語言與心靈進階）動畫；CSS 前綴 z12- */
(function(){
const K=window.ANIM_KIT,E=window.ANIM_ENGINES;if(!K||!E)return;
const {css,head,at,stepper,reduce,av,PP}=K,AN=window.ANIMS;

/* ---------- 共用工具 ---------- */
const later=(el,ms,f)=>setTimeout(()=>{if(el.isConnected)f()},reduce()?0:ms);
const tween=(el,dur,f,done)=>{if(reduce()){f(1);done&&done();return}const t0=performance.now();
  const st=t=>{if(!el.isConnected)return;const k=Math.min(1,(t-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;f(e);if(k<1)requestAnimationFrame(st);else done&&done()};requestAnimationFrame(st)};
const tabs=(items,on)=>`<div class="x-tabs">${items.map((t,k)=>`<button data-tab="${k}" class="${k==on?'on':''}">${t}</button>`).join('')}</div>`;
const setTabs=(el,on)=>el.querySelectorAll('[data-tab]').forEach((b,k)=>b.classList.toggle('on',k==on));
/* 簡單人形：x,y 為腳底位置 */
const fig=(x,y,c,o={})=>{const s=o.s||1,skin=o.skin||'#e8c9a6';return `<g transform="translate(${x},${y}) scale(${s})" ${o.cls?`class="${o.cls}"`:''}><path d="M-17,-2 Q-18,-40 0,-44 Q18,-40 17,-2Z" fill="${c}"/><circle cx="0" cy="-58" r="13" fill="${skin}"/>${o.hair?`<path d="M-13,-60 Q-12,-74 0,-74 Q12,-74 13,-60 Q6,-67 0,-66 Q-6,-67 -13,-60Z" fill="${o.hair}"/>`:''}${o.eye?`<circle cx="${o.eye}" cy="-58" r="2" fill="#231f1a"/>`:''}</g>`};

css(`
.z12-svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.z12-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}
.z12-ctl .grow{flex:1}
.z12-cap{min-height:110px}
.z12-card{background:#1c1915;border:1px solid #3a362f;border-radius:14px;padding:14px 16px;color:#d6d0c3}
.z12-card h5{margin:0 0 6px;font:700 17px "Noto Serif TC",serif;color:#ff9b86}
.z12-card p{margin:0 0 6px}
.z12-pill{display:inline-block;font-size:13px;padding:2px 10px;border-radius:999px;background:#2a2620;color:#d6d0c3;margin:0 6px 6px 0}
.z12-stamp{display:inline-block;margin-top:8px;padding:6px 12px;border-radius:10px;font-weight:700;animation:z12pop .45s cubic-bezier(.3,1.6,.5,1)}
.z12-stamp.ok{background:#1d7a46;color:#fff}.z12-stamp.bad{background:#ffd23f;color:#14120f}
@keyframes z12pop{from{opacity:0;transform:scale(.85)}}
@keyframes z12in{from{opacity:0;transform:translateY(8px)}}
.z12-in{animation:z12in .5s ease-out backwards}
.z12-svg text{font-family:"Noto Sans TC",sans-serif}
`);

/* =========================================================
   12-1 灌輸 vs 轉向
   ========================================================= */
css(`
.z12-turn .z12-lv{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0);transition:transform 1.6s cubic-bezier(.4,0,.2,1)}
.z12-turn.p1 .z12-lv,.z12-turn.p2 .z12-lv{transform:scaleY(.86)}
.z12-turn.p3 .z12-lv{transform:scaleY(.18);transition-duration:2.2s}
.z12-turn .z12-tok{opacity:0}
.z12-turn.p1 .z12-tok{animation:z12drop 1.1s ease-in forwards;animation-delay:var(--d)}
@keyframes z12drop{0%{opacity:0;transform:translate(0,0)}12%{opacity:1}85%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy))}}
.z12-turn .z12-jug{transform-box:fill-box;transform-origin:20% 80%;transition:transform .6s}
.z12-turn.p1 .z12-jug{transform:rotate(-38deg)}
.z12-turn .z12-ok,.z12-turn .z12-q{opacity:0;transition:opacity .5s}
.z12-turn.p2 .z12-ok{opacity:1}.z12-turn.p3 .z12-q{opacity:1;transition-delay:1.2s}
.z12-turn .z12-shadow{animation:z12flick 2.6s ease-in-out infinite alternate}
@keyframes z12flick{to{transform:translateX(14px);opacity:.55}}
.z12-turn .z12-fire path{transform-box:fill-box;transform-origin:50% 100%;animation:z12fire .5s ease-in-out infinite alternate}
@keyframes z12fire{to{transform:scale(.9,1.08)}}
.z12-turn .z12-pr{transition:transform 1.6s cubic-bezier(.5,0,.3,1)}
.z12-turn .z12-face{transform-box:fill-box;transform-origin:50% 50%;transition:transform .9s}
.z12-turn.t1 .z12-face,.z12-turn.t2 .z12-face,.z12-turn.t3 .z12-face{transform:scaleX(-1)}
.z12-turn .z12-glare,.z12-turn .z12-guide,.z12-turn .z12-sunbig{opacity:0;transition:opacity .9s}
.z12-turn.t1 .z12-glare{opacity:1}.z12-turn.t2 .z12-guide{opacity:1}.z12-turn.t3 .z12-sunbig{opacity:1}
.z12-turn .z12-eye{transition:fill .6s}.z12-turn.t3 .z12-eye{fill:#ffd23f}
@media (prefers-reduced-motion: reduce){.z12-turn *{animation:none!important;transition:none!important}}
`);
const TURN=[
[{t:'空的容器',d:'在「灌輸」的圖像裏，學生的心靈像一個空瓶，老師手上有知識。教學的問題只是：怎樣倒得又快又多。'},
 {t:'倒進去',d:'年份、公式、字詞、答題框架，一滴一滴倒進去。課程「教完」了，瓶子看來也滿了。'},
 {t:'考試：原題照考',d:'原題照考，答案一字不差，全部合格。從外面看，灌輸非常成功。'},
 {t:'換一個問法；一個月後',d:'換一個問法，或者一個月後再考，瓶子卻漏得差不多了。東西倒了進去，卻沒有在學生那裏生根。柏拉圖會說：被告知的正確答案只是「意見」，還不是「知識」。'}],
[{t:'眼睛本來就能看',d:'囚徒望著牆上的影子。柏拉圖強調：他的眼睛沒有問題，看的能力本來就在，只是<b>望錯了方向</b>。'},
 {t:'轉身：刺痛',d:'教育的第一步不是放入任何東西，而是<b>轉身</b>。火光刺眼，他會覺得痛、會想轉回去。抗拒不一定是失敗，可能正是轉向開始的痛楚。'},
 {t:'引導，而不是背著走',d:'老師可以指路、可以陪伴，甚至「硬拉」他走上陡峭的路，但每一步都要學生自己走。要轉動的是<b>整個靈魂</b>：欲望、習慣與勇氣。'},
 {t:'自己看見',d:'最後他走到洞外，看見陽光下的事物。這一刻，沒有任何老師能代替他完成。柏拉圖說，教育是一門「轉向的技藝」：不是把視力放進眼睛，而是令眼睛望向真實。'}]];
AN.z12turn=el=>{let m=0,ph=0;
  el.innerHTML=head('動畫','灌輸，還是轉向？兩幅教育圖像')+tabs(['灌輸：把知識倒進容器','轉向：令靈魂轉身'],0)+`<svg class="z12-svg z12-turn" viewBox="0 0 640 300" role="img" aria-label="灌輸與轉向的對比"></svg><div class="an-cap z12-cap" aria-live="polite"></div><div class="an-ctl"><button class="an-b" data-r>↺ 重來</button><span class="dg-n"></span><button class="an-b p" data-n>下一步 →</button></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap');
  const pourSVG=()=>{const toks=['1842','H₂O','之','πr²','DNA','乎','F=ma','者'];
    const jars=[330,450,570].map((cx,k)=>`<g><path d="M${cx-34},282 Q${cx-36},252 ${cx},248 Q${cx+36},252 ${cx+34},282Z" fill="#3b4a62"/>
      <clipPath id="z12jc${k}"><path d="M${cx-30},150 L${cx-30},205 Q${cx-30},242 ${cx},242 Q${cx+30},242 ${cx+30},205 L${cx+30},150Z"/></clipPath>
      <rect class="z12-lv" clip-path="url(#z12jc${k})" x="${cx-30}" y="150" width="60" height="92" fill="#7fb0e6" opacity=".8"/>
      <path d="M${cx-30},150 L${cx-30},205 Q${cx-30},242 ${cx},242 Q${cx+30},242 ${cx+30},205 L${cx+30},150" fill="rgba(242,238,228,.06)" stroke="#d6d0c3" stroke-width="2.5"/>
      <ellipse cx="${cx}" cy="150" rx="30" ry="6" fill="none" stroke="#d6d0c3" stroke-width="2"/>
      <circle cx="${cx-10}" cy="222" r="2.6" fill="#f2eee4"/><circle cx="${cx+10}" cy="222" r="2.6" fill="#f2eee4"/>
      <text class="z12-ok" x="${cx}" y="128" text-anchor="middle" fill="#7fd49a" font-size="22" font-weight="700">✓ 100</text>
      <text class="z12-q" x="${cx}" y="128" text-anchor="middle" fill="#ffd23f" font-size="26" font-weight="700">？</text></g>`).join('');
    const drops=[330,450,570].flatMap((cx,k)=>toks.slice(k*2,k*2+3).map((t,j)=>`<text class="z12-tok" x="214" y="96" fill="#ffd23f" font-size="14" font-weight="700" style="--dx:${cx-214-8}px;--dy:${150-96+10}px;--d:${(k*3+j)*.32}s">${t}</text>`)).join('');
    return `<rect width="640" height="300" fill="#1c1915"/><line x1="0" y1="284" x2="640" y2="284" stroke="#3a362f" stroke-width="2"/>
     ${fig(110,284,'#8a4b3a',{s:1.5,hair:'#3a2a20',eye:6})}
     <g class="z12-jug"><path d="M150,96 L196,96 L204,82 L206,96 Q210,130 196,140 L156,140 Q144,130 150,96Z" fill="#c9b458" stroke="#6b5a2a" stroke-width="2"/><path d="M150,104 Q136,112 148,128" fill="none" stroke="#6b5a2a" stroke-width="4"/><text x="176" y="124" text-anchor="middle" fill="#14120f" font-size="13" font-weight="700">知識</text></g>
     <path d="M128,198 Q140,150 152,130" stroke="#e8c9a6" stroke-width="8" fill="none" stroke-linecap="round"/>
     ${jars}${drops}
     <text x="110" y="40" text-anchor="middle" fill="#a8a294" font-size="14">教師：倒進去</text><text x="450" y="40" text-anchor="middle" fill="#a8a294" font-size="14">學生：等待注滿的容器</text>`};
  const turnSVG=()=>`<defs><radialGradient id="z12sun"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffd23f" stop-opacity=".9"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
     <linearGradient id="z12cave" x1="0" x2="1"><stop offset="0" stop-color="#2a241d"/><stop offset=".7" stop-color="#1a1611"/><stop offset="1" stop-color="#231c14"/></linearGradient></defs>
     <rect width="640" height="300" fill="url(#z12cave)"/>
     <path d="M470,0 L640,0 L640,130 Q600,110 560,120 Q520,60 470,0Z" fill="#3c5a7a"/>
     <circle cx="600" cy="38" r="26" fill="#fff3b0"/><circle class="z12-sunbig" cx="600" cy="38" r="120" fill="url(#z12sun)"/>
     <rect x="0" y="0" width="70" height="300" fill="#4a4035"/>
     <g class="z12-shadow" fill="#14100c" opacity=".8"><ellipse cx="34" cy="120" rx="16" ry="26"/><path d="M20,190 l12,-34 l12,34Z"/><rect x="24" y="60" width="20" height="18" rx="4"/></g>
     <path d="M330,272 Q420,250 450,200 Q480,150 540,130 Q570,118 590,80" fill="none" stroke="#6b5f4e" stroke-width="3" stroke-dasharray="6 7"/>
     <g class="z12-fire" transform="translate(250,262)"><path d="M-14,0 Q-18,-26 0,-46 Q18,-26 14,0Z" fill="#ff7b62"/><path d="M-7,0 Q-9,-16 0,-28 Q9,-16 7,0Z" fill="#ffd23f"/></g>
     <path class="z12-glare" d="M250,226 L190,236 M252,232 L190,246 M246,220 L192,226" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/>
     <g class="z12-guide"><g transform="translate(300,272)"><path d="M-15,-2 Q-16,-38 0,-42 Q16,-38 15,-2Z" fill="#5b7a5a"/><circle cx="0" cy="-55" r="12" fill="#e8c9a6"/><path d="M10,-34 Q30,-52 44,-70" stroke="#e8c9a6" stroke-width="6" fill="none" stroke-linecap="round"/></g><text x="345" y="292" text-anchor="middle" fill="#a8d4a0" font-size="13">老師：指路、陪伴</text></g>
     <g class="z12-pr" style="transform:translate(170px,272px)"><g class="z12-face"><path d="M-16,-2 Q-18,-38 0,-42 Q16,-38 16,-2Z" fill="#7a6a58"/><circle cx="0" cy="-56" r="13" fill="#d9bc98"/><circle class="z12-eye" cx="-7" cy="-58" r="2.8" fill="#f2eee4"/><path d="M-12,-30 Q-26,-22 -30,-10" stroke="#d9bc98" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>
     <text x="36" y="290" text-anchor="middle" fill="#a8a294" font-size="13">影子</text><text x="222" y="292" text-anchor="middle" fill="#a8a294" font-size="13">火光</text><text x="560" y="160" text-anchor="middle" fill="#d6e4f2" font-size="13">洞外：真實</text>`;
  const PRPOS=[[170,272],[170,272],[430,205],[560,128]];
  const set=()=>{const st=TURN[m][ph];setTabs(el,m);
    sv.setAttribute('class','z12-svg z12-turn '+(m?'t':'p')+ph);
    if(m){const pr=sv.querySelector('.z12-pr');pr.style.transform=`translate(${PRPOS[ph][0]}px,${PRPOS[ph][1]}px)`}
    cap.innerHTML=`<span class="an-n">${m?'轉向':'灌輸'} · 第 ${ph+1} / 4 步</span><h4>${st.t}</h4><p>${st.d}</p>${ph==3?`<p class="an-m"><b>${m?'對比':'對比'}</b>${m?'灌輸問「倒進了多少」；轉向問「學生自己看見了甚麼」。':'切換到「轉向」，看看柏拉圖的另一幅圖像。'}</p>`:''}`;
    el.querySelector('.dg-n').textContent=`${ph+1} / 4`;el.querySelector('[data-n]').textContent=ph==3?(m?'回到第一步 ↺':'看「轉向」 →'):'下一步 →';};
  const load=()=>{sv.innerHTML=m?turnSVG():pourSVG();sv.setAttribute('class','z12-svg z12-turn '+(m?'t':'p')+'0');void sv.getBoundingClientRect();set()};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.tab){m=+b.dataset.tab;ph=0;load()}
    else if(b.hasAttribute('data-r')){ph=0;load()}
    else if(b.hasAttribute('data-n')){if(ph<3){ph++;set()}else if(!m){m=1;ph=0;load()}else{ph=0;load()}}});
  load();};

/* =========================================================
   12-1 愛彌兒的五個階段
   ========================================================= */
css(`
.z12-em .z12-kid{transition:transform 1.1s cubic-bezier(.5,0,.3,1)}
.z12-em .z12-seg{cursor:pointer;transition:opacity .4s}
.z12-em-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:12px}
.z12-em-g .z12-card{animation:z12in .45s ease-out backwards}
.z12-em-g .z12-card:nth-child(2){animation-delay:.08s}.z12-em-g .z12-card:nth-child(3){animation-delay:.16s}
.z12-em-g small{display:block;color:#a8a294;font-size:13px;margin-bottom:2px}
.z12-em-q{font:700 17px/1.6 "Noto Serif TC",serif;color:#f2eee4;border-left:3px solid #ff7b62;padding-left:12px;margin:12px 0 0}
.z12-crit{margin-top:10px;background:#3a2a1a;border-radius:12px;padding:10px 14px;color:#ffd9a8;font-size:15px;animation:z12in .5s}
`);
const EM=[
{b:'第一卷',n:'嬰兒期',a:'出生至約 2 歲',c:'#7fb0e6',learn:'身體的自由活動與感官經驗。盧梭反對用襁褓把嬰兒綁緊，主張母親親自哺乳。',teach:'少干預，讓身體自由發展；不要養成任性的習慣。',q:'讓孩子的手腳自由活動，他會更強壯。',crit:''},
{b:'第二卷',n:'兒童期',a:'約 2 至 12 歲',c:'#7fd49a',learn:'「感官的年齡」：跑、跳、觸摸、量度、比較。不讀書、不講道德大道理。',teach:'消極教育：保護心靈免受惡習與錯誤；讓孩子承受自然後果，而不是人為懲罰。',q:'大自然要孩子在成為成人之前，先做孩子。',crit:'批評：教師暗中佈置大量「意外」（例如與園丁串通，教愛彌兒何謂財產），這是尊重自然，還是更精密的控制？'},
{b:'第三卷',n:'好奇與有用',a:'約 12 至 15 歲',c:'#ffd23f',learn:'自然科學、地理、天文，以及一門手藝（盧梭選了木工）。全書只准讀一本書：《魯濱遜漂流記》。',teach:'讓他自己發現，而不是告訴他答案；學習要回答「這有甚麼用？」',q:'不要讓他因為你告訴了他而知道，要讓他因為自己明白了而知道。',crit:''},
{b:'第四卷',n:'青少年期',a:'約 15 至 20 歲',c:'#ff9b86',learn:'情感與同情心的萌發，然後才是道德、歷史與宗教（著名的〈薩瓦牧師的信仰自白〉）。',teach:'把激情引導為對他人的同情；直到此時才談抽象的道德。',q:'同情心是人走向他人的第一步。',crit:''},
{b:'第五卷',n:'成年',a:'約 20 歲以後',c:'#c9a0e6',learn:'公民責任、政治、旅行；並遇上未婚妻蘇菲。',teach:'教他成為社會中的人與公民，而不是孤立的「自然人」。',q:'愛彌兒將來要生活在社會之中，而不是在荒島上。',crit:'批評：蘇菲的教育完全是為了取悅和服侍丈夫。沃斯通克拉夫特在《女權辯護》（1792）中以盧梭自己的原則反駁他：如果理性與自由是人的本性，為甚麼只屬於男孩？'}];
AN.z12emile=el=>{let k=0,auto=null;
  el.innerHTML=head('互動','《愛彌兒》：按成長階段施教')+tabs(EM.map(s=>s.n),0)+`<div class="z12-em"><svg class="z12-svg" viewBox="0 0 640 170" role="img" aria-label="愛彌兒成長階段時間線"></svg><div class="z12-body" aria-live="polite"></div></div><div class="z12-ctl"><button class="an-b" data-play>▶ 自動播放五個階段</button></div>`;
  const sv=el.querySelector('svg'),body=el.querySelector('.z12-body');
  const X=i=>70+i*125;
  sv.innerHTML=`<line x1="20" y1="120" x2="620" y2="120" stroke="#3a362f" stroke-width="3"/>`+EM.map((s,i)=>`<g class="z12-seg" data-k="${i}"><rect x="${X(i)-58}" y="108" width="116" height="24" rx="12" fill="${s.c}" opacity=".25"/><circle cx="${X(i)}" cy="120" r="7" fill="${s.c}"/><text x="${X(i)}" y="154" text-anchor="middle" fill="#d6d0c3" font-size="13.5">${s.b}</text></g>`).join('')+
   `<g class="z12-kid"><g class="z12-kidS"><circle cx="0" cy="-30" r="10" fill="#e8c9a6"/><path d="M-11,-18 Q0,-22 11,-18 L13,4 L-13,4Z" fill="#8a4b3a"/></g></g><text class="z12-age" x="320" y="30" text-anchor="middle" fill="#f2eee4" font-size="16" font-weight="700"></text>`;
  const kid=sv.querySelector('.z12-kid'),kidS=sv.querySelector('.z12-kidS');kidS.style.transition='transform 1.1s';
  const show=i=>{k=i;const s=EM[i];setTabs(el,i);
    kid.style.transform=`translate(${X(i)}px,100px)`;kidS.style.transform=`scale(${.75+i*.18})`;kidS.style.transformOrigin='0 4px';
    sv.querySelectorAll('.z12-seg').forEach((g,j)=>g.style.opacity=j==i?1:.55);
    sv.querySelector('.z12-age').textContent=`${s.b}：${s.n}（${s.a}）`;
    body.innerHTML=`<div class="z12-em-g"><div class="z12-card"><small>學甚麼</small>${s.learn}</div><div class="z12-card"><small>教師做甚麼</small>${s.teach}</div></div><p class="z12-em-q">${s.q}<small style="display:block;font:400 13px 'Noto Sans TC',sans-serif;color:#a8a294;margin-top:4px">盧梭《愛彌兒》大意，本站意譯</small></p>${s.crit?`<div class="z12-crit">${s.crit}</div>`:''}`;};
  const stop=()=>{clearInterval(auto);auto=null;el.querySelector('[data-play]').textContent='▶ 自動播放五個階段'};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-tab],[data-k],[data-play]');if(!b)return;
    if(b.dataset.tab){stop();show(+b.dataset.tab)}else if(b.dataset.k){stop();show(+b.dataset.k)}
    else{if(auto){stop();return}show(0);b.textContent='❚❚ 暫停';auto=setInterval(()=>{if(!el.isConnected){clearInterval(auto);return}if(k>=EM.length-1){stop();return}show(k+1)},reduce()?1800:3200)}});
  show(0);};

/* =========================================================
   12-2 杜威：反思性思維五步（綠豆芽）
   ========================================================= */
css(`
.z12-dw{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:14px;align-items:center}
@media(max-width:700px){.z12-dw{grid-template-columns:1fr}.z12-dw .z12-cyc{max-width:300px;margin:0 auto}}
.z12-cyc .z12-node circle{transition:fill .5s,stroke .5s}
.z12-cyc .z12-mk{transition:transform 1s cubic-bezier(.5,0,.3,1);transform-origin:150px 150px}
.z12-dw .z12-stem{transform-box:fill-box;transform-origin:50% 100%;transition:transform 1.8s cubic-bezier(.4,0,.2,1)}
.z12-dw .z12-ly{transition:opacity .6s}
.z12-hyp{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.z12-hyp button{min-height:48px;border-radius:12px;border:1.5px solid #4a463e;background:#1c1915;color:#f2eee4;padding:6px 14px;text-align:start;line-height:1.35}
.z12-hyp button small{display:block;color:#a8a294;font-size:12.5px}
.z12-hyp button.on{border-color:#ffd23f;background:#3a321a}
.z12-hyp button.no{opacity:.45;text-decoration:line-through}
`);
const DW=[{n:'困惑',t:'① 困惑：感到一個困難',d:'中一科學課。學生在課室窗台種綠豆芽，幾天後發現：所有豆芽都歪向同一邊。有學生問：「咦？為甚麼它們不是直直地長？」<b>這個「不對勁」是學生自己感到的</b>，不是老師給的題目。'},
{n:'界定問題',t:'② 界定問題',d:'把模糊的困惑變成清楚的問題。老師引導學生觀察：歪向哪一邊？是不是全部都一樣？大家發現：豆芽都彎向<b>窗口</b>。問題於是變成：「窗口那一邊有甚麼，令豆芽彎過去？」'},
{n:'提出假設',t:'③ 提出假設',d:'學生提出幾個可能的解釋。<b>請你選一個</b>，看看它會怎樣經歷下面的推理和驗證。'},
{n:'推理',t:'④ 推理：如果假設對，會怎樣？',d:''},
{n:'驗證',t:'⑤ 驗證',d:''}];
const HY=[{k:'光',t:'光：豆芽朝著光生長',s:'窗口有陽光',pred:'把新的豆芽放進紙箱，只在<b>背向窗口</b>的一面開一個小孔，孔外放一盞枱燈。如果是光，豆芽應該彎向<b>小孔</b>（背向窗口）。',dir:-1},
{k:'暖',t:'暖：窗邊比較溫暖',s:'陽光令窗邊較熱',pred:'同一個紙箱實驗：箱子沒有改變窗邊較暖的事實。如果是溫暖，豆芽應該仍然彎向<b>窗口</b>那一邊。',dir:1},
{k:'風',t:'風：窗外的風把它吹歪',s:'窗口常有風吹入',pred:'同一個紙箱實驗：紙箱擋住了風。如果是風，箱內的豆芽應該<b>直直地長</b>，不會彎曲。',dir:0}];
AN.z12think=el=>{let i=0,h=-1,tried=new Set();
  el.innerHTML=head('互動','杜威的反思性思維：一個貫穿五步的課堂例子')+`<div class="z12-dw"><svg class="z12-svg z12-cyc" viewBox="0 0 300 300" role="img" aria-label="反思性思維五步循環"></svg><svg class="z12-svg z12-sc" viewBox="0 0 400 260" role="img" aria-label="綠豆芽實驗"></svg></div><div class="an-cap z12-cap" aria-live="polite"></div><div class="z12-hy"></div><div class="an-ctl"><button class="an-b" data-d="-1">← 上一步</button><span class="dg-n"></span><button class="an-b p" data-d="1">下一步 →</button></div>`;
  const cyc=el.querySelector('.z12-cyc'),sc=el.querySelector('.z12-sc'),cap=el.querySelector('.an-cap'),hy=el.querySelector('.z12-hy');
  const P=j=>{const a=-Math.PI/2+j*2*Math.PI/5;return [150+105*Math.cos(a),150+105*Math.sin(a)]};
  cyc.innerHTML=`<defs><marker id="z12ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#6b655a"/></marker></defs>`+
   DW.map((_,j)=>{const [x1,y1]=P(j),[x2,y2]=P((j+1)%5),mx=(x1+x2)/2,my=(y1+y2)/2,ox=(mx-150)*.28,oy=(my-150)*.28;
     const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),sx=x1+dx/L*34,sy=y1+dy/L*34,ex=x2-dx/L*36,ey=y2-dy/L*36;
     return `<path d="M${sx},${sy} Q${mx+ox},${my+oy} ${ex},${ey}" fill="none" stroke="${j==4?'#ff7b62':'#6b655a'}" stroke-width="2.5" ${j==4?'stroke-dasharray="5 5"':''} marker-end="url(#z12ar)"/>`}).join('')+
   `<g class="z12-mk"><circle cx="150" cy="${150-105}" r="38" fill="none" stroke="#ffd23f" stroke-width="3" opacity=".7"/></g>`+
   DW.map((s,j)=>{const [x,y]=P(j);return `<g class="z12-node" data-j="${j}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="31" fill="#26221d" stroke="#4a463e" stroke-width="2"/><text x="${x}" y="${y-3}" text-anchor="middle" fill="#a8a294" font-size="13">${'①②③④⑤'[j]}</text><text x="${x}" y="${y+14}" text-anchor="middle" fill="#f2eee4" font-size="${s.n.length>2?12.5:14}" font-weight="700">${s.n}</text></g>`}).join('')+
   `<text x="150" y="146" text-anchor="middle" fill="#d6d0c3" font-size="14" font-weight="700">反思性思維</text><text x="150" y="166" text-anchor="middle" fill="#a8a294" font-size="12.5">驗證失敗 → 回到困惑</text>`;
  const sprout=(x,deg,cls='')=>`<g transform="translate(${x},196)"><path d="M-16,0 L16,0 L12,26 L-12,26Z" fill="#a0583a"/><rect x="-18" y="-4" width="36" height="7" rx="2" fill="#b86a48"/><g class="z12-stem ${cls}" style="transform:rotate(${deg}deg)"><path d="M0,-2 L0,-58" stroke="#9fd07a" stroke-width="4" stroke-linecap="round"/><path d="M0,-58 Q-14,-70 -20,-60 Q-10,-54 0,-58Z M0,-58 Q14,-70 20,-60 Q10,-54 0,-58Z" fill="#7fd49a"/></g></g>`;
  const base=()=>`<rect width="400" height="260" fill="#1c1915"/><rect x="330" y="20" width="62" height="190" fill="#3c5a7a" stroke="#6b655a" stroke-width="3"/><line x1="361" y1="20" x2="361" y2="210" stroke="#6b655a" stroke-width="3"/><circle cx="378" cy="44" r="12" fill="#ffd23f"/><rect x="0" y="222" width="400" height="10" fill="#4a4035"/><text x="361" y="248" text-anchor="middle" fill="#a8a294" font-size="13">窗口</text>`;
  const scene=()=>{let s=base();
    if(i<=2){s+=[90,170,250].map(x=>sprout(x,28)).join('');
      if(i==0)s+=`<g class="z12-in"><path d="M40,70 Q40,30 110,30 Q180,30 180,70 Q180,104 110,104 L86,104 L70,124 L74,104 Q40,100 40,70Z" fill="#f2eee4"/><text x="110" y="62" text-anchor="middle" fill="#14120f" font-size="14" font-weight="700">咦？為甚麼</text><text x="110" y="84" text-anchor="middle" fill="#14120f" font-size="14" font-weight="700">都歪向一邊？</text></g>`;
      if(i==1)s+=`<g class="z12-in"><rect x="20" y="22" width="296" height="54" rx="10" fill="#26221d" stroke="#ffd23f"/><text x="168" y="46" text-anchor="middle" fill="#ffd23f" font-size="14" font-weight="700">問題：窗口那一邊有甚麼，</text><text x="168" y="66" text-anchor="middle" fill="#ffd23f" font-size="14" font-weight="700">令豆芽彎過去？</text><path d="M290,100 L326,100" stroke="#ffd23f" stroke-width="3" marker-end="url(#z12ar)"/></g>`;
      if(i==2)s+=`<g class="z12-in">${['光？','暖？','風？'].map((t,j)=>`<g transform="translate(${70+j*90},50)"><circle r="26" fill="${h==j?'#3a321a':'#26221d'}" stroke="${h==j?'#ffd23f':'#4a463e'}" stroke-width="2"/><text y="6" text-anchor="middle" fill="#f2eee4" font-size="16" font-weight="700">${t}</text></g>`).join('')}</g>`;}
    else{const H=HY[Math.max(h,0)],res=-24;
      s+=`<rect x="40" y="96" width="240" height="126" fill="#5a4a36" stroke="#8a7458" stroke-width="2"/><rect x="34" y="88" width="252" height="12" fill="#6b5840"/><rect x="40" y="140" width="6" height="22" fill="#14120f"/><text x="160" y="118" text-anchor="middle" fill="#e6d8c0" font-size="13">紙箱（窗口那一面封住）</text>
        <g transform="translate(10,150)"><path d="M0,-30 L0,40" stroke="#6b655a" stroke-width="3"/><path d="M-10,-30 L16,-30 L24,-12 L-2,-12Z" fill="#ffd23f"/></g><text x="22" y="240" text-anchor="middle" fill="#a8a294" font-size="13">枱燈</text>
        <path class="z12-ly" d="M30,150 L46,151" stroke="#ffd23f" stroke-width="3" opacity=".8"/>`;
      s+=[120,200].map(x=>sprout(x,i==4?res:0,'z12-grow')).join('');
      if(i==3)s+=`<g class="z12-in">${[120,200].map(x=>`<path d="M${x},140 Q${x+H.dir*-0+(H.dir==-1?-30:H.dir==1?30:0)},110 ${x+(H.dir==-1?-40:H.dir==1?40:0)},86" fill="none" stroke="#ffd23f" stroke-width="2.5" stroke-dasharray="5 5"/>`).join('')}<rect x="60" y="20" width="200" height="44" rx="10" fill="#26221d" stroke="#ffd23f"/><text x="160" y="40" text-anchor="middle" fill="#ffd23f" font-size="13.5" font-weight="700">預測（假設：${H.k}）</text><text x="160" y="57" text-anchor="middle" fill="#f2eee4" font-size="13">${H.dir==-1?'彎向小孔（背向窗口）':H.dir==1?'仍然彎向窗口':'直直地長'}</text></g>`;}
    sc.innerHTML=`<defs><marker id="z12ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#ffd23f"/></marker></defs>`+s.replace(/z12ar\)/g,'z12ar2)');
    if(i==4){const st=[...sc.querySelectorAll('.z12-grow')];st.forEach(g=>g.style.transform='rotate(0deg)');void sc.getBoundingClientRect();later(el,120,()=>st.forEach(g=>g.style.transform='rotate(-26deg)'))}};
  const render=()=>{const s=DW[i];
    cyc.querySelector('.z12-mk').style.transform=`rotate(${i*72}deg)`;
    cyc.querySelectorAll('.z12-node').forEach((g,j)=>{const c=g.querySelector('circle');c.setAttribute('fill',j==i?'#c2311d':j<i?'#3a2a24':'#26221d');c.setAttribute('stroke',j==i?'#ff9b86':'#4a463e')});
    let d=s.d;
    if(i==3)d=h<0?'請先回到第三步選一個假設。':`推理就是把假設「推出去」：<b>如果</b>「${HY[h].t}」是對的，<b>那麼</b>在一個能分開三種因素的實驗裏，應該看到甚麼？${HY[h].pred}<br><span style="color:#a8a294">注意：好的實驗能令三個假設作出<b>不同</b>的預測。</span>`;
    if(i==4){const ok=h==0;d=h<0?'請先回到第三步選一個假設。':`兩天後打開紙箱：豆芽<b>彎向小孔</b>，背向窗口。${ok?'結果與「光」的預測一致，假設得到支持（但「支持」不等於永遠證實）。':`結果與「${HY[h].k}」的預測不符，假設被推翻。這不是失敗：第五步把我們送回第三步，換一個假設再試。`}<br>新的困惑又出現了：<b>光為甚麼能令莖彎曲？</b>（這會引出植物生長素的探究）循環重新開始。`+`<br><span class="z12-stamp ${ok?'ok':'bad'}">${ok?'假設得到支持':'假設被推翻 → 回到第三步'}</span>`}
    cap.innerHTML=`<span class="an-n">第 ${i+1} / 5 步</span><h4>${s.t}</h4><p>${d}</p>`;
    hy.innerHTML=i==2||(i==4&&h>0)?`<div class="z12-hyp">${HY.map((x,j)=>`<button data-h="${j}" class="${j==h?'on':''} ${tried.has(j)&&j!=h?'no':''}">${x.t}<small>${x.s}</small></button>`).join('')}</div>`:'';
    if(i==4&&h>0)hy.insertAdjacentHTML('afterbegin','<p style="margin:8px 0 0;color:#ffd23f">換一個假設，直接重新推理：</p>');
    el.querySelector('.dg-n').textContent=`${i+1} / 5`;el.querySelector('[data-d="-1"]').disabled=i==0;
    const nx=el.querySelector('[data-d="1"]');nx.textContent=i==4?'由新的困惑重新開始 ↺':'下一步 →';nx.disabled=i==2&&h<0;
    scene();};
  el.addEventListener('click',e=>{const b=e.target.closest('button,[data-j]');if(!b)return;
    if(b.dataset.h!=null){h=+b.dataset.h;tried.add(h);if(i==4){i=3}render();return}
    if(b.dataset.j!=null){const j=+b.dataset.j;if(j>2&&h<0)i=2;else i=j;render();return}
    if(b.dataset.d){const d=+b.dataset.d;if(d>0&&i==4){i=0;h=-1;tried.clear()}else i=Math.max(0,Math.min(4,i+d));render()}});
  render();};

/* =========================================================
   12-3 聞斯行諸（對話引擎）
   ========================================================= */
AN.z12wensi=E.dialogue({title:'聞斯行諸：同一條問題，兩個答案（《論語·先進》）',boardTitle:'孔子的診斷',
cast:{zl:{n:'子路',c:'#8a4b3a',side:'r'},ry:{n:'冉有',c:'#2f5d8a',side:'r'},gx:{n:'公西華',c:'#5b6b3a',side:'r'},cf:{n:'孔子',id:'confucius',side:'l'}},
lines:[
{w:'_',t:'孔子的兩位學生，先後來問同一條問題。'},
{w:'zl',t:'聞斯行諸？<small>白話：聽到了（應該做的事），就立刻去做嗎？</small>',b:[{id:1,t:'子路（仲由）：勇猛、好勝、行動快',why:'孔子說過「由也好勇過我」（《公冶長》）'}]},
{w:'cf',t:'有父兄在，如之何其聞斯行之？<small>白話：有父親兄長在，怎麼能聽到就去做呢？</small>',b:[{id:2,t:'給子路的處方：踩煞車',why:'先停一停，請教長輩'}]},
{w:'_',t:'不久，冉有也來了。'},
{w:'ry',t:'聞斯行諸？<small>白話：聽到了就去做嗎？</small>',b:[{id:3,t:'冉有（冉求）：謹慎、退縮、猶豫',why:'他曾說「非不說子之道，力不足也」，孔子答：「今女畫。」（你是在畫地自限。《雍也》）'}]},
{w:'cf',t:'聞斯行之。<small>白話：聽到了就去做。</small>',b:[{id:4,t:'給冉有的處方：踩油門',why:'推他一把'}]},
{w:'gx',t:'由也問聞斯行諸，子曰「有父兄在」；求也問聞斯行諸，子曰「聞斯行之」。赤也惑，敢問。<small>白話：同一條問題，老師給了相反的答案。我感到困惑，冒昧請教。</small>',b:[{id:5,t:'公西華的疑問：答案相反，是否自相矛盾？是否不公平？'}]},
{w:'cf',t:'求也退，故進之；由也兼人，故退之。<small>白話：冉求做事退縮，所以我推他向前；仲由勇氣過人，所以我拉他回來。</small>',b:[{id:5,s:'good',why:'不矛盾：兩個相反的處方，把兩人推向同一個中道'},{id:6,t:'原則：先診斷，再處方',s:'good',why:'後人概括為「因材施教」'}]},
{w:'_',t:'目標相同（行事得宜），路徑相反。因材施教不是降低要求，也不是按成績分類，而是看清每個人偏離中道的方向，再向相反方向修正。'}]});

/* =========================================================
   12-3 不憤不啟，舉一隅
   ========================================================= */
css(`
.z12-qf-m{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:10px 0 0}
.z12-qf-m div{border-radius:8px;padding:6px 6px;background:#26221d;color:#8f897c;font-size:13px;text-align:center;line-height:1.35;transition:all .5s}
.z12-qf-m div.on{background:#c2311d;color:#fff}.z12-qf-m div.done{background:#5a2a22;color:#ffd9cf}
.z12-qf .z12-bub{transition:opacity .5s}
.z12-qf .z12-tg{stroke-dasharray:420;stroke-dashoffset:420;transition:stroke-dashoffset 1.2s}
.z12-qf .z12-tg.on{stroke-dashoffset:0}
.z12-qf .z12-bulb{opacity:0;transition:opacity .8s}.z12-qf .z12-bulb.on{opacity:1}
.z12-qf .z12-bulb.on circle:first-child{animation:z12glow 1.6s ease-in-out infinite alternate}
@keyframes z12glow{to{opacity:.35}}
.z12-yu .z12-c{transition:fill .6s,stroke .6s}
.z12-yu .z12-ct{opacity:0;transition:opacity .6s}.z12-yu .z12-ct.on{opacity:1}
`);
AN.z12qifa=el=>{let m=0,s=0,res='',yu=1;
  el.innerHTML=head('互動','不憤不啟，不悱不發，舉一隅以三隅反')+tabs(['不憤不啟：提示的時機','舉一隅：以三隅反'],0)+`<div class="z12-qfb"></div>`;
  const box=el.querySelector('.z12-qfb');
  const ST=['未開始想','開始想','憤：心求通而未得','悱：口欲言而未能'];
  const qf=()=>{const tangle=`M300,70 q20,-22 40,0 t40,0 q-30,20 -60,6 q30,-26 70,-10 q-10,24 -50,22 q40,-6 60,10`;
    box.innerHTML=`<svg class="z12-svg z12-qf" viewBox="0 0 640 260" role="img" aria-label="學生思考狀態與教師提示">
      <rect width="640" height="260" fill="#1c1915"/><rect x="20" y="16" width="250" height="44" rx="10" fill="#26221d" stroke="#4a463e"/><text x="145" y="44" text-anchor="middle" fill="#f2eee4" font-size="15" font-weight="700">題目：為甚麼月亮有圓缺？</text>
      <rect x="90" y="196" width="190" height="10" fill="#4a4035"/><rect x="100" y="206" width="8" height="40" fill="#4a4035"/><rect x="262" y="206" width="8" height="40" fill="#4a4035"/>
      ${fig(170,196,'#2f5d8a',{s:1.3,hair:'#2b2622',eye:6})}
      <path class="z12-mouth" d="M176,124 q6,${s>=3?6:2} 12,0" stroke="#6b4a33" stroke-width="2" fill="none"/>
      <g class="z12-bub"><path d="M240,120 Q232,40 330,36 Q440,34 440,90 Q440,138 340,138 L268,138 L232,156 L250,134 Q240,130 240,120Z" fill="#f2eee4" opacity="${s?1:.3}"/>
       ${s==1?`<text x="340" y="96" text-anchor="middle" fill="#6b655a" font-size="15">月亮……地球……太陽……</text>`:''}
       <path class="z12-tg ${s>=2&&res!='qi'&&res!='fa'?'on':''}" d="${tangle}" transform="translate(0,20)" stroke="#c2311d" stroke-width="3" fill="none" stroke-linecap="round"/>
       ${s==0?`<text x="340" y="96" text-anchor="middle" fill="#6b655a" font-size="15">……</text>`:''}
       <g class="z12-bulb ${res=='qi'||res=='fa'?'on':''}"><circle cx="340" cy="84" r="34" fill="#ffd23f" opacity=".5"/><circle cx="340" cy="84" r="16" fill="#ffd23f"/><rect x="333" y="100" width="14" height="10" rx="2" fill="#a8a294"/></g></g>
      ${s>=3&&res!='fa'?`<text x="200" y="176" fill="#ffd23f" font-size="15" font-weight="700">呃……那個……</text>`:''}
      ${res=='fa'?`<g class="z12-in"><rect x="40" y="70" width="190" height="56" rx="12" fill="#1d7a46"/><text x="135" y="94" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="700">啊！是因為我們看到的</text><text x="135" y="114" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="700">被照亮部分不同！</text></g>`:''}
      ${fig(560,240,'#7a2b2b',{s:1.45,hair:'#8d8a84',eye:-6})}
      ${res?`<g class="z12-in"><path d="M450,52 Q450,12 535,12 Q624,12 624,52 Q624,90 535,90 L578,90 L572,118 L556,90 Q450,88 450,52Z" fill="#26221d" stroke="#ff9b86"/><text x="537" y="46" text-anchor="middle" fill="#ff9b86" font-size="14" font-weight="700">${res=='early'?'答案是：月亮繞地球……':res=='qi'?'想想：太陽照著月亮的':res=='fa'?'你想說的是……':''}</text><text x="537" y="68" text-anchor="middle" fill="#ff9b86" font-size="14" font-weight="700">${res=='early'?'（整段講解）':res=='qi'?'哪一半？我們看見哪一半？':'慢慢說，用你的話。'}</text></g>`:''}
      ${res=='early'?`<text x="340" y="178" text-anchor="middle" fill="#a8a294" font-size="14">（點頭，抄下。泡泡裏沒有亮起任何東西）</text>`:''}
      </svg><div class="z12-qf-m">${ST.map((t,k)=>`<div class="${k==s?'on':k<s?'done':''}">${t}</div>`).join('')}</div>
      <div class="an-cap z12-cap" aria-live="polite">${res=='early'?`<h4>太早了</h4><p>學生還未開始真正想，問題還不是<b>他的</b>問題。答案進了耳朵，卻沒有地方安放。他會記下來，但很可能換一個問法就不會。</p>`:res=='qi'?`<h4>啟：打開他的思路</h4><p>學生已經到了「憤」：心裏想弄明白卻弄不明白（紅色的亂線）。這時老師只需輕輕一點，他自己就接上了。注意老師給的是<b>一個方向</b>，不是整個答案：「開而弗達」。</p>`:res=='fa'?`<h4>發：幫他把話說出來</h4><p>學生已到了「悱」：其實明白了，卻說不出來。老師的工作是幫他「達其辭」，讓他用自己的話把理解說清楚。說出來的理解，才真正屬於他。</p>`:`<h4>${s<2?'先讓他想一想':'時機到了'}</h4><p>${s<2?'按「讓他再想想」，看看學生的狀態怎樣變化；或者試試在這時就「現在提示」，比較效果。':'學生已進入「'+ST[s].slice(0,1)+'」的狀態。現在提示，看看會發生甚麼。'}朱熹註：「憤者，心求通而未得之意；悱者，口欲言而未能之貌。」</p>`}</div>
      <div class="z12-ctl"><button class="an-b" data-think ${s>=3||res?'disabled':''}>讓他再想想</button><button class="an-b p" data-hint ${res?'disabled':''}>現在提示</button><span class="grow"></span><button class="an-b" data-re>↺ 重來</button></div>`;};
  const CN=[{t:'冉有退縮',a:'推他一把',who:'老師舉出'},{t:'子路冒進',a:'拉他一把',who:'學生推想'},{t:'粗心求快',a:'請他放慢、自己檢查',who:'學生推想'},{t:'怕錯不敢答',a:'先給安全的嘗試機會',who:'學生推想'}];
  const yuF=()=>{const C=[[230,60],[410,60],[410,200],[230,200]];
    box.innerHTML=`<svg class="z12-svg z12-yu" viewBox="0 0 640 260" role="img" aria-label="舉一隅以三隅反"><rect width="640" height="260" fill="#1c1915"/>
     <rect x="230" y="60" width="180" height="140" rx="10" fill="#3a2f24" stroke="#6b5840" stroke-width="3"/>
     <text x="320" y="118" text-anchor="middle" fill="#ffd23f" font-size="14" font-weight="700">原則：</text><text x="320" y="138" text-anchor="middle" fill="#ffd23f" font-size="14" font-weight="700">先診斷偏向，</text><text x="320" y="158" text-anchor="middle" fill="#ffd23f" font-size="14" font-weight="700">再向中道修正</text>
     ${C.map(([x,y],k)=>{const on=k<yu,lx=x<320?x-26:x+26,an=x<320?'end':'start';return `<circle class="z12-c" cx="${x}" cy="${y}" r="16" fill="${on?(k?'#7fd49a':'#ff7b62'):'#26221d'}" stroke="${on?'#f2eee4':'#4a463e'}" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="${on?'#14120f':'#6b655a'}" font-size="13" font-weight="700">${k+1}</text>
       <g class="z12-ct ${on?'on':''}"><text x="${lx}" y="${y-18}" text-anchor="${an}" fill="${k?'#7fd49a':'#ff9b86'}" font-size="13">${CN[k].who}</text><text x="${lx}" y="${y+4}" text-anchor="${an}" fill="#f2eee4" font-size="15" font-weight="700">${CN[k].t}</text><text x="${lx}" y="${y+26}" text-anchor="${an}" fill="#d6d0c3" font-size="14">→ ${CN[k].a}</text></g>`}).join('')}</svg>
     <div class="an-cap z12-cap" aria-live="polite"><h4>${yu==1?'老師只舉出一隅':yu<4?'學生推想第 '+yu+' 隅':'四隅齊備'}</h4><p>${yu==1?'一張方桌有四隅。老師只舉出一個例子：對退縮的冉有，推他一把。學生能否推出其餘三隅？':yu<4?'學生不是在背更多例子，而是抓住了例子背後的<b>原則</b>，再把原則用到新處境。':'孔子說，舉一隅而不能以三隅反，「則不復也」：不是放棄學生，而是因為<b>重複講同一隅解決不了「不會推想」的問題</b>。老師要做的是換一個方式，令學生抓住原則。今天的說法是「學習遷移」。'}</p></div>
     <div class="z12-ctl"><button class="an-b p" data-yu ${yu>=4?'disabled':''}>學生推想下一隅 →</button><span class="grow"></span><button class="an-b" data-yure>↺ 重來</button></div>`;};
  const draw=()=>{setTabs(el,m);m?yuF():qf()};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.dataset.tab){m=+b.dataset.tab;draw();return}
    if(b.hasAttribute('data-think')){s=Math.min(3,s+1);draw()}
    else if(b.hasAttribute('data-hint')){res=s<2?'early':s==2?'qi':'fa';draw()}
    else if(b.hasAttribute('data-re')){s=0;res='';draw()}
    else if(b.hasAttribute('data-yu')){yu=Math.min(4,yu+1);draw()}
    else if(b.hasAttribute('data-yure')){yu=1;draw()}});
  draw();};

/* =========================================================
   12-4 銀行式 vs 提問式
   ========================================================= */
css(`
.z12-bk .z12-coin{opacity:0}
.z12-bk.run .z12-coin{animation:z12coin 1s cubic-bezier(.5,0,.8,.6) forwards;animation-delay:var(--d)}
@keyframes z12coin{0%{opacity:0;transform:translate(0,0)}10%{opacity:1}90%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy))}}
.z12-bk .z12-slot{transition:fill .4s}
.z12-bk .z12-pulse{stroke-dasharray:6 10;animation:z12dash 1.4s linear infinite}
.z12-bk .z12-pulse.rev{animation-direction:reverse}
@keyframes z12dash{to{stroke-dashoffset:-32}}
.z12-bk .z12-qm{opacity:0}
.z12-bk.run .z12-qm{animation:z12qm 4.2s ease-in-out infinite;animation-delay:var(--d)}
@keyframes z12qm{0%,100%{opacity:0;transform:translateY(6px)}15%,45%{opacity:1;transform:none}60%{opacity:0}}
.z12-bk .z12-lst{opacity:0;transition:opacity .6s}.z12-bk.run .z12-lst{opacity:1;transition-delay:var(--d)}
@media (prefers-reduced-motion: reduce){.z12-bk *{animation:none!important;transition:none!important}.z12-bk .z12-coin{opacity:0}.z12-bk .z12-qm,.z12-bk .z12-lst{opacity:1}}
.z12-tb{width:100%;border-collapse:separate;border-spacing:0 6px;margin-top:10px;font-size:15px}
.z12-tb th{font-weight:400;color:#a8a294;text-align:start;padding:0 8px;width:4.5em;vertical-align:top}
.z12-tb td{background:#1c1915;padding:8px 10px;color:#8f897c;transition:all .4s;vertical-align:top}
.z12-tb td.on{background:#2a2218;color:#f2eee4}
.z12-tb thead td{background:none;color:#a8a294;font-weight:700;padding:0 10px}
.z12-tb thead td.on{color:#ff9b86}
@media(max-width:520px){.z12-tb{font-size:14px}.z12-tb th{width:3.2em;padding:0 4px}}
`);
const BKROWS=[['教師','講述；知道一切','對話；同時也在學習'],['學生','聆聽、記住、重複','提出問題，共同探究'],['內容','現成的知識，與學生生活脫節','由學生的處境與「生成主題」出發'],['知識','被「存入」的東西','在對話中共同建構和檢驗'],['目標','適應世界現在的樣子','批判地理解，並相信世界可以改變']];
AN.z12bank=el=>{let m=0;
  el.innerHTML=head('動畫','弗萊雷：銀行式教育與提問式教育（撮要）')+tabs(['銀行式教育','提問式教育'],0)+`<svg class="z12-svg z12-bk" viewBox="0 0 640 310" role="img" aria-label="銀行式與提問式教育對比"></svg>
   <table class="z12-tb"><thead><tr><th></th><td data-c="0">銀行式</td><td data-c="1">提問式</td></tr></thead><tbody>${BKROWS.map(r=>`<tr><th>${r[0]}</th><td data-c="0">${r[1]}</td><td data-c="1">${r[2]}</td></tr>`).join('')}</tbody></table>
   <div class="an-cap z12-cap" aria-live="polite"></div><div class="z12-ctl"><button class="an-b" data-re>▶ 再播一次</button></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap');
  const stu=(x,y,c,k)=>`<g transform="translate(${x},${y})"><path d="M-20,30 Q-22,0 0,-4 Q22,0 20,30Z" fill="${c}"/><circle cx="0" cy="-18" r="15" fill="#e8c9a6"/><rect class="z12-slot" data-s="${k}" x="-9" y="-36" width="18" height="5" rx="2.5" fill="#231f1a"/></g>`;
  const bank=()=>{const S=[[130,175],[250,175],[390,175],[510,175],[130,268],[250,268],[390,268],[510,268]],cols=['#2f5d8a','#5b6b3a','#7a4b8c','#9a6b1f'];
    return `<rect width="640" height="310" fill="#1c1915"/>
     <rect x="250" y="88" width="140" height="18" rx="4" fill="#4a4035"/><text x="320" y="102" text-anchor="middle" fill="#d6d0c3" font-size="12.5">講台</text>
     ${fig(320,88,'#7a2b2b',{s:1.2,hair:'#2b2622'})}
     <path d="M350,22 Q350,6 380,6 L530,6 Q560,6 560,22 L560,40 Q560,56 530,56 L400,56 L370,70 L380,54 Q350,52 350,40Z" fill="#f2eee4"/><text x="455" y="36" text-anchor="middle" fill="#14120f" font-size="14" font-weight="700">記住：答案是……</text>
     <text x="90" y="30" fill="#ff9b86" font-size="14" font-weight="700">教師 ＝ 存款人</text><text x="90" y="50" fill="#a8a294" font-size="13">學生 ＝ 存款箱</text>
     ${S.map(([x,y],k)=>stu(x,y,cols[k%4],k)).join('')}
     ${S.map(([x,y],k)=>`<g class="z12-coin" style="--dx:${x-320}px;--dy:${y-36-50}px;--d:${.3+k*.35}s"><circle cx="320" cy="50" r="9" fill="#ffd23f" stroke="#b8901a" stroke-width="2"/><text x="320" y="55" text-anchor="middle" fill="#14120f" font-size="11" font-weight="700">知</text></g>`).join('')}
     <g font-size="13" fill="#a8a294"><text class="z12-lst" x="600" y="160" text-anchor="end" style="--d:3.2s">單向</text><text class="z12-lst" x="600" y="180" text-anchor="end" style="--d:3.5s">沉默</text><text class="z12-lst" x="600" y="200" text-anchor="end" style="--d:3.8s">接收</text></g>`};
  const pose=()=>{const N=7,cx=320,cy=165,rx=245,ry=108,cols=['#7a2b2b','#2f5d8a','#5b6b3a','#7a4b8c','#9a6b1f','#3a6b6b','#8a4b3a'];
    const pts=[...Array(N)].map((_,k)=>{const a=-Math.PI/2+k*2*Math.PI/N;return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)+20]});
    return `<rect width="640" height="310" fill="#1c1915"/>
     ${pts.map(([x,y],k)=>pts.slice(k+1).filter((_,j)=>(j+k)%2==0).map(([x2,y2])=>`<line x1="${x}" y1="${y-20}" x2="${x2}" y2="${y2-20}" stroke="#3a362f" stroke-width="1.5"/>`).join('')).join('')}
     ${pts.map(([x,y],k)=>`<line class="z12-pulse ${k%2?'rev':''}" x1="${x}" y1="${y-20}" x2="${cx}" y2="${cy}" stroke="#7fb0e6" stroke-width="2.5" opacity=".7"/>`).join('')}
     <rect x="${cx-92}" y="${cy-34}" width="184" height="68" rx="14" fill="#f2eee4"/><text x="${cx}" y="${cy-8}" text-anchor="middle" fill="#7a2b2b" font-size="13" font-weight="700">生成主題</text><text x="${cx}" y="${cy+16}" text-anchor="middle" fill="#14120f" font-size="16" font-weight="700">我們居住的社區</text>
     ${pts.map(([x,y],k)=>`${fig(x,y+14,cols[k],{s:.85})}${k==0?`<text x="${x+30}" y="${y-30}" fill="#ff9b86" font-size="13">教師（也在學習）</text>`:''}
       <g class="z12-qm" style="--d:${k*.6}s"><circle cx="${x+(x<cx?-26:26)}" cy="${y-52}" r="13" fill="#ffd23f"/><text x="${x+(x<cx?-26:26)}" y="${y-47}" text-anchor="middle" fill="#14120f" font-size="15" font-weight="700">？</text></g>`).join('')}`};
  const set=()=>{setTabs(el,m);sv.innerHTML=m?pose():bank();sv.classList.remove('run');void sv.getBoundingClientRect();if(!reduce())requestAnimationFrame(()=>sv.classList.add('run'));else sv.classList.add('run');
    el.querySelectorAll('.z12-tb td[data-c]').forEach(td=>td.classList.toggle('on',+td.dataset.c==m));
    cap.innerHTML=m?`<h4>提問式教育：圍著問題坐</h4><p>沒有講台，大家圍著一個由學習者生活中提煉出來的「生成主題」。教師仍然有知識，但他同時在學習；學生的經驗與提問成為課程的材料。弗萊雷稱這為培養<b>批判意識</b>：看清自己的處境，並相信它可以改變。</p><p class="an-m"><b>但也要問</b>批評者擔心：如果「主題」與結論其實早由教師決定，提問式教育會不會變成另一種、更隱蔽的灌輸？</p>`
      :`<h4>銀行式教育：一個個存款箱</h4><p>知識像硬幣一樣，由講台單向「存入」每個學生。學生的工作是接收、保管、在考試時提取。弗萊雷認為問題不只是效率：習慣被動接收的人，也傾向被動地接受世界現在的樣子。</p><p class="an-m"><b>但也要問</b>清楚的講解一定是「銀行式」嗎？批評者認為弗萊雷的二分太絕對：關鍵也許不在老師講多少，而在學生有沒有被當作能思考的人。</p>`;};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.tab){m=+b.dataset.tab;set()}else if(b.hasAttribute('data-re'))set()});
  set();};

const SORT=E.sorter({title:'這個課堂做法，比較接近銀行式還是提問式？',bins:['銀行式','提問式'],cards:[
{t:'老師講解，學生抄筆記，下課前默寫十個關鍵詞。',a:0,why:'知識單向存入，學生負責保管與提取。這本身不一定錯，但若整個學期都是如此，就很接近弗萊雷批評的模式。'},
{t:'中史課以學生屋邨附近一條老街的變遷作起點，讓學生訪問街坊，再連到課本的城市發展。',a:1,why:'由學生的生活處境出發，學生成為探究者，也是知識的提供者。'},
{t:'學生背熟一個答題框架，所有議論文題目都套用同一個框架。',a:0,why:'框架被「存入」後原封不動地提取，學生沒有面對題目本身的問題。'},
{t:'老師先問：「你們讀這首詩，覺得哪裏奇怪？」再由學生的疑問組織整課。',a:1,why:'學生的提問成為課程的材料，教師與學生一起面對文本。'},
{t:'討論中學生問了一條老師答不出的問題，老師說：「我也沒想過，我們一起查。」',a:1,why:'教師同時是學習者，知識在對話中共同建構。'},
{t:'名義上「分組討論」，但每組只是填寫老師預設的唯一標準答案。',a:0,why:'形式是對話，實質仍是存款。弗萊雷關心的不是座位怎樣排，而是誰在思考。'},
{t:'老師清楚講解一個新概念，然後讓學生用它分析一個自己選擇的生活處境。',a:1,why:'弗萊雷不反對教師講解；關鍵是學生最終成為運用知識、提出問題的主體。這也提醒我們：講解與提問並非二選一。'}]});
css(`.z12-sort .so-bins{grid-template-columns:repeat(2,minmax(0,1fr))}`);
AN.z12sort=el=>{el.classList.add('z12-sort');SORT(el)};

/* =========================================================
   13-1 晨星與暮星
   ========================================================= */
css(`
.z13-v .z13-sent{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.z13-v .z13-sent button{min-height:48px;padding:0 18px;border-radius:12px;border:1.5px solid #4a463e;background:#1c1915;color:#f2eee4;font:700 17px "Noto Serif TC",serif}
.z13-v .z13-sent button.on{border-color:#ffd23f;background:#3a321a}
.z13-v .z13-glow{animation:z12glow 1.8s ease-in-out infinite alternate}
.z13-v .z13-ray{stroke-dasharray:4 8;animation:z12dash 1.2s linear infinite}
@media (prefers-reduced-motion: reduce){.z13-v *{animation:none!important}}
`);
AN.z13venus=el=>{let m=0,merged=0,sen=-1,pos=0;
  el.innerHTML=head('互動','弗雷格：兩條「意義」的路，一顆金星')+tabs(['兩條路，一顆星','兩個句子','望遠鏡比喻'],0)+`<div class="z13-v"><svg class="z12-svg" viewBox="0 0 640 300" role="img" aria-label="晨星與暮星"></svg><div class="z13-x"></div><div class="an-cap z12-cap" aria-live="polite"></div></div>`;
  const sv=el.querySelector('svg'),x=el.querySelector('.z13-x'),cap=el.querySelector('.an-cap');
  const OL=[110,262],OR=[530,262],SL=[215,96],SR=[425,96],V=[320,70];
  const sky=()=>`<defs><linearGradient id="z13dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a30"/><stop offset=".65" stop-color="#3a3050"/><stop offset="1" stop-color="#d0784a"/></linearGradient><linearGradient id="z13dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a30"/><stop offset=".65" stop-color="#36284a"/><stop offset="1" stop-color="#8a4a6a"/></linearGradient><radialGradient id="z13g"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#ffe9a0" stop-opacity=".7"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs>
    <rect width="320" height="300" fill="url(#z13dawn)"/><rect x="320" width="320" height="300" fill="url(#z13dusk)"/>
    ${[[40,40],[90,150],[150,30],[270,140],[360,30],[470,150],[560,40],[610,120],[200,170],[520,190]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.3" fill="#fff" opacity=".6"/>`).join('')}
    <path d="M0,262 Q80,248 160,258 Q240,266 320,256 Q400,248 480,258 Q560,266 640,254 L640,300 L0,300Z" fill="#0e0c0a"/>
    ${fig(OL[0],OL[1],'#2b2622',{skin:'#2b2622',s:.9})}${fig(OR[0],OR[1],'#2b2622',{skin:'#2b2622',s:.9})}
    <text x="20" y="290" fill="#ffd9b8" font-size="13">黎明 · 東方</text><text x="620" y="290" text-anchor="end" fill="#e6c0d8" font-size="13">黃昏 · 西方</text>`;
  const s0=()=>{const L=[SL[0]+(V[0]-SL[0])*pos,SL[1]+(V[1]-SL[1])*pos],R=[SR[0]+(V[0]-SR[0])*pos,SR[1]+(V[1]-SR[1])*pos],hl=sen;
    const pl=(o,s,c,on)=>`<path d="M${o[0]},${o[1]-60} Q${(o[0]+s[0])/2},${s[1]+90} ${s[0]},${s[1]+12}" fill="none" stroke="${c}" stroke-width="${on?4.5:2.5}" stroke-dasharray="${on?'':'7 6'}" opacity="${on===false?.25:1}"/>`;
    const onL=hl<0?null:true,onR=hl<0?null:hl==1;
    return sky()+pl(OL,L,'#ffb07a',onL)+pl(OR,R,'#e6a0d0',onR)+
     (pos<1?`<g><circle cx="${L[0]}" cy="${L[1]}" r="24" fill="url(#z13g)"/><circle cx="${L[0]}" cy="${L[1]}" r="6" fill="#fffbe0"/><circle cx="${R[0]}" cy="${R[1]}" r="24" fill="url(#z13g)"/><circle cx="${R[0]}" cy="${R[1]}" r="6" fill="#fffbe0"/></g>`:`<circle class="z13-glow" cx="${V[0]}" cy="${V[1]}" r="40" fill="url(#z13g)"/><circle cx="${V[0]}" cy="${V[1]}" r="9" fill="#fffbe0"/><text x="${V[0]}" y="${V[1]-28}" text-anchor="middle" fill="#ffd23f" font-size="15" font-weight="700">指稱：金星</text>`)+
     (pos<.5?`<text x="${L[0]}" y="${L[1]-18}" text-anchor="middle" fill="#ffd9b8" font-size="14" font-weight="700">晨星</text><text x="${R[0]}" y="${R[1]-18}" text-anchor="middle" fill="#f2d0e6" font-size="14" font-weight="700">暮星</text>`:'')+
     `<text x="150" y="160" text-anchor="middle" fill="#ffd9b8" font-size="13.5" opacity="${onL===false?.3:1}">意義①：黎明時東方最亮的星</text><text x="490" y="160" text-anchor="middle" fill="#f2d0e6" font-size="13.5" opacity="${onR===false?.3:1}">意義②：黃昏時西方最亮的星</text>`+
     (hl==0?`<path d="M150,120 q-34,-6 -30,-32 q6,-24 34,-14" fill="none" stroke="#ffb07a" stroke-width="3" marker-end="url(#z13a)"/><text x="78" y="88" text-anchor="middle" fill="#ffb07a" font-size="13">同一條路</text><text x="78" y="106" text-anchor="middle" fill="#ffb07a" font-size="13">走兩次</text>`:'')+
     `<defs><marker id="z13a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#ffb07a"/></marker></defs>`};
  const s2=()=>`<rect width="640" height="300" fill="#141a30"/>${[[30,40],[600,30],[560,250],[60,260],[300,20]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.3" fill="#fff" opacity=".6"/>`).join('')}
    <circle cx="80" cy="130" r="46" fill="#d8d4c6"/><circle cx="66" cy="116" r="8" fill="#bdb8a8"/><circle cx="96" cy="146" r="11" fill="#bdb8a8"/><circle cx="92" cy="108" r="5" fill="#bdb8a8"/>
    <text x="80" y="206" text-anchor="middle" fill="#ffd23f" font-size="14" font-weight="700">月亮本身</text><text x="80" y="226" text-anchor="middle" fill="#ffd23f" font-size="13">＝ 指稱</text>
    <line class="z13-ray" x1="126" y1="118" x2="236" y2="118" stroke="#f2eee4" stroke-width="2"/><line class="z13-ray" x1="126" y1="142" x2="236" y2="142" stroke="#f2eee4" stroke-width="2"/>
    <g transform="translate(236,96)"><rect width="210" height="68" rx="8" fill="#3a4a5a" stroke="#7fb0e6" stroke-width="2"/><ellipse cx="10" cy="34" rx="8" ry="32" fill="#9fd0ff" opacity=".6"/><circle cx="120" cy="34" r="14" fill="#d8d4c6" stroke="#7fd49a" stroke-width="3"/></g>
    <text x="356" y="80" text-anchor="middle" fill="#7fd49a" font-size="14" font-weight="700">望遠鏡內的實像 ＝ 意義</text><text x="356" y="192" text-anchor="middle" fill="#7fd49a" font-size="13">客觀：多位觀察者都可以看同一個實像</text>
    <path d="M446,118 L520,92 M446,142 L520,196" stroke="#f2eee4" stroke-width="2" class="z13-ray"/>
    ${[[548,84,'#ff9b86'],[548,206,'#c9a0e6']].map(([a,b,c],k)=>`<g transform="translate(${a},${b})"><ellipse rx="26" ry="18" fill="#f2eee4"/><circle r="11" fill="#5a4636"/><circle r="5" fill="#14120f"/><circle cx="20" r="5" fill="${c}"/></g><text x="${a}" y="${b+(k?40:-28)}" text-anchor="middle" fill="${c}" font-size="13">觀察者${k?'乙':'甲'}的視網膜影像</text>`).join('')}
    <text x="600" y="150" text-anchor="middle" fill="#a8a294" font-size="13">＝ 觀念</text><text x="600" y="168" text-anchor="middle" fill="#a8a294" font-size="13">（主觀）</text>`;
  const render=()=>{setTabs(el,m);
    if(m==2){sv.innerHTML=s2();x.innerHTML='';cap.innerHTML=`<h4>望遠鏡比喻</h4><p>弗雷格用望遠鏡說明三個層次：<b>月亮</b>是指稱；望遠鏡物鏡所成的<b>實像</b>是意義，它取決於觀察的位置（呈現方式），卻是客觀的，多人可以共用；每個人<b>視網膜上的影像</b>是觀念，各人不同。弗雷格堅持：意義不是私人的心理圖像，否則我們不可能分享同一個思想。</p>`;return}
    if(m==1){pos=1;sv.innerHTML=s0();x.innerHTML=`<div class="z13-sent"><button data-s="0" class="${sen==0?'on':''}">（1）晨星是晨星</button><button data-s="1" class="${sen==1?'on':''}">（2）晨星是暮星</button></div>`;
      cap.innerHTML=sen<0?`<h4>選一個句子</h4><p>兩句的指稱完全一樣：都說金星等於金星。但它們的<b>認知價值</b>一樣嗎？</p>`:sen==0?`<h4>（1）晨星是晨星</h4><p>同一條「意義」的路走兩次，當然回到同一點。不需要任何觀察就知道是真的（先驗），也沒有告訴我們任何新東西。</p>`:`<h4>（2）晨星是暮星</h4><p>兩條<b>不同</b>的路（兩種呈現方式）原來通往同一點。要知道這一點需要天文觀察（後驗），是真正的知識擴展。差別不在指稱，而在<b>意義</b>。</p><span class="z12-stamp ok">意義不同，指稱相同</span>`;return}
    sen=-1;sv.innerHTML=s0();x.innerHTML=`<div class="z12-ctl"><button class="an-b p" data-merge ${merged?'disabled':''}>天文學的發現：它們是同一顆星 →</button><button class="an-b" data-un ${merged?'':'disabled'}>↺ 回到古人的看法</button></div>`;
    cap.innerHTML=merged?`<h4>兩條路，一顆星</h4><p>兩條路徑代表兩種<b>呈現方式</b>，弗雷格稱為「意義」（Sinn）；它們最終指向的對象金星，稱為「指稱」（Bedeutung）。古人並沒有「看錯」任何一顆星，他們只是不知道兩條路通往同一處。</p>`:`<h4>古人的天空</h4><p>黎明前的東方，有一顆特別亮的星；黃昏後的西方，也有一顆。古人以為是兩顆不同的星，分別叫它們「晨星」和「暮星」。</p>`;};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.dataset.tab){m=+b.dataset.tab;if(m==0){pos=merged?1:0}render();return}
    if(b.dataset.s){sen=+b.dataset.s;render();return}
    if(b.hasAttribute('data-merge')){merged=1;b.disabled=true;tween(el,1400,k=>{pos=k;sv.innerHTML=s0()},()=>render())}
    if(b.hasAttribute('data-un')){merged=0;pos=0;render()}});
  render();};

/* =========================================================
   13-1 羅素：拆解「當今法國國王是禿頭」
   ========================================================= */
const KG=[
{t:'表面的語法',d:'「當今法國國王是禿頭」看來和「蘇格拉底是禿頭」結構一樣：一個主語，加一個謂語。主語似乎<b>指向</b>某個人。可是 1870 年之後，法國已沒有國王。它指向誰？'},
{t:'兩張清單都找不到他',d:'按排中律，「他是禿頭」或「他不是禿頭」總有一句是真的。但把所有禿頭的東西列出來，再把所有不禿頭的東西列出來，兩張清單都找不到當今法國國王。羅素開玩笑說：喜歡綜合的黑格爾派大概會說，他戴了假髮。'},
{t:'描述詞理論：拆成三個主張',d:'羅素說，「當今法國國王」這類「那個 F」的描述詞，邏輯上並不是名字。整句其實是三個主張的合取（用「並且」連起來）。句子裏<b>沒有任何成分</b>直接指向一位國王。'},
{t:'與世界對照',d:'把三個主張逐一與 1905 年的世界對照：① 是假的，因為根本沒有當今法國國王。② 反而是真的（零個也算「至多一個」）。③ 無從說起。合取之中只要一項為假，整句就是假的。不需要任何神秘的「不存在的國王」。'},
{t:'「不是禿頭」的兩個讀法',d:'「當今法國國王不是禿頭」有兩個讀法。<b>窄範圍</b>：「恰好有一個法國國王，並且他不是禿頭」，假。<b>寬範圍</b>：「並非（恰好有一個法國國王並且他是禿頭）」，真。排中律說的是原句與寬範圍讀法必有一真，這一點完全成立，矛盾消失了。'},
{t:'斯特勞森的反駁（1950）',d:'斯特勞森認為羅素混淆了句子與陳述。今天有人說這句話，我們的反應不是「錯了」，而是「法國沒有國王啊」。這句話<b>預設</b>國王存在；預設落空時，它<b>不真也不假</b>。羅素則回應：他關心的是邏輯分析，而不是日常說話的習慣。'}];
css(`.z13-k .z13-cl{transition:all .7s cubic-bezier(.5,0,.3,1)}`);
AN.z13king=el=>{stepper(el,'羅素的描述詞理論：拆解「當今法國國王是禿頭」',KG,(stage,i)=>{
  const card=(x,y,w,t,c,sub,cls='')=>`<g class="z12-in ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${sub?58:44}" rx="10" fill="${c}"/><text x="${x+w/2}" y="${y+(sub?24:28)}" text-anchor="middle" fill="#14120f" font-size="15" font-weight="700">${t}</text>${sub?`<text x="${x+w/2}" y="${y+45}" text-anchor="middle" fill="#3a362f" font-size="13">${sub}</text>`:''}</g>`;
  let s=`<rect width="640" height="300" fill="#1c1915"/>`;
  if(i==0)s+=`<g class="z12-in"><rect x="60" y="40" width="520" height="66" rx="14" fill="#f2eee4"/><text x="235" y="82" text-anchor="middle" fill="#14120f" font-size="24" font-weight="700">當今法國國王</text><text x="460" y="82" text-anchor="middle" fill="#14120f" font-size="24" font-weight="700">是禿頭</text><line x1="360" y1="52" x2="360" y2="96" stroke="#a8a294" stroke-width="2"/></g>
    <text x="235" y="130" text-anchor="middle" fill="#7fb0e6" font-size="14">主語（看來指向某人）</text><text x="460" y="130" text-anchor="middle" fill="#7fb0e6" font-size="14">謂語</text>
    <path d="M235,140 L235,190" stroke="#7fb0e6" stroke-width="2.5" stroke-dasharray="5 5"/><g class="z12-in" style="animation-delay:.4s"><circle cx="235" cy="214" r="18" fill="none" stroke="#a8a294" stroke-width="2.5" stroke-dasharray="4 4"/><path d="M210,280 Q212,240 235,236 Q258,240 260,280" fill="none" stroke="#a8a294" stroke-width="2.5" stroke-dasharray="4 4"/><text x="235" y="221" text-anchor="middle" fill="#ffd23f" font-size="20" font-weight="700">？</text></g><text x="300" y="250" fill="#ffd23f" font-size="15">它指向誰？</text>`;
  if(i==1){const A=['剃光頭的阿明','禿鷹的頭','一座禿山','……'],B=['長髮的阿芬','一頭獅子','蘇格拉底的鬍子','……'];
    s+=[[40,'禿頭的東西',A,'#ff9b86'],[340,'不是禿頭的東西',B,'#7fb0e6']].map(([x,h,L,c])=>`<g class="z12-in"><rect x="${x}" y="30" width="260" height="210" rx="12" fill="#26221d" stroke="${c}"/><text x="${x+130}" y="58" text-anchor="middle" fill="${c}" font-size="16" font-weight="700">${h}</text>${L.map((t,k)=>`<text x="${x+24}" y="${92+k*36}" fill="#d6d0c3" font-size="15">${k<3?'· ':''}${t}</text>`).join('')}</g>`).join('')+
     `<g class="z12-in" style="animation-delay:.6s"><circle cx="560" cy="150" r="20" fill="none" stroke="#ffd23f" stroke-width="4"/><path d="M574,164 L592,182" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/></g><text x="320" y="276" text-anchor="middle" fill="#ffd23f" font-size="15" font-weight="700" class="z12-in" style="animation-delay:.9s">兩張清單都找不到「當今法國國王」</text>`;}
  if(i>=2&&i<=3){const C=[['① 至少有一個東西','是當今法國國王'],['② 至多有一個東西','是當今法國國王'],['③ 那個東西','是禿頭']],res=i==3?['✗ 假','✓ 真','— 無從說起']:null,cols=i==3?['#ff9b86','#a8d4a0','#8f897c']:['#f2eee4','#f2eee4','#f2eee4'];
    s+=C.map(([a,b],k)=>`<g class="z12-in" style="animation-delay:${k*.2}s"><rect x="${20+k*210}" y="60" width="190" height="74" rx="12" fill="${cols[k]}"/><text x="${115+k*210}" y="90" text-anchor="middle" fill="#14120f" font-size="15" font-weight="700">${a}</text><text x="${115+k*210}" y="114" text-anchor="middle" fill="#14120f" font-size="15" font-weight="700">${b}</text></g>${k<2?`<text x="${220+k*210}" y="104" text-anchor="middle" fill="#ffd23f" font-size="14" font-weight="700">並且</text>`:''}${res?`<text x="${115+k*210}" y="166" text-anchor="middle" fill="${cols[k]}" font-size="17" font-weight="700" class="z12-in" style="animation-delay:${.4+k*.3}s">${res[k]}</text>`:''}`).join('')+
     `<text x="320" y="36" text-anchor="middle" fill="#a8a294" font-size="14">恰好有一個當今法國國王，並且他是禿頭</text>`+
     (i==3?`<g class="z12-in" style="animation-delay:1.4s"><rect x="170" y="196" width="300" height="58" rx="12" fill="#c2311d"/><text x="320" y="232" text-anchor="middle" fill="#fff" font-size="19" font-weight="700">整句：假</text></g><text x="320" y="282" text-anchor="middle" fill="#a8a294" font-size="13">世界（1905 年）：法國是共和國，沒有國王</text>`:`<text x="320" y="200" text-anchor="middle" fill="#d6d0c3" font-size="14">邏輯形式：∃x ( Kx ∧ ∀y ( Ky → y = x ) ∧ Bx )</text><text x="320" y="226" text-anchor="middle" fill="#8f897c" font-size="13">K：是當今法國國王　B：是禿頭</text>`);}
  if(i==4)s+=`<text x="320" y="34" text-anchor="middle" fill="#f2eee4" font-size="16" font-weight="700">「當今法國國王不是禿頭」</text>`+
     [[30,'窄範圍讀法','恰好有一個法國國王，','並且他「不是禿頭」','假（因為 ① 為假）','#ff9b86'],[330,'寬範圍讀法','並非（恰好有一個法國國王','並且他是禿頭）','真','#7fd49a']].map(([x,h,a,b,r,c],k)=>`<g class="z12-in" style="animation-delay:${k*.3}s"><path d="M320,46 L${x+140},80" stroke="#4a463e" stroke-width="2"/><rect x="${x}" y="80" width="280" height="120" rx="12" fill="#26221d" stroke="${c}" stroke-width="2"/><text x="${x+140}" y="108" text-anchor="middle" fill="${c}" font-size="14" font-weight="700">${h}</text><text x="${x+140}" y="140" text-anchor="middle" fill="#f2eee4" font-size="14.5">${a}</text><text x="${x+140}" y="164" text-anchor="middle" fill="#f2eee4" font-size="14.5">${b}</text><text x="${x+140}" y="190" text-anchor="middle" fill="${c}" font-size="15" font-weight="700">→ ${r}</text></g>`).join('')+
     `<text x="320" y="246" text-anchor="middle" fill="#ffd23f" font-size="14" class="z12-in" style="animation-delay:.8s">排中律：原句（假）與寬範圍讀法（真）必有一真，成立</text><text x="320" y="272" text-anchor="middle" fill="#a8a294" font-size="13" class="z12-in" style="animation-delay:1s">矛盾來自把兩個讀法混為一談</text>`;
  if(i==5)s+=`<g class="z12-in"><rect x="40" y="40" width="250" height="150" rx="14" fill="#26221d" stroke="#7fb0e6" stroke-width="2"/><text x="165" y="72" text-anchor="middle" fill="#7fb0e6" font-size="16" font-weight="700">羅素（1905）</text><text x="165" y="108" text-anchor="middle" fill="#f2eee4" font-size="14.5">句子斷言國王存在</text><text x="165" y="132" text-anchor="middle" fill="#f2eee4" font-size="14.5">存在為假 → 整句為假</text><text x="165" y="170" text-anchor="middle" fill="#ff9b86" font-size="18" font-weight="700">假</text></g>
     <g class="z12-in" style="animation-delay:.3s"><rect x="350" y="40" width="250" height="150" rx="14" fill="#26221d" stroke="#c9a0e6" stroke-width="2"/><text x="475" y="72" text-anchor="middle" fill="#c9a0e6" font-size="16" font-weight="700">斯特勞森（1950）</text><text x="475" y="108" text-anchor="middle" fill="#f2eee4" font-size="14.5">句子的使用預設國王存在</text><text x="475" y="132" text-anchor="middle" fill="#f2eee4" font-size="14.5">預設落空 → 沒有作出陳述</text><text x="475" y="170" text-anchor="middle" fill="#c9a0e6" font-size="18" font-weight="700">不真也不假</text></g>
     <text x="320" y="230" text-anchor="middle" fill="#d6d0c3" font-size="14.5" class="z12-in" style="animation-delay:.6s">你聽到這句話的第一反應是「錯了」，還是「法國沒有國王啊」？</text><text x="320" y="258" text-anchor="middle" fill="#a8a294" font-size="13" class="z12-in" style="animation-delay:.8s">兩者也許回答不同的問題：邏輯重建 vs 日常用法</text>`;
  stage.innerHTML=`<svg class="z12-svg z13-k" viewBox="0 0 640 300" role="img" aria-label="羅素描述詞理論拆解">${s}</svg>`;})(0);};

/* =========================================================
   13-2 建築工人的語言遊戲
   ========================================================= */
css(`
.z13-b .z13-B{transition:transform .9s cubic-bezier(.5,0,.3,1)}
@media (prefers-reduced-motion: reduce){.z13-b .z13-B{transition:none}}
.z13-words{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px}
.z13-words button{min-height:50px;border-radius:12px;border:1.5px solid #4a463e;background:#1c1915;color:#f2eee4;font:700 18px "Noto Serif TC",serif}
.z13-words button:disabled{opacity:.4}
@media(max-width:520px){.z13-words{grid-template-columns:repeat(2,minmax(0,1fr))}}
`);
const STONES={方塊:{w:40,h:40,c:'#b0a48c'},柱子:{w:24,h:70,c:'#c9bca0'},石板:{w:62,h:16,c:'#8e9aa8'},橫樑:{w:88,h:18,c:'#a88a68'}};
AN.z13build=el=>{let mode=0,busy=false,stack=[];
  el.innerHTML=head('互動','《哲學研究》第 2 節：建築工人的語言遊戲')+tabs(['乙懂得這個語言遊戲','乙只學會了「名稱」'],0)+`<div class="z13-b"><svg class="z12-svg" viewBox="0 0 640 280" role="img" aria-label="建築工人與助手"></svg></div><div class="z13-words">${Object.keys(STONES).map(w=>`<button data-w="${w}">「${w}！」</button>`).join('')}</div><div class="an-cap z12-cap" aria-live="polite"></div><div class="z12-ctl"><span class="grow"></span><button class="an-b" data-re>↺ 拆掉重來</button></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap');
  const PILE={方塊:[420,250],柱子:[466,250],石板:[515,250],橫樑:[590,250]};
  const shape=(w,x,y)=>{const S=STONES[w];return `<rect x="${x-S.w/2}" y="${y-S.h}" width="${S.w}" height="${S.h}" rx="2" fill="${S.c}" stroke="#14120f" stroke-width="1.5"/>`};
  const draw=()=>{let y=244,wall='';stack.forEach(w=>{wall+=shape(w,150,y);y-=STONES[w].h});
    sv.innerHTML=`<rect width="640" height="280" fill="#1c1915"/><rect x="0" y="244" width="640" height="36" fill="#2e2820"/>
     <text x="150" y="268" text-anchor="middle" fill="#a8a294" font-size="13">建築中</text><text x="530" y="268" text-anchor="middle" fill="#a8a294" font-size="13">石料堆</text>
     ${wall}${Object.keys(PILE).map(w=>shape(w,PILE[w][0],PILE[w][1]-6)+`<text x="${PILE[w][0]}" y="${PILE[w][1]-STONES[w].h-14}" text-anchor="middle" fill="#8f897c" font-size="13">${w}</text>`).join('')}
     ${fig(62,244,'#7a2b2b',{s:1.3,hair:'#2b2622',eye:6})}<text x="62" y="138" text-anchor="middle" fill="#ff9b86" font-size="14" font-weight="700">甲</text>
     <g class="z12-say"></g>
     <g class="z13-B" style="transform:translate(345px,244px)"><g transform="scale(1.2)"><path d="M-17,-2 Q-18,-40 0,-44 Q18,-40 17,-2Z" fill="#2f5d8a"/><circle cx="0" cy="-58" r="13" fill="#e8c9a6"/></g><g class="z13-carry"></g><g class="z13-bsay"></g><text x="0" y="-92" text-anchor="middle" fill="#7fb0e6" font-size="14" font-weight="700">乙</text></g>`;};
  const capTxt=(h,p)=>cap.innerHTML=`<h4>${h}</h4><p>${p}</p>`;
  const intro=()=>capTxt(mode?'另一種「懂」':'按一個詞，喊給乙聽',mode?'假設乙學會的只是「名稱」：他知道哪個聲音配哪塊石。喊一個詞試試，看看工程會不會有進展。':'甲只會喊四個詞。乙聽到後要做甚麼？按下面的按鈕試試。');
  const go=w=>{if(busy)return;busy=true;el.querySelectorAll('[data-w]').forEach(b=>b.disabled=true);
    const B=sv.querySelector('.z13-B'),say=sv.querySelector('.z12-say');
    say.innerHTML=`<g class="z12-in"><path d="M86,120 Q86,92 130,92 Q174,92 174,120 Q174,146 130,146 L104,146 L90,160 L96,144 Q86,138 86,120Z" fill="#f2eee4"/><text x="130" y="126" text-anchor="middle" fill="#14120f" font-size="17" font-weight="700">${w}！</text></g>`;
    const [px]=PILE[w];
    later(el,500,()=>{B.style.transform=`translate(${px-26}px,244px)`;
      later(el,1000,()=>{
        if(mode){B.querySelector('.z13-bsay').innerHTML=`<g class="z12-in"><path d="M14,-62 L40,-70" stroke="#e8c9a6" stroke-width="5" stroke-linecap="round"/><rect x="-80" y="-150" width="130" height="38" rx="10" fill="#26221d" stroke="#7fb0e6"/><text x="-15" y="-125" text-anchor="middle" fill="#7fb0e6" font-size="14" font-weight="700">這是${w}。</text></g>`;
          later(el,1400,()=>{B.querySelector('.z13-bsay').innerHTML='';B.style.transform='translate(345px,244px)';say.innerHTML='';
            capTxt('乙「認得」了，卻甚麼也沒建成','乙正確地把聲音和石塊配對，像一本圖文字典。但甲喊「'+w+'！」不是要他<b>命名</b>，而是要他<b>把它拿來</b>。只懂名稱的乙，並沒有懂這個語言。維根斯坦說，理解一個詞，是懂得在活動中怎樣回應它。');
            later(el,900,()=>{busy=false;el.querySelectorAll('[data-w]').forEach(b=>b.disabled=false)})});}
        else{B.querySelector('.z13-carry').innerHTML=`<g transform="translate(0,-40)">${shape(w,24,0)}</g>`;
          later(el,300,()=>{B.style.transform='translate(205px,244px)';
            later(el,1000,()=>{B.querySelector('.z13-carry').innerHTML='';stack.push(w);while(stack.reduce((a,x)=>a+STONES[x].h,0)>190)stack.shift();const keep=B.style.transform;draw();const B2=sv.querySelector('.z13-B');B2.style.transition='none';B2.style.transform=keep;void B2.getBoundingClientRect();B2.style.transition='';B2.style.transform='translate(345px,244px)';
              capTxt('「'+w+'！」是一個命令','乙沒有在腦中把聲音配對到一個「意義物件」；他懂得的是<b>在這個活動中怎樣回應</b>。在這個語言遊戲裏，「'+w+'！」的意思接近「把'+w+'拿來！」。維根斯坦說，在大量情況下，一個詞的意義就是它在語言中的使用（第 43 節）。');
              later(el,900,()=>{busy=false;el.querySelectorAll('[data-w]').forEach(b=>b.disabled=false)})})});}})});};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.dataset.tab){if(busy)return;mode=+b.dataset.tab;setTabs(el,mode);draw();intro();return}
    if(b.dataset.w){go(b.dataset.w);return}
    if(b.hasAttribute('data-re')&&!busy){stack=[];draw();intro()}});
  draw();intro();};

/* =========================================================
   13-2 盒子裏的甲蟲
   ========================================================= */
css(`
.z13-bt .z13-lid{transform-box:fill-box;transform-origin:0% 100%;transition:transform .7s cubic-bezier(.5,0,.3,1)}
.z13-bt .open .z13-lid{transform:translate(-10px,-22px) rotate(-14deg)}
.z13-bt .z13-in{opacity:0;transition:opacity .5s .2s}.z13-bt .open .z13-in{opacity:1}
.z13-bt .z13-morph{animation:z13mo 1.6s steps(1) infinite}@keyframes z13mo{50%{transform:scale(.6) rotate(25deg)}}
.z13-bt .z13-me{animation:z12glow 1.4s ease-in-out infinite alternate}
.z13-chat{display:grid;gap:6px;margin-top:10px}
.z13-chat div{background:#1c1915;border-radius:10px;padding:8px 12px;color:#d6d0c3;font-size:15px}
.z13-chat b{color:#a8a294;font-weight:400;margin-right:6px}
.z13-ok{display:inline-block;margin-top:8px;padding:6px 12px;border-radius:10px;background:#1d7a46;color:#fff;font-weight:700}
@media (prefers-reduced-motion: reduce){.z13-bt *{animation:none!important;transition:none!important}}
`);
const BTN=['阿明','阿芬','阿強','阿珍'],BTC=['#2f5d8a','#7a4b8c','#5b6b3a','#9a6b1f'];
const ITEM={
 b1:'<g><ellipse cx="0" cy="0" rx="16" ry="11" fill="#6b3f1f"/><circle cx="16" cy="0" r="6" fill="#4a2a14"/><path d="M-8,-10 L-12,-18 M0,-11 L0,-19 M8,-10 L12,-18 M-8,10 L-12,18 M0,11 L0,19 M8,10 L12,18" stroke="#4a2a14" stroke-width="2"/><path d="M-14,0 L14,0" stroke="#3a2010" stroke-width="1.5"/></g>',
 b2:'<g><ellipse cx="0" cy="0" rx="12" ry="9" fill="#2f8a7a"/><circle cx="13" cy="0" r="5" fill="#1f5a50"/><circle cx="-3" cy="-3" r="2.5" fill="#ffd23f"/><circle cx="4" cy="3" r="2.5" fill="#ffd23f"/><path d="M-6,-8 L-9,-15 M4,-8 L7,-15 M-6,8 L-9,15 M4,8 L7,15" stroke="#1f5a50" stroke-width="2"/></g>',
 st:'<path d="M-16,8 L-12,-8 L4,-12 L16,-2 L12,10Z" fill="#8f897c" stroke="#5d584e" stroke-width="2"/>',
 em:'<text x="0" y="5" text-anchor="middle" fill="#e6d8c0" font-size="13">（空的）</text>',
 mo:'<g class="z13-morph"><rect x="-10" y="-10" width="20" height="20" rx="4" fill="#c2311d"/><circle r="6" fill="#ffd23f"/></g>'};
AN.z13beetle=el=>{let me=0,god=false,swapped=false,sw=0;let box=['b1','b2','st','em'];const SW=[['st','mo','em','b1'],['b2','em','mo','st'],['em','b1','b2','mo']];
  el.innerHTML=head('互動','盒子裏的甲蟲（《哲學研究》第 293 節，撮要）')+`<p style="margin:0 0 8px;color:#d6d0c3">你是誰？每個人只能看自己的盒子。</p>`+tabs(BTN.map(n=>'我是'+n),0)+`<div class="z13-bt"><svg class="z12-svg" viewBox="0 0 640 230" role="img" aria-label="四個人與四個盒子"></svg></div>
   <div class="z12-ctl"><button class="an-b" data-swap>暗中調換所有盒子的內容</button><button class="an-b" data-god>揭開所有盒子（上帝視角）</button></div>
   <div class="z13-chat" aria-live="polite"></div><div class="an-cap z12-cap" aria-live="polite"></div>`;
  const sv=el.querySelector('svg'),chat=el.querySelector('.z13-chat'),cap=el.querySelector('.an-cap');
  const draw=()=>{setTabs(el,me);
    sv.innerHTML=`<rect width="640" height="230" fill="#1c1915"/>`+BTN.map((n,k)=>{const x=85+k*157,open=god||k==me;
      return `<g>${k==me?`<circle class="z13-me" cx="${x}" cy="62" r="34" fill="#ffd23f" opacity=".25"/>`:''}${fig(x,100,BTC[k],{hair:'#2b2622',eye:k<2?6:-6})}<text x="${x}" y="122" text-anchor="middle" fill="${k==me?'#ffd23f':'#d6d0c3'}" font-size="14" font-weight="700">${n}${k==me?'（你）':''}</text>
       <g class="${open?'open':''}"><rect x="${x-44}" y="150" width="88" height="62" rx="6" fill="#6b5840" stroke="#8a7458" stroke-width="2"/>
       <g class="z13-in" transform="translate(${x},182) scale(1.3)">${ITEM[box[k]]}</g>
       <rect class="z13-lid" x="${x-46}" y="140" width="92" height="12" rx="3" fill="#8a7458"/>
       ${open?'':`<text x="${x}" y="190" text-anchor="middle" fill="#e6d8c0" font-size="22" font-weight="700">？</text><text x="${x}" y="226" text-anchor="middle" fill="#8f897c" font-size="12.5">看不見</text>`}</g></g>`}).join('');
    chat.innerHTML=BTN.map((n,k)=>`<div><b>${n}：</b>${['我盒子裏有一隻甲蟲。','我的甲蟲今天很安靜。','你們的甲蟲大嗎？我的不算大。','我每天都看看我的甲蟲。'][k]}</div>`).join('')+`<span class="z13-ok">「甲蟲」這個詞：照常運作 ✓</span>`;
    cap.innerHTML=god?`<h4>上帝視角：盒子裏的東西各不相同</h4><p>有人的是褐色甲蟲，有人的是另一種，有人的是一塊石頭，有人的盒子是空的${swapped?'，有人的東西還在不斷變化':''}。可是上面的對話<b>一個字也沒有改變</b>，「甲蟲」一詞照樣用得好好的。維根斯坦的結論：如果這個詞有用，盒子裏的東西就不是這個語言遊戲的一部分，<b>它被約掉了，無論它是甚麼</b>。</p>`
      :swapped?`<h4>內容被暗中調換了</h4><p>你只看到自己的盒子變了。其他人的呢？你不知道，他們也不知道你的。可是對話沒有任何改變。如果「甲蟲」的意義是每人盒子裏的那樣東西，為甚麼調換它對語言毫無影響？試試按「揭開所有盒子」。</p>`
      :`<h4>只有你看得見自己的甲蟲</h4><p>每個人都說：我是看了<b>自己的</b>甲蟲，才知道「甲蟲」是甚麼意思。換一個身份看看，你會發現每個人看到的都只有自己的盒子。把「甲蟲」換成「痛」，把盒子換成「我的內心」，就是維根斯坦要問的問題。</p>`;};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.tab){me=+b.dataset.tab;draw()}
    else if(b.hasAttribute('data-swap')){swapped=true;box=SW[sw++%SW.length];draw()}
    else if(b.hasAttribute('data-god')){god=!god;b.textContent=god?'合上其他人的盒子':'揭開所有盒子（上帝視角）';draw()}});
  draw();};

/* =========================================================
   13-3 字典循環／接地／鄰居
   ========================================================= */
css(`
.z13-dc .z13-cur{font:900 34px "Noto Serif TC",serif;color:#f2eee4;margin:0}
.z13-dc .z13-def{font:500 19px/2 "Noto Serif TC",serif;color:#d6d0c3;margin:4px 0 0}
.z13-dc .z13-def button{min-height:44px;padding:0 10px;margin:0 2px;border-radius:8px;border:1.5px solid #7fb0e6;background:#1f2a38;color:#cfe4ff;font:700 19px "Noto Serif TC",serif}
.z13-dc .z13-def button.g{border-color:#ffd23f;background:#3a321a;color:#ffe9a0}
.z13-trail{margin-top:8px;color:#a8a294;font-size:14px;line-height:1.8}
.z13-trail span{color:#d6d0c3}.z13-trail span.rep{color:#ff9b86;font-weight:700}
.z13-dc .z13-e{transition:stroke .4s,opacity .4s}
.z13-dc .z13-n circle{transition:fill .4s,stroke .4s}
.z13-loop{display:inline-block;margin-top:6px;padding:4px 12px;border-radius:999px;background:#5a2a22;color:#ffd9cf;font-size:14px;animation:z12pop .4s}
.z13-dc .z13-xx{transition:transform 1.2s cubic-bezier(.5,0,.3,1)}
.z13-sents p{margin:6px 0;color:#d6d0c3;animation:z12in .5s}
.z13-dc .z13-ray{stroke-dasharray:4 8;animation:z12dash 1.2s linear infinite}
@media (prefers-reduced-motion: reduce){.z13-dc *{animation:none!important}}
`);
const DICT={甜:[['像','糖','那樣的','味道']],糖:[['一種很','甜','的','食物']],味道:[['舌頭','嚐','食物','時感到的性質']],舌頭:[['口','裏用來嚐','味道','的','器官']],食物:[['可以','吃','的東西']],吃:[['把','食物','放進','口','裏吞下']],口:[['人用來','吃','東西和說話的','器官']],器官:[['身體','中有特定功能的部分']],身體:[['人或動物由各種','器官','組成的整體']],苦:[['與','甜','相反的一種','味道']]};
const DPOS={甜:[150,60],糖:[300,36],苦:[60,120],味道:[230,120],食物:[420,78],吃:[540,52],舌頭:[340,150],口:[500,150],器官:[200,190],身體:[80,200]};
const GROUND={甜:'舌頭嚐到糖時的感覺',苦:'舌頭嚐到苦瓜時的感覺',舌頭:'能看見、觸摸到的身體部分',口:'能看見、觸摸到的身體部分',吃:'自己做過無數次的動作'};
const NB={糕點:[['蛋糕',500,70],['曲奇',560,110],['牛角包',470,120],['鬆餅',540,40],['蛋撻',590,74]],動物:[['貓',90,70],['狗',140,40],['獅子',60,120],['老虎',140,110]],交通:[['巴士',230,240],['小輪',300,262],['港鐵',380,236],['的士',300,212]]};
const XXS=[['她把 XX 放進焗爐，四十分鐘後滿屋都是牛油香。',[360,130]],['XX 剛出爐，外脆內軟，跟牛角包一樣香。',[420,110]],['茶餐廳的下午茶：一杯奶茶，配一件 XX。',[470,94]],['小朋友把 XX 分給同學，大家都說好甜。',[510,90]]];
AN.z13dict=el=>{let m=0,cur='甜',trail=['甜'],gsel=null,nx=0;
  el.innerHTML=head('互動','一本只有中文解釋的中文字典')+tabs(['字典循環','接地','由鄰居認識一個詞'],0)+`<div class="z13-dc"></div>`;
  const box=el.querySelector('.z13-dc');
  const edges=()=>{const E2=[];Object.keys(DICT).forEach(a=>DICT[a][0].forEach(t=>{if(DICT[t])E2.push([a,t])}));return E2};
  const graph=(hl,grounded)=>{const E2=edges(),walked=new Set();for(let k=1;k<trail.length;k++)walked.add(trail[k-1]+'>'+trail[k]);
    return `<svg class="z12-svg" viewBox="0 0 640 300" role="img" aria-label="詞語定義網絡"><rect width="640" height="300" fill="#1c1915"/>
     <rect x="0" y="246" width="640" height="54" fill="${grounded?'#3a321a':'#2a2620'}"/><text x="320" y="278" text-anchor="middle" fill="${grounded?'#ffd23f':'#6b655a'}" font-size="14" font-weight="700">地面：世界、感知與行動</text>
     ${grounded?'':`<line x1="20" y1="238" x2="620" y2="238" stroke="#ff7b62" stroke-width="1.5" stroke-dasharray="6 6"/><text x="620" y="232" text-anchor="end" fill="#ff9b86" font-size="13">所有箭頭都停在這條線之上</text>`}
     ${E2.map(([a,b])=>{const [x1,y1]=DPOS[a],[x2,y2]=DPOS[b],w=walked.has(a+'>'+b);return `<line class="z13-e" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${w?'#ff9b86':'#3a362f'}" stroke-width="${w?3:1.3}"/>`}).join('')}
     ${grounded?Object.keys(GROUND).map(w=>{const [x,y]=DPOS[w];return `<path d="M${x},${y+20} L${x},246" stroke="#ffd23f" stroke-width="${gsel==w?4:2}" class="${gsel==w?'z13-ray':''}" opacity="${gsel&&gsel!=w?.4:1}"/>`}).join(''):''}
     ${Object.keys(DPOS).map(w=>{const [x,y]=DPOS[w],on=w==hl,g=grounded&&GROUND[w];return `<g class="z13-n" data-w="${w}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${w.length>1?22:19}" fill="${on?'#c2311d':g?'#3a321a':'#26221d'}" stroke="${on?'#ff9b86':g?'#ffd23f':'#4a463e'}" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="#f2eee4" font-size="${w.length>1?13.5:15}" font-weight="700">${w}</text></g>`}).join('')}</svg>`};
  const loopC=()=>{const c={};trail.forEach(w=>c[w]=(c[w]||0)+1);return c};
  const fDict=()=>{const c=loopC(),rep=c[cur]>1;
    box.innerHTML=`<p class="z13-cur">${cur}</p><p class="z13-def">${DICT[cur][0].map(t=>DICT[t]?`<button data-g="${t}">${t}</button>`:t).join('')}</p>
     <div class="z13-trail">查過的路：${trail.map(w=>`<span class="${c[w]>1?'rep':''}">${w}</span>`).join(' → ')}</div>${rep?`<span class="z13-loop">又回到「${cur}」了！第 ${c[cur]} 次</span>`:''}
     ${graph(cur,false)}
     <div class="an-cap z12-cap" aria-live="polite"><h4>${trail.length<3?'點一個藍色的詞，查它的定義':'已查 '+(trail.length-1)+' 次，離地面仍然一樣遠'}</h4><p>${trail.length<3?'你手上只有這本字典。每個解釋都由其他詞組成，而那些詞又只能再查這本字典。':'哈納德的比喻：如果你本來不懂中文，只靠這本字典，你會在符號之間永遠兜圈。每個詞都指向別的詞，沒有一個指向<b>世界</b>。這就是「符號接地問題」。'}</p></div>
     <div class="z12-ctl"><span class="grow"></span><button class="an-b" data-dre>↺ 由「甜」重新開始</button></div>`;};
  const fGround=()=>{let c;
    if(gsel&&GROUND[gsel])c='<h4>「'+gsel+'」</h4><p><b>直接接地</b>：連到'+GROUND[gsel]+'。這個詞的意義不再只是另一串符號。</p>';
    else if(gsel){const parts=DICT[gsel][0].filter(t=>DICT[t]).map(t=>'「'+t+'」').join('、'),has=DICT[gsel][0].some(t=>GROUND[t]);
      c='<h4>「'+gsel+'」</h4><p><b>間接接地</b>：它的定義由'+parts+'組成'+(has?'，其中已有接地的詞，意義可以由它們「繼承」下來':'；沿著定義走，最終可以走到接地的詞')+'。哈納德的例子：懂「馬」和「條紋」，就能從定義學會「斑馬」。</p>';}
    else c='<h4>哈納德的建議：讓一部分符號落地</h4><p>黃色的詞直接連到感知與行動（嚐過甜、看過舌頭、自己吃過東西）。其他詞再透過定義，由這些「錨」間接取得意義。點任何一個詞看看。</p><p class="an-m"><b>問題</b>只讀過文字的語言模型，有這些黃色的錨嗎？它讀的文字由接地的人類寫成，這算不算間接接地？</p>';
    box.innerHTML=graph(gsel,true)+'<div class="an-cap z12-cap" aria-live="polite">'+c+'</div>';};
  const fNb=()=>{const p=nx?XXS[nx-1][1]:[320,160];
    box.innerHTML=`<svg class="z12-svg" viewBox="0 0 640 290" role="img" aria-label="詞的鄰居空間"><rect width="640" height="290" fill="#1c1915"/>
     ${Object.entries(NB).map(([g,L])=>{const cx=L.reduce((a,b)=>a+b[1],0)/L.length,cy=L.reduce((a,b)=>a+b[2],0)/L.length;return `<ellipse cx="${cx}" cy="${cy}" rx="88" ry="54" fill="#26221d" opacity=".7"/><text x="${cx}" y="${cy+(cy>200?-44:58)}" text-anchor="middle" fill="#6b655a" font-size="13">（${g}）</text>`+L.map(([w,x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#7fb0e6"/><text x="${x+7}" y="${y+5}" fill="#cfe4ff" font-size="14">${w}</text>`).join('')}).join('')}
     ${nx?NB.糕點.map(([w,x,y])=>`<line x1="${p[0]}" y1="${p[1]}" x2="${x}" y2="${y}" stroke="#ffd23f" stroke-width="1" opacity="${.15+nx*.12}"/>`).join(''):''}
     <g class="z13-xx" style="transform:translate(${p[0]}px,${p[1]}px)"><circle r="18" fill="#c2311d"/><text y="5" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">XX</text></g></svg>
     <div class="z13-sents">${XXS.slice(0,nx).map(([t])=>`<p>「${t}」</p>`).join('')||'<p style="color:#8f897c">一個你從未見過的詞「XX」。它在空間裏的位置還不確定。</p>'}</div>
     <div class="an-cap z12-cap" aria-live="polite"><h4>${nx<4?'由它的同伴認識它':'XX 大概是一種糕點'}</h4><p>${nx<4?'每讀一句，XX 就向經常與它一同出現的詞靠近。沒有人給你定義，也沒有人指給你看。這就是分佈語義：「由一個詞的同伴認識它」。':'你很有信心 XX 是某種糕點，但你從未見過、嚐過它。語言模型正是這樣，從海量文本中為每個詞找到位置。值得追問的是：XX 的「鄰居」本身也都是詞。這張地圖畫得再精細，它接地了嗎？'}</p></div>
     <div class="z12-ctl"><button class="an-b p" data-nx ${nx>=4?'disabled':''}>讀下一句 →</button><span class="grow"></span><button class="an-b" data-nre>↺ 重來</button></div>`;};
  const draw=()=>{setTabs(el,m);[fDict,fGround,fNb][m]()};
  el.addEventListener('click',e=>{const b=e.target.closest('button,[data-w]');if(!b||b.disabled)return;
    if(b.dataset.tab){m=+b.dataset.tab;draw();return}
    if(b.dataset.g){cur=b.dataset.g;trail.push(cur);if(trail.length>14)trail=trail.slice(-14);draw();return}
    if(b.dataset.w){if(m==0){cur=b.dataset.w;trail.push(cur);if(trail.length>14)trail=trail.slice(-14)}else if(m==1)gsel=b.dataset.w;draw();return}
    if(b.hasAttribute('data-dre')){cur='甜';trail=['甜'];draw();return}
    if(b.hasAttribute('data-nx')){const prev=nx?XXS[nx-1][1]:[320,160];nx++;draw();const g=box.querySelector('.z13-xx'),q=XXS[nx-1][1];g.style.transition='none';g.style.transform=`translate(${prev[0]}px,${prev[1]}px)`;void g.getBoundingClientRect();g.style.transition='';g.style.transform=`translate(${q[0]}px,${q[1]}px)`;return}
    if(b.hasAttribute('data-nre')){nx=0;draw()}});
  draw();};


/* =========================================================
   你來對話（talk 引擎）：每課一段，名稱 t12_ 開頭
   ========================================================= */
if(E.talk){const T=E.talk;

/* ---- 12-1 你與蘇格拉底：教育是傳授，還是轉向？ ---- */
AN.t12_meno=T({title:'你是新老師：蘇格拉底問你「教師的工作是甚麼？」',boardTitle:'你對教育的看法',you:'你（剛入職的老師）',
intro:'想像的對話，改編自柏拉圖《美諾篇》《理想國》的論點，不是原文。你在雅典的市集碰上蘇格拉底，他聽說你是老師，便問了起來。',
cast:{so:{n:'蘇格拉底',id:'socrates'}},start:'a',nodes:{
a:{w:'so',t:'聽說你是一位教師。那你一定知道：教師的工作是甚麼？',choices:[
 {t:'把知識傳授給學生。',go:'b1',b:[{id:'d1',t:'教育 = 把知識傳給學生'}],tag:'bold'},
 {t:'令學生考到好成績。',go:'b2',b:[{id:'d1',t:'教育 = 令學生考好成績'}],tag:'weak'},
 {t:'幫學生自己想明白事情。',go:'b3',b:[{id:'d1',t:'教育 = 幫學生自己想明白'}],tag:'good'}]},
b2:{w:'so',t:'那請你比較兩個學生：一個把答案全背熟，考了滿分，卻不明白為甚麼；另一個真正明白了道理，卻因為緊張失手。誰學得更好？',choices:[
 {t:'明白道理的那個。',go:'b2a',b:[{id:'d1',s:'broken',why:'成績是學習的跡象，不是學習本身'}],tag:'good'},
 {t:'背熟答案的那個，至少他拿到了分數。',go:'b2b',tag:'weak'}]},
b2a:{w:'so',t:'那麼成績不是你工作的全部，它只是一個跡象。你真正想要的，是令他「明白」。這又是怎樣做到的？是把明白「交給」他嗎？',next:'b1'},
b2b:{w:'so',t:'如果下次考試換一個問法呢？如果一個月後再考呢？背熟的東西還在嗎？你的工作若只是令他在某一天交出正確的字，那和教鸚鵡有甚麼分別？',b:[{id:'d1',s:'broken',why:'換一個問法，背熟的答案就失效'}],next:'b1'},
b1:{w:'so',t:'「傳授」，就像把水由一個瓶倒進另一個瓶？如果知識可以這樣倒過去，你一說，學生就應該都懂了。你的經驗是這樣嗎？',choices:[
 {t:'不是。同一個課題我講了三次，有些學生仍然不懂。',go:'c1',b:[{id:'d1',s:'broken',why:'反例：講了三次仍然不懂'}],tag:'good'},
 {t:'是的，只要我講得夠清楚，學生就會懂。',go:'c2',tag:'bold'}]},
c2:{w:'so',t:'那請你把一條幾何道理，用最清楚的話講給一個從未學過幾何的少年聽。他點頭了。他是懂了，還是只是記住了你的聲音？你怎樣分辨？',choices:[
 {t:'叫他用自己的話再說一次，或者用在一條新的題目上。',go:'c3',b:[{id:'d2',t:'懂 = 能自己說出理由，並用到新處境'}],tag:'good'},
 {t:'只要他答對，就是懂了。',go:'c4',tag:'weak'}]},
c4:{w:'so',t:'鸚鵡也能「答對」。你會說鸚鵡懂幾何嗎？',choices:[{t:'不會。答對不等於懂，要看他能否自己說出理由。',go:'c3',b:[{id:'d2',t:'懂 = 能自己說出理由，並用到新處境'}],tag:'good'}]},
c1:{w:'so',t:'那麼「懂」似乎不是你放進他裏面的東西，而是他自己做到的事。',b:[{id:'d2',t:'懂，是學生自己做到的'}],next:'m'},
c3:{w:'so',t:'所以「說出理由」這一步，只能由他自己走。你能替他看嗎？',next:'m'},
b3:{w:'so',t:'說得好。但「幫他想明白」是怎樣的幫？你替他想嗎？',choices:[
 {t:'不，是向他提問，讓他自己發現。',go:'c5',b:[{id:'d2',t:'方法：提問'}],tag:'good'},
 {t:'先清楚講解，再讓他自己運用。',go:'c6',b:[{id:'d2',t:'方法：先講解，後運用'}],tag:'bold'}]},
c5:{w:'so',t:'提問。可是提問也有好壞，有些問題只是把答案換個形式塞過去。讓我示範給你看，你來判斷。',next:'m'},
c6:{w:'so',t:'講解之後，學生「運用」的那一刻，是誰在看？是你，還是他？',choices:[
 {t:'是他。講解只是令他轉向的開始，看見要靠他自己。',go:'m',b:[{id:'d2',s:'good',why:'講解可以，但看見只能由學生完成'}],tag:'good'},
 {t:'是我，我要檢查他做對了沒有。',go:'c6b',tag:'weak'}]},
c6b:{w:'so',t:'你檢查的，是他的眼睛有沒有轉過去。但你不能替他看。就像你不能替他吃飯，再叫他飽。',next:'m'},
m:{w:'_',t:'（改編自《美諾篇》）蘇格拉底叫來一個少年，在沙上畫了一個正方形，問他：怎樣畫一個面積大一倍的正方形？少年自信地說：「把邊長加倍。」幾個問題之後，他發現面積變成四倍，困惑地說不出話。',choices:[
 {t:'他現在比之前更差：本來還有一個答案，現在甚麼都沒有了。',go:'n1',tag:'weak'},
 {t:'他現在比之前更好：他知道自己不知道了。',go:'n2',b:[{id:'d3',t:'學習始於察覺自己不知道'}],tag:'good'}]},
n1:{w:'so',t:'他原來的答案是錯的。帶著錯誤的自信，和帶著正確的困惑，哪一個更接近真理？我令他像被電鰩碰了一下那樣麻痺，對他有害嗎？現在他至少會想去尋找。',b:[{id:'d3',t:'困惑不是倒退，是學習的起點'}],next:'n2'},
n2:{w:'so',t:'接著，我只是一直問。最後，他自己看出：以原來正方形的對角線為邊，就是答案。我沒有教他，對嗎？',choices:[
 {t:'對。你只是提問，答案是他自己看見的。',go:'e1',tag:'good'},
 {t:'不對。你的每一條問題都在帶路，那其實也是一種教。',go:'e2',tag:'bold'}]},
e1:{w:'so',t:'那麼教師的技藝，不是把視力放進盲眼，而是令本來能看的眼睛轉向。你回去之後，或許可以少問「我教了多少」，多問「他們自己看見了甚麼」。',b:[{id:'d4',t:'結論：教育是轉向，不是灌輸',s:'good'}],end:true,sum:'<p>你走到了柏拉圖的結論：學習能力本在學生之中，教育是「轉向的技藝」（《理想國》第七卷）。</p><p>但也值得記住：今天的認知科學提醒我們，新手往往需要清楚的講解。轉向與講解並不必然對立，關鍵是最後誰在「看見」。</p>'},
e2:{w:'so',t:'你看得很仔細。我的問題確實一步步帶他走，他很多時只答「是」。也許「問」與「教」的界線，不在於說了多少話，而在於最後是誰把各步連起來、看見理由。這一點，你比我說得更清楚。',b:[{id:'d4',t:'結論：提問也是一種引導；關鍵在誰看見',s:'good'}],end:true,sum:'<p>你提出了對《美諾篇》最常見的批評：蘇格拉底的提問其實是引導性的。這不推翻他的洞見，卻令它更精確：好的教學是精心設計的引導，讓學生<b>自己</b>完成最後一步。</p><p>試想想：你下一課的提問，有多少是讓學生思考，有多少只是讓他們說「是」？</p>'}}});
at('l12-1',2,'t12_meno');

/* ---- 12-2 你向杜威請教：活動課 ---- */
AN.t12_dewey=T({title:'你剛帶完一次紙橋比賽：向杜威請教',boardTitle:'由活動到學習',you:'你（中學科學老師）',
intro:'虛構情境，杜威的說話改編自《民主與教育》《我們怎樣思維》《經驗與教育》的觀點，不是原文。你剛帶完一次「紙橋承重比賽」，課室很熱鬧。來訪的杜威在課室後面看了整節課。',
cast:{dw:{n:'杜威',id:'dewey'}},start:'a',nodes:{
a:{w:'dw',t:'很熱鬧的一課。告訴我，你的學生今天學到了甚麼？',choices:[
 {t:'他們很投入，合作得很好，這就是學習。',go:'b1',b:[{id:'d1',t:'看法：投入 + 合作 = 學習'}],tag:'bold'},
 {t:'老實說，我不太肯定。他們造得很開心，卻說不出原理。',go:'b2',b:[{id:'d1',t:'疑問：做了，卻說不出學到甚麼'}],tag:'good'},
 {t:'活動只是調劑，真正的知識還是要靠我講。',go:'b3',b:[{id:'d1',t:'看法：活動只是調劑'}],tag:'weak'}]},
b1:{w:'dw',t:'投入是好事。但一個小孩把手指伸進火焰，也很投入。他甚麼時候才算學到東西？',choices:[
 {t:'當他把「伸手」和「被燙」連起來，明白火會燙的時候。',go:'c1',b:[{id:'d1',s:'broken',why:'投入本身不等於學習'},{id:'d2',t:'學習 = 察覺行動與後果的關聯'}],tag:'good'},
 {t:'被燙的那一刻就學到了。',go:'b1b',tag:'weak'}]},
b1b:{w:'dw',t:'如果他痛了，卻以為是因為今天天氣熱呢？痛本身不會告訴他原因。要把兩件事連起來，需要思考。',b:[{id:'d1',s:'broken',why:'只有經歷，沒有連繫'},{id:'d2',t:'學習 = 察覺行動與後果的關聯'}],next:'c1'},
b3:{w:'dw',t:'你把「做」和「知」分成兩半，一半交給手，一半交給腦。這種分法很古老，來自少數人思考、多數人勞動的社會。讓我問你：你講解的時候，學生心裏有問題嗎？',choices:[
 {t:'大多數沒有，他們只是在等我講完。',go:'c2',b:[{id:'d1',s:'broken',why:'講解也可能沒有思考'}],tag:'good'},
 {t:'有，就是課本每一課後面的問題。',go:'b3b',tag:'bold'}]},
b3b:{w:'dw',t:'課本的問題是課本的。真正的思考由「感到困難」開始，而那個困難，要是學生自己感到的。',b:[{id:'d2',t:'思考始於學生自己的困惑'}],next:'c2'},
b2:{w:'dw',t:'你肯承認這一點，已經很難得。我們一起看看：他們動手之前，心裏有沒有一個問題？',choices:[
 {t:'沒有。題目是「造一條最堅固的橋」，他們就開始造了。',go:'c2',tag:'good'},
 {t:'有，他們很想贏。',go:'b2b',tag:'bold'}]},
b2b:{w:'dw',t:'想贏是動機，不是問題。「為甚麼這座橋塌了，那座卻沒有？」才是問題。',b:[{id:'d2',t:'動機 ≠ 問題'}],next:'c2'},
c1:{w:'dw',t:'對。經驗有兩面：主動的「嘗試」，和被動的「承受」後果。把兩者連起來的是思考。那麼在紙橋比賽中，哪一刻最可能出現這種連繫？',choices:[
 {t:'橋塌下來的那一刻。',go:'d1',b:[{id:'d3',t:'關鍵時刻：失敗與意外'}],tag:'good'},
 {t:'頒獎的那一刻。',go:'c1b',tag:'weak'}]},
c1b:{w:'dw',t:'頒獎時，大家記得的是誰贏了。塌下來的橋，才會令人問「為甚麼」。',b:[{id:'d3',t:'關鍵時刻：失敗與意外'}],next:'d1'},
c2:{w:'dw',t:'那就是問題所在。沒有困惑，造橋就只是手工。如果再上一次，你會怎樣開始？',choices:[
 {t:'先展示兩座外形相似、承重卻差很遠的橋，問他們為甚麼。',go:'d1',b:[{id:'d3',t:'起點：製造真實的困惑'}],tag:'good'},
 {t:'先派一張「三角形結構最堅固」的筆記，再讓他們造橋驗證。',go:'c3',tag:'bold'}]},
c3:{w:'dw',t:'這樣他們會造出三角形，但「三角形最堅固」是你的結論，不是他們的發現。我並不反對給知識，問題在時機：先有困惑，知識才有地方安放。',choices:[
 {t:'那我先讓他們試，橋塌了再一起找原因，最後才派筆記。',go:'d1',b:[{id:'d3',t:'起點：先嘗試，再給知識'}],tag:'good'},
 {t:'但課時有限，直接派筆記最有效率。',go:'e2',tag:'bold'}]},
d1:{w:'dw',t:'很好。那麼，橋塌了之後，你會做甚麼？',choices:[
 {t:'請每組寫下：之前猜甚麼？結果怎樣？下次改甚麼？然後全班比較。',go:'e1',b:[{id:'d4',t:'反思：假設 → 驗證 → 修正'}],tag:'good'},
 {t:'立刻讓他們再造一座。',go:'d2',tag:'bold'}]},
d2:{w:'dw',t:'再造是好的。但若不停一停，他們可能只是換個方法碰運氣，而不是帶著一個假設去試。你的課堂裏，活動之後有沒有十分鐘？',choices:[
 {t:'有，我會留出來，讓他們說出自己的推理。',go:'e1',b:[{id:'d4',t:'反思：活動後的十分鐘'}],tag:'good'},
 {t:'沒有，下一課要趕進度。',go:'e2',tag:'weak'}]},
e1:{w:'dw',t:'那你已經在做我想說的事。我們並不是單憑經歷就學會東西，而是靠思考經歷中行動與後果的關係。你的學生下次面對塌下來的橋，會問「為甚麼」，而不只是「再來一次」。',b:[{id:'d5',t:'結局：活動變成探究',s:'good'}],end:true,sum:'<p>你把一次熱鬧的活動，變成了一次完整的反思性思維：困惑（橋塌了）、界定問題、假設、推理、驗證。</p><p>杜威的重點從不是「多做活動」，而是由做引發的思考。</p>'},
e2:{w:'dw',t:'我明白，進度的壓力是真的，我不會叫你每一課都探究。我只想提醒你：如果學生從未經歷一次真正的探究，你派的筆記會很快被忘記。也許一個學期有幾次就夠了，但要做得完整。',b:[{id:'d5',t:'結局：效率與探究的取捨',s:'good'}],end:true,sum:'<p>你提出了老師最真實的顧慮：課時。這也是對杜威最常見的批評之一。研究亦顯示，新手往往需要清楚的直接教學。</p><p>一個折衷是：以直接教學建立基礎，再安排少數精心設計、有反思環節的探究任務。你可以按「重新開始」，看看另一條路。</p>'}}});
at('l12-2',5,'t12_dewey');

/* ---- 12-3 你是孔子的學生：聞斯行諸 ---- */
AN.t12_wensi=T({title:'你是孔門的新學生：「聞斯行諸？」',boardTitle:'孔子對你的診斷',you:'你（孔子的學生）',
intro:'改編自《論語·先進》，以引號標出的孔子原話逐字引自《論語》，其餘情節與對白為本站改編。子路和冉有剛剛先後問過「聞斯行諸」，得到相反的答案。現在輪到你了。',
cast:{cf:{n:'孔子',id:'confucius'},gx:{n:'公西華',c:'#5b6b3a'}},start:'a',nodes:{
a:{w:'_',t:'（改編情節）同學說，鄰村一位獨居老人的屋頂漏水，正缺人幫忙。你很想去。你走到老師面前。',next:'b'},
b:{w:'cf',t:'你有甚麼想問？',choices:[
 {t:'聞斯行諸？（聽到了應該做的事，就立刻去做嗎？）',go:'c',tag:'good'},
 {t:'老師，您剛才對子路和冉有的答案相反，到底哪一個才對？',go:'q1',b:[{id:'d1',t:'你的疑問：相反的答案，哪個才對？'}],tag:'bold'}]},
q1:{w:'cf',t:'你和公西華一樣困惑。「求也退，故進之；由也兼人，故退之。」<small>白話：冉求做事退縮，所以推他向前；仲由勇氣過人，所以拉他回來。</small>你說，哪一個答案「對」？',choices:[
 {t:'兩個都對。病不同，藥也不同。',go:'c',b:[{id:'d1',s:'good',why:'答案是對人而發的'}],tag:'good'},
 {t:'這樣老師的話豈不是沒有標準？',go:'q2',tag:'bold'}]},
q2:{w:'cf',t:'（本站改編）標準在目標，不在言辭。目標是行事得宜；有人走得太快，有人走得太慢，我給的話，是要他們都走到那裏。',b:[{id:'d1',t:'標準在目標（中道），不在言辭'}],next:'c'},
c:{w:'cf',t:'（本站改編）在答你之前，我想先了解你。鄰村那件事，你打算怎樣做？',choices:[
 {t:'我已經準備好梯子，明天一早就去，不必跟家裏說。',go:'d1',b:[{id:'d2',t:'你的傾向：勇於行動，少顧後果',why:'有點像子路'}],tag:'bold'},
 {t:'我很想去，但怕自己做不好，打算再等等看。',go:'d2',b:[{id:'d2',t:'你的傾向：謹慎，容易退縮',why:'有點像冉有'}],tag:'weak'},
 {t:'我會先告訴家人，再約兩個會修屋的同學一起去。',go:'d3',b:[{id:'d2',t:'你的傾向：大致得中'}],tag:'good'}]},
d1:{w:'cf',t:'（本站改編）修屋頂要上高處。你懂得怎樣修嗎？家裏知道你去嗎？',choices:[
 {t:'不懂，到時再算吧。',go:'e1',tag:'bold'},
 {t:'您說得對，我應該先問問懂得修屋的人。',go:'e1b',tag:'good'}]},
e1:{w:'cf',t:'「有父兄在，如之何其聞斯行之？」<small>白話：有父親兄長在，怎麼能聽到就去做呢？</small>',b:[{id:'d3',t:'給你的處方：踩煞車',why:'與給子路的答案相同'}],next:'f'},
e1b:{w:'cf',t:'（本站改編）你能自己停下來想，很好。但要記住你衝前的習慣：行之前，先問。',b:[{id:'d3',t:'給你的處方：先問，再行'}],next:'f'},
d2:{w:'cf',t:'（本站改編）你怕的是做不好，還是怕別人說你做不好？',choices:[
 {t:'我怕自己能力不夠。',go:'e2',tag:'weak'},
 {t:'我怕做得不好，被人笑。',go:'e2b',tag:'good'}]},
e2:{w:'cf',t:'冉求也曾對我說「力不足也」。我答他：「力不足者，中道而廢。今女畫。」<small>白話：真正力量不夠的人，是走到半路才停下；你現在卻是自己畫了界線，還未起步。</small>',b:[{id:'d2',why:'「力不足」可能只是畫地自限'}],next:'e2b'},
e2b:{w:'cf',t:'「聞斯行之。」<small>白話：聽到了就去做。</small>',b:[{id:'d3',t:'給你的處方：踩油門',why:'與給冉有的答案相同'}],next:'f'},
d3:{w:'cf',t:'（本站改編）你已經想得周全。那就去吧，回來告訴我，你學到了甚麼。',b:[{id:'d3',t:'給你的處方：照你的打算去做'}],next:'f'},
f:{w:'gx',t:'（本站改編）老師，您給每個人的答案都不同。別的學生知道了，會說您偏心。',choices:[
 {t:'給每個人同一個答案，才是偏心：只偏向那些剛好適合這答案的人。',go:'g1',b:[{id:'d4',t:'你的看法：一樣對待 ≠ 公平'}],tag:'good'},
 {t:'公西華說得有道理，老師應該定一條人人適用的規則。',go:'g2',b:[{id:'d4',t:'你的看法：公平需要人人一樣的規則'}],tag:'bold'}]},
g1:{w:'cf',t:'（本站改編）你看得明白。但也要小心：我今天說你「退」或「兼人」，不是給你一個永遠的名字。明天你改變了，我的話也會改變。',b:[{id:'d5',t:'結局：因材施教，而且是動態的',s:'good'}],end:true,sum:'<p>你為因材施教作了辯護：形式上的一樣對待，不等於實質上的公平。</p><p>孔子的提醒同樣重要：「材」是當下的偏向，不是永久的標籤。今天的老師要問：我對學生的判斷，會不會反過來限制了他？</p>'},
g2:{w:'cf',t:'（本站改編）規則可以有：行事要合乎義，對父母要敬，對朋友要信。這些人人一樣。但怎樣走到那裏，各人的路不同。你若對退縮的人說「慢慢來」，他就永遠不會出發了。',b:[{id:'d5',t:'結局：目標相同，路徑不同',s:'good'}],end:true,sum:'<p>你提出了公西華式的疑問，這在現代尤其真實：公開考試、評分準則，正是「人人一樣的規則」，它們保障了另一種公平。</p><p>也許兩者都需要：<b>評核</b>的標準要一致，<b>教導</b>的方法要因人而異。你同意嗎？</p>'}}});
at('l12-3',1,'t12_wensi');

/* ---- 12-4 你與弗萊雷：考試與銀行式教育 ---- */
AN.t12_freire=T({title:'你是教公開試班的老師：與弗萊雷對話',boardTitle:'你的立場與反思',you:'你（香港中學老師）',
intro:'虛構情境，弗萊雷的說話改編自《受壓迫者教育學》的觀點（撮要），不是原文。你在一個教師研討會中遇見弗萊雷，剛剛說到你的課堂「主要是操練」。',
cast:{fr:{n:'弗萊雷',id:'freire'}},start:'a',nodes:{
a:{w:'fr',t:'你說你的課堂主要是操練。可以多說一點嗎？',choices:[
 {t:'學生要應付公開試，教答題技巧是對他們負責。',go:'b1',b:[{id:'d1',t:'你的立場：操練是對學生負責'}],tag:'bold'},
 {t:'我知道這很像銀行式教育，但我沒有選擇。',go:'b2',b:[{id:'d1',t:'你的立場：知道問題，但無奈'}],tag:'weak'},
 {t:'你的批評太政治化了。香港的中學生不是被壓迫的農民。',go:'b3',b:[{id:'d1',t:'你的質疑：理論是否適用於香港？'}],tag:'bold'}]},
b1:{w:'fr',t:'我不懷疑你的責任心，考試對學生的前途很真實。我想問：你教答題技巧時，學生有沒有問過「為甚麼要這樣答」？',choices:[
 {t:'很少，他們只想知道怎樣拿分。',go:'c1',b:[{id:'d2',t:'觀察：學生只問「怎樣拿分」'}],tag:'good'},
 {t:'有，我們會討論評分準則背後的理由。',go:'c2',b:[{id:'d2',t:'觀察：學生會追問準則的理由'}],tag:'good'}]},
b2:{w:'fr',t:'「沒有選擇」這句話，本身就值得我們一起想想。是誰說你沒有選擇？在每一節課裏，真的連五分鐘也沒有嗎？',choices:[
 {t:'也許有……例如每課開始的五分鐘。',go:'c1',tag:'good'},
 {t:'真的沒有，進度表排得滿滿的。',go:'c3',tag:'bold'}]},
c3:{w:'fr',t:'那我們不談課時，談態度：即使在操練中，你把學生當作只會接收的箱子，還是能思考的人？這個分別，在同一份工作紙上也看得出來。',choices:[{t:'怎樣看得出來？',go:'c1',tag:'good'}]},
b3:{w:'fr',t:'你說得對，處境很不同，我也不要求你接受我全部的政治立場。但讓我問一條不需要政治立場也可以問的問題：你的學生在課堂上，有沒有機會把自己的生活變成思考的材料？',choices:[
 {t:'很少。課程內容和他們的生活好像沒有關係。',go:'c1',b:[{id:'d2',t:'觀察：內容與生活脫節'}],tag:'good'},
 {t:'有，但那是公民科的事，不是我的科目。',go:'b3b',tag:'bold'}]},
b3b:{w:'fr',t:'每一科都是關於世界的一部分。化學關於他們吃的食物，歷史關於他們居住的城市，數學關於他們每月的車費。問題是我們有沒有讓他們看見這一點。',b:[{id:'d2',t:'每一科都可以連到學生的生活'}],next:'c1'},
c2:{w:'fr',t:'那你已經不是純粹的「存款人」了。對話不一定要拋開考試，它可以發生在考試之內：一起質疑準則，正是一種提問。',next:'c1'},
c1:{w:'fr',t:'那麼試試看：下一課，由一條學生自己的問題開始，而不是由答案開始。你會怎樣做？',choices:[
 {t:'用一則與他們社區有關的新聞，讓他們先提問，再連到課題。',go:'d1',b:[{id:'d3',t:'嘗試：由學生的處境出發'}],tag:'good'},
 {t:'乾脆讓學生自己決定要學甚麼。',go:'d2',b:[{id:'d3',t:'嘗試：讓學生決定一切'}],tag:'bold'}]},
d2:{w:'fr',t:'這不是我的意思。教師不應假裝自己甚麼都不知道，那是另一種不誠實。對話不是放任：教師有知識、有責任、有方向，只是他不壟斷思考。',b:[{id:'d3',s:'broken',why:'提問式不等於放任'}],choices:[
 {t:'那我仍然設計課題，但由學生的提問開始。',go:'d1',b:[{id:'d3',t:'嘗試：教師設計，學生提問'}],tag:'good'},
 {t:'那這和一般所說的「好教學」有甚麼分別？',go:'e2',tag:'bold'}]},
d1:{w:'fr',t:'好。但我要提醒你一個陷阱：如果你早已決定學生「應該」得出甚麼結論，再用提問引他們走過去，那只是換了形式的存款。',choices:[
 {t:'我會接受學生得出我沒想到的結論，只要他們說得出理由。',go:'e1',b:[{id:'d4',t:'承諾：對學生的理由開放'}],tag:'good'},
 {t:'這個陷阱，你自己的理論也會掉進去：你希望學生得出的「批判意識」，不也是預設的結論嗎？',go:'e2',b:[{id:'d4',t:'反批評：提問式也可能是灌輸'}],tag:'bold'}]},
e1:{w:'fr',t:'那你已經開始了。教育不是把世界存進學生裏面，而是和他們一起，把世界當作一個可以提問、可以改變的問題。即使在考試班，也可以有這樣的時刻。',b:[{id:'d5',t:'結局：在考試班中開出對話的空間',s:'good'}],end:true,sum:'<p>你沒有放棄考試，卻找到了在操練之外打開對話的方式。這是很多老師實際的做法：不是二選一，而是在銀行式與提問式之間，有意識地調整比例。</p>'},
e2:{w:'fr',t:'這是一個公道的質疑，很多人這樣批評我。我的回答是：真正的對話，必須對所有結論開放，包括對我自己的批評。如果我只容許學生得出我喜歡的結論，那我就背叛了自己的主張。',b:[{id:'d5',t:'結局：連提問式教育也要接受提問',s:'good'}],end:true,sum:'<p>你提出了對弗萊雷最重要的批評之一：他的教育帶有鮮明的政治方向，「批判意識」可能變成另一種預設答案。另一些學者則認為，清楚的知識傳授本身就是賦權。</p><p>弗萊雷留下的問題仍然值得每位老師問：在我的課堂上，誰在思考？</p>'}}});
at('l12-4',3,'t12_freire');

/* ---- 13-1 你與弗雷格：名字的意思就是它所指的東西？ ---- */
AN.t12_frege=T({title:'你認為名字的意思就是它所指的東西：與弗雷格對話',boardTitle:'意義與指稱',you:'你',
intro:'想像的對話，改編自弗雷格〈論意義與指稱〉（1892）的論點，不是原文。看看你的立場能否經得起他的追問，以及另一條路會把你帶到哪裏。',
cast:{fg:{n:'弗雷格',id:'frege'}},start:'a',nodes:{
a:{w:'fg',t:'請告訴我：「晨星」這個名字的意思是甚麼？',choices:[
 {t:'就是那顆星本身：金星。',go:'b',b:[{id:'d1',t:'你的看法：名字的意思 = 它所指的對象'}],tag:'bold'},
 {t:'就是「黎明時在東方出現的那顆亮星」。',go:'b2',b:[{id:'d1',t:'你的看法：名字的意思 = 一個描述'}],tag:'good'}]},
b:{w:'fg',t:'那麼「暮星」的意思又是甚麼？',choices:[
 {t:'也是金星本身。',go:'c',tag:'good'},
 {t:'是黃昏出現的那顆星，和晨星不同。',go:'b3',tag:'weak'}]},
b3:{w:'fg',t:'可是你剛說「晨星」的意思就是金星本身，而暮星也是金星本身。按你的說法，兩者的意思必定一樣。',next:'c'},
c:{w:'fg',t:'好。那麼「晨星是晨星」和「晨星是暮星」，按你的看法，說的是同一件事嗎？',choices:[
 {t:'是的，都是說金星等於金星。',go:'d1',tag:'bold'},
 {t:'不……第二句好像告訴了我新的東西。',go:'d2',b:[{id:'d1',s:'broken',why:'兩句認知價值不同'}],tag:'good'}]},
d1:{w:'fg',t:'古代的天文學家花了多年觀察，才確定第二句是真的。他們只是發現了「金星等於金星」嗎？那句話，不用抬頭看天也知道。',choices:[
 {t:'好吧，兩句的認知價值確實不同。',go:'d2',b:[{id:'d1',s:'broken',why:'兩句認知價值不同'}],tag:'good'},
 {t:'他們發現的是一件關於世界的事實，而不是關於字詞意思的事。',go:'k1',b:[{id:'d2',t:'你的回應：差別在知識，不在意義'}],tag:'bold'}]},
d2:{w:'fg',t:'那麼差別從哪裏來？兩個名字指的是同一個對象，差別不可能在對象那裏。',choices:[
 {t:'在兩個名字呈現那顆星的方式：一個是「黎明東方」，一個是「黃昏西方」。',go:'e',b:[{id:'d3',t:'意義（Sinn）= 對象的呈現方式'},{id:'d4',t:'指稱（Bedeutung）= 金星本身'}],tag:'good'},
 {t:'在我們腦中的心理圖像不同。',go:'e2',tag:'bold'}]},
e2:{w:'fg',t:'心理圖像是各人私有的。你想像的晨星和我想像的不同，那我們說「晨星」時，豈不是說著兩樣東西？我要的是一種客觀、可以共享的東西。就像望遠鏡裏物鏡所成的實像：它取決於觀察的位置，卻是所有人都能看的。',b:[{id:'d3',t:'意義 = 客觀的呈現方式，不是心理圖像'},{id:'d4',t:'指稱（Bedeutung）= 金星本身'}],next:'e'},
b2:{w:'fg',t:'這接近我的想法，雖然我不說名字就「等於」某個描述。那麼「暮星」的意思是「黃昏時在西方出現的那顆亮星」。「晨星是暮星」告訴我們甚麼？',choices:[
 {t:'黎明那顆和黃昏那顆，原來是同一個對象。',go:'e',b:[{id:'d3',t:'意義 = 呈現方式（兩個描述）'},{id:'d4',t:'指稱 = 兩者共同指向的對象'}],tag:'good'},
 {t:'只是兩個描述互相等同，不涉及任何對象。',go:'b2x',tag:'bold'}]},
b2x:{w:'fg',t:'可是兩個描述明明不同，一個說黎明，一個說黃昏。它們之所以能「是」同一的，正因為它們指向同一個對象。只有描述而沒有對象，這句話就無法為真。我們兩者都需要。',b:[{id:'d3',t:'意義 = 呈現方式'},{id:'d4',t:'指稱 = 共同指向的對象'}],next:'e'},
e:{w:'fg',t:'正是。那考考你：「奧德修斯在熟睡中被送上伊薩卡島。」這句話有意義嗎？奧德修斯也許從未存在過。',choices:[
 {t:'有意義。我明白它說甚麼，只是它可能沒有指稱。',go:'f',b:[{id:'d5',t:'空名：有意義，可能沒有指稱'}],tag:'good'},
 {t:'沒有意義，因為奧德修斯不存在。',go:'f2',tag:'weak'}]},
f2:{w:'fg',t:'但你讀荷馬史詩時明明讀得懂。如果意義就是指稱，這些句子全都沒有意義，你連一本小說也讀不懂了。',b:[{id:'d5',t:'空名：有意義，可能沒有指稱'}],next:'f'},
f:{w:'fg',t:'所以，語言有兩個層次：意義與指稱。我們能夠分享思想、讀懂故事、在觀察後得到新知識，靠的都是意義。',end:true,sum:'<p>你走完了弗雷格的路：由「晨星是暮星」的資訊價值，推出意義（呈現方式）與指稱（對象）的區分。</p><p>但故事沒有完：羅素會問「當今法國國王」這種沒有指稱的詞組怎樣處理；克里普克則會挑戰「名字有描述性的意義」。按「重新開始」，試試堅持「意思就是對象」那條路。</p>'},
k1:{w:'fg',t:'你是說，「晨星是暮星」說的仍然只是金星等於金星，只是我們要靠觀察才知道它？',choices:[
 {t:'是。這句話必然為真，但我們要後驗地才知道。',go:'k2',b:[{id:'d2',t:'你的立場：直接指稱 + 必然而後驗',s:'good',why:'接近克里普克的路線'}],tag:'bold'},
 {t:'不，我收回。差別還是在意義上。',go:'d2',tag:'good'}]},
k2:{w:'_',t:'你剛才說的，接近八十年後克里普克在《命名與必然性》中的立場：名字直接指稱對象，而有些必然真理要靠經驗才能知道。弗雷格皺起了眉頭。',next:'k3'},
k3:{w:'fg',t:'那麼請你解釋：一個古人相信「晨星在早上出現」，卻不相信「暮星在早上出現」。他並沒有自相矛盾。但如果兩個名字只貢獻同一個對象，他的兩個信念說的就是同一件事，他豈不是同時相信又不相信它？',end:true,sum:'<p>你走上了「直接指稱論」的路，也碰上它最大的難關：<b>信念語境</b>。克里普克本人在〈信念之謎〉（1979）中也承認這類難題。</p><p>今天的哲學家仍在爭論：認知上的差別，應放在語詞的意義裏（弗雷格），還是說話者的心理狀態裏（直接指稱論者）？</p>'}}});
at('l13-1',1,'t12_frege');

/* ---- 13-2 你與維根斯坦：盒子裏的甲蟲 ---- */
AN.t12_beetle=T({title:'「痛」是我內心的私事？與維根斯坦談甲蟲盒子',boardTitle:'「痛」的意義在哪裏？',you:'你',
intro:'想像的對話，改編自《哲學研究》第 243–315 節的論點（撮要），不是原文。你相信：「痛」這個字的意思，就是你內心那種只有自己才知道的感覺。',
cast:{wt:{n:'維根斯坦',id:'wittgenstein'}},start:'a',nodes:{
a:{w:'wt',t:'你說「痛」指的是你內心的一種感覺。那你是怎樣學會這個字的？',choices:[
 {t:'我感到痛，然後在心裏把這個感覺命名為「痛」。',go:'b1',b:[{id:'d1',t:'你的看法：「痛」= 私人感覺的名稱'}],tag:'bold'},
 {t:'小時候跌倒哭了，大人問「痛不痛？」，我就學會了。',go:'b2',b:[{id:'d1',t:'你的看法：「痛」在公共處境中學會'}],tag:'good'}]},
b1:{w:'wt',t:'好。下一次你又有一種感覺，你怎樣知道它和上次的是同一種，應該再叫「痛」？',choices:[
 {t:'我就是知道，感覺起來一樣。',go:'c1',tag:'weak'},
 {t:'我會記住上次的感覺，拿來比較。',go:'c2',tag:'bold'}]},
c1:{w:'wt',t:'「感覺起來一樣」。可是，如果你弄錯了呢？在這裏，有沒有任何事情可以令你錯？如果凡是你覺得對的就是對的，那就談不上「對」了。',b:[{id:'d2',t:'難題：沒有可能用錯，也就沒有用對'}],choices:[
 {t:'……好像真的沒有東西可以檢查我。',go:'d',tag:'good'},
 {t:'我不會錯，因為那是我自己的感覺。',go:'c1b',tag:'bold'}]},
c1b:{w:'wt',t:'那麼「痛」這個字，對你來說就像一條永遠不會被違反的規則。一條不可能被違反的規則，還算是規則嗎？',b:[{id:'d1',s:'broken',why:'沒有對錯標準，就不是真正的命名'}],next:'d'},
c2:{w:'wt',t:'用記憶檢查記憶，就像買幾份同一天的早報，來確認報上說的是真的。你需要一個獨立於這個感覺本身的標準。',b:[{id:'d2',t:'難題：記憶不能作為獨立的標準'},{id:'d1',s:'broken',why:'私人命名缺乏標準'}],next:'d'},
b2:{w:'wt',t:'那麼那位大人，是怎樣知道你痛的？',choices:[
 {t:'從我的哭聲、我按著膝蓋的樣子。',go:'d',b:[{id:'d2',t:'「痛」與公共的痛楚表現連在一起'}],tag:'good'},
 {t:'他其實不知道，只是猜。',go:'b2b',tag:'bold'}]},
b2b:{w:'wt',t:'如果他只是猜，你又怎樣確定學到的字是對的？可是你學會了，而且一直用得很好。看來學會這個字，並不需要誰看進你的心裏。',b:[{id:'d2',t:'學會「痛」不需要看進別人心裏'}],next:'d'},
d:{w:'wt',t:'讓我給你一個圖像。假設每個人都有一個盒子，裏面有一樣東西，我們叫它「甲蟲」。誰也不能看別人的盒子。每個人都說：我是看了自己的甲蟲，才知道甚麼是甲蟲。',choices:[
 {t:'那麼每個人的甲蟲可能都不一樣。',go:'e',tag:'good'},
 {t:'那就打開大家的盒子比較一下吧。',go:'e2',tag:'weak'}]},
e2:{w:'wt',t:'不可以，這正是遊戲的規則：盒子原則上打不開。就像你不可能感受到我的痛。',next:'e'},
e:{w:'wt',t:'對，可能各不相同，甚至不斷變化，甚至是空的。可是「甲蟲」這個字在大家的語言裏仍然用得很好。那麼盒子裏的東西，在這個語言遊戲中起甚麼作用？',choices:[
 {t:'沒有作用。不論它是甚麼，它都被約掉了。',go:'f',b:[{id:'d3',t:'甲蟲：在語言遊戲中被約掉'}],tag:'good'},
 {t:'它仍然是這個字真正的意思，只是我們無法知道別人的。',go:'f2',b:[{id:'d3',t:'你的堅持：意義仍在盒子裏'}],tag:'bold'}]},
f2:{w:'wt',t:'那麼我們每個人說的「甲蟲」，意思可能都不同，卻從未有人發現，也從未造成任何誤會。一個永遠不起作用的「意思」，算是甚麼意思？',choices:[
 {t:'好吧，它在溝通中不起作用。',go:'f',b:[{id:'d3',t:'甲蟲：在語言遊戲中被約掉'}],tag:'good'},
 {t:'但它對我起作用：我真的感到痛！',go:'g',tag:'bold'}]},
f:{w:'wt',t:'不過要小心。我沒有說盒子裏沒有東西，也沒有說痛不存在。我反對的是一幅圖像：以為「痛」是一張貼在內在物件上的標籤。',choices:[
 {t:'那麼說「我痛」的時候，我在做甚麼？',go:'h',tag:'good'},
 {t:'說到底，你就是個行為主義者：只有行為，沒有感覺。',go:'g',tag:'bold'}]},
g:{w:'wt',t:'我不是行為主義者。感覺不是一個「某物」，但也不是一個「無」。我只是說，一個無法說出任何東西的「某物」，和「無」在語言中起的作用一樣。困住你的，是一個語法上的錯覺。',b:[{id:'d4',t:'結局：感覺存在，但不是私人標籤的對象',s:'good'}],end:true,sum:'<p>你提出了對維根斯坦最常見的質疑：他是否否認了內在感覺？他明確否認自己是行為主義者，但這個爭論至今未完。</p><p>重視意識的哲學家（例如提出「困難問題」的查默斯）會說：正是那隻「甲蟲」，即主觀的感受，才是心靈哲學最需要解釋的東西。</p>'},
h:{w:'wt',t:'想想那個跌倒的孩子。他哭了，大人教他說「痛」。於是「我痛」代替了哭聲，它更像一聲呼喊，而不是一份關於內在物件的報告。',b:[{id:'d4',t:'結局：「我痛」是痛楚的表達，不是內在報告',s:'good'}],end:true,sum:'<p>你走到了維根斯坦的「表達」觀點：感覺詞語的意義，依附於公共的表現與實踐，而不是私人的命名（第 244 節）。</p><p>想一想：當學生說「我明白了」，這是在報告一個內在狀態，還是在作出一個可以被檢驗的承諾？</p>'}}});
at('l13-2',3,'t12_beetle');

/* ---- 13-3 你主持哲學學會：AI 懂中文嗎？ ---- */
AN.t12_llm=T({title:'你是哲學學會導師：兩位學生爭論「AI 懂中文嗎？」',boardTitle:'「懂」的幾個面向',you:'你（導師）',
intro:'虛構情境與虛構人物。阿朗和阿晴是中五學生，為「AI 懂不懂中文」爭得面紅耳赤。你的任務不是宣佈答案，而是用提問幫他們把問題想清楚。',
cast:{al:{n:'阿朗',c:'#2f5d8a'},ac:{n:'阿晴',c:'#7a4b8c'}},start:'a',nodes:{
a:{w:'al',t:'AI 一定懂中文！我叫它寫一首關於維港夜景的詩，寫得比我還好。',b:[{id:'d1',t:'阿朗：表現好，所以懂'}],next:'a2'},
a2:{w:'ac',t:'寫得好不等於懂。它只是按機率把字拼起來，就像一隻「隨機鸚鵡」。',b:[{id:'d2',t:'阿晴：只是拼字，所以不懂'}],choices:[
 {t:'先停一停。你們說的「懂」一個字，是甚麼意思？',go:'b',b:[{id:'d3',t:'先釐清：「懂」是甚麼？'}],tag:'good'},
 {t:'阿晴說得對，AI 只是工具，沒有真正的理解。',go:'x1',tag:'weak'},
 {t:'阿朗說得對，能做到就是懂，其他都是神秘主義。',go:'x2',tag:'bold'}]},
x1:{w:'al',t:'不公平！那你又怎樣證明我懂中文？你也只看到我寫出來的字啊。',b:[{id:'d1',t:'阿朗反擊：我們也只看到別人的表現'}],choices:[
 {t:'好問題。那我們先說清楚「懂」是甚麼。',go:'b',b:[{id:'d3',t:'先釐清：「懂」是甚麼？'}],tag:'good'},
 {t:'因為你是人，你有感覺和經驗。',go:'c2',tag:'bold'}]},
x2:{w:'ac',t:'那中文房間裏的人也「懂」中文？他只是照著手冊搬符號，一個字也不明白。',choices:[
 {t:'那我們先說清楚「懂」是甚麼。',go:'b',b:[{id:'d3',t:'先釐清：「懂」是甚麼？'}],tag:'good'},
 {t:'房間裏的人不懂，但整個房間系統懂。',go:'c3',b:[{id:'d1',t:'系統回應：整個系統懂'}],tag:'bold'}]},
c3:{w:'ac',t:'那個「系統」在哪裏懂？手冊懂嗎？桌子懂嗎？',next:'c3b'},
c3b:{w:'al',t:'你的腦細胞也一個字都不懂，但你懂啊！為甚麼系統不可以？',next:'b'},
b:{w:'ac',t:'我覺得，懂「甜」就是知道甜是甚麼味道。AI 從未嚐過任何東西。',b:[{id:'d4',t:'面向一：與經驗連繫（接地）'}],next:'b2'},
b2:{w:'al',t:'但我從未去過火星，也懂「火星」這個詞啊。我是從書本學的！',b:[{id:'d5',t:'面向二：在語言中正確使用'}],choices:[
 {t:'阿晴，你怎樣回應？我們確實有很多字只從文字學會。',go:'c1',tag:'good'},
 {t:'火星你在照片裏見過，所以也算接地。',go:'c1b',tag:'bold'}]},
c1b:{w:'al',t:'那 AI 現在也能「看」圖片啊！很多模型可以描述你上載的照片。',b:[{id:'d4',why:'多模態模型令接地問題變得更複雜'}],next:'c1'},
c1:{w:'ac',t:'我們能從文字學新字，是因為已經有一些字是直接懂的，就像一本字典裏，至少有幾個字你本來就認識。AI 只有字典，沒有那幾個字。',b:[{id:'d6',t:'哈納德：要有一批直接接地的詞作「錨」'}],choices:[
 {t:'可是 AI 讀的文字，是由接地的人寫的。世界的資訊會不會藏在文字的關係裏？',go:'d1',b:[{id:'d6',why:'反問：間接接地算不算？'}],tag:'bold'},
 {t:'如果給 AI 裝上鏡頭和機械手臂呢？',go:'d2',tag:'good'}]},
c2:{w:'al',t:'那出生就失明的人，懂不懂「紅色」？他們也會用這個詞，而且用得很好。',choices:[
 {t:'他們懂一部分：懂紅色和血、火、警告的關係，卻不懂紅色看起來是怎樣。',go:'d3',b:[{id:'d5',t:'面向二：概念之間的關係'},{id:'d4',t:'面向一：直接的經驗'}],tag:'good'},
 {t:'不懂。',go:'d3b',tag:'weak'}]},
d3b:{w:'al',t:'這對失明的人太不公平了！他們說「紅色的警告燈」，你明白，他們也明白。',next:'d3'},
d3:{w:'_',t:'你發現，「懂」好像不是一件事，而是幾件事：會用、知道和其他概念的關係、有直接經驗……',next:'e'},
d1:{w:'al',t:'對！要預測下一個字，就必須知道世界怎樣運作。',next:'d1b'},
d1b:{w:'ac',t:'但它也會一本正經地作出不存在的書名和數據。真正懂的人不會這樣。',b:[{id:'d7',t:'反證：「幻覺」顯示缺乏對真假的承擔'}],next:'e'},
d2:{w:'ac',t:'那會好一點……可是它想令我明白甚麼嗎？它在乎自己說的是真是假嗎？',b:[{id:'d7',t:'面向三：溝通意圖與對真假的承擔'}],next:'e'},
e:{w:'_',t:'討論快要結束了。你要怎樣收結？',choices:[
 {t:'「懂」不是一個開關，而是幾個面向：使用、關係、接地、意圖、經驗。AI 在某些面向很強，在另一些面向不足。',go:'f1',tag:'good'},
 {t:'我們永遠無法知道 AI 懂不懂，所以這個問題沒有意義。',go:'f2',tag:'weak'},
 {t:'給你們一個功課：設計三條題目，分辨一個「真懂」和一個「背熟」的同學，再拿去問 AI。',go:'f3',tag:'bold'}]},
f1:{w:'ac',t:'那我們其實沒有那麼對立。我說的是接地和意圖，阿朗說的是使用。',b:[{id:'d8',t:'結局：把爭吵拆成幾個問題',s:'good'}],end:true,sum:'<p>你示範了概念分析的價值：把一場「懂／不懂」的爭吵，拆成幾個可以逐一討論的面向。</p><p>雙方往往不是在同一點上意見相反，而是各自強調不同的面向。這也是本課對「隨機鸚鵡」之爭的平衡結論。</p>'},
f2:{w:'al',t:'那我們也永遠無法知道對方懂不懂啦。照你這樣說，「懂」這個字在課室裏也沒有意義？',b:[{id:'d8',t:'結局：懷疑論太快了',s:'broken',why:'同樣的理由會取消我們對人的判斷'}],end:true,sum:'<p>「永遠無法知道」這個結論來得太快：同樣的理由會令我們連同學懂不懂也無法判斷。這正是圖靈當年的觀察：在日常生活中，我們以別人的表現為依據，禮貌地假定他們會思考。</p><p>按「重新開始」，試試另一種收結。</p>'},
f3:{w:'ac',t:'好呀！例如換一個課本沒有的情境、叫它用自己的話解釋、問它「如果……會怎樣」。我想看看它會不會露出馬腳。',b:[{id:'d8',t:'結局：把哲學問題變成可檢驗的問題',s:'good'}],end:true,sum:'<p>你把一個抽象的哲學問題，變成了一個可以動手檢驗的問題。這些題目（新處境、改寫、反事實）正是研究者測試 AI 的方法，也是老師分辨學生「懂」與「背」的方法。</p><p>不過要記住：通過這些測試，回答的是「使用」與「推理」的面向；至於「接地」與「經驗」，仍需哲學的討論。</p>'}}});
at('l13-3',4,'t12_llm');
}

/* 連結：l12-4 的分類遊戲放在弗萊雷一節之後（body 第 2 節） */
at('l12-4',2,'z12sort');
})();
