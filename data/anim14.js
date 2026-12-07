/* 單元十四、十五動畫（前綴 z14-） */
(function(){const K=window.ANIM_KIT,E=window.ANIM_ENGINES;if(!K||!E)return;const {css,head,at,stepper,reduce,av,PP}=K,AN=window.ANIMS;
let UID=0;
const tabs=(items,on)=>`<div class="z14-tabs" role="tablist">${items.map((t,k)=>`<button role="tab" data-k="${k}" class="${k==on?'on':''}" aria-selected="${k==on}">${t}</button>`).join('')}</div>`;
css(`
.z14-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.z14-tabs button{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4;line-height:1.3}.z14-tabs button.on{background:#f2eee4;color:#14120f;font-weight:700}
.z14-svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.z14-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}
.z14-row .an-b{min-height:44px}
.z14-badge{display:inline-block;font-size:12px;padding:2px 8px;border-radius:4px;background:#ffd23f;color:#14120f;font-weight:700;vertical-align:2px}
.z14-cap{background:#1c1915;border-radius:12px;padding:12px 14px;margin-top:10px;color:#d6d0c3;min-height:64px}.z14-cap b{color:#ff9b86}.z14-cap p{margin:0 0 6px}
.z14-fade{animation:z14fade .6s ease-out both}@keyframes z14fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.z14-fade,.z14-anim *{animation:none!important;transition:none!important}}
`);

/* =========================================================
   14-1 圓形監獄
   ========================================================= */
css(`
.z14-pan .cell{transition:fill .6s}
.z14-pan .pr{transition:transform .9s cubic-bezier(.4,0,.2,1)}
.z14-pan .pr .bd{transition:fill .5s}
.z14-pan .roam .wig{animation:z14roam 1.6s ease-in-out infinite alternate}
@keyframes z14roam{0%{transform:translate(-7px,-4px)}50%{transform:translate(6px,3px)}100%{transform:translate(-3px,6px)}}
.z14-pan .beam{transform-origin:200px 200px;animation:z14beam 7s linear infinite}
@keyframes z14beam{to{transform:rotate(360deg)}}
.z14-pan .flow{stroke-dasharray:3 9;animation:z14flow 1.2s linear infinite}
@keyframes z14flow{to{stroke-dashoffset:-24}}
.z14-pan .q{animation:z14pop .5s ease-out both}@keyframes z14pop{from{opacity:0;transform:translateY(4px)}}
.z14-meter{height:10px;border-radius:5px;background:#3a362f;overflow:hidden;margin-top:4px}.z14-meter b{display:block;height:100%;background:#7fd49a;transition:width .8s}
`);
AN.z14pan=el=>{
  let mode=1,guard=true,roam=Array(12).fill(false),timers=[];
  const NM=['塔窗透明：囚犯看得見守衛','邊沁的設計：百葉簾','今天：數據之塔'];
  el.innerHTML=head('互動','圓形監獄：塔裏有沒有人，有分別嗎？')+tabs(NM,mode)+
   `<div class="z14-pan z14-anim"><svg class="z14-svg" viewBox="0 0 640 400" role="img" aria-label="圓形監獄俯視圖與囚犯視角"></svg></div>
   <div class="z14-row"><button class="an-b p" data-g>守衛離開塔</button><span class="z14-st" style="color:#a8a294;font-size:14px"></span></div>
   <div class="z14-cap" aria-live="polite"></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.z14-cap'),gb=el.querySelector('[data-g]'),st=el.querySelector('.z14-st');
  const C=200,R0=78,R1=168;
  const pt=(r,a)=>[C+r*Math.cos(a),C+r*Math.sin(a)];
  const clear=()=>{timers.forEach(clearTimeout);timers=[]};
  const cellPath=k=>{const a0=(k*30+2)*Math.PI/180,a1=(k*30+28)*Math.PI/180;const p=[pt(R0,a0),pt(R1,a0),pt(R1,a1),pt(R0,a1)].map(([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`);
    return `M${p[0]} L${p[1]} A${R1},${R1} 0 0 1 ${p[2]} L${p[3]} A${R0},${R0} 0 0 0 ${p[0]}Z`};
  const person=(k)=>{const a=(k*30+15)*Math.PI/180,[x,y]=pt(124,a),rm=roam[k]&&mode==0;
    const body=mode==2
      ?`<g class="bd"><rect x="-9" y="-14" width="18" height="28" rx="4" fill="${rm?'#ff7b62':'#2a2f3a'}" stroke="#a8c4e6" stroke-width="1.5"/><rect x="-6" y="-10" width="12" height="17" rx="1.5" fill="${rm?'#ffd0c4':'#7fb0e6'}" opacity=".85"/></g>`
      :`<g class="bd"><circle r="9" fill="${rm?'#ff7b62':'#d6d0c3'}"/><circle cy="-11" r="5.5" fill="${rm?'#ff9b86':'#efe8d8'}"/>${rm?'':`<rect x="-8" y="8" width="16" height="4" rx="1" fill="#6b5a45"/>`}</g>`;
    const q=(!guard&&mode>0)?`<g class="q"><circle cx="14" cy="-22" r="9" fill="#f2eee4"/><text x="14" y="-17.5" text-anchor="middle" font-size="13" font-weight="700" fill="#14120f">?</text></g>`:'';
    return `<g class="pr ${rm?'roam':''}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><g class="wig" style="animation-delay:${-k*.37}s">${body}</g>${q}</g>`};
  const draw=()=>{
    const behave=roam.filter((r,k)=>!(r&&mode==0)).length;
    const F=([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`;
    const cells=Array.from({length:12},(_,k)=>{const a=(k*30+15)*Math.PI/180,w0=pt(R1,a-.18),w1=pt(R1,a+.18);
      return `<path class="cell" d="${cellPath(k)}" fill="${mode==2?'#232a36':'#2a2620'}" stroke="#4a463e" stroke-width="1.5"/>
       <line x1="${w0[0].toFixed(1)}" y1="${w0[1].toFixed(1)}" x2="${w1[0].toFixed(1)}" y2="${w1[1].toFixed(1)}" stroke="#ffe8a0" stroke-width="4" opacity="${mode==2?.25:.85}"/>
       <path d="M${F(pt(R1+24,a))} L${F(pt(R1+3,a-.16))} L${F(pt(R1+3,a+.16))}Z" fill="#ffe8a0" opacity="${mode==2?0:.14}"/>`}).join('');
    const lines=mode==2?Array.from({length:12},(_,k)=>{const a=(k*30+15)*Math.PI/180,[x,y]=pt(110,a),[x2,y2]=pt(50,a);return `<line class="flow" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#7fb0e6" stroke-width="2.5" style="animation-delay:${-k*.1}s"/>`}).join(''):'';
    const blinds=mode>=1;
    const tower=mode==2
      ?`<circle cx="${C}" cy="${C}" r="46" fill="#1b2230" stroke="#7fb0e6" stroke-width="2"/>${[-16,-4,8].map(y=>`<rect x="${C-22}" y="${C+y}" width="44" height="9" rx="2" fill="#2f3d55" stroke="#7fb0e6" stroke-width="1"/><circle cx="${C+15}" cy="${C+y+4.5}" r="2" fill="${guard?'#7fd49a':'#4a463e'}"/>`).join('')}<text x="${C}" y="${C-26}" text-anchor="middle" font-size="13" fill="#a8c4e6">伺服器</text>`
      :`<circle cx="${C}" cy="${C}" r="46" fill="#3a352d" stroke="#8f897c" stroke-width="2"/>
        ${blinds?Array.from({length:24},(_,k)=>{const a=k*15*Math.PI/180;return `<line x1="${(C+38*Math.cos(a)).toFixed(1)}" y1="${(C+38*Math.sin(a)).toFixed(1)}" x2="${(C+46*Math.cos(a)).toFixed(1)}" y2="${(C+46*Math.sin(a)).toFixed(1)}" stroke="#14120f" stroke-width="3"/>`}).join(''):`<circle cx="${C}" cy="${C}" r="40" fill="none" stroke="#ffe8a0" stroke-width="2" opacity=".5"/>`}
        ${guard?`<g><circle cx="${C}" cy="${C-6}" r="9" fill="#14120f"/><path d="M${C-14},${C+20} Q${C},${C-2} ${C+14},${C+20}Z" fill="#14120f"/><path d="M${C-10},${C-10} h20" stroke="#14120f" stroke-width="4"/></g>`:`<text x="${C}" y="${C+5}" text-anchor="middle" font-size="13" fill="#8f897c">（空）</text>`}`;
    const beam=(guard&&mode<2)?`<path class="beam" d="M${C},${C} L${C+170},${C-40} A175,175 0 0 1 ${C+170},${C+40}Z" fill="#ffe8a0" opacity="${mode==0?.10:.06}"/>`:'';
    /* 囚犯視角 */
    const vx=420,vy=40;
    const view=`<g transform="translate(${vx},${vy})"><rect width="200" height="190" rx="12" fill="#14120f" stroke="#4a463e"/>
      <text x="100" y="24" text-anchor="middle" font-size="14" fill="#f2eee4" font-weight="700">${mode==2?'用戶的視角':'囚犯的視角'}</text>
      ${mode==2?`<rect x="60" y="44" width="80" height="120" rx="12" fill="#1b2230" stroke="#7fb0e6"/><rect x="68" y="56" width="64" height="92" rx="4" fill="#2f3d55"/>
        <text x="100" y="92" text-anchor="middle" font-size="13" fill="#d6e4f5">私隱政策</text><text x="100" y="110" text-anchor="middle" font-size="13" fill="#d6e4f5">已同意 ✓</text><text x="100" y="186" text-anchor="middle" font-size="13" fill="#a8a294">看不見誰在分析數據</text>`
      :`<rect x="30" y="40" width="140" height="110" fill="#5a5245"/><path d="M30,150 L170,150 L170,160 L30,160Z" fill="#3a352d"/>
        <rect x="70" y="58" width="60" height="74" rx="4" fill="${blinds?'#14120f':'#ffe8a0'}" stroke="#8f897c" stroke-width="2"/>
        ${blinds?Array.from({length:8},(_,k)=>`<line x1="72" x2="128" y1="${64+k*9}" y2="${64+k*9}" stroke="#3a352d" stroke-width="3"/>`).join('')+`<text x="100" y="102" text-anchor="middle" font-size="22" font-weight="900" fill="#ff9b86">?</text>`
          :guard?`<circle cx="100" cy="84" r="10" fill="#14120f"/><path d="M84,130 Q100,98 116,130Z" fill="#14120f"/>`:`<text x="100" y="100" text-anchor="middle" font-size="13" fill="#6a655b">沒有人</text>`}
        <text x="100" y="180" text-anchor="middle" font-size="13" fill="#a8a294">${blinds?'看不到塔內有沒有人':guard?'看見守衛在塔內':'看見塔內沒有人'}</text>`}
    </g>`;
    const meter=`<g transform="translate(${vx},250)"><text x="0" y="14" font-size="14" fill="#f2eee4">${mode==2?'自我審查的用戶':'守規矩的囚犯'}</text><text x="200" y="14" text-anchor="end" font-size="16" font-weight="700" fill="${behave==12?'#7fd49a':'#ff9b86'}">${behave} / 12</text>
      <rect y="24" width="200" height="12" rx="6" fill="#3a362f"/><rect y="24" width="${behave/12*200}" height="12" rx="6" fill="${behave==12?'#7fd49a':'#ffd23f'}" style="transition:width .8s"/>
      <text x="0" y="66" font-size="14" fill="#a8a294">${mode==2?'演算法':'守衛'}：</text><text x="56" y="66" font-size="14" font-weight="700" fill="${guard?'#7fd49a':'#ff9b86'}">${guard?(mode==2?'正在分析':'在塔內'):(mode==2?'暫時無人查看':'已離開')}</text>
      <text x="0" y="96" font-size="13" fill="#8f897c">${mode==0?'只在被看見時守規矩':'行為與塔內有沒有人無關'}</text></g>`;
    sv.innerHTML=`<defs><radialGradient id="z14pg${el._u}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2a2620"/><stop offset="1" stop-color="#1c1915"/></radialGradient></defs>
      <circle cx="${C}" cy="${C}" r="196" fill="url(#z14pg${el._u})"/>${cells}${lines}${beam}${tower}${Array.from({length:12},(_,k)=>person(k)).join('')}${view}${meter}`;
    gb.textContent=guard?(mode==2?'假設沒有人查看數據':'守衛離開塔'):(mode==2?'恢復分析':'守衛回到塔內');
    st.textContent=mode==1&&!guard?'囚犯不知道塔是空的。':'';
    cap.innerHTML=mode==0
      ?(guard?'<p><b>透明的塔：</b>囚犯看得見守衛。守衛在時，人人坐好。試按「守衛離開塔」，看看會發生甚麼。</p>'
             :'<p><b>守衛一走，秩序就散了。</b>囚犯看得見塔是空的，於是紛紛離開座位。這樣的監視需要真的有人時刻在場，成本很高。</p>')
      :mode==1
      ?(guard?'<p><b>邊沁的設計：</b>塔窗裝上百葉簾，從囚室只看見一片黑暗。現在試試讓守衛離開。</p>'
             :'<p><b>塔已經空了，囚犯的行為卻完全一樣。</b>他們無法確定塔內有沒有人，只好假設一直有人在看。傅柯說：被觀看者把目光內化，成了自己的守衛。權力不再需要一個真的在場的人。</p>')
      :(guard?'<p><b>數據之塔：</b>今天，「塔」可能是伺服器，「守衛」是演算法。我們的位置、搜尋和訊息不斷流向中心。用戶看見的只是一份「已同意」的私隱政策。</p>'
             :'<p><b>即使此刻沒有人分析你的數據，你也無從得知。</b>於是有人不敢搜尋某些資料、不敢發表某些意見，這就是「寒蟬效應」。不同的是：這座塔是我們自己走進去的，而且資料會被永久保存。</p>');
  };
  el._u=++UID;
  const setGuard=g=>{clear();guard=g;
    if(mode==0&&!g){const order=[3,8,0,10,5,1,7,11,4];const R=reduce();order.forEach((k,j)=>{if(R)roam[k]=true;else timers.push(setTimeout(()=>{if(!el.isConnected){clear();return}roam[k]=true;draw()},400+j*260))})}
    else roam=Array(12).fill(false);draw()};
  gb.addEventListener('click',()=>setGuard(!guard));
  el.querySelector('.z14-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mode=+b.dataset.k;el.querySelectorAll('.z14-tabs button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});setGuard(true)});
  draw();};

/* =========================================================
   14-2 演算法與公平：門檻與錯誤率
   ========================================================= */
