/* 單元十、十一動畫（前綴 z10-） */
(function(){
const K=window.ANIM_KIT,E=window.ANIM_ENGINES;if(!K||!E)return;
const {css,head,at,stepper,reduce,av,PP}=K,AN=window.ANIMS;
const tabs=(items,on,cls='')=>`<div class="z10-tabs ${cls}">${items.map((t,k)=>`<button data-k="${k}" class="${k==on?'on':''}">${t}</button>`).join('')}</div>`;
const later=(el,fn,ms)=>setTimeout(()=>{if(el.isConnected)fn()},ms);

css(`
.z10-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.z10-tabs button{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4;line-height:1.3}.z10-tabs button.on{background:#f2eee4;color:#14120f;font-weight:700}
.z10-svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.z10-note{color:#a8a294;font-size:13.5px;margin:8px 0 0}
.z10-cap{background:#1c1915;border-radius:12px;padding:12px 14px;margin-top:12px;color:#d6d0c3;min-height:64px}.z10-cap b{color:#ff9b86}
.z10-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.z10-rng{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;color:#d6d0c3;font-size:15px;margin:6px 0}
.z10-rng input{width:100%;accent-color:#ff7b62;height:34px}.z10-rng output{font:700 17px "Noto Serif TC",serif;color:#ffd23f;min-width:58px;text-align:end}
`);

/* =================================================================
   10-1 傷害原則：政府可以禁止嗎？
================================================================= */
css(`.z10h-pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-bottom:14px}
.z10h-pick button{min-height:48px;border-radius:12px;border:1px solid #4a463e;background:#1c1915;color:#f2eee4;padding:6px 10px;text-align:start;line-height:1.35;font-size:14.5px;position:relative}
.z10h-pick button.on{border-color:#ff7b62;background:#2c201c}.z10h-pick button i{position:absolute;right:8px;top:6px;font-style:normal;font-size:12px;color:#7fd49a}.z10h-pick button i.x{color:#ffd23f}
.z10h{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:16px;align-items:start}
.z10h-story{background:#1c1915;border-radius:14px;padding:14px 16px}.z10h-story svg{display:block;width:100%;max-width:260px;margin:0 auto 6px}
.z10h-story h5{font:700 19px "Noto Serif TC",serif;margin:0 0 6px;color:#f2eee4}.z10h-story p{margin:0 0 10px;color:#d6d0c3}
.z10h-vote{display:grid;grid-template-columns:1fr 1fr;gap:8px}.z10h-vote button{min-height:48px;border-radius:12px;border:1px solid #4a463e;background:transparent;color:#f2eee4;font-weight:700}
.z10h-vote button.on{background:#f2eee4;color:#14120f}.z10h-vote small{grid-column:1/-1;color:#a8a294;font-size:13px}
.z10h-flow{position:relative;padding-left:4px}
.z10h-q{position:relative;background:#26221d;border-radius:12px;padding:10px 12px 10px 46px;margin-bottom:12px;opacity:.28;transform:translateY(6px);transition:opacity .45s,transform .45s,background .45s}
.z10h-q.on{opacity:1;transform:none}.z10h-q.skip{opacity:.18}
.z10h-q::before{content:attr(data-n);position:absolute;left:10px;top:10px;width:26px;height:26px;border-radius:50%;background:#3a362f;color:#f2eee4;display:grid;place-items:center;font:700 14px sans-serif}
.z10h-q.on::before{background:#ff7b62}
.z10h-q:not(:last-of-type)::after{content:"";position:absolute;left:22px;top:38px;bottom:-14px;width:2px;background:#3a362f}
.z10h-q .qt{display:block;font-size:15px;color:#f2eee4;font-weight:700}.z10h-q .qt b{color:#ffd23f}.z10h-q .a:empty,.z10h-q .w:empty{display:none}.z10h-q .a{display:inline-block;margin-top:4px;padding:1px 9px;border-radius:999px;background:#3a362f;color:#ffd23f;font-size:13.5px;font-weight:700}.z10h-q .w{display:block;color:#a8a294;font-size:13.5px;margin-top:3px}
.z10h-v{border-radius:12px;padding:12px 14px;font:700 18px "Noto Serif TC",serif;opacity:0;transform:scale(.94);transition:all .5s cubic-bezier(.3,1.5,.5,1)}
.z10h-v.on{opacity:1;transform:none}.z10h-v.ban{background:#1d7a46;color:#fff}.z10h-v.free{background:#2f5d8a;color:#fff}
.z10h-v small{display:block;font:400 14px/1.6 "Noto Sans TC",sans-serif;margin-top:4px;opacity:.92}
.z10h-cmp{margin-top:10px;color:#d6d0c3;font-size:15px;min-height:24px}.z10h-cmp b.y{color:#7fd49a}.z10h-cmp b.n{color:#ffd23f}
.z10h-score{display:flex;justify-content:space-between;color:#a8a294;font-size:14px;margin-top:10px;gap:10px;flex-wrap:wrap}
@media(max-width:700px){.z10h{grid-template-columns:1fr}}`);
const IC={
smoke:`<svg viewBox="0 0 240 120"><rect x="0" y="0" width="240" height="120" rx="10" fill="#211d19"/><path d="M40,96 L150,96 L150,82 L40,82Z" fill="#efe8d8"/><rect x="150" y="82" width="26" height="14" fill="#c98a4a"/><circle cx="178" cy="89" r="4" fill="#ff7b62"/><g class="z10-smk"><path d="M180,78 q-10,-12 0,-22 q10,-10 0,-22" stroke="#a8a294" stroke-width="4" fill="none" opacity=".7"/><path d="M190,70 q-8,-10 2,-20" stroke="#a8a294" stroke-width="3" fill="none" opacity=".45"/></g><path d="M20,30 h50 v40 h-50z" fill="none" stroke="#4a463e" stroke-width="2"/><text x="45" y="55" fill="#8f897c" font-size="13" text-anchor="middle">家</text></svg>`,
rest:`<svg viewBox="0 0 240 120"><rect width="240" height="120" rx="10" fill="#211d19"/><rect x="60" y="70" width="120" height="8" fill="#7a5d3e"/><path d="M75,78 v30 M165,78 v30" stroke="#7a5d3e" stroke-width="5"/><circle cx="50" cy="52" r="11" fill="#e6c6a0"/><path d="M38,66 q12,-6 24,0 v30 h-24z" fill="#5d7fa8"/><circle cx="190" cy="52" r="11" fill="#e6c6a0"/><path d="M178,66 q12,-6 24,0 v30 h-24z" fill="#a85d5d"/><path d="M62,60 h14" stroke="#efe8d8" stroke-width="4"/><g class="z10-smk"><path d="M78,56 q20,-20 50,-8 q30,12 50,-4" stroke="#a8a294" stroke-width="5" fill="none" opacity=".6"/></g><text x="192" y="30" fill="#ffd23f" font-size="18" text-anchor="middle">咳</text></svg>`,
flat:`<svg viewBox="0 0 240 120"><rect width="240" height="120" rx="10" fill="#211d19"/><ellipse cx="120" cy="66" rx="80" ry="18" fill="#2f5d8a"/><ellipse cx="120" cy="62" rx="80" ry="18" fill="#3d7a5a"/><path d="M80,58 q20,-8 40,0 q20,8 40,-2" stroke="#7fd49a" stroke-width="4" fill="none"/><path d="M40,64 v30 M200,64 v30" stroke="#2f5d8a" stroke-width="3" stroke-dasharray="3 4"/><rect x="150" y="14" width="76" height="28" rx="8" fill="#f2eee4"/><text x="188" y="33" fill="#14120f" font-size="13" text-anchor="middle">地球是平的</text></svg>`,
mob:`<svg viewBox="0 0 240 120"><rect width="240" height="120" rx="10" fill="#211d19"/><path d="M150,40 l40,-24 l40,24 v60 h-80z" fill="#3a362f"/><rect x="180" y="70" width="18" height="30" fill="#7a5d3e"/><text x="190" y="58" fill="#d6d0c3" font-size="13" text-anchor="middle">糧商</text>${[20,44,68,92,116].map((x,k)=>`<g class="z10-shake" style="animation-delay:${k*.13}s"><circle cx="${x}" cy="${70+(k%2)*6}" r="9" fill="#c98a4a"/><path d="M${x-9},${82+(k%2)*6} h18 v20 h-18z" fill="#6b4a33"/><path d="M${x+6},${74+(k%2)*6} l6,-16" stroke="#c98a4a" stroke-width="4"/></g>`).join('')}<path d="M118,36 l18,-8 v20z" fill="#ffd23f"/><text x="70" y="26" fill="#ff7b62" font-size="14" text-anchor="middle">煽動！</text></svg>`,
book:`<svg viewBox="0 0 240 120"><rect width="240" height="120" rx="10" fill="#211d19"/><path d="M80,28 h80 v70 h-80z" fill="#efe8d8"/><path d="M80,28 h8 v70 h-8z" fill="#8a3f3f"/><path d="M98,46 h50 M98,58 h50 M98,70 h38" stroke="#8f897c" stroke-width="3"/><circle cx="196" cy="56" r="18" fill="#e6c6a0"/><path d="M186,50 l6,3 M206,50 l-6,3" stroke="#14120f" stroke-width="2.5"/><path d="M188,66 q8,-6 16,0" stroke="#14120f" stroke-width="2.5" fill="none"/><text x="196" y="96" fill="#ffd23f" font-size="13" text-anchor="middle">被冒犯</text></svg>`,
helm:`<svg viewBox="0 0 240 120"><rect width="240" height="120" rx="10" fill="#211d19"/><circle cx="70" cy="90" r="18" fill="none" stroke="#a8a294" stroke-width="5"/><circle cx="170" cy="90" r="18" fill="none" stroke="#a8a294" stroke-width="5"/><path d="M70,90 l40,-26 h40 l20,26" stroke="#c2311d" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M104,64 q8,-28 34,-24" stroke="#5d7fa8" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M118,26 a20,20 0 0,1 40,6 h-40z" fill="#ffd23f" class="z10-bob"/></svg>`,
slave:`<svg viewBox="0 0 240 120"><rect width="240" height="120" rx="10" fill="#211d19"/><rect x="34" y="24" width="80" height="80" rx="6" fill="#efe8d8"/><path d="M46,42 h56 M46,54 h56 M46,66 h40" stroke="#8f897c" stroke-width="3"/><path d="M50,88 q14,-10 26,0" stroke="#2f5d8a" stroke-width="3" fill="none"/><text x="74" y="36" fill="#14120f" font-size="11" text-anchor="middle">合約</text>${[0,1,2,3,4].map(k=>`<ellipse cx="${140+k*18}" cy="${64+(k%2?4:-4)}" rx="10" ry="6" fill="none" stroke="#a8a294" stroke-width="4"/>`).join('')}<path d="M60,80 l40,-40" stroke="#ff7b62" stroke-width="5" opacity=".9"/></svg>`,
bridge:`<svg viewBox="0 0 240 120"><rect width="240" height="120" rx="10" fill="#211d19"/><rect x="0" y="92" width="240" height="28" fill="#2f5d8a" opacity=".7"/><path d="M10,70 h80 l8,10 M150,78 l8,-8 h72" stroke="#7a5d3e" stroke-width="7" fill="none"/><path d="M98,80 l6,18 M146,80 l-4,16" stroke="#7a5d3e" stroke-width="4" stroke-dasharray="4 4"/><g class="z10-walk"><circle cx="60" cy="44" r="8" fill="#e6c6a0"/><path d="M60,52 v14 M60,66 l-6,6 M60,66 l6,6 M60,56 l8,4" stroke="#e6c6a0" stroke-width="4" stroke-linecap="round"/></g><text x="124" y="40" fill="#ff7b62" font-size="15" text-anchor="middle">橋已斷！</text></svg>`,
kid:`<svg viewBox="0 0 240 120"><rect width="240" height="120" rx="10" fill="#211d19"/><rect x="130" y="30" width="80" height="70" fill="#3a362f"/><path d="M150,40 h10 v8 q6,6 6,14 v28 h-22 v-28 q0,-8 6,-14z" fill="#7a5d3e"/><path d="M180,48 h10 v8 q6,6 6,14 v20 h-22 v-20 q0,-8 6,-14z" fill="#3d7a5a"/><circle cx="70" cy="58" r="12" fill="#e6c6a0"/><path d="M56,72 q14,-6 28,0 v24 h-28z" fill="#ffd23f"/><text x="70" y="112" fill="#a8a294" font-size="12" text-anchor="middle">14 歲</text></svg>`};
css(`.z10-smk{animation:z10smk 2.6s ease-in-out infinite}@keyframes z10smk{50%{translate:4px -6px;opacity:.5}}
.z10-shake{animation:z10sh .9s ease-in-out infinite alternate}@keyframes z10sh{to{translate:0 -4px}}
.z10-bob{animation:z10sh 1.4s ease-in-out infinite alternate}.z10-walk{animation:z10wk 4s ease-in-out infinite}@keyframes z10wk{0%,15%{translate:0 0}70%,100%{translate:26px 0}}
@media(prefers-reduced-motion:reduce){.z10-smk,.z10-shake,.z10-bob,.z10-walk{animation:none}}`);
const HARM=[
{n:'在家獨自吸煙',ic:'smoke',s:'一位成年人在自己家中獨處時吸煙，清楚知道吸煙有害健康。',
 q:[['否','主要影響自己的健康。'],['是','知情、自願的成年人。'],['沒有','不屬任何例外。']],ban:0,v:'不應禁止',vs:'別人可以勸告、提供資訊，甚至表示不贊同；但不可以強迫。「他自己的好處」不是充分理由。',
 note:'不少人支持更嚴格的控煙，理由往往是公共醫療開支與家人受影響。穆勒會問：這些是否違反了對他人的<b>明確</b>責任？還是只是間接、推測性的影響？'},
{n:'在餐廳吸煙',ic:'rest',s:'有人在坐滿食客的室內餐廳吸煙，鄰桌的人被迫吸入二手煙。',
 q:[['是','二手煙損害在場其他人的健康。'],['—','既然傷害他人，就不必再問。'],['—','']],stop:1,ban:1,v:'可以規管',vs:'這已不是只涉及自己的行為。社會有權介入，但仍要權衡用甚麼手段最合適。',
 note:'同一種行為（吸煙），在家獨處和在餐廳，判斷完全不同。傷害原則看的不是行為本身，而是它影響誰。'},
{n:'宣揚「地球是平的」',ic:'flat',s:'有人在網上和街頭宣揚地球是平的，並出版書籍。',
 q:[['否','錯誤的意見本身不傷害任何人的利益。'],['是','成年人表達意見。'],['沒有','沒有直接煽動傷害。']],ban:0,v:'不應禁止',vs:'言論自由的三個論證：我們可能錯；可能有部分真理；即使完全錯，反駁它也令真理保持「活的」。',
 note:'很多人的直覺是「錯就是錯，何必容忍」。穆勒的回答是：正因為要回應地平論，人們才會真正明白「地球是圓的」背後的證據。'},
{n:'在糧商門前煽動群眾',ic:'mob',s:'饑荒期間，有人對著聚集在糧商家門前的憤怒群眾大喊：「糧商令窮人捱餓！」',
 q:[['是','在這個處境下，言論直接煽動群眾傷害他人。'],['—','既然傷害他人，就不必再問。'],['—','']],stop:1,ban:1,v:'可以禁止',vs:'這是穆勒本人的例子。同一句話若只在報刊上發表，應受保護；分別在於是否直接煽動傷害。',
 note:'這個例子顯示言論自由的界線不在<b>內容</b>，而在<b>處境</b>：言論何時變成了行動的一部分。'},
{n:'出版冒犯宗教的書',ic:'book',s:'一本書尖銳地批評某個宗教的教義，令許多信徒感到被冒犯和憤怒。',
 q:[['否','令人不快、受冒犯，並不等於傷害他人的利益。'],['是','作者是成年人。'],['沒有','書本身沒有煽動暴力。']],ban:0,v:'不應禁止',vs:'按穆勒，「冒犯」不是「傷害」。社會可以批評這本書，但不應以強制壓制它。',
 note:'這是今天爭議最大的一類。不同社會對宗教冒犯、仇恨言論的法律差異很大；有哲學家主張，針對群體的言論可以損害其成員的平等地位，構成一種傷害。'},
{n:'強制戴電單車頭盔',ic:'helm',s:'一位成年人騎電單車時不想戴頭盔，他明白風險，願意承擔。',
 q:[['主要是自己','受傷的主要是騎手本人。'],['是','知情、自願的成年人。'],['沒有','不屬任何例外。']],ban:0,v:'不應強制（可以警告）',vs:'這是典型的家長主義。按嚴格的傷害原則，國家可以提供資訊和警告，但不應強制。',
 note:'許多地方都立法強制戴頭盔，大多數人也支持。支持者指出受傷者會加重公共醫療負擔、令家人受苦；穆勒派會回應，這種推理幾乎可以用來禁止任何危險的嗜好。這裏原則與直覺最常不一致。'},
{n:'自願賣身為奴',ic:'slave',s:'一位成年人為了一大筆錢，自願簽約把自己永久賣作奴隸。',
 q:[['否','似乎只涉及自己，而且是自願的。'],['是','知情、自願的成年人。'],['有','這是穆勒明言的例外：放棄全部自由。']],ban:1,v:'合約不應被承認',vs:'自由原則的目的是保障人的自由，不能要求容許他放棄全部自由：「容許他讓渡自己的自由，並不是自由。」',
 note:'批評者問：如果賣身為奴可以為了「保障將來的自由」而禁止，那麼其他嚴重損害將來選擇的行為（例如某些成癮）呢？這條例外會不會打開家長主義的大門？'},
{n:'走向斷橋的人',ic:'bridge',s:'有人正要走上一條已知斷了的橋，你來不及警告他。',
 q:[['否','只涉及他自己。'],['未能確定','他很可能不知道橋已斷。'],['有','來不及警告，要確認他的真實意願。']],ban:1,v:'可以暫時拉住他',vs:'穆勒：這並沒有真正侵犯他的自由，因為自由在於做自己想做的事，而他並不想掉進河裏。',
 note:'這被稱為<b>軟性家長主義</b>：干預只是為了確認行為出於知情的意願。如果他聽完警告，仍然知情地選擇冒險，穆勒認為就只能警告，不應強迫。'},
{n:'向十四歲學生賣酒',ic:'kid',s:'一間小店把烈酒賣給一位十四歲的學生，他說自己願意承擔後果。',
 q:[['不一定','主要影響他自己。'],['否','未成年人，原則不適用。'],['—','']],stop:2,ban:1,v:'可以禁止',vs:'穆勒明言：傷害原則只適用於心智成熟的成年人，兒童需要別人照顧與保護。',
 note:'問題於是變成：「成熟」的界線劃在哪裏？十八歲？還是看個別人的能力？這條界線本身也需要理由。'}];
AN.z10harm=el=>{
  const done={};let cur=0,vote=null,timers=[];
  const QT=['這行為會傷害<b>他人</b>的利益嗎？','當事人是知情、自願、心智成熟的成年人嗎？','有沒有穆勒承認的特殊情況？'];
  el.innerHTML=head('互動','政府可以禁止嗎？先憑直覺，再用傷害原則檢驗')+`<div class="z10h-pick">${HARM.map((c,k)=>`<button data-c="${k}">${c.n}<i></i></button>`).join('')}</div>
   <div class="z10h"><div class="z10h-story"></div><div><div class="z10h-flow"></div><div class="z10h-v" aria-live="polite"></div><div class="z10h-cmp"></div></div></div>
   <div class="z10h-score"><span class="z10h-sc">你與穆勒一致：0 / 0</span><span>判斷僅為示意，反映穆勒原則的一種常見讀法。</span></div>`;
  const story=el.querySelector('.z10h-story'),flow=el.querySelector('.z10h-flow'),ver=el.querySelector('.z10h-v'),cmp=el.querySelector('.z10h-cmp');
  const score=()=>{const ks=Object.keys(done);el.querySelector('.z10h-sc').textContent=`你與穆勒一致：${ks.filter(k=>done[k]).length} / ${ks.length}`;
    el.querySelectorAll('.z10h-pick button').forEach((b,j)=>{b.classList.toggle('on',j==cur);const i=b.querySelector('i');i.textContent=j in done?(done[j]?'一致':'不同'):'';i.className=j in done&&!done[j]?'x':''})};
  const show=k=>{timers.forEach(clearTimeout);timers=[];cur=k;vote=null;const c=HARM[k];
    story.innerHTML=IC[c.ic]+`<h5>${c.n}</h5><p>${c.s}</p><div class="z10h-vote"><small>你的直覺：政府應該怎樣做？</small><button data-v="1">應該禁止／干預</button><button data-v="0">不應禁止</button></div>`;
    flow.innerHTML=QT.map((q,j)=>`<div class="z10h-q" data-n="${j+1}"><span class="qt">${q}</span><span class="a"></span><span class="w"></span></div>`).join('');
    ver.className='z10h-v';ver.innerHTML='';cmp.innerHTML='<span style="color:#a8a294">先投下你的直覺一票，再看穆勒怎樣逐步判斷。</span>';score()};
  const run=v=>{timers.forEach(clearTimeout);timers=[];vote=v;const c=HARM[cur],R=reduce(),qs=[...flow.querySelectorAll('.z10h-q')];
    story.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',+b.dataset.v==v));
    qs.forEach(q=>{q.classList.remove('on','skip');q.querySelector('.a').textContent='';q.querySelector('.w').textContent=''});ver.className='z10h-v';cmp.innerHTML='';
    const last=c.stop!=null?c.stop:2;
    const seq=qs.map((q,j)=>()=>{if(j>last){q.classList.add('skip');return}q.classList.add('on');q.querySelector('.a').textContent=c.q[j][0];q.querySelector('.w').textContent=c.q[j][1]});
    seq.push(()=>{ver.className='z10h-v on '+(c.ban?'ban':'free');ver.innerHTML=`穆勒：${c.v}<small>${c.vs}</small>`});
    seq.push(()=>{const ok=(v==1)==(c.ban==1);done[cur]=ok;score();cmp.innerHTML=`<b class="${ok?'y':'n'}">${ok?'你的直覺與穆勒一致。':'你的直覺與穆勒不同。'}</b> ${c.note}`});
    seq.forEach((f,j)=>R?f():timers.push(later(el,f,250+j*520)))};
  el.addEventListener('click',e=>{const p=e.target.closest('[data-c]');if(p){show(+p.dataset.c);return}const v=e.target.closest('[data-v]');if(v)run(+v.dataset.v)});
  show(0)};

/* =================================================================
   10-2 三把尺量自由
================================================================= */
css(`.z10g svg text{font-family:"Noto Sans TC",sans-serif}
.z10g .nd{transition:transform 1.1s cubic-bezier(.3,1.35,.5,1)}
.z10g-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}
.z10g-cols div{background:#1c1915;border-radius:12px;padding:10px 12px;color:#d6d0c3;font-size:14.5px;line-height:1.6;border-top:4px solid var(--c)}
.z10g-cols b{display:block;color:var(--c);font-size:15px}
.z10g-sc{background:#26221d;border-radius:12px;padding:12px 14px;margin-bottom:10px;color:#f2eee4;font:500 16.5px/1.7 "Noto Serif TC",serif}
@media(max-width:620px){.z10g-cols{grid-template-columns:1fr}}`);
const GS=[
{n:'仁慈主人的奴隸',s:'主人非常仁慈，從不干涉奴隸做任何事。但在法律上，主人隨時可以隨意處置他。',v:[8,3,0],
 t:['幾乎沒有人干預他，按純粹的消極自由標準，他相當自由。','他的人生方向取決於主人的寬容，難說是自己作主。','他處於主人任意權力之下：這正是「支配」的典型。共和主義者認為他完全不自由。']},
{n:'被煙癮控制的人',s:'他很想戒煙，也沒有任何人阻止他戒，但每次都敗給煙癮。',v:[9,3,9],
 t:['沒有任何人干預他。','他被自己無法認同的慾望支配，不是自己的主人。積極自由最關心這類情況。','沒有人對他擁有任意權力。']},
{n:'民主法治下的守法司機',s:'她要遵守嚴格的交通規則，但這些規則經民主程序訂立，受法院制約，她可以公開挑戰。',v:[6,7,9],
 t:['交通規則確實限制了她，消極自由因此減少。','她能參與訂立規則，算是某程度的自我作主。','規則不是任何人的任意意志，所以共和主義者認為它不構成支配，反而保障自由。']},
{n:'「黨比你更知道你要甚麼」',s:'政權宣稱代表人民「真正的、理性的意志」，強迫人民按它的計劃生活，並說這才是真自由。',v:[2,2,1],off:9,
 t:['處處受到干預。','官方宣稱積極自由很高（虛線），但伯林認為這是把「自我作主」偷換成「由聲稱代表你的人作主」。','權力不受制約，可以任意干預。']},
{n:'沒錢買車票的人',s:'沒有法律禁止他坐火車，但他沒錢買票；一旦登車，就會被趕下來。',v:[5,4,6],rng:[2,8],
 t:['有爭議（範圍）：伯林式的看法認為貧窮是缺乏能力而非缺乏自由；柯亨則認為沒票上車就會被強行趕走，這本身就是干預。','缺乏資源，難以實現自己的計劃。','視乎他是否依賴某些人的施捨或任意決定。']},
{n:'可被無理解僱的僱員',s:'上司從未刁難她，但公司可以隨時無理由解僱她，所以她每天都留意上司的臉色。',v:[7,5,3],
 t:['日常工作中很少被干預。','工作以外的人生計劃仍算自主。','上司有任意干預的權力，她因此自我審查：佩蒂特稱之為「眼色測試」不及格。']}];
AN.z10gauge=el=>{let cur=0;const C=['#7fb0e6','#ffd23f','#7fd49a'],N=['消極自由','積極自由','無支配'];
  el.innerHTML=head('互動','三把尺量自由：同一個處境，三種答案')+tabs(GS.map(g=>g.n),0)+`<div class="z10g"><div class="z10g-sc" aria-live="polite"></div><svg class="z10-svg" viewBox="0 0 520 196" role="img" aria-label="三種自由的量度"></svg><div class="z10g-cols"></div><p class="z10-note">數值只是示意，用來比較三種自由觀如何評估同一處境，並非精確量度。</p></div>`;
  const sv=el.querySelector('svg'),X=[88,260,432],cy=124,R=70;
  const arc=(x,a0,a1,r)=>{const p=a=>[x+r*Math.cos(Math.PI*(1-a/10)),cy-r*Math.sin(Math.PI*(1-a/10))],[x0,y0]=p(a0),[x1,y1]=p(a1);return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 0,1 ${x1.toFixed(1)},${y1.toFixed(1)}`};
  sv.innerHTML=X.map((x,k)=>`<g><path d="${arc(x,0,10,R)}" stroke="#2c2924" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path class="fill" d="" stroke="${C[k]}" stroke-width="20" fill="none" stroke-linecap="round" opacity=".85"/>
    <path class="rng" d="" stroke="${C[k]}" stroke-width="32" fill="none" opacity=".22"/>
    <path class="off" d="" stroke="${C[k]}" stroke-width="3" fill="none" stroke-dasharray="5 5"/>
    <text x="${x-R}" y="${cy+26}" fill="#8f897c" font-size="13" text-anchor="middle">0</text><text x="${x}" y="${cy-R-18}" fill="#8f897c" font-size="13" text-anchor="middle">5</text><text x="${x+R}" y="${cy+26}" fill="#8f897c" font-size="13" text-anchor="middle">10</text>
    <g class="nd" style="transform-origin:${x}px ${cy}px"><path d="M${x-6},${cy} L${x},${cy-R+8} L${x+6},${cy}Z" fill="#f2eee4"/></g><circle cx="${x}" cy="${cy}" r="10" fill="#f2eee4"/>
    <text x="${x}" y="${cy+50}" fill="${C[k]}" font-size="17" font-weight="700" text-anchor="middle">${N[k]}</text><text class="val" x="${x}" y="${cy-26}" fill="#f2eee4" font-size="22" font-weight="700" text-anchor="middle"></text></g>`).join('');
  const draw=()=>{const g=GS[cur];el.querySelectorAll('.z10-tabs button').forEach((b,j)=>b.classList.toggle('on',j==cur));
    el.querySelector('.z10g-sc').innerHTML=`<b style="color:#ff9b86">${g.n}：</b>${g.s}`;
    [...sv.children].forEach((gr,k)=>{const v=g.v[k];gr.querySelector('.fill').setAttribute('d',v>0?arc(X[k],0,v,R):'');
      gr.querySelector('.rng').setAttribute('d',k==0&&g.rng?arc(X[k],g.rng[0],g.rng[1],R):'');
      gr.querySelector('.off').setAttribute('d',k==1&&g.off?arc(X[k],0,g.off,R+18):'');
      const nd=gr.querySelector('.nd');nd.style.transition=reduce()?'none':'';nd.style.transform=`rotate(${-90+v*18}deg)`;
      gr.querySelector('.val').textContent=(k==0&&g.rng?'?':v)});
    el.querySelector('.z10g-cols').innerHTML=g.t.map((t,k)=>`<div style="--c:${C[k]}"><b>${N[k]}</b>${t}</div>`).join('')};
  el.querySelector('.z10-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cur=+b.dataset.k;draw()}});draw()};

/* 10-2 分類遊戲 */
AN.z10libsort=E.sorter({title:'這句話談的是哪一種自由？',bins:['消極自由','積極自由','無支配自由'],cards:[
{t:'「只要不傷害別人，我在自己家裏做甚麼，政府都管不著。」',a:0,why:'關心的是不受干預的私人範圍。'},
{t:'「我想成為自己人生的作者，而不是被衝動和潮流牽著走。」',a:1,why:'關心的是自我作主，由理性的自己支配自己。'},
{t:'「老闆對我很好，但他可以隨時無理解僱我，我還是不自由。」',a:2,why:'即使沒有實際干預，處於任意權力之下就是被支配。'},
{t:'「自由就是沒有外在的阻礙，就像沒有堤岸阻擋的水可以自由流動。」',a:0,why:'這是霍布斯式的消極自由定義。'},
{t:'「服從我自己參與訂立的法律，就是服從我自己。」',a:1,why:'盧梭、康德式的積極自由：自律就是自由。'},
{t:'「好的法律不是自由的敵人：受制約、可挑戰的法律，令我們不必仰望任何主人的臉色。」',a:2,why:'共和主義認為非任意的法律正是自由的條件。'},
{t:'「審查制度越少，言論的自由就越大。」',a:0,why:'以干預的多寡衡量自由。'},
{t:'「一個被煙癮控制的人，即使沒有人阻止他，也不算完全自由。」',a:1,why:'障礙來自內在，消極自由看不見這種不自由。'},
{t:'「奴隸即使遇上仁慈的主人，仍然是奴隸。」',a:2,why:'問題不在主人做了甚麼，而在主人「可以」做甚麼。'}]});

/* =================================================================
   10-3 孔多塞陪審團定理
================================================================= */
css(`.z10j-big{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 12px}
.z10j-big div{background:#1c1915;border-radius:12px;padding:10px 12px;text-align:center}.z10j-big small{display:block;color:#a8a294;font-size:13px}.z10j-big b{font:900 clamp(22px,3.4vw,30px) "Noto Serif TC",serif;transition:color .4s}
.z10j-tog{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4}.z10j-tog.on{background:#ff7b62;border-color:#ff7b62;color:#fff;font-weight:700}
.z10j-crowd{background:#1c1915;border-radius:12px;padding:10px;margin-top:12px}.z10j-crowd svg{display:block;width:100%;height:auto}
.z10j-crowd circle{transition:fill .25s}.z10j-res{color:#d6d0c3;margin-top:8px;min-height:48px}
@media(max-width:560px){.z10j-big{grid-template-columns:1fr 1fr}.z10j-big div:last-child{grid-column:1/-1}.z10-rng{grid-template-columns:1fr auto}.z10-rng input{grid-column:1/-1;grid-row:2}}`);
AN.z10jury=el=>{
  let p=.55,ni=5,lead=false,sim=0;const NS=Array.from({length:151},(_,k)=>2*k+1);
  el.innerHTML=head('實驗','孔多塞陪審團定理：人多一定好嗎？')+`
   <label class="z10-rng"><span>每人選對的機率</span><input type="range" min="30" max="90" value="55" data-r="p" aria-label="每人選對的機率"><output class="z10o-p"></output></label>
   <label class="z10-rng"><span>投票人數</span><input type="range" min="0" max="150" value="5" data-r="n" aria-label="投票人數"><output class="z10o-n"></output></label>
   <div class="z10-row"><button class="z10j-tog" aria-pressed="false">加入意見領袖：四成人跟從他投票</button></div>
   <div class="z10j-big"><div><small>單獨一人答對</small><b class="b1"></b></div><div><small>多數決答對</small><b class="b2"></b></div><div><small>判斷</small><b class="b3" style="font-size:18px"></b></div></div>
   <svg class="z10-svg" viewBox="0 0 640 250" role="img" aria-label="多數決正確率與人數的關係"></svg>
   <div class="z10j-crowd"><svg viewBox="0 0 620 130" role="img" aria-label="投票者"></svg><div class="an-ctl" style="justify-content:flex-start"><button class="an-b p" data-a="one">模擬一次投票</button><button class="an-b" data-a="many">連續模擬 200 次</button></div><div class="z10j-res" aria-live="polite">綠色是投對的人，紅色是投錯的人。</div></div>
   <div class="z10-cap"></div>`;
  const sv=el.querySelector('.z10-svg'),cr=el.querySelector('.z10j-crowd svg');
  const lpmf=(N)=>{const lf=[0];for(let i=1;i<=N;i++)lf[i]=lf[i-1]+Math.log(i);return lf};const LF=lpmf(310);
  const tail=(N,q,k)=>{if(k<=0)return 1;if(k>N)return 0;let s=0;for(let i=k;i<=N;i++){s+=Math.exp(LF[N]-LF[i]-LF[N-i]+(i?i*Math.log(q):0)+(N-i?(N-i)*Math.log(1-q):0))}return Math.min(1,s)};
  const maj=(n,q,L)=>{const need=(n+1)/2;if(!L||n<3)return tail(n,q,need);const f=Math.floor(.4*(n-1)),r=n-1-f;return q*tail(r,q,need-1-f)+(1-q)*tail(r,q,need)};
  const X=n=>50+(n-1)/300*560,Y=v=>220-v*190;
  const draw=()=>{const n=NS[ni],m=maj(n,p,lead);
    el.querySelector('.z10o-p').textContent=Math.round(p*100)+'%';el.querySelector('.z10o-n').textContent=n+' 人';
    el.querySelector('.b1').textContent=Math.round(p*100)+'%';const b2=el.querySelector('.b2');b2.textContent=(m*100).toFixed(m>.995||m<.005?2:1)+'%';b2.style.color=m>p+.005?'#7fd49a':m<p-.005?'#ff7b62':'#f2eee4';
    el.querySelector('.b3').textContent=m>p+.005?'群眾勝過個人':m<p-.005?'群眾比個人更差':'與個人差不多';
    const path=L=>NS.map((k,j)=>`${j?'L':'M'}${X(k).toFixed(1)},${Y(maj(k,p,L)).toFixed(1)}`).join('');
    sv.innerHTML=`${[0,.25,.5,.75,1].map(v=>`<line x1="50" x2="610" y1="${Y(v)}" y2="${Y(v)}" stroke="${v==.5?'#5d584e':'#2c2924'}" ${v==.5?'stroke-dasharray="5 5"':''}/><text x="42" y="${Y(v)+5}" fill="#8f897c" font-size="13" text-anchor="end">${v*100}%</text>`).join('')}
     ${[1,51,101,151,201,251,301].map(k=>`<text x="${X(k)}" y="244" fill="#8f897c" font-size="13" text-anchor="middle">${k}</text>`).join('')}<text x="610" y="20" fill="#8f897c" font-size="13" text-anchor="end">橫軸：投票人數</text>
     <line x1="50" x2="610" y1="${Y(p)}" y2="${Y(p)}" stroke="#a8a294" stroke-width="1.5" stroke-dasharray="2 4"/><text x="606" y="${Y(p)-6}" fill="#a8a294" font-size="13" text-anchor="end">單獨一人 ${Math.round(p*100)}%</text>
     <path d="${path(false)}" fill="none" stroke="${lead?'#5d7fa8':'#7fb0e6'}" stroke-width="${lead?2:3.5}" ${lead?'opacity=".6"':''}/>
     ${lead?`<path d="${path(true)}" fill="none" stroke="#ff7b62" stroke-width="3.5"/><text x="${X(200)}" y="${Y(maj(201,p,true))+(p>.5?22:-12)}" fill="#ff9b86" font-size="14" text-anchor="middle">有意見領袖時</text>`:''}
     <line x1="${X(n)}" x2="${X(n)}" y1="30" y2="220" stroke="#ffd23f" stroke-width="1.5" opacity=".7"/><circle cx="${X(n)}" cy="${Y(m)}" r="7" fill="#ffd23f" stroke="#14120f" stroke-width="2"/>`;
    crowd(null);cap()};
  const crowd=votes=>{const n=NS[ni],cols=n<=25?n:n<=75?25:n<=151?38:51,rows=Math.ceil(n/cols),cw=600/cols,ch=Math.min(cw,120/rows),r=Math.max(2.2,Math.min(cw,ch)*.36);
    cr.setAttribute('viewBox',`0 0 620 ${Math.ceil(16+rows*ch)}`);cr.innerHTML=Array.from({length:n},(_,i)=>{const x=10+cw*(i%cols)+cw/2,y=8+ch*Math.floor(i/cols)+ch/2,isL=lead&&n>=3&&i==0,fol=lead&&n>=3&&i>0&&i<=Math.floor(.4*(n-1));
      const f=votes?(votes[i]?'#7fd49a':'#ff7b62'):'#5d584e';return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(isL?r*1.6:r).toFixed(1)}" fill="${f}" ${isL?'stroke="#ffd23f" stroke-width="2"':''} ${fol&&!votes?'opacity=".75"':''}/>`}).join('')};
  const vote=()=>{const n=NS[ni],v=[];const L=lead&&n>=3,f=Math.floor(.4*(n-1));const lv=Math.random()<p;for(let i=0;i<n;i++)v.push(L&&i==0?lv:L&&i<=f?lv:Math.random()<p);return v};
  const res=el.querySelector('.z10j-res');
  el.querySelector('[data-a="one"]').onclick=()=>{const v=vote(),c=v.filter(Boolean).length,n=v.length;crowd(v);res.innerHTML=`${c} 人投對，${n-c} 人投錯：多數決<b style="color:${c>n/2?'#7fd49a':'#ff7b62'}">${c>n/2?'正確':'錯誤'}</b>。${lead&&n>=3?'金框的是意見領袖，緊隨其後的四成人跟他投票。':''}`};
  el.querySelector('[data-a="many"]').onclick=()=>{const id=++sim,n=NS[ni];let k=0,ok=0;const step=()=>{if(!el.isConnected||id!=sim)return;const B=reduce()?200:8;for(let j=0;j<B&&k<200;j++,k++){const v=vote();if(v.filter(Boolean).length>n/2)ok++;if(k==199||j==B-1)crowd(v)}
      res.innerHTML=`已模擬 ${k} 次：多數決正確 ${ok} 次（${(ok/k*100).toFixed(1)}%）。理論值：${(maj(n,p,lead)*100).toFixed(1)}%。`;if(k<200)requestAnimationFrame(step)};step()};
  const cap=()=>{const n=NS[ni];el.querySelector('.z10-cap').innerHTML=p>.5?(lead?'<p><b>獨立性被破壞了。</b>當四成人跟從同一個意見領袖，這四成人等於只投了一票。拖動人數滑桿：人數越多，多數決的正確率反而被拉回<b>意見領袖一個人的水平</b>（橙線趨近灰色虛線）。這就是為甚麼回音室和羊群效應會削弱民主的「群眾智慧」。</p>':`<p>每人只有 ${Math.round(p*100)}% 機會選對，但 ${n} 人獨立投票時，多數決答對的機率是 ${(maj(n,p,false)*100).toFixed(1)}%。<b>人數越多，越接近 100%。</b>這是認知民主論者最喜歡的數學結果。</p>`)
    :p<.5?'<p><b>定理的另一面：</b>如果每人答對的機率低於一半（例如題目困難、普遍存在偏見或誤導資訊），人數越多，多數決就越<b>肯定地選錯</b>。柏拉圖的船長比喻正是懷疑大眾在政治問題上能否過半正確。</p>'
    :'<p>正確率剛好 50% 時，每人等於擲硬幣，人數多少都不會改變結果。</p>'};
  el.querySelector('[data-r="p"]').oninput=e=>{p=e.target.value/100;sim++;draw()};
  el.querySelector('[data-r="n"]').oninput=e=>{ni=+e.target.value;sim++;draw()};
  const tg=el.querySelector('.z10j-tog');tg.onclick=()=>{lead=!lead;sim++;tg.classList.toggle('on',lead);tg.setAttribute('aria-pressed',lead);draw()};
  draw()};

/* 10-3 羅爾斯：公民抗命的定義檢驗 */
const PIC=(body)=>`<svg viewBox="0 0 220 110">${body}</svg>`;
AN.z10rawls=E.checker({title:'用羅爾斯的定義檢驗：這算公民抗命嗎？',def:'羅爾斯（撮要）：公民抗命是公開、非暴力、出於良心而具政治性的違法行為，旨在改變法律或政策，並在忠於法律的框架內進行（願意承擔法律後果）。',
cols:['違反法律','公開進行','非暴力','出於良心，訴諸公眾的正義感','願意承擔法律後果'],yes:'是公民抗命',no:'不是公民抗命',cases:[
{n:'帕克斯拒絕讓座（1955）',pic:PIC('<rect x="20" y="20" width="180" height="70" rx="14" fill="#c9a43a"/><rect x="34" y="32" width="30" height="22" rx="3" fill="#bfe0f2"/><rect x="74" y="32" width="30" height="22" rx="3" fill="#bfe0f2"/><rect x="114" y="32" width="30" height="22" rx="3" fill="#bfe0f2"/><rect x="154" y="32" width="30" height="22" rx="3" fill="#bfe0f2"/><circle cx="125" cy="42" r="6" fill="#6b4a33"/><circle cx="55" cy="98" r="10" fill="#333"/><circle cx="165" cy="98" r="10" fill="#333"/>'),
 story:'美國阿拉巴馬州蒙哥馬利市，黑人女士帕克斯拒絕按種族隔離法例把巴士座位讓給白人乘客，當場被捕，其後被判罰款。',vals:[1,1,1,1,1],intu:1,note:'這是公民抗命的典型例子。她的被捕引發了長達一年多的蒙哥馬利巴士杯葛運動。'},
{n:'甘地的食鹽進軍（1930）',pic:PIC('<path d="M0,85 Q110,70 220,85 V110 H0Z" fill="#2f5d8a" opacity=".6"/><path d="M10,80 h200" stroke="#e8e1cf" stroke-width="3" stroke-dasharray="2 6"/>'+[30,60,90,120,150].map((x,k)=>`<g><circle cx="${x}" cy="${46+(k%2)*4}" r="7" fill="#c98a4a"/><path d="M${x-7},${56+(k%2)*4} h14 v18 h-14z" fill="#efe8d8"/></g>`).join('')+'<rect x="165" y="56" width="34" height="18" rx="4" fill="#f2eee4"/><text x="182" y="70" fill="#14120f" font-size="12" text-anchor="middle">鹽</text>'),
 story:'甘地帶領群眾步行約 380 公里到海邊，公開自行製鹽，違反英國殖民政府對鹽的專賣法，數以萬計的參與者被捕。',vals:[1,1,1,1,1],intu:1,note:'公開、非暴力、願意被捕。值得留意：殖民統治未必是羅爾斯所說的「接近正義」的社會，所以羅爾斯的理論嚴格來說未必適用，但這次行動符合定義的各項特徵。'},
{n:'秘密協助逃亡奴隸',pic:PIC('<rect width="220" height="110" fill="#10131c"/><circle cx="185" cy="22" r="10" fill="#f2eee4"/><path d="M0,90 Q60,70 120,88 T220,80 V110 H0Z" fill="#1d2a1f"/><path d="M40,80 l14,-34 l14,34z" fill="#26331f"/><g fill="#8f897c"><circle cx="100" cy="66" r="6"/><path d="M95,72 h10 v14 h-10z"/><circle cx="120" cy="68" r="6"/><path d="M115,74 h10 v12 h-10z"/></g><rect x="140" y="62" width="12" height="16" rx="2" fill="#ffd23f" opacity=".85"/>'),
 story:'十九世紀美國的「地下鐵路」網絡，秘密協助奴隸逃往北方，違反當時的《逃亡奴隸法》。參與者盡量避免被發現。',vals:[1,0,1,1,0],intu:1,tag:'定義與直覺不一致？',note:'按羅爾斯的定義，這不算公民抗命：它是秘密的，也不打算接受懲罰。但很多人認為它在道德上完全正當。羅爾斯的定義描述的是一種特定的抗命方式，他也承認在嚴重不義的制度下，其他形式的抵抗可能有理由。批評者則認為定義太窄。'},
{n:'偷偷逃稅自肥',pic:PIC('<rect x="60" y="20" width="100" height="70" rx="6" fill="#efe8d8"/><path d="M74,38 h72 M74,50 h72 M74,62 h50" stroke="#8f897c" stroke-width="3"/><text x="110" y="34" fill="#14120f" font-size="11" text-anchor="middle">報稅表</text><path d="M150,70 l30,-30" stroke="#c2311d" stroke-width="5"/><circle cx="180" cy="78" r="14" fill="#ffd23f"/><text x="180" y="83" fill="#14120f" font-size="13" text-anchor="middle">$</text>'),
 story:'一個商人隱瞞收入，少交稅款，純粹為了自己多賺錢，並設法不被發現。',vals:[1,0,1,0,0],intu:0,note:'定義與直覺一致：這只是普通的違法行為。對比之下可以看到，「出於良心」和「公開」這兩個條件，正是把公民抗命和一般違法區分開來的關鍵。'}]});

/* =================================================================
   10-4 異化的四個面向（分步圖）
================================================================= */
css(`.z10a svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.z10a [data-s]{transition:opacity .7s}
.z10a .belt-it{animation:z10belt 6s linear infinite}@keyframes z10belt{from{transform:translateX(0)}to{transform:translateX(300px)}}
.z10a .wheel{transform-box:fill-box;transform-origin:center;animation:z10spin 1.4s linear infinite}@keyframes z10spin{to{rotate:360deg}}
.z10a .arm{transform-box:fill-box;transform-origin:0 0;animation:z10arm .7s ease-in-out infinite alternate}@keyframes z10arm{from{rotate:-14deg}to{rotate:22deg}}
.z10a .hand{transform-origin:330px 70px;animation:z10spin 2.2s linear infinite}
.z10a .vault{transition:transform 1s}.z10a .pile rect{transition:opacity .6s}
.z10a .tb{transition:fill .5s,opacity .5s}
.z10a .dream{animation:z10fl 3s ease-in-out infinite alternate}@keyframes z10fl{to{translate:0 -5px}}
.z10a-badges{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:8px}
.z10a-badges span{border-radius:10px;padding:6px 8px;background:#26221d;color:#6a655b;font-size:13.5px;text-align:center;transition:all .5s;line-height:1.35}
.z10a-badges span.on{background:#5a2a22;color:#ffd0c4}.z10a-badges span.now{background:#ff7b62;color:#fff;font-weight:700}
@media(max-width:560px){.z10a-badges{grid-template-columns:1fr 1fr}}
@media(prefers-reduced-motion:reduce){.z10a .belt-it,.z10a .wheel,.z10a .arm,.z10a .hand,.z10a .dream{animation:none}}`);
const AL=[
{t:'對照：工匠與自己的作品',d:'先想像一位工匠：他自己構思、自己動手做一張椅子，做好之後椅子屬於他，他可以用、可以送人，也可以在上面看見自己的心思和手藝。馬克思認為，勞動本來應該是人實現自己的活動。',m:'馬克思的「異化」概念，預設了一種未異化的勞動作為對照。'},
{t:'一、與勞動產品異化',d:'在工廠裏，工人造出的東西一離開流水線，就屬於擁有工廠的人。工人造得越多，資本累積越多，反過來成為支配他的力量；他自己卻沒有因此更富有。',m:'產品不再是「我的作品」，而是「與我對立的、陌生的東西」。'},
{t:'二、與勞動過程異化',d:'工作本身變成被迫的、重複的、由別人規定節奏的活動。工人在工作時感到不是自己，只有下班後才感到自在。工作不再是需要的滿足，只是滿足其他需要（吃飯、交租）的手段。',m:'時鐘和流水線的節奏取代了工人自己的節奏。'},
{t:'三、與「類本質」異化',d:'馬克思認為，人的特點是能自由、有意識地創造：先在腦中構想，再改造世界。蜜蜂也能築巢，但人能按照任何種類的尺度去生產。在異化勞動中，這種創造力被縮減為維持生存的工具。',m:'想像中的作品褪色了：人被當作一部機器的零件。'},
{t:'四、與他人異化',d:'人與人的關係也變了：工人與資本家是對立的，工人與工人之間也成了爭奪職位和工資的競爭者。人與人之間的關係，被化約為金錢與交換的關係。',m:'這是前三種異化在社會關係上的延伸。'}];
AN.z10alien=el=>{el.classList.add('z10a');
  const go=stepper(el,'異化的四個面向（《1844 年經濟學哲學手稿》）',AL,(stage,i)=>{
    if(!stage.firstChild){
      stage.innerHTML=`<svg viewBox="0 0 640 300" role="img" aria-label="工廠中的異化">
       <rect x="0" y="0" width="640" height="300" fill="#1c1915"/>
       <g data-s="1234"><rect x="0" y="0" width="640" height="200" fill="#221e1a"/>${[60,170,280,390,500].map(x=>`<rect x="${x}" y="24" width="70" height="46" rx="4" fill="#2c2924" stroke="#3a362f"/><path d="M${x+35},24 v46 M${x},47 h70" stroke="#3a362f"/>`).join('')}
         <rect x="30" y="206" width="420" height="16" rx="8" fill="#3a362f"/>${[50,110,170,230,290,350,410].map(x=>`<g class="wheel"><circle cx="${x}" cy="214" r="7" fill="#5d584e"/><path d="M${x-6},214 h12" stroke="#2c2924" stroke-width="2"/></g>`).join('')}
         <g clip-path="url(#z10clip)"><g class="belt-it">${[-300,-240,-180,-120,-60,0,60,120].map(x=>`<g transform="translate(${x+60},0)"><path d="M0,204 v-22 h22 v-14 h4 v36 M3,204 v-6 M19,204 v-6" stroke="#c98a4a" stroke-width="4" fill="none" stroke-linecap="round"/></g>`).join('')}</g></g>
         <clipPath id="z10clip"><rect x="30" y="150" width="420" height="60"/></clipPath></g>
       <g data-s="0"><rect x="0" y="0" width="640" height="300" fill="#251f19"/><rect x="0" y="230" width="640" height="70" fill="#2e261e"/><path d="M380,232 v-50 h44 v-34 h8 v84 M386,232 v-16 M418,232 v-16" stroke="#c98a4a" stroke-width="8" fill="none" stroke-linecap="round"/>
         <path d="M520,60 q-20,30 0,40 q20,-10 0,-40z" fill="#ffd23f" opacity=".8"/><text x="420" y="270" fill="#d6d0c3" font-size="16" text-anchor="middle">自己構思、自己完成、屬於自己</text>
         <path d="M300,150 q40,-40 80,0" stroke="#7fd49a" stroke-width="3" fill="none" stroke-dasharray="6 5"/><path d="M372,146 l8,6 l2,-10" stroke="#7fd49a" stroke-width="3" fill="none"/></g>
       <g transform="translate(250,0)"><circle cx="0" cy="118" r="16" fill="#e6c6a0"/><path d="M-16,112 q16,-20 32,0" fill="#4a3a2c"/><path d="M-18,138 q18,-8 36,0 l4,64 h-44z" fill="#5d7fa8"/><path d="M-10,202 v26 M10,202 v26" stroke="#3d4f66" stroke-width="10"/>
         <g class="arm" transform="translate(16,146)"><path d="M0,0 L30,22" stroke="#e6c6a0" stroke-width="8" stroke-linecap="round"/><circle cx="32" cy="24" r="6" fill="#e6c6a0"/></g></g>
       <g data-s="1" class="vault"><rect x="480" y="120" width="130" height="100" rx="8" fill="#3a2a22" stroke="#ff7b62" stroke-width="2"/><text x="545" y="112" fill="#ff9b86" font-size="16" font-weight="700" text-anchor="middle">屬於資本</text>
         <g class="pile">${Array.from({length:10},(_,k)=>`<rect x="${492+(k%5)*22}" y="${196-Math.floor(k/5)*24}" width="18" height="20" rx="2" fill="#c98a4a"/>`).join('')}</g>
         <path d="M450,214 h26" stroke="#ff7b62" stroke-width="3"/><path d="M470,208 l8,6 l-8,6" fill="#ff7b62"/><text x="250" y="270" fill="#a8a294" font-size="15" text-anchor="middle">工人：造得越多，並沒有更富有</text></g>
       <g data-s="2"><circle cx="330" cy="70" r="44" fill="#efe8d8"/><circle cx="330" cy="70" r="40" fill="none" stroke="#14120f" stroke-width="2"/>${Array.from({length:12},(_,k)=>{const a=k*Math.PI/6;return `<path d="M${330+Math.cos(a)*34},${70+Math.sin(a)*34} L${330+Math.cos(a)*39},${70+Math.sin(a)*39}" stroke="#14120f" stroke-width="2"/>`}).join('')}<path class="hand" d="M330,70 L330,38" stroke="#c2311d" stroke-width="4" stroke-linecap="round"/><circle cx="330" cy="70" r="4" fill="#14120f"/>
         <text x="420" y="64" fill="#ffd23f" font-size="16">同一動作</text><text x="420" y="86" fill="#ffd23f" font-size="16">× 10,000 次</text><text x="560" y="250" fill="#a8a294" font-size="15" text-anchor="middle">下班後才「是自己」</text></g>
       <g data-s="3" class="dream"><path d="M190,40 h120 a16,16 0 0,1 16,16 v44 a16,16 0 0,1 -16,16 h-90 l-14,14 v-14 h-16 a16,16 0 0,1 -16,-16 v-44 a16,16 0 0,1 16,-16z" fill="#f2eee4" opacity=".92"/>
         <path d="M210,94 l20,-36 l20,36z" fill="#7fb0e6" opacity=".5"/><circle cx="270" cy="70" r="12" fill="#ffd23f" opacity=".45"/><path d="M290,96 q6,-30 20,-34" stroke="#7fd49a" stroke-width="4" fill="none" opacity=".5"/><path d="M200,50 L320,104 M320,50 L200,104" stroke="#c2311d" stroke-width="4" opacity=".75"/>
         <text x="460" y="70" fill="#d6d0c3" font-size="15" text-anchor="middle">構想、創造、自由的活動</text><text x="460" y="94" fill="#ff9b86" font-size="15" text-anchor="middle">→ 只為了生存</text></g>
       <g data-s="4">${[90,410].map((x,k)=>`<g><circle cx="${x}" cy="128" r="13" fill="#e6c6a0"/><path d="M${x-14},146 q14,-6 28,0 l3,52 h-34z" fill="#5d7fa8"/><text x="${x}" y="240" fill="#a8a294" font-size="14" text-anchor="middle">競爭者</text></g>`).join('')}
         <path d="M112,150 l110,0" stroke="#ff7b62" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M278,150 l110,0" stroke="#ff7b62" stroke-width="2.5" stroke-dasharray="6 5"/><text x="167" y="140" fill="#ff9b86" font-size="14" text-anchor="middle">爭職位</text><text x="333" y="140" fill="#ff9b86" font-size="14" text-anchor="middle">壓工資</text>
         <rect x="470" y="22" width="140" height="64" rx="10" fill="#26221d" stroke="#a8a294"/><circle cx="510" cy="54" r="12" fill="#e6c6a0"/><path d="M496,80 q14,-10 28,0" fill="#3a362f"/><text x="568" y="50" fill="#f2eee4" font-size="15" text-anchor="middle">擁有者</text><text x="568" y="70" fill="#ffd23f" font-size="14" text-anchor="middle">$ ↔ 勞動力</text>
         <path d="M470,90 L300,118" stroke="#a8a294" stroke-width="2" stroke-dasharray="3 5"/></g>
      </svg><div class="z10a-badges">${['與產品','與勞動過程','與類本質','與他人'].map(t=>`<span>${t}</span>`).join('')}</div>`}
    stage.querySelectorAll('[data-s]').forEach(g=>g.style.opacity=g.dataset.s.includes(String(i))||(g.dataset.s=='1234'&&i>0)?1:0);
    stage.querySelectorAll('.z10a-badges span').forEach((b,j)=>{b.classList.toggle('on',j+1<i);b.classList.toggle('now',j+1==i)});
    const pile=stage.querySelectorAll('.pile rect');pile.forEach((r,k)=>r.style.opacity=i==1?1:0)});
  go(0)};

/* =================================================================
   10-4 工作日：必要勞動與剩餘勞動
================================================================= */
css(`.z10s .seg{transition:width .5s,x .5s}
.z10s-mode{margin-bottom:10px}.z10s-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
.z10s-stats div{background:#1c1915;border-radius:12px;padding:8px 10px;text-align:center}.z10s-stats small{display:block;color:#a8a294;font-size:13px}.z10s-stats b{font:900 22px "Noto Serif TC",serif}
.z10s .coin{animation:z10coin .9s cubic-bezier(.5,0,.8,.6) forwards}@keyframes z10coin{from{transform:translate(0,0);opacity:1}to{transform:translate(var(--dx),var(--dy));opacity:.9}}
@media(max-width:560px){.z10s-stats b{font-size:18px}}`);
AN.z10surplus=el=>{let day=12,nec=6,mode=0,t=null,raf=0,coins=[0,0];
  el.innerHTML=head('動畫','一個工作日：必要勞動時間與剩餘勞動時間')+tabs(['馬克思的分析','批評者的解讀'],0,'z10s-mode')+`<div class="z10s">
   <label class="z10-rng"><span>工作日長度</span><input type="range" min="8" max="16" value="12" data-r="d" aria-label="工作日長度"><output class="z10o-d"></output></label>
   <label class="z10-rng"><span>必要勞動時間</span><input type="range" min="2" max="10" value="6" data-r="n" aria-label="必要勞動時間"><output class="z10o-nn"></output></label>
   <svg class="z10-svg" viewBox="0 0 640 300" role="img" aria-label="工作日示意圖"></svg>
   <div class="an-ctl" style="justify-content:flex-start"><button class="an-b p" data-a="play">▶ 播放一個工作日</button><span class="z10-note" style="margin:0">提示：提高生產力，必要勞動時間就會縮短。</span></div>
   <div class="z10s-stats"><div><small>必要勞動</small><b style="color:#7fb0e6" class="s1"></b></div><div><small class="l2">剩餘勞動</small><b style="color:#ff7b62" class="s2"></b></div><div><small class="l3">剩餘價值率</small><b style="color:#ffd23f" class="s3"></b></div></div>
   <div class="z10-cap"></div></div>`;
  const sv=el.querySelector('svg'),S=560/16,x0=40;
  const draw=()=>{nec=Math.min(nec,day-1);el.querySelector('[data-r="n"]').value=nec;
    el.querySelector('.z10o-d').textContent=day+' 小時';el.querySelector('.z10o-nn').textContent=nec+' 小時';
    el.querySelectorAll('.z10s-mode button').forEach((b,j)=>b.classList.toggle('on',j==mode));
    const sur=day-nec,lab2=mode?'資本、風險與組織的回報？':'剩餘勞動時間 → 剩餘價值';
    sv.innerHTML=`<defs><linearGradient id="z10sg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a241d"/><stop offset="1" stop-color="#1c1915"/></linearGradient></defs><rect width="640" height="300" fill="url(#z10sg)"/>
     <text x="${x0}" y="26" fill="#a8a294" font-size="14">工作日（每格 1 小時）</text>
     <rect class="seg" x="${x0}" y="36" width="${nec*S}" height="40" rx="6" fill="#2f5d8a"/><rect class="seg" x="${x0+nec*S}" y="36" width="${sur*S}" height="40" rx="6" fill="${mode?'#7a6a3a':'#a8321f'}"/>
     ${Array.from({length:day+1},(_,h)=>`<line x1="${x0+h*S}" x2="${x0+h*S}" y1="36" y2="${h%2?62:76}" stroke="#14120f" stroke-width="${h%2?1:2}" opacity=".6"/>`).join('')}
     ${Array.from({length:Math.floor(day/2)+1},(_,k)=>`<text x="${x0+k*2*S}" y="94" fill="#8f897c" font-size="13" text-anchor="middle">${k*2}</text>`).join('')}
     <text x="${x0+nec*S/2}" y="62" fill="#fff" font-size="${nec>=4?15:13}" font-weight="700" text-anchor="middle">${nec>=3?'必要勞動':''}</text>
     <text x="${x0+nec*S+sur*S/2}" y="62" fill="#fff" font-size="${sur>=6?15:13}" font-weight="700" text-anchor="middle">${sur>=3?(mode?'利潤':'剩餘勞動'):''}</text>
     <line class="cur" x1="${x0}" x2="${x0}" y1="30" y2="84" stroke="#ffd23f" stroke-width="3" opacity="0"/>
     <g transform="translate(320,170)"><rect x="-40" y="-14" width="80" height="54" rx="8" fill="#3a362f" stroke="#5d584e"/><circle cx="0" cy="12" r="14" fill="#26221d" stroke="#8f897c"/><path class="gear" d="M0,0 v24 M-12,12 h24" stroke="#8f897c" stroke-width="3"/>
      <circle cx="-62" cy="-8" r="12" fill="#e6c6a0"/><path d="M-76,8 q14,-6 28,0 l2,36 h-32z" fill="#5d7fa8"/><text x="0" y="62" fill="#a8a294" font-size="13" text-anchor="middle">每小時創造的價值</text></g>
     <g transform="translate(120,230)"><path d="M-50,-20 h100 l-8,60 h-84z" fill="#1f2b38" stroke="#7fb0e6" stroke-width="2"/><text x="0" y="-30" fill="#7fb0e6" font-size="15" font-weight="700" text-anchor="middle">工人的工資</text><text class="j1" x="0" y="22" fill="#f2eee4" font-size="22" font-weight="700" text-anchor="middle">${coins[0]}</text></g>
     <g transform="translate(520,230)"><path d="M-50,-20 h100 l-8,60 h-84z" fill="${mode?'#2e2a1c':'#3a1f1a'}" stroke="${mode?'#c9b458':'#ff7b62'}" stroke-width="2"/><text x="0" y="-30" fill="${mode?'#c9b458':'#ff9b86'}" font-size="15" font-weight="700" text-anchor="middle">${mode?'企業的利潤':'資本家佔有'}</text><text class="j2" x="0" y="22" fill="#f2eee4" font-size="22" font-weight="700" text-anchor="middle">${coins[1]}</text></g>
     <g class="coins"></g>`;
    el.querySelector('.s1').textContent=nec+' 小時';el.querySelector('.s2').textContent=sur+' 小時';el.querySelector('.l2').textContent=mode?'「剩餘」時間':'剩餘勞動';
    el.querySelector('.s3').textContent=Math.round(sur/nec*100)+'%';el.querySelector('.l3').textContent=mode?'馬克思所說的剝削率':'剩餘價值率';
    el.querySelector('.z10-cap').innerHTML=mode?`<p><b>批評者的解讀：</b>主流經濟學不接受「價值由勞動時間決定」。按主觀價值論，一件商品的價值取決於人們願意為它付出多少；同樣花十小時，挖一個沒人要的洞並沒有價值。工資以外的部分，可以看成是對<b>資本（機器、廠房）</b>、<b>承擔虧損風險</b>和<b>組織生產</b>的回報；如果沒有這些回報，就沒有人願意投資。</p><p>馬克思主義者回應：機器本身是過去勞動的產物，「擁有」本身並不創造任何東西；而且，只能出賣勞動力的人與擁有生產資料的人之間，議價能力並不對等。</p>`
      :`<p><b>馬克思的分析：</b>工人每天工作 ${day} 小時。頭 ${nec} 小時，他創造的價值相當於自己的工資（維持生活所需），這是<b>必要勞動時間</b>；之後的 ${sur} 小時，創造的價值由資本家無償佔有，這是<b>剩餘勞動時間</b>。</p><p>資本家增加剩餘價值有兩種方法：<b>延長工作日</b>（拖動第一條滑桿，馬克思稱為「絕對剩餘價值」），或<b>提高生產力</b>令必要勞動時間縮短（拖動第二條，稱為「相對剩餘價值」）。十九世紀爭取八小時工作制的工人運動，正是針對前者。</p>`};
  const play=()=>{cancelAnimationFrame(raf);coins=[0,0];draw();const cur=sv.querySelector('.cur'),cg=sv.querySelector('.coins'),j1=sv.querySelector('.j1'),j2=sv.querySelector('.j2');
    if(reduce()){coins=[nec,day-nec];j1.textContent=coins[0];j2.textContent=coins[1];return}
    cur.setAttribute('opacity',1);const T=day*480;let st=null,last=0;
    const fr=ts=>{if(!el.isConnected)return;if(st==null)st=ts;const e=Math.min(1,(ts-st)/T),h=e*day;cur.setAttribute('x1',x0+h*S);cur.setAttribute('x2',x0+h*S);
      while(last<Math.floor(h+1e-6)&&last<day){const w=last<nec;last++;const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',320);c.setAttribute('cy',170);c.setAttribute('r',9);c.setAttribute('fill',w?'#7fb0e6':(mode?'#c9b458':'#ff7b62'));c.setAttribute('class','coin');c.style.setProperty('--dx',(w?-200:200)+'px');c.style.setProperty('--dy','64px');cg.appendChild(c);
        later(el,()=>{coins[w?0:1]++;j1.textContent=coins[0];j2.textContent=coins[1];c.remove()},880)}
      if(e<1)raf=requestAnimationFrame(fr);else cur.setAttribute('opacity',0)};raf=requestAnimationFrame(fr)};
  el.querySelector('[data-r="d"]').oninput=e=>{day=+e.target.value;cancelAnimationFrame(raf);coins=[0,0];draw()};
  el.querySelector('[data-r="n"]').oninput=e=>{nec=+e.target.value;cancelAnimationFrame(raf);coins=[0,0];draw()};
  el.querySelector('[data-a="play"]').onclick=play;
  el.querySelector('.z10s-mode').addEventListener('click',e=>{const b=e.target.closest('button');if(b){mode=+b.dataset.k;cancelAnimationFrame(raf);coins=[0,0];draw()}});
  draw()};

/* =================================================================
   10-5 海因茲兩難（對話引擎）
================================================================= */
AN.z10heinz=E.dialogue({title:'海因茲兩難：兩個孩子的回答（據吉利根《不同的聲音》撮要改寫）',boardTitle:'兩種道德推理',
cast:{iv:{n:'訪問者',c:'#6a655b',side:'l'},jk:{n:'傑克（11 歲）',c:'#2f5d8a',side:'r'},am:{n:'艾美（11 歲）',c:'#8a3f6b',side:'r'}},
lines:[
{w:'_',t:'海因茲的妻子病危，藥劑師把藥價定為成本的十倍。海因茲只籌到一半的錢，藥劑師拒絕減價。他應該偷藥嗎？以下對話是撮要改寫，不是逐字引文。'},
{w:'iv',t:'傑克，你覺得海因茲應該偷藥嗎？'},
{w:'jk',t:'應該。人的生命比金錢重要。藥劑師就算少賺一點，以後還可以賺回來；但妻子死了，就不能再活。',b:[{id:1,t:'傑克：應該偷',why:'生命的價值高於財產'}]},
{w:'iv',t:'可是偷東西是違法的。'},
{w:'jk',t:'法律也可能有錯。法官應該明白，偷藥是正確的選擇，判得輕一點。這有點像一道數學題：把兩樣東西放上天秤，看哪一邊重。',b:[{id:2,t:'傑克的方法：權衡原則',why:'像解數學題：生命 > 財產，邏輯推出答案'}]},
{w:'iv',t:'艾美，你覺得呢？海因茲應該偷藥嗎？'},
{w:'am',t:'嗯……我覺得不應該。也許還有別的辦法，例如向別人借錢，或者申請貸款。他不應該偷，但他的妻子也不應該死。',b:[{id:3,t:'艾美：尋找第三條路',why:'不接受「偷或不偷」的二選一'}]},
{w:'iv',t:'為甚麼不應該偷？'},
{w:'am',t:'如果他偷了藥，可能要坐牢。那時候妻子再病倒，誰去照顧她？他們應該和藥劑師好好談談，想辦法籌錢。',b:[{id:4,t:'艾美的方法：關係與溝通',why:'關心的是人與人之間的關係如何維繫，以及具體的後果'}]},
{w:'_',t:'按柯爾伯格的道德發展量表，傑克的回答被評為較高階段，艾美則被評為較低階段，彷彿她看不清道德問題的邏輯。',b:[{id:5,t:'柯爾伯格的量表：傑克較「成熟」'}]},
{w:'_',t:'吉利根的看法：艾美並非不懂邏輯，她把兩難看成一個人際關係的網絡，而不是抽象原則的排序。她說的是另一種道德語言，即照顧與回應的語言。',b:[{id:5,s:'broken',why:'吉利根：這是「不同的聲音」，不是不成熟'},{id:6,t:'照護倫理誕生',s:'good',why:'重視關係、回應具體他人的需要'}]},
{w:'_',t:'但故事沒有完結：後來的研究發現，在柯爾伯格的量表上，男女的差異其實很小；也有女性主義者擔心，把照顧與女性連結會強化刻板印象。吉利根後來強調，兩種聲音男女都有。',b:[{id:7,t:'後續爭論',why:'性別差異的證據有限；照護與公正可以並存'}]}]});

/* =================================================================
   10-5 交織性：十字路口
================================================================= */
css(`.z10c svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.z10c [data-s]{transition:opacity .7s}.z10c .road{transition:opacity .6s}
.z10c .carH{animation:z10cH 5s linear infinite}@keyframes z10cH{from{transform:translateX(-120px)}to{transform:translateX(760px)}}
.z10c .carV{animation:z10cV 4.2s linear infinite}@keyframes z10cV{from{transform:translateY(-80px)}to{transform:translateY(380px)}}
.z10c .hit{animation:z10hit 1.2s ease-in-out infinite alternate}@keyframes z10hit{to{opacity:.35}}
@media(prefers-reduced-motion:reduce){.z10c .carH,.z10c .carV,.z10c .hit{animation:none}}`);
const CR=[
{t:'一個十字路口',d:'克倫肖的比喻：歧視像車流，可以從不同方向駛來。一條路是種族歧視，另一條路是性別歧視。',m:'先記住這兩條路，下面看一宗真實案件。'},
{t:'DeGraffenreid 訴通用汽車（1976）',d:'幾位黑人女性指控通用汽車歧視。公司在 1964 年之前幾乎沒有聘請黑人女性；後來聘請的又因年資最淺，在裁員中全部失去工作。公司則指出：它有聘請黑人（多為男性，在工廠），也有聘請女性（多為白人，在辦公室）。',m:'三組人：黑人男性、白人女性、黑人女性。'},
{t:'只看「種族」這條路',d:'法院問：公司有沒有歧視黑人？公司有聘請黑人男性，所以答案是「沒有種族歧視」。',m:'單一軸線的檢查：只看一個身分類別。'},
{t:'只看「性別」這條路',d:'法院再問：公司有沒有歧視女性？公司有聘請白人女性，所以答案是「沒有性別歧視」。法院拒絕把兩者合併，認為這會為黑人女性創造一個「超級補救」的新類別。',m:'兩次檢查都「通過」，原告敗訴。'},
{t:'站在路口中央的人',d:'克倫肖指出：黑人女性受到的不利，正好發生在兩條路的交匯處。分開檢查任何一條路都看不見她們。這就是<b>交織性</b>：多重身分的歧視會交疊，產生單一類別看不見的處境。',m:'問題不在於「種族＋性別」的簡單相加，而在於交匯處的獨特位置。'},
{t:'更多條路，以及批評',d:'這個概念後來被延伸到階級、殘疾、性傾向、移民身分等。支持者認為它令政策更能照顧被遺漏的人；批評者則擔心類別會無限細分，難以化為清晰的分析工具，或令討論過度以身分劃分。',m:'交織性最實用的版本是一個問題：這條規則令誰「隱形」了？'}];
AN.z10cross=el=>{el.classList.add('z10c');
  const fig=(x,y,c,lab,dim)=>`<g opacity="${dim?.6:1}"><circle cx="${x}" cy="${y-30}" r="11" fill="${c}"/><path d="M${x-12},${y-14} q12,-6 24,0 l3,30 h-30z" fill="${c}" opacity=".8"/><text x="${x}" y="${y+34}" fill="#d6d0c3" font-size="14" text-anchor="middle">${lab}</text></g>`;
  const go=stepper(el,'交織性：在十字路口被撞倒的人（克倫肖，1989）',CR,(stage,i)=>{
    if(!stage.firstChild){stage.innerHTML=`<svg viewBox="0 0 640 320" role="img" aria-label="十字路口示意圖">
      <rect width="640" height="320" fill="#1c1915"/>
      <g class="road rH"><rect x="0" y="130" width="640" height="60" fill="#2e2b27"/><path d="M0,160 h640" stroke="#ffd23f" stroke-width="2" stroke-dasharray="14 12" opacity=".6"/><text x="14" y="122" fill="#7fb0e6" font-size="16" font-weight="700">種族歧視</text>
        <g class="carH"><rect x="0" y="138" width="56" height="20" rx="6" fill="#7fb0e6"/><circle cx="12" cy="160" r="5" fill="#111"/><circle cx="44" cy="160" r="5" fill="#111"/></g><g class="carH" style="animation-delay:-2.5s"><rect x="0" y="164" width="56" height="20" rx="6" fill="#5d7fa8"/><circle cx="12" cy="186" r="5" fill="#111"/><circle cx="44" cy="186" r="5" fill="#111"/></g></g>
      <g class="road rV"><rect x="290" y="0" width="60" height="320" fill="#2e2b27"/><path d="M320,0 v320" stroke="#ffd23f" stroke-width="2" stroke-dasharray="14 12" opacity=".6"/><text x="358" y="24" fill="#ff9b86" font-size="16" font-weight="700">性別歧視</text>
        <g class="carV"><rect x="296" y="0" width="20" height="50" rx="6" fill="#ff7b62"/></g><g class="carV" style="animation-delay:-2.1s"><rect x="324" y="0" width="20" height="50" rx="6" fill="#c2311d"/></g></g>
      <g data-s="1">${fig(90,260,'#8a6a4a','黑人男性 → 工廠')}${fig(540,260,'#e6c6a0','白人女性 → 辦公室')}${fig(540,80,'#8a6a4a','黑人女性 → ？',1)}</g>
      <g data-s="2"><rect x="40" y="200" width="200" height="50" rx="10" fill="#1f2b38" stroke="#7fb0e6"/><text x="140" y="222" fill="#f2eee4" font-size="15" text-anchor="middle">有聘請黑人嗎？</text><text x="140" y="242" fill="#7fd49a" font-size="15" text-anchor="middle">✓ 有（黑人男性）</text></g>
      <g data-s="3"><rect x="400" y="200" width="210" height="50" rx="10" fill="#3a1f1a" stroke="#ff7b62"/><text x="505" y="222" fill="#f2eee4" font-size="15" text-anchor="middle">有聘請女性嗎？</text><text x="505" y="242" fill="#7fd49a" font-size="15" text-anchor="middle">✓ 有（白人女性）</text></g>
      <g data-s="45"><circle class="hit" cx="320" cy="160" r="46" fill="#ffd23f" opacity=".25"/>${fig(320,180,'#8a6a4a','')}<text x="320" y="236" fill="#ffd23f" font-size="15" font-weight="700" text-anchor="middle">黑人女性</text><text x="470" y="296" fill="#d6d0c3" font-size="14" text-anchor="middle">兩條路的交匯處：分開看都看不見</text></g>
      <g data-s="5" opacity="0"><path d="M60,0 L560,320" stroke="#3a362f" stroke-width="36" opacity=".55"/><path d="M600,0 L80,320" stroke="#3a362f" stroke-width="36" opacity=".55"/><text x="80" y="40" fill="#a8a294" font-size="14">階級</text><text x="560" y="60" fill="#a8a294" font-size="14" text-anchor="end">殘疾</text><text x="110" y="310" fill="#a8a294" font-size="14">移民身分</text></g>
     </svg>`}
    stage.querySelectorAll('[data-s]').forEach(g=>g.style.opacity=g.dataset.s.includes(String(i))?1:0);
    stage.querySelector('.rH').style.opacity=i==3?.25:1;stage.querySelector('.rV').style.opacity=i==2?.25:1});
  go(0)};

/* =================================================================
   11-1 甚麼是藝術？理論矩陣
================================================================= */
css(`.z11m-pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px;margin-bottom:12px}
.z11m-pick button{min-height:96px;border-radius:12px;border:1px solid #4a463e;background:#1c1915;color:#f2eee4;padding:6px;line-height:1.3;font-size:13.5px;display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:center}
.z11m-pick button svg{width:56px;height:44px}.z11m-pick button.on{border-color:#ffd23f;background:#2a2518}
.z11m-tbl{display:grid;gap:8px}
.z11m-r{display:grid;grid-template-columns:150px 110px minmax(0,1fr);gap:10px;align-items:center;background:#1c1915;border-radius:12px;padding:10px 12px;opacity:.15;transform:translateX(-8px);transition:opacity .45s,transform .45s}
.z11m-r.on{opacity:1;transform:none}.z11m-r b{font:700 15.5px "Noto Serif TC",serif}.z11m-r b small{display:block;font:400 12.5px sans-serif;color:#a8a294}
.z11m-r .v{border-radius:999px;padding:4px 10px;text-align:center;font-weight:700;font-size:14px}.z11m-r .v.y{background:#1d7a46;color:#fff}.z11m-r .v.n{background:#5a2a22;color:#ffd0c4}.z11m-r .v.q{background:#5a4c1a;color:#ffe58a}
.z11m-r span.w{color:#d6d0c3;font-size:14.5px;line-height:1.55}
.z11m-sum{margin-top:10px;padding:12px 14px;border-radius:12px;background:#26221d;color:#f2eee4;opacity:0;transition:opacity .5s}.z11m-sum.on{opacity:1}
@media(max-width:620px){.z11m-r{grid-template-columns:minmax(0,1fr) auto}.z11m-r span.w{grid-column:1/-1}}`);
const MI={
paint:'<svg viewBox="0 0 80 64"><rect x="6" y="4" width="68" height="56" rx="3" fill="#7a5d3e"/><rect x="12" y="10" width="56" height="44" fill="#3b4a3a"/><circle cx="40" cy="28" r="9" fill="#d9b48a"/><path d="M26,54 q14,-22 28,0z" fill="#2a2a33"/></svg>',
urinal:'<svg viewBox="0 0 80 64"><path d="M18,10 q22,-8 44,0 q6,24 -6,40 q-16,10 -32,0 q-12,-16 -6,-40z" fill="#f2eee4" stroke="#a8a294" stroke-width="2"/><ellipse cx="40" cy="26" rx="12" ry="8" fill="#d6d0c3"/><circle cx="40" cy="44" r="3" fill="#8f897c"/><text x="58" y="58" fill="#14120f" font-size="8" font-style="italic">R. Mutt</text></svg>',
kid:'<svg viewBox="0 0 80 64"><rect x="6" y="6" width="68" height="52" rx="3" fill="#f7f3e8"/><circle cx="60" cy="16" r="6" fill="#ffd23f"/><path d="M58,8 l2,-4 M66,12 l4,-2 M66,20 l4,2" stroke="#ffd23f" stroke-width="2"/><circle cx="26" cy="28" r="6" fill="none" stroke="#c2311d" stroke-width="2"/><path d="M26,34 v12 M26,38 l-7,4 M26,38 l7,4 M26,46 l-5,8 M26,46 l5,8" stroke="#c2311d" stroke-width="2"/><circle cx="44" cy="34" r="4" fill="none" stroke="#2f5d8a" stroke-width="2"/><path d="M44,38 v10 M44,48 l-4,6 M44,48 l4,6" stroke="#2f5d8a" stroke-width="2"/><path d="M6,54 q30,-4 68,0" stroke="#3d7a5a" stroke-width="3"/></svg>',
sun:'<svg viewBox="0 0 80 64"><defs><linearGradient id="z11sun" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5a3a6a"/><stop offset=".6" stop-color="#ff7b62"/><stop offset="1" stop-color="#ffd23f"/></linearGradient></defs><rect width="80" height="64" rx="6" fill="url(#z11sun)"/><circle cx="40" cy="44" r="12" fill="#fff3c4"/><rect x="0" y="46" width="80" height="18" fill="#2f3b5a"/><path d="M10,52 h20 M44,56 h26" stroke="#ffd23f" stroke-width="2" opacity=".7"/></svg>',
box:'<svg viewBox="0 0 80 64"><path d="M14,18 l26,-10 l26,10 v34 l-26,10 l-26,-10z" fill="#efe8d8"/><path d="M14,18 l26,10 l26,-10 M40,28 v34" stroke="#a8a294" stroke-width="1.5" fill="none"/><path d="M18,32 l18,7 v8 l-18,-7z" fill="#c2311d"/><path d="M44,39 l18,-7 v8 l-18,7z" fill="#2f5d8a"/><text x="62" y="12" fill="#ffd23f" font-size="9" text-anchor="end">畫廊</text></svg>',
box2:'<svg viewBox="0 0 80 64"><path d="M14,18 l26,-10 l26,10 v34 l-26,10 l-26,-10z" fill="#efe8d8"/><path d="M14,18 l26,10 l26,-10 M40,28 v34" stroke="#a8a294" stroke-width="1.5" fill="none"/><path d="M18,32 l18,7 v8 l-18,-7z" fill="#c2311d"/><path d="M44,39 l18,-7 v8 l-18,7z" fill="#2f5d8a"/><text x="62" y="12" fill="#7fd49a" font-size="9" text-anchor="end">超市</text></svg>',
song:'<svg viewBox="0 0 80 64"><path d="M30,12 v32 M58,6 v32 M30,12 l28,-6 v6 l-28,6z" stroke="#f2eee4" stroke-width="3" fill="#f2eee4"/><ellipse cx="24" cy="46" rx="8" ry="6" fill="#f2eee4"/><ellipse cx="52" cy="40" rx="8" ry="6" fill="#f2eee4"/><path d="M8,58 q20,-8 36,0 t32,0" stroke="#ff7b62" stroke-width="2" fill="none"/></svg>'};
const TH=[['模仿論','柏拉圖、亞里士多德'],['表現論','托爾斯泰'],['形式論','貝爾'],['制度論','迪基'],['藝術界','丹托']];
const MX=[
{n:'寫實肖像畫',ic:'paint',v:[[1,'精確模仿人物的樣貌，是模仿論的典範。'],[2,'要看畫家是否真誠地傳達了情感，單憑畫得像不夠。'],[1,'貝爾會看構圖與色彩的關係，而不管畫的是誰。'],[1,'長期在藝術界中被展出與欣賞。'],[1,'在肖像畫的傳統中可以被理解。']],s:'五種理論大致都同意：這是傳統理論的「舒適區」。'},
{n:'杜象《泉》（1917）',ic:'urinal',v:[[0,'它不模仿任何東西，它就是那件東西。'],[0,'杜象刻意挑選令人「無感」的工業製品，不是在表達個人情感。'],[2,'有人讚賞它光滑的曲線，但杜象恰恰要避開「好看」。'],[1,'它被提交到展覽，後來被藝術界接納和收藏。'],[1,'它提出了「藝術是甚麼」的問題，只有在藝術理論的氛圍中才有意義。']],s:'傳統理論與新理論在這裏正面衝突。這就是為甚麼它成了二十世紀藝術哲學的轉捩點。'},
{n:'兒童塗鴉',ic:'kid',v:[[2,'嘗試畫出家人，但不太像。'],[1,'真誠地表達喜悅：托爾斯泰非常重視真誠，甚至讚賞農民與兒童的作品。'],[2,'視乎線條與色彩有沒有「有意味的形式」。'],[0,'通常沒有人以藝術界的身分把它提出供人欣賞。'],[0,'一般不是在回應藝術理論或藝術史。']],s:'表現論最寬容，制度論最嚴格。你覺得冰箱門上的那張畫，算不算藝術？'},
{n:'海上日落',ic:'sun',v:[[0,'它是自然本身，不是模仿。'],[0,'沒有藝術家在表達情感。'],[2,'它可以很美，但貝爾的理論針對的是藝術品，而不是一切美的事物。'],[0,'它不是人造物。'],[0,'它不屬於任何藝術理論與歷史。']],s:'幾乎所有理論都說「不是藝術」，但它無疑很美。這提醒我們：<b>美</b>與<b>藝術</b>是兩個不同的問題（下一課）。'},
{n:'沃荷《布里洛盒子》（1964）',ic:'box',v:[[1,'它幾乎完美地模仿了超市的紙皮箱：但這正是問題所在。'],[2,'它表達了甚麼情感？並不明顯。'],[2,'它與超市紙箱的形式幾乎相同，形式論必須給兩者同一個答案。'],[1,'由藝術家製作並在畫廊展出。'],[1,'丹托：它與普普藝術的理論和藝術史相連，因此是藝術。']],s:'把它和下一個「超市紙皮箱」對比：外觀幾乎一樣，答案卻可以完全不同。'},
{n:'超市的紙皮箱',ic:'box2',v:[[0,'它是商品包裝，不是要模仿任何東西。'],[0,'設計者不是在表達個人情感。'],[2,'與沃荷的作品形式幾乎相同！'],[0,'沒有人授予它「供人欣賞的候選者」的地位。'],[0,'它不在藝術理論的氛圍之中。']],s:'丹托的論證就在這裏：既然兩個盒子看起來一樣，令其中一個成為藝術的，就必定是肉眼看不見的東西。'},
{n:'一首真摯的民歌',ic:'song',v:[[2,'音樂模仿甚麼？這是模仿論的老難題。'],[1,'真誠的情感感染聽者：托爾斯泰心目中的理想藝術。'],[1,'旋律與節奏的結構可以構成有意味的形式。'],[2,'視乎它是否被當作表演與欣賞的對象。'],[2,'民間傳統算不算「藝術界」？這正是制度論受批評之處。']],s:'對沒有美術館和評論家的傳統來說，制度論顯得有點格格不入。'}];
AN.z11matrix=el=>{let timers=[];const VL=['✗ 不是','✓ 是藝術','？ 有爭議'],VC=['n','y','q'];
  el.innerHTML=head('互動','同一件東西，五種理論怎樣判斷？')+`<div class="z11m-pick">${MX.map((o,k)=>`<button data-k="${k}">${MI[o.ic]}<span>${o.n}</span></button>`).join('')}</div>
   <div class="z11m-tbl">${TH.map(([t,w])=>`<div class="z11m-r"><b>${t}<small>${w}</small></b><span class="v"></span><span class="w"></span></div>`).join('')}</div><div class="z11m-sum" aria-live="polite"></div><p class="z10-note">判斷為示意，各理論內部亦有不同版本與爭論。</p>`;
  const rows=[...el.querySelectorAll('.z11m-r')],sum=el.querySelector('.z11m-sum');
  const show=k=>{timers.forEach(clearTimeout);timers=[];const o=MX[k],R=reduce();el.querySelectorAll('.z11m-pick button').forEach((b,j)=>b.classList.toggle('on',j==k));
    rows.forEach(r=>r.classList.remove('on'));sum.classList.remove('on');
    const seq=rows.map((r,j)=>()=>{const [v,w]=o.v[j],s=r.querySelector('.v');s.className='v '+VC[v];s.textContent=VL[v];r.querySelector('.w').textContent=w;r.classList.add('on')});
    seq.push(()=>{const y=o.v.filter(x=>x[0]==1).length;sum.innerHTML=`<b style="color:#ffd23f">${y} / 5 種理論判斷為藝術。</b> ${o.s}`;sum.classList.add('on')});
    seq.forEach((f,j)=>R?f():timers.push(later(el,f,120+j*380)))};
  el.querySelector('.z11m-pick').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.k)});show(1)};

/* =================================================================
   11-2 休謨的評審團
================================================================= */
css(`.z11c-tg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-bottom:10px}
.z11c-tg button{min-height:56px;border-radius:12px;border:1px solid #4a463e;background:#1c1915;color:#d6d0c3;line-height:1.3;padding:4px 6px;font-size:14px}
.z11c-tg button small{display:block;font-size:11.5px;color:#8f897c}.z11c-tg button.on{background:#ffd23f;border-color:#ffd23f;color:#14120f;font-weight:700}.z11c-tg button.on small{color:#5a4c1a}
.z11c svg circle.cr{transition:cx .9s cubic-bezier(.4,1.3,.5,1)}.z11c svg .mk{transition:x .9s,width .9s,opacity .6s}
@media(max-width:620px){.z11c-tg{grid-template-columns:repeat(3,minmax(0,1fr))}}`);
AN.z11critics=el=>{const on=[0,0,0,0,0];
  const NM=[['健全理智','明白作品目的'],['細膩情感','察覺細節'],['練習','經常接觸'],['比較','見過高低'],['擺脫偏見','不論親疏']];
  const DS=['能理解作品的目的與結構：部分評論者原本誤解了作品要做甚麼，評分因此偏離。','像桑丘的親戚一樣察覺細微的品質：每個人判斷的「隨機誤差」大幅減少。','經常接觸同類作品，感受變得穩定準確：隨機誤差再減少。','見過不同等級的作品，才知道甚麼是真正的卓越：初學者「見甚麼都覺得好」的整體偏高消失。','不因朋友、潮流或國籍而偏袒：一部分人因為追捧潮流而高估流行作品、低估「過時」作品的偏差消失。'];
  let sd=7;const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280};const g=()=>{let s=0;for(let k=0;k<6;k++)s+=rnd();return s-3};
  const C=Array.from({length:15},(_,i)=>({e:[g()*1.3,g()*1.3],s:i%4==1?(rnd()<.5?-1:1)*2.2:0,c:i%3==0?1.6:0,b:i%2==0?1:0}));
  const W=[{n:'一首經典詩',v:8.4,y:92},{n:'一首流行打油詩',v:3.2,y:212}];
  el.innerHTML=head('實驗','休謨的理想評論者：分歧從哪裏來？')+`<div class="z11c"><div class="z11c-tg">${NM.map(([a,b],k)=>`<button data-k="${k}" aria-pressed="false">${a}<small>${b}</small></button>`).join('')}</div>
   <svg class="z10-svg" viewBox="0 0 640 270" role="img" aria-label="十五位評論者的評分分佈"></svg><div class="z10-cap" aria-live="polite"></div><div class="an-ctl" style="justify-content:flex-start"><button class="an-b" data-all>一次過開啟全部</button><button class="an-b" data-none>重設</button></div></div>`;
  const sv=el.querySelector('svg'),X=v=>40+Math.max(0,Math.min(10,v))*56;
  sv.innerHTML=`${Array.from({length:11},(_,k)=>`<line x1="${X(k)}" x2="${X(k)}" y1="40" y2="250" stroke="#2c2924"/><text x="${X(k)}" y="264" fill="#8f897c" font-size="13" text-anchor="middle">${k}</text>`).join('')}<text x="40" y="22" fill="#a8a294" font-size="14">十五位評論者的評分（0–10）</text>`+
    W.map((w,k)=>`<g data-w="${k}"><text x="40" y="${w.y-34}" fill="#f2eee4" font-size="15" font-weight="700">${w.n}</text><text class="sdv" x="600" y="${w.y-34}" fill="#a8a294" font-size="14" text-anchor="end"></text><rect class="mk" x="0" y="${w.y-16}" width="0" height="32" rx="16" fill="#ffd23f" opacity=".14"/>${C.map((c,i)=>`<circle class="cr" cx="0" cy="${w.y+((i%5)-2)*6}" r="7" fill="${c.b?'#ff9b86':'#7fb0e6'}" stroke="#14120f" stroke-width="1.5" opacity=".9"/>`).join('')}<line class="mean" x1="0" x2="0" y1="${w.y-22}" y2="${w.y+22}" stroke="#ffd23f" stroke-width="3"/></g>`).join('');
  const score=(c,k)=>{const w=W[k],nz=(on[1]?.4:1)*(on[2]?.5:1);return w.v+c.e[k]*nz+(on[0]?0:c.s)+(on[3]?0:c.c*(k?1.2:.5))+(on[4]?0:c.b*(k?2.2:-1.6))};
  const draw=last=>{el.querySelectorAll('.z11c-tg button').forEach((b,j)=>{b.classList.toggle('on',!!on[j]);b.setAttribute('aria-pressed',!!on[j])});
    W.forEach((w,k)=>{const grp=sv.querySelector(`[data-w="${k}"]`),vs=C.map(c=>score(c,k)),m=vs.reduce((a,b)=>a+b,0)/vs.length,s=Math.sqrt(vs.reduce((a,b)=>a+(b-m)**2,0)/vs.length);
      grp.querySelectorAll('.cr').forEach((c,i)=>{c.style.transition=reduce()?'none':'';c.setAttribute('cx',X(vs[i]).toFixed(1))});
      const mn=Math.min(...vs),mx=Math.max(...vs),mk=grp.querySelector('.mk');mk.setAttribute('x',X(mn)-16);mk.setAttribute('width',X(mx)-X(mn)+32);
      grp.querySelector('.mean').setAttribute('x1',X(m));grp.querySelector('.mean').setAttribute('x2',X(m));
      grp.querySelector('.sdv').textContent=`平均 ${m.toFixed(1)} · 分歧 ${s.toFixed(2)}`});
    const n=on.filter(Boolean).length;
    el.querySelector('.z10-cap').innerHTML=(last!=null&&on[last]?`<p><b>${NM[last][0]}：</b>${DS[last]}</p>`:'')+(n==0?'<p>每一點是一位評論者。藍點與紅點的分別：紅點的人容易受潮流與人情影響。開啟休謨的五種特質，看看分歧怎樣縮小。</p>':n<5?`<p>已開啟 ${n} / 5 種特質。分歧在縮小，但還未收斂。</p>`:'<p><b>五種特質齊備：</b>評論者的判斷收斂到一點，而且兩首詩的高下清楚分明。休謨說，這種「共同判斷」就是品味的標準。</p><p style="color:#a8a294">但要留意：這個模擬<b>預先假設</b>了有一個可以收斂的「真正價值」，而這正是批評者質疑的地方。如果去除所有缺陷後仍然分歧，標準就會失效。</p>')};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){const k=+b.dataset.k;on[k]=on[k]?0:1;draw(k);return}
    if(e.target.closest('[data-all]')){on.fill(1);draw(null)}if(e.target.closest('[data-none]')){on.fill(0);draw(null)}});
  draw(null)};

