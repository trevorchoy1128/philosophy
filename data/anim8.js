/* 單元八（悖論）、單元九（科學哲學）動畫；CSS 前綴 z8- */
(function(){
const K=window.ANIM_KIT,E=window.ANIM_ENGINES;if(!K||!E)return;
const {css,head,at,stepper,reduce,av,PP}=K,AN=window.ANIMS;
const tabs=(items,on)=>`<div class="z8-tabs" role="tablist">${items.map((t,k)=>`<button data-tab="${k}" class="${k==on?'on':''}" aria-pressed="${k==on}">${t}</button>`).join('')}</div>`;
const setTabs=(el,k)=>el.querySelectorAll('.z8-tabs button').forEach((b,j)=>{b.classList.toggle('on',j==k);b.setAttribute('aria-pressed',j==k)});
const tick=(el,fn,ms)=>{const id=setInterval(()=>{if(!el.isConnected||fn()===false)clearInterval(id)},ms);return ()=>clearInterval(id)};
const fmt=n=>Math.round(n).toLocaleString('en-US');
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
/* 平滑數值過渡：在 el 仍在頁面時以 rAF 推進 */
const tween=(el,from,to,ms,fn,done)=>{if(reduce()||ms<=0){fn(to);done&&done();return}const t0=performance.now();
  const f=now=>{if(!el.isConnected)return;const p=Math.min(1,(now-t0)/ms);fn(from+(to-from)*ease(p));if(p<1)requestAnimationFrame(f);else done&&done()};requestAnimationFrame(f)};

css(`
.z8-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.z8-tabs button{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4;line-height:1.3;font-size:15px}
.z8-tabs button.on{background:#f2eee4;color:#14120f;font-weight:700}
.z8-svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.z8-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
.z8-ctl .an-b{min-height:44px;font-size:15px}
.z8-ctl .an-b.on{background:#f2eee4;color:#14120f;border-color:#f2eee4}
.z8-cap{min-height:96px;padding:12px 2px 2px;color:#d6d0c3}.z8-cap p{margin:0 0 8px}.z8-cap b{color:#f2eee4}.z8-cap h4{font:700 19px "Noto Serif TC",serif;margin:0 0 6px;color:#f2eee4}
.z8-range{width:100%;accent-color:#ff7b62;height:34px;margin:4px 0 0}
.z8-read{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin-top:10px}
.z8-read>div{background:#26221d;border-radius:12px;padding:10px 12px;font-size:14.5px;color:#d6d0c3;line-height:1.55;border-top:3px solid var(--c,#4a463e)}
.z8-read b{display:block;color:#f2eee4;font-size:15px;margin-bottom:2px}
.z8-mv{transition:transform .75s cubic-bezier(.45,0,.25,1)}
.z8-fade{transition:opacity .5s}
@media (prefers-reduced-motion:reduce){.z8-mv,.z8-fade{transition:none}}
`);

/* =====================================================================
   8-1 芝諾：阿基里斯、二分法、飛矢
   ===================================================================== */
css(`.z8-sum{margin-top:12px;background:#14120f;border-radius:12px;padding:12px 14px}
.z8-bar{position:relative;display:flex;height:26px;border-radius:7px;background:repeating-linear-gradient(135deg,#26221d 0 6px,#1c1915 6px 12px);overflow:hidden;outline:1px solid #4a463e}
.z8-bar.rev{flex-direction:row-reverse}
.z8-bar i{display:block;height:100%;flex:none;border-right:1px solid #14120f;animation:z8grow .7s ease-out backwards}
.z8-bar.rev i{border-right:0;border-left:1px solid #14120f}
@keyframes z8grow{from{max-width:0}}
.z8-bar::after{content:"1";position:absolute;right:6px;top:3px;color:#ffd23f;font-size:13px;font-weight:700}
.z8-bar.rev::after{content:"0";right:auto;left:6px}
.z8-eq{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 14px;margin-top:8px;font-size:15px;color:#d6d0c3}
.z8-eq b{color:#ffd23f;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.z8-bar i{animation:none}}`);
const ACH=`<path d="M-3,-17 L-11,0 M4,-17 L12,-3" stroke="#e8cfae" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M-9,-35 L9,-35 L7,-16 L-7,-16Z" fill="#c2311d"/><path d="M-9,-35 L9,-35 L8,-30 L-8,-30Z" fill="#8e2214"/><path d="M-7,-31 L-16,-22 M7,-31 L15,-38" stroke="#e8cfae" stroke-width="4" stroke-linecap="round"/><circle cy="-42" r="6.5" fill="#e8c39e"/><path d="M-7.5,-43 A7.5,7.5 0 0 1 7.5,-43 L7.5,-40 L-7.5,-40Z" fill="#c9b458"/><path d="M-7,-49 Q1,-59 10,-47" stroke="#ff7b62" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
const TORT=`<path d="M-12,-1 l-4,5 M9,-1 l4,5" stroke="#7d9762" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="-6" r="4.6" fill="#8aa36f"/><circle cx="21.5" cy="-7" r="1" fill="#14120f"/><path d="M-18,0 Q-17,-19 0,-20 Q17,-19 18,0Z" fill="#5d7a4a" stroke="#34452a" stroke-width="1.5"/><path d="M-10,-1 L-6,-12 L6,-12 L10,-1 M-6,-12 L0,-18 L6,-12" stroke="#34452a" stroke-width="1.3" fill="none"/>`;
const ARW=`<path d="M-40,0 L0,0" stroke="#d9cfb8" stroke-width="3"/><path d="M0,0 l-9,-5 l0,10Z" fill="#c9b458"/><path d="M-40,0 l-7,-6 M-40,0 l-7,6 M-34,0 l-7,-6 M-34,0 l-7,6" stroke="#ff7b62" stroke-width="2"/>`;
const FR=k=>k<=0?'0':`1/${2**k}`;
AN.z8zeno=el=>{let mode=0,k=0,lim=false,stopA=null,t=.3,ghosts=[];
  el.innerHTML=head('互動','芝諾的三個悖論：一步一步追')+tabs(['阿基里斯與烏龜','二分法','飛矢不動'],0)+`<div class="z8-zn"></div>`;
  const box=el.querySelector('.z8-zn');const X=p=>50+p*520;
  const zoom=(lab,a,b,c)=>`<g transform="translate(0,206)"><rect x="18" y="0" width="604" height="118" rx="10" fill="#14120f" stroke="#3a362f"/><text x="34" y="24" fill="#a8a294" font-size="13.5" class="z8-zl">${lab}</text>
    <line x1="60" x2="580" y1="88" y2="88" stroke="#6a655b" stroke-width="2"/><line x1="580" x2="580" y1="38" y2="94" stroke="#ffd23f" stroke-dasharray="4 4"/>
    ${a}<text x="60" y="110" text-anchor="middle" fill="#d6d0c3" font-size="13">${b}</text><text x="320" y="110" text-anchor="middle" fill="#d6d0c3" font-size="13">${c}</text><text class="z8-zr" x="580" y="110" text-anchor="middle" fill="#ffd23f" font-size="13">${mode==1?'1':'追上點'}</text></g>`;
  const stop=()=>{if(stopA){stopA();stopA=null}const b=el.querySelector('[data-z="auto"]');if(b){b.textContent=mode==2?'播放':'自動播放';b.classList.remove('on')}};
  /* ---------- 阿基里斯 ---------- */
  const buildA=()=>{box.innerHTML=`<svg class="z8-svg" viewBox="0 0 640 332" role="img" aria-label="阿基里斯追烏龜的示意圖">
    <defs><linearGradient id="z8-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#252c35"/><stop offset="1" stop-color="#1c1915"/></linearGradient></defs>
    <rect width="640" height="196" fill="url(#z8-sky)"/><rect y="170" width="640" height="26" fill="#2b2620"/>
    <g opacity=".35">${[70,180,300,420,540].map((x,i)=>`<path d="M${x},170 l8,-10 l8,10" stroke="#5d7a4a" stroke-width="2" fill="none" transform="translate(${i*7},0)"/>`).join('')}</g>
    <line x1="${X(0)}" x2="${X(1)}" y1="170" y2="170" stroke="#6a655b" stroke-width="2"/>
    <g class="z8-legs"></g>
    <line x1="${X(1)}" x2="${X(1)}" y1="62" y2="176" stroke="#ffd23f" stroke-dasharray="4 4"/><text x="${X(1)-6}" y="56" text-anchor="end" fill="#ffd23f" font-size="13.5">距離 1：追上點？</text>
    <text x="${X(0)}" y="190" text-anchor="middle" fill="#a8a294" font-size="13">0</text><text x="${X(.5)}" y="190" text-anchor="middle" fill="#a8a294" font-size="13">1/2</text><text x="${X(1)}" y="190" text-anchor="middle" fill="#ffd23f" font-size="13">1</text>
    <g class="z8-t z8-mv" style="transform:translate(${X(.5)}px,168px)">${TORT}</g><g class="z8-a z8-mv" style="transform:translate(${X(0)}px,168px)">${ACH}</g>
    ${zoom('放大鏡：把「剩下的路」放大到同一闊度',`<g transform="translate(320,86)">${TORT}</g><g transform="translate(60,86)">${ACH}</g>`,'阿基里斯','烏龜')}</svg>
    <div class="z8-sum"><div class="z8-bar"></div><div class="z8-eq"></div></div>
    <div class="z8-ctl"><button class="an-b p" data-z="n">下一步：跑到烏龜剛才的位置</button><button class="an-b" data-z="auto">自動播放</button><button class="an-b" data-z="lim">跳到極限</button><button class="an-b" data-z="r">重設</button></div><div class="z8-cap" aria-live="polite"></div>`;drawA()};
  const drawA=()=>{const sv=box.querySelector('svg'),A=lim?1:1-2**-k,T=lim?1:1-2**-(k+1);
    sv.querySelector('.z8-a').style.transform=`translate(${X(A)}px,168px)`;sv.querySelector('.z8-t').style.transform=`translate(${X(T)+(lim?16:0)}px,168px)`;
    let lg='';for(let i=1;i<=k;i++){const x1=X(1-2**-(i-1)),x2=X(1-2**-i),h=Math.max(5,(x2-x1)*.38),c=i%2?'#ff7b62':'#7fb0e6';
      lg+=`<path d="M${x1},164 Q${(x1+x2)/2},${164-h*2} ${x2},164" fill="none" stroke="${c}" stroke-width="2.2"/>${x2-x1>=34?`<text x="${(x1+x2)/2}" y="${158-h}" text-anchor="middle" fill="${c}" font-size="13.5" font-weight="700">${FR(i)}</text>`:''}`}
    sv.querySelector('.z8-legs').innerHTML=lg;
    sv.querySelector('.z8-zl').textContent=k==0?'放大鏡：把「剩下的路」放大到同一闊度':`放大鏡：剩下的路放大 ${fmt(2**k)} 倍後，畫面和開始時一模一樣`;
    box.querySelector('.z8-bar').innerHTML=Array.from({length:lim?14:k},(_,i)=>`<i style="width:${100*2**-(i+1)}%;background:${i%2?'#7fb0e6':'#ff7b62'}"></i>`).join('');
    const s=lim?1:1-2**-k;
    box.querySelector('.z8-eq').innerHTML=lim?`<span>1/2 + 1/4 + 1/8 + … 的極限 = <b>1</b></span><span>總時間 = <b>1 秒</b></span>`
      :k==0?`<span>阿基里斯已跑：<b>0</b></span><span>烏龜領先：<b>1/2</b></span>`
      :`<span>${k<=3?Array.from({length:k},(_,i)=>FR(i+1)).join(' + '):'1/2 + 1/4 + … + '+FR(k)} = <b>${s.toFixed(k>9?6:4)}</b></span><span>差距：<b>${FR(k+1)}</b></span><span>已用時間：<b>${s.toFixed(k>9?6:4)} 秒</b></span>`;
    box.querySelector('.z8-cap').innerHTML=lim?'<h4>極限：同時到達 1</h4><p>無窮多段的距離 1/2 + 1/4 + 1/8 + … 收斂到 <b>1</b>；如果跑 1/2 用 0.5 秒，總時間也收斂到 <b>1 秒</b>。所以在第 1 秒，阿基里斯與烏龜並肩，之後就超前了。芝諾的隱藏前提「無窮多步必定需要無窮多時間」是假的。</p><p>但仍可追問：一個<b>沒有最後一步</b>的過程，怎樣算是「完成」？這就是超級任務的問題。</p>'
      :k==0?'<p>設阿基里斯的速度是烏龜的兩倍，烏龜先走 1/2。按「下一步」，阿基里斯每次都跑到烏龜<b>剛才</b>的位置，而烏龜同時再向前爬了一點。</p>'
      :k==1?'<p>阿基里斯跑了 1/2，到達烏龜的起點。可是烏龜已經向前爬了 1/4。差距縮小了一半，但沒有消失。</p>'
      :k<7?`<p>又追到烏龜剛才的位置，烏龜又前進了一半的差距。看看下面的<b>放大鏡</b>：把剩下的路放大後，畫面和開始時完全一樣。這就是芝諾的直覺：這個過程<b>永遠有下一步</b>。</p>`
      :`<p>差距已經只有 ${FR(k+1)}，但步驟仍然沒有盡頭。不過留意上面的總和：無論走多少步，總距離和總時間都被困在 <b>1</b> 以下。無窮多步，總和卻有限。</p>`;
    const nb=box.querySelector('[data-z="n"]');nb.disabled=lim||k>=14;};
  /* ---------- 二分法 ---------- */
  const buildD=()=>{box.innerHTML=`<svg class="z8-svg" viewBox="0 0 640 332" role="img" aria-label="二分法悖論示意圖">
    <rect width="640" height="196" fill="#1f1c18"/><rect y="170" width="640" height="26" fill="#2b2620"/>
    <line x1="${X(0)}" x2="${X(1)}" y1="170" y2="170" stroke="#6a655b" stroke-width="2"/>
    <g transform="translate(${X(1)},170)"><path d="M0,0 L0,-62" stroke="#c9b458" stroke-width="3"/><path d="M0,-62 L30,-54 L0,-46Z" fill="#ffd23f"/></g><text x="${X(1)}" y="190" text-anchor="middle" fill="#ffd23f" font-size="13">終點 1</text><text x="${X(0)}" y="190" text-anchor="middle" fill="#a8a294" font-size="13">0</text>
    <g class="z8-legs"></g><g transform="translate(${X(0)},168)">${ACH}</g>
    <text class="z8-q" x="${X(0)+16}" y="70" fill="#ff9b86" font-size="15" font-weight="700" opacity="0">第一步在哪裏？</text>
    ${zoom('放大鏡：把「第一段」放大到同一闊度',`<g transform="translate(60,86)">${ACH}</g><line x1="320" x2="320" y1="80" y2="96" stroke="#ff7b62" stroke-width="2.5"/>`,'起點','中點')}</svg>
    <div class="z8-sum"><div class="z8-bar rev"></div><div class="z8-eq"></div></div>
    <div class="z8-ctl"><button class="an-b p" data-z="n">再往前分一半</button><button class="an-b" data-z="auto">自動播放</button><button class="an-b" data-z="r">重設</button></div><div class="z8-cap" aria-live="polite"></div>`;drawD()};
  const drawD=()=>{const sv=box.querySelector('svg');let lg='';
    for(let i=1;i<=k;i++){const x2=X(2**-(i-1)),x1=X(2**-i),c=i%2?'#ff7b62':'#7fb0e6',h=Math.max(5,(x2-x1)*.36);
      lg+=`<path d="M${x1},164 Q${(x1+x2)/2},${164-h*2} ${x2},164" fill="none" stroke="${c}" stroke-width="2.2"/><line x1="${x1}" x2="${x1}" y1="162" y2="178" stroke="${c}" stroke-width="2"/>${x2-x1>=34?`<text x="${(x1+x2)/2}" y="${158-h}" text-anchor="middle" fill="${c}" font-size="13.5" font-weight="700">${FR(i)}</text>`:''}`}
    sv.querySelector('.z8-legs').innerHTML=lg;sv.querySelector('.z8-q').setAttribute('opacity',k>=4?1:0);
    sv.querySelector('.z8-zr').textContent=k==0?'1':FR(k);sv.querySelector('.z8-zl').textContent=k==0?'放大鏡：把「第一段」放大到同一闊度':`放大鏡：起點到 ${FR(k)} 放大 ${fmt(2**k)} 倍，仍然要先走一半`;
    box.querySelector('.z8-bar').innerHTML=Array.from({length:k},(_,i)=>`<i style="width:${100*2**-(i+1)}%;background:${i%2?'#7fb0e6':'#ff7b62'}"></i>`).join('');
    box.querySelector('.z8-eq').innerHTML=k==0?'<span>要走完 0 到 1 這段路。</span>':`<span>在走完${k==1?'全程':'前 '+FR(k-1)+' '}之前，要先走完 <b>${FR(k)}</b></span><span>尚未分割的起始段：<b>${FR(k)}</b></span>`;
    box.querySelector('.z8-cap').innerHTML=k==0?'<p>阿基里斯要走到終點。芝諾說：在到達終點之前，他必須先到達一半。按「再往前分一半」。</p>'
      :k<4?`<p>要走到 ${k==1?'終點':FR(k-1)}，必須先走到 ${FR(k)}。這次芝諾不是往終點方向分，而是<b>往起點方向</b>分。</p>`
      :`<p>每一段之前都還有更短的一段。這個序列<b>沒有第一項</b>：你說不出阿基里斯的「第一步」走到哪裏，因為任何一點之前都還有一半。芝諾的結論：運動根本無法開始。</p><p>數學回應：全部段落加起來仍然是 1，而且運動是一個連續過程，不是一件接一件的「動作」，不需要有第一段。</p>`;
    box.querySelector('[data-z="n"]').disabled=k>=12;};
  /* ---------- 飛矢 ---------- */
  const buildF=()=>{ghosts=[];box.innerHTML=`<svg class="z8-svg" viewBox="0 0 640 332" role="img" aria-label="飛矢悖論：位置與時間的圖">
    <rect width="640" height="112" fill="#1f1c18"/><line x1="60" x2="600" y1="64" y2="64" stroke="#3a362f" stroke-dasharray="3 6"/>
    <g class="z8-gh"></g><g class="z8-arr">${ARW}</g><text class="z8-at" x="320" y="100" text-anchor="middle" fill="#d6d0c3" font-size="13.5"></text>
    <g transform="translate(0,118)"><rect x="0" y="0" width="640" height="214" fill="#1c1915"/>
     <line x1="80" y1="186" x2="600" y2="186" stroke="#6a655b"/><line x1="80" y1="186" x2="80" y2="16" stroke="#6a655b"/>
     <text x="600" y="206" text-anchor="end" fill="#a8a294" font-size="13">時間 →</text><text x="88" y="24" fill="#a8a294" font-size="13">位置</text>
     <path d="M80,186 L600,26" stroke="#7fb0e6" stroke-width="2.4"/><g class="z8-tan"></g><circle class="z8-dot" r="7" fill="#ffd23f"/></g></svg>
    <label style="display:block;margin-top:10px;color:#d6d0c3">時刻 t：<b class="z8-tv"></b></label><input class="z8-range" type="range" min="0" max="1000" value="${t*1000}" aria-label="時刻">
    <div class="z8-ctl"><button class="an-b p" data-z="snap">定格這一瞬</button><button class="an-b" data-z="auto">播放</button><button class="an-b" data-z="r">清除定格</button></div><div class="z8-cap" aria-live="polite"></div>`;
    box.querySelector('input').addEventListener('input',e=>{stop();t=e.target.value/1000;drawF()});drawF()};
  const AX=tt=>130+tt*460;
  const drawF=()=>{const sv=box.querySelector('svg'),x=AX(t);
    sv.querySelector('.z8-arr').setAttribute('transform',`translate(${x},64) scale(1.7)`);
    sv.querySelector('.z8-gh').innerHTML=ghosts.map(g=>`<g transform="translate(${AX(g)},64) scale(1.7)" opacity=".38">${ARW}</g><rect x="${AX(g)-86}" y="44" width="96" height="40" rx="4" fill="none" stroke="#ffd23f" stroke-dasharray="3 3" opacity=".7"/>`).join('');
    sv.querySelector('.z8-at').textContent=ghosts.length?`已定格 ${ghosts.length} 個瞬間：每一格裏，箭都只佔據與自身等長的位置`:'箭在飛';
    const gx=80+t*520,gy=186-t*160;sv.querySelector('.z8-dot').setAttribute('cx',gx);sv.querySelector('.z8-dot').setAttribute('cy',gy);
    sv.querySelector('.z8-tan').innerHTML=`<line x1="${gx-70}" y1="${gy+70*160/520}" x2="${gx+70}" y2="${gy-70*160/520}" stroke="#ff7b62" stroke-width="3" stroke-linecap="round"/><text x="${Math.min(gx+12,470)}" y="${gy+30}" fill="#ff9b86" font-size="13.5">斜率 = 這一瞬的速度</text><line x1="${gx}" y1="${gy}" x2="${gx}" y2="186" stroke="#ffd23f" stroke-dasharray="3 4"/>`;
    box.querySelector('.z8-tv').textContent=t.toFixed(3);box.querySelector('input').value=Math.round(t*1000);
    box.querySelector('.z8-cap').innerHTML=ghosts.length?'<p><b>芝諾：</b>在任何一個定格的瞬間，箭都只佔據一個與自身等長的空間，它在那一瞬沒有移動。時間由瞬間組成，所以箭從未移動。</p><p><b>回應：</b>看下面的圖。速度不是「一瞬之內移動了多少」（一瞬之內本來就沒有時間可以移動），而是位置隨時間變化的<b>斜率</b>，由鄰近時刻的位置決定。箭在每一瞬都有確定的位置，也有不為零的速度。亞里士多德則說：時間不是由瞬間「組成」的，就像線不是由點堆成的。</p>'
      :'<p>拖動滑桿或按「播放」看箭飛行，然後按<b>定格這一瞬</b>，把某一個瞬間凍結下來。下面是箭的位置與時間的關係圖：直線越斜，箭越快。</p>';};
  const build=()=>{stop();k=0;lim=false;setTabs(el,mode);[buildA,buildD,buildF][mode]()};
  const draw=()=>[drawA,drawD,drawF][mode]();
  el.addEventListener('click',e=>{const tb=e.target.closest('[data-tab]');if(tb){mode=+tb.dataset.tab;build();return}
    const b=e.target.closest('[data-z]');if(!b)return;const z=b.dataset.z;
    if(z=='n'){stop();if(mode==0&&!lim&&k<14)k++;if(mode==1&&k<12)k++;draw()}
    else if(z=='r'){stop();k=0;lim=false;ghosts=[];draw()}
    else if(z=='lim'){stop();lim=true;draw()}
    else if(z=='snap'){stop();if(!ghosts.includes(t)&&ghosts.length<6)ghosts.push(t);draw()}
    else if(z=='auto'){if(stopA){stop();return}
      if(mode==2){if(reduce()){t=1;draw();return}if(t>=1)t=0;b.textContent='暫停';b.classList.add('on');stopA=tick(el,()=>{t=Math.min(1,t+.008);drawF();if(t>=1){stop();return false}},30);return}
      if(lim){lim=false;k=0}const max=mode==0?10:9;if(reduce()){k=max;draw();return}
      b.textContent='停止';b.classList.add('on');stopA=tick(el,()=>{if(k>=max){stop();return false}k++;draw()},950);}});
  build();};

/* =====================================================================
   8-2 說謊者、理髮師、塔斯基、哥德爾
   ===================================================================== */
css(`.z8-lr .z8-card{transition:fill .5s}
.z8-lr .z8-arc{transition:stroke .4s,stroke-width .4s,opacity .4s;opacity:.35}
.z8-lr .z8-arc.on{opacity:1;stroke-width:4;stroke-dasharray:10 8;animation:z8flow .8s linear infinite}
@keyframes z8flow{to{stroke-dashoffset:-18}}
.z8-lr .z8-badge{transform-box:fill-box;transform-origin:center}
.z8-lr .z8-badge.flip{animation:z8flip .55s ease}
@keyframes z8flip{0%{transform:scaleY(1)}50%{transform:scaleY(0)}100%{transform:scaleY(1)}}
.z8-lr .z8-shk{animation:z8shk .5s}@keyframes z8shk{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.z8-lr .z8-g{transition:transform .8s cubic-bezier(.45,0,.25,1)}
.z8-blink{animation:z8bl 1.2s ease-in-out infinite}@keyframes z8bl{50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.z8-lr .z8-arc.on,.z8-blink{animation:none}.z8-lr .z8-badge.flip{animation:none}}`);
const BARBER=`<circle cy="-62" r="13" fill="#e8c39e"/><path d="M-13,-66 Q0,-82 13,-66 Q8,-72 0,-72 Q-8,-72 -13,-66Z" fill="#3a2c20"/><path d="M-9,-55 Q0,-46 9,-55 Q6,-50 0,-49 Q-6,-50 -9,-55Z" fill="#3a2c20"/><path d="M-17,-46 Q0,-52 17,-46 L19,0 L-19,0Z" fill="#f2eee4"/><path d="M-17,-46 L-19,0 M17,-46 L19,0" stroke="#7fb0e6" stroke-width="3"/><path d="M17,-40 Q30,-30 28,-16" stroke="#e8c39e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26,-18 l12,-8 l2,3 l-12,8Z" fill="#cfd6dc"/>`;
AN.z8liar=el=>{let mode=0,val=1,flips=0,stopA=null,br=[0,0],setM=false,tk=0,gd=0;
  el.innerHTML=head('互動','自我指涉：四個版本')+tabs(['說謊者','理髮師與集合 R','塔斯基的階梯','哥德爾句子'],0)+`<div class="z8-lr"></div>`;
  const box=el.querySelector('.z8-lr');
  const stop=()=>{if(stopA){stopA();stopA=null}const b=box.querySelector('[data-l="auto"]');if(b){b.textContent='自動循環';b.classList.remove('on')}};
  const B={
  0:()=>{box.innerHTML=`<svg class="z8-svg" viewBox="0 0 640 300" role="img" aria-label="說謊者句子真假循環">
     <defs><marker id="z8-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10Z" fill="#f2eee4"/></marker></defs>
     <path class="z8-arc" data-a="1" d="M120,200 C120,290 520,290 520,200" fill="none" stroke="#ff7b62" stroke-width="3" marker-end="url(#z8-ah)"/>
     <path class="z8-arc" data-a="0" d="M520,96 C520,6 120,6 120,96" fill="none" stroke="#7fd49a" stroke-width="3" marker-end="url(#z8-ah)"/>
     <text x="320" y="26" text-anchor="middle" fill="#7fd49a" font-size="14">它說的不成立 → 所以它是真的</text>
     <text x="320" y="288" text-anchor="middle" fill="#ff9b86" font-size="14">它說的成立 → 所以它是假的</text>
     <g><circle cx="120" cy="148" r="50" fill="#1f3326" stroke="#7fd49a" stroke-width="2"/><text x="120" y="142" text-anchor="middle" fill="#d7f5e2" font-size="14">假設</text><text x="120" y="164" text-anchor="middle" fill="#d7f5e2" font-size="17" font-weight="700">它是真的</text></g>
     <g><circle cx="520" cy="148" r="50" fill="#3a1f1a" stroke="#ff7b62" stroke-width="2"/><text x="520" y="142" text-anchor="middle" fill="#ffd0c4" font-size="14">假設</text><text x="520" y="164" text-anchor="middle" fill="#ffd0c4" font-size="17" font-weight="700">它是假的</text></g>
     <rect class="z8-card" x="212" y="112" width="216" height="72" rx="12" fill="#f2eee4"/><text x="320" y="156" text-anchor="middle" fill="#14120f" font-size="21" font-weight="700" font-family="Noto Serif TC,serif">這句話是假的。</text>
     <g class="z8-badge"><rect x="290" y="66" width="60" height="34" rx="17" class="z8-bb"/><text x="320" y="89" text-anchor="middle" fill="#fff" font-size="17" font-weight="700" class="z8-bt"></text></g>
     <text class="z8-fc" x="320" y="212" text-anchor="middle" fill="#a8a294" font-size="13.5"></text></svg>
     <div class="z8-ctl"><button class="an-b p" data-l="step">推一步</button><button class="an-b" data-l="auto">自動循環</button><button class="an-b" data-l="r">重設</button></div><div class="z8-cap" aria-live="polite"></div>`;val=1;flips=0;drawL()},
  1:()=>{box.innerHTML=`<svg class="z8-svg" viewBox="0 0 640 330" role="img" aria-label="理髮師兩難"></svg>
     <div class="z8-ctl"><button class="an-b p" data-l="b0">假設：他自己刮</button><button class="an-b p" data-l="b1">假設：他不自己刮</button><button class="an-b" data-l="set">換成羅素的集合 R</button><button class="an-b" data-l="r">重設</button></div><div class="z8-cap" aria-live="polite"></div>`;br=[0,0];drawB()},
  2:()=>{box.innerHTML=`<svg class="z8-svg" viewBox="0 0 640 320" role="img" aria-label="塔斯基的語言層級"></svg>
     <div class="z8-ctl"><button class="an-b p" data-l="t1">合法：往下談論</button><button class="an-b p" data-l="t2">嘗試：說謊者句子</button><button class="an-b" data-l="r">重設</button></div><div class="z8-cap" aria-live="polite"></div>`;tk=0;drawT()},
  3:()=>{box.innerHTML=`<svg class="z8-svg" viewBox="0 0 640 320" role="img" aria-label="哥德爾句子：真但不可證明"></svg>
     <div class="z8-ctl"><button class="an-b p" data-l="g1">假如 S 證明了 G</button><button class="an-b p" data-l="g2">所以 S 不能證明 G</button><button class="an-b" data-l="r">重設</button></div><div class="z8-cap" aria-live="polite"></div>`;gd=0;drawG()}};
  const drawL=(fresh)=>{const sv=box.querySelector('svg');
    sv.querySelector('.z8-bb').setAttribute('fill',val?'#1d7a46':'#c2311d');sv.querySelector('.z8-bt').textContent=val?'真':'假';
    sv.querySelector('.z8-card').setAttribute('fill',val?'#e3f3e7':'#f8dfd8');
    sv.querySelectorAll('.z8-arc').forEach(a=>a.classList.toggle('on',flips>0&&+a.dataset.a==val));
    const bd=sv.querySelector('.z8-badge');if(fresh&&!reduce()){bd.classList.remove('flip');void bd.getBBox();bd.classList.add('flip')}
    sv.querySelector('.z8-fc').textContent=flips?`已翻轉 ${flips} 次，仍然停不下來`:'';
    box.querySelector('.z8-cap').innerHTML=flips==0?'<p>先假設這句話是<b>真</b>的。按「推一步」，看看由這個假設推出甚麼。</p>'
      :val==0?'<p>它是真的，所以它說的成立；而它說的是「這句話是假的」，<b>所以它是假的</b>。</p>'
      :'<p>它是假的，所以「這句話是假的」不成立，也就是說它不是假的，<b>所以它是真的</b>。</p>'+(flips>=4?'<p>無論停在哪一步，都與上一步矛盾。它不是「暫時不知道」，而是<b>任何一個真假值都站不住</b>。</p>':'');};
  const drawB=()=>{const sv=box.querySelector('svg'),S=setM;
    const who=S?'集合 R':'理髮師',act=S?'包含自身':'自己刮鬍子';
    const vill=[0,1,2,3,4,5].map(i=>{const x=60+i*62,self=i%3==0;return S?`<g transform="translate(${x},250)"><circle r="20" fill="#26221d" stroke="#a8a294" stroke-width="1.5"/>${self?`<path d="M8,-16 A14,14 0 1 1 18,-4" fill="none" stroke="#c9b458" stroke-width="2"/><path d="M18,-4 l2,-8 l-7,4Z" fill="#c9b458"/>`:`<circle r="5" fill="#7fb0e6"/>`}</g>`
      :`<g transform="translate(${x},270)"><circle cy="-28" r="9" fill="#d9b48c"/><path d="M-11,-18 Q0,-22 11,-18 L12,0 L-12,0Z" fill="${self?'#5d584e':'#3d5a7a'}"/>${self?`<rect x="10" y="-40" width="10" height="14" rx="2" fill="#a8c3dc" stroke="#cfd6dc"/>`:''}</g>`}).join('');
    const lines=[1,2,4,5].map(i=>`<line x1="320" y1="${S?118:120}" x2="${60+i*62}" y2="${S?228:236}" stroke="#7fb0e6" stroke-width="1.6" opacity=".55"/>`).join('');
    const bx=(x,on,title,t1,t2)=>`<g opacity="${on?1:.25}" class="z8-fade"><rect x="${x}" y="80" width="220" height="118" rx="12" fill="#26221d" stroke="${on?'#ff7b62':'#4a463e'}" stroke-width="2"/><text x="${x+110}" y="104" text-anchor="middle" fill="#f2eee4" font-size="14.5" font-weight="700">${title}</text><text x="${x+110}" y="130" text-anchor="middle" fill="#d6d0c3" font-size="13">${t1}</text><text x="${x+110}" y="152" text-anchor="middle" fill="#d6d0c3" font-size="13">${t2}</text><text x="${x+110}" y="184" text-anchor="middle" fill="#ff7b62" font-size="18" font-weight="700">${on?'✕ 矛盾':''}</text></g>`;
    sv.innerHTML=`<text x="320" y="26" text-anchor="middle" fill="#ffd23f" font-size="14">規則：${S?'R 包含所有「不包含自身」的集合，而且只包含它們':'他為所有「不自己刮鬍子」的村民刮鬍子，而且只為他們刮'}</text>
     ${lines}${vill}
     <g transform="translate(320,${S?100:118})">${S?`<circle r="40" fill="#2c2a35" stroke="#ffd23f" stroke-width="2"/><text y="7" text-anchor="middle" fill="#ffd23f" font-size="20" font-weight="700">R</text>`:BARBER}</g>
     <path class="z8-blink" d="M${S?348:340},${S?70:52} a22,22 0 1 1 18,26" fill="none" stroke="#ff7b62" stroke-width="2.2" stroke-dasharray="4 4"/><text x="${S?396:388}" y="${S?72:56}" fill="#ff7b62" font-size="18" font-weight="700">?</text>
     ${bx(14,br[0],`假設：${who}${act}`,S?'那 R 就不是「不包含自身」的集合':'他就是「自己刮」的人',S?'規則說 R 不包含它 → 不包含自身':'規則說他不刮這種人 → 他不自己刮')}
     ${bx(406,br[1],`假設：${who}不${act}`,S?'那 R 正是「不包含自身」的集合':'他就是「不自己刮」的人',S?'規則說 R 要包含它 → 包含自身':'規則說他要為這種人刮 → 他自己刮')}
     ${br[0]&&br[1]?`<g><rect x="150" y="296" width="340" height="30" rx="15" fill="${S?'#c2311d':'#1d7a46'}"/><text x="320" y="316" text-anchor="middle" fill="#fff" font-size="14.5" font-weight="700">${S?'R 不能存在，但素樸集合論說它必須存在！':'結論：這樣的理髮師根本不存在'}</text></g>`:''}`;
    box.querySelector('[data-l="set"]').textContent=S?'換回理髮師':'換成羅素的集合 R';
    box.querySelector('[data-l="b0"]').textContent=`假設：${S?'R 包含自身':'他自己刮'}`;box.querySelector('[data-l="b1"]').textContent=`假設：${S?'R 不包含自身':'他不自己刮'}`;
    box.querySelector('.z8-cap').innerHTML=!(br[0]&&br[1])?`<p>${S?'每個圓圈是一個集合；有金色迴圈的「包含自身」。R 由所有不包含自身的集合組成。':'村民之中，有些自己刮鬍子（拿著鏡子），其餘的由理髮師刮。'}那麼<b>${S?'R 包含它自己嗎':'理髮師的鬍子誰刮'}</b>？兩個假設都試試。</p>`
      :S?'<p>結構與理髮師完全相同，但後果嚴重得多。理髮師的故事只說明這樣的人不存在，我們接受就是了；可是在弗雷格的系統（素樸集合論）中，「任何條件都決定一個集合」是基本規則，R <b>必須</b>存在。所以矛盾出在數學的地基上。</p>'
      :'<p>兩條路都矛盾，所以答案是：<b>沒有這樣的理髮師</b>。這只是一個不可能的描述，就像「圓的正方形」。現在按「換成羅素的集合 R」，看看同一結構在集合論中為何成了危機。</p>';};
  const drawT=()=>{const sv=box.querySelector('svg');
    const lv=(y,c,n,t)=>`<rect x="20" y="${y}" width="600" height="82" rx="10" fill="${c}"/><text x="36" y="${y+24}" fill="#a8a294" font-size="13">${n}</text><text x="36" y="${y+44}" fill="#d6d0c3" font-size="13">${t}</text>`;
    const chip=(x,y,w,t,c,o)=>`<g opacity="${o==null?1:o}" class="z8-fade"><rect x="${x}" y="${y}" width="${w}" height="34" rx="17" fill="${c}"/><text x="${x+w/2}" y="${y+22}" text-anchor="middle" fill="#14120f" font-size="14" font-weight="700">${t}</text></g>`;
    sv.innerHTML=`<defs><marker id="z8-ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#7fd49a"/></marker><marker id="z8-ah3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#ff7b62"/></marker></defs>
     ${lv(16,'#2c2a35','第 2 層（元元語言）','可以談論第 1 層的真假')}${lv(116,'#26283a','第 1 層（元語言）','可以談論第 0 層的真假')}${lv(216,'#1f2a22','第 0 層（對象語言）','只談論世界，沒有「真」字')}
     ${chip(380,240,200,'雪是白的','#cfe7d3')}
     ${chip(300,140,300,'「雪是白的」是真的','#cfd3ef',tk>=1?1:.15)}
     ${chip(250,40,350,'「「雪是白的」是真的」是真的','#e6d8f2',tk>=1?1:.15)}
     ${tk>=1?`<path d="M480,174 L480,236" stroke="#7fd49a" stroke-width="3" marker-end="url(#z8-ah2)"/><path d="M450,74 L450,136" stroke="#7fd49a" stroke-width="3" marker-end="url(#z8-ah2)"/>`:''}
     ${tk>=2?`${chip(36,160,190,'這句話是假的','#f8dfd8')}<path d="M226,170 C290,150 290,206 230,190" fill="none" stroke="#ff7b62" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#z8-ah3)"/><g transform="translate(276,178)"><circle r="15" fill="#c2311d"/><path d="M-6,-6 L6,6 M6,-6 L-6,6" stroke="#fff" stroke-width="3"/></g>`:''}`;
    box.querySelector('.z8-cap').innerHTML=tk==0?'<p>塔斯基把語言分層。最底層只談論世界：「雪是白的」。這一層<b>沒有</b>「真」字。</p>'
      :tk==1?'<p>要說第 0 層的句子是真的，就要站上第 1 層；要說第 1 層的句子是真的，就要站上第 2 層。每一層的「真」只能<b>往下</b>指。T 約定：「雪是白的」是真的，若且唯若雪是白的。</p>'
      :'<p>說謊者句子想用第 1 層的「假」去談論<b>第 1 層自己</b>。在塔斯基的體系中，這個箭頭不合語法，句子根本無法寫出來，悖論也就無從產生。代價是：日常語言只有一個「真」字，我們從不先查明一句話屬於哪一層。</p>';};
  const drawG=()=>{const sv=box.querySelector('svg'),gx=gd==1?220:450,gy=gd==1?178:150;
    sv.innerHTML=`<rect x="24" y="30" width="592" height="260" rx="22" fill="#1f2a22" stroke="#7fd49a" stroke-width="1.5"/><text x="44" y="56" fill="#7fd49a" font-size="14.5" font-weight="700">所有真的算術句子</text>
     <ellipse cx="210" cy="178" rx="160" ry="92" fill="${gd==1?'#3a1f1a':'#26283a'}" stroke="${gd==1?'#ff7b62':'#7fb0e6'}" stroke-width="2" class="z8-fade"/><text x="210" y="112" text-anchor="middle" fill="#a9c6ec" font-size="14.5" font-weight="700">系統 S 能證明的句子</text>
     <text x="150" y="200" fill="#a8a294" font-size="13">1 + 1 = 2</text><text x="100" y="236" fill="#a8a294" font-size="13">質數有無窮多個</text>
     <g class="z8-g" style="transform:translate(${gx}px,${gy}px)"><circle r="52" fill="#ffd23f"/><text y="-12" text-anchor="middle" fill="#14120f" font-size="22" font-weight="900">G</text><text y="10" text-anchor="middle" fill="#14120f" font-size="13">我不能在 S</text><text y="27" text-anchor="middle" fill="#14120f" font-size="13">中被證明</text></g>
     ${gd==1?'<text x="210" y="290" text-anchor="middle" fill="#ff9b86" font-size="14" font-weight="700">S 證明了一句假話 → S 不一致</text>':''}
     ${gd==2?'<text x="450" y="230" text-anchor="middle" fill="#ffd23f" font-size="14" font-weight="700">真，但 S 證明不了</text>':''}`;
    box.querySelector('.z8-cap').innerHTML=gd==0?'<p>哥德爾把說謊者的「假」換成「不能被證明」。G 說的是：「G 在系統 S 中不能被證明。」G 應該放在哪裏？</p>'
      :gd==1?'<p>假如 S 證明了 G，那麼 G 所說的「我不能被證明」就是假的，S 等於證明了一句假話。一個一致（不會證明假話）的系統不會這樣。</p>'
      :'<p>所以，只要 S 一致，S 就不能證明 G。而這<b>正是 G 所說的</b>，所以 G 是真的。G 穩穩地停在「真但不可證明」的位置，<b>不會像說謊者那樣不斷翻轉</b>：悖論變成了定理。這就是第一不完備定理的核心思路。</p>';};
  const build=()=>{stop();setTabs(el,mode);B[mode]()};
  el.addEventListener('click',e=>{const tb=e.target.closest('[data-tab]');if(tb){mode=+tb.dataset.tab;build();return}
    const b=e.target.closest('[data-l]');if(!b)return;const l=b.dataset.l;
    if(l=='r'){stop();if(mode==0){val=1;flips=0;drawL()}if(mode==1){br=[0,0];drawB()}if(mode==2){tk=0;drawT()}if(mode==3){gd=0;drawG()}return}
    if(l=='step'){stop();val=1-val;flips++;drawL(1)}
    if(l=='auto'){if(stopA){stop();return}if(reduce()){val=1-val;flips++;drawL();return}b.textContent='停止';b.classList.add('on');val=1-val;flips++;drawL(1);stopA=tick(el,()=>{val=1-val;flips++;drawL(1)},1300)}
    if(l=='b0'||l=='b1'){br[+l[1]]=1;drawB()}
    if(l=='set'){setM=!setM;drawB()}
    if(l=='t1'){tk=Math.max(tk,1);drawT()}if(l=='t2'){tk=2;drawT()}
    if(l=='g1'){gd=1;drawG()}if(l=='g2'){gd=2;drawG()}});
  build();};

/* =====================================================================
   8-3 沙堆：三種理論的曲線
   ===================================================================== */
css(`.z8-sr .z8-you{transition:opacity .4s}`);
const SR_LO=300,SR_HI=520,SR_STAR=437,SR_P=[312,338,361,389,412,440,463,488,509];
AN.z8sorites=el=>{let n=1000,you=null,reveal=false,stopA=null;
  el.innerHTML=head('實驗','逐粒移走：三種理論怎樣畫「是不是沙堆」')+`<div class="z8-sr">
   <svg class="z8-svg z8-heap" viewBox="0 0 640 150" role="img" aria-label="沙堆"></svg>
   <input class="z8-range" type="range" min="0" max="1000" value="1000" aria-label="沙粒數目">
   <div class="z8-ctl"><button class="an-b" data-s="m">拿走一粒</button><button class="an-b p" data-s="auto">逐粒移走</button><button class="an-b" data-s="you">我會在這裏說「不再是沙堆」</button><button class="an-b" data-s="rev">假如全知者告訴你界線</button><button class="an-b" data-s="r">重設</button></div>
   <svg class="z8-svg z8-cv" viewBox="0 0 640 362" role="img" aria-label="三種理論的真值曲線" style="margin-top:12px"></svg>
   <div class="z8-read"></div><div class="z8-cap" aria-live="polite"></div></div>`;
  const hs=el.querySelector('.z8-heap'),cv=el.querySelector('.z8-cv'),rng=el.querySelector('input');
  const X=v=>78+v/1000*530,sig=v=>1/(1+Math.exp(-(v-410)/42));
  const stop=()=>{if(stopA){stopA();stopA=null}const b=el.querySelector('[data-s="auto"]');b.textContent='逐粒移走';b.classList.remove('on')};
  const heap=()=>{const cx=170,base=128;let g='';
    if(n<=130){let left=n,row=0;while(left>0&&row<20){const cnt=Math.min(left,17-row);if(cnt<=0)break;const w=cnt*7.4;for(let i=0;i<cnt;i++){const jitter=((i*37+row*11)%5)-2;g+=`<circle cx="${cx-w/2+3.7+i*7.4+jitter*.3}" cy="${base-3.5-row*6.2}" r="3.5" fill="${(i+row)%3?'#d9b77a':'#c9a35f'}"/>`}left-=cnt;row++}}
    else{const h=10+8.8*Math.cbrt(n),w=h*2.7;g=`<path d="M${cx-w/2},${base} Q${cx-w*.18},${base-h*1.25} ${cx},${base-h} Q${cx+w*.18},${base-h*1.25} ${cx+w/2},${base}Z" fill="url(#z8-sand)"/>`+Array.from({length:26},(_,i)=>{const a=(i*53%100)/100-.5,y=base-((i*29)%100)/100*h*.8;return `<circle cx="${cx+a*w*(1-(base-y)/h)*.9}" cy="${y}" r="1.6" fill="#f0d9a8" opacity=".7"/>`}).join('')}
    const verdict=n>SR_HI?'是沙堆':n<SR_LO?'不是沙堆':'這……還算是沙堆嗎？';
    hs.innerHTML=`<defs><linearGradient id="z8-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3c48a"/><stop offset="1" stop-color="#a9823f"/></linearGradient></defs>
     <rect y="128" width="640" height="22" fill="#2b2620"/>${g}
     <text x="380" y="58" fill="#f2eee4" font-size="30" font-weight="700" font-family="Noto Serif TC,serif">${fmt(n)} 粒</text>
     <text x="380" y="92" fill="${n>SR_HI?'#7fd49a':n<SR_LO?'#ff9b86':'#ffd23f'}" font-size="17">${verdict}</text>
     <text x="380" y="118" fill="#a8a294" font-size="13">每次只少一粒。你會在哪一粒改口？</text>`;};
  const curves=()=>{const rows=[['認知主義','#ffd23f',8],['超賦值','#7fb0e6',122],['程度真值','#ff7b62',236]];let s='';
    rows.forEach(([name,c,y0],r)=>{const y1=y0+34,y0b=y0+98,Y=v=>y0b-(y0b-y1)*v;
      s+=`<text x="20" y="${y0+16}" fill="${c}" font-size="14.5" font-weight="700">${name}</text><text x="70" y="${y1+5}" text-anchor="end" fill="#a8a294" font-size="13">是</text><text x="70" y="${y0b+5}" text-anchor="end" fill="#a8a294" font-size="13">否</text>
       <line x1="78" x2="608" y1="${y0b}" y2="${y0b}" stroke="#3a362f"/><line x1="78" x2="608" y1="${y1}" y2="${y1}" stroke="#3a362f" stroke-dasharray="2 5"/>`;
      if(r<2)s+=`<rect x="${X(SR_LO)}" y="${y1-4}" width="${X(SR_HI)-X(SR_LO)}" height="${y0b-y1+8}" fill="${r?'rgba(127,176,230,.12)':'rgba(255,210,63,.08)'}" ${r?'':'stroke="#ffd23f" stroke-dasharray="3 4" stroke-opacity=".4"'}/>`;
      if(r==0){s+=`<path d="M${X(0)},${y0b} L${X(SR_LO)},${y0b} M${X(SR_HI)},${y1} L${X(1000)},${y1}" stroke="${c}" stroke-width="3" fill="none"/>`;
        s+=reveal?`<path d="M${X(SR_LO)},${y0b} L${X(SR_STAR)},${y0b} L${X(SR_STAR)},${y1} L${X(SR_HI)},${y1}" stroke="${c}" stroke-width="3" fill="none"/><text x="${X(SR_STAR)+6}" y="${(y1+y0b)/2+4}" fill="${c}" font-size="13">界線：${SR_STAR} 粒（假設）</text>`
          :`<text x="${(X(SR_LO)+X(SR_HI))/2}" y="${(y1+y0b)/2-2}" text-anchor="middle" fill="${c}" font-size="13.5">界線在這裏某處</text><text x="${(X(SR_LO)+X(SR_HI))/2}" y="${(y1+y0b)/2+16}" text-anchor="middle" fill="${c}" font-size="13">精確，但不可知</text>`}
      if(r==1){s+=`<path d="M${X(0)},${y0b} L${X(SR_LO)},${y0b} M${X(SR_HI)},${y1} L${X(1000)},${y1}" stroke="${c}" stroke-width="3" fill="none"/>`+SR_P.map(p=>`<path d="M${X(SR_LO)},${y0b} L${X(p)},${y0b} L${X(p)},${y1} L${X(SR_HI)},${y1}" stroke="${c}" stroke-width="1.3" fill="none" opacity=".45"/>`).join('')+`<text x="${(X(SR_LO)+X(SR_HI))/2}" y="${y1-8}" text-anchor="middle" fill="${c}" font-size="13">真假未定：每條細線是一種可接受的精確化</text>`}
      if(r==2){let d='';for(let v=0;v<=1000;v+=10)d+=(v?'L':'M')+X(v).toFixed(1)+','+Y(sig(v)).toFixed(1);s+=`<path d="${d}" stroke="${c}" stroke-width="3" fill="none"/><circle cx="${X(n)}" cy="${Y(sig(n))}" r="6" fill="${c}"/>`}});
    s+=`<line x1="${X(n)}" x2="${X(n)}" y1="30" y2="340" stroke="#f2eee4" stroke-width="1.5"/><text x="${Math.min(Math.max(X(n),100),590)}" y="356" text-anchor="middle" fill="#f2eee4" font-size="13">${n} 粒</text>`;
    if(you!=null)s+=`<line class="z8-you" x1="${X(you)}" x2="${X(you)}" y1="30" y2="340" stroke="#c79bf2" stroke-width="2" stroke-dasharray="5 4"/><text x="${X(you)+(you>800?-6:6)}" y="16" text-anchor="${you>800?'end':'start'}" fill="#c79bf2" font-size="13">你的界線：${you}</text>`;
    cv.innerHTML=s;};
  const read=()=>{const inB=n>=SR_LO&&n<=SR_HI,c=SR_P.filter(p=>n>=p).length,v=sig(n);
    const ep=n>SR_HI?'是沙堆（確定，也知道）':n<SR_LO?'不是沙堆（確定，也知道）':reveal?(n>=SR_STAR?'是沙堆':'不是沙堆')+'：真值確定，你現在「知道」了，但現實中沒有人能知道':'非真即假，但我們不可能知道是哪一個';
    const sv=n>SR_HI?'超真（所有精確化都說是）':n<SR_LO?'超假（所有精確化都說不是）':`真假未定：${SR_P.length} 種精確化中有 ${c} 種說是`;
    el.querySelector('.z8-read').innerHTML=`<div style="--c:#ffd23f"><b>認知主義</b>${ep}</div><div style="--c:#7fb0e6"><b>超賦值</b>${sv}</div><div style="--c:#ff7b62"><b>程度真值</b>「這是沙堆」的真值約 <b style="display:inline;color:#ff9b86">${v.toFixed(2)}</b></div>`;
    el.querySelector('.z8-cap').innerHTML=you!=null?`<p>你在 <b>${you}</b> 粒時改口。那麼你必須接受：${you+1} 粒是沙堆，${you} 粒卻不是。<b>一粒沙真的造成了這個分別嗎？</b>認知主義說：是的，界線確實存在，只是你剛才的位置未必是它（沒有人知道它在哪裏）。超賦值說：在你的精確化下是，但別的精確化同樣可接受。程度理論說：${you} 與 ${you+1} 粒的真值只差 ${Math.abs(sig(you+1)-sig(you)).toFixed(4)}，根本沒有一刀切。</p>`
      :'<p>拖動滑桿或按「逐粒移走」。留意三個圖：<b>認知主義</b>畫的是一級陡峭的台階，但台階的位置被藏起來；<b>超賦值</b>在邊界地帶畫了許多可能的台階，只有全部同意時才算真；<b>程度真值</b>畫的是一條平滑的斜坡。在你覺得「不再是沙堆」的時候，按紫色那個按鈕。</p>';};
  const draw=()=>{rng.value=n;heap();curves();read()};
  rng.addEventListener('input',()=>{stop();n=+rng.value;draw()});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const s=b.dataset.s;
    if(s=='m'){stop();n=Math.max(0,n-1);draw()}
    if(s=='r'){stop();n=1000;you=null;reveal=false;draw()}
    if(s=='you'){you=n;draw()}
    if(s=='rev'){reveal=!reveal;b.classList.toggle('on',reveal);draw()}
    if(s=='auto'){if(stopA){stop();return}if(n<=0)n=1000;if(reduce()){n=Math.max(0,n-100);draw();return}b.textContent='暫停';b.classList.add('on');
      stopA=tick(el,()=>{n=Math.max(0,n-1);draw();if(n<=0){stop();return false}},n>600?6:22)}});
  draw();};

/* =====================================================================
   8-4 紐康姆模擬
   ===================================================================== */
css(`.z8-nc .z8-lid{transition:transform .7s cubic-bezier(.4,1.4,.6,1);transform-box:fill-box;transform-origin:0% 100%}
.z8-nc.open .z8-lid{transform:rotate(-58deg) translate(-4px,-6px)}
.z8-nc .z8-in{opacity:0;transition:opacity .5s .3s}.z8-nc.open .z8-in{opacity:1}
.z8-nc .z8-eye{transition:fill .3s}.z8-nc.think .z8-eye{fill:#ffd23f}
.z8-nc .z8-pulse{opacity:0}.z8-nc.think .z8-pulse{animation:z8pl 1s ease-out infinite}@keyframes z8pl{from{opacity:.8;r:20}to{opacity:0;r:46}}
.z8-nc .z8-taken{transition:opacity .4s}
.z8-bars{display:grid;gap:10px;margin-top:12px}
.z8-bars>div{display:grid;grid-template-columns:72px minmax(0,1fr);gap:10px;align-items:center;font-size:14.5px;color:#d6d0c3}
.z8-track{position:relative;height:30px;background:#14120f;border-radius:8px;overflow:visible}
.z8-fill{position:absolute;left:0;top:0;bottom:0;border-radius:8px;transition:width .6s cubic-bezier(.45,0,.25,1)}
.z8-th{position:absolute;top:-5px;bottom:-5px;width:3px;background:#f2eee4;border-radius:2px;transition:left .4s}
.z8-bl{position:absolute;left:8px;top:5px;color:#fff;font-weight:700;font-size:14px;white-space:nowrap;text-shadow:0 1px 2px #000}
.z8-dom{width:100%;border-collapse:separate;border-spacing:4px;font-size:14px;margin-top:10px}
.z8-dom td,.z8-dom th{background:#26221d;border-radius:8px;padding:8px 6px;text-align:center;color:#d6d0c3;transition:background .4s}
.z8-dom th{background:transparent;color:#a8a294;font-weight:400}.z8-dom td.hit{background:#ffd23f;color:#14120f;font-weight:700}
.z8-nl{display:grid;grid-template-columns:1fr;gap:6px}.z8-nl .z8-nc svg{max-width:600px;margin:0 auto}`);
AN.z8newcomb=el=>{let p=.9,st=[{n:0,s:0},{n:0,s:0}],last=null,busy=false;
  el.innerHTML=head('遊戲','紐康姆問題模擬：一箱還是兩箱？')+`<div class="z8-nl"><div><div class="z8-nc"><svg class="z8-svg" viewBox="0 0 520 290" role="img" aria-label="預測者與兩個箱子">
    <defs><linearGradient id="z8-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6036"/><stop offset="1" stop-color="#5e3f22"/></linearGradient></defs>
    <g transform="translate(260,62)"><circle class="z8-pulse" r="20" fill="none" stroke="#ffd23f" stroke-width="2"/><path d="M-60,0 Q0,-44 60,0 Q0,44 -60,0Z" fill="#26221d" stroke="#a8a294" stroke-width="2"/><circle class="z8-eye" r="18" fill="#7fb0e6"/><circle r="8" fill="#14120f"/><circle cx="-4" cy="-4" r="3" fill="#fff"/></g>
    <text x="260" y="124" text-anchor="middle" fill="#a8a294" font-size="13.5" class="z8-pt">預測者（準確率 90%）</text>
    <g transform="translate(70,150)" class="z8-taken z8-A"><rect width="150" height="110" rx="6" fill="rgba(170,210,240,.12)" stroke="#a9c6ec" stroke-width="2"/><path d="M0,0 L20,-16 L170,-16 L150,0" fill="rgba(170,210,240,.08)" stroke="#a9c6ec" stroke-width="1.5"/>
     <rect x="38" y="44" width="74" height="34" rx="3" fill="#6fae7d"/><rect x="44" y="50" width="62" height="22" rx="2" fill="none" stroke="#d7f5e2" stroke-width="1.2"/><text x="75" y="66" text-anchor="middle" fill="#14120f" font-size="13" font-weight="700">1,000</text>
     <text x="75" y="132" text-anchor="middle" fill="#a9c6ec" font-size="14" font-weight="700">A 箱（透明）</text></g>
    <g transform="translate(300,150)"><g class="z8-in"><rect x="14" y="20" width="122" height="84" fill="#1a140f"/><g class="z8-cash"></g></g>
     <rect y="0" width="150" height="110" rx="6" fill="url(#z8-wood)" fill-opacity=".0" stroke="#c9a35f" stroke-width="2"/>
     <path d="M0,110 L0,20 M150,110 L150,20" stroke="#c9a35f" stroke-width="2"/><rect class="z8-front" x="0" y="20" width="150" height="90" rx="4" fill="url(#z8-wood)"/>
     <rect class="z8-lid" x="-4" y="0" width="158" height="22" rx="4" fill="#9a6d3e" stroke="#c9a35f" stroke-width="1.5"/>
     <text x="75" y="132" text-anchor="middle" fill="#e3c48a" font-size="14" font-weight="700">B 箱（不透明）</text></g>
    <text class="z8-res" x="260" y="282" text-anchor="middle" fill="#ffd23f" font-size="15" font-weight="700"></text></svg></div>
   <label style="display:block;margin-top:10px;color:#d6d0c3">預測者準確率：<b class="z8-pv">90%</b></label><input class="z8-range" type="range" min="50" max="100" value="90" aria-label="預測者準確率">
   <div class="z8-ctl"><button class="an-b p" data-n="1">只拿 B 箱（一箱）</button><button class="an-b p" data-n="2">拿 A + B（兩箱）</button></div>
   <div class="z8-ctl"><button class="an-b" data-n="sim">兩種策略各模擬 100 回合</button><button class="an-b" data-n="r">清除紀錄</button></div></div>
   <div><div class="z8-bars"><div><span>一箱平均</span><div class="z8-track"><div class="z8-fill" data-b="0" style="background:#c2311d;width:0"></div><div class="z8-th" data-t="0"></div><span class="z8-bl" data-l="0"></span></div></div>
    <div><span>兩箱平均</span><div class="z8-track"><div class="z8-fill" data-b="1" style="background:#2f5d8a;width:0"></div><div class="z8-th" data-t="1"></div><span class="z8-bl" data-l="1"></span></div></div></div>
    <p style="font-size:13px;color:#a8a294;margin:6px 0 0">白色短線＝按準確率計算的期望值</p>
    <table class="z8-dom"><tr><th></th><th>B 有一百萬</th><th>B 是空的</th></tr><tr><th>一箱</th><td data-c="1-1">1,000,000</td><td data-c="1-0">0</td></tr><tr><th>兩箱</th><td data-c="2-1">1,001,000</td><td data-c="2-0">1,000</td></tr></table>
    <p style="font-size:13px;color:#a8a294;margin:6px 0 0">每一欄裏，兩箱都多 1,000：這就是支配原則。</p></div></div>
   <div class="z8-cap" aria-live="polite"></div>`;
  const nc=el.querySelector('.z8-nc'),M=1001000;
  const EU=c=>c==1?p*1e6:(1-p)*1e6+1000;
  const round=c=>{const pred=Math.random()<p?c:3-c,B=pred==1?1e6:0;return {c,B,pay:c==1?B:B+1000}};
  const bars=()=>{[0,1].forEach(i=>{const s=st[i],avg=s.n?s.s/s.n:0;el.querySelector(`[data-b="${i}"]`).style.width=(avg/M*100)+'%';el.querySelector(`[data-t="${i}"]`).style.left=`calc(${EU(i+1)/M*100}% - 1px)`;
      el.querySelector(`[data-l="${i}"]`).textContent=s.n?`${fmt(avg)} 元（${s.n} 回合）`:'未有紀錄'});
    el.querySelectorAll('.z8-dom td').forEach(td=>td.classList.toggle('hit',!!last&&td.dataset.c==`${last.c}-${last.B?1:0}`));
    const be=50.05;el.querySelector('.z8-cap').innerHTML=`<p>按準確率 <b>${Math.round(p*100)}%</b> 計算：一箱的期望值 <b>${fmt(EU(1))}</b> 元，兩箱 <b>${fmt(EU(2))}</b> 元。只要準確率高於約 ${be}%，一箱的期望值就較高。</p>`
      +(last?`<p>剛才你拿${last.c==1?'一箱':'兩箱'}，預測者${(last.B?1:2)==last.c?'<b>猜中了</b>':'<b>猜錯了</b>'}，B 箱${last.B?'有一百萬':'是空的'}，你得到 <b>${fmt(last.pay)}</b> 元。${last.c==1?'兩箱派會說：「如果你剛才多拿 A 箱，就會多 1,000 元。」這句話對嗎？錢在你選擇之前已經放好了。':'一箱派會說：「看看那些選一箱的人，他們大多帶著一百萬離開。」'}</p>`:'<p>先選一次。預測者已經根據對你的預測，把錢放好（或沒有放）在 B 箱裏。</p>');};
  const show=r=>{const cash=el.querySelector('.z8-cash');cash.innerHTML=r.B?Array.from({length:6},(_,i)=>`<g transform="translate(${20+(i%3)*36},${38+Math.floor(i/3)*28-(i%2)*3})"><rect width="32" height="22" rx="2" fill="#6fae7d" stroke="#d7f5e2" stroke-width="1"/></g>`).join('')+'<text x="75" y="34" text-anchor="middle" fill="#7fd49a" font-size="14" font-weight="700">1,000,000</text>':'<text x="75" y="68" text-anchor="middle" fill="#a8a294" font-size="15">空的</text>';
    nc.classList.add('open');el.querySelector('.z8-A').style.opacity=r.c==2?1:.3;
    el.querySelector('.z8-res').textContent=`你得到 ${fmt(r.pay)} 元`;};
  const reset=()=>{nc.classList.remove('open','think');el.querySelector('.z8-res').textContent='';el.querySelector('.z8-A').style.opacity=1};
  el.querySelector('input').addEventListener('input',e=>{p=e.target.value/100;el.querySelector('.z8-pv').textContent=e.target.value+'%';el.querySelector('.z8-pt').textContent=`預測者（準確率 ${e.target.value}%）`;bars()});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b||busy)return;const a=b.dataset.n;
    if(a=='1'||a=='2'){const r=round(+a);reset();busy=true;const fin=()=>{show(r);st[r.c-1].n++;st[r.c-1].s+=r.pay;last=r;bars();busy=false};
      if(reduce())fin();else{nc.classList.add('think');setTimeout(()=>{if(!el.isConnected)return;nc.classList.remove('think');fin()},900)}}
    if(a=='sim'){reset();for(let i=0;i<100;i++)[1,2].forEach(c=>{const r=round(c);st[c-1].n++;st[c-1].s+=r.pay});last=null;bars()}
    if(a=='r'){st=[{n:0,s:0},{n:0,s:0}];last=null;reset();bars()}});
  bars();};

/* =====================================================================
   8-5 意外考試
   ===================================================================== */
css(`.z8-ex .z8-x{stroke-dasharray:160;stroke-dashoffset:160;transition:stroke-dashoffset .6s ease-out,opacity .5s}
.z8-ex .z8-x.on{stroke-dashoffset:0}.z8-ex .z8-x.faint{opacity:.22}.z8-ex .z8-x.dash{stroke-dasharray:8 7;stroke-dashoffset:0;opacity:.55}
.z8-ex .z8-paper{opacity:0;transform:translateY(-30px);transition:all .7s cubic-bezier(.3,1.5,.5,1)}.z8-ex .z8-paper.on{opacity:1;transform:none}
.z8-ex .z8-day rect.bg{transition:fill .5s,stroke .5s}
.z8-ex .z8-crk{opacity:0;transition:opacity .6s}.z8-ex .z8-crk.on{opacity:1}
@media (prefers-reduced-motion:reduce){.z8-ex .z8-x,.z8-ex .z8-paper{transition:none}}`);
const EXS=[
{t:'老師的宣佈',d:'「下星期某一天會有一次測驗，而且在測驗當天之前，你們不會知道是哪一天。」聰明的學生開始推理。',b:'下星期有測驗……但哪一天？'},
{t:'排除星期五',d:'如果到星期四放學仍未測驗，那就只剩星期五，大家會<b>知道</b>測驗在星期五，不是意外。所以不可能是星期五。',b:'星期五不可能。'},
{t:'排除星期四',d:'既然星期五已被排除，如果到星期三放學仍未測驗，就只剩星期四，大家會知道。所以也不可能是星期四。',b:'星期四也不可能。'},
{t:'排除星期三',d:'同樣的推理：星期四、五已排除，到星期二放學仍未測驗，就一定是星期三。所以不是星期三。',b:'星期三也不行。'},
{t:'排除星期二',d:'只剩星期一和星期二。到星期一放學仍未測驗，就知道是星期二。所以不是星期二。',b:'星期二也不行。'},
{t:'排除星期一',d:'只剩星期一。但既然只剩一天，大家一開始就知道是星期一，那就不是意外。所以星期一也不可能。',b:'星期一也不行！'},
{t:'結論：不可能有測驗',d:'學生得出結論：老師的宣佈不可能實現，意外測驗根本不會發生。他安心地沒有溫習。',b:'不用溫習了！'},
{t:'星期三早上',d:'星期三，老師派出試卷。全班大吃一驚。老師的宣佈完全實現了：有測驗，而且確實出乎意料。',b:'怎麼會？！'},
{t:'錯在哪裏？',d:'蒯因的診斷：第一步就已經靠不住。到星期四放學，學生只能確定「<b>要麼</b>星期五有測驗，<b>要麼</b>老師的宣佈錯了」，他無法排除後者，所以並不「知道」星期五有測驗。第一塊骨牌一倒，後面的推論全部失去支撐。另一種診斷則指出：每往前推一天，學生就要多疊一層「知道自己將會知道」，可靠性逐層流失，就像沙堆少了一粒又一粒。',b:'我其實不「知道」……'}];
AN.z8exam=el=>{const DAYS=['星期一','星期二','星期三','星期四','星期五'];
  stepper(el,'意外考試：由星期五倒推',EXS,(stage,i)=>{
    if(!stage.firstChild){stage.innerHTML=`<div class="z8-ex"><svg class="z8-svg" viewBox="0 0 640 300" role="img" aria-label="一週的日曆與逐日排除">
      <rect width="640" height="300" fill="#1c1915"/><rect x="20" y="14" width="600" height="34" rx="8" fill="#26221d"/><text x="320" y="37" text-anchor="middle" fill="#ffd23f" font-size="14.5">老師：下星期有一次測驗，而且你們不會事先知道是哪一天。</text>
      ${DAYS.map((d,k)=>{const x=24+k*120;return `<g class="z8-day" data-day="${k}"><rect class="bg" x="${x}" y="64" width="110" height="128" rx="10" fill="#f2eee4" stroke="#f2eee4" stroke-width="3"/><rect x="${x}" y="64" width="110" height="30" rx="10" fill="#c2311d"/><rect x="${x}" y="82" width="110" height="12" fill="#c2311d"/><text x="${x+55}" y="85" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">${d}</text>
        <text class="z8-qm" x="${x+55}" y="160" text-anchor="middle" fill="#a8a294" font-size="38" font-family="Noto Serif TC,serif">?</text>
        <g class="z8-paper"><rect x="${x+24}" y="106" width="62" height="76" rx="3" fill="#fff" stroke="#6a655b"/>${[0,1,2,3,4].map(j=>`<line x1="${x+32}" x2="${x+(j%2?70:78)}" y1="${124+j*11}" y2="${124+j*11}" stroke="#a8a294" stroke-width="2"/>`).join('')}<text x="${x+55}" y="120" text-anchor="middle" fill="#c2311d" font-size="13" font-weight="900">測驗</text></g>
        <path class="z8-x" d="M${x+14},${106} L${x+96},${182} M${x+96},${106} L${x+14},${182}" stroke="#ff7b62" stroke-width="7" stroke-linecap="round" fill="none"/></g>`}).join('')}
      <g class="z8-crk"><path d="M520,96 l-10,22 l12,10 l-14,26 l10,12 l-8,20" stroke="#ffd23f" stroke-width="3" fill="none"/><text x="560" y="214" text-anchor="middle" fill="#ffd23f" font-size="13.5">第一步已經靠不住</text></g>
      <g class="z8-arw">${[4,3,2,1].map(k=>`<path d="M${24+k*120+8},${206} q-30,16 -58,0" stroke="#a8a294" stroke-width="2" fill="none" opacity="0" data-a="${k}"/>`).join('')}</g>
      <g transform="translate(70,262)"><circle cy="-20" r="13" fill="#e8c39e"/><path d="M-13,-24 Q0,-38 13,-24 Q6,-30 0,-30 Q-6,-30 -13,-24Z" fill="#3a2c20"/><path d="M-16,-6 Q0,-12 16,-6 L18,30 L-18,30Z" fill="#2f5d8a"/></g>
      <g><path d="M96,240 L112,250 L112,232Z" fill="#f2eee4"/><rect x="110" y="222" width="500" height="44" rx="22" fill="#f2eee4"/><text class="z8-bub" x="360" y="250" text-anchor="middle" fill="#14120f" font-size="16" font-weight="700"></text></g></svg></div>`}
    const sv=stage.querySelector('svg');
    sv.querySelectorAll('.z8-day').forEach(g=>{const k=+g.dataset.day,crossed=i>=1&&i<=8&&(5-k)<=Math.min(i,5)&&!(i>=7&&false);
      const x=g.querySelector('.z8-x');x.classList.toggle('on',crossed);x.classList.toggle('faint',i==7&&crossed);x.classList.toggle('dash',i==8&&crossed&&k<4);
      const test=i>=7&&k==2;g.querySelector('.z8-paper').classList.toggle('on',test);g.querySelector('.z8-qm').style.opacity=crossed||test?0:1;
      g.querySelector('rect.bg').setAttribute('stroke',test?'#ffd23f':'#f2eee4');g.querySelector('rect.bg').setAttribute('fill',test?'#fff6d6':'#f2eee4');});
    sv.querySelectorAll('.z8-arw path').forEach(a=>a.setAttribute('opacity',(i>=2&&i<=6&&(5-+a.dataset.a)<i)?.8:i==8?.35:0));
    sv.querySelector('.z8-crk').classList.toggle('on',i==8);
    sv.querySelector('.z8-bub').textContent=EXS[i].b;})(0);};

/* =====================================================================
   9-1 日食：光線偏折
   ===================================================================== */
css(`.z8-ec .z8-cor{animation:z8cor 4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes z8cor{to{transform:scale(1.08);opacity:.75}}
.z8-ec .z8-tw{animation:z8tw 2.4s ease-in-out infinite}@keyframes z8tw{50%{opacity:.4}}
@media (prefers-reduced-motion:reduce){.z8-ec .z8-cor,.z8-ec .z8-tw{animation:none}}`);
const ECM=[{n:'沒有偏折',d:0,c:'#a8a294',t:'如果光不受引力影響（或者影響小得測不到），星光會沿直線來到地球，星的位置與平常夜晚一樣。'},
{n:'牛頓式預測（約 0.87″）',d:14,c:'#7fb0e6',t:'若把光看成受引力吸引的粒子，用牛頓力學計算，掠過太陽邊緣的星光大約偏折 0.87 角秒。'},
{n:'愛因斯坦預測（約 1.75″）',d:28,c:'#ffd23f',t:'廣義相對論認為質量令時空彎曲，計算出的偏折約為 1.75 角秒，大約是牛頓數值的兩倍。'},
{n:'1919 年的觀測',d:28,c:'#7fd49a',t:'愛丁頓等人在普林西比島和巴西索布拉爾拍攝日食時太陽附近的恆星。兩隊的結果都較接近愛因斯坦的數值。後來有人批評當年的數據處理不夠嚴謹，但之後多次觀測（包括用無線電波精確測量）都確認了廣義相對論的預測。'}];
AN.z9eclipse=el=>{let m=0,d=0;
  el.innerHTML=head('實驗','1919 年日食：一個可能失敗的預測')+tabs(ECM.map(x=>x.n),0)+`<div class="z8-ec"><svg class="z8-svg" viewBox="0 0 640 300" role="img" aria-label="星光經過太陽附近偏折的示意圖"></svg></div>
   <div class="z8-read"><div style="--c:#ff7b62"><b>否證條件</b>若量到的偏折接近 0 或接近牛頓的數值，廣義相對論就被否證。</div><div style="--c:#7fd49a"><b>為甚麼要等日食？</b>平時太陽太亮，看不見它附近的星。日全食時月球遮住太陽，星才會現身，可與幾個月前夜晚拍的同一片星空比較。</div></div>
   <div class="z8-cap" aria-live="polite"></div>`;
  const sv=el.querySelector('svg');
  const stars=Array.from({length:46},(_,i)=>`<circle cx="${(i*137)%640}" cy="${(i*71)%300}" r="${i%7?.9:1.5}" fill="#fff" opacity="${.25+(i%4)*.12}"/>`).join('');
  const draw=()=>{const O=[60,214],P=[330,160],AP=[600,106],TR=[600,106+d],c=ECM[m].c;
    sv.innerHTML=`<rect width="640" height="300" fill="#0f1220"/>${stars}
     <g transform="translate(330,214)"><circle class="z8-cor" r="60" fill="#ffd23f" opacity=".18"/><circle class="z8-cor" r="46" fill="#fff2c2" opacity=".28"/><circle r="38" fill="#0b0b10"/><circle r="38" fill="none" stroke="#ffe9a8" stroke-width="2" opacity=".8"/></g>
     <text x="330" y="282" text-anchor="middle" fill="#a8a294" font-size="13">太陽（被月球遮住）</text>
     <g transform="translate(60,214)"><circle r="22" fill="#2f5d8a"/><path d="M-18,-8 q10,-6 16,2 q6,8 16,0" stroke="#6fae7d" stroke-width="5" fill="none"/></g><text x="60" y="256" text-anchor="middle" fill="#a8a294" font-size="13">地球上的觀測者</text>
     <path d="M${O[0]},${O[1]} L${P[0]},${P[1]} L${AP[0]},${AP[1]}" stroke="${c}" stroke-width="1.5" stroke-dasharray="5 6" fill="none" opacity="${d>1?.8:0}"/>
     <path d="M${TR[0]},${TR[1]} Q${P[0]+6},${P[1]-d*.15} ${P[0]},${P[1]} L${O[0]},${O[1]}" stroke="${c}" stroke-width="3" fill="none"/>
     <g transform="translate(${TR[0]},${TR[1]})"><circle r="8" fill="none" stroke="#f2eee4" stroke-width="2"/></g><text x="${TR[0]-12}" y="${TR[1]+(d>1?24:30)}" text-anchor="end" fill="#d6d0c3" font-size="13">平常的位置</text>
     <g class="z8-tw" transform="translate(${AP[0]},${AP[1]})" opacity="${d>1?1:0}"><path d="M0,-12 L3,-3 L12,0 L3,3 L0,12 L-3,3 L-12,0 L-3,-3Z" fill="${c}"/></g>${d>1?`<text x="${AP[0]-14}" y="${AP[1]-14}" text-anchor="end" fill="${c}" font-size="13.5" font-weight="700">日食時看到的位置</text>`:''}
     ${m==3?`<g stroke="#7fd49a" stroke-width="2"><path d="M560,${106-6} L560,${106+12} M554,${100} l12,0 M554,${118} l12,0"/><path d="M576,${106-14} L576,${106+16} M570,${92} l12,0 M570,${122} l12,0"/></g><text x="548" y="140" text-anchor="end" fill="#7fd49a" font-size="13">兩隊的測量範圍</text>`:''}
     <text x="20" y="28" fill="#f2eee4" font-size="15" font-weight="700">${ECM[m].n}</text><text x="20" y="48" fill="#a8a294" font-size="13">角度已誇大數萬倍；星看起來被「推離」太陽</text>`;
    el.querySelector('.z8-cap').innerHTML=`<p>${ECM[m].t}</p>`+(m<3?'<p>在觀測之前，三種結果都有可能。愛因斯坦的理論<b>事先</b>說明了怎樣的觀測會證明它錯，這正是波普爾所說的「有風險的預測」。</p>':'<p>理論「通過」了檢驗，但按波普爾的說法，它並沒有因此被<b>證明</b>為真，只是經受住了一次認真的否證嘗試。</p>');};
  el.addEventListener('click',e=>{const tb=e.target.closest('[data-tab]');if(!tb)return;const nm=+tb.dataset.tab,from=d,to=ECM[nm].d;m=nm;setTabs(el,m);tween(el,from,to,700,v=>{d=v;draw()})});
  draw();};

/* =====================================================================
   9-1 可否證嗎？（分類遊戲）
   ===================================================================== */
css(`.anim[data-anim="z9falsify"] .so-bins{grid-template-columns:repeat(2,minmax(0,1fr))}`);
AN.z9falsify=E.sorter({title:'可否證嗎？把說法分類',bins:['可否證','不可否證'],cards:[
{t:'所有銅在加熱時都會膨脹。',a:0,why:'只要找到一塊加熱後不膨脹的銅，它就錯了。全稱命題正是波普爾心目中的典型科學假說。'},
{t:'這個星期你會遇到一些挑戰，但也會有轉機。',a:1,why:'任何人在任何一星期都會遇到「一些挑戰」和「轉機」，沒有任何結果能證明它錯。'},
{t:'每個人的行為都出於潛意識的動機，即使是看似完全相反的行為。',a:1,why:'如果相反的行為都能用同一理論解釋，它就不排除任何觀察。這正是波普爾對當時精神分析的批評。'},
{t:'服用這種藥八星期的病人，血壓平均會比服用安慰劑的病人低。',a:0,why:'可以做隨機對照試驗；如果兩組沒有分別，這個說法就被否證。'},
{t:'宇宙中存在一隻無法以任何方式探測的隱形獨角獸。',a:1,why:'它被設計成不可能被任何觀察影響，所以無法被否證。'},
{t:'明天要麼下雨，要麼不下雨。',a:1,why:'這是邏輯上必然為真的句子，不排除任何天氣，所以也沒有告訴你任何關於天氣的事。'},
{t:'在一個標準大氣壓下，純水在攝氏 100 度沸騰。',a:0,why:'量一量就知道。如果純水在標準大氣壓下 90 度就沸騰，這個說法就錯了。'},
{t:'星光掠過太陽邊緣時會偏折約 1.75 角秒。',a:0,why:'這就是 1919 年日食所檢驗的預測，觀測結果本來可以與它不符。'},
{t:'宇宙某處存在一顆完全由鑽石構成的行星。',a:1,why:'有趣的一類：存在命題可以被證實（找到就是了），卻不能被否證，因為我們永遠搜索不完整個宇宙。'},
{t:'這個地區遲早會發生一次地震。',a:1,why:'沒有時限的預言永遠不會被證明錯：今天沒有發生，還可以說「遲早」。加上明確時限和地點，它才變得可否證。'}]});

/* =====================================================================
   9-1 研究綱領：海王星與祝融星
   ===================================================================== */
css(`.z8-bt .z8-tile{transition:fill .5s,stroke .5s}.z8-bt .z8-fx{transition:opacity .6s}
.z8-bt .z8-glow{animation:z8gl 1.6s ease-in-out infinite alternate}@keyframes z8gl{to{opacity:.35}}
@media (prefers-reduced-motion:reduce){.z8-bt .z8-glow{animation:none}}`);
const BTS=[
{t:'研究綱領的結構',d:'拉卡托斯：評價的單位不是一條理論，而是一個研究綱領。中心是科學家約定不去觸動的<b>硬核</b>（這裏是牛頓力學），外面是可以調整的<b>保護帶</b>：各種輔助假設。'},
{t:'異常：天王星不聽話',d:'十九世紀，天文學家發現天王星的實際位置與牛頓力學的計算不符。按最簡單的否證論，牛頓力學應該被推翻了。'},
{t:'該怪誰？杜恆–蒯因論題',d:'但預測是由硬核<b>加上</b>所有輔助假設一起推出來的。預測失敗，只說明這一整組之中至少有一個錯了，邏輯本身不告訴你是哪一個。'},
{t:'修改保護帶，作出新預測',d:'勒維耶保住硬核，改動一條輔助假設：太陽系不只七顆行星，天王星外還有一顆未知行星在拉扯它。他算出這顆行星應在天空的哪個位置。'},
{t:'1846 年：找到海王星',d:'柏林天文台按預測的位置搜尋，很快就找到了海王星。修改帶來了<b>成功的新穎預測</b>：這是一個<b>進步的</b>研究綱領。'},
{t:'另一個異常：水星',d:'水星的近日點也有一點點偏差。勒維耶故技重施：假設水星軌道內側還有一顆行星，稱為「祝融星」。'},
{t:'找不到祝融星',d:'天文學家搜尋多年，一直找不到。同樣是修改保護帶，這次卻沒有帶來成功的新預測。只靠事後修補、預測不出新東西，就是<b>退化</b>的跡象。'},
{t:'1915 年：新的硬核',d:'廣義相對論無需任何額外行星，就算出了水星近日點的偏差。最終被換掉的不是保護帶，而是硬核本身。'}];
AN.z9belt=el=>{stepper(el,'研究綱領：同一招，兩種結局',BTS,(stage,i)=>{
  const core=i>=7?['廣義相對論','#2f5d8a']:['牛頓力學','#c2311d'];
  const T=[[170,58,i>=3?'還有第八顆行星':'只有七顆行星',i>=3&&i<5?'#ffd23f':i>=3?'#7fd49a':null],[290,178,'觀測可靠',null],[170,290,i>=5?'內側有祝融星':'沒有未知的力',i==5?'#ffd23f':i>=6?'#a8a294':null],[72,178,'質量估算正確',null]];
  const q=i==2;
  stage.innerHTML=`<div class="z8-bt"><svg class="z8-svg" viewBox="0 0 640 340" role="img" aria-label="研究綱領的硬核與保護帶，以及太陽系示意">
   <defs><marker id="z8-ah4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#ff7b62"/></marker></defs>
   <circle cx="170" cy="174" r="128" fill="#26221d" stroke="${i==4?'#7fd49a':i==6?'#6a655b':'#4a463e'}" stroke-width="${i==4?4:2}" ${i==4?'class="z8-glow"':''}/>
   <circle cx="170" cy="174" r="54" fill="${core[1]}" class="z8-tile"/><text x="170" y="170" text-anchor="middle" fill="#fff" font-size="13">硬核</text><text x="170" y="190" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">${core[0]}</text>
   ${T.map(([x,y,t,c])=>`<g><rect class="z8-tile" x="${x-56}" y="${y-15}" width="112" height="30" rx="15" fill="${c||'#3a362f'}" stroke="${q?'#ff7b62':'transparent'}" stroke-width="2" ${i==6&&c=='#a8a294'?'stroke-dasharray="4 3"':''}/><text x="${x}" y="${y+5}" text-anchor="middle" fill="${c?'#14120f':'#d6d0c3'}" font-size="13" font-weight="${c?700:400}">${t}</text>${q?`<text x="${x+50}" y="${y-12}" fill="#ff7b62" font-size="16" font-weight="700">?</text>`:''}</g>`).join('')}
   ${q?'<text x="220" y="136" fill="#ff7b62" font-size="16" font-weight="700">?</text>':''}
   <text x="170" y="334" text-anchor="middle" fill="#a8a294" font-size="13">保護帶（輔助假設）</text>
   ${i>=1&&i<=2?`<path d="M420,120 L306,150" stroke="#ff7b62" stroke-width="3" marker-end="url(#z8-ah4)"/><text x="424" y="114" fill="#ff9b86" font-size="13.5">天王星的異常</text>`:''}
   ${i>=5&&i<=6?`<path d="M420,250 L306,210" stroke="#ff7b62" stroke-width="3" marker-end="url(#z8-ah4)"/><text x="424" y="262" fill="#ff9b86" font-size="13.5">水星的異常</text>`:''}
   <g transform="translate(500,174)"><circle r="120" fill="none" stroke="#3a362f" stroke-dasharray="3 5" class="z8-fx" opacity="${i>=3?1:0}"/><circle r="92" fill="none" stroke="#4a463e"/><circle r="22" fill="none" stroke="#4a463e"/>
    <circle r="11" fill="#ffd23f"/><circle cx="22" cy="0" r="3.5" fill="#cfc4ab"/>
    <circle cx="-65" cy="-65" r="7" fill="#7fb0e6"/>${i>=1&&i<=3?'<circle cx="-58" cy="-71" r="7" fill="none" stroke="#f2eee4" stroke-dasharray="2 2"/>':''}<text x="-65" y="-80" text-anchor="middle" fill="#a9c6ec" font-size="13">天王星</text>
    ${i==3?'<g transform="translate(-96,-68)"><path d="M-7,-7 L7,7 M7,-7 L-7,7" stroke="#ffd23f" stroke-width="3"/></g><text x="-96" y="-88" text-anchor="middle" fill="#ffd23f" font-size="13">預測位置</text>':''}
    ${i>=4?'<circle cx="-96" cy="-68" r="8" fill="#3d6fd1" class="z8-fx"/><text x="-108" y="-62" text-anchor="end" fill="#7fd49a" font-size="13">海王星</text>':''}
    ${i>=5&&i<7?`<circle r="13" fill="none" stroke="#ffd23f" stroke-dasharray="3 3"/><circle cx="0" cy="-13" r="3" fill="${i==5?'#ffd23f':'none'}" stroke="#ffd23f"/><text x="0" y="42" text-anchor="middle" fill="${i==6?'#a8a294':'#ffd23f'}" font-size="13">${i==6?'祝融星：找不到':'祝融星？'}</text>`:''}
    ${i>=7?'<text x="0" y="42" text-anchor="middle" fill="#7fb0e6" font-size="13">水星偏差：已解釋</text>':''}</g></svg></div>`;})(0);};

/* =====================================================================
   9-2 孔恩的範式循環
   ===================================================================== */
css(`.z8-kn .z8-node circle{transition:fill .5s,stroke .5s,r .5s}.z8-kn .z8-node text{transition:fill .5s}`);
const KNS=[
{t:'前範式時期',d:'一門學問成熟之前，各家學派各說各話，連「甚麼問題值得問」都沒有共識。古代曾有多種互相競爭的宇宙模型。',n:0,mdl:0},
{t:'常態科學：托勒密範式',d:'托勒密的地心說成為天文學的範式，持續一千多年。行星沿小圓（本輪）運行，本輪的中心再沿大圓（均輪）繞地球轉，於是畫出一個個小環，解釋了行星的「逆行」。天文學家的工作是<b>解謎</b>：調整參數，令預測更準。',n:1,mdl:1},
{t:'異常',d:'觀測越來越精確，預測與觀測的偏差不斷出現，例如曆法的誤差累積。起初，這些異常被看成可以修補的小問題，修補的方法是再加小圓、再調參數。',n:2,mdl:1},
{t:'危機',d:'修補越來越多，體系越來越複雜，而且各家版本互不一致。哥白尼形容當時的天文學像一頭由不同身體部分拼湊成的怪物。科學家開始懷疑範式本身。',n:3,mdl:2},
{t:'革命：哥白尼',d:'1543 年，哥白尼把太陽放在中心。逆行變成地球「超車」外行星時自然出現的視覺效果。注意：他仍用圓形軌道，預測<b>並不比</b>托勒密準確。選擇它，部分是因為它更和諧、更統一。',n:4,mdl:3},
{t:'新的常態科學',d:'開普勒的橢圓軌道、伽利略的望遠鏡觀測、牛頓的力學，令日心說成為新範式。新一輪的解謎開始，直到某天，新的異常（例如水星軌道）又會出現。',n:1,mdl:4}];
const epi=()=>{let d='';for(let k=0;k<=360;k++){const a=k*Math.PI/180;d+=(k?'L':'M')+(70*Math.cos(a)+26*Math.cos(6*a)).toFixed(1)+','+(70*Math.sin(a)+26*Math.sin(6*a)).toFixed(1)}return d};
AN.z9kuhn=el=>{const ND=[['前範式',null],['常態科學',270],['異常',360],['危機',450],['革命',540]];const EP=epi(),C=[165,165],RR=95;
  const pos=k=>k==0?[48,44]:[C[0]+RR*Math.cos(ND[k][1]*Math.PI/180),C[1]+RR*Math.sin(ND[k][1]*Math.PI/180)];
  stepper(el,'孔恩的科學革命週期：以天文學為例',KNS,(stage,i)=>{const s=KNS[i],R=reduce(),hot=[null,[0,1],[1,2],[2,3],[3,4],[4,1]][i];
    const nodes=ND.map(([t],k)=>{const [x,y]=pos(k),on=k==s.n;return `<g class="z8-node"><circle cx="${x}" cy="${y}" r="${on?40:34}" fill="${on?'#ff7b62':k==0?'#1c1915':'#26221d'}" stroke="${on?'#ffd0c4':'#4a463e'}" stroke-width="2" ${k==0&&!on?'stroke-dasharray="4 4"':''}/><text x="${x}" y="${y+5}" text-anchor="middle" fill="${on?'#fff':'#d6d0c3'}" font-size="${t.length>3?13:14}" font-weight="700">${t}</text></g>`}).join('');
    const isHot=(a,b)=>hot&&hot[0]==a&&hot[1]==b;
    const arcs=[[1,2],[2,3],[3,4],[4,1]].map(([a,b])=>{const a1=ND[a][1]*Math.PI/180+.46,b1=(ND[b][1]+(b<a?360:0))*Math.PI/180-.46,x1=C[0]+RR*Math.cos(a1),y1=C[1]+RR*Math.sin(a1),x2=C[0]+RR*Math.cos(b1),y2=C[1]+RR*Math.sin(b1),h=isHot(a,b);
      return `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${RR},${RR} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${h?'#ffd23f':'#4a463e'}" stroke-width="${h?3.5:2}" marker-end="url(#z8-ah5${h?'h':''})"/>`}).join('')
      +`<path d="M78,56 L122,66" stroke="${isHot(0,1)?'#ffd23f':'#4a463e'}" stroke-width="${isHot(0,1)?3.5:2}" marker-end="url(#z8-ah5${isHot(0,1)?'h':''})"/>`
      +(i==5?`<text x="${C[0]}" y="${C[1]+5}" text-anchor="middle" fill="#ffd23f" font-size="13.5">循環再始</text>`:`<text x="${C[0]}" y="${C[1]+5}" text-anchor="middle" fill="#6a655b" font-size="13">科學的週期</text>`);
    let mdl='';const cx=480,cy=160;
    if(s.mdl==0)mdl=[[-60,-40,'水'],[50,-50,'火'],[-40,50,'數'],[60,40,'原子']].map(([x,y,t])=>`<g><circle cx="${cx+x}" cy="${cy+y}" r="26" fill="#26221d" stroke="#6a655b" stroke-dasharray="3 3"/><text x="${cx+x}" y="${cy+y+5}" text-anchor="middle" fill="#a8a294" font-size="14">${t}</text></g>`).join('')+`<text x="${cx}" y="${cy+5}" text-anchor="middle" fill="#d6d0c3" font-size="14">各說各話</text>`;
    if(s.mdl==1||s.mdl==2)mdl=`<g transform="translate(${cx},${cy})"><path d="${EP}" fill="none" stroke="#7fb0e6" stroke-width="1.4" opacity=".55"/><circle r="70" fill="none" stroke="#4a463e" stroke-dasharray="3 4"/>${s.mdl==2?[[30,10,20],[-22,30,16],[14,-36,24],[-40,-12,12],[44,-30,14]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ff7b62" stroke-width="1.2" opacity=".7"/>`).join(''):''}<circle r="13" fill="#2f5d8a"/><text y="34" text-anchor="middle" fill="#a9c6ec" font-size="13">地球</text><circle r="6" fill="#ffd23f">${R?'':`<animateMotion dur="9s" repeatCount="indefinite" path="${EP}"/>`}</circle></g>`;
    if(s.mdl>=3)mdl=`<g transform="translate(${cx},${cy})">${s.mdl==4?'<ellipse rx="44" ry="38" cx="6" fill="none" stroke="#4a463e"/><ellipse rx="92" ry="78" cx="14" fill="none" stroke="#4a463e"/>':'<circle r="44" fill="none" stroke="#4a463e"/><circle r="88" fill="none" stroke="#4a463e"/>'}<circle r="15" fill="#ffd23f"/><text y="5" text-anchor="middle" fill="#14120f" font-size="12.5" font-weight="700">日</text>
      <g>${R?'':'<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite"/>'}<circle cx="44" r="7" fill="#2f5d8a"/></g><g>${R?'':'<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="15s" repeatCount="indefinite"/>'}<circle cx="${s.mdl==4?-78:-88}" r="6" fill="#ff7b62"/></g></g><text x="${cx}" y="${cy+112}" text-anchor="middle" fill="#a8a294" font-size="13">${s.mdl==4?'開普勒：橢圓軌道':'哥白尼：太陽居中，仍用圓'}</text>`;
    stage.innerHTML=`<div class="z8-kn"><svg class="z8-svg" viewBox="0 0 640 300" role="img" aria-label="範式循環圖與天文模型">
     <defs><marker id="z8-ah5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#4a463e"/></marker><marker id="z8-ah5h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#ffd23f"/></marker></defs>
     <rect x="330" y="10" width="300" height="280" rx="12" fill="#14120f"/>${arcs}${nodes}${mdl}</svg></div>`;})(0);};

/* =====================================================================
   9-2 鴨兔圖
   ===================================================================== */
css(`.z8-dk .z8-ov{transition:opacity .7s}.z8-dk .z8-lb{transition:opacity .6s}`);
const DUCK='M62,112 C100,96 160,92 198,110 C232,74 312,84 318,150 C320,160 318,166 314,170 L304,176 L314,182 C312,232 262,256 222,246 C202,240 192,222 196,196 C160,182 110,174 70,170 C54,168 54,154 70,152 C120,152 168,156 200,160 C166,140 110,132 72,128 C56,126 54,114 62,112Z';
AN.z9duck=el=>{let v=0,stopA=null;
  el.innerHTML=head('互動','格式塔轉換：同一組線條')+`<div class="z8-dk"><svg class="z8-svg" viewBox="0 0 400 300" role="img" aria-label="鴨兔雙關圖" style="max-width:560px;margin:0 auto;background:#f2eee4">
   <g class="z8-ov" data-v="1"><path d="M0,262 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 V300 H0Z" fill="#b9d3e6"/><path d="M20,278 q14,-6 28,0 M120,284 q14,-6 28,0 M260,280 q14,-6 28,0" stroke="#7fa3c0" stroke-width="2" fill="none"/></g>
   <g class="z8-ov" data-v="2"><path d="M0,268 Q200,250 400,268 V300 H0Z" fill="#b8cf9a"/>${[30,80,330,370].map(x=>`<path d="M${x},270 l-4,-16 M${x},270 l2,-18 M${x},270 l7,-14" stroke="#6f8f4a" stroke-width="2.5" stroke-linecap="round"/>`).join('')}</g>
   <path class="z8-ov" data-v="1" d="M62,112 C100,96 160,92 198,110 L200,160 C166,140 110,132 72,128 C56,126 54,114 62,112Z M200,160 C168,156 120,152 70,152 C54,154 54,168 70,170 C110,174 160,182 196,196Z" fill="#f0b25a" opacity=".55"/>
   <g class="z8-ov" data-v="2"><path d="M80,120 C120,110 160,110 192,122 M80,161 C120,162 160,166 194,178" stroke="#e8a0a8" stroke-width="7" stroke-linecap="round" fill="none" opacity=".7"/><circle cx="316" cy="160" r="5" fill="#d9707d"/></g>
   <path d="${DUCK}" fill="none" stroke="#14120f" stroke-width="4.5" stroke-linejoin="round"/>
   <circle cx="232" cy="134" r="7.5" fill="#14120f"/><circle cx="234.5" cy="131.5" r="2.2" fill="#f2eee4"/>
   <g class="z8-lb" data-v="1"><text x="112" y="82" fill="#8a4b10" font-size="16" font-weight="700">鴨嘴</text><path d="M128,88 L120,118" stroke="#8a4b10" stroke-width="1.5"/><text x="330" y="214" fill="#8a4b10" font-size="14">後腦</text><text x="20" y="34" fill="#14120f" font-size="17" font-weight="700">← 一隻鴨，望向左</text></g>
   <g class="z8-lb" data-v="2"><text x="96" y="82" fill="#8c2f3c" font-size="16" font-weight="700">耳朵</text><path d="M112,88 L118,112" stroke="#8c2f3c" stroke-width="1.5"/><text x="328" y="200" fill="#8c2f3c" font-size="14">嘴</text><path d="M330,190 L316,180" stroke="#8c2f3c" stroke-width="1.5"/><text x="230" y="34" fill="#14120f" font-size="17" font-weight="700">一隻兔，望向右 →</text></g>
  </svg></div>
  <div class="z8-ctl"><button class="an-b" data-v="1">看成鴨</button><button class="an-b" data-v="2">看成兔</button><button class="an-b" data-v="0">只看線條</button><button class="an-b p" data-v="a">自動切換</button></div><div class="z8-cap" aria-live="polite"></div>`;
  const stop=()=>{if(stopA){stopA();stopA=null}const b=el.querySelector('[data-v="a"]');b.textContent='自動切換';b.classList.remove('on')};
  const draw=()=>{el.querySelectorAll('.z8-ov,.z8-lb').forEach(g=>g.style.opacity=+g.dataset.v==v?1:0);
    el.querySelectorAll('.z8-ctl [data-v]').forEach(b=>{if(b.dataset.v!='a')b.classList.toggle('on',+b.dataset.v==v)});
    el.querySelector('.z8-cap').innerHTML=v==0?'<p>這是同一組黑色線條。在三個模式中，<b>黑線一點都沒有改變</b>，改變的只是周圍的提示和你組織線條的方式。試試不靠提示，自己在腦中切換。</p>'
      :v==1?'<p>左邊的兩片是鴨嘴，右邊的小凹位只是後腦的形狀。下面的水波令「鴨」的讀法更自然：<b>背景（理論）影響你看到甚麼</b>。</p>'
      :'<p>同樣的兩片，現在是向後豎起的耳朵；右邊的小凹位變成了兔子的嘴。草地令「兔」的讀法更自然。孔恩說，範式轉移後的科學家就像這樣：面對同樣的數據，卻「看見」不同的東西。不同的是，科學家<b>不能隨意切換回去</b>，而且通常需要很長時間才轉得過來。</p>'};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b||!b.closest('.z8-ctl'))return;
    if(b.dataset.v=='a'){if(stopA){stop();return}b.textContent='停止';b.classList.add('on');v=v==1?2:1;draw();stopA=tick(el,()=>{v=v==1?2:1;draw()},reduce()?4000:2600);return}
    stop();v=+b.dataset.v;draw()});
  draw();};

/* =====================================================================
   9-3 科學理論的墓地
   ===================================================================== */
css(`.z8-gy-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(186px,1fr));gap:10px;margin-top:12px}
.z8-gc{perspective:1000px;border:0;padding:0;background:none;color:inherit;text-align:start;font:inherit;cursor:pointer;min-height:44px}
.z8-gi{display:grid;transition:transform .7s cubic-bezier(.45,0,.25,1);transform-style:preserve-3d}
.z8-gc[aria-pressed="true"] .z8-gi{transform:rotateY(180deg)}
.z8-gf,.z8-gb{grid-area:1/1;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.55}
.z8-gf{background:#f2eee4;color:#14120f;border-top:6px solid var(--c)}.z8-gf b{display:block;font:700 19px "Noto Serif TC",serif}.z8-gf small{display:block;color:#6a655b;margin-bottom:6px}
.z8-gb{background:#26221d;color:#d6d0c3;transform:rotateY(180deg);border:1px solid #4a463e}.z8-gb b{color:#ff9b86}
.z8-gb .z8-sv{display:none;margin-top:6px;padding-top:6px;border-top:1px dashed #4a463e}.z8-gy.str .z8-gb .z8-sv{display:block}.z8-gb .z8-sv b{color:#7fd49a}
.z8-gy.str [data-g="str"]{background:#1d7a46!important;color:#fff!important}
.z8-gc:focus-visible{outline:3px solid #ffd23f;outline-offset:3px;border-radius:14px}
.z8-gy .z8-tl rect{transition:opacity .4s,stroke .4s}
@media (prefers-reduced-motion:reduce){.z8-gi{transition:none}}`);
const GY=[
{n:'天球說',y:'約前 350 – 1600 年代',a:-350,b:1610,c:'#7fb0e6',s:'行星與恆星鑲嵌在同心的透明球殼上運行；配合托勒密模型，可長期預測天象。',r:'第谷發現 1577 年的彗星穿過「天球」所在的區域；開普勒與牛頓的力學令天球變得多餘。',k:'天體運動的週期與幾何規律。'},
{n:'體液說',y:'約前 400 – 1800 年代',a:-400,b:1850,c:'#c79bf2',s:'健康取決於血液、黏液、黃膽汁、黑膽汁的平衡；統治西方醫學約二千年。',r:'十九世紀的細胞病理學與細菌致病說。',k:'重視觀察病程、疾病與身體內部失衡有關的一般想法。'},
{n:'自然發生說',y:'古代 – 1860 年代',a:-350,b:1862,c:'#8aa36f',s:'生命可從腐肉、泥土等無生命物質中產生，似乎解釋了腐肉生蛆等日常觀察。',r:'雷迪以紗布蓋肉的實驗（1668）；巴斯德的鵝頸瓶實驗（1860 年代）。',k:'微生物無處不在這個觀察本身。'},
{n:'燃素說',y:'約 1700 – 1780 年代',a:1700,b:1790,c:'#ff7b62',s:'可燃物含有「燃素」，燃燒時釋放出來；統一解釋燃燒、金屬鍛燒和呼吸。',r:'拉瓦錫的氧化理論：燃燒是與氧結合，而非釋放燃素。',k:'燃燒、鍛燒、呼吸屬於同一類化學過程（今天稱為氧化）。'},
{n:'熱質說',y:'約 1780 – 1850 年代',a:1780,b:1850,c:'#ffd23f',s:'熱是一種看不見、會由熱處流向冷處的流體；卡諾用它分析蒸汽機，得出至今仍有效的結論。',r:'焦耳等人的實驗顯示功能轉化為熱；熱是分子運動的表現。',k:'熱由高溫流向低溫、熱機效率取決於溫差等數學關係。'},
{n:'光以太',y:'約 1818 – 1905 年',a:1818,b:1905,c:'#a9c6ec',s:'光是在「以太」中傳播的波；菲涅耳的理論預測圓盤陰影中央有亮點，後來真被觀察到。',r:'邁克遜–莫雷實驗（1887）探測不到以太；狹義相對論（1905）令以太變得多餘。',k:'菲涅耳描述光的反射與折射的方程，原封不動地保留在馬克士威的電磁理論中。'}];
AN.z9graveyard=el=>{const xs=y=>y<1500?40+(y+450)/1950*150:190+(y-1500)/530*420;
  el.innerHTML=head('互動','科學理論的墓地：曾經成功，後來被拋棄')+`<div class="z8-gy"><svg class="z8-svg z8-tl" viewBox="0 0 640 236" role="img" aria-label="被淘汰理論的時間線"></svg>
   <div class="z8-ctl"><button class="an-b" data-g="str" style="border-color:#7fd49a;color:#7fd49a">以結構實在論的眼光：哪些部分倖存？</button><button class="an-b" data-g="all">全部翻轉</button></div>
   <div class="z8-gy-g">${GY.map((g,k)=>`<button class="z8-gc" data-k="${k}" aria-pressed="false" aria-label="${g.n}：點擊翻轉"><div class="z8-gi"><div class="z8-gf" style="--c:${g.c}"><b>${g.n}</b><small>${g.y}</small><span>當年的成功：${g.s}</span></div><div class="z8-gb"><b style="color:${g.c};font:700 16px 'Noto Serif TC',serif">${g.n}</b><br><b>被甚麼取代？</b><br>${g.r}<div class="z8-sv"><b>倖存的部分：</b>${g.k}</div></div></div></button>`).join('')}
    <button class="z8-gc" data-k="6" aria-pressed="false" aria-label="今天的理論：點擊翻轉"><div class="z8-gi"><div class="z8-gf" style="--c:#f2eee4;background:#3a362f;color:#f2eee4"><b>今天的理論？</b><small style="color:#a8a294">標準模型、廣義相對論、演化論……</small><span>它們極其成功。但上面每一個理論，在當年也同樣成功。</span></div><div class="z8-gb"><b>悲觀歸納：</b>它們很可能也會走進墓地。<br><b style="color:#7fd49a">實在論者：</b>今天的理論更成熟；即使被取代，負責成功的部分（如數學結構、可操控的實體）也會倖存。</div></div></button></div>
   <div class="z8-cap" aria-live="polite"><p>點擊卡片翻轉，看看每個理論被甚麼取代。上方時間線顯示它們各自「在位」多久，有些統治了上千年。然後按綠色按鈕，從<b>結構實在論</b>的角度看：被拋棄的是對「事物是甚麼」的描述，而負責預測成功的數學關係，往往留了下來。</p></div></div>`;
  const tl=el.querySelector('.z8-tl'),gy=el.querySelector('.z8-gy');
  const drawTL=()=>{const on=[...el.querySelectorAll('.z8-gc')].map(b=>b.getAttribute('aria-pressed')=='true');
    tl.innerHTML=`<line x1="40" x2="610" y1="206" y2="206" stroke="#6a655b"/>${[[-400,'前400'],[0,'0'],[1000,'1000'],[1500,'1500'],[1700,'1700'],[1800,'1800'],[1900,'1900'],[2025,'今天']].map(([y,t])=>`<line x1="${xs(y)}" x2="${xs(y)}" y1="202" y2="210" stroke="#6a655b"/><text x="${xs(y)}" y="228" text-anchor="middle" fill="#a8a294" font-size="13">${t}</text>`).join('')}
     <line x1="190" x2="190" y1="10" y2="206" stroke="#3a362f" stroke-dasharray="2 4"/><text x="186" y="20" text-anchor="end" fill="#6a655b" font-size="13">時間軸壓縮</text>
     ${GY.map((g,k)=>{const y=34+k*28;return `<rect x="${xs(g.a)}" y="${y}" width="${xs(g.b)-xs(g.a)}" height="18" rx="9" fill="${g.c}" opacity="${on[k]?1:.55}" stroke="${on[k]?'#fff':'none'}" stroke-width="2"/><text x="${xs(g.b)+6>520?xs(g.a)-6:xs(g.b)+6}" y="${y+14}" text-anchor="${xs(g.b)+6>520?'end':'start'}" fill="#f2eee4" font-size="13">${g.n}</text><path d="M${xs(g.b)},${y-2} l0,22" stroke="#ff7b62" stroke-width="2"/>`}).join('')}`};
  el.addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(g){if(g.dataset.g=='str'){gy.classList.toggle('str');g.classList.toggle('on',gy.classList.contains('str'));if(gy.classList.contains('str'))el.querySelectorAll('.z8-gc').forEach(b=>b.setAttribute('aria-pressed','true'))}
      else{const any=[...el.querySelectorAll('.z8-gc')].some(b=>b.getAttribute('aria-pressed')=='false');el.querySelectorAll('.z8-gc').forEach(b=>b.setAttribute('aria-pressed',any?'true':'false'))}drawTL();return}
    const c=e.target.closest('.z8-gc');if(!c)return;c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')=='true'?'false':'true');drawTL()});
  drawTL();};

/* =====================================================================
   你來對話（t8_）：引擎 window.ANIM_ENGINES.talk（data/talk.js）
   ===================================================================== */
const TK=(name,lid,si,cfg)=>{AN[name]=el=>{if(E.talk)E.talk(cfg)(el);else el.remove()};at(lid,si,name)};

TK('t8_zeno','l8-1',2,{title:'你來辯論：阿基里斯追得上烏龜嗎？',boardTitle:'你承認了甚麼',you:'你（雅典的年輕人）',
intro:'（改編對話）公元前五世紀的雅典，芝諾剛向眾人讀完他的論證。你不服氣，上前和他辯論。注意每一步你「承認」了甚麼。',
cast:{z:{n:'芝諾',id:'zeno'}},start:'a',nodes:{
a:{w:'z',t:'年輕人，你在搖頭。那麼請告訴我：阿基里斯要追上烏龜，是否必須先到達烏龜出發的地方？',choices:[
 {t:'當然要。但他跑得快，很快就到。',go:'b1',b:[{id:'p1',t:'承認：必須先到達烏龜剛才的位置'}],tag:'good'},
 {t:'我不跟你玩文字遊戲。你看，我站起來走幾步，運動就證明了。',go:'b2',b:[{id:'p0',t:'「走一走就證明了」'}],tag:'weak'},
 {t:'空間不是可以無限分下去的，總有最小的一步。',go:'b3',b:[{id:'pb',t:'主張：空間和時間不能無限分割'}],tag:'bold'}]},
b2:{w:'z',t:'你走了幾步，我看見了。我從沒說你「看起來」不動。我問的是：我的推理錯在哪一步？如果你說不出，你只是用眼睛反駁理性，就像用拳頭回答算術題。',b:[{id:'p0',s:'broken',why:'芝諾挑戰的是推理，不是經驗'}],next:'a2'},
a2:{w:'z',t:'所以，回到問題：他是否必須先到達烏龜出發的地方？',choices:[
 {t:'……是的，必須。',go:'b1',b:[{id:'p1',t:'承認：必須先到達烏龜剛才的位置'}],tag:'good'},
 {t:'不，我認為空間不能無限分割。',go:'b3',b:[{id:'pb',t:'主張：空間和時間不能無限分割'}],tag:'bold'}]},
b1:{w:'z',t:'好。當他到了那裏，烏龜已經往前爬了一點；他又要到達那一點，烏龜又前進了一點。這樣的「追趕點」有多少個？',choices:[
 {t:'無窮多個。',go:'c1',b:[{id:'p2',t:'承認：追趕點有無窮多個'}],tag:'good'},
 {t:'很多，但總有限，到某一步烏龜就追上了……我是說被追上了。',go:'c2',tag:'weak'}]},
c2:{w:'z',t:'是哪一步？每次阿基里斯到達烏龜剛才的位置，烏龜總已向前，哪怕只是一髮之差。你能說出哪一步之後再沒有「下一步」嗎？',choices:[
 {t:'說不出。好吧，無窮多個。',go:'c1',b:[{id:'p2',t:'承認：追趕點有無窮多個'}],tag:'good'}]},
c1:{w:'z',t:'那麼，完成無窮多件事，要不要無窮的時間？',choices:[
 {t:'不需要。每段越來越短，時間也越來越短：1/2 + 1/4 + 1/8 + …… 加起來只是 1。',go:'d1',b:[{id:'p3',t:'回應：無窮多段的時間加起來可以有限',s:'good',why:'收斂級數'}],tag:'good'},
 {t:'要的……所以他真的追不上？',go:'d2',b:[{id:'p3',t:'接受：無窮多步需要無窮時間'}],tag:'weak'}]},
d2:{w:'z',t:'正是！你已經承認了我的結論：運動是不可能的，我的老師巴門尼德說得對。',next:'d2n'},
d2n:{w:'_',t:'（芝諾得意地笑了。但你仍然不安：你明明見過快的追上慢的。）',choices:[
 {t:'等等，我收回。為甚麼無窮多段一定要無窮時間？每段所需的時間也在縮短。',go:'d1',b:[{id:'p3',s:'broken',t:'收回：無窮多步不一定需要無窮時間',why:'這正是芝諾的隱藏前提'}],tag:'good'},
 {t:'我接受：運動是錯覺。',go:'endA',tag:'weak'}]},
endA:{w:'z',t:'很好。歡迎加入埃利亞學派。由今天起，請不要再輕信你的眼睛。',end:true,sum:'<p>你接受了芝諾的結論。這是歷史上真實存在過的立場（巴門尼德學派）。但留意你在哪一步讓步：你接受了「無窮多步必須無窮時間」。這個隱藏前提，正是數學回應所攻擊的地方。重新開始，試試在那一步反擊。</p>'},
d1:{w:'z',t:'加起來是 1？你把無窮多個數加完了嗎？「加完」一個沒有最後一項的序列，是甚麼意思？',choices:[
 {t:'我不需要逐項加完。「總和」的意思是：部分和越來越接近、而且可以任意接近的那個數。',go:'e1',b:[{id:'p4',t:'總和＝部分和的極限',s:'good'}],tag:'good'},
 {t:'你說得對，「加完」無窮是說不通的。',go:'e2',tag:'weak'}]},
e2:{w:'z',t:'那麼你的數字 1 從何而來？你說了一個漂亮的數，卻沒有說明阿基里斯怎樣做完無窮多件事。',choices:[
 {t:'我換個說法：總和是極限，不需要「逐項加完」。',go:'e1',b:[{id:'p4',t:'總和＝部分和的極限',s:'good'}],tag:'good'},
 {t:'也許空間根本不能無限分割。',go:'b3',b:[{id:'pb',t:'主張：空間和時間不能無限分割'}],tag:'bold'}]},
e1:{w:'z',t:'好一個定義。就算你的算術成立，阿基里斯在跑的時候，真的一件接一件地完成了無窮多次「到達」嗎？',choices:[
 {t:'不是。那些分段是你事後在一段連續的跑步上劃的線，他只做了一件事：跑完一段有限的路。',go:'f1',b:[{id:'p5',t:'分段只是描述，運動是連續的一件事',s:'good'}],tag:'good'},
 {t:'是的，他完成了無窮多件事。這有甚麼問題？',go:'f2',b:[{id:'p5',t:'承認：阿基里斯完成了無窮多個步驟（超級任務）'}],tag:'bold'}]},
f2:{w:'z',t:'那麼想像一個僕人：他把一顆石子放在左手，半刻後換到右手，再過四分之一刻換回左手……一刻終了時，石子在哪一隻手？如果無窮多件事真能做完，你應該答得出。',choices:[
 {t:'答不出。所以「做完無窮多件事」的確留下了問題，算術沒有完全回答你。',go:'endB',tag:'good'},
 {t:'答案沒有被前面的步驟決定；這只說明故事沒有說完，不表示有矛盾。',go:'endC',tag:'bold'}]},
f1:{w:'z',t:'一件事……可是你說的「一段連續的路」，能不能分成一半，再一半？',choices:[
 {t:'可以分。但「可以分」不等於阿基里斯必須先逐一做完每一分。',go:'endC',tag:'good'},
 {t:'……也許其實不能無限分。',go:'b3',b:[{id:'pb',t:'主張：空間和時間不能無限分割'}],tag:'bold'}]},
b3:{w:'z',t:'有趣。那麼假設時間和空間都由最小、不可再分的單位組成。在一個最小的時間單位裏，飛行的箭有沒有移動？',choices:[
 {t:'沒有。它在下一個單位直接出現在下一格。',go:'g1',tag:'bold'},
 {t:'它移動了半格。',go:'g2',tag:'weak'}]},
g2:{w:'z',t:'半格？你剛才說格子不可再分，那「半格」從何而來？',b:[{id:'pb',s:'broken',why:'「半格」與「不可再分」矛盾'}],choices:[
 {t:'……我自相矛盾了。那就是：它在一個單位裏不移動，下一個單位跳到下一格。',go:'g1',b:[{id:'pb',s:'',t:'主張：空間和時間不能無限分割'}],tag:'bold'}]},
g1:{w:'z',t:'那麼箭在每一個時刻都靜止，只是一格一格地「跳」。運動成了一連串靜止的畫面。這不正是我的飛矢論證嗎？你為了逃離阿基里斯，掉進了飛矢。',choices:[
 {t:'也許世界真是這樣：運動由一連串位置組成，但這不等於運動不存在。',go:'endD',tag:'bold'},
 {t:'我還是回到無限可分，用極限回答你。',go:'d1',tag:'good'}]},
endB:{w:'z',t:'你是個誠實的對手。你的算術解決了我的計算，卻留下了我的問題。',end:true,sum:'<p>你走了最常見、也最嚴謹的路：用收斂級數拆掉「無窮多步需要無窮時間」這個隱藏前提，然後誠實地承認還留下「超級任務」的問題（石子的故事是本站仿湯姆森燈改編的版本）。這大致是今天許多哲學家的立場。</p>'},
endC:{w:'z',t:'你把運動看成一件連續的事，而不是一串動作。我猜，將來會有人喜歡你的說法。',end:true,sum:'<p>你的回應接近亞里士多德：無限可分只是「潛在」的，阿基里斯並不需要逐一完成無窮多件事；線也不是由點堆成的。這避開了超級任務的難題，代價是要說清楚「潛在的無限」和「實在的無限」有何分別。</p>'},
endD:{w:'z',t:'那你就要告訴我，一連串不動的位置，怎樣就成了「動」。這個問題，留給你回家想吧。',end:true,sum:'<p>你選擇否定無限可分。這是一條認真的路（今天物理學中也有最小長度的猜想，但未有定論）。可是正如芝諾指出，它令飛矢悖論重新出現：運動被拆成一連串靜止的「格」，你還要說明這為何仍算真正的運動。</p>'}}});

TK('t8_liar','l8-2',1,{title:'你來討論：「這句話是假的」',boardTitle:'方案與下場',you:'你（劍橋的學生）',
intro:'（改編對話）1902 年前後，羅素正為一個矛盾苦惱。你在他的書房裏，和他一起想辦法。',
cast:{r:{n:'羅素',id:'russell'}},start:'a',nodes:{
a:{w:'r',t:'試試這句：「這句話是假的。」它是真是假？',choices:[
 {t:'是真的。',go:'b1',tag:'good'},{t:'是假的。',go:'b2',tag:'good'},
 {t:'它根本沒有意義，不用理它。',go:'b3',b:[{id:'s',t:'方案：說它無意義，禁止自我指涉'}],tag:'bold'}]},
b1:{w:'r',t:'若是真的，它所說的就成立；它說自己是假的，所以它是假的。',b:[{id:'v',t:'假設為真 → 推出假',s:'broken'}],next:'b12'},
b2:{w:'r',t:'若是假的，「這句話是假的」就不成立，即它不是假的，所以它是真的。',b:[{id:'v',t:'假設為假 → 推出真',s:'broken'}],next:'b12'},
b12:{w:'r',t:'兩個答案都站不住。你打算怎樣處理？',choices:[
 {t:'那就說它既不真也不假。',go:'c1',b:[{id:'s',t:'方案：真值空缺（不真不假）'}],tag:'bold'},
 {t:'問題出在自我指涉：一句話不應該談論自己。',go:'b3',b:[{id:'s',t:'方案：禁止自我指涉'}],tag:'good'},
 {t:'也許它真的既真又假。',go:'c3',b:[{id:'s',t:'方案：既真又假'}],tag:'bold'}]},
c1:{w:'r',t:'好。那麼考慮另一句：「這句話不是真的。」如果它不真不假，它就「不是真的」，而這正是它所說的，所以它是真的。',b:[{id:'s',s:'broken',why:'強化的說謊者句子：「這句話不是真的」'}],choices:[
 {t:'又繞回來了……也許問題出在自我指涉本身。',go:'b3',b:[{id:'s2',t:'方案：禁止自我指涉'}],tag:'good'},
 {t:'那我乾脆接受：有些矛盾是真的。',go:'c3',b:[{id:'s2',t:'方案：既真又假'}],tag:'bold'}]},
c3:{w:'r',t:'大膽！可是在我們的邏輯裏，從一個矛盾可以推出任何結論，連「我是教宗」也推得出。你要為此修改整套邏輯嗎？',choices:[
 {t:'要。我寧願修改邏輯，也不假裝矛盾不存在。',go:'endDi',tag:'bold'},
 {t:'代價太大了，我收回。也許問題在自我指涉。',go:'b3',tag:'good'}]},
endDi:{w:'r',t:'那你比我激進得多。我寧可修改我們說話的規則，也不願動邏輯本身。',end:true,sum:'<p>你走向「雙面真理論」：承認某些矛盾為真，並改用不會「爆炸」的次協調邏輯。羅素不會接受；但二十世紀後期確有邏輯學家（例如普里斯特）認真發展這條路，它至今仍是嚴肅的選項。</p>'},
b3:{w:'r',t:'禁止一切自我指涉？那麼「本句用中文寫成」也談論它自己，它卻平平無奇，而且是真的。你要把它也禁掉嗎？',choices:[
 {t:'不。問題不在自我指涉本身，而在一句話談論自己的「真假」。',go:'d1',b:[{id:'s3',t:'修正：問題在於句子談論自己的真假',s:'good'}],tag:'good'},
 {t:'要禁就一起禁，寧枉毋縱。',go:'d2',b:[{id:'s3',t:'一律禁止自我指涉',s:'broken',why:'會誤殺大量無害、甚至數學上需要的句子'}],tag:'weak'}]},
d2:{w:'r',t:'那你會誤殺很多無辜的句子。更糟的是，我在集合論中找到了同一個怪物，那裏根本沒有「句子」，只有集合。',next:'e0'},
d1:{w:'r',t:'很接近我的想法。但讓我告訴你一件更糟的事：同一個結構，我在集合論中也找到了。',next:'e0'},
e0:{w:'r',t:'考慮所有「不屬於自身」的集合所組成的集合 R。R 屬於它自己嗎？',choices:[
 {t:'如果屬於，就不符合條件，所以不屬於；如果不屬於，就符合條件，所以屬於……又是一樣！',go:'e1',b:[{id:'r',t:'羅素悖論：R 屬於自身，若且唯若 R 不屬於自身',s:'broken'}],tag:'good'},
 {t:'那就說 R 不存在，像那個不可能的理髮師一樣。',go:'e2',tag:'bold'}]},
e2:{w:'r',t:'對理髮師可以這樣說。但在弗雷格的系統裏，任何條件都決定一個集合，R 不能不存在。所以我必須寫信告訴他：他的地基有裂縫。',b:[{id:'r',t:'羅素悖論：R 在弗雷格系統中必須存在',s:'broken'}],next:'e3'},
e1:{w:'r',t:'正是。而弗雷格的系統假設任何條件都決定一個集合，於是 R 必須存在。他的整個算術基礎都受到威脅。',next:'e3'},
e3:{w:'r',t:'所以，我們該修補哪裏？',choices:[
 {t:'把東西分層：一個集合只能包含較低層的東西；談論一句話的真假，也要站高一層。',go:'endT',b:[{id:'fix',t:'分層（類型論、語言層級）',s:'good'}],tag:'good'},
 {t:'限制造集合的規則：只能從已有的集合中挑出子集，不能憑任何條件憑空造出集合。',go:'endZ',b:[{id:'fix',t:'限制集合構造（公理化集合論）',s:'good'}],tag:'bold'}]},
endT:{w:'r',t:'這正是我在構想的類型論。很笨重，但至少不會自相矛盾。',end:true,sum:'<p>你選了分層：在集合論中是羅素的類型論，在語言中則接近後來塔斯基的對象語言／元語言之分。悖論因此無從說出；代價是日常的「真」字被拆成無數層。</p>'},
endZ:{w:'r',t:'你這個想法比我的類型論輕巧。也許數學家會走這條路。',end:true,sum:'<p>你選了限制集合構造，這大致是後來策梅洛等人發展的公理化集合論（今天標準的 ZFC）。它擋住了 R；但語言中的說謊者句子仍需另外處理，例如塔斯基的語言層級。</p>'}}});

TK('t8_heap','l8-3',3,{title:'你來回答：一粒一粒地問下去',boardTitle:'你的立場',you:'你',
intro:'（改編對話）相傳是古希臘的歐布里德最先提出沙堆悖論。他捧著一堆沙走來，要一粒一粒地問你。',
cast:{eu:{n:'歐布里德',c:'#6a4c93'}},start:'a',nodes:{
a:{w:'eu',t:'一萬粒沙，是一堆沙嗎？',choices:[
 {t:'當然是。',go:'b',b:[{id:'p1',t:'一萬粒是沙堆',s:'good'}],tag:'good'},
 {t:'先要定義「沙堆」，我才答你。',go:'a1',tag:'bold'}]},
a1:{w:'eu',t:'好，你來定義。請給我一個精確的數字：多少粒以上才算沙堆？',choices:[
 {t:'我說不出精確數字。但一萬粒肯定是。',go:'b',b:[{id:'p1',t:'一萬粒是沙堆',s:'good'}],tag:'good'},
 {t:'一千粒以上就是。',go:'fix',b:[{id:'th',t:'規定：一千粒以上是沙堆'}],tag:'bold'}]},
fix:{w:'eu',t:'那麼九百九十九粒不是沙堆，一千粒卻是？一粒沙竟有這樣大的力量？',choices:[
 {t:'我承認這很武斷……但總得有一條界線。',go:'cE',tag:'bold'},
 {t:'你說得對，我收回這個規定。一萬粒肯定是沙堆，這就夠了。',go:'b',b:[{id:'th',s:'broken',why:'武斷的規定'},{id:'p1',t:'一萬粒是沙堆',s:'good'}],tag:'good'}]},
b:{w:'eu',t:'拿走一粒，還是沙堆嗎？',choices:[
 {t:'是。一粒沙不會造成分別。',go:'c',b:[{id:'p2',t:'任何沙堆少一粒仍是沙堆'}],tag:'good'},
 {t:'也許會。誰知道哪一粒是關鍵？',go:'cE',tag:'bold'}]},
c:{w:'eu',t:'我繼續拿……九千九百九十九、九千九百九十八……一千……一百……只剩一粒。它還是沙堆嗎？',choices:[
 {t:'當然不是！',go:'d',tag:'good'},
 {t:'……按我剛才的說法，好像是。',go:'dX',tag:'weak'}]},
dX:{w:'eu',t:'恭喜你，你相信一粒沙是沙堆。那麼零粒呢？',choices:[
 {t:'好吧，太荒謬了，我剛才必定有一步錯了。',go:'d',tag:'good'},
 {t:'零粒也是。詞語本來就沒有界線，甚麼都可以叫沙堆。',go:'endN',tag:'bold'}]},
endN:{w:'eu',t:'那「沙堆」這個詞就沒有排除任何東西，它甚麼也沒有說。',end:true,sum:'<p>你接受了結論（有人稱為對模糊的「虛無主義」回應：模糊詞語根本無法正確地適用）。它保住每一步推理，代價是日常語言大量失效：「禿頭」「高」「老」都成了空話。</p>'},
d:{w:'eu',t:'那麼你剛才那句「少一粒仍是沙堆」就是錯的。於是某處必有一個數字 n：n 粒是沙堆，少一粒就不是。是哪一個 n？',b:[{id:'p2',s:'broken',why:'由此可推出一粒也是沙堆'}],choices:[
 {t:'有這樣的 n，但我們不可能知道它在哪裏。',go:'cE',tag:'good'},
 {t:'沒有單一的 n。在一段邊界地帶裏，「是沙堆」既不真也不假。',go:'s1',tag:'good'},
 {t:'沒有一刀切的 n。它是漸漸地「沒那麼像沙堆」，像顏色漸變。',go:'g1',tag:'good'}]},
cE:{w:'eu',t:'一條確實存在、卻沒有人知道的界線？是誰定下這條界線？',b:[{id:'th',t:'立場：有精確界線，但不可知（認知主義）',s:''}],choices:[
 {t:'沒有人定。詞語的意思由大家怎樣使用來決定，用法的細微差別令界線落在某處，複雜得沒有人能掌握。',go:'e1',tag:'good'},
 {t:'我也不知道誰定的，只是邏輯要求一定有。',go:'e2',tag:'weak'}]},
e2:{w:'eu',t:'那你只是為了保住邏輯，就相信一件你說不出理由的事。',b:[{id:'th',s:'broken',why:'只說「邏輯要求」不足以令人信服'}],choices:[
 {t:'我補充：意思由用法決定，界線雖然不可知，但真實存在。',go:'e1',b:[{id:'th',s:'',t:'立場：有精確界線，但不可知（認知主義）'}],tag:'good'},
 {t:'也許不如說邊界地帶真假未定。',go:'s1',tag:'bold'}]},
e1:{w:'eu',t:'那麼，假如有神告訴你「界線在四千三百七十一粒」，你真會覺得四千三百七十粒那一堆，就不是沙堆？',choices:[
 {t:'會。違反直覺，但這是保住「每句話非真即假」的代價。',go:'endE',tag:'good'},
 {t:'……這太難接受了，我改變主意。',go:'s1',tag:'bold'}]},
endE:{w:'eu',t:'你是我見過最頑固的邏輯守衛。',end:true,sum:'<p>你是一位認知主義者，立場接近當代哲學家威廉遜：每句話非真即假，界線精確卻不可知。好處是古典邏輯完全保留，連高階模糊也只是更高層的無知；代價是要接受一粒沙之差真有分別。</p>'},
s1:{w:'eu',t:'所以「三百粒是沙堆」既不真也不假？那麼「三百粒要麼是沙堆、要麼不是」呢？',b:[{id:'th',t:'立場：邊界地帶真假未定（超賦值）',s:''}],choices:[
 {t:'這句仍然是真的：不論把界線劃在哪裏，它都成立；只是兩邊各自都不是確定的真。',go:'s2',tag:'good'},
 {t:'這句也不真不假。',go:'s3',tag:'bold'}]},
s3:{w:'eu',t:'那你連「是或不是」都放棄了。你的邏輯會比我的沙堆更早崩塌。',choices:[
 {t:'我收回：「要麼是要麼不是」仍然成立，只是兩邊都不是確定的真。',go:'s2',tag:'good'}]},
s2:{w:'eu',t:'好。那麼你的邊界地帶從哪一粒開始？如果它有精確的起點，你只是把一條界線換成兩條。',choices:[
 {t:'邊界地帶的邊界本身也是模糊的……這叫高階模糊，我承認這是難題。',go:'endS',tag:'good'},
 {t:'那麼也許我應該乾脆承認：界線精確，只是不可知。',go:'cE',tag:'bold'}]},
endS:{w:'eu',t:'模糊之上還有模糊。看來我的沙堆比你的理論更有耐性。',end:true,sum:'<p>你採取了超賦值論：邊界地帶的句子真假未定，但「要麼是要麼不是」仍然「超真」。你也誠實地碰上了高階模糊，這是所有反認知主義理論都要面對的問題。</p>'},
g1:{w:'eu',t:'漸變？那麼「三百粒是沙堆」有多真？',b:[{id:'th',t:'立場：真值有程度（模糊邏輯）',s:''}],choices:[
 {t:'大約一半真，0.5。',go:'g2',tag:'good'},
 {t:'說不出確切數字，只知道在 0 和 1 之間。',go:'g3',tag:'bold'}]},
g3:{w:'eu',t:'如果你給不出數字，「有多真」又是甚麼意思？',choices:[{t:'好吧，就說大約 0.5。',go:'g2',tag:'good'}]},
g2:{w:'eu',t:'為甚麼是 0.5 而不是 0.51？你說沒有精確界線，卻給了我一個精確到小數點的數字。',choices:[
 {t:'也許數字本身只是一個近似的模型，不必當真到小數點。',go:'endG',tag:'good'},
 {t:'那我改說：真值不是數字，只是「更真／較不真」的次序。',go:'endG',tag:'bold'}]},
endG:{w:'eu',t:'你用一道斜坡代替了懸崖。只是斜坡上的每一點，仍然要有人來量。',end:true,sum:'<p>你選了程度理論：每拿走一粒，真值就掉一點點，一萬步加起來由 1 掉到 0。它最貼近「漸漸不是沙堆」的直覺；但正如歐布里德追問，精確的真值數字又帶回另一種精確界線。</p>'}}});

TK('t8_newcomb','l8-4',3,{title:'你來選擇：兩位朋友，兩種理性',boardTitle:'論證看板',you:'你（參加者）',
intro:'（改編情境）兩個箱子就在你面前。預測者已經離開房間，錢已經放好。你的兩位朋友各持一方，輪流游說你。',
cast:{ob:{n:'一箱派朋友',c:'#8f2a1c'},tb:{n:'兩箱派朋友',c:'#2f5d8a'}},start:'a',nodes:{
a:{w:'_',t:'A 箱透明，裏面有 1,000 元。B 箱不透明。預測者過去預測了一千人，只錯過幾次。',next:'a1'},
a1:{w:'ob',t:'只拿 B。拿一箱的人幾乎全部帶走一百萬，拿兩箱的人幾乎全部只有一千。數字不會說謊。',next:'a2'},
a2:{w:'tb',t:'但錢已經放好了！不管 B 裏有甚麼，多拿 A 都多 1,000。你現在做甚麼，都改變不了箱子。',next:'a3'},
a3:{w:'_',t:'兩人都看著你。',choices:[
 {t:'一箱。我要像那些富翁一樣。',go:'o1',b:[{id:'c',t:'你的傾向：一箱'}],tag:'bold'},
 {t:'兩箱。我改變不了過去。',go:'t1',b:[{id:'c',t:'你的傾向：兩箱'}],tag:'good'},
 {t:'我想先弄清楚：預測者是怎樣做到這麼準的？',go:'p1',tag:'good'}]},
p1:{w:'tb',t:'沒有人知道。也許他讀懂了你的性格，也許他看過你過去所有的選擇。',next:'p2'},
p2:{w:'ob',t:'重點是：無論他怎樣做到，你是哪一種人，他早已看出。你今天的選擇，正是你是哪一種人的證據。',b:[{id:'e',t:'一箱派：選擇是關於預測的證據'}],choices:[
 {t:'這說服了我：一箱。',go:'o1',b:[{id:'c',t:'你的傾向：一箱'}],tag:'bold'},
 {t:'證據不等於原因。我的選擇顯示甚麼，不會改變箱子裏有甚麼。兩箱。',go:'t1',b:[{id:'c',t:'你的傾向：兩箱'}],tag:'good'}]},
o1:{w:'tb',t:'可是你的選擇不能令一百萬出現在 B 箱。如果裏面已經有一百萬，你白白放棄了 1,000；如果裏面沒有，你只拿到零。',b:[{id:'d',t:'支配原則：每種情況下，兩箱都多 1,000'}],choices:[
 {t:'但按期望效用，一箱約九十九萬，兩箱約一萬。理性就是最大化期望效用。',go:'o2',b:[{id:'eu',t:'期望效用：一箱遠高',s:'good'}],tag:'good'},
 {t:'你說得對……我改拿兩箱。',go:'t1',b:[{id:'c',t:'你的傾向：兩箱'}],tag:'weak'}]},
o2:{w:'tb',t:'你的計算用的是「假如我拿一箱，B 有錢的機率」。但你的拿法不影響 B 的內容。如果按「B 已經有錢」和「B 已經沒錢」的機率去計，兩箱永遠多 1,000。',b:[{id:'cdt',t:'因果決策論：只看選擇會導致甚麼'}],choices:[
 {t:'如果一套理性理論可預見地令人更窮，它對「理性」的理解就有問題。我堅持一箱。',go:'endO',tag:'good'},
 {t:'我明白了，關鍵在於該用哪種機率……這又牽涉到我是否真的在「選擇」。',go:'fw',tag:'bold'}]},
t1:{w:'ob',t:'好吧，那請看看：過去拿兩箱的人，幾乎都只帶走一千元。你那麼理性，為甚麼不富有？',choices:[
 {t:'因為預測者獎勵某種性格。世界獎勵這種性格，不代表那個選擇本身理性。',go:'t2',b:[{id:'cdt',t:'回應：預測者獎勵的是性格，不是選擇的理性',s:'good'}],tag:'good'},
 {t:'……也許我應該拿一箱。',go:'o1',b:[{id:'c',t:'你的傾向：一箱'}],tag:'weak'}]},
t2:{w:'ob',t:'那麼，如果你昨晚就能決定「做一個會拿一箱的人」，你會這樣做嗎？',choices:[
 {t:'會。昨晚改變性格會影響預測；但今天的選擇已經影響不到了。',go:'endT',b:[{id:'pre',t:'區分：事前培養性格 vs 當下的選擇',s:'good'}],tag:'good'},
 {t:'如果昨晚應做一箱的人，今天卻拿兩箱，我豈不是前後不一致？',go:'fw',tag:'bold'}]},
fw:{w:'_',t:'（你想到一個更深的問題。）',next:'fw1'},
fw1:{w:'ob',t:'如果預測者準確到這個地步，你的選擇也許早已被你的性格和經歷決定。你真的在「選擇」嗎？',choices:[
 {t:'是的。被我的性格和理由決定，正是我的選擇；預測者只是讀懂了我。',go:'endF',tag:'good'},
 {t:'如果一切早已決定，討論應該選哪一個就沒有意義。',go:'endF2',tag:'weak'}]},
endO:{w:'ob',t:'歡迎加入富翁俱樂部。',end:true,sum:'<p>你是一箱派，背後是證據決策論：把自己的選擇當作關於預測的證據。你最有力的論證是「你那麼理性，為甚麼不富有？」；你最需要回答的，是支配原則的直覺：錢明明已經放好了。</p>'},
endT:{w:'tb',t:'理性而清醒，即使只帶走一千元。',end:true,sum:'<p>你是兩箱派，背後是因果決策論：只看選擇會導致甚麼。你區分了「事前培養性格」與「當下選擇」，這是兩箱派常見的精緻回應。你要承受的，是一箱派的反問：理性的人為甚麼總是比較窮？</p>'},
endF:{w:'ob',t:'那麼問題又回到原點：一個被你的性格決定、卻仍然屬於你的選擇，應該是哪一個？',end:true,sum:'<p>你把紐康姆問題連到自由意志。相容論讓你保留「這是我的選擇」，卻沒有替你決定應拿幾箱。紐康姆問題因此不只是計算，也關乎「我是誰」與「選擇是甚麼」。</p>'},
endF2:{w:'tb',t:'可是你此刻仍要伸手。不論世界是否早已決定，你都不能不作選擇。',end:true,sum:'<p>你認為決定論令問題失去意義。但即使選擇早被決定，「應該怎樣選」仍是你作決定時必須回答的問題。第三單元的相容論提供了另一種看法。重新開始，試試另一條路。</p>'}}});

TK('t8_exam','l8-5',1,{title:'你來當學生：和老師爭論意外測驗',boardTitle:'你的推理',you:'你（學生）',
intro:'（改編情境）星期五放學前，老師剛宣佈下星期會有一次意外測驗。你舉手。',
cast:{t:{n:'老師',c:'#2f5d8a'}},start:'a',nodes:{
a:{w:'t',t:'有問題嗎？',choices:[
 {t:'老師，你這個測驗不可能發生。',go:'b',tag:'good'},
 {t:'請問是哪一天？',go:'b0',tag:'weak'}]},
b0:{w:'t',t:'如果我告訴你，那就不是意外了。',choices:[{t:'那我證明給你看：這個測驗根本不可能發生。',go:'b',tag:'good'}]},
b:{w:'t',t:'哦？說來聽聽。',choices:[
 {t:'如果到星期四放學仍未考，我就知道是星期五，那就不是意外。所以不會是星期五。',go:'c',b:[{id:'f',t:'第一步：排除星期五'}],tag:'good'},
 {t:'我每天都會預計「明天考」，所以無論哪天考，都不會意外。',go:'b2',b:[{id:'g',t:'每天都預計明天考'}],tag:'bold'}]},
b2:{w:'t',t:'你星期一預計錯了，星期二又錯了……每天都「預計」的人，到星期三碰巧猜中，算是「知道」嗎？那只是運氣。',b:[{id:'g',s:'broken',why:'每天亂猜不等於事先知道'}],choices:[{t:'好，換個方法：先排除星期五。',go:'c',b:[{id:'f',t:'第一步：排除星期五'}],tag:'good'}]},
c:{w:'t',t:'繼續。',choices:[{t:'星期五既已排除，到星期三放學仍未考，就只剩星期四，所以星期四也不行。如此類推，一直排除到星期一。',go:'d',b:[{id:'all',t:'倒推：排除星期四、三、二、一'}],tag:'good'}]},
d:{w:'t',t:'所以呢？',choices:[{t:'所以意外測驗不可能發生，我們不用溫習。',go:'e',b:[{id:'con',t:'結論：測驗不可能發生'}],tag:'good'}]},
e:{w:'_',t:'（星期三早上，老師派出試卷。你完全沒有想到。）',next:'e1'},
e1:{w:'t',t:'意外嗎？',choices:[
 {t:'……意外。但我的推理每一步都對啊！',go:'f',b:[{id:'con',s:'broken',why:'測驗發生了，而且出乎意料'}],tag:'good'},
 {t:'不算！我早已證明不會有測驗，所以這次測驗本身就不合規則。',go:'f2',tag:'weak'}]},
f2:{w:'t',t:'你「證明」了不會有測驗，結果有。那麼你的證明至少有一步錯了。而且你承認你沒有料到，這不正是意外嗎？',b:[{id:'con',s:'broken',why:'測驗發生了，而且出乎意料'}],next:'f'},
f:{w:'t',t:'我們一起找錯處。假設到了星期四放學仍未測驗，那時你真的「知道」星期五會考嗎？',choices:[
 {t:'知道。老師說會有測驗，老師不會說謊。',go:'g1',tag:'weak'},
 {t:'不一定。那時我只知道「要麼星期五考，要麼老師的宣佈錯了」。',go:'g2',b:[{id:'f',s:'broken',why:'星期四晚並不「知道」星期五會考'}],tag:'good'}]},
g1:{w:'t',t:'可是你在星期一之前已經「證明」我的宣佈不可能實現。一個你自己認為不可能實現的宣佈，到星期四你又完全相信？',b:[{id:'f',s:'broken',why:'推理途中，你自己削弱了「宣佈為真」這個前提'}],choices:[
 {t:'……我前後矛盾了。所以星期四晚我其實不能確定。',go:'g2',tag:'good'},
 {t:'我堅持：老師的話一定為真，所以錯的是這次測驗。',go:'endX',tag:'weak'}]},
endX:{w:'t',t:'那請你去和試卷爭論吧。',end:true,sum:'<p>你堅持推理沒錯、錯在世界。這是悖論最誘人的出路，卻站不住：結論與發生了的事實矛盾，推理中至少有一個前提是假的。重新開始，試試在星期四晚那一步停下來。</p>'},
g2:{w:'t',t:'正是。哲學家蒯因就是這樣診斷的。那麼你覺得，問題的根源在我的宣佈，還是在你的推理？',choices:[
 {t:'在宣佈本身：它談論我能推斷甚麼，我一相信它，它就被破壞，有點像說謊者句子。',go:'endS',tag:'good'},
 {t:'在我的推理：每往前推一天，就要多疊一層「我知道我將會知道」，越疊越不可靠。',go:'endK',tag:'good'},
 {t:'如果只有一天：「明天有測驗，而你事前不會知道」，那肯定是矛盾吧？',go:'h1',tag:'bold'}]},
h1:{w:'t',t:'對，單日版本確實無法一致地相信：你一相信它，就知道明天考。但五天的版本不同：宣佈本身並不矛盾，它只是不能被你「知道」而同時保持為真。',next:'h2'},
h2:{w:'t',t:'所以你的結論是？',choices:[
 {t:'問題在宣佈與知識之間：它可以為真，卻不能被我知道為真。',go:'endS',tag:'good'},
 {t:'問題在知識的層層疊加。',go:'endK',tag:'good'}]},
endS:{w:'t',t:'很好。下次測驗，你還是要溫習。',end:true,sum:'<p>你把悖論看成「實用悖論」：老師的宣佈談論你能推斷甚麼，你一相信它，它就可能失效，與說謊者句子和摩爾悖論同屬一族。宣佈可以為真，只是不能同時被你知道為真。</p>'},
endK:{w:'t',t:'很好。下次測驗，你還是要溫習。',end:true,sum:'<p>你採取了知識結構的診斷：倒推需要一層又一層「知道自己將會知道」，每層都有誤差，到星期三已不足以排除測驗。這把意外考試和沙堆悖論連在一起：許多看似安全的小步，累積成荒謬的結論。</p>'}}});

TK('t8_popper','l9-1',3,{title:'你來辯護：一套可能錯的理論',boardTitle:'你的理論的處境',you:'你（為星座性格論辯護的研究者）',
intro:'（改編對話）你相信「星座決定性格」。你先遇上波普爾，後來拉卡托斯也加入討論。對話中的研究結果是假設情境。',
cast:{p:{n:'波普爾',id:'popper'},l:{n:'拉卡托斯',id:'lakatos'}},start:'a',nodes:{
a:{w:'p',t:'你說星座能解釋性格。請告訴我：甚麼觀察會證明你的理論是錯的？',choices:[
 {t:'沒有甚麼能證明它錯，它解釋得了每一個人。',go:'b1',b:[{id:'t',t:'理論能解釋一切'}],tag:'weak'},
 {t:'如果大量研究發現，星座和性格測驗的分數毫無相關，我就錯了。',go:'b2',b:[{id:'t',t:'否證條件：星座與性格測驗無相關',s:'good'}],tag:'good'}]},
b1:{w:'p',t:'這正是問題所在。一個任何事情都能「證實」它的理論，沒有禁止任何事，所以也沒有告訴我們任何事。',b:[{id:'t',s:'broken',why:'解釋一切＝甚麼都沒說'}],choices:[
 {t:'好，那我提出一個可以錯的預測：星座和性格測驗分數應該有相關。',go:'b2',b:[{id:'t2',t:'否證條件：星座與性格測驗無相關',s:'good'}],tag:'good'},
 {t:'物理學也能解釋一切現象啊，有甚麼分別？',go:'b1x',tag:'bold'}]},
b1x:{w:'p',t:'不。牛頓力學禁止很多事：它說天王星此刻應該在這個位置，如果它在別處，理論就有麻煩。你的理論禁止甚麼？',choices:[
 {t:'……那我提出一個它禁止的結果：星座與性格分數不應毫無相關。',go:'b2',b:[{id:'t2',t:'否證條件：星座與性格測驗無相關',s:'good'}],tag:'good'}]},
b2:{w:'_',t:'（假設研究做了，結果在星座與性格測驗分數之間，找不到可靠的相關。）',next:'b3'},
b3:{w:'p',t:'那麼，你的理論被否證了。',choices:[
 {t:'我接受。理論錯了。',go:'endP',tag:'good'},
 {t:'等等，也許是性格測驗不準，或者出生時間的紀錄有誤。',go:'c1',b:[{id:'aux',t:'修改輔助假設：測驗不準、紀錄有誤'}],tag:'bold'}]},
c1:{w:'p',t:'這是特設的修改：只為了救理論而加上的藉口。如果容許這樣做，任何理論都永遠不會被否證。',choices:[
 {t:'但杜恆早就指出，實驗只檢驗一整組假設。勒維耶不也是修改輔助假設，才預測了海王星？',go:'c2',b:[{id:'dq',t:'杜恆–蒯因論題：不能單獨檢驗一個假設',s:'good'}],tag:'good'},
 {t:'……你說得對，我是在找藉口。',go:'endP',tag:'good'}]},
c2:{w:'l',t:'讓我插一句。他說得對，卡爾，單一的否證不能判死刑。但我們可以看看修改之後發生了甚麼。',next:'c3'},
c3:{w:'l',t:'勒維耶修改輔助假設後，預測了一顆新行星，結果真的找到。你修改之後，預測了甚麼新東西？',choices:[
 {t:'我預測：如果改用更精確的出生時間和更好的測驗，相關就會出現。',go:'d1',b:[{id:'np',t:'新穎預測：數據更精確時，相關會出現'}],tag:'good'},
 {t:'我不需要預測新東西，能解釋現有的一切就夠了。',go:'d2',tag:'weak'}]},
d2:{w:'l',t:'那你的綱領只是在事後補鑊，追著異常跑，從不跑在事實前面。這就是退化的標誌。',b:[{id:'np',t:'只解釋、不預測',s:'broken',why:'退化綱領的標誌'}],next:'endD'},
d1:{w:'l',t:'很好，這是可以檢驗的。那就去做吧。',next:'d3'},
d3:{w:'_',t:'（假設再做研究，資料更精確。結果仍然找不到相關。）',next:'d4'},
d4:{w:'l',t:'現在呢？',choices:[
 {t:'再修改一次：也許要看月亮和其他行星的位置，不只是太陽星座。',go:'d5',tag:'bold'},
 {t:'我承認，這個綱領一直沒有成功的新預測，應該放棄了。',go:'endL',b:[{id:'np',s:'broken',why:'新穎預測落空'}],tag:'good'}]},
d5:{w:'l',t:'你可以再試。但如果每次修改都只換一個角度，預測卻一次又一次落空，科學社群就有理由不再投資在你的綱領上。',b:[{id:'np',s:'broken',why:'修改後的預測再次落空'}],choices:[
 {t:'那我承認，這是一個退化中的綱領。',go:'endL',tag:'good'},
 {t:'我會繼續堅持，總有一天它會復興。',go:'endD',tag:'bold'}]},
endP:{w:'p',t:'你是一位誠實的研究者。理論死了，你還活著：讓假說代替我們死去，正是科學的好處。',end:true,sum:'<p>你接受了直接的否證：預測失敗，理論出局。這是波普爾精神的核心。但杜恆–蒯因論題提醒我們，現實中總可以把責任推給輔助假設，所以單一的否證很少直接「判死刑」。</p>'},
endL:{w:'l',t:'你放棄得合理：不是因為一次失敗，而是因為整個綱領長期沒有帶來進步。',end:true,sum:'<p>你走完了拉卡托斯的路：容許修改輔助假設，但要求修改帶來成功的新穎預測。你的綱領一再落空，所以判斷它在退化。注意：這個判斷是逐步累積的，沒有一刻能機械地宣佈「現在必須放棄」。</p>'},
endD:{w:'l',t:'你有權堅持，歷史上也有退化的綱領復興過。但你要誠實公開它的成績單，別人也有權不跟你走。',end:true,sum:'<p>你堅持一個退化的綱領。拉卡托斯不說這是「不理性」，但要求誠實記錄它的失敗。這也顯示分界問題的難處：科學與非科學之間沒有一刀切的界線，只有長期的成績單。</p>'}}});

TK('t8_kuhn','l9-2',4,{title:'你來提問：科學到底有沒有進步？',boardTitle:'你的看法',you:'你（剛讀完《科學革命的結構》的學生）',
intro:'（改編對話）你帶著一肚子疑問去找孔恩。孔恩的回答根據他的著作改寫。',
cast:{k:{n:'孔恩',id:'kuhn'}},start:'a',nodes:{
a:{w:'k',t:'讀完了？你覺得科學是怎樣進步的？',choices:[
 {t:'一代一代累積真理，越來越接近真相，就像砌磚。',go:'b1',b:[{id:'v',t:'看法：科學是穩步累積'}],tag:'good'},
 {t:'你的書似乎說，科學只是一群人換了口味，沒有真正的進步。',go:'b2',b:[{id:'v',t:'理解：科學沒有真正的進步'}],tag:'bold'}]},
b1:{w:'k',t:'那麼哥白尼之後，托勒密的本輪去了哪裏？它們不是被加上一塊新磚，而是被整個拆掉。牛頓的「質量」和愛因斯坦的「質量」，又是同一塊磚嗎？',choices:[
 {t:'那只是用詞改了，背後說的是同一樣東西。',go:'c1',tag:'weak'},
 {t:'好吧，革命時有些東西被整個換掉，不只是累積。',go:'c2',b:[{id:'v',s:'broken',why:'革命會拆掉舊概念，不只是累積'}],tag:'good'}]},
c1:{w:'k',t:'在牛頓那裏，質量是一個獨立守恆的量；在愛因斯坦那裏，它與能量可以互相轉換。用同一個字，不等於說同一件事。',choices:[
 {t:'所以兩個理論之間不能逐字翻譯……我承認，不只是累積。',go:'c2',b:[{id:'v',s:'broken',why:'同一個詞，在不同範式中意思不同'}],tag:'good'}]},
c2:{w:'k',t:'對。我稱之為不可共量性：沒有一把完全中立的尺，可以逐點比較兩個範式。',b:[{id:'inc',t:'不可共量性：沒有中立的逐點比較'}],next:'c3'},
c3:{w:'k',t:'那你現在擔心甚麼？',choices:[
 {t:'如果沒有中立的尺，選擇範式豈不只是群眾心理？',go:'b2',tag:'good'},
 {t:'那地心說和日心說豈不是一樣好？',go:'d1',tag:'bold'}]},
b2:{w:'k',t:'我從未這樣說。科學家選擇理論時共享一些價值：準確、一致、範圍廣、簡潔、富成果。',b:[{id:'val',t:'五項共享價值：準確、一致、範圍、簡潔、富成果',s:'good'}],choices:[
 {t:'但不同科學家會給這些價值不同的比重，結論就可以不同。',go:'d2',tag:'good'},
 {t:'有了這五項，就可以寫一條公式，算出哪個理論最好？',go:'d3',tag:'weak'}]},
d3:{w:'k',t:'不能。它們是價值，不是演算法。簡潔與準確有時互相拉扯：哥白尼的系統最初就不比托勒密準確，卻更和諧。',b:[{id:'alg',t:'價值不是演算法'}],next:'q'},
d1:{w:'k',t:'不。日心說加上開普勒和牛頓之後，幾乎在每一項價值上都勝出：更準確、範圍更廣、更富成果。我否認的是逐點翻譯，不是否認比較。',next:'q'},
d2:{w:'k',t:'正是。所以理論選擇有理性，卻不是機械的。科學社群需要時間，個別科學家也會分歧。',next:'q'},
q:{w:'k',t:'那麼，你怎樣看待這種沒有公式的「判斷」？',choices:[
 {t:'有判斷不等於任意。法官判案沒有公式，但也不是擲毫。',go:'endJ',b:[{id:'v2',t:'結論：有理由的判斷，不是演算法',s:'good'}],tag:'good'},
 {t:'沒有公式，就是主觀。',go:'endR',b:[{id:'v2',t:'結論：理論選擇是主觀的'}],tag:'weak'}]},
endJ:{w:'k',t:'你說得比我書裏還要清楚。',end:true,sum:'<p>你接受了孔恩的溫和讀法：範式之間沒有中立的演算法，但有共享的價值和有理據的判斷，所以科學有進步，只是不必說成一條「越來越接近真理」的直線。</p>'},
endR:{w:'k',t:'你把「沒有演算法」錯當成「沒有理由」了。這是我的書最常被誤讀的地方。',end:true,sum:'<p>你得出了相對主義的結論。這是孔恩最常受到的指控（例如拉卡托斯批評他把理論更替變成群眾心理），但孔恩本人一直否認：沒有公式的判斷，仍然可以是有理由的判斷。重新開始，試試另一條路。</p>'}}});

TK('t8_realism','l9-3',3,{title:'你來表態：電子真的存在嗎？',boardTitle:'論證看板',you:'你',
intro:'（改編對話）一位實在論者（以普特南 1975 年的論證為藍本；普特南晚年立場有所改變）和一位虛構的建構經驗論者，輪流問你同一個問題。',
cast:{pu:{n:'普特南',id:'putnam'},em:{n:'經驗論者（虛構）',c:'#2f5d8a'}},start:'a',nodes:{
a:{w:'pu',t:'你的手機靠電子運作。如果電子不存在，整個電子工業的成功豈不是奇蹟？',choices:[
 {t:'同意。最好的解釋是理論大致為真，電子真的存在。',go:'b1',b:[{id:'r',t:'無奇蹟論證：成功 → 大致為真'}],tag:'good'},
 {t:'有用不等於真。理論只是好用的工具。',go:'b2',b:[{id:'r',t:'工具論：理論只是工具'}],tag:'bold'}]},
b1:{w:'em',t:'那燃素說呢？它解釋了燃燒、生鏽和呼吸，當年也很成功，但燃素根本不存在。熱質、以太也一樣。',b:[{id:'pi',t:'悲觀歸納：燃素、熱質、以太'}],choices:[
 {t:'那些是不成熟的科學。今天的物理學成熟得多。',go:'c1',tag:'bold'},
 {t:'它們錯在對事物本性的描述，但負責成功的數學結構留了下來。',go:'c2',tag:'good'},
 {t:'……也許你說得對，成功不保證為真。',go:'b2',tag:'weak'}]},
c1:{w:'em',t:'十九世紀末的物理學家也覺得自己很成熟，而且深信以太存在。你怎樣保證今天的「成熟」與他們有原則上的不同？',b:[{id:'pi',why:'「成熟」難以事先界定'}],choices:[
 {t:'我無法保證。也許我應該只相信理論中的數學結構。',go:'c2',tag:'good'},
 {t:'今天的理論有大量新穎預測，例如引力波，這不是十九世紀能比的。',go:'c3',tag:'bold'}]},
c3:{w:'em',t:'菲涅耳的以太理論也預測了圓盤陰影中央會有亮點，一個驚人的新穎預測。它還是錯了。',choices:[
 {t:'好吧，新穎預測也不足以保證。我退一步：只相信結構。',go:'c2',tag:'good'},
 {t:'但我們能操控電子，用它們去做別的實驗，這比預測更強。',go:'c4',tag:'good'}]},
c2:{w:'pu',t:'這就是結構實在論：菲涅耳的方程在馬克士威理論中保留下來。不過，你怎樣在當下就知道哪一部分是會倖存的「結構」？',b:[{id:'sr',t:'結構實在論：相信數學結構',s:'good'}],choices:[
 {t:'只能事後才知道……我承認這是結構實在論的弱點。',go:'endS',tag:'good'},
 {t:'能被反覆操控、用來做別的事的東西，最可能倖存。',go:'c4',tag:'bold'}]},
c4:{w:'pu',t:'這接近哈金的實體實在論：能用電子去研究別的東西，就有理由相信電子存在。',b:[{id:'er',t:'實體實在論：能操控，就有理由相信存在',s:'good'}],next:'c5'},
c5:{w:'em',t:'可是你操控的，始終是儀器上可觀察的效果。你需要相信電子「存在」，還是只需要相信理論對可觀察效果的描述是正確的？',choices:[
 {t:'我需要相信電子存在，否則操控的成功又成了一個奇蹟。',go:'endE',tag:'good'},
 {t:'……也許只需要後者。',go:'b2',tag:'weak'}]},
b2:{w:'em',t:'那你可以考慮我的立場：建構經驗論。科學的目標是經驗上適切。你可以全心使用電子理論，卻不必相信看不見的電子存在。',b:[{id:'ce',t:'建構經驗論：接受理論 ≠ 相信它'}],next:'b3'},
b3:{w:'pu',t:'那我問你：木星的衛星，你相信存在嗎？你從未親眼見過。',choices:[
 {t:'相信。太空人飛近就能看見，它原則上可觀察。',go:'b4',tag:'good'},
 {t:'不相信。我只相信自己親眼見過的東西。',go:'b5',tag:'weak'}]},
b5:{w:'em',t:'那太過了。我的立場不要求你親眼見過，只要求東西在適當條件下是人類可以觀察的。否則你連歷史都不能相信。',next:'b4'},
b4:{w:'pu',t:'那電子為甚麼就不行？只因為人類的眼睛太粗糙？讓人類感官決定甚麼值得相信存在，不是很奇怪嗎？',b:[{id:'obs',t:'質疑：可觀察的界線是否任意？'}],choices:[
 {t:'科學是人類的事業，以人類能觀察的範圍為界並不奇怪。我仍然是建構經驗論者。',go:'endC',tag:'good'},
 {t:'你說得對，這條界線太任意了。我回到實在論。',go:'c4',tag:'bold'}]},
endS:{w:'pu',t:'你是一位謹慎的實在論者。',end:true,sum:'<p>你接受了結構實在論：相信理論的數學結構，而不是它對事物本性的描述。它化解了悲觀歸納的大部分壓力，代價是「結構」與「本性」的分界往往只能事後才看清。</p>'},
endE:{w:'pu',t:'那麼你和我站在同一邊：預測的成功，加上實驗中的操控。',end:true,sum:'<p>你是科學實在論者，再加上實體實在論的支持：預測與操控的成功，最好的解釋是電子真的存在。你要繼續回應的，是悲觀歸納的歷史名單，以及「可觀察效果就夠了」的經驗論挑戰。</p>'},
endC:{w:'em',t:'歡迎。你可以繼續用電子理論設計手機，只是不必替看不見的東西作保證。',end:true,sum:'<p>你選擇建構經驗論：接受理論，只相信它關於可觀察事物的部分。它不怕悲觀歸納；要回答的是普特南式的問題：如果理論不是大致為真，它的成功豈非奇蹟？以及可觀察的界線是否任意。</p>'}}});

})();