css(`.z14-fair .dot{transition:stroke .35s,stroke-width .35s,fill .35s}.z14-fair .col{transition:fill .35s}
.z14-fair .ctl{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;margin:10px 0}
.z14-fair label{display:flex;justify-content:space-between;gap:8px;color:#d6d0c3;font-size:15px}
.z14-fair input[type=range]{width:100%;accent-color:#ff7b62;height:32px}
.z14-mt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:8px}
.z14-mt>div{background:#26221d;border-radius:10px;padding:10px}
.z14-mt h5{margin:0 0 6px;font:700 14px "Noto Sans TC",sans-serif;color:#d6d0c3}
.z14-mt .br{display:grid;grid-template-columns:32px minmax(0,1fr) 44px;gap:6px;align-items:center;font-size:13px;color:#a8a294;margin:3px 0}
.z14-mt .br i{display:block;height:10px;border-radius:5px;background:#3a362f;overflow:hidden}.z14-mt .br i b{display:block;height:100%;transition:width .5s}
.z14-mt .br span{text-align:right;color:#f2eee4;font-variant-numeric:tabular-nums}
.z14-mt .eq{font-size:12.5px;margin-top:4px;font-weight:700}
@media(max-width:620px){.z14-mt{grid-template-columns:1fr}}`);
AN.z14fair=el=>{
  const G=[{n:'A 組',N:[10,10,20,30,30],Rr:[1,3,10,21,27],c:'#ff9b86'},{n:'B 組',N:[30,30,20,10,10],Rr:[3,9,10,7,9],c:'#7fb0e6'}];
  let mode=0,t=[3,3];
  el.innerHTML=head('實驗','調校門檻：兩種「公平」能否兼得？')+tabs(['兩組用同一門檻','兩組各自門檻'],0)+
   `<p style="margin:0 0 8px;color:#a8a294;font-size:14px"><span class="z14-badge">示範數字</span> 以下是本站自行設計的簡化數字，用來說明原理，並非 COMPAS 或任何真實工具的數據。每組 100 人，風險分數 1–5。</p>
   <div class="z14-fair"><svg class="z14-svg" viewBox="0 0 640 446" role="img" aria-label="兩組人按風險分數排列，顯示門檻與錯誤"></svg>
   <div class="ctl"></div><div class="z14-mt"></div></div><div class="z14-cap" aria-live="polite"></div>`;
  const sv=el.querySelector('svg'),ctl=el.querySelector('.ctl'),mt=el.querySelector('.z14-mt'),cap=el.querySelector('.z14-cap');
  const stat=(g,th)=>{let fp=0,fn=0,tp=0,neg=0,pos=0,fl=0;g.N.forEach((n,i)=>{const r=g.Rr[i],nr=n-r;pos+=r;neg+=nr;if(i>=th){fl+=n;tp+=r;fp+=nr}else fn+=r});
    return {base:pos/(pos+neg),fpr:neg?fp/neg:0,fnr:pos?fn/pos:0,ppv:fl?tp/fl:NaN,fl}};
  const pc=x=>isNaN(x)?'—':Math.round(x*100)+'%';
  const buildCtl=()=>{ctl.innerHTML=mode==0
    ?`<label><span>門檻：分數 <b class="tv0"></b> 或以上標為「高風險」</span></label><input type="range" min="1" max="6" step="1" value="${t[0]+1}" data-i="2" aria-label="門檻">`
    :G.map((g,i)=>`<label><span>${g.n}門檻：分數 <b class="tv${i}"></b> 或以上為高風險</span></label><input type="range" min="1" max="6" step="1" value="${t[i]+1}" data-i="${i}" aria-label="${g.n}門檻">`).join('')};
  const draw=()=>{
    const th=mode==0?[t[0],t[0]]:t;
    let s='';
    G.forEach((g,gi)=>{const y0=gi?232:22,base=y0+150;const S=stat(g,th[gi]);
      s+=`<text x="12" y="${y0+20}" font-size="17" font-weight="700" fill="${g.c}">${g.n}</text><text x="12" y="${y0+42}" font-size="13" fill="#a8a294">實際再犯</text><text x="12" y="${y0+60}" font-size="15" font-weight="700" fill="#f2eee4">${pc(S.base)}</text>`;
      g.N.forEach((n,i)=>{const cx=110+i*104,fl=i>=th[gi],r=g.Rr[i];
        s+=`<rect class="col" x="${cx-8}" y="${y0+4}" width="96" height="${base-y0+30}" rx="8" fill="${fl?'#3a1f1a':'#211e19'}" stroke="${fl?'#ff7b62':'#2c2924'}" stroke-width="${fl?1.5:1}"/>`;
        for(let k=0;k<n;k++){const c=k%5,rw=Math.floor(k/5),x=cx+8+c*16,y=base-12-rw*17,re=k<r;
          const fp=fl&&!re,fn=!fl&&re;
          s+=`<circle class="dot" cx="${x}" cy="${y}" r="6" fill="${re?g.c:'transparent'}" stroke="${fp?'#ff3b1f':fn?'#ffd23f':re?g.c:'#8f897c'}" stroke-width="${fp||fn?3:1.6}"/>`}
        s+=`<text x="${cx+40}" y="${base+12}" text-anchor="middle" font-size="13" fill="#d6d0c3">分數 ${i+1}</text><text x="${cx+40}" y="${base+28}" text-anchor="middle" font-size="13" fill="#8f897c">再犯 ${Math.round(r/n*100)}%</text>`});
      if(th[gi]<5){const lx=110+th[gi]*104-12;s+=`<line x1="${lx}" x2="${lx}" y1="${y0}" y2="${base+32}" stroke="#ff7b62" stroke-width="3" stroke-dasharray="6 4"/><text x="${lx+6}" y="${y0+16}" font-size="13" font-weight="700" fill="#ff9b86">高風險 →</text>`}
    });
    s+=`<g transform="translate(110,438)" font-size="13" fill="#d6d0c3"><circle cx="0" cy="-4" r="6" fill="#d6d0c3"/><text x="10" y="0">有再犯</text><circle cx="78" cy="-4" r="6" fill="none" stroke="#8f897c" stroke-width="1.6"/><text x="88" y="0">沒有再犯</text><circle cx="168" cy="-4" r="6" fill="none" stroke="#ff3b1f" stroke-width="3"/><text x="178" y="0">誤判（無辜被標高風險）</text><circle cx="356" cy="-4" r="6" fill="#d6d0c3" stroke="#ffd23f" stroke-width="3"/><text x="366" y="0">漏判</text></g>`;
    sv.innerHTML=s;
    G.forEach((g,i)=>{const b=el.querySelector('.tv'+i);if(b)b.textContent=th[i]>=5?'（無人）':th[i]+1});const b2=el.querySelector('.tv0');if(b2&&mode==0)b2.textContent=th[0]>=5?'6（無人）':th[0]+1;
    const SA=stat(G[0],th[0]),SB=stat(G[1],th[1]);
    const box=(tt,ka,kb,tol)=>{const a=SA[ka],b=SB[kb];const eq=!isNaN(a)&&!isNaN(b)&&Math.abs(a-b)<=tol;
      return `<div><h5>${tt}</h5>${[[G[0],a],[G[1],b]].map(([g,v])=>`<div class="br"><b style="color:${g.c};font-weight:700">${g.n[0]}</b><i><b style="width:${isNaN(v)?0:v*100}%;background:${g.c}"></b></i><span>${pc(v)}</span></div>`).join('')}<div class="eq" style="color:${eq?'#7fd49a':'#ff9b86'}">${eq?'✓ 大致相等':'✗ 不相等'}</div></div>`};
    mt.innerHTML=box('高風險者中真正再犯（校準）','ppv','ppv',.03)+box('誤判率：沒有再犯卻被標高風險','fpr','fpr',.03)+box('漏判率：有再犯卻被標低風險','fnr','fnr',.03);
    const ppvEq=Math.abs(SA.ppv-SB.ppv)<=.03,fprEq=Math.abs(SA.fpr-SB.fpr)<=.03;
    cap.innerHTML=mode==0
      ?`<p>兩組用同一門檻。留意每一欄下面的「再犯 %」：<b>同一分數，在兩組代表同樣的實際風險</b>，所以分數本身是校準的。${t[0]>=1&&t[0]<=4?`但 A 組的誤判率是 <b>${pc(SA.fpr)}</b>，B 組只有 <b>${pc(SB.fpr)}</b>；B 組的漏判率反而較高（${pc(SB.fnr)} 對 ${pc(SA.fnr)}）。原因是 A 組的基本比率較高，較多人落在高分欄，其中也包括較多沒有再犯的人。`:t[0]==0?'門檻定在 1，所有人都被標為高風險：誤判率都是 100%，沒有漏判。這不是有用的工具。':'門檻定在 6，沒有人被標為高風險：漏判率都是 100%。'}</p><p>這正是 2016 年爭論的結構：一方看校準，說「公平」；另一方看誤判率，說「不公平」。試切換到「兩組各自門檻」。</p>`
      :`<p>現在兩組可以用不同門檻。試令兩組的<b>誤判率</b>接近（例如 A 組門檻 5、B 組門檻 3）。${fprEq?'<b>誤判率大致相等了。</b>':''}${fprEq&&!ppvEq?`但看看第一格：高風險者中真正再犯的比例變成 ${pc(SA.ppv)} 對 ${pc(SB.ppv)}，校準被破壞了，而且<b>同樣得 3 分或 4 分的人，在兩組會被不同對待</b>。`:''}${fprEq&&ppvEq?'兩項都大致相等，但看看漏判率，或者這時工具是否還有用。':''}</p><p>你會發現：只要兩組的基本比率不同，就無法令三格同時打勾。這就是 Kleinberg 等人的不可能結果。選擇哪一格，是價值判斷。</p>`;
  };
  ctl.addEventListener('input',e=>{const i=e.target.dataset.i;if(i==null)return;const v=+e.target.value-1;if(i=='2')t=[v,v];else t[+i]=v;draw()});
  el.querySelector('.z14-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mode=+b.dataset.k;el.querySelectorAll('.z14-tabs button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});if(mode==0)t=[t[0],t[0]];buildCtl();draw()});
  buildCtl();draw();};

/* =========================================================
   14-3 治療 ↔ 增強光譜
   ========================================================= */
css(`.z14-gene .cases{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:10px 0}
.z14-gene .cases button{min-height:56px;border-radius:12px;border:1px solid #4a463e;background:#1c1915;color:#f2eee4;padding:8px 22px 8px 10px;text-align:start;font-size:14.5px;line-height:1.4;position:relative}
.z14-gene .cases button.on{border-color:#ffd23f;box-shadow:0 0 0 2px #ffd23f inset}
.z14-gene .cases button.done::after{content:"✓";position:absolute;top:4px;right:8px;color:#7fd49a;font-weight:700}
.z14-gene .cases button i{font-style:normal;display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#3a362f;font-size:12px;margin-right:6px;vertical-align:1px}
.z14-gene .pick{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:8px 0}
.z14-gene .pick button{min-height:48px;border-radius:10px;border:1px solid #4a463e;background:#26221d;color:#f2eee4;font-size:13.5px;line-height:1.25;padding:4px}
.z14-gene .pick button:hover{border-color:#f2eee4}
.z14-gene .lens{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}
.z14-gene .lens div{background:#26221d;border-radius:10px;padding:10px 12px;font-size:14.5px;color:#d6d0c3}.z14-gene .lens b{display:block;color:#ffd23f;font-size:13.5px;margin-bottom:2px}
.z14-gene .mk{transition:transform .7s cubic-bezier(.3,1.4,.5,1)}
@media(max-width:620px){.z14-gene .pick{grid-template-columns:repeat(2,minmax(0,1fr))}.z14-gene .pick button:last-child{grid-column:span 2}.z14-gene .lens{grid-template-columns:1fr}}`);
const GENE=[
{n:'鐮刀型貧血的基因療法',d:'抽取病人的造血幹細胞，在體外用 CRISPR 編輯後輸回病人體內。只改動病人本身，不會遺傳。',ref:.05,
 l:['恢復正常的血液功能，是典型的治療。','治療疾病、恢復健康，桑德爾並不反對。','明顯令病人的人生更好，應該支持。','主要問題是療法極昂貴，誰能得到？這是分配公義的問題。']},
{n:'篩選胚胎避免亨廷頓舞蹈症',d:'做試管嬰兒時，檢測胚胎，只植入沒有帶亨廷頓舞蹈症（嚴重的遺傳腦退化病）致病基因的胚胎。這是篩選，沒有編輯基因。',ref:.15,
 l:['預防嚴重疾病，屬於治療一方。','預防嚴重疾病一般可以接受，但他提醒我們留意「挑選孩子」的心態是否會擴張。','生育善行原則的典型例子：有充分理由選擇不會患病的胚胎。','部分殘障權利倡議者擔心，篩選會傳遞「某些人不值得出生」的訊息。']},
{n:'疫苗',d:'接種疫苗，令免疫系統能抵抗本來會感染的病毒。這不是基因編輯，卻令身體超越「自然」的狀態。',ref:.32,
 l:['嚴格而言超越了「正常」免疫功能，卻普遍被視為醫療。這顯示界線並不清晰。','預防疾病服務於健康這個目的，他不會反對。','他會借此說明：「增強」本身不是壞事，關鍵是對人生好不好。','這個例子提醒我們：「治療／增強」的分界不一定等於「可以／不可以」的分界。']},
{n:'編輯胚胎 CCR5 預防愛滋（2018）',d:'改動健康胚胎的 CCR5 基因，期望孩子不易感染愛滋病毒。這是賀建奎的做法，改變會遺傳給後代。',ref:.45,
 l:['名義上是預防，但胚胎本身並無疾病，而且已有其他方法防止感染：處於灰色地帶。','改動下一代的基因組，觸及「設計孩子」的核心憂慮。','原則上不反對以基因降低患病風險；但在風險未明、另有安全方法的情況下，很難說這令孩子的預期人生更好。','此案主要失敗在安全、知情同意與監管，即使支持增強的人也普遍譴責。']},
{n:'給健康但矮小的孩子打生長激素',d:'孩子沒有任何疾病，只是父母都矮，預計長大後會比同齡人矮。父母希望用生長激素令他長高。',ref:.62,
 l:['孩子並無疾病，所以算增強；但他與缺乏生長激素的孩子處境一樣，界線顯得任意。','他討論過這類例子：父母想令孩子符合社會偏好；而且如果人人都長高，就沒有人「更高」。','如果真能令孩子人生更好，便有理由；但身高的好處很大程度是相對的。','身高是「位置性利益」：一個人得益，另一個人就相對吃虧，可能引發軍備競賽。']},
{n:'編輯基因令運動員肌肉更強',d:'假設可以安全地改動基因，令運動員的肌肉生長更快、耐力更好。',ref:.82,
 l:['超越正常功能，是明確的增強。','他以運動為重要例子：我們欣賞運動員，是欣賞天賦與努力；基因增強令成就變成「工程」的成果。','他曾與合著者主張，若安全，可以考慮容許運動中的某些增強。','運動的意義由規則界定，問題也是「我們想要怎樣的比賽」。']},
{n:'編輯胚胎提升記憶力',d:'假設能安全地改動胚胎的基因，令孩子的記憶和學習能力比一般人好。',ref:.9,
 l:['明確的增強。','典型的「設計孩子」：表達主宰的態度，令父母的責任無限膨脹。','智力有助於過一個好的人生；若安全有效，按生育善行原則有道德理由選擇。','若只有富人負擔得起，而且會遺傳，可能把不平等寫進基因。']},
{n:'按喜好選擇孩子的眼睛顏色',d:'父母單純因為喜歡，選擇孩子有某種眼睛顏色。',ref:.98,
 l:['與功能無關，連「增強」也談不上，純屬偏好。','把孩子當成可以訂製的產品，正是他最擔心的態度。','眼睛顏色與人生好壞無關，原則既不提供理由，也不一定禁止。','常被當成「訂製嬰兒」的象徵；它本身傷害不大，引起的不安主要在態度。']}];
const LENS=['正常功能論','桑德爾','薩伏列斯庫','其他考慮'];
const ZONES=[['明確治療',.05],['較接近治療',.27],['灰色地帶',.5],['較接近增強',.73],['明確增強',.95]];
AN.z14gene=el=>{
  let cur=0;const mine={};
  el.innerHTML=head('互動','治療 ↔ 增強：你會把它放在哪裏？')+
   `<div class="z14-gene"><svg class="z14-svg" viewBox="0 0 640 170" role="img" aria-label="治療到增強的光譜"></svg>
   <div class="cases">${GENE.map((g,i)=>`<button data-c="${i}"><i>${i+1}</i>${g.n}</button>`).join('')}</div>
   <div class="z14-cap gd" aria-live="polite"></div></div>`;
  const sv=el.querySelector('svg'),gd=el.querySelector('.gd');const u=++UID;
  const X=p=>40+p*560;
  const drawBar=()=>{let s=`<defs><linearGradient id="z14gg${u}"><stop offset="0" stop-color="#3f8f5e"/><stop offset=".5" stop-color="#8a7a45"/><stop offset="1" stop-color="#7a4b8c"/></linearGradient></defs>
     <rect x="40" y="70" width="560" height="22" rx="11" fill="url(#z14gg${u})"/>
     <text x="40" y="130" font-size="14" font-weight="700" fill="#7fd49a">治療</text><text x="320" y="130" text-anchor="middle" font-size="13" fill="#d6d0c3">灰色地帶</text><text x="600" y="130" text-anchor="end" font-size="14" font-weight="700" fill="#c9a3d6">增強</text>
     <text x="40" y="158" font-size="13" fill="#8f897c">● 你的位置</text><text x="160" y="158" font-size="13" fill="#8f897c">◆ 一般分析的位置</text>`;
    const placed=Object.keys(mine).map(Number);
    /* 避免標記重疊：同位置的上下錯開 */
    const used={};
    placed.forEach(i=>{const p=mine[i],key=Math.round(p*20);const k=used[key]=(used[key]||0)+1;const y=58-(k-1)*23;
      s+=`<g class="mk"><line x1="${X(p)}" x2="${X(p)}" y1="${y+8}" y2="70" stroke="#f2eee4" stroke-width="1.5"/><circle cx="${X(p)}" cy="${y}" r="10" fill="${i==cur?'#ffd23f':'#f2eee4'}"/><text x="${X(p)}" y="${y+4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="#14120f">${i+1}</text></g>`;
      const r=GENE[i].ref;s+=`<path d="M${X(r)},${92} l6,8 l-6,8 l-6,-8Z" fill="${i==cur?'#ffd23f':'#a8a294'}"/>`;
      if(i==cur)s+=`<text x="${X(r)}" y="${122}" text-anchor="middle" font-size="12" fill="#ffd23f">${i+1}</text>`;});
    sv.innerHTML=s};
  const show=()=>{const g=GENE[cur],done=cur in mine;
    el.querySelectorAll('.cases button').forEach((b,i)=>{b.classList.toggle('on',i==cur);b.classList.toggle('done',i in mine)});
    gd.innerHTML=`<p><b>案例 ${cur+1}：${g.n}</b></p><p>${g.d}</p>`+(done
      ?`<p style="margin-top:8px">你把它放在「<b>${ZONES.reduce((a,z)=>Math.abs(z[1]-mine[cur])<Math.abs(a[1]-mine[cur])?z:a)[0]}</b>」。${Math.abs(mine[cur]-g.ref)<.2?'與一般分析大致相同。':'與一般分析（◆）有距離，這正值得想想：你看重的是甚麼？'}</p><div class="lens">${g.l.map((t,k)=>`<div><b>${LENS[k]}${k==1||k==2?'（按其思路）':''}</b>${t}</div>`).join('')}</div>
        <div class="z14-row"><button class="an-b" data-re>重新放置</button>${Object.keys(mine).length<GENE.length?'<button class="an-b p" data-nx>下一個案例 →</button>':'<span style="color:#7fd49a">八個案例都放好了。看看光譜：你的界線畫在哪裏？</span>'}</div>`
      :`<p style="margin-top:8px;color:#ffd23f">你會把它放在光譜的哪裏？</p><div class="pick">${ZONES.map((z,k)=>`<button data-z="${k}">${z[0]}</button>`).join('')}</div>`);
    drawBar()};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!el.contains(b))return;
    if(b.dataset.c!=null){cur=+b.dataset.c;show()}
    else if(b.dataset.z!=null){mine[cur]=ZONES[+b.dataset.z][1];show()}
    else if(b.hasAttribute('data-re')){delete mine[cur];show()}
    else if(b.hasAttribute('data-nx')){const nx=GENE.findIndex((_,i)=>!(i in mine));cur=nx<0?0:nx;show()}});
  show();};