/* 11-2 康德：適意、美、善 */
AN.z11kant=E.sorter({title:'康德的三種愉快：這是哪一種判斷？',bins:['適意（快適）','美','善'],cards:[
{t:'「這杯凍檸茶很好喝。」',a:0,why:'純粹個人感官的喜好。別人不喜歡，我也不會說他錯。'},
{t:'「這片雪花的形狀真美。」',a:1,why:'不涉及用途或概念，卻期望每個人都同意。'},
{t:'「這把剪刀很好用。」',a:2,why:'按照一個目的（剪東西）來評價，屬於「有用的善」。'},
{t:'「誠實是好的。」',a:2,why:'道德上的善，涉及理性的概念，可以用理由證明。'},
{t:'「我最喜歡紫色。」',a:0,why:'個人偏好，不要求別人同意。'},
{t:'「這段旋律美得令人屏息。」',a:1,why:'帶著「每個人都應該同意」的要求，但無法用規則證明。'},
{t:'「這張沙發坐得很舒服。」',a:0,why:'身體感官的愉快。'},
{t:'「這座宮殿很美，雖然建它浪費了很多民脂民膏。」',a:1,why:'前半句是審美判斷；後半句轉到道德判斷。康德正是用宮殿說明審美的「無利害」。'},
{t:'「這座橋的設計能承受十級颱風，真是好設計。」',a:2,why:'根據一個目的（安全承重）評價，是有用的善，而不是純粹的美。'}]});

