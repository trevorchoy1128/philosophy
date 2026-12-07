/* 哲學家對話室：引擎（資料見 data/chat/*.js，按需載入）
資料格式：
window.CHAT_DB=window.CHAT_DB||{}; CHAT_DB['socrates']={
  hello:['開場白（多個變體，隨機選一）'],
  fallback:['聽不明白或話題不在範圍時的回應（會引導到其他話題）'],
  bye:['告別語'],
  about:{ life:節點, works:節點, method:節點, others:節點 },   // 關於哲學家本人
  topics:{ 話題key:節點, ... }                                  // 話題 key 見 data/chat/topics.js
};
節點 = { r:['哲學家的回覆（多個變體）'], c:[ {u:'用戶可選的話', n:下一個節點} | {u:'…', go:'另一話題key'} ], see:'相關課堂id(可選)' }
*/
(function(){
const V=window.VIEWS=window.VIEWS||{};
const css=document.createElement('style');css.textContent=`
.ch-wrap{max-width:1480px;margin:0 auto;padding:0 max(4vw,16px) 60px;display:grid;grid-template-columns:300px minmax(0,1fr);gap:24px}
.ch-pick{position:sticky;top:76px;align-self:start;max-height:calc(100vh - 90px);overflow:auto}
.ch-pick input{width:100%;min-height:44px;font-size:16px;padding:0 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink);margin-bottom:10px}
.ch-seg{display:flex;gap:6px;margin-bottom:10px}.ch-seg button{flex:1;min-height:38px;border-radius:999px;border:1px solid var(--line);background:var(--paper)}.ch-seg button.on{background:var(--ink);color:var(--paper)}
.ch-ppl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.ch-p{display:flex;gap:8px;align-items:center;border:1px solid var(--line);border-radius:12px;background:var(--paper);padding:6px 8px;text-align:start;min-height:52px;line-height:1.3}
.ch-p b{display:block;font:700 15px "Noto Serif TC",serif}.ch-p small{color:var(--soft);font-size:11.5px}.ch-p.on{border-color:var(--red);box-shadow:0 0 0 2px var(--red) inset}.ch-p.na{opacity:.45}
.ch-main{min-width:0}
.ch-box{background:#14120f;color:#f2eee4;border-radius:20px;padding:clamp(14px,2vw,22px);display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:18px}
.ch-head{display:flex;gap:14px;align-items:center;grid-column:1/-1;border-bottom:1px solid #3a362f;padding-bottom:12px}
.ch-head h2{margin:0;font-size:24px}.ch-head small{color:#a8a294}
.ch-log{height:min(58vh,560px);overflow:auto;padding-right:4px;scroll-behavior:smooth}
.ch-m{display:flex;gap:10px;align-items:flex-start;margin:0 0 12px;animation:chIn .35s ease-out}@keyframes chIn{from{opacity:0;translate:0 8px}}
.ch-m>div{background:#24201b;border-radius:14px;padding:10px 14px;max-width:86%}.ch-m b{display:block;font-size:12.5px;color:#a8a294}.ch-m p{margin:2px 0 0;font-size:16.5px;line-height:1.8;white-space:pre-line}
.ch-m.me{flex-direction:row-reverse;text-align:right}.ch-m.me>div{background:#c2311d}.ch-m.me b{color:#ffd0c4}
.ch-ini{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#8f2a1c;color:#fff;font:900 17px "Noto Serif TC",serif;flex:none}
.ch-sys{text-align:center;color:#8f897c;font-size:13.5px;margin:6px 0 14px}
.ch-typing{display:flex;gap:5px;padding:12px 16px;background:#24201b;border-radius:14px;width:max-content;margin:0 0 12px 52px}.ch-typing i{width:7px;height:7px;border-radius:50%;background:#a8a294;animation:chDot 1s infinite}.ch-typing i:nth-child(2){animation-delay:.15s}.ch-typing i:nth-child(3){animation-delay:.3s}@keyframes chDot{50%{opacity:.25;translate:0 -3px}}
.ch-opts{display:grid;gap:8px;margin-top:10px}.ch-opts button{min-height:48px;text-align:start;border-radius:14px;border:1.5px solid #4a463e;background:#1c1915;color:#f2eee4;padding:9px 14px;line-height:1.5;font-size:15.5px;animation:chIn .35s backwards}
.ch-opts button:hover,.ch-opts button:focus-visible{border-color:#ff7b62;background:#26201a}.ch-opts button.g{border-style:dashed;color:#d6d0c3;font-size:14.5px}
.ch-in{display:flex;gap:8px;margin-top:12px}.ch-in input{flex:1;min-height:48px;font-size:16px;border-radius:12px;border:1px solid #4a463e;background:#1c1915;color:#f2eee4;padding:0 14px}.ch-in button{min-height:48px;padding:0 18px;border-radius:12px;border:0;background:#c2311d;color:#fff;font-weight:700}
.ch-side h4{margin:0 0 8px;font:700 15px "Noto Serif TC",serif;color:#ff9b86}.ch-side p{color:#d6d0c3;font-size:14.5px;margin:0 0 12px}
.ch-tp{display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start;max-height:300px;overflow-y:auto;padding:2px 4px 10px 0;margin-bottom:14px;scrollbar-width:thin;scrollbar-color:#4a463e transparent;-webkit-mask-image:linear-gradient(#000 88%,transparent);mask-image:linear-gradient(#000 88%,transparent)}.ch-tp button{min-height:34px;padding:0 10px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4;font-size:13.5px}.ch-tp button.on{background:#f2eee4;color:#14120f}
.ch-tg{display:flex;gap:2px;background:#221f1a;border-radius:10px;padding:3px;margin-bottom:8px}.ch-tg button{flex:1;min-height:32px;border:0;border-radius:8px;background:transparent;color:#a8a294;font-size:13px;white-space:nowrap;padding:0 4px}.ch-tg button small{opacity:.7;font-size:11px;margin-left:2px}.ch-tg button.on{background:#3a362f;color:#f2eee4}
.ch-tf{width:100%;min-height:32px;margin-bottom:8px;padding:0 10px;border-radius:8px;border:1px solid #3a362f;background:#1b1915;color:#f2eee4;font-size:13px}.ch-tf::placeholder{color:#7d776b}
.ch-tp.vs{display:grid;grid-template-columns:1fr 1fr;gap:4px}.ch-tp.vs button{display:flex;align-items:center;gap:6px;border-radius:10px;padding:3px 6px;text-align:left;border-color:#34302a}.ch-tp.vs button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ch-tp.vs .av,.ch-tp.vs svg,.ch-tp.vs img{flex:none}
.ch-tp .none{color:#7d776b;font-size:13px}
@media(max-width:1100px){.ch-tp{max-height:160px}}
.ch-see a{color:#ffd23f;font-size:14px}
.ch-empty{display:grid;place-items:center;text-align:center;min-height:360px;color:#a8a294;grid-column:1/-1}
.ch-stat{font-size:13px;color:var(--soft);margin-top:10px}
.ch-note{font-size:12.5px;color:#8f897c;grid-column:1/-1;margin:0}
@media(max-width:1100px){.ch-box{grid-template-columns:1fr}.ch-side{order:-1}}
@media(max-width:860px){.ch-wrap{grid-template-columns:1fr}.ch-pick{position:static;max-height:none}.ch-ppl{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:520px){.ch-ppl{grid-template-columns:repeat(2,minmax(0,1fr))}}`;document.head.appendChild(css);

const DB=()=>window.CHAT_DB||(window.CHAT_DB={});
const TOP=()=>window.CHAT_TOPICS||{};
const tmeta=(k,d)=>{const t=TOP()[k];if(t)return t;const n=d&&d.topics&&d.topics[k];if(n&&n.title)return {t:n.title,kw:n.kw||[],l:n.see};if(k.startsWith('vs_')){const p=(window.SITE||{}).P||{};const o=p[k.slice(3)];if(o)return {t:`談${o.n}`,kw:[o.n],l:n&&n.see}}return null};
const pick=a=>Array.isArray(a)?a[Math.floor(Math.random()*a.length)]:a;
let tg='idea',tq='';const TG=[['idea','思想'],['life','生活'],['vs','對談'],['c','導讀']];const tgOf=k=>k.startsWith('vs_')?'vs':k.startsWith('c_')?'c':(TOP()[k]&&TOP()[k].life)?'life':'idea';
let cur=null,topic=null,node=null,filt='all',q='',loading={},busy=false,timer=0,log=[];
const addScript=(src,cb)=>{const s=document.createElement('script');s.src=src;s.onload=()=>cb(true);s.onerror=()=>cb(false);document.head.appendChild(s)};
const loaded={};const load=(id,cb)=>{if(loaded[id])return cb(!!DB()[id]);if(loading[id])return loading[id].push(cb);loading[id]=[cb];
  const parts=['','_life','_more','_more2','_more3','_more4'].map(s=>`data/chat/${id}${s}.js`);let k=0;const next=()=>{if(k>=parts.length){loaded[id]=1;const l=loading[id];delete loading[id];l.forEach(f=>f(!!DB()[id]));return}addScript(parts[k++],next)};next()};
const countR=n=>!n?0:(n.r||[]).length+(n.c||[]).reduce((a,c)=>a+countR(c.n),0);
const countDB=d=>(d.qa||[]).reduce((a,x)=>a+(x.r||[]).length,0)+(d.hello||[]).length+(d.fallback||[]).length+(d.bye||[]).length+Object.values(d.about||{}).reduce((a,n)=>a+countR(n),0)+Object.values(d.topics||{}).reduce((a,n)=>a+countR(n),0);
const big=s=>{const t=String(s).replace(/[\s，。？！、「」『』：；,.?!]/g,'');const out=new Set();for(let i=0;i<t.length-1;i++)out.add(t.slice(i,i+2));if(t.length==1)out.add(t);return out};
const sim=(a,b)=>{const A=big(a),B=big(b);if(!A.size||!B.size)return 0;let n=0;A.forEach(x=>{if(B.has(x))n++});return n/Math.min(A.size,B.size)};
const STOPB=new Set(['甚麼','怎樣','是不','不是','你的','我們','應該','為甚','麼是','你怎','覺得','可以','一個','如何','這個','那個','是甚','有甚','你是','我是','的人','人的','自己','一些','嗎？']);
const flat=(n,dep,out)=>{if(!n||dep>2)return out;(n.r||[]).forEach(x=>out.push(x));(n.c||[]).forEach(c=>{out.push(c.u||'');flat(c.n,dep+1,out)});return out};
const ctext={};const topicText=(id,k,n)=>ctext[id+'|'+k]||(ctext[id+'|'+k]=flat(n,0,[]).join(''));
const contentBest=(id,d,text)=>{const B=[...big(text)].filter(x=>x.length==2&&!STOPB.has(x)&&/[\u4e00-\u9fff]{2}/.test(x));if(!B.length)return null;const ks=Object.keys(d.topics||{});if(!ks.length)return null;
  const tx=ks.map(k=>topicText(id,k,d.topics[k]));const df={};B.forEach(b=>{df[b]=tx.filter(t=>t.includes(b)).length});
  let bk=null,bs=0;ks.forEach((k,i)=>{let s=0;B.forEach(b=>{if(df[b]&&tx[i].includes(b))s+=Math.log(1+ks.length/df[b])});if(s>bs){bs=s;bk=k}});return bs>=2.2?bk:null};

V.dialogue={render:S=>{const ppl=(window.CHAT_PEOPLE||[]).filter(id=>S.P[id]);
  const idx=window.CHAT_INDEX||{};const total=Object.values(idx).reduce((a,x)=>a+(x.n||0),0);
  return `<div class="page-h"><h1>哲學家對話室</h1><p>選一位哲學家，和他談幸福、死亡、正義、上帝、自由……你可以點選回應，也可以自己打字發問。所有對話都是本站根據哲學家的著作與思想撰寫的模擬，用來幫助理解，並非他們真正說過的話。</p>${total?`<p class="ch-stat">語料庫：${ppl.length} 位哲學家，共 ${total.toLocaleString()} 句回覆</p>`:''}</div>
  <div class="ch-wrap"><aside class="ch-pick"><input type="search" placeholder="搜尋哲學家" aria-label="搜尋哲學家" id="chq"><div class="ch-seg">${[['all','全部'],['w','西方'],['e','東方']].map(([k,t])=>`<button data-f="${k}" class="${filt==k?'on':''}">${t}</button>`).join('')}</div><div class="ch-ppl" id="chppl"></div></aside>
  <div class="ch-main"><div class="ch-box" id="chbox"><div class="ch-empty"><div><p style="font:700 22px 'Noto Serif TC',serif;color:#f2eee4">先在左邊選一位哲學家</p><p>例如蘇格拉底、孔子、莊子、康德、尼采……</p></div></div></div></div></div>`},
 bind:(app,S)=>{const $=s=>app.querySelector(s),esc=S.esc;
  const ppl=()=>(window.CHAT_PEOPLE||[]).filter(id=>S.P[id]).map(id=>S.P[id]).filter(p=>(filt=='all'||p.r==filt)&&(!q||(p.n+p.en+p.short).toLowerCase().includes(q)));
  const drawPpl=()=>{const idx=window.CHAT_INDEX||{};$('#chppl').innerHTML=ppl().map(p=>`<button class="ch-p ${cur==p.id?'on':''} ${idx[p.id]||DB()[p.id]?'':'na'}" data-p="${p.id}">${S.AV(p,40)}<span><b>${esc(p.n)}</b><small>${esc(p.short||'')}</small></span></button>`).join('')};
  $('#chq').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();drawPpl()});
  app.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>{filt=b.dataset.f;app.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===b));drawPpl()}));
  const bubble=(who,t)=>{if(who=='sys')return `<p class="ch-sys">${t}</p>`;if(who=='me')return `<div class="ch-m me"><span class="ch-ini">你</span><div><b>你</b><p>${esc(t)}</p></div></div>`;const p=S.P[cur];return `<div class="ch-m">${S.AV(p,42)}<div><b>${esc(p.n)}</b><p>${t}</p></div></div>`};
  const drawBox=()=>{const p=S.P[cur],d=DB()[cur];if(!p)return;
    const tps=Object.keys(d.topics||{}).filter(k=>tmeta(k,d));if(!tps.some(k=>tgOf(k)==tg))tg=topic&&tps.includes(topic)?tgOf(topic):'idea';
    $('#chbox').innerHTML=`<div class="ch-head">${S.AV(p,56)}<div><h2>${esc(p.n)}</h2><small>${esc(p.en||'')} · ${esc(p.yr)} · ${esc(p.short||'')}</small></div></div>
     <div><div class="ch-log" aria-live="polite">${log.join('')}</div><div class="ch-opts"></div><form class="ch-in"><input placeholder="自己打字問${esc(p.n)}……" aria-label="輸入問題"><button>發送</button></form></div>
     <div class="ch-side"><h4>話題</h4><div class="ch-tg">${TG.filter(g=>tps.some(k=>tgOf(k)==g[0])).map(g=>`<button data-tg="${g[0]}" class="${tg==g[0]?'on':''}">${g[1]}<small>${tps.filter(k=>tgOf(k)==g[0]).length}</small></button>`).join('')}</div><input class="ch-tf" placeholder="搜尋話題……" aria-label="搜尋話題"><div class="ch-tp"></div>
      <h4>關於${esc(p.n)}</h4><p>${p.idea||''}</p><div class="ch-see"></div></div><p class="ch-note">對話為本站根據${esc(p.n)}的著作與思想撰寫的模擬，並非真實言論。</p>`;
    bindBox();drawOpts();scroll()};
  const scroll=()=>{const l=$('.ch-log');if(l)l.scrollTop=l.scrollHeight};
  const push=html=>{log.push(html);const l=$('.ch-log');if(l){l.insertAdjacentHTML('beforeend',html);scroll()}};
  const say=(text,after)=>{const l=$('.ch-log');busy=true;drawOpts();const ty=document.createElement('div');ty.className='ch-typing';ty.innerHTML='<i></i><i></i><i></i>';if(l){l.appendChild(ty);scroll()}
    clearTimeout(timer);timer=setTimeout(()=>{ty.remove();push(bubble('ph',text));busy=false;after&&after();drawOpts()},Math.min(1600,450+String(text).length*10))};
  const others=k=>(window.CHAT_PEOPLE||[]).filter(id=>id!=cur&&S.P[id]&&((window.CHAT_INDEX||{})[id]?.t||Object.keys(DB()[id]?.topics||{})).includes(k));
  const drawOpts=()=>{const o=$('.ch-opts');if(!o)return;if(busy){o.innerHTML='';return}const d=DB()[cur];let h='';
    (node&&node.c||[]).forEach((c,i)=>h+=`<button data-c="${i}">${esc(c.u)}</button>`);
    if(topic&&TOP()[topic]&&others(topic).length)h+=`<button class="g" data-g="others">其他哲學家怎樣看「${TOP()[topic].t}」？</button>`;
    h+=`<button class="g" data-g="topics">換一個話題</button>`;
    if(!topic||topic.startsWith('about:'))h+=`<button class="g" data-g="about">請介紹一下你自己</button>`;
    o.innerHTML=h;const see=app.querySelector('.ch-see');if(see){const l=(node&&node.see)||(topic&&tmeta(topic,DB()[cur])?.l);see.innerHTML=l&&S.byId[l]?`<a href="#${l}">→ 相關課堂：${esc(S.byId[l].title)}</a>`:''}
    app.querySelectorAll('.ch-tp button').forEach(b=>b.classList.toggle('on',b.dataset.t==topic))};
  const goNode=(n,k)=>{node=n;if(k)topic=k;say(pick(n.r)||'……')};
  const startTopic=(k,intro)=>{const d=DB()[cur];const n=k.startsWith('about:')?d.about?.[k.slice(6)]:d.topics?.[k];if(!n){say(pick(d.fallback)||'這個問題我沒有想過。');return}
    topic=k;if(intro)push(bubble('sys',intro));goNode(n,k)};
  const chooseOpt=i=>{const c=node.c[i];push(bubble('me',c.u));if(c.go){startTopic(c.go);return}if(c.n)goNode(c.n);else{node=null;drawOpts()}};
  const free=text=>{const d=DB()[cur];push(bubble('me',text));const t=text.toLowerCase();
    if(!/哲學性自殺|論自殺|自殺論|哲學上的自殺/.test(text)&&/不想活|想死|自殺|輕生|了結自己|結束生命|自殘|割手|傷害自己|活不下去|死了算|去死|唔想生存|想消失/.test(text)){
      say('（先暫停一下對話。）你剛才說的話很重要，我想認真回應你：如果你有傷害自己的念頭，或者覺得撐不下去，請現在就找一個你信任的人——家人、朋友、老師或社工——告訴他你的感受。你也可以打給「情緒通」18111（24 小時，亦可 WhatsApp），或香港撒瑪利亞防止自殺會 2389 2222。如果有即時危險，請打 999 或到急症室。你不需要一個人面對。');return}
    let best=null,bs=0;(node&&node.c||[]).forEach((c,i)=>{const s=sim(text,c.u);if(s>bs){bs=s;best=i}});
    if(best!=null&&bs>=.6){const c=node.c[best];if(c.go)return startTopic(c.go);return goNode(c.n||{r:['……']})}
    let qb=null,qs=0;(d.qa||[]).forEach(x=>{let s=0;(x.k||[]).forEach(w=>{if(t.includes(String(w).toLowerCase()))s+=String(w).length});if(x.q&&s>0)s+=sim(text,x.q)*3;if(s>qs){qs=s;qb=x}});
    if(qb&&qs>=2)return say(pick(qb.r));
    let tk=null,ts=0;Object.keys(d.topics||{}).map(k=>[k,tmeta(k,d)]).filter(x=>x[1]).forEach(([k,v])=>{let s=0;v.kw.forEach(w=>{if(t.includes(w.toLowerCase()))s+=w.length});s+=sim(text,v.t)*2;if(s>0&&k===topic)s+=3;if(s>ts){ts=s;tk=k}});
    if(best!=null&&bs>=.34&&ts<2){const c=node.c[best];if(c.go)return startTopic(c.go);return goNode(c.n||{r:['……']})}
    if(tk&&(ts>=3||(ts>=2&&window.CHAT_TOPICS?.[tk]?.life)))return startTopic(tk);
    const cb=(!tk||ts<3)?contentBest(cur,d,text):null;
    if(/你是誰|介紹|生平|你的一生|你自己/.test(text)&&d.about?.life)return startTopic('about:life');
    if(/著作|寫過|你的書|你寫的/.test(text)&&d.about?.works)return startTopic('about:works');
    if(/方法|怎樣思考|你怎樣思考|你怎樣做哲學|如何思考/.test(text)&&d.about?.method)return startTopic('about:method');
    if(cb)return startTopic(cb);
    if(tk&&ts>=1)return startTopic(tk);
    if(/再見|拜拜|bye/i.test(text))return say(pick(d.bye)||'再見。');
    const sug=Object.keys(d.topics||{}).filter(k=>tmeta(k,d)).sort(()=>Math.random()-.5).slice(0,3).map(k=>`「${tmeta(k,d).t}」`).join('、');
    say((pick(d.fallback)||'這個問題我不太明白。')+(sug?`\n（你可以問我：${sug}）`:''))};
  const bindBox=()=>{app.querySelector('.ch-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||busy)return;
      if(b.dataset.c!=null)return chooseOpt(+b.dataset.c);
      if(b.dataset.g=='topics'){node=null;topic=null;push(bubble('sys','你想換個話題。可以在右邊選擇，或者直接打字問。'));drawOpts();return}
      if(b.dataset.g=='about'){push(bubble('me','請介紹一下你自己。'));return startTopic('about:life')}
      if(b.dataset.g=='others'){const os=others(topic);const o=app.querySelector('.ch-opts');o.innerHTML=os.map(id=>`<button data-sw="${id}">問${esc(S.P[id].n)}</button>`).join('')+'<button class="g" data-back>返回</button>';
        o.querySelectorAll('[data-sw]').forEach(x=>x.addEventListener('click',()=>switchTo(x.dataset.sw,topic)));o.querySelector('[data-back]').addEventListener('click',drawOpts)}});
    app.querySelector('.ch-in').addEventListener('submit',e=>{e.preventDefault();const i=e.target.querySelector('input');const v=i.value.trim();if(!v||busy)return;i.value='';free(v)});
    app.querySelectorAll('.ch-tg button').forEach(b=>b.addEventListener('click',()=>{tg=b.dataset.tg;app.querySelectorAll('.ch-tg button').forEach(x=>x.classList.toggle('on',x===b));drawTp()}));
    app.querySelector('.ch-tf').addEventListener('input',e=>{tq=e.target.value.trim().toLowerCase();drawTp()});
    tq='';drawTp()};
  const drawTp=()=>{const d=DB()[cur],box=app.querySelector('.ch-tp');if(!box||!d)return;
    let ks=Object.keys(d.topics||{}).filter(k=>tmeta(k,d));
    ks=tq?ks.filter(k=>{const m=tmeta(k,d);return (m.t+' '+(m.kw||[]).join(' ')).toLowerCase().includes(tq)}):ks.filter(k=>tgOf(k)==tg);
    const isVs=!tq&&tg=='vs';box.classList.toggle('vs',isVs);
    box.innerHTML=ks.length?ks.map(k=>{const m=tmeta(k,d);if(isVs){const o=S.P[k.slice(3)];return `<button data-t="${k}" class="${topic==k?'on':''}" title="${esc(m.t)}">${o?S.AV(o,22):''}<span>${esc(o?o.n:m.t)}</span></button>`}return `<button data-t="${k}" class="${topic==k?'on':''}">${esc(m.t)}</button>`}).join(''):'<p class="none">找不到相關話題。</p>';
    box.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(busy)return;push(bubble('me',`我想和你談談「${tmeta(b.dataset.t,DB()[cur]).t}」。`));startTopic(b.dataset.t)}))};
  const switchTo=(id,k)=>{const prev=cur&&S.P[cur];load(id,ok=>{if(!ok){alertBox(id);return}cur=id;log=[];node=null;topic=null;drawPpl();
      if(k){push(bubble('sys',`${prev?`剛才你和${prev.n}談到「${(TOP()[k]||{t:k}).t}」。`:''}現在你來到${S.P[id].n}面前。`));drawBox();startTopic(k)}else{drawBox();say(pick(DB()[id].hello)||'你好。')}})};
  const alertBox=id=>{$('#chbox').innerHTML=`<div class="ch-empty"><div><p style="color:#f2eee4">${esc(S.P[id].n)}的對話資料尚未準備好。</p><p>請先試其他哲學家。</p></div></div>`};
  $('#chppl').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b&&!busy)switchTo(b.dataset.p)});
  drawPpl();if(window.CHAT_PRESET){const id=window.CHAT_PRESET;window.CHAT_PRESET=null;switchTo(id)}else if(cur&&DB()[cur])drawBox();}};
window.CHAT_COUNT=countDB;
})();