/* =========================================================
   14-4 公地悲劇模擬
   ========================================================= */
css(`.z14-com .stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:8px}
.z14-com .stats div{background:#26221d;border-radius:10px;padding:8px 10px;font-size:13px;color:#a8a294}.z14-com .stats b{display:block;font:700 19px "Noto Serif TC",serif;color:#f2eee4;font-variant-numeric:tabular-nums}
.z14-com .calc{background:#1f2a1f;border-radius:10px;padding:10px 12px;margin-top:8px;font-size:14.5px;color:#d6e8d6}
.z14-com .calc b{color:#ffd23f}
.z14-com .sheep{transition:opacity .5s}
@media(max-width:620px){.z14-com .stats{grid-template-columns:repeat(2,minmax(0,1fr))}}`);
AN.z14commons=el=>{
  const RULES=[{n:'自由放牧',d:'沒有任何規則。其他三位牧人只要有利可圖，每年都會多養一隻羊。'},
    {n:'政府配額',d:'法例規定每人最多養 3 隻羊（哈丁所說的「經同意的互相強制」）。'},
    {n:'私有化',d:'草地平均分成四塊，每人只能在自己那塊放牧。其他牧人各養 3 隻。'},
    {n:'社群自治',d:'牧人共同協議每人上限 3 隻，互相監察；超出者每隻每年罰款 6 元，交給其他牧人（奧斯特羅姆研究的模式）。'}];
  const NAMES=['你','甲','乙','丙'];
  let rule=0,S,auto=null;
  const reset=()=>{stop();S={y:0,h:[2,2,2,2],g:rule==2?[22.5,22.5,22.5,22.5]:[90],inc:[0,0,0,0],last:[0,0,0,0],hist:[rule==2?90:90],dead:false,msg:''};draw()};
  const K=()=>rule==2?25:100;
  const gPct=()=>rule==2?S.g[0]/25*100:S.g[0];
  el.innerHTML=head('模擬','公地悲劇：你是四個牧人之一')+tabs(RULES.map(r=>r.n),0)+
   `<div class="z14-com"><p class="z14-rd" style="margin:0 0 8px;color:#d6d0c3;font-size:15px"></p>
    <svg class="z14-svg" viewBox="0 0 640 270" role="img" aria-label="草地與羊群"></svg>
    <div class="z14-row"><button class="an-b" data-a="-1" aria-label="少養一隻羊">－ 少養一隻</button><span class="mh" style="min-width:92px;text-align:center;font-weight:700"></span><button class="an-b" data-a="1" aria-label="多養一隻羊">＋ 多養一隻</button><button class="an-b p" data-a="year">過一年 →</button><button class="an-b" data-a="auto">自動十年</button><button class="an-b" data-a="reset">重新開始</button></div>
    <div class="calc"></div>
    <div class="stats"></div>
    <svg class="z14-svg" viewBox="0 0 640 130" role="img" aria-label="草地狀況歷年變化" style="margin-top:8px"></svg></div>
   <div class="z14-cap" aria-live="polite"></div>`;
  const [sv,ch]=el.querySelectorAll('svg'),cap=el.querySelector('.z14-cap'),calc=el.querySelector('.calc'),stats=el.querySelector('.stats');
  const grassCol=f=>{f=Math.max(0,Math.min(1,f));const a=[138,112,72],b=[96,128,58],c=[62,110,52];const m=f<.5?a.map((v,i)=>v+(b[i]-v)*f*2):b.map((v,i)=>v+(c[i]-v)*(f-.5)*2);return `rgb(${m.map(Math.round)})`};
  const sheep=(x,y,me)=>`<g class="sheep" transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="10" ry="7" fill="${me?'#fff4c4':'#ece6d8'}" stroke="${me?'#ffd23f':'#6a655b'}" stroke-width="${me?2:1}"/><ellipse cx="10" cy="-3" rx="4.2" ry="3.6" fill="#3a352d"/><path d="M-6,6 v5 M5,6 v5" stroke="#3a352d" stroke-width="2"/></g>`;
  const draw=()=>{
    const priv=rule==2;let s=`<rect width="640" height="270" fill="#20303f"/><path d="M0,90 Q120,40 240,80 T480,70 T640,80 L640,270 L0,270Z" fill="#2c4050"/>`;
    const plots=priv?[[0,0],[1,0],[0,1],[1,1]]:[[0,0]];
    plots.forEach(([cx,cy],pi)=>{const w=priv?310:620,h=priv?84:172,x=10+cx*(w+0),y=88+cy*(h+4),f=S.g[pi]/K();
      s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${grassCol(f)}" style="transition:fill .6s"/>`;
      const tufts=Math.round(f*(priv?14:40));for(let k=0;k<tufts;k++){const tx=x+12+((k*97)%(w-24)),ty=y+10+((k*53)%(h-18));s+=`<path d="M${tx},${ty+6} l2,-7 l2,7 l2,-5 l1,5" stroke="#9fd07a" stroke-width="1.6" fill="none" opacity=".75"/>`}
      if(S.g[pi]<=0)s+=`<text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" font-size="16" font-weight="700" fill="#3a2a1a">草地耗盡</text>`;
      if(priv)s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" stroke="#8a6a45" stroke-width="3" stroke-dasharray="2 6"/>`;});
    /* 羊群 */
    S.h.forEach((n,o)=>{let ox,oy,W,H;if(priv){ox=10+(o%2)*310;oy=88+Math.floor(o/2)*88;W=310;H=84}else{ox=10+(o%2)*310;oy=88+Math.floor(o/2)*86;W=310;H=86}
      const me=o==0;s+=`<text x="${ox+12}" y="${oy+20}" font-size="14" font-weight="700" fill="${me?'#ffd23f':'#f2eee4'}" stroke="#14120f" stroke-width="3" paint-order="stroke">${NAMES[o]}（${n}）</text>`;
      const show=Math.min(n,12);for(let k=0;k<show;k++){const sx=ox+30+(k%6)*44+((k*7)%9),sy=oy+40+Math.floor(k/6)*26+((k*5)%5);s+=sheep(sx,sy,me)}
      if(n>12)s+=`<text x="${ox+W-14}" y="${oy+H-10}" text-anchor="end" font-size="13" fill="#f2eee4">+${n-12}</text>`});
    s+=`<text x="14" y="28" font-size="15" font-weight="700" fill="#f2eee4">第 ${S.y} 年</text><text x="14" y="50" font-size="13" fill="#a8c4e6">${rule==2?'你的草地':'草地狀況'} ${Math.round(gPct())}%</text>`;
    sv.innerHTML=s;
    el.querySelector('.mh').textContent=`你的羊：${S.h[0]} 隻`;
    el.querySelector('[data-a="1"]').disabled=S.dead||(rule==1&&S.h[0]>=3)||S.h[0]>=20;el.querySelector('[data-a="-1"]').disabled=S.dead||S.h[0]<=0;
    el.querySelector('[data-a="year"]').disabled=S.dead;el.querySelector('[data-a="auto"]').disabled=S.dead;el.querySelector('[data-a="auto"]').textContent=auto?'停止':'自動十年';
    const per=10*(S.g[0]/K());
    calc.innerHTML=S.dead?'<b>草地已經耗盡。</b>再多的羊也賺不到錢了。'
      :rule==2?`<b>你的算盤：</b>多養一隻羊，你今年多賺約 <b>${per.toFixed(1)} 元</b>；但草地損耗全部由你自己的那塊承擔。成本和收益都落在同一個人身上。`
      :`<b>你的算盤：</b>多養一隻羊，你今年多賺約 <b>${per.toFixed(1)} 元</b>（全歸你）；它每年多吃 1 單位草，草地變差的損失卻由<b>四個人分擔</b>，你只承擔約四分之一。${rule==3&&S.h[0]>=3?' 但在社群協議下，超出 3 隻每隻要罰 6 元。':''}${rule==1&&S.h[0]>=3?' 法例上限是 3 隻。':''}`;
    const others=(S.inc[1]+S.inc[2]+S.inc[3])/3;
    stats.innerHTML=`<div>你今年收入<b>${S.last[0].toFixed(0)}</b></div><div>你的累計收入<b>${S.inc[0].toFixed(0)}</b></div><div>其他牧人平均累計<b>${others.toFixed(0)}</b></div><div>四人合計累計<b>${(S.inc.reduce((a,b)=>a+b,0)).toFixed(0)}</b></div>`;
    /* 歷史圖 */
    let c=`<rect width="640" height="130" fill="#1c1915"/><text x="12" y="20" font-size="13" fill="#a8a294">草地狀況（%）</text><line x1="40" x2="630" y1="110" y2="110" stroke="#4a463e"/><line x1="40" x2="630" y1="30" y2="30" stroke="#2c2924" stroke-dasharray="3 4"/><text x="34" y="34" text-anchor="end" font-size="12" fill="#6a655b">100</text><text x="34" y="114" text-anchor="end" font-size="12" fill="#6a655b">0</text>`;
    const n=Math.max(10,S.hist.length-1),px=i=>40+i/n*590,py=v=>110-v*.8;
    c+=`<polyline points="${S.hist.map((v,i)=>`${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ')}" fill="none" stroke="#7fd49a" stroke-width="3" stroke-linejoin="round"/>`;
    S.hist.forEach((v,i)=>{if(i%Math.ceil(n/10)==0)c+=`<text x="${px(i)}" y="126" text-anchor="middle" font-size="12" fill="#6a655b">${i}</text>`});
    const lv=S.hist[S.hist.length-1];c+=`<circle cx="${px(S.hist.length-1)}" cy="${py(lv)}" r="5" fill="#7fd49a"/>`;
    ch.innerHTML=c;
    el.querySelector(".z14-rd").innerHTML=`<b style="color:#ffd23f">${RULES[rule].n}：</b>${RULES[rule].d}`;
    cap.innerHTML=S.msg||'<p>每年：先決定你養多少隻羊，再按「過一年」。草越好，羊越肥，每隻羊賣得越多錢（草地 100% 時每隻 10 元）。草地會自然再生，但被吃得太多就會崩潰。</p>';
  };
  const year=()=>{if(S.dead)return;
    /* 其他人的行為 */
    for(let o=1;o<4;o++){if(rule==0){if(S.g[0]>8)S.h[o]=Math.min(S.h[o]+1,14)}else S.h[o]=3}
    if(rule==1)S.h[0]=Math.min(S.h[0],3);
    const k=K();
    S.last=[0,0,0,0];
    if(rule==2){S.h.forEach((n,o)=>{const g=S.g[o];S.last[o]=n*10*g/k;const grow=.5*g*(1-g/k);S.g[o]=Math.max(0,g+grow-n);if(S.g[o]<.5)S.g[o]=0})}
    else{const g=S.g[0];S.h.forEach((n,o)=>S.last[o]=n*10*g/k);const tot=S.h.reduce((a,b)=>a+b,0);const grow=.5*g*(1-g/k);S.g[0]=Math.max(0,g+grow-tot);if(S.g[0]<1)S.g[0]=0;
      if(rule==3&&S.h[0]>3){const fine=(S.h[0]-3)*6;S.last[0]-=fine;for(let o=1;o<4;o++)S.last[o]+=fine/3}}
    S.last.forEach((v,o)=>S.inc[o]+=v);S.y++;
    S.hist.push(rule==2?S.g.reduce((a,b)=>a+b,0):S.g[0]);
    S.dead=rule==2?S.g[0]<=0:S.g[0]<=0;
    const tot=S.h.reduce((a,b)=>a+b,0);
    S.msg=S.dead?(rule==2?'<p><b>你自己的草地耗盡了。</b>在私有化之下，過度放牧的代價全部落在你身上；其他牧人的草地不受影響。這正是私有化的邏輯：把外部成本「內部化」。但現實中，很多資源（海洋、大氣）無法這樣分割。</p>'
        :`<p><b>草地崩潰了。</b>${rule==0?'沒有任何人想毀掉草地；每個人只是做了對自己最有利的選擇。這就是哈丁所說的「悲劇」：結局由每個人的理性選擇一步步推出來。':'即使有規則，只要你自己過度放牧，共同的草地仍然會崩潰。'}</p><p>試按「重新開始」，或者換一種規則。</p>`)
      :rule==0&&S.y>=3&&!S.dead&&gPct()<55?`<p>其他牧人越養越多（現在共 ${tot} 隻）。<b>如果只有你克制，你的收入會落後，草地也照樣被吃光</b>；如果你也加羊，就加速了崩潰。這是一個囚徒困境的結構。</p>`
      :rule==1&&S.y>=5?'<p>配額令草地維持在穩定水平，每年收入也穩定。代價是需要有人制定和執行規則，而你失去了自由決定的空間。</p>'
      :rule==3&&S.y>=3?`<p>${S.h[0]>3?'你超出了協議，罰款令多養的收益大打折扣，而且其他牧人得到補償。':'大家都守協議，草地穩定。'}奧斯特羅姆發現，成功的社群自治靠的是：清楚的界線、共同訂立的規則、互相監察和逐級加重的懲罰。</p>`
      :'';
    draw()};
  const stop=()=>{if(auto){clearInterval(auto);auto=null}};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a=='1'||a=='-1'){S.h[0]=Math.max(0,S.h[0]+(+a));if(rule==1)S.h[0]=Math.min(S.h[0],3);draw()}
    else if(a=='year'){stop();year()}
    else if(a=='reset')reset();
    else if(a=='auto'){if(auto){stop();draw();return}if(reduce()){for(let k=0;k<10&&!S.dead;k++)year();return}let n=0;auto=setInterval(()=>{if(!el.isConnected){stop();return}year();n++;if(n>=10||S.dead){stop();draw()}},650);draw()}});
  el.querySelector('.z14-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rule=+b.dataset.k;el.querySelectorAll('.z14-tabs button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});reset()});
  reset();};

/* =========================================================
   15-1 盲人摸象
   ========================================================= */
css(`.z14-ele .spot{cursor:pointer}.z14-ele .ring{animation:z14ring 1.8s ease-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes z14ring{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.6);opacity:0}}
.z14-ele .hole.nw{animation:z14hole .7s cubic-bezier(.3,1,.4,1) both}@keyframes z14hole{from{r:0}}.z14-ele .fullin{animation:z14fade 1.6s ease-out both}
.z14-ele .bub{animation:z14pop .45s ease-out both}
.z14-ele .full{transition:opacity 1.4s}
.z14-ele .parts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:10px}
.z14-ele .parts button{min-height:44px;border-radius:10px;border:1px solid #4a463e;background:#1c1915;color:#f2eee4;font-size:14px}
.z14-ele .parts button.on{background:#26221d;border-color:#7a6a4a;color:#d6c08a}
.z14-ele .syad{display:grid;gap:5px;margin-top:8px}.z14-ele .syad div{background:#26221d;border-radius:8px;padding:6px 10px;font-size:14px;animation:z14pop .4s both}
.z14-ele .syad i{font-style:normal;color:#ffd23f;margin-right:6px}
@media(max-width:620px){.z14-ele .parts{grid-template-columns:repeat(2,minmax(0,1fr))}}`);
const ELE=[
 {k:'牙',sx:200,sy:252,bx:6,by:300,say:'象像蘿蔔根！'},
 {k:'鼻',sx:166,sy:300,bx:6,by:200,say:'象像舂米的杵！'},
 {k:'頭',sx:212,sy:118,bx:120,by:8,say:'象像一塊石頭！'},
 {k:'耳',sx:276,sy:178,bx:258,by:8,say:'象像簸箕！'},
 {k:'脊',sx:392,sy:92,bx:396,by:8,say:'象像一張床！'},
 {k:'尾',sx:540,sy:200,bx:520,by:110,say:'象像繩子！'},
 {k:'腹',sx:392,sy:262,bx:226,by:352,say:'象像一個甕！'},
 {k:'腳',sx:470,sy:318,bx:420,by:352,say:'象像木臼！'}];