/* =================================================================
   11-3 悲劇的情緒曲線（伊底帕斯王）
================================================================= */
css(`.z11a svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}
.z11a .cv{transition:stroke-dashoffset 1.2s ease-in-out}.z11a .ph{transition:opacity .5s,fill .5s}.z11a .dot{transition:transform 1.2s ease-in-out}
.z11a .glow{transition:opacity 1s}`);
const ARC=[
{t:'開端：瘟疫中的城邦',x:.08,d:'底比斯瘟疫肆虐。國王伊底帕斯是人民愛戴的英雄，曾經解開斯芬克斯之謎。神諭說：要找出殺害前王拉伊俄斯的兇手，瘟疫才會停止。伊底帕斯立誓查明真相。',m:'亞里士多德：好的主角「不是德行和正義都超群的人」，但比我們好一些，所以我們會同情他。'},
{t:'上升：追查與錯誤',x:.32,d:'盲眼先知說兇手就是伊底帕斯，他卻憤怒地指控先知受人收買。王后伊俄卡斯忒為了安慰他，說起拉伊俄斯當年的神諭和遇害經過，細節卻令伊底帕斯越來越不安。',m:'hamartia（錯誤）：不是邪惡，而是判斷上的盲點。觀眾比主角知道得更多，恐懼開始累積。'},
{t:'突轉與發現',x:.56,d:'科林斯的使者帶來「好消息」：伊底帕斯的「父親」已病逝。為了令他安心，使者透露伊底帕斯其實是被收養的嬰兒。老牧人被找來，真相大白：伊底帕斯早已在不知情下弒父娶母。',m:'亞里士多德最推崇的情節：突轉（好消息變成災難）與發現（由不知到知）在同一刻發生。'},
{t:'災難：高潮',x:.72,d:'伊俄卡斯忒自縊。伊底帕斯取下她衣上的金扣針，刺瞎自己的雙眼。看得見時他看不見真相，看見真相後卻再也看不見。',m:'憐憫（他不應得這樣的苦）與恐懼（這也可能發生在我身上）同時達到頂點。'},
{t:'淨化：餘韻',x:.92,d:'伊底帕斯請求被放逐，與女兒告別。情感慢慢平息，觀眾離開劇場時，帶著一種沉靜，而不只是悲傷。',m:'katharsis 的三種讀法：宣洩（釋放情感）、淨化（情感變得恰當）、澄清（看清人類命運的結構）。'},
{t:'為甚麼我們還想再看？',x:.92,d:'這正是悲劇悖論：我們一般避開痛苦，卻主動追求悲劇。休謨說，藝術表達之美把悲傷「轉化」為愉快；也有人說，在安全距離下經歷恐懼，令我們更理解人生。你覺得哪一個解釋最好？',m:'淨化的金色光暈代表：痛苦情感經過藝術形式的安排，變成了另一種經驗。'}];
AN.z11arc=el=>{el.classList.add('z11a');
  const fear=t=>.12+.75*Math.pow(Math.sin(Math.min(1,t/.72)*Math.PI/2),2.2)*(t<.72?1:Math.max(0,1-(t-.72)/.24))+(t>.72?.06:0);
  const pity=t=>.08+.8*Math.pow(Math.max(0,Math.min(1,(t-.2)/.55)),1.6)*(t<.76?1:Math.max(.12,1-(t-.76)/.2));
  const X=t=>40+t*560,Y=v=>230-v*190,P=f=>Array.from({length:101},(_,k)=>{const t=k/100;return `${k?'L':'M'}${X(t).toFixed(1)},${Y(f(t)).toFixed(1)}`}).join('');
  const go=stepper(el,'悲劇的情緒曲線：《伊底帕斯王》',ARC,(stage,i)=>{
    if(!stage.firstChild){stage.innerHTML=`<svg viewBox="0 0 640 280" role="img" aria-label="悲劇情緒曲線"><defs><radialGradient id="z11g"><stop offset="0" stop-color="#ffd23f" stop-opacity=".55"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient></defs>
      ${[['開端',0,.2],['上升',.2,.5],['突轉／發現',.5,.64],['災難',.64,.8],['淨化',.8,1]].map(([n,a,b],k)=>`<rect class="ph" data-p="${k}" x="${X(a)}" y="30" width="${X(b)-X(a)}" height="200" fill="#26221d" opacity=".0"/><text x="${(X(a)+X(b))/2}" y="254" fill="#8f897c" font-size="13" text-anchor="middle">${n}</text>`).join('')}
      <line x1="40" x2="600" y1="230" y2="230" stroke="#4a463e"/><text x="40" y="22" fill="#a8a294" font-size="13">情感強度</text>
      <circle class="glow" cx="${X(.92)}" cy="${Y(.2)}" r="70" fill="url(#z11g)" opacity="0"/>
      <path class="cv f" d="${P(fear)}" fill="none" stroke="#ff7b62" stroke-width="4" stroke-linecap="round"/><path class="cv p" d="${P(pity)}" fill="none" stroke="#7fb0e6" stroke-width="4" stroke-linecap="round"/>
      <g class="dot"><circle r="8" fill="#ffd23f" stroke="#14120f" stroke-width="2"/></g>
      <g transform="translate(470,40)"><rect width="128" height="48" rx="8" fill="#14120f" opacity=".7"/><path d="M10,16 h22" stroke="#ff7b62" stroke-width="4"/><text x="40" y="21" fill="#f2eee4" font-size="13">恐懼</text><path d="M10,36 h22" stroke="#7fb0e6" stroke-width="4"/><text x="40" y="41" fill="#f2eee4" font-size="13">憐憫</text></g></svg>`;
      stage.querySelectorAll('.cv').forEach(p=>{const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.dataset.l=L})}
    const t=ARC[i].x,R=reduce();
    stage.querySelectorAll('.cv').forEach(p=>{p.style.transition=R?'none':'';p.style.strokeDashoffset=+p.dataset.l*(1-t)});
    const d=stage.querySelector('.dot');d.style.transition=R?'none':'';d.style.transform=`translate(${X(t)}px,${Y(Math.max(fear(t),pity(t)))}px)`;
    stage.querySelectorAll('.ph').forEach((r,k)=>{const cur=[0,1,2,3,4,4][i]==k;r.setAttribute('opacity',cur?.9:0);r.setAttribute('fill',cur?'#2a2518':'#26221d')});
    stage.querySelector('.glow').setAttribute('opacity',i>=4?1:0)});
  go(0)};

/* =================================================================
   11-3 謝赫六法卡片
================================================================= */
css(`.z11s{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.z11s button{border-radius:14px;border:1px solid #4a463e;background:#1c1915;color:#f2eee4;padding:10px;min-height:150px;display:flex;flex-direction:column;align-items:center;gap:6px;transition:border-color .4s,background .4s,transform .4s}
.z11s button svg{width:100%;max-width:150px;height:auto}.z11s button b{font:900 20px "Noto Serif TC",serif;letter-spacing:.08em}.z11s button small{color:#a8a294;font-size:12.5px}
.z11s button.on{border-color:#ffd23f;background:#2a2518;transform:translateY(-3px)}
.z11s .sway{transform-box:fill-box;transform-origin:50% 100%;animation:z11sw 3.2s ease-in-out infinite alternate}@keyframes z11sw{from{rotate:-5deg}to{rotate:6deg}}
.z11s .ink{stroke-dasharray:240;stroke-dashoffset:0}.z11s button.on .ink{animation:z11ink 1.6s ease-out}@keyframes z11ink{from{stroke-dashoffset:240}to{stroke-dashoffset:0}}
.z11s-d{margin-top:12px;background:#26221d;border-radius:12px;padding:14px 16px;min-height:120px}.z11s-d h4{margin:0 0 6px;font:700 20px "Noto Serif TC",serif;color:#ffd23f}.z11s-d p{margin:0 0 6px;color:#d6d0c3}
@media(max-width:620px){.z11s{grid-template-columns:repeat(2,minmax(0,1fr))}.z11s button{min-height:130px}}
@media(prefers-reduced-motion:reduce){.z11s .sway{animation:none}.z11s .ink{stroke-dashoffset:0;animation:none!important}}`);
const SIX=[
{n:'氣韻生動',s:'生命的氣息',svg:'<svg viewBox="0 0 150 90"><path d="M75,88 v-60" stroke="#4a6a3a" stroke-width="3"/>'+[[-1,30],[1,40],[-1,52],[1,62]].map(([d,y],k)=>`<g class="sway" style="animation-delay:${-k*.6}s"><path d="M75,${y} q${d*26},-10 ${d*44},6 q${-d*22},2 ${-d*44},-6z" fill="#7fd49a" opacity=".85"/></g>`).join('')+'</svg>',
 d:'六法之首。畫要有生命的氣息與節奏，令人感到畫中之物是「活」的。它既指對象的精神，也指畫家本身的精神狀態透過筆墨流露。',x:'與西方模仿論對比：畫得像只排第三。蘇軾：「論畫以形似，見與兒童鄰。」'},
{n:'骨法用筆',s:'筆線的骨力',svg:'<svg viewBox="0 0 150 90"><path class="ink" d="M20,70 C40,20 60,20 75,45 S110,80 130,20" stroke="#f2eee4" stroke-width="9" fill="none" stroke-linecap="round"/></svg>',
 d:'用筆要有骨力與結構，線條本身就要有力量和節奏。中國畫以線為骨，書法與繪畫在這裏相通，所以有「書畫同源」之說。',x:'線條本身是審美對象，這一點與貝爾重視「線條與色彩的組合」可以比較。'},
{n:'應物象形',s:'按對象畫出形態',svg:'<svg viewBox="0 0 150 90"><path d="M10,80 L50,30 L70,50 L95,18 L140,80Z" fill="#3a4a5a" opacity=".5"/><path d="M12,80 L50,32 L70,52 L95,20 L138,80" stroke="#f2eee4" stroke-width="2.5" fill="none"/></svg>',
 d:'按照所畫對象描繪出它的形態，也就是「畫得像」。它是基本功，但在謝赫的次序中排在第三，從屬於氣韻與骨法。',x:'這是最接近模仿論的一法。'},
{n:'隨類賦彩',s:'按物類設色',svg:'<svg viewBox="0 0 150 90">'+[['#2f6a8a','石青'],['#3d7a5a','石綠'],['#a0522d','赭石'],['#c2311d','硃砂']].map(([c,n],k)=>`<rect x="${10+k*34}" y="18" width="28" height="36" rx="4" fill="${c}"/><text x="${24+k*34}" y="74" fill="#a8a294" font-size="12" text-anchor="middle">${n}</text>`).join('')+'</svg>',
 d:'按照物類的特性施以色彩。中國畫常用礦物顏料，設色往往不追求光影下的實際顏色，而是物類「應有」的顏色；後來的水墨畫更以墨分五色。',x:'色彩服務於物的「類」與精神，而不是一時一地的光線。'},
{n:'經營位置',s:'構圖佈局',svg:'<svg viewBox="0 0 150 90"><rect x="8" y="6" width="134" height="78" fill="none" stroke="#5d584e"/><path d="M52,6 v78 M98,6 v78 M8,32 h134 M8,58 h134" stroke="#3a362f" stroke-dasharray="3 3"/><path d="M14,80 L40,40 L60,62 L72,52 L92,80Z" fill="#a8a294" opacity=".7"/><circle cx="118" cy="22" r="7" fill="#ffd23f" opacity=".8"/><text x="112" y="62" fill="#8f897c" font-size="12">留白</text></svg>',
 d:'構思畫面的佈局：甚麼放在哪裏，甚麼留空。中國畫重視「留白」，空白不是沒有畫完，而是畫面的一部分，給觀者想像的空間。',x:'可以與西方的構圖理論比較，但「留白」的觀念特別突出。'},
{n:'傳移模寫',s:'臨摹傳承',svg:'<svg viewBox="0 0 150 90"><path d="M15,60 q20,-40 50,-10" stroke="#f2eee4" stroke-width="6" fill="none" stroke-linecap="round"/><path class="ink" d="M85,60 q20,-40 50,-10" stroke="#ff9b86" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M70,40 h8 l-3,-3 M78,40 l-3,3" stroke="#a8a294" stroke-width="2"/></svg>',
 d:'臨摹前人的作品，以傳承技法與精神。在印刷與攝影出現之前，臨摹也是保存作品的重要方法。',x:'與休謨所說的「練習」和「比較」相通：品味與技藝都需要在傳統中長期浸淫。'}];