const elephantSVG=()=>`<g>
 <path d="M250,118 C300,64 470,64 522,126 C552,166 548,246 522,268 L272,274 C240,250 232,160 250,118Z" fill="#8d8a84"/>
 <path d="M300,92 C360,74 440,76 490,100" stroke="#a5a29b" stroke-width="5" fill="none" opacity=".6"/>
 <rect x="282" y="246" width="40" height="86" rx="12" fill="#7d7a73"/><rect x="334" y="252" width="36" height="80" rx="12" fill="#86837c"/>
 <rect x="448" y="246" width="40" height="86" rx="12" fill="#7d7a73"/><rect x="494" y="240" width="34" height="88" rx="12" fill="#86837c"/>
 ${[302,352,468,511].map(x=>`<path d="M${x-14},330 h28" stroke="#5f5c56" stroke-width="5" stroke-linecap="round"/>`).join('')}
 <path d="M524,140 C546,164 548,198 540,224" stroke="#6f6c66" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M534,222 q6,14 2,24 q-8,-6 -10,-20Z" fill="#4f4c47"/>
 <circle cx="226" cy="160" r="62" fill="#8d8a84"/>
 <path d="M198,192 C170,232 156,276 168,328" stroke="#8d8a84" stroke-width="26" fill="none" stroke-linecap="round"/>
 ${[214,234,254,274,294,312].map(y=>`<path d="M${y<260?182-(y-214)*.25:170-(y-260)*.05},${y} q10,3 20,0" stroke="#6f6c66" stroke-width="2" fill="none"/>`).join('')}
 <path d="M246,118 C304,104 322,198 290,238 C270,256 246,236 240,212 C236,180 238,140 246,118Z" fill="#76736c" stroke="#5f5c56" stroke-width="2"/>
 <path d="M198,214 C184,244 190,266 220,272 C208,258 206,240 214,222Z" fill="#efe9dc"/>
 <circle cx="206" cy="146" r="4.5" fill="#1c1915"/><path d="M198,138 q8,-6 16,0" stroke="#5f5c56" stroke-width="2" fill="none"/>
</g>`;
AN.z15elephant=el=>{
  const u=++UID;let touched=new Set(),full=false,step=0;
  el.innerHTML=head('互動','盲人摸象：每個人都摸到了真的大象')+
   `<div class="z14-ele"><svg class="z14-svg" viewBox="0 0 640 400" role="img" aria-label="黑暗中的大象，點擊各部位讓盲人觸摸"></svg>
   <div class="parts">${ELE.map((p,i)=>`<button data-p="${i}">摸象${p.k}的人</button>`).join('')}</div>
   <div class="z14-row"><button class="an-b p" data-full>揭示全象</button><button class="an-b" data-reset>重新開始</button></div>
   <div class="z14-cap" aria-live="polite"></div></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.z14-cap');
  const draw=(fresh)=>{
    const holes=ELE.map((p,i)=>`<circle class="hole ${fresh===i?'nw':''}" cx="${p.sx}" cy="${p.sy}" r="${touched.has(i)?46:0}" fill="#fff"/>`).join('');
    let s=`<defs><mask id="z14em${u}"><rect width="640" height="400" fill="#000"/>${holes}${full?`<rect class="${fresh==='full'?'fullin':''}" width="640" height="400" fill="#fff"/>`:''}</mask>
      <radialGradient id="z14eg${u}"><stop offset="0" stop-color="#2a2620"/><stop offset="1" stop-color="#14120f"/></radialGradient></defs>
      <rect width="640" height="400" fill="url(#z14eg${u})"/>
      <g mask="url(#z14em${u})">${elephantSVG()}</g>`;
    if(!full)s+=`<text x="320" y="200" text-anchor="middle" font-size="15" fill="#4a463e">${touched.size?'':'一片黑暗。點擊發光的地方，讓盲人觸摸。'}</text>`;
    ELE.forEach((p,i)=>{const on=touched.has(i);
      if(!on&&!full)s+=`<g class="spot" data-p="${i}" role="button" tabindex="-1"><circle cx="${p.sx}" cy="${p.sy}" r="16" fill="none" stroke="#ffd23f" stroke-width="2" class="ring" style="animation-delay:${-i*.22}s"/><circle cx="${p.sx}" cy="${p.sy}" r="22" fill="transparent"/><circle cx="${p.sx}" cy="${p.sy}" r="5" fill="#ffd23f"/></g>`;
      if(on){const w=118,h=40,bx=p.bx,by=p.by,ax=Math.max(bx,Math.min(bx+w,p.sx)),ay=by+h<p.sy?by+h:by;
        s+=`<g class="${fresh===i?'bub':''}"><line x1="${ax}" y1="${ay}" x2="${p.sx}" y2="${p.sy}" stroke="#f2eee4" stroke-width="1.2" stroke-dasharray="3 3" opacity=".6"/>
          <path d="M${p.sx-7},${p.sy+6} q-3,-12 3,-14 q2,-6 6,-2 q4,-4 7,1 q5,-2 5,5 l-2,10 q-6,6 -19,0Z" fill="#f0d2b0" stroke="#6b5a45" stroke-width="1"/>
          <rect x="${bx}" y="${by}" width="${w}" height="${h}" rx="10" fill="${full?'#26221d':'#f2eee4'}" stroke="${full?'#4a463e':'none'}"/>
          <text x="${bx+10}" y="${by+16}" font-size="12" fill="${full?'#a8a294':'#6a655b'}">摸到${p.k}的盲人：</text><text x="${bx+10}" y="${by+33}" font-size="14" font-weight="700" fill="${full?'#d6c08a':'#14120f'}">「${p.say}」</text></g>`}});
    sv.innerHTML=s;
    el.querySelectorAll('.parts button').forEach((b,i)=>b.classList.toggle('on',touched.has(i)));
    const n=touched.size;
    cap.innerHTML=full
      ?`<p><b>這就是大象。</b>每一個盲人都摸到了真的大象，說的都不是謊話；錯在把<b>部分</b>當成<b>全部</b>。《涅槃經》說：「如彼眾盲，不說象體，亦非不說。」</p>
        <p>耆那教的「或然論」主張，每個判斷前都加上「從某個角度看」（syāt）。以摸到象牙的人為例：</p>
        <div class="syad">${[['從象牙的角度看','象是像蘿蔔根的（又硬又滑）。'],['從整體的角度看','象不是蘿蔔根。'],['先後從兩個角度看','象既是，又不是。'],['若要同時一口說盡','象不可言說。']].map(([a,b],k)=>`<div style="animation-delay:${k*.25}s"><i>${a}</i>${b}</div>`).join('')}</div>
        <p style="margin-top:8px">多面論不是說「人人都對、沒有真理」，而是說：真理比任何一個單一觀點都更豐富。</p>`
      :n==0?'<p>八個盲人被帶到一頭大象面前。他們從來沒有見過大象，只能用手去摸。點擊黑暗中發光的點，或者下面的按鈕。</p>'
      :n<4?`<p>已有 ${n} 個盲人摸過。每個人都很肯定：自己摸到的就是大象的樣子。</p>`
      :n<8?`<p>${n} 個盲人，${n} 個答案。在佛經的版本中，他們越說越激動，最後動手打起來。國王看著，大笑。</p>`
      :'<p><b>八個人，八個互相矛盾的答案。</b>誰對？如果只能相信其中一個人，你會選誰？按「揭示全象」看看。</p>';
  };
  const touch=i=>{if(full||touched.has(i))return;touched.add(i);draw(i)};
  el.addEventListener('click',e=>{const sp=e.target.closest('.spot');if(sp){touch(+sp.dataset.p);return}const b=e.target.closest('button');if(!b)return;
    if(b.dataset.p!=null)touch(+b.dataset.p);else if(b.hasAttribute('data-full')){if(full)return;ELE.forEach((_,i)=>touched.add(i));full=true;draw('full')}else if(b.hasAttribute('data-reset')){touched=new Set();full=false;draw()}});
  draw();};

/* =========================================================
   15-2 十牛圖
   ========================================================= */
css(`.z14-ox svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.z14-ox .scene{animation:z14fade .8s ease-out both}
.z14-ox .enso{stroke-dasharray:705 400;stroke-dashoffset:705;animation:z14enso 2.4s cubic-bezier(.6,0,.3,1) .2s forwards}
@keyframes z14enso{to{stroke-dashoffset:0}}
.z14-ox .sway{animation:z14sway 3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0}
@keyframes z14sway{to{transform:rotate(3deg)}}
.z14-ox .bob{animation:z14bob 1.4s ease-in-out infinite alternate}@keyframes z14bob{to{transform:translateY(-2px)}}
.z14-ox .note{animation:z14note 2.6s ease-out infinite;opacity:0}@keyframes z14note{0%{opacity:0;transform:translate(0,0)}30%{opacity:1}100%{opacity:0;transform:translate(18px,-26px)}}
@media (prefers-reduced-motion:reduce){.z14-ox .enso{animation:none;stroke-dashoffset:0}.z14-ox .note{opacity:1}}`);
const INK='#2b2520',PAPER='#efe6d2',WASH='#d6cbb2';
const oxG=(x,y,s,o={})=>{const f=o.flip?-1:1,c=o.c||INK;return `<g transform="translate(${x},${y}) scale(${s*f},${s})">
  <path d="M-34,-20 L-36,0 M-22,-18 L-20,0 M24,-18 L22,0 M36,-20 L${o.brace?44:38},0" stroke="${c}" stroke-width="6" stroke-linecap="round"/>
  <path d="M-50,-44 C-52,-66 -20,-72 10,-68 C34,-66 50,-60 52,-44 C54,-26 40,-16 0,-16 C-36,-16 -50,-24 -50,-44Z" fill="${c}"/>
  <path d="M-50,-48 C-60,-40 -62,-24 -58,-10" stroke="${c}" stroke-width="3" fill="none"/><path d="M-58,-10 l-3,6 l6,-1Z" fill="${c}"/>
  <g transform="translate(${o.turn?44:50},${o.turn?-58:-50}) rotate(${o.turn?-25:0})"><path d="M0,-8 C10,-14 24,-8 26,4 C27,12 20,16 12,14 C4,12 -2,6 0,-8Z" fill="${c}"/>
   <path d="M4,-10 C0,-22 -8,-24 -12,-20 M12,-12 C14,-24 24,-26 28,-20" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="16" cy="-1" r="1.8" fill="${PAPER}"/>${o.nose?`<circle cx="24" cy="8" r="2.5" fill="none" stroke="#8a5a2c" stroke-width="1.5"/>`:''}</g></g>`};
const boyG=(x,y,pose,s=1)=>{const skin='#e8c9a0';let arms='',legs='<path d="M-4,-14 L-6,0 M4,-14 L6,0" stroke="'+INK+'" stroke-width="3.5" stroke-linecap="round"/>',body='<path d="M-9,-36 Q0,-40 9,-36 L11,-12 L-11,-12Z" fill="#6f7f5a" stroke="'+INK+'" stroke-width="1.5"/>',lean=0;
  if(pose=='look')arms=`<path d="M7,-33 Q16,-40 8,-48" stroke="${skin}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-7,-33 Q-12,-24 -10,-16" stroke="${skin}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-10,-16 l-2,14" stroke="#8a5a2c" stroke-width="2"/>`;
  if(pose=='bend'){lean=24;arms=`<path d="M6,-32 Q14,-22 16,-12" stroke="${skin}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-6,-32 Q-2,-22 4,-14" stroke="${skin}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
  if(pose=='pull'){lean=-18;arms=`<path d="M6,-32 Q18,-30 28,-30" stroke="${skin}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-6,-32 Q10,-26 26,-28" stroke="${skin}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;legs=`<path d="M-4,-14 L-14,0 M4,-14 L10,0" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`}
  if(pose=='walk'){arms=`<path d="M6,-32 Q16,-26 22,-22" stroke="${skin}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-6,-32 Q-12,-24 -14,-18" stroke="${skin}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;legs=`<path d="M-4,-14 L-10,0 M4,-14 L9,0" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`}
  if(pose=='flute'){arms=`<path d="M6,-32 Q14,-36 16,-44 M-6,-32 Q4,-38 10,-44" stroke="${skin}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M4,-46 L28,-50" stroke="#8a5a2c" stroke-width="2.5" stroke-linecap="round"/>`;legs=`<path d="M-4,-14 Q-6,-4 -2,4 M4,-14 Q8,-4 6,6" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
  if(pose=='sit'){body='<path d="M-9,-30 Q0,-34 9,-30 L13,-8 L-13,-8Z" fill="#6f7f5a" stroke="'+INK+'" stroke-width="1.5"/>';legs=`<path d="M-16,-4 Q0,-12 16,-4 Q0,2 -16,-4Z" fill="${INK}"/>`;arms=`<path d="M6,-26 Q12,-16 4,-10 M-6,-26 Q-12,-16 -4,-10" stroke="${skin}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
  const hy=pose=='sit'?-40:-46;
  return `<g transform="translate(${x},${y}) scale(${s})"><g transform="rotate(${lean},0,-14)">${legs}${body}${arms}<circle cx="0" cy="${hy}" r="8" fill="${skin}" stroke="${INK}" stroke-width="1.2"/><circle cx="-6" cy="${hy-7}" r="3.5" fill="${INK}"/><circle cx="6" cy="${hy-7}" r="3.5" fill="${INK}"/></g></g>`};
const hill=(d,o=.6)=>`<path d="${d}" fill="${WASH}" opacity="${o}"/>`;
const treeG=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C-2,-30 4,-50 0,-80 M0,-50 C10,-58 18,-60 26,-70 M0,-60 C-10,-66 -16,-74 -22,-84" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>${[[-20,-88,16],[0,-92,20],[24,-76,15],[12,-104,14]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#8a6a3a" opacity=".55"/>`).join('')}</g>`;
const willowG=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0,0 C-4,-40 6,-70 0,-110" stroke="${INK}" stroke-width="4" fill="none"/><g class="sway">${Array.from({length:9},(_,k)=>`<path d="M${-6+k*2},${-104+k*3} C${-30+k*8},${-80} ${-34+k*9},${-50} ${-30+k*9},${-30}" stroke="#6f8a4a" stroke-width="1.8" fill="none"/>`).join('')}</g></g>`;
const hutG=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-46,-40 L0,-74 L46,-40Z" fill="#8a6a3a" stroke="${INK}" stroke-width="2"/><rect x="-36" y="-40" width="72" height="40" fill="#e0d3b5" stroke="${INK}" stroke-width="2"/><rect x="-10" y="-30" width="20" height="30" fill="${INK}" opacity=".7"/></g>`;
const groundL=`<path d="M60,262 Q160,250 230,262 T400,258" stroke="${INK}" stroke-width="2" fill="none" opacity=".55"/>`;
const OXS=[
{t:'一、尋牛',v:['茫茫撥草去追尋','水闊山遙路更深','力盡神疲無處覓','但聞楓樹晚蟬吟'],
 d:'牧童撥開野草，四處追尋走失的牛。河水寬闊，山路遙遠，越走越深；筋疲力盡，仍然找不到，只聽見楓樹上傍晚的蟬聲。',m:'牛代表人的本心。廓庵的序說：牛從來沒有走失，何須追尋？只因人背離了自己，向外追逐，才覺得失去。',
 g:()=>hill('M70,250 Q140,150 220,210 Q280,160 390,240 L390,270 L70,270Z',.5)+treeG(320,262,.9)+boyG(170,262,'look',1.3)+Array.from({length:12},(_,k)=>`<path d="M${90+k*24},266 q2,-14 5,0 q3,-10 5,0" stroke="${INK}" stroke-width="1.5" fill="none" opacity=".5"/>`).join('')+`<path d="M330,178 l4,-2 l2,4" stroke="${INK}" stroke-width="1.5" fill="none"/>`},
{t:'二、見跡',v:['水邊林下跡偏多','芳草離披見也麼','縱是深山更深處','遼天鼻孔怎藏他'],
 d:'在水邊和樹林下，看見很多牛的足跡。即使牛躲在深山更深處，牠朝天的鼻孔又怎能藏得住？',m:'藉著經典和教導，知道確實有「牛」：明白萬物與自心同出一源。但這仍然只是見到痕跡，還未親見。',
 g:()=>hill('M70,240 Q180,170 300,220 Q350,200 390,230 L390,270 L70,270Z',.45)+`<path d="M70,290 Q200,270 390,292" stroke="#7fa0b8" stroke-width="3" fill="none" opacity=".6"/>`+Array.from({length:8},(_,k)=>{const x=200+k*22,y=262-k*6;return `<g transform="translate(${x},${y})"><ellipse cx="-3" cy="0" rx="2.6" ry="4" fill="${INK}"/><ellipse cx="3" cy="0" rx="2.6" ry="4" fill="${INK}"/></g>`}).join('')+boyG(150,268,'bend',1.3)},
{t:'三、見牛',v:['黃鸝枝上一聲聲','日暖風和岸柳青','只此更無回避處','森森頭角畫難成'],
 d:'黃鸝在枝頭一聲聲啼叫，陽光和暖，岸邊柳色青青。就在這裏，牛再也無處躲避；可是那森然的頭角，卻難以畫出來。',m:'循聲而入，第一次親見本心（見性）。所見真實，卻無法用言語或圖畫描摹。',
 g:()=>oxG(300,262,1,{c:INK})+willowG(262,264)+`<g transform="translate(258,156)"><ellipse cx="0" cy="0" rx="7" ry="5" fill="#d9a520"/><circle cx="6" cy="-3" r="3.5" fill="#d9a520"/><path d="M9,-3 l4,1 l-4,1" fill="${INK}"/></g>`+boyG(130,262,'look',1.3)},
{t:'四、得牛',v:['竭盡神通獲得渠','心強力壯卒難除','有時纔到高原上','又入煙雲深處居'],
 d:'用盡一切力量終於抓住了牛，但牛性強悍，野性難除。有時剛走上高原，牠又跑進雲煙深處。',m:'抓住了本心，但舊習氣仍然強大，心時時想逃回妄念之中。這一階段要用力：鞭與繩不能放下。',
 g:()=>`<path d="M250,180 Q300,150 380,170" stroke="${WASH}" stroke-width="14" fill="none" opacity=".7" stroke-linecap="round"/>`+boyG(140,264,'pull',1.3)+oxG(290,264,1,{turn:1,brace:1,nose:1})+`<path d="M176,226 Q230,250 344,214" stroke="#8a5a2c" stroke-width="2.5" fill="none"/>`+groundL},
{t:'五、牧牛',v:['鞭索時時不離身','恐伊縱步入埃塵','相將牧得純和也','羈鎖無抑自逐人'],
 d:'鞭和繩時時不離身，怕牛又任意走進塵埃之中。一起相處久了，牛被牧養得溫順純和，即使不用繩鎖，也會自己跟著人走。',m:'持續的修行令心漸漸調順。一念起，一念隨；覺察之後，妄念不再牽著人走。',
 g:()=>boyG(270,264,'walk',1.3)+oxG(170,264,1,{nose:1})+`<path d="M244,222 Q250,244 252,240" stroke="#8a5a2c" stroke-width="2.2" fill="none"/>`+groundL+treeG(360,262,.7)},
{t:'六、騎牛歸家',v:['騎牛迤邐欲還家','羌笛聲聲送晚霞','一拍一歌無限意','知音何必鼓唇牙'],
 d:'騎著牛悠悠地走回家，笛聲一聲聲送走晚霞。一拍一歌，意味無窮；真正的知音，又何必多說？',m:'掙扎結束，不再需要用力。人與牛相合，自在地「回家」，即回到本來的自己。',
 g:()=>`<circle cx="340" cy="120" r="28" fill="#c2311d" opacity=".75"/>`+hill('M70,230 Q200,190 390,236 L390,270 L70,270Z',.5)+`<g class="bob">`+oxG(200,262,1.05,{})+boyG(196,200,'flute',1.15)+`</g>`+`<text class="note" x="236" y="140" font-size="16" fill="${INK}">♪</text><text class="note" x="250" y="150" font-size="13" fill="${INK}" style="animation-delay:1.2s">♪</text>`},
{t:'七、忘牛存人',v:['騎牛已得到家山','牛也空兮人也閑','紅日三竿猶作夢','鞭繩空頓草堂間'],
 d:'騎牛已回到家山，牛不見了，人也閒適。太陽已經高高升起，他仍在悠然安睡；鞭子和繩子空放在草堂之中。',m:'牛本來只是一個比喻，到家就不再需要。修行的工具（方法、概念）完成任務後應該放下，但「人」（悟者的自我意識）仍在。',
 g:()=>`<circle cx="340" cy="90" r="22" fill="#c2311d" opacity=".75"/>`+hutG(280,262)+boyG(180,262,'sit',1.3)+`<path d="M230,256 q12,-8 26,0" stroke="#8a5a2c" stroke-width="2" fill="none"/><path d="M226,262 l30,-2" stroke="${INK}" stroke-width="2"/>`+groundL},
{t:'八、人牛俱忘',v:['鞭索人牛盡屬空','碧天寥廓信難通','紅爐焰上爭容雪','到此方能合祖宗'],
 d:'鞭、繩、人、牛，全都歸於空。碧空遼闊，連消息也難以相通。熾紅的火爐上怎能容得下雪？到了這裏，才與歷代祖師相合。',m:'凡情脫落，聖意也空：連「我已開悟」的念頭也沒有了。畫面只剩一個圓相。',
 g:()=>`<circle class="enso" cx="230" cy="180" r="118" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round" transform="rotate(-80 230 180)" opacity=".85"/>`},
{t:'九、返本還源',v:['返本還源已費功','爭如直下若盲聾','庵中不見庵前物','水自茫茫花自紅'],
 d:'回到本源，已經費了不少功夫，倒不如當下就像盲聾一樣，不向外追求。在庵中不看庵前的事物；水自然地流淌，花自然地紅。',m:'空之後，萬物重新出現，卻是「如其所是」地出現：不再被我的分別心切割。山是山，水是水。',
 g:()=>`<path d="M60,240 Q160,220 230,250 T400,236" stroke="#7fa0b8" stroke-width="4" fill="none" opacity=".7"/><path d="M60,262 Q170,244 240,270 T400,258" stroke="#7fa0b8" stroke-width="3" fill="none" opacity=".55"/>`+`<g class="sway"><path d="M330,60 C300,90 270,120 250,170" stroke="${INK}" stroke-width="4" fill="none"/><path d="M300,96 C320,104 330,120 336,136" stroke="${INK}" stroke-width="2.5" fill="none"/>${[[262,150],[276,126],[292,104],[312,84],[330,130],[300,116],[248,172],[320,70]].map(([a,b])=>`<g transform="translate(${a},${b})">${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-5" rx="3.5" ry="5" fill="#d0607a" transform="rotate(${r})"/>`).join('')}<circle r="2" fill="#ffd23f"/></g>`).join('')}</g>`+hill('M70,200 Q120,140 180,190',.35)},
{t:'十、入廛垂手',v:['露胸跣足入廛來','抹土塗灰笑滿腮','不用神仙真秘訣','直教枯木放花開'],
 d:'袒露胸膛、赤著雙腳走進市集，滿身塵土，笑容滿面。不用甚麼神仙秘訣，只教枯木也開出花來。',m:'回到人間，與眾人一起生活，以慈悲教化他人。悟者看起來平凡無奇，卻令身邊的人重新活起來。',
 g:()=>`<rect x="300" y="170" width="70" height="90" fill="#e0d3b5" stroke="${INK}" stroke-width="2"/><path d="M292,170 L335,140 L378,170Z" fill="#8a6a3a" stroke="${INK}" stroke-width="2"/><path d="M310,186 h50" stroke="#c2311d" stroke-width="6"/>`+
  `<g transform="translate(170,262)"><path d="M-6,-16 L-12,0 M6,-16 L12,0" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><ellipse cx="0" cy="-36" rx="26" ry="24" fill="#c9a37a" stroke="${INK}" stroke-width="1.5"/><path d="M-22,-52 Q0,-62 22,-52 L20,-30 Q0,-40 -20,-30Z" fill="#7b6a52" opacity=".8"/><ellipse cx="0" cy="-30" rx="12" ry="11" fill="#e8c9a0"/>
   <circle cx="0" cy="-70" r="13" fill="#e8c9a0" stroke="${INK}" stroke-width="1.2"/><path d="M-6,-68 q2,-2 4,0 M2,-68 q2,-2 4,0" stroke="${INK}" stroke-width="1.5" fill="none"/><path d="M-6,-63 Q0,-57 6,-63" stroke="${INK}" stroke-width="1.8" fill="none"/>
   <path d="M-24,-46 L-46,-96" stroke="#8a5a2c" stroke-width="3"/><ellipse cx="-50" cy="-96" rx="14" ry="16" fill="#d6cbb2" stroke="${INK}" stroke-width="1.5"/></g>`+
  boyG(240,262,'look',1.05)+groundL+`<g transform="translate(108,262)"><path d="M0,0 L0,-40 M0,-26 L-10,-36 M0,-32 L10,-42" stroke="${INK}" stroke-width="3" fill="none"/><circle cx="-10" cy="-38" r="4" fill="#d0607a"/><circle cx="10" cy="-44" r="4" fill="#d0607a"/><circle cx="0" cy="-42" r="3.5" fill="#d0607a"/></g>`}];
AN.z15ox=el=>{
  const u=++UID;
  const go=stepper(el,'廓庵《十牛圖》：由尋牛到入廛垂手',OXS.map(s=>({t:s.t,d:s.d+`<br><span style="color:#a8a294;font-size:14.5px">頌：${s.v.join('，')}。</span>`,m:s.m})),(stage,i)=>{
    const s=OXS[i];
    const verse=s.v.map((ln,c)=>{const x=604-c*30;return `<text x="${x}" y="54" font-size="17" fill="#e9e1cf" font-family="Noto Serif TC,serif" style="writing-mode:vertical-rl;letter-spacing:3px">${ln}</text>`}).join('');
    const tt=s.t.replace(/^.、/,'');
    stage.innerHTML=`<div class="z14-ox"><svg viewBox="0 0 640 360" role="img" aria-label="十牛圖第 ${i+1} 圖：${s.t}"><defs><clipPath id="z14oc${u}"><circle cx="230" cy="180" r="156"/></clipPath>
      <radialGradient id="z14op${u}" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#f4ecd9"/><stop offset="1" stop-color="#e2d6bb"/></radialGradient></defs>
      <circle cx="230" cy="180" r="164" fill="#3a352d"/><circle cx="230" cy="180" r="158" fill="url(#z14op${u})"/>
      <g clip-path="url(#z14oc${u})"><g class="scene">${s.g()}</g></g>
      <circle cx="230" cy="180" r="158" fill="none" stroke="${INK}" stroke-width="3"/>
      <g><rect x="414" y="34" width="34" height="${tt.length*20+12}" rx="3" fill="#c2311d"/><text x="431" y="42" font-size="16" fill="#fff" font-weight="700" font-family="Noto Serif TC,serif" style="writing-mode:vertical-rl;letter-spacing:4px">${tt}</text>
      <text x="431" y="${tt.length*20+66}" text-anchor="middle" font-size="13" fill="#a8a294">${'一二三四五六七八九十'[i]}</text></g>
      <g class="z14-fade">${verse}</g>
      <text x="630" y="352" text-anchor="end" font-size="13" fill="#6a655b">各傳本個別用字略有出入</text></svg></div>`;});go(0);
};

/* =========================================================
   15-3 純粹經驗
   ========================================================= */
css(`.z14-pure .lay{transition:opacity .5s}
.z14-pure input[type=range]{width:100%;accent-color:#ff7b62;height:32px}
.z14-pure .lbl{display:flex;justify-content:space-between;font-size:13px;color:#a8a294;margin-top:-4px}
.z14-pure .wave{animation:z14wave 2.6s linear infinite}@keyframes z14wave{from{transform:translateX(0)}to{transform:translateX(-60px)}}
.z14-pure .pulse{animation:z14pulse 3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes z14pulse{to{transform:scale(1.06)}}`);
const PURE=[
 {n:'聆聽音樂',obj:'音樂',th:['我在聽音樂','這是空氣的振動'],jd:['這是大提琴','我覺得很好聽'],q:'被美妙的音樂奪去心神，物我相忘，天地之間只有一片樂聲。'},
 {n:'攀上懸崖',obj:'岩壁',th:['我在攀爬','這是一塊岩石'],jd:['這塊石很滑','我快要力竭了'],q:'全神貫注地攀上懸崖，手腳與岩壁之間只有一連串知覺，沒有旁觀的「我」。'},
 {n:'熟練地演奏',obj:'樂曲',th:['我在彈琴','手指按著琴鍵'],jd:['下一個音是 C','剛才彈錯了'],q:'音樂家演奏熟練的樂曲，演奏者與樂曲合而為一，只有一個連續的知覺之流。'}];
AN.z15pure=el=>{
  let ex=0,r=0,play=null;const u=++UID;
  el.innerHTML=head('互動','純粹經驗：「我」是甚麼時候出現的？')+tabs(PURE.map(p=>p.n),0)+
   `<div class="z14-pure z14-anim"><svg class="z14-svg" viewBox="0 0 640 320" role="img" aria-label="主客未分到主客分離的示意"></svg>
   <label style="display:block;margin-top:8px;color:#d6d0c3">反省的程度 <span class="rv" style="color:#ffd23f;font-weight:700"></span></label>
   <input type="range" min="0" max="100" value="0" aria-label="反省的程度">
   <div class="lbl"><span>純粹經驗</span><span>反省</span><span>判斷</span></div>
   <div class="z14-row"><button class="an-b p" data-play>▶ 慢慢回過神來</button><button class="an-b" data-back>回到純粹經驗</button></div></div>
   <div class="z14-cap" aria-live="polite"></div>`;
  const sv=el.querySelector('svg'),rng=el.querySelector('input'),cap=el.querySelector('.z14-cap');
  const figure=k=>k==1
    ?`<g transform="translate(286,262)"><path d="M0,-90 C-6,-70 -8,-50 -4,-30 L-14,0 M-4,-30 L8,-4" stroke="currentColor" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0,-84 L22,-110 M-2,-70 L24,-66" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="2" cy="-104" r="14" fill="currentColor"/></g>`
    :k==2?`<g transform="translate(210,262)"><circle cx="0" cy="-118" r="16" fill="currentColor"/><path d="M-20,-100 Q0,-108 20,-100 L24,-40 L-24,-40Z" fill="currentColor"/><path d="M14,-90 Q40,-80 58,-62 M-10,-88 Q22,-72 50,-60" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-24,-40 L-24,0 M20,-40 L28,0" stroke="currentColor" stroke-width="9" stroke-linecap="round"/></g>`
    :`<g transform="translate(200,262)"><circle cx="0" cy="-120" r="17" fill="currentColor"/><path d="M-26,-98 Q0,-108 26,-98 L30,-20 L-30,-20Z" fill="currentColor"/><path d="M-30,-20 L-24,0 M30,-20 L24,0" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M-12,-128 q-14,4 -12,22 M12,-128 q14,4 12,22" stroke="currentColor" stroke-width="4" fill="none"/></g>`;
  const object=k=>k==1
    ?`<path d="M318,112 L430,118 L452,170 L424,226 L462,300 L318,306 Z" fill="currentColor"/><path d="M350,150 l20,10 M390,200 l-18,12 M360,260 l24,6" stroke="#14120f" stroke-width="3" opacity=".35"/>`
    :k==2?`<g><rect x="262" y="186" width="200" height="70" rx="6" fill="currentColor"/>${Array.from({length:12},(_,j)=>`<rect x="${266+j*16}" y="190" width="14" height="44" fill="#f2eee4" opacity=".9"/>`).join('')}${[0,1,3,4,5,7,8,10].map(j=>`<rect x="${276+j*16}" y="190" width="9" height="26" fill="#14120f"/>`).join('')}</g>`
    :`<g transform="translate(470,118) scale(.78) translate(-470,-30)"><path d="M470,90 C450,70 450,40 470,30 C490,40 490,70 470,90 C500,110 505,160 470,190 C435,160 440,110 470,90Z" fill="currentColor"/><path d="M470,190 L470,250 M462,60 L478,60" stroke="currentColor" stroke-width="4"/></g>`;
  const build=()=>{const p=PURE[ex];
    const waves=Array.from({length:4},(_,j)=>`<path class="wave" d="M0,${136+j*24} ${Array.from({length:12},()=>`q15,${-8-j*3} 30,0 q15,${8+j*3} 30,0`).join(' ')}" fill="none" stroke-width="3" style="animation-delay:${-j*.6}s;animation-duration:${2.2+j*.4}s"/>`).join('');
    sv.innerHTML=`<defs><radialGradient id="z14pu${u}"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset=".7" stop-color="#ff9b5a" stop-opacity=".18"/><stop offset="1" stop-color="#ff9b5a" stop-opacity="0"/></radialGradient>
      <clipPath id="z14pc${u}"><rect width="640" height="320"/></clipPath></defs>
      <rect width="640" height="320" fill="#14120f"/>
      <ellipse class="lay glow pulse" cx="330" cy="170" rx="300" ry="170" fill="url(#z14pu${u})"/>
      <g class="lay wv" clip-path="url(#z14pc${u})" stroke="#ffd27a">${ex==1?'':waves}</g>
      <g class="lay obj" style="color:#d9a24a">${object(ex)}</g>
      <g class="lay fig" style="color:#e9b85c">${figure(ex)}</g>
      <line class="lay div" x1="${[340,312,244][ex]}" x2="${[340,312,244][ex]}" y1="104" y2="312" stroke="#f2eee4" stroke-width="2.5" stroke-dasharray="8 6"/>
      <g class="lay lab"><rect x="${[90,150,60][ex]}" y="278" width="110" height="34" rx="17" fill="#2f5d8a"/><text x="${[145,205,115][ex]}" y="300" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">我（主觀）</text>
       <rect x="${[410,470,480][ex]}" y="278" width="130" height="34" rx="17" fill="#9a6b1f"/><text x="${[475,535,545][ex]}" y="300" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${p.obj}（客觀）</text></g>
      <g class="lay one"><text x="330" y="44" text-anchor="middle" font-size="18" font-weight="700" fill="#ffe8a0">只有${ex==0?'一片樂聲':ex==1?'一連串的攀爬':'一道流動的樂音'}</text><text x="330" y="68" text-anchor="middle" font-size="14" fill="#d6c08a">沒有「我」，也沒有「${p.obj}」</text></g>
      <g class="lay th">${p.th.map((t,j)=>`<g transform="translate(${j?330:24},10)"><rect width="${(t.length+2)*15.5+20}" height="36" rx="18" fill="#26221d" stroke="#7fb0e6"/><text x="10" y="24" font-size="15" fill="#d6e4f5">「${t}」</text></g>`).join('')}</g>
      <g class="lay jd">${p.jd.map((t,j)=>`<g transform="translate(${j?330:24},54)"><rect width="${(t.length+2)*15.5+20}" height="36" rx="18" fill="#26221d" stroke="#ffd23f"/><text x="10" y="24" font-size="15" fill="#ffe8a0">「${t}」</text></g>`).join('')}</g>`;
    upd()};
  const upd=()=>{const f=r/100,q=s=>sv.querySelector('.'+s),p=PURE[ex];
    const sm=(a,b)=>Math.max(0,Math.min(1,(f-a)/(b-a)));
    q('glow').style.opacity=1-sm(.1,.55);q('one').style.opacity=1-sm(0,.3);
    q('div').style.opacity=sm(.25,.55);q('lab').style.opacity=sm(.3,.6);q('th').style.opacity=sm(.45,.7);q('jd').style.opacity=sm(.72,.95);
    q('fig').style.color=f<.3?'#e9b85c':'#7fb0e6';q('obj').style.color=f<.3?'#d9a24a':'#c98d3a';q('wv').style.opacity=f<.3?1:.45;
    q('fig').style.opacity=f<.3?.55+f:1;
    el.querySelector('.rv').textContent=f<.25?'純粹經驗':f<.7?'反省：主客分開':'判斷：概念加了上去';
    cap.innerHTML=f<.25?`<p><b>純粹經驗。</b>${p.q}在這一刻，經驗是一個整體，沒有一個「我」在旁觀，也沒有一件「東西」被觀看。</p><p>試拖動滑桿，或按「慢慢回過神來」。</p>`
      :f<.7?`<p><b>反省開始了。</b>一條線把經驗切成兩半：這邊是「我」，那邊是「${p.obj}」。西田說，「這是空氣的振動」「是我在聽它」這類想法，是我們<b>離開</b>了實在的真景、加以反省才產生的。</p>`
      :`<p><b>判斷與概念加了上去。</b>「${p.jd[0]}」「${p.jd[1]}」：經驗被放進概念和評價之中。這些都有用，科學和日常生活都需要它們；但西田提醒，它們是從純粹經驗<b>分化</b>出來的。不是先有個人才有經驗，而是先有經驗才有個人。</p>`};
  const stop=()=>{if(play){clearInterval(play);play=null}};
  const go=to=>{stop();if(reduce()){r=to;rng.value=r;upd();return}play=setInterval(()=>{if(!el.isConnected){stop();return}const d=to>r?1:-2;r=d>0?Math.min(to,r+d):Math.max(to,r+d);if(r==to)stop();rng.value=r;upd()},60)};
  rng.addEventListener('input',()=>{stop();r=+rng.value;upd()});
  el.querySelector('[data-play]').addEventListener('click',()=>go(100));
  el.querySelector('[data-back]').addEventListener('click',()=>go(0));
  el.querySelector('.z14-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ex=+b.dataset.k;el.querySelectorAll('.z14-tabs button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});stop();r=0;rng.value=0;build()});
  build();};

/* ===================== 你來對話 ===================== */
const T=E.talk;
if(T){
/* ---- 14-1 私隱：學校的鏡頭 ---- */
AN.t14_privacy=T({title:'你是學生代表：學校要在課室裝鏡頭',boardTitle:'雙方的論點',you:'你（學生會代表）',
intro:'虛構情境。學校打算在每個課室安裝閉路電視，並要求同學在學校網絡安裝記錄上網紀錄的程式，理由是防止欺凌和作弊。校長約見你。',
cast:{pr:{n:'校長',c:'#2f5d8a'},sw:{n:'駐校社工',c:'#5b6b3a'}},start:'a',nodes:{
a:{w:'pr',t:'鏡頭和上網紀錄都只是為了保護大家。你沒有做錯事，應該不介意吧？',b:[{id:'p1',t:'校長：沒做錯事就不用怕'}],choices:[
 {t:'也對，我沒有甚麼要隱瞞，裝吧。',go:'b1',b:[{id:'y1',t:'你：我沒有甚麼要隱瞞'}],tag:'weak'},
 {t:'問題不在我有沒有做錯事，而在資料會被怎樣使用。',go:'b2',b:[{id:'y1',t:'你：關鍵是資料怎樣被使用'}],tag:'good'},
 {t:'這是侵犯私隱，私隱是絕對的權利，完全不可以！',go:'b3',b:[{id:'y1',t:'你：私隱是絕對的'}],tag:'bold'}]},
b1:{w:'pr',t:'太好了。那麼你也不介意我們把上網紀錄交給家長，和合作的補習社分析學習習慣吧？',choices:[
 {t:'這……不太好吧。給學校看是一回事，給補習社是另一回事。',go:'c0',b:[{id:'y1',s:'broken',why:'你其實在乎資料流向誰，不只在乎有沒有秘密'}],tag:'good'},
 {t:'沒問題，反正我沒做錯事。',go:'c2',tag:'weak'}]},
c0:{w:'pr',t:'可是資料都是一樣的資料，為甚麼換了人看就有問題？',choices:[
 {t:'因為我上網時，預期的是學校為了教學而管理，不是商業機構拿來推銷。資料離開了原本的情境。',go:'c1',b:[{id:'k1',t:'情境完整性：資料流動要符合原本情境的規範',s:'good'}],tag:'good'},
 {t:'我說不出理由，只是覺得不舒服。',go:'c1',b:[{id:'k1',t:'直覺：資料流向誰很重要（理由待補充）'}],tag:'weak'}]},
c2:{w:'_',t:'一個學期後。系統運作順利，沒有人被抓到做壞事。',next:'c2b'},
c2b:{w:'sw',t:'最近很少同學來找我談情緒問題。有同學私下說，不敢在學校網絡搜尋「抑鬱」「性取向」之類的字，怕被記錄、被家長或補習社知道。',b:[{id:'k2',t:'寒蟬效應：人因為被記錄而自我審查',why:'沒有人做錯事，卻有人受傷害'}],choices:[
 {t:'原來「沒有甚麼要隱瞞」不等於「沒有甚麼會受傷害」。',go:'z1',b:[{id:'y1',s:'broken',why:'私隱保護的不只是秘密'}],tag:'good'},
 {t:'他們不搜尋那些東西，也沒甚麼損失吧。',go:'z2',tag:'weak'}]},
b2:{w:'pr',t:'資料只會用來防止欺凌，我可以保證。',choices:[
 {t:'今天的用途是防欺凌；但資料保存下來，明天換了校長、改了政策，就可能用來做別的事。',go:'c1',b:[{id:'k3',t:'次級使用：資料被挪作他用',s:'good'}],tag:'good'},
 {t:'即使只為防欺凌，把每個人每天的影像和上網紀錄拼起來，可以看出他的交友、健康、信仰。',go:'c1',b:[{id:'k4',t:'聚合：無害的碎片拼合起來會揭示很多',s:'good'}],tag:'good'}]},
b3:{w:'pr',t:'去年有同學在課室被欺凌，沒有證據，受害人很無助。如果私隱是絕對的，你怎樣向他交代？',b:[{id:'p2',t:'校長：防止欺凌是真實的需要'}],choices:[
 {t:'你說得對，私隱不是絕對的。但措施必須相稱。',go:'c1',b:[{id:'y1',s:'broken',why:'私隱可以與其他價值權衡'}],tag:'good'},
 {t:'那是另一回事，私隱就是不可侵犯。',go:'b4',tag:'weak'}]},
b4:{w:'pr',t:'那麼警方查案也不能申請搜查令？醫生也不能看你的病歷？幾乎所有權利都要與別的權利權衡。',choices:[{t:'……好吧，我同意要權衡，但要有條件。',go:'c1',b:[{id:'y1',s:'broken',why:'絕對化的立場難以成立'}],tag:'good'}]},
c1:{w:'pr',t:'那你有甚麼方案？我總不能甚麼都不做。',choices:[
 {t:'只在走廊和入口裝鏡頭，課室不裝，也不記錄上網紀錄。',go:'d1',tag:'bold'},
 {t:'可以裝，但要列明用途、三十日後自動刪除、只在有投訴時由獨立小組查看，同學可以查閱自己的紀錄。',go:'d2',b:[{id:'k5',t:'方案：目的明確、限時刪除、獨立監察、可查閱',s:'good'}],tag:'good'},
 {t:'讓全校同學投票決定。',go:'d3',tag:'weak'}]},
d1:{w:'pr',t:'但欺凌往往在課室裏發生，走廊的鏡頭幫不了忙。',choices:[
 {t:'那就加上嚴格的條件，在課室裝，但列明用途、限時刪除、獨立監察。',go:'d2',b:[{id:'k5',t:'方案：目的明確、限時刪除、獨立監察、可查閱',s:'good'}],tag:'good'},
 {t:'也可以用侵擾較少的方法：增加老師巡視、設立匿名舉報、訓練學生大使。',go:'d4',b:[{id:'k6',t:'最少侵擾原則：先考慮其他方法',s:'good'}],tag:'good'}]},
d3:{w:'pr',t:'投票很民主。可是如果七成同學贊成，那三成不想被拍的同學怎麼辦？私隱可以由多數決定嗎？',choices:[
 {t:'多數決定就是公平。',go:'d5',tag:'weak'},
 {t:'不可以。所以需要必要、相稱、監察這些原則保護少數。',go:'d2',b:[{id:'k5',t:'方案：目的明確、限時刪除、獨立監察、可查閱',s:'good'}],tag:'good'}]},
d5:{w:'pr',t:'如果多數人投票決定公開所有人的病歷，這也公平嗎？',choices:[{t:'不公平。有些權利不應由多數投票拿走，我們要訂下原則。',go:'d2',b:[{id:'k5',t:'方案：目的明確、限時刪除、獨立監察、可查閱',s:'good'}],tag:'good'}]},
d2:{w:'pr',t:'你的方案比我原本的複雜得多，也麻煩得多。不過我承認，這樣同學比較容易信任學校。我會交給校董會討論。',end:true,sum:'<p>你得出的方案，正是私隱法律常用的原則：<b>目的明確、必要、相稱、限時保留、獨立監察、當事人可查閱</b>（可對照香港《個人資料（私隱）條例》的保障資料原則）。問題由「要不要監控」變成「在甚麼條件下可以接受」。</p>'},
d4:{w:'pr',t:'這些方法不會留下大量資料，也不會令同學覺得被監視。我會先試行，再看是否還需要鏡頭。',end:true,sum:'<p>你運用了比例原則中的「最少侵擾」：如果有侵擾較少的方法可以達到同樣目的，就應該先用它。這條路避開了圓形監獄的效應，但也要準備回答：如果這些方法不足夠呢？</p>'},
z1:{w:'sw',t:'對。私隱保護的，也包括人可以安心探索、求助、犯錯的空間。',end:true,sum:'<p>你走了「我沒有甚麼要隱瞞」那條路，然後親眼看見它的問題：沒有人做錯事，卻出現了<b>寒蟬效應</b>，而且資料流到了原本情境以外。這正是索洛夫的論點：私隱的價值不只是隱藏壞事。</p>'},
z2:{w:'sw',t:'損失是看不見的：一個本來會求助的同學沒有求助。圓形監獄最厲害的地方，就是令人自動不做某些事，而沒有人發現。',end:true,sum:'<p>這個結局提醒我們：監控的傷害往往是<b>看不見的</b>。傅柯說被觀看的人會把目光內化；最成功的監控，是令人連「想做」也不再想。你可以重新開始，試試另一條路。</p>'}}});
at('l14-1',2,'t14_privacy');

/* ---- 14-2 演算法：倫理委員會 ---- */
AN.t14_algo=T({title:'你是工程師：向倫理委員會交代你的風險評分系統',boardTitle:'委員會的紀錄',you:'你（科技公司工程師）',
intro:'虛構情境，數字與動畫的示範數字相同（並非真實數據）。你的公司向某地法院推銷一個再犯風險評分系統。A 組的實際再犯率是 62%，B 組是 38%。委員會要你回答質詢。',
cast:{ch:{n:'委員會主席（法律學者）',c:'#2f5d8a'},cm:{n:'社區代表',c:'#7a4b8c'}},start:'a',nodes:{
a:{w:'ch',t:'你說系統「公平」。請問你所說的公平是甚麼意思？',choices:[
 {t:'同一個分數在兩組代表同樣的再犯風險。分數是校準的。',go:'b1',b:[{id:'f1',t:'你的標準：校準（同分同風險）'}],tag:'good'},
 {t:'系統沒有使用種族或族群資料，所以是公平的。',go:'b2',b:[{id:'f1',t:'你的標準：不使用族群資料'}],tag:'weak'},
 {t:'系統比人類法官更準確，所以更公平。',go:'b3',b:[{id:'f1',t:'你的標準：比人類準確'}],tag:'bold'}]},
b2:{w:'ch',t:'可是你用了住址、家人是否曾被捕、就業紀錄。這些變數與族群高度相關。不寫「族群」這一欄，偏差不會因此消失。',b:[{id:'f1',s:'broken',why:'代理變數令偏差從後門進入'}],next:'a2'},
b3:{w:'ch',t:'更準確不等於更公平。整體準確率高，仍然可以對某一組人特別不利。我想知道的是：錯誤落在誰身上？',b:[{id:'f1',s:'broken',why:'準確率是整體數字，不說明錯誤的分佈'}],next:'a2'},
a2:{w:'ch',t:'那麼換個問法：同一個分數，在兩組代表同樣的風險嗎？',choices:[{t:'是的，我們做過檢查，分數在兩組都是校準的。',go:'b1',b:[{id:'f2',t:'你的標準：校準（同分同風險）'}],tag:'good'}]},
b1:{w:'cm',t:'我是社區代表。我們社區的人，即使沒有再犯，被評為高風險的比例是另一組的好幾倍。我的鄰居因此保釋被拒，最後證實他甚麼也沒做。你說這公平？',b:[{id:'c1',t:'社區代表：A 組無辜者的誤判率遠高於 B 組'}],choices:[
 {t:'這是因為 A 組本身的再犯率較高，數字反映現實，不是系統的錯。',go:'c1',tag:'weak'},
 {t:'你說得對，這是一個真實的代價。我可以調校，令兩組的誤判率相等。',go:'c2',b:[{id:'f3',t:'建議：兩組用不同門檻，令誤判率相等'}],tag:'bold'},
 {t:'兩種公平在數學上不能同時滿足，這要由委員會作價值選擇，不是我能決定的。',go:'c3',b:[{id:'k1',t:'不可能結果：基本比率不同時，校準與誤判率相等不能兼得',s:'good'}],tag:'good'}]},
c1:{w:'cm',t:'「現實」？那些數字是過去的拘捕紀錄。我們社區警察巡邏得多，被捕的人自然多。你的系統把巡邏政策當成了我們的「風險」。',b:[{id:'c2',t:'數據偏差：拘捕紀錄不等於犯罪紀錄'}],choices:[
 {t:'……我沒想過這一點。那麼數據本身可能帶有過去的不公。',go:'c3',b:[{id:'k2',t:'承認：數據是過去的鏡子',s:'good'}],tag:'good'},
 {t:'我們只能用現有的數據，這不是工程師的責任。',go:'c4',tag:'weak'}]},
c4:{w:'ch',t:'開發者說只是提供工具，法官說只是參考分數，政府說系統經過審核。每個人都只負一點點責任。那麼當一個無辜的人被拒保釋，誰負責？',b:[{id:'c3',t:'問責缺口：人人都只負一點責任'}],choices:[
 {t:'也許我們至少要公開模型的運作，讓被評分的人可以質疑。',go:'d2',b:[{id:'k3',t:'透明與申訴：被評分者可以知道理由和質疑',s:'good'}],tag:'good'},
 {t:'模型是商業秘密，不能公開。',go:'z3',tag:'weak'}]},
c2:{w:'ch',t:'你要對兩組用不同門檻？那麼同樣得 4 分的兩個人，一個被當作高風險，一個不是，只因為他們屬於不同組別。這不是公然的差別對待嗎？',b:[{id:'f3',s:'broken',why:'破壞校準：同分不同待遇'}],choices:[
 {t:'是的，兩個標準不能同時滿足。所以這是價值選擇。',go:'c3',b:[{id:'k1',t:'不可能結果：基本比率不同時，校準與誤判率相等不能兼得',s:'good'}],tag:'good'},
 {t:'那我再想想，一定有一個方法可以同時做到。',go:'c5',tag:'weak'}]},
c5:{w:'_',t:'你回去調校了一整晚，嘗試每一個門檻組合。只要兩組的實際再犯率不同，總有一格不相等。',next:'c3x'},
c3x:{w:'ch',t:'這不是你技術不夠好。Kleinberg 等人在 2016 年證明了：除非預測完美，或兩組基本比率相同，否則做不到。',b:[{id:'k1',t:'不可能結果：基本比率不同時，校準與誤判率相等不能兼得',s:'good'}],next:'c3'},
c3:{w:'ch',t:'好。既然要選擇，你作為專業人士，有甚麼建議？',choices:[
 {t:'在保釋這類涉及自由的決定，誤判無辜的代價最高，應優先令誤判率低而且平均，並公開這個選擇。',go:'d1',b:[{id:'k4',t:'建議：優先保護無辜者，公開取捨',s:'good'}],tag:'good'},
 {t:'也許這個工具根本不應用於剝奪自由的決定，只用來分配支援服務。',go:'d3',b:[{id:'k5',t:'建議：改變用途，由懲罰改為支援',s:'good'}],tag:'bold'}]},
d1:{w:'cm',t:'這比之前誠實。至少我們知道系統選了甚麼，也可以在公開討論中反對。',end:true,sum:'<p>你承認了公平的不可能結果，並把技術問題還原為<b>價值選擇</b>：哪一種錯誤代價更高、由誰承擔。這呼應布萊克斯通的立場：寧可放走有罪者，也不冤枉無辜。關鍵是這個選擇要公開，接受問責。</p>'},
d2:{w:'ch',t:'公開理由、容許申訴，這是程序正義的基本要求。我們會把這列為使用的條件。',end:true,sum:'<p>你由「這不是我的責任」走到「被評分的人有權知道理由」。這處理的是<b>問責缺口</b>：當決定由人與機器共同作出，至少要確保受影響的人看得見、問得到、能上訴。</p>'},
d3:{w:'ch',t:'有意思。同一個預測，用來決定誰坐牢，和用來決定誰先得到輔導，倫理代價完全不同。',end:true,sum:'<p>你改變了問題：與其爭論怎樣令懲罰性的評分公平，不如問<b>預測應該用來做甚麼</b>。被誤判為「需要支援」的代價，遠低於被誤判為「危險」。演算法的倫理，很大程度取決於它被放進怎樣的制度。</p>'},
z3:{w:'cm',t:'那麼我的鄰居連自己為甚麼被拒保釋都無法知道。這和卡夫卡《審判》裏的主角有甚麼分別？',end:true,sum:'<p>這個結局停在黑箱裏。2016 年的 COMPAS 爭議中，被告確實無法得知專有算法的細節。你可以重新開始，看看承認取捨、公開理由會帶來甚麼不同。</p>'}}});
at('l14-2',2,'t14_algo');

/* ---- 14-3 基因編輯：診所裏的選擇 ---- */
AN.t14_gene=T({title:'你是準父母：要不要為胚胎做選擇？',boardTitle:'你的理由',you:'你（準父母）',
intro:'虛構的近未來情境。你和伴侶正在做試管嬰兒。兩位顧問的觀點分別根據桑德爾與薩伏列斯庫的著作改編，但他們是虛構人物，說話不是兩位學者的原話。',
cast:{gc:{n:'遺傳輔導員',c:'#5b6b3a'},me:{n:'梅教授（傾向桑德爾觀點）',c:'#7a4b8c'},sa:{n:'沙博士（傾向薩伏列斯庫觀點）',c:'#2f5d8a'}},start:'a',nodes:{
a:{w:'gc',t:'檢測結果出來了。你們有五個胚胎，其中兩個帶有令人在中年患上嚴重腦退化病的基因。另外，化驗所還提供一項新服務：預測哪個胚胎將來記憶力較好。你們想怎樣做？',choices:[
 {t:'先排除帶致病基因的兩個，其他的不再挑選。',go:'b1',b:[{id:'y1',t:'你：只避免嚴重疾病'}],tag:'good'},
 {t:'既然可以，就選記憶力預測最好的那個。',go:'b2',b:[{id:'y1',t:'你：選擇預期最好的'}],tag:'bold'},
 {t:'我們不想挑選，接受隨機植入。',go:'b3',b:[{id:'y1',t:'你：完全不挑選'}],tag:'bold'}]},
b1:{w:'sa',t:'我明白。但請問：為甚麼避免疾病可以，提升記憶力就不可以？兩者都是令孩子的人生更好。你們會為孩子請補習老師嗎？',choices:[
 {t:'會。但補習是孩子可以參與、可以拒絕的；基因在他出生前就決定了。',go:'c1',b:[{id:'k1',t:'區分：教育需要孩子參與，基因選擇不能撤回',s:'good'}],tag:'good'},
 {t:'因為疾病是「不正常」，記憶力一般是「正常」。治療可以，增強不可以。',go:'c2',b:[{id:'k2',t:'界線：治療 vs 增強（正常功能）'}],tag:'weak'}]},
c2:{w:'sa',t:'那麼疫苗呢？它令免疫力超越正常。還有，一個孩子因病矮小、另一個因遺傳矮小，處境一樣，為甚麼只有前者可以幫？',b:[{id:'k2',s:'broken',why:'疫苗、生長激素等難例令界線模糊'}],choices:[
 {t:'好吧，界線不清楚。但我還是覺得挑選記憶力有些不對勁，只是說不出來。',go:'c3',tag:'good'},
 {t:'你說服了我。那就也選記憶力最好的。',go:'b2',b:[{id:'y1',t:'你：改為選擇預期最好的'}],tag:'bold'}]},
c3:{w:'me',t:'也許不對勁的地方，不在結果，而在態度。為人父母，是學習接受一個不是你設計的人。當你開始挑選，你會不會也開始期望他「符合規格」？',b:[{id:'k3',t:'梅教授：問題在主宰的態度，而非結果',s:'good'}],next:'c1'},
c1:{w:'me',t:'而且如果一切都可以選，孩子將來記性不好，會不會變成你們的「錯」？責任會無限膨脹。',choices:[
 {t:'對，我不想孩子覺得自己是我們訂造的產品。我們只避免嚴重疾病。',go:'d1',b:[{id:'k4',t:'你的決定：預防嚴重疾病，不作增強挑選',s:'good'}],tag:'good'},
 {t:'但如果我們明明有能力令他的人生更好，卻不做，這不也是一種責任嗎？',go:'d2',b:[{id:'k5',t:'沙博士的立場：有道德理由選擇最好的',s:'good'}],tag:'bold'}]},
b2:{w:'gc',t:'要提醒你們：記憶力的預測只是統計上的傾向，準確度有限；而且同一組基因可能與其他特質相關，有些影響目前仍未知道。',b:[{id:'k6',t:'事實：多基因預測只是機率，影響未明'}],next:'b2b'},
b2b:{w:'sa',t:'即使如此，根據現有資料選擇預期最好的，在道德上是有理由的；這是你們的選擇，國家不應強迫你們，也不應禁止你們。',b:[{id:'k5',t:'沙博士的立場：有道德理由選擇最好的',s:'good'}],choices:[
 {t:'那如果將來大家都選，記憶力普通的孩子會不會被看不起？',go:'d3',b:[{id:'k7',t:'憂慮：社會壓力與歧視'}],tag:'good'},
 {t:'對，這是我們的自由，別人管不著。',go:'d2',tag:'bold'}]},
b3:{w:'gc',t:'連那兩個帶嚴重致病基因的胚胎也不排除？如果植入了其中一個，孩子大約四、五十歲就會發病。',choices:[
 {t:'那還是排除它們吧。避免嚴重疾病和挑選特質是兩回事。',go:'c1',b:[{id:'y1',t:'你：只避免嚴重疾病'}],tag:'good'},
 {t:'是的，我們接受任何一個孩子，生命是禮物。',go:'d4',tag:'bold'}]},
d4:{w:'sa',t:'我尊重你們。但請想想：如果出生後才發現同樣的病，有治療方法你們一定會用。為甚麼出生前可以避免卻不避免？',b:[{id:'k8',t:'質疑：「禮物」論證是否也要拒絕醫療？'}],choices:[
 {t:'……你說得有道理。接受禮物，不等於拒絕避免苦難。',go:'d1',b:[{id:'k4',t:'你的決定：預防嚴重疾病，不作增強挑選',s:'good'}],tag:'good'},
 {t:'我們還是堅持，這是我們的信念。',go:'z4',tag:'bold'}]},
d1:{w:'me',t:'這是很多人會選的中間路線。但你們要準備好解釋：你們把線畫在哪裏，為甚麼。',end:true,sum:'<p>你在「治療／增強」之間畫了一條線，理由不是那條線本身清晰，而是<b>態度</b>和<b>責任</b>：預防嚴重苦難，但不把孩子當成設計品。這接近桑德爾的立場，也是不少國家規管胚胎篩選的做法。</p>'},
d2:{w:'sa',t:'這正是生育善行原則的核心：在可以選擇時，有道德理由選擇預期人生最好的孩子。',end:true,sum:'<p>你接受了薩伏列斯庫式的論證：不作為也是一種選擇。要繼續思考的是批評者的問題：「最好」由誰定義？預測是否可靠？當人人都選擇，社會會怎樣看待沒有被選擇的特質？</p>'},
d3:{w:'me',t:'這正是殘障權利倡議者和許多倫理學者的擔憂：個人的自由選擇加起來，可能變成整個社會的壓力。',end:true,sum:'<p>你看到了個人選擇與社會後果之間的張力。薩伏列斯庫強調反對國家強迫；批評者則指出，即使沒有強迫，普遍的篩選也可能形成「軟強制」，並傳遞某些人「不值得出生」的訊息。</p>'},
z4:{w:'gc',t:'我們會尊重你們的決定，也會提供完整的資訊和支援。',end:true,sum:'<p>你堅持了「接受一切」的立場。它的力量在於對生命的謙卑；它的挑戰是：如何回應「為甚麼可以在出生後治療，卻不在出生前避免」。桑德爾本人並不反對治療疾病；這條路比他走得更遠。</p>'}}});
at('l14-3',3,'t14_gene');

/* ---- 14-4 公地：牧人談判 ---- */
AN.t14_commons=T({title:'你是牧人：草地快不夠了，大家要談一談',boardTitle:'協議草案',you:'你（四個牧人之一）',
intro:'虛構情境，配合上面的公地模擬。四個牧人共用一片草地，草越來越稀。今晚大家在村口開會。',
cast:{ch:{n:'老陳',c:'#9a6b1f'},fo:{n:'阿芳',c:'#2f5d8a'},kg:{n:'阿強',c:'#c2311d'}},start:'a',nodes:{
a:{w:'ch',t:'今年羊瘦了很多。再這樣下去，草地撐不過兩年。大家說怎麼辦？',choices:[
 {t:'我們訂個上限，每家最多三隻羊。',go:'b1',b:[{id:'r1',t:'提議：每家上限三隻'}],tag:'good'},
 {t:'把草地分成四塊，各管各的。',go:'b2',b:[{id:'r1',t:'提議：私有化，分成四塊'}],tag:'bold'},
 {t:'我家孩子要交學費，我今年還得多養兩隻。其他人減吧。',go:'b3',b:[{id:'r1',t:'提議：我多養，其他人減'}],tag:'weak'}]},
b3:{w:'kg',t:'哈，那我也要多養三隻，我也有孩子要養。你多養，我少養，草地被你吃，我還虧了，我才不傻。',b:[{id:'r1',s:'broken',why:'每個人都這樣想，就是公地悲劇'}],choices:[
 {t:'……如果大家都這樣想，草地很快就完了。好吧，我們要訂規則。',go:'b1',b:[{id:'r2',t:'提議：每家上限三隻'}],tag:'good'},
 {t:'那各憑本事吧。',go:'z1',tag:'weak'}]},
b2:{w:'fo',t:'分成四塊？可是溪水只流過東邊，西邊那兩塊一到旱季就沒水。羊也要走動吃不同的草。有些東西分不開。',b:[{id:'r1',s:'broken',why:'有些資源（水、流動的牲畜）難以分割'}],choices:[
 {t:'那還是共用，但訂上限。',go:'b1',b:[{id:'r2',t:'提議：共用，每家上限三隻'}],tag:'good'},
 {t:'抽籤決定誰得東邊，公平。',go:'z2',tag:'bold'}]},
b1:{w:'kg',t:'上限三隻，好。可是誰知道你半夜會不會偷偷多放兩隻？我守規矩，你們不守，我就吃虧。',b:[{id:'q1',t:'問題：怎樣防止有人偷偷違規？'}],choices:[
 {t:'請鎮上的官員來管，違規就罰。',go:'c1',b:[{id:'r3',t:'監察：由外來官員執行'}],tag:'bold'},
 {t:'我們輪流巡查，大家都看得見，違規的人由大家一起處理。',go:'c2',b:[{id:'r3',t:'監察：牧人輪流互相監察',s:'good'}],tag:'good'},
 {t:'大家講誠信就好，不用監察。',go:'c3',tag:'weak'}]},
c3:{w:'_',t:'第一年，大家都守規矩。第二年，阿強家多了兩隻羊，說是「親戚寄養」。第三年，老陳也多了兩隻。',b:[{id:'q2',t:'沒有監察，信任逐漸崩塌'}],next:'c3b'},
c3b:{w:'fo',t:'我一直守規矩，結果羊最瘦的是我家。這樣下去我也不守了。',choices:[{t:'看來還是需要監察和罰則。我們重新談。',go:'c2',b:[{id:'r3',t:'監察：牧人輪流互相監察',s:'good'}],tag:'good'}]},
c1:{w:'ch',t:'官員一年才來一次，又不懂我們的草地。上次他們訂的規則，連旱季和雨季都不分。',b:[{id:'r3',s:'broken',why:'外來規則可能不合在地情況，監察成本高'}],choices:[
 {t:'那規則由我們自己訂，按季節調整；官員只負責處理我們解決不了的爭執。',go:'c2',b:[{id:'r3',t:'監察：牧人自己訂規則、互相監察',s:'good'}],tag:'good'},
 {t:'官員總比沒人管好。',go:'z3',tag:'bold'}]},
c2:{w:'fo',t:'那罰則呢？第一次違規就罰得很重，怕傷和氣。',choices:[
 {t:'第一次警告，第二次罰一隻羊的收入，再犯就暫停放牧一季。罰款分給守規矩的人。',go:'d1',b:[{id:'r4',t:'罰則：逐級加重',s:'good'}],tag:'good'},
 {t:'一律重罰，殺雞儆猴。',go:'d2',tag:'bold'}]},
d2:{w:'kg',t:'太狠了吧。萬一只是羊自己走過了界，也要重罰？這樣大家寧願不報，互相包庇。',b:[{id:'r4',t:'罰則：一律重罰（可能適得其反）',s:'broken'}],choices:[{t:'也對，那就逐級加重，也要有地方申辯。',go:'d1',b:[{id:'r4',t:'罰則：逐級加重，設申辯機制',s:'good'}],tag:'good'}]},
d1:{w:'ch',t:'好，就這樣：草地的範圍說清楚，上限按季節調整，大家輪流巡查，違規逐級罰，有爭執先在村裏談。明年再檢討。',end:true,sum:'<p>你們設計的，幾乎就是奧斯特羅姆總結的成功公地管理原則：<b>清楚的界線、在地的規則、使用者參與制訂、互相監察、逐級加重的懲罰、低成本的衝突解決</b>。公地不一定是悲劇，關鍵在制度。</p>'},
z1:{w:'_',t:'各憑本事。三年後，草地只剩下黃土。四家人都賣掉了羊。',end:true,sum:'<p>這就是哈丁描述的<b>公地悲劇</b>：每個人都做了對自己最有利的選擇，結果所有人一起受損。沒有人想毀掉草地，悲劇來自制度的空白。</p>'},
z2:{w:'fo',t:'抽到西邊的人，旱季時只能看著羊渴死。抽籤很公平，結果卻不公平。',end:true,sum:'<p>私有化把「外部成本」內部化，是哈丁提出的出路之一。但對水源、流動的牲畜、漁場、空氣這類<b>難以分割</b>的資源，它未必可行，還可能製造新的不公。</p>'},
z3:{w:'_',t:'官員訂了一條全年不變的上限。雨季草多卻不能多放，旱季草少卻沒有減。牧人們不滿，開始想辦法繞過規則。',end:true,sum:'<p>由上而下的規管（哈丁所說「經同意的互相強制」）有時有效，但如果規則脫離在地知識、監察成本又高，就可能既不合理也執行不了。奧斯特羅姆的研究強調使用者參與訂規則的重要。</p>'}}});
at('l14-4',3,'t14_commons');

/* ---- 15-1 奧義書：父親的教導 ---- */
AN.t14_tat=T({title:'你是斯韋塔克圖：父親問你一個你答不出的問題',boardTitle:'你學到的',you:'你（斯韋塔克圖）',
intro:'改編自《歌者奧義書》第六章（本站據原典改寫，對白並非逐字翻譯）。你十二歲離家拜師，學了十二年吠陀，二十四歲回家，自覺學問淵博。',
cast:{fa:{n:'父親烏達拉卡',c:'#9a6b1f'}},start:'a',nodes:{
a:{w:'fa',t:'孩子，你學成歸來，神氣十足。那麼，你有沒有求問過那個教導：藉著它，沒聽過的變成聽過，沒想過的變成想過，不知道的變成知道？',choices:[
 {t:'甚麼教導？我學了全部吠陀，還有甚麼是我不知道的？',go:'b1',tag:'bold'},
 {t:'沒有……老師似乎沒有教過。請父親教我。',go:'b2',b:[{id:'y1',t:'承認自己不知道'}],tag:'good'}]},
b1:{w:'fa',t:'你背得出所有頌歌，卻說不出它們都在說甚麼。知道很多東西，和知道「那一個」，是兩回事。',next:'b2'},
b2:{w:'fa',t:'好比一團泥土。認識了一團泥，一切泥做的東西你都認識了：瓶、碗、磚，只是名稱和形狀不同，其實都是泥。',b:[{id:'k1',t:'泥土之喻：千變萬化的形狀，本質是一'}],choices:[
 {t:'那麼萬物背後，也有一個像泥土那樣的「本質」？',go:'c1',tag:'good'},
 {t:'可是瓶和碗用途不同，怎能說只是名稱不同？',go:'c2',tag:'bold'}]},
c2:{w:'fa',t:'用途確實不同。但你問的是它們「是甚麼」。打碎了瓶，泥還在；名字和形狀來來去去，泥土沒有增減。',next:'c1'},
c1:{w:'fa',t:'去，拿一顆榕樹的果實來。把它剖開，看見甚麼？',next:'c1b'},
c1b:{w:'_',t:'你剖開果實，裏面是許多極細小的種子。父親叫你再剖開一顆種子。',choices:[
 {t:'裏面……甚麼也看不見。',go:'d1',tag:'good'},
 {t:'裏面還有更小的部分，只是太小看不見而已。',go:'d2',tag:'bold'}]},
d2:{w:'fa',t:'也許。但無論你剖到多小，那令一棵大榕樹長出來的，你始終看不見。正是從那看不見的精微之物，長出了這棵大樹。',next:'d1'},
d1:{w:'fa',t:'孩子，那精微的本質，你看不見；但這棵大榕樹，正是從它而來。要相信這一點。',b:[{id:'k2',t:'種子之喻：看不見的精微本質，是萬物之源'}],next:'e0'},
e0:{w:'fa',t:'再做一件事：把這塊鹽放進水裏，明天早上來見我。',next:'e1'},
e1:{w:'_',t:'第二天早上，你找不到那塊鹽，它已經完全溶化。父親叫你從水面、中間、底部各嚐一口，每一口都是鹹的。',choices:[
 {t:'鹽雖然看不見，卻遍在水的每一處。',go:'f1',b:[{id:'k3',t:'鹽水之喻：看不見，卻無處不在'}],tag:'good'},
 {t:'這說明鹽變成了水。',go:'f2',tag:'weak'}]},
f2:{w:'fa',t:'不，鹽沒有變成水。它一直在那裏，只是你用眼睛找不到，要用另一種方式才知道它在。',next:'f1'},
f1:{w:'fa',t:'那最精微的本質，一切存在都以它為自我。它是真實，它是阿特曼。那就是你，斯韋塔克圖。',b:[{id:'k4',t:'彼即是汝（tat tvam asi）',s:'good'}],choices:[
 {t:'所以我最深處的自我，不是這個身體、這些念頭，而就是萬物的本源，梵？',go:'g1',tag:'good'},
 {t:'可是我明明是一個獨立的人，和你、和這棵樹都不同。',go:'g2',tag:'bold'}]},
g2:{w:'fa',t:'泥做的瓶，也覺得自己和碗不同。分別是真的，但只是名與形的分別。你若只看見分別，就像只看見瓶的形狀，忘了它是泥。',b:[{id:'k5',t:'個體的分別：只是「名與形」？'}],choices:[
 {t:'我明白了：分別是表面的，本質是一。',go:'g1',tag:'good'},
 {t:'我還是不肯定。也許根本沒有一個不變的自我。',go:'z2',tag:'bold'}]},
g1:{w:'fa',t:'是的，孩子。知道了這個，就是知道了那個「沒聽過的變成聽過」的教導。',end:true,sum:'<p>你走完了烏達拉卡的教導：泥土、種子、鹽水，三個比喻都指向同一點：在多樣的名與形背後，有一個看不見卻遍在一切的本質，而它就是你最深的自我。「彼即是汝」是吠檀多哲學的核心；商羯羅據此發展出不二論。</p>'},
z2:{w:'_',t:'（旁白）你的懷疑，幾個世紀後會在另一位老師身上得到回響。佛陀教導「無我」：在身心之中找不到一個恆常不變的自我。',end:true,sum:'<p>你沒有接受「梵我一如」，而走向了佛教「無我」的方向。兩者看似相反，卻都在挑戰我們日常那個執著的、與世界對立的「我」。這也是印度哲學內部最重要的爭論之一。</p>'}}});
at('l15-1',1,'t14_tat');

/* ---- 15-2 公案：向禪師請教 ---- */
AN.t14_koan=T({title:'你是遊方僧：向禪師請教「狗子佛性」',boardTitle:'你的答案',you:'你（遊方僧）',
intro:'虛構情境，參考禪宗語錄的風格改寫。你走了很遠的路，來到一座山寺，向老禪師請教。禪師的回應沒有標準答案，看看每一條路會把你帶到哪裏。',
cast:{zm:{n:'老禪師',c:'#5d4f3c'}},start:'a',nodes:{
a:{w:'zm',t:'遠道而來，所為何事？',choices:[
 {t:'經上說一切眾生皆有佛性。請問和尚：狗子還有佛性也無？',go:'b1',tag:'good'},
 {t:'弟子想求開悟的方法。',go:'b2',tag:'bold'}]},
b2:{w:'zm',t:'喫茶去。',b:[{id:'a1',t:'禪師：「喫茶去。」'}],choices:[
 {t:'（不明所以，去喝了茶，回來再問）和尚，方法呢？',go:'b3',tag:'weak'},
 {t:'（喝了茶，甚麼也沒問）',go:'z0',tag:'bold'}]},
b3:{w:'zm',t:'茶喝了沒有？',choices:[{t:'喝了。那麼請問：狗子還有佛性也無？',go:'b1',tag:'good'}]},
b1:{w:'zm',t:'無。',b:[{id:'a1',t:'禪師：「無。」'}],choices:[
 {t:'可是經上說一切眾生皆有佛性，和尚為何說無？',go:'c1',b:[{id:'y1',t:'你：用經典反駁'}],tag:'good'},
 {t:'弟子明白了：「無」就是「空」，佛性本空。',go:'c2',b:[{id:'y1',t:'你：「無」＝空'}],tag:'bold'},
 {t:'（沉默不語）',go:'c3',tag:'bold'}]},
c1:{w:'zm',t:'你要我說「有」？那我便說「有」。有了，然後呢？',b:[{id:'y2',t:'「有」與「無」都可以說'}],choices:[
 {t:'和尚一時說有，一時說無，到底哪個是真的？',go:'d1',tag:'good'},
 {t:'那我明白了：有和無都對，因為都是方便說法。',go:'c2',b:[{id:'y1',t:'你：有無都是方便說法'}],tag:'bold'}]},
c2:{w:'zm',t:'（拿起拄杖，在地上一頓）這一下，是空不是空？',b:[{id:'y1',s:'broken',why:'用一個概念（空）去解釋，仍在思量之中'}],choices:[
 {t:'是空。',go:'d2',tag:'weak'},
 {t:'……弟子答不上來。',go:'d1',tag:'good'}]},
c3:{w:'zm',t:'沉默也是一個答案。你是真的無話可說，還是覺得沉默比較高明？',b:[{id:'y1',t:'你：以沉默回應',why:'沉默也可以是一種姿態'}],choices:[
 {t:'弟子……是想裝作明白。',go:'d1',b:[{id:'y1',s:'broken',why:'模仿的沉默仍是計算'}],tag:'good'},
 {t:'（繼續沉默）',go:'d2',tag:'bold'}]},
d2:{w:'zm',t:'學人的口舌倒是伶俐。從前有人說得好：祖關不透，心路不絕，盡是依草附木精靈。下去吧，把這個「無」字帶在身上，行住坐臥都問它。',b:[{id:'a2',t:'功課：參一個「無」字'}],next:'e1'},
d1:{w:'zm',t:'好。答不上來，才是開始。不要問我哪個是真的，也不要從經書裏找答案。把這個「無」字帶在身上，吃飯時問，走路時問，睡前也問。',b:[{id:'a2',t:'功課：參一個「無」字'}],next:'e1'},
e1:{w:'_',t:'三個月過去。你日夜參究「無」字。起初腦中全是解釋：無是空、無是否定、無是超越有無……後來解釋用盡了，只剩下一團疑問，吞不下，吐不出。',choices:[
 {t:'（繼續參，不再找解釋）',go:'f1',tag:'good'},
 {t:'（放棄，回去讀經）',go:'z1',tag:'weak'},
 {t:'（去找禪師，說出一個新的見解）',go:'f2',tag:'bold'}]},
f2:{w:'zm',t:'又是一個見解。見解越漂亮，離「無」越遠。回去。',b:[{id:'y3',t:'新見解：仍被退回',s:'broken'}],choices:[{t:'（回去繼續參）',go:'f1',tag:'good'}]},
f1:{w:'_',t:'一天清晨，你在井邊打水，水桶碰到井壁「咚」的一聲。你怔了一下。那一刻沒有「我」在聽，也沒有「聲音」被聽；沒有有，也沒有無。',next:'f3'},
f3:{w:'zm',t:'（看了你一眼）喫茶去。',end:true,sum:'<p>你走了「看話禪」的路：不解釋公案，而是讓疑問凝聚到極點，直至思量的路走到盡頭（「心路絕」）。故事中的經驗是文學描寫，禪宗並不認為能用文字證明。留意禪師最後又說「喫茶去」：悟後的生活，仍然是平常的生活。</p>'},
z0:{w:'zm',t:'（點點頭）茶好喝嗎？',end:true,sum:'<p>「喫茶去」是趙州著名的回應之一。這一路沒有艱深的討論：禪宗常說「平常心是道」，修行不在離開日常，而在日常之中。但也要小心：不追問，可能是領悟，也可能只是懶惰。只有自己知道。</p>'},
z1:{w:'_',t:'你回到經房，讀了很多關於佛性的論述，寫下一篇精妙的文章：論趙州「無」字的五種解釋。',end:true,sum:'<p>這篇文章也許很有學術價值，但按無門慧開的標準，它仍是「依草附木」：靠別人的言句活著。這個結局提醒我們：理解公案的<b>意思</b>，和公案要達到的<b>作用</b>，是兩回事。哲學研究公案，屬於前者。</p>'}}});
at('l15-2',2,'t14_koan');

/* ---- 15-3 西田：與哲學家散步 ---- */
AN.t14_nishida=T({title:'你是學生：在京都與西田幾多郎散步',boardTitle:'討論紀錄',you:'你（京都帝國大學的學生）',
intro:'改編的想像對話，背景約為 1911 年《善的研究》出版前後。西田的話根據其著作意譯和撮要，不是逐字引文。',
cast:{ni:{n:'西田幾多郎',id:'nishida'}},start:'a',nodes:{
a:{w:'ni',t:'你剛才在音樂會上聽得很入神。告訴我：在最入神的那一刻，你在想甚麼？',choices:[
 {t:'甚麼也沒想。只有音樂。',go:'b1',b:[{id:'n1',t:'入神時：只有音樂，沒有想法'}],tag:'good'},
 {t:'我在想：我正在聽一首很美的曲子。',go:'b2',tag:'bold'}]},
b2:{w:'ni',t:'真的嗎？如果你那時在想「我正在聽」，你大概已經沒有那麼入神了。試回想一下，那個念頭是在音樂最動人的時候出現，還是之後？',choices:[
 {t:'……是之後。最入神的時候，好像連「我」也沒有。',go:'b1',b:[{id:'n1',t:'入神時：只有音樂，沒有想法'}],tag:'good'},
 {t:'我確定是同時的。我一直知道自己在聽。',go:'c3',tag:'bold'}]},
c3:{w:'ni',t:'那麼你的經驗也許還不夠純粹，常人多是如此，常常一面聽一面評論。但你是否承認，有些時候，例如全神攀上懸崖，或演奏熟練的曲子，並沒有一個旁觀的「我」？',choices:[{t:'這樣說的話，是的，有這種時候。',go:'b1',b:[{id:'n1',t:'有些經驗中沒有旁觀的「我」'}],tag:'good'}]},
b1:{w:'ni',t:'這就是我說的純粹經驗。在那一刻，還沒有「這是空氣的振動」，也沒有「是我在聽它」。這些是我們離開了那個經驗，反省之後才加上去的。',b:[{id:'n2',t:'西田：主客之分來自事後反省',s:'good'}],choices:[
 {t:'可是笛卡兒說，「我思」是最確定的起點。沒有「我」，誰在經驗？',go:'c1',b:[{id:'o1',t:'反駁：經驗總要有一個經驗者'}],tag:'good'},
 {t:'那麼反省是錯的嗎？我們應該永遠停在純粹經驗裏？',go:'c2',b:[{id:'o2',t:'疑問：反省是否不好？'}],tag:'bold'}]},
c1:{w:'ni',t:'你問「誰在經驗」，這個問題已經假定先有一個「誰」，再有經驗。我的看法剛好相反：不是先有個人才有經驗，而是先有經驗才有個人。「我」是從經驗中分化出來的。',b:[{id:'n3',t:'先有經驗，後有個人',s:'good'}],choices:[
 {t:'但如果我回想那一刻，一回想就已經在反省了。我怎麼知道那時真的沒有「我」？',go:'d1',b:[{id:'o3',t:'反駁：回想本身就是反省，無法直接驗證'}],tag:'good'},
 {t:'我明白了，就像禪宗說的「主客未分」。',go:'d2',tag:'bold'}]},
c2:{w:'ni',t:'不。科學需要反省，道德需要反省，連我們此刻的對話也是反省。我只是說，反省是從純粹經驗中生出來的，不應把它當成實在的全部。',b:[{id:'o2',s:'good',t:'反省有價值，但是派生的'}],next:'c1'},
d2:{w:'ni',t:'我年輕時坐禪多年，你看出這一點並不奇怪。但我不是要把禪寫成哲學口號。禪說「不立文字」；我卻想用哲學的語言，嚴格地說出那種經驗，讓它可以與西方哲學對話。',b:[{id:'n4',t:'目標：以哲學語言表達東方的經驗'}],choices:[
 {t:'可是用語言說出「語言之前」的東西，不是自相矛盾嗎？',go:'d1',b:[{id:'o3',t:'反駁：用語言描述語言之前的經驗'}],tag:'good'},
 {t:'那麼您的哲學和詹姆士的「純粹經驗」有甚麼不同？',go:'d3',tag:'bold'}]},
d3:{w:'ni',t:'我從詹姆士那裏借了這個詞，也受了他很大啟發。但我想走得更遠：不只是描述心理現象，而是要說明，純粹經驗就是唯一的實在，善、宗教都可以由此理解。這本書因此叫《善的研究》。',b:[{id:'n5',t:'純粹經驗不只是心理學，而是實在論'}],next:'d1'},
d1:{w:'ni',t:'你說中了我自己也一直苦惱的問題。「純粹經驗」這個說法，仍然帶著心理學的味道，好像只是某人某時的一種心理狀態。',choices:[
 {t:'那麼您會放棄這個想法嗎？',go:'e1',tag:'bold'},
 {t:'也許要問的不是「某人有甚麼經驗」，而是一切經驗在「哪裏」發生？',go:'e2',b:[{id:'n6',t:'轉向：經驗發生的「場所」',s:'good'}],tag:'good'}]},
e1:{w:'ni',t:'不放棄，但要深化。我想將來要找一個更根本的說法：不是由「心」出發，而是由一切事物得以出現的那個「場所」出發。',b:[{id:'n6',t:'轉向：經驗發生的「場所」',s:'good'}],next:'e3'},
e2:{w:'ni',t:'（停下腳步）你這個問法很好。一切判斷、一切存在，都在某個場所之中出現。那最終的場所，本身不能是任何東西，否則它又需要另一個場所……',next:'e3'},
e3:{w:'_',t:'（旁白）十多年後，西田果然提出「場所的邏輯」，最終的場所稱為「絕對無」。',choices:[
 {t:'我還是覺得「沒有我」的經驗無法證實。',go:'z2',tag:'bold'},
 {t:'我想自己再找一次那種入神的經驗，看看它是怎樣「分開」的。',go:'z1',tag:'good'}]},
z1:{w:'ni',t:'很好。哲學不只是讀書，也要回到經驗本身。下次聽音樂時，留意你是在甚麼時候「回過神來」的。',end:true,sum:'<p>你接受了西田的邀請：由經驗出發，而不是由「我」出發。你也碰到了他自己的困難：「純粹經驗」容易被理解為心理狀態，這推動他後來發展「場所」與「絕對無」的思想。</p>'},
z2:{w:'ni',t:'這個懷疑是正當的。很多哲學家也這樣批評我。也許這種經驗只能在實踐中體會，像禪修一樣，而不能完全靠推論證明。',end:true,sum:'<p>你保留了一個重要的反駁：一旦回想，就已經在反省之中，「主客未分」似乎無法直接驗證。這是對西田最常見的批評之一。現象學（例如梅洛龐蒂）則從另一個進路追問：主體與世界是否真的原本分開。</p>'}}});
at('l15-3',1,'t14_nishida');
}

})();