AN.z11six=el=>{
  el.innerHTML=head('互動','謝赫六法：點擊每一法')+`<div class="z11s">${SIX.map((s,k)=>`<button data-k="${k}">${s.svg}<b>${s.n}</b><small>${['一','二','三','四','五','六'][k]} · ${s.s}</small></button>`).join('')}</div><div class="z11s-d" aria-live="polite"></div>`;
  const show=k=>{const s=SIX[k];el.querySelectorAll('.z11s button').forEach((b,j)=>b.classList.toggle('on',j==k));
    el.querySelector('.z11s-d').innerHTML=`<h4>${['一','二','三','四','五','六'][k]}、${s.n}</h4><p>${s.d}</p><p style="color:#a8a294;font-size:15px">${s.x}</p>`};
  el.querySelector('.z11s').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.k)});show(0)};

/* =================================================================
   你來對話（t10_ 系列）
================================================================= */
if(E.talk){const T=E.talk;

/* 10-1 你來當立法者：穆勒的追問 */
AN.t10_mill=T({title:'你來當立法者：要不要禁止一本書？',boardTitle:'你的立法理由',you:'你（立法會議員）',
intro:'改編情境：你提出法案，禁止出版一本宣揚「疫苗會令人變蠢」的書。穆勒（改編角色）要你說明理由。這不是只有一個正確答案的測驗：每條路都會聽到最強的反駁。',
cast:{mi:{n:'穆勒',id:'mill'}},start:'a',nodes:{
a:{w:'mi',t:'議員，你想禁止這本書。社會可以違反一個人的意願強制他，唯一正當的理由是防止傷害他人。這本書傷害了誰？',choices:[
 {t:'它的內容是錯的，錯誤的知識本身就該禁止。',go:'b1',b:[{id:'r',t:'理由：內容錯誤'}],tag:'weak'},
 {t:'讀者會因此拒絕接種，傳染病會傷害其他人。',go:'b2',b:[{id:'r',t:'理由：間接導致他人受傷害'}],tag:'good'},
 {t:'社會需要共同的價值和信任，這本書在破壞它。',go:'b3',b:[{id:'r',t:'理由：保護社會的共同道德'}],tag:'bold'}]},
b1:{w:'mi',t:'你肯定它錯。我也傾向同意。可是禁止它，等於宣佈你的判斷不可能錯。歷史上有多少「肯定錯」的意見，後來被證明是對的？',choices:[
 {t:'但這次有壓倒性的科學證據。',go:'c1',tag:'good'},
 {t:'那就讓專家委員會決定，總比放任好。',go:'c2',tag:'bold'}]},
c1:{w:'mi',t:'那就更好了：證據越強，反駁就越容易。讓它被公開駁倒，人們才會明白疫苗為甚麼有效，而不是只因權威這樣說而相信。從不受挑戰的真理，會變成死的教條。',b:[{id:'r',s:'broken',why:'「錯誤」不等於「傷害」；而且反駁令真理保持活力'}],next:'d'},
c2:{w:'mi',t:'專家也會出錯，而且委員會一旦有權決定甚麼是真理，誰來監督它？今天它禁止你反對的書，明天就可能禁止你支持的書。',b:[{id:'r',s:'broken',why:'把判斷真偽的權力交給當權者，風險更大'}],next:'d'},
d:{w:'mi',t:'所以我們回到唯一的問題：它傷害了誰？',choices:[{t:'它會令人拒絕接種，傳染病會傷害其他人。',go:'b2',b:[{id:'r2',t:'改用理由：間接導致他人受傷害'}],tag:'good'}]},
b2:{w:'mi',t:'這是嚴肅的理由。但請分清：作者在報章發表意見，與在診所門口對著排隊的人散播恐慌、阻止他們進去，是一樣的嗎？',choices:[
 {t:'不一樣。後者直接煽動，前者只是表達意見。',go:'e1',b:[{id:'k',t:'區分：表達意見 vs 直接煽動',s:'good'}],tag:'good'},
 {t:'一樣。只要結果是有人受傷，就應該禁止。',go:'e2',tag:'bold'}]},
e1:{w:'mi',t:'正是。這就像我說的糧商例子：同一句話，在報章上應受保護，對著糧商門前的憤怒群眾說，就可以懲罰。對付錯誤意見，最好的辦法是更多更好的言論。',next:'f'},
e2:{w:'mi',t:'那麼一本鼓吹節食的書、一篇批評某藥物的文章，都可能令某些人受傷。按這標準，幾乎任何意見都可以禁止。你準備好讓政府擁有這麼大的權力嗎？',choices:[
 {t:'你說得對，標準太寬了。只限直接煽動吧。',go:'f',b:[{id:'k',t:'區分：表達意見 vs 直接煽動',s:'good'}],tag:'good'},
 {t:'在疫症期間，公共衞生的風險太大，值得付這代價。',go:'z2',tag:'bold'}]},
b3:{w:'mi',t:'你的說法很像一位法官後來的立場：共同道德是社會的紐帶。但甚麼算「共同道德」？多數人的感受？多數人過去也曾認為異教徒、無神論者應被噤聲。',choices:[
 {t:'多數人的道德感也有價值，社會有權保護自己。',go:'z2',tag:'bold'},
 {t:'也對……那我改問：這本書是否造成具體的傷害？',go:'b2',b:[{id:'r',s:'broken',why:'「社會道德」容易變成多數人的暴政'}],tag:'good'}]},
f:{w:'mi',t:'那麼你的法案會怎樣寫？',choices:[
 {t:'不禁書，但禁止在接種站煽動阻撓，並資助公開辯論與科普。',go:'z1',tag:'good'},
 {t:'還是禁書，但設期限，疫症過後就解禁。',go:'z2',tag:'bold'}]},
z1:{w:'mi',t:'這樣的法律保護了他人免受直接傷害，也保留了讓錯誤被駁倒的空間。我很難再要求更多。',end:true,sum:'<p>你走到了穆勒的典型立場：<b>傷害原則</b>加上「意見」與「煽動」的區分。但批評者會追問：網上錯誤資訊大規模、快速地擴散，「更多言論」是否還足以抗衡？平台演算法是否改變了穆勒的前提？</p>'},
z2:{w:'mi',t:'我仍然擔心這條先例。但我承認，你提出了一個真正困難的問題：當言論的後果極嚴重而又難以追溯時，界線該劃在哪裏？',end:true,sum:'<p>你選擇了更重視公共安全的立場，與德富林式的「社會保護」或當代主張規管錯誤資訊的人接近。支持者的最強理由是：傷害可能巨大且不可逆。穆勒式的最強反駁是：誰來判斷真偽？這權力日後可能被用來壓制你同意的意見。兩方的爭論至今未有定論。</p>'}}});
at('l10-1',2,'t10_mill');

/* 10-2 你自由嗎？ */
AN.t10_free=T({title:'你自由嗎？與伯林和一位共和主義者對話',boardTitle:'你的自由觀',you:'你',
intro:'改編情境：伯林與一位當代共和主義者（虛構角色，代表佩蒂特一派的看法）輪流問你。兩人都會為自己的立場給出最強的理由。',
cast:{be:{n:'伯林',id:'berlin'},rp:{n:'共和主義者',c:'#3d7a5a'}},start:'a',nodes:{
a:{w:'be',t:'先問一個簡單的問題：你覺得自己自由嗎？你用甚麼標準判斷？',choices:[
 {t:'自由就是沒有人阻止我做想做的事。',go:'b1',b:[{id:'v',t:'消極自由：不受干預'}],tag:'good'},
 {t:'自由就是我能按自己真正認同的目標生活。',go:'b2',b:[{id:'v',t:'積極自由：自我作主'}],tag:'bold'}]},
b1:{w:'rp',t:'那請想像一個奴隸，主人非常仁慈，從不干預他。按你的標準，他很自由。你同意嗎？',choices:[
 {t:'不同意，他隨時可能被主人干預。',go:'c1',b:[{id:'v',s:'broken',why:'仁慈主人的奴隸似乎不自由'},{id:'v2',t:'無支配：不受任意權力支配'}],tag:'good'},
 {t:'同意。只要沒有被干預，他當下就是自由的。',go:'c2',tag:'bold'}]},
c2:{w:'be',t:'我會支持你一部分：自由就是自由，不必把一切好東西都塞進這個詞。奴隸制當然是不義的，但它的錯可能在於不平等與不安全，而未必在於當下的「不自由」。',next:'c2b'},
c2b:{w:'rp',t:'可是他每天都要看主人臉色、自我審查，不敢說主人不愛聽的話。這種「預先調整自己」，不正是自由受損嗎？',choices:[
 {t:'有道理，連被干預的「可能」也會限制人。',go:'c1',b:[{id:'v2',t:'無支配：不受任意權力支配'}],tag:'good'},
 {t:'這可以說成「被干預的機率很高」，仍然是消極自由的問題。',go:'z1',tag:'bold'}]},
c1:{w:'rp',t:'正是。所以我們要的不只是少干預，而是不受任何人的任意權力支配。好的法律受制約、可以挑戰，它限制你，卻不令你成為誰的奴隸。',next:'d'},
d:{w:'be',t:'小心，這裏有一條危險的路。如果說「好的法律」造就自由，下一步就可能有人說：「我們的法律代表你真正的意志，服從它就是自由。」',choices:[
 {t:'那要看法律是否真的受制約、可被挑戰。',go:'z2',tag:'good'},
 {t:'你說得對，所以我寧願政府越少管越好。',go:'z1',tag:'bold'}]},
b2:{w:'be',t:'一個動人的理想。但請告訴我：誰來判斷你「真正」認同的目標？只有你自己，還是可以有比你更懂的人？',choices:[
 {t:'只有我自己。',go:'e1',tag:'good'},
 {t:'有時候別人看得比我清楚，例如我在上癮的時候。',go:'e2',b:[{id:'w',t:'承認「真正的自我」可由他人判斷'}],tag:'bold'}]},
e1:{w:'be',t:'那我們沒有分歧。危險在於當國家、政黨開始說「我們比你更清楚你真正要甚麼」。二十世紀有太多強迫以「解放」為名進行。',next:'e3'},
e2:{w:'be',t:'個別情況或許如此。但一旦接受「別人可以代表你真正的自我」，就很難阻止有人說：強迫你，其實是在解放你。盧梭甚至寫過，有人會被「迫使自由」。',b:[{id:'w',s:'broken',why:'伯林：這正是積極自由被濫用的入口'}],next:'e3'},
e3:{w:'rp',t:'但伯林先生，沒有教育、沒有健康、沒有參與決策的機會，「沒有人干預你」只是一紙空文。這難道不也是不自由嗎？',choices:[
 {t:'我同意，自由需要基本條件。',go:'z2',tag:'good'},
 {t:'那些是平等和福利的問題，不要混成自由。',go:'z1',tag:'bold'}]},
z1:{w:'be',t:'你守住了一個清晰的概念：自由就是不受干預的範圍。它不是一切價值，但正因為清晰，才能提醒我們何時以美好之名失去了它。',end:true,sum:'<p>你最後站在<b>消極自由</b>一邊。最強的理由：概念清晰，難以被「真正的自我」之類的說法偷換。最強的批評：它似乎看不見仁慈主人下的自我審查，也看不見貧窮令選擇落空（泰勒、柯亨的質疑）。</p>'},
z2:{w:'rp',t:'那麼你接近共和主義：自由的敵人不是法律本身，而是任意的權力。關鍵問題變成：權力是否受制約、能否被挑戰。',end:true,sum:'<p>你最後接近<b>無支配</b>或重視條件的自由觀。最強的理由：它解釋了為何仁慈主人的奴隸仍不自由。最強的批評：伯林的警告：「好的法律令你自由」很容易被當權者挪用；而「非任意」的標準由誰判斷，本身充滿爭議。</p>'}}});
at('l10-2',3,'t10_free');

/* 10-3 伯明翰，1963 */
AN.t10_civil=T({title:'伯明翰，1963：你會參與嗎？',boardTitle:'你的考慮',you:'你（伯明翰的一位年輕教會成員）',
intro:'改編自〈伯明翰獄中書〉與八位白人牧師的公開信。兩方的論點都經過撮要改寫，並非原文。你要決定是否參加一次違反禁令的非暴力遊行。',
cast:{mk:{n:'馬丁·路德·金',id:'mlk'},cl:{n:'本地牧師（虛構，代表公開信的立場）',c:'#5d7fa8'}},start:'a',nodes:{
a:{w:'cl',t:'孩子，我們都反對種族隔離。但這些示威不明智，也不合時宜。新市政府剛上任，應該給它時間，在法庭和談判桌上解決。違反法庭禁令，只會令社會更對立。',choices:[
 {t:'您說得有道理，循法律途徑也許更穩妥。',go:'b1',b:[{id:'c',t:'傾向：等待、走法律途徑'}],tag:'good'},
 {t:'但我們已經等了很多年。',go:'b2',b:[{id:'c',t:'傾向：行動'}],tag:'bold'}]},
b1:{w:'mk',t:'我明白你的謹慎。但請想想：我們嘗試過談判，商家答應撤去「只限白人」的標牌，然後食言。對一直受壓迫的人來說，「等一等」幾乎總是意味著「永不」。',next:'c'},
b2:{w:'cl',t:'我理解你的憤怒。可是如果每個人都按自己的良心決定遵守哪條法律，那麼主張隔離的人也可以違反民權判決。法治對弱者其實最重要。',next:'c2'},
c2:{w:'mk',t:'這是個嚴肅的問題，所以我要區分：公義的法律提升人格，不公義的法律貶低人格；多數人強加於少數、自己卻不受約束的法律，就是不公義的。而且許多黑人根本被阻止登記投票，這些法律並不是我們有份參與訂立的。',next:'c'},
c:{w:'cl',t:'就算法律不公義，暴力和混亂的風險呢？你們的示威會激起反應，有人可能受傷。',choices:[
 {t:'那我們就公開地、非暴力地進行，並且接受被捕。',go:'d1',b:[{id:'k',t:'條件：公開、非暴力、願意受罰',s:'good'}],tag:'good'},
 {t:'既然法律不公義，我們沒有必要接受懲罰。',go:'d2',tag:'bold'},
 {t:'我還是怕會有人受傷，不想參與。',go:'d3',tag:'weak'}]},
d1:{w:'mk',t:'正是。違反不公義法律的人，必須公開地、懷著愛地，並願意接受懲罰。這樣做，其實是對法律表達最高的尊重：我們不是要摧毀法治，而是要喚醒社會的良知。',next:'e'},
d2:{w:'mk',t:'我會勸你三思。如果我們秘密違法、拒絕承擔後果，就很難令旁觀的多數相信我們尊重的是法律本身。非暴力的力量，正來自公開與承擔。',b:[{id:'k',t:'條件：公開、非暴力、願意受罰',why:'金恩的理由：令旁觀者看見良知',s:'good'}],next:'e'},
d3:{w:'cl',t:'謹慎不是懦弱。當社會撕裂，總要有人守住溝通的橋樑。',next:'d3b'},
d3b:{w:'mk',t:'我尊重你的擔心。但我要坦白說：比起公開的種族主義者，更令我失望的，是那些更重視「秩序」而不是公義的溫和派。張力本來就在那裏，非暴力行動只是令它被看見。',choices:[
 {t:'也許我可以用別的方式支持：捐款、送物資、出庭作證。',go:'z2',tag:'good'},
 {t:'好吧，我願意參加，但必須是非暴力的。',go:'d1',b:[{id:'k',t:'條件：公開、非暴力、願意受罰',s:'good'}],tag:'bold'}]},
e:{w:'cl',t:'最後一個問題：你憑甚麼肯定自己的判斷是對的？主張隔離的人也同樣自信。',choices:[
 {t:'我不能保證。但正常渠道已經用盡，而這不公義是明顯而嚴重的。',go:'z1',tag:'good'},
 {t:'良心告訴我是對的，這就足夠了。',go:'z1b',tag:'bold'}]},
z1:{w:'mk',t:'謝謝你。明天早上，我們一起走。',end:true,sum:'<p>你的理由與後來<b>羅爾斯</b>對公民抗命的條件非常接近：明顯而嚴重的不義、正常渠道已用盡、公開、非暴力、願意承擔後果。對方最強的論點也值得記住：在民主制度下，以個人良心凌駕法律，可能削弱法治及其他公民的平等地位。</p>'},
z1b:{w:'cl',t:'良心很寶貴，但它也曾指引人去做可怕的事。如果每個人只憑良心，我們還有甚麼共同的準則？',end:true,sum:'<p>你參加了，但你的理由只靠「良心」，正好碰上反對公民抗命最強的批評：主觀確信人人都有。金恩本人的論證更有力，因為他提出了<b>可公開檢驗的標準</b>（法律是否貶低人格、是否由多數強加於少數、受影響者能否參與立法），並以公開、非暴力和接受懲罰來顯示誠意。</p>'},
z2:{w:'mk',t:'運動需要各種人：遊行的、送飯的、寫信的、作證的。重要的是不要對不公義保持沉默。',end:true,sum:'<p>你選擇了不違法、但支持運動的方式。這提醒我們：「守法」與「行動」並非只有兩個選項。牧師的立場也有其最強的版本：在制度內推動改變、避免暴力升級、保護法治的權威。歷史的評價往往偏向金恩，但這個判斷在當時並不明顯，這也正是公民抗命難以判斷的地方。</p>'}}});
at('l10-3',3,'t10_civil');

/* 10-4 馬克思對哈耶克 */
AN.t10_marx=T({title:'穿越時空的辯論：馬克思對哈耶克',boardTitle:'雙方的論點',you:'你（主持人）',
intro:'虛構的辯論，兩位思想家的說法是根據其著作改編撮要，並非原文。你是主持人，選擇追問誰、問甚麼。本站不代表任何立場。',
cast:{mx:{n:'馬克思',id:'marx'},hy:{n:'哈耶克',id:'hayek'}},start:'a',nodes:{
a:{w:'_',t:'兩位講者就座。你先發問。',choices:[
 {t:'馬克思先生，你說工人被剝削，可是工資是雙方自願議定的。',go:'b1',tag:'good'},
 {t:'哈耶克先生，市場經濟下仍有大量貧困和不平等，你怎樣看？',go:'b2',tag:'good'}]},
b1:{w:'mx',t:'自願？工人沒有生產資料，不出賣勞動力就會挨餓。這種「自願」與擁有工廠的人的「自願」並不對等。而且他一天工作十二小時，頭六小時已創造了等於工資的價值，其餘的被無償佔有。',b:[{id:'m1',t:'馬克思：議價能力不對等；剩餘價值'}],next:'b1h'},
b1h:{w:'hy',t:'這建基於「價值由勞動時間決定」。但價值取決於人們的需要：同樣花十小時挖一個沒人要的洞，並沒有價值。工資以外的部分，是對資本、等待和承擔虧損風險的回報。',b:[{id:'h1',t:'哈耶克：主觀價值；資本與風險的回報'}],choices:[
 {t:'馬克思先生，你怎樣回應「風險」？',go:'c1',tag:'good'},
 {t:'那換個問題：如果廢除市場，由誰決定生產甚麼？',go:'c2',tag:'bold'}]},
b2:{w:'hy',t:'我不否認貧困。我主張社會可以提供一個最低保障，讓人不至於跌出底線。但我反對由中央決定「公平」的分配：那需要權力集中到一個危險的程度。',b:[{id:'h2',t:'哈耶克：可有最低保障，但反對中央分配'}],next:'b2m'},
b2m:{w:'mx',t:'最低保障只是給機器上點油。問題在於制度本身：一邊是越積越多的資本，一邊是只能出賣勞動力的人。工人在工作中感到不是自己，他造的東西反過來支配他。這就是異化。',b:[{id:'m2',t:'馬克思：問題在制度，異化'}],choices:[
 {t:'哈耶克先生，你怎樣回應異化？',go:'c3',tag:'good'},
 {t:'馬克思先生，那麼取代市場的制度是甚麼？',go:'c2',tag:'bold'}]},
c1:{w:'mx',t:'風險和管理，都可以由受薪經理承擔。「擁有」本身不創造任何東西：機器也是過去工人勞動的產物。',next:'c1h'},
c1h:{w:'hy',t:'可是誰決定把資源投入哪部機器、哪個行業？投錯了誰承擔？這需要大量分散的、只有當事人才知道的具體知識。價格把這些知識濃縮成訊號，任何中央機構都無法收集。',b:[{id:'h3',t:'哈耶克：知識問題'}],next:'c2'},
c2:{w:'mx',t:'我寫的主要是資本主義的分析，對未來社會的細節說得很少。但我設想的是生產者自由聯合、共同支配生產，而不是由一個官僚機構發號施令。',next:'c2h'},
c2h:{w:'hy',t:'意圖很好，但結果呢？以你名義建立的制度，幾乎都走向一黨專政和中央計劃，有些還出現大饑荒。我認為這不是意外：要取代市場，就需要集中的權力，而集中的權力缺乏制衡。',b:[{id:'h4',t:'哈耶克：二十世紀的實踐；權力集中'}],choices:[
 {t:'馬克思先生，你要為這些政權負責嗎？',go:'d1',tag:'bold'},
 {t:'兩位，有沒有一點是你們都同意的？',go:'d2',tag:'good'}]},
c3:{w:'hy',t:'很多工作確實沉悶。但市場讓人可以轉工、創業、選擇職業；計劃經濟下的工廠，工人同樣無法支配自己的工作，甚至更沒有選擇。異化如果存在，未必是市場特有的。',b:[{id:'h5',t:'哈耶克：異化不限於資本主義'}],next:'c2'},
d1:{w:'mx',t:'我批判的是一個制度如何令人失去對自己勞動的支配。一個壓制工人、禁止他們自由結社的政權，怎能說是在實現人的解放？但我承認，後人必須認真回答：怎樣避免權力集中。',b:[{id:'m3',t:'馬克思派：這些政權背離了解放的目標'}],next:'d2'},
d2:{w:'_',t:'兩人沉默片刻。',choices:[
 {t:'我認為馬克思指出的問題是真的，但哈耶克指出的困難也是真的。',go:'z1',tag:'good'},
 {t:'我更被哈耶克說服：市場的缺陷可以修補，計劃的危險更大。',go:'z2',tag:'bold'},
 {t:'我更被馬克思說服：只修補市場不夠，要改變擁有權的結構。',go:'z3',tag:'bold'}]},
z1:{w:'_',t:'你作出了一個謹慎的結論。',end:true,sum:'<p>很多當代思想正處於這個位置：<b>羅爾斯</b>式的自由主義接受市場，卻要求制度令最弱勢者得益；<b>市場社會主義</b>保留價格機制，但由工人合作社擁有企業。你可以繼續追問：這些折衷方案能否同時回應「議價能力不對等」與「知識問題」？</p>'},
z2:{w:'hy',t:'謝謝。但我也提醒你：我從未說市場完美，只說沒有人能聰明到取代它。',end:true,sum:'<p>你接近<b>古典自由主義</b>。最強的理由：知識分散、價格的訊號功能、權力集中的危險。馬克思派最強的反駁：「自願交換」掩蓋了起點的不平等；生產資料的擁有權本身就是權力，不只是國家才會集中權力。</p>'},
z3:{w:'mx',t:'那麼你要面對的問題，就是我們今天沒有答完的問題：怎樣在改變擁有權的同時，不製造新的主人？',end:true,sum:'<p>你接近<b>社會主義</b>的立場。最強的理由：剝削與異化源於擁有權結構，福利只是事後補救。哈耶克派最強的反駁：沒有私有產權與市場價格，經濟計算與分散知識的問題怎樣解決？二十世紀的經驗又怎樣解釋？</p>'}}});
at('l10-4',4,'t10_marx');

/* 10-5 你來回答海因茲兩難 */
AN.t10_heinz=T({title:'你來回答：海因茲應該偷藥嗎？',boardTitle:'你的推理方式',you:'你（受訪者）',
intro:'根據柯爾伯格的訪問方式改編。訪問者關心的不是答案，而是你的理由。之後一位照護倫理學者（虛構角色）會加入討論。',
cast:{iv:{n:'訪問者',c:'#6a655b'},ce:{n:'照護倫理學者（虛構）',c:'#8a3f6b'}},start:'a',nodes:{
a:{w:'iv',t:'海因茲的妻子病危，藥劑師索價成本十倍，海因茲只籌到一半，藥劑師拒絕減價。他應該偷藥嗎？',choices:[
 {t:'應該。生命比財產重要。',go:'b1',b:[{id:'a',t:'答案：應該偷'},{id:'r',t:'理由：權衡原則（生命 > 財產）'}],tag:'good'},
 {t:'不應該。偷竊是違法的。',go:'b2',b:[{id:'a',t:'答案：不應偷'},{id:'r',t:'理由：守法'}],tag:'weak'},
 {t:'要看情況。他試過其他辦法嗎？',go:'b3',b:[{id:'a',t:'答案：先找其他辦法'},{id:'r',t:'理由：關係與溝通'}],tag:'bold'}]},
b1:{w:'iv',t:'如果病人不是他的妻子，而是一個陌生人呢？他仍然應該偷嗎？',choices:[
 {t:'仍然應該。每個人的生命都有同樣的價值。',go:'c1',b:[{id:'s',t:'近似柯爾伯格的「普遍原則」階段'}],tag:'good'},
 {t:'不一定。他對妻子有特別的責任，對陌生人沒有。',go:'c2',b:[{id:'s',t:'重視具體關係中的責任'}],tag:'bold'}]},
b2:{w:'iv',t:'為甚麼法律這麼重要？如果人人都可以自行決定哪條法律可以不守，會怎樣？',choices:[
 {t:'社會秩序會崩潰，法律保護我們所有人。',go:'c3',b:[{id:'s',t:'近似「維護社會秩序」階段'}],tag:'good'},
 {t:'因為他會被抓去坐牢。',go:'c4',b:[{id:'s',t:'近似「避免懲罰」階段'}],tag:'weak'}]},
c4:{w:'iv',t:'假設保證不會被抓呢？',choices:[{t:'那……還是不應該，因為偷竊破壞了社會的信任。',go:'c3',b:[{id:'s',t:'由「避免懲罰」轉向「社會秩序」'}],tag:'good'},{t:'那就應該偷。',go:'b1',b:[{id:'a',t:'答案改為：應該偷'}],tag:'bold'}]},
c3:{w:'iv',t:'但如果法律令一個人白白死去，這條法律值得守嗎？',choices:[
 {t:'法律之上還有更根本的原則，例如生命的價值。',go:'c1',b:[{id:'s',t:'轉向「普遍原則」'}],tag:'good'},
 {t:'即使如此，也應該先改變法律，而不是違反它。',go:'d',tag:'bold'}]},
b3:{w:'iv',t:'假設他真的試過了：借錢、求情、找慈善機構，全都不成。',choices:[
 {t:'那就要想，偷了之後誰照顧妻子？如果他坐牢，她可能更糟。',go:'c2',b:[{id:'s',t:'關心後果與關係網絡'}],tag:'good'},
 {t:'那就應該偷，生命最重要。',go:'b1',b:[{id:'r2',t:'轉向：權衡原則'}],tag:'bold'}]},
c1:{w:'iv',t:'在柯爾伯格的量表上，以普遍原則推理，會被評為最高的階段。',next:'d'},
c2:{w:'iv',t:'在柯爾伯格的量表上，以人際關係和照顧推理，會被評為較低的階段。',next:'d'},
d:{w:'ce',t:'讓我插一句。吉利根認為，以照顧與關係推理，不是「較不成熟」，而是另一種道德聲音：它看見的是一個人際網絡，而不是一道權衡權利的數學題。你覺得呢？',choices:[
 {t:'同意。兩種思考方式各有所見，不應排高低。',go:'z1',tag:'good'},
 {t:'不同意。普遍原則才能公平對待陌生人。',go:'z2',tag:'bold'},
 {t:'這是不是在說女性天生較重照顧？我不太舒服。',go:'z3',tag:'bold'}]},
z1:{w:'ce',t:'很多人最後都會這樣想：公正與照顧，也許是道德的兩隻眼睛。',end:true,sum:'<p>你接受了照護倫理的核心主張。但批評者會問：如果兩種聲音衝突（例如照顧自己的孩子 vs 公平對待所有孩子），怎樣取捨？只說「各有所見」還不夠。</p>'},
z2:{w:'ce',t:'這是很有力的回應：只重關係，可能令人偏私。不過，照護倫理者會說，普遍原則也要由一個個具體的關懷開始學習。',end:true,sum:'<p>你站在<b>公正倫理</b>一邊（康德、羅爾斯的傳統）。最強的理由：只有普遍原則才能保護與我們沒有關係的陌生人。照護倫理最強的回應：抽象原則忽略了人是互相依賴的，而且誰去做照顧工作，本身就是一個公平問題。</p>'},
z3:{w:'ce',t:'你點出了女性主義內部最重要的批評之一。吉利根後來強調，兩種聲音男女都有；後來的研究也發現，男女在柯爾伯格量表上的差異很小。',end:true,sum:'<p>你提出了對照護倫理的<b>本質主義批評</b>：把照顧與女性連結，可能強化刻板印象。支持者回應：重點不在性別，而在於照顧工作長期被低估。這個爭論至今仍在女性主義哲學中進行。</p>'}}});
at('l10-5',3,'t10_heinz');

/* 11-1 1917 年的評審 */
AN.t10_fountain=T({title:'1917 年紐約：你是展覽委員，要不要展出這個小便斗？',boardTitle:'你的藝術定義',you:'你（展覽委員）',
intro:'改編情境：一件署名「R. Mutt」的小便斗被提交到展覽。幾位哲學家（跨越時代，虛構同場）向你提問。他們的說法是根據其理論改寫。',
cast:{to:{n:'托爾斯泰',id:'tolstoy'},be:{n:'貝爾',id:'bell'},da:{n:'丹托',id:'danto'}},start:'a',nodes:{
a:{w:'_',t:'一個工廠製造的白色小便斗平放在桌上，上面寫著「R. Mutt 1917」。',choices:[
 {t:'這不是藝術，只是一件現成的工業製品。',go:'b1',b:[{id:'d',t:'判斷：不是藝術'}],tag:'good'},
 {t:'既然展覽說繳費就能參展，就應該展出。',go:'b2',b:[{id:'d',t:'判斷：按規則展出'}],tag:'bold'},
 {t:'也許它是藝術，我想先聽聽理由。',go:'b3',tag:'good'}]},
b1:{w:'da',t:'你說它是「現成的製品」，所以不是藝術。那麼請想像，五十年後有人用木頭做了一個和超市紙箱一模一樣的盒子，放在畫廊。你憑眼睛能分辨嗎？',choices:[
 {t:'不能。但我會說那也不是藝術。',go:'c1',tag:'bold'},
 {t:'不能……所以「是不是藝術」不能單靠看。',go:'c2',b:[{id:'k',t:'藝術身分不在肉眼可見的性質',s:'good'}],tag:'good'}]},
b2:{w:'be',t:'規則容許它參展，不代表它是藝術。對我來說，問題只有一個：它的線條、形狀與色彩，能否激起審美情感？',choices:[
 {t:'它的曲線其實挺優雅的。',go:'c3',b:[{id:'d2',t:'形式論：它有「有意味的形式」？'}],tag:'bold'},
 {t:'不能。它很普通。',go:'c4',tag:'good'}]},
b3:{w:'to',t:'我先說。藝術是藝術家把自己真誠體驗過的情感，傳達給別人，令別人也感受到。這個小便斗傳達了甚麼情感？',choices:[
 {t:'好像沒有，至少不是真誠的個人情感。',go:'c4',b:[{id:'d3',t:'表現論：不是藝術',s:'broken'}],tag:'good'},
 {t:'也許是對藝術界的嘲諷和挑戰？',go:'c2',b:[{id:'k',t:'它在「說」某種關於藝術的話'}],tag:'bold'}]},
c3:{w:'be',t:'也許。但如果它的價值在於曲線，那麼浴室裏每一個同款小便斗都同樣是藝術。你願意接受嗎？',choices:[{t:'不願意。那麼形式不足以決定它是藝術。',go:'c2',b:[{id:'d2',s:'broken',why:'同款物件形式相同，形式論無法區分'}],tag:'good'},{t:'願意，美就是美。',go:'z2',tag:'bold'}]},
c4:{w:'to',t:'那就對了。藝術要感染人，而不是故作驚人。',choices:[{t:'但如果它能令人重新思考「藝術是甚麼」呢？',go:'c2',tag:'bold'},{t:'我同意，不展出。',go:'z1',b:[{id:'d',t:'判斷：不展出'}],tag:'good'}]},
c1:{w:'da',t:'那你就要說明，二十世紀許多被博物館收藏的作品為何都不是藝術。這是一個代價很大的立場。',choices:[{t:'我願意付這代價。藝術需要技藝與美。',go:'z1',tag:'bold'},{t:'好吧，那我想聽聽你的看法。',go:'c2',tag:'good'}]},
c2:{w:'da',t:'看見某物是藝術，需要眼睛看不見的東西：一種藝術理論的氛圍，一段藝術史。這件作品的意義，正是在問「藝術是甚麼」。脫離藝術界，它只是小便斗；在藝術界中，它是一個論證。',b:[{id:'k',t:'丹托：藝術界賦予意義',s:'good'}],choices:[
 {t:'那麼由誰決定它屬於藝術界？',go:'d1',tag:'good'},
 {t:'所以我們應該展出它。',go:'z3',tag:'bold'}]},
d1:{w:'da',t:'後來迪基說：由代表藝術界的人授予它「供人欣賞的候選者」身分。但批評者會說，這有循環之嫌，而且像是權力而非理由。我自己更強調理論與歷史，而不只是授予的行為。',next:'d2'},
d2:{w:'_',t:'你要投票了。',choices:[{t:'展出它，並附上說明，讓觀眾自己判斷。',go:'z3',tag:'good'},{t:'不展出，藝術不能淪為一個姿態。',go:'z1',tag:'bold'}]},
z1:{w:'_',t:'你投了反對票。歷史上，那一年的展覽確實沒有展出它。',end:true,sum:'<p>你的判斷與模仿論、表現論或形式論一致，也與 1917 年展覽的實際結果一致。最強的理由：藝術應有技藝、情感或美，否則「藝術」一詞會失去意義。最強的反駁：丹托的「看起來一樣」問題，以及《泉》後來對整個藝術史的巨大影響。</p>'},
z2:{w:'be',t:'那麼你比我更徹底了：連浴室也成了畫廊。',end:true,sum:'<p>你把形式論推到盡頭：凡有美的形式就是藝術。這立場一致，但代價是無法分辨藝術品與一般美好的物件，也無法說明《泉》與浴室裏同款小便斗的分別。</p>'},
z3:{w:'da',t:'你作了一個在 1917 年很少人會作的決定。今天，它被許多人視為二十世紀最有影響的藝術品之一。',end:true,sum:'<p>你接受了丹托／迪基一路的看法：藝術身分取決於作品與藝術界的關係。最強的理由：只有這樣才能解釋看起來一樣的物件為何地位不同。最強的批評：循環、任意，以及把藝術交給一個圈子決定的精英主義。</p>'}}});
at('l11-1',3,'t10_fountain');

/* 11-2 品味無可爭辯？ */
AN.t10_taste=T({title:'品味無可爭辯？你與休謨、康德的對話',boardTitle:'你的立場',you:'你',
intro:'改編對話：你認為審美只是個人喜好。休謨和康德（改編角色）各自用自己的理論回應你。休謨的故事出自〈論品味的標準〉。',
cast:{hu:{n:'休謨',id:'hume'},ka:{n:'康德',id:'kant'}},start:'a',nodes:{
a:{w:'hu',t:'你說品味無可爭辯。那麼如果有人說，一首隨口哼的打油詩和莎士比亞的十四行詩一樣好，你會同意嗎？',choices:[
 {t:'同意，喜歡哪首是個人的事。',go:'b1',b:[{id:'p',t:'立場：審美完全主觀'}],tag:'bold'},
 {t:'總覺得不對，但說不出為甚麼。',go:'b2',b:[{id:'p',t:'立場：好像有標準，但不知從何而來'}],tag:'good'}]},
b1:{w:'hu',t:'那就像說一個小土丘和一座高山一樣高。我同意美在心中，不在事物本身；但心靈的反應有共同的結構，正如健康的舌頭與生病的舌頭，嚐出的味道不同。',choices:[
 {t:'可是誰的舌頭才算「健康」？',go:'c1',tag:'good'},
 {t:'舉個例子吧。',go:'c2',tag:'good'}]},
b2:{w:'hu',t:'那讓我說一個故事。',next:'c2'},
c2:{w:'hu',t:'桑丘的兩位親戚被請去品酒。一位說酒很好，只是有一點皮革味；另一位說有一點鐵味。眾人取笑他們。結果酒桶倒空，桶底有一條繫著皮帶的舊鑰匙。',b:[{id:'k1',t:'細膩情感：察覺一般人察覺不到的細節',s:'good'}],choices:[
 {t:'所以有些人的感受確實比較準確。',go:'c3',tag:'good'},
 {t:'酒有鑰匙可以證明，但詩呢？沒有桶底的鑰匙。',go:'c1',tag:'bold'}]},
c1:{w:'hu',t:'好問題。我的答案是：真正的評論者要有健全理智、細膩情感，經過練習與比較，並清除偏見。這些大多可以獨立檢驗。而且，荷馬兩千年後仍受讚賞：時間就是另一種「桶底的鑰匙」。',b:[{id:'k2',t:'休謨：理想評論者的五種特質＋時間的考驗'}],choices:[
 {t:'但這是否循環：好作品由好評論者定，好評論者又由好作品定？',go:'d1',tag:'bold'},
 {t:'這說服了我：品味有標準，只是很難達到。',go:'z1',b:[{id:'p',t:'立場改為：品味有標準（休謨）'}],tag:'good'}]},
c3:{w:'ka',t:'容我補充。我們說「這朵花很美」時，並不只是說「我喜歡」，而是期望每個人都同意，就好像美是花的性質。說「這杯茶好喝」卻沒有這種要求。',b:[{id:'k3',t:'康德：美的判斷要求普遍同意'}],choices:[
 {t:'可是你能證明它美嗎？',go:'d2',tag:'good'},
 {t:'這只是我們說話的習慣，不代表真有標準。',go:'d1',tag:'bold'}]},
d2:{w:'ka',t:'不能。沒有任何規則或概念能證明一朵花美。我只能請你自己去看。審美判斷是主觀的，卻帶著普遍的要求：這正是它奇特的地方。',next:'e'},
d1:{w:'_',t:'一位二十世紀的社會學家可能會加入：所謂「高雅品味」與教育和家庭背景高度相關，品味常常是階級的標記。',b:[{id:'k4',t:'批評：品味與階級（布迪厄）'}],next:'e'},
e:{w:'hu',t:'那麼，你現在怎樣看？',choices:[
 {t:'品味有標準，但標準來自人性的共同結構與長期的考驗。',go:'z1',tag:'good'},
 {t:'審美判斷要求別人同意，但不能證明：我站在康德這邊。',go:'z2',tag:'good'},
 {t:'我仍然認為品味只是喜好，所謂標準反映的是社會權力。',go:'z3',tag:'bold'}]},
z1:{w:'hu',t:'那我們是同路人了。不過記住，年齡、氣質、文化帶來的某些偏好差異，是無可指責的。',end:true,sum:'<p>你接受了<b>休謨</b>的品味標準。最強的理由：它解釋了為何某些判斷顯然荒謬，以及經典為何經得起時間。最強的批評：循環問題，以及「理想評論者」是否只是某個文化圈子的投影。</p>'},
z2:{w:'ka',t:'這正是審美判斷的結構：它不能被證明，卻也不只是私人的喜好。',end:true,sum:'<p>你接受了<b>康德</b>的分析：美的判斷無概念而普遍、無利害。最強的理由：準確描述了我們爭論美時的實際狀態。最強的批評：「共通感」是否只是理想化的假設？不同文化的審美差異如何解釋？</p>'},
z3:{w:'hu',t:'你的懷疑值得認真對待。但我想請你自己檢驗一下：你是否也會說某部電影「拍得很爛」，而不只是「我不喜歡」？',end:true,sum:'<p>你堅持<b>主觀論</b>，並借用了社會學對品味的批判。最強的理由：品味確實與教育、階級相關。最強的反駁：相關性不等於沒有對錯（數學能力也與教育相關），而且主觀論者自己在日常生活中也很難不作審美評價。</p>'}}});
at('l11-2',1,'t10_taste');

/* 11-3 向庖丁請教 */
AN.t10_paoding=T({title:'向庖丁請教：技藝的最高境界',boardTitle:'你的領悟',you:'你（一位學藝的年輕人）',
intro:'改編自《莊子·養生主》「庖丁解牛」。庖丁所說「臣之所好者道也，進乎技矣」、「未嘗見全牛也」、「以神遇而不以目視」、「依乎天理」、「怵然為戒」等語出自原文，其餘對話為本站改編。',
cast:{pd:{n:'庖丁',c:'#7a5d3e'}},start:'a',nodes:{
a:{w:'pd',t:'你想學解牛？說說看，你覺得要學的是甚麼？',choices:[
 {t:'刀法和步驟。給我一套準確的規則，我就照做。',go:'b1',b:[{id:'v',t:'看法：技藝 = 規則與步驟'}],tag:'good'},
 {t:'力氣。牛那麼大，要夠力才劈得開。',go:'b2',b:[{id:'v',t:'看法：技藝 = 力量'}],tag:'weak'},
 {t:'我想學的不只是解牛，而是您那種從容。',go:'b3',b:[{id:'v',t:'看法：技藝通向更高的東西'}],tag:'bold'}]},
b2:{w:'pd',t:'一般的廚師一個月換一把刀，因為他用刀去砍骨頭。用力越大，刀壞得越快。我的刀用了十九年，仍像剛磨過一樣。',b:[{id:'v',s:'broken',why:'用力硬砍，刀反而易壞'}],next:'a2'},
a2:{w:'pd',t:'再想想？',choices:[{t:'那就是刀法和規則吧。',go:'b1',b:[{id:'v2',t:'看法：技藝 = 規則與步驟'}],tag:'good'},{t:'那是要找到不用硬砍的方法？',go:'c1',tag:'bold'}]},
b1:{w:'pd',t:'規則要學。我剛開始解牛時，眼中所見無非是一整頭牛。三年之後，就不再看見完整的牛了。',choices:[
 {t:'看不見完整的牛？那看見甚麼？',go:'c1',tag:'good'},
 {t:'三年太久了，有沒有捷徑？',go:'c2',tag:'weak'}]},
c2:{w:'pd',t:'沒有。手要記得，眼要熟悉，心要安定。捷徑令你的刀更快變鈍。',next:'c1'},
c1:{w:'pd',t:'看見它的結構：骨節之間的空隙，筋肉之間的紋理。現在，我以神遇而不以目視，依乎天理，順著牛本來的樣子下刀。刀刃沒有厚度，骨節卻有空隙，所以遊刃有餘。',b:[{id:'k1',t:'依乎天理：順應對象的自然結構',s:'good'}],choices:[
 {t:'所以規則最後要忘掉？',go:'d1',tag:'bold'},
 {t:'所以重點是對象本身的結構，而不是我的力量？',go:'d2',tag:'good'}]},
b3:{w:'pd',t:'從容？你看我解牛時從容，是因為臣之所好者道也，進乎技矣。但道不能離開技。不肯動刀的人，永遠見不到牛的紋理。',b:[{id:'k0',t:'道不離技：要先下苦功'}],next:'c1'},
d1:{w:'pd',t:'不是忘掉，而是融進手裏，不用再想。就像你寫字久了，不必再想每一筆怎樣寫。',b:[{id:'k2',t:'規則內化，不再刻意'}],next:'e'},
d2:{w:'pd',t:'對。順著它，而不是對抗它。',next:'e'},
e:{w:'pd',t:'但你別以為我現在甚麼都不費力。每遇到筋骨盤結的地方，我看到難以下手，就怵然為戒，目光集中，動作放慢。',b:[{id:'k3',t:'怵然為戒：最高的自由包含最高的專注',s:'good'}],choices:[
 {t:'原來最高的境界也要小心翼翼。',go:'z1',tag:'good'},
 {t:'這和我練琴、打球的經驗很像：熟練之後反而更專注。',go:'z2',tag:'good'},
 {t:'那「道」到底是甚麼？可以說清楚嗎？',go:'z3',tag:'bold'}]},
z1:{w:'pd',t:'所以我解完牛，提刀而立，躊躇滿志，然後把刀擦乾淨收好。',end:true,sum:'<p>你理解了「技進乎道」的兩面：技藝熟練到與對象的自然之理合一，自由而不費力；但遇到困難時仍然謹慎專注。文惠君聽後說「得養生焉」：莊子談的不只是技藝，也是如何在複雜世界中順應自然、保全生命。</p>'},
z2:{w:'pd',t:'解牛、彈琴、寫字，道理相通。',end:true,sum:'<p>你把庖丁的經驗連到自己的生活。現代心理學對「專家技能」與「心流」的研究，描述了類似的狀態：規則內化、注意力集中、行動流暢。但莊子的「道」不只是心理狀態，還包含對自然之理的順應，以及一種生命的態度。</p>'},
z3:{w:'pd',t:'說得清楚的，就不是我手裏的那個了。你回去拿起刀，三年之後再來問我。',end:true,sum:'<p>你問了一個哲學家會問的問題。莊子的態度是：道可以在實踐中體會，卻很難用語言完全說盡（亦見《莊子》中輪扁斲輪的故事）。批評者會說這把藝術神秘化；支持者會說，這正指出了技藝知識中「說不出來」的部分，即後來哲學家所說的「默會知識」。</p>'}}});
at('l11-3',4,'t10_paoding');
}
})();