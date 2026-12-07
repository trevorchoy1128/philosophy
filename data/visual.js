/* 哲學家示意頭像 + 課堂動畫 */
(function(){
/* ---------- avatars ----------
   [hair, beard, hairColour, robe, extra]
   Illustrations are stylised memory aids drawn from traditional iconography, not likenesses. */
const AV={
thales:['bald','full','grey','toga'],pythagoras:['turban','full','dark','toga'],heraclitus:['short','long','dark','toga'],parmenides:['curly','full','grey','toga'],
herodotus:['curly','full','dark','toga'],socrates:['bald','full','grey','toga','broad'],plato:['short','long','grey','toga'],aristotle:['short','short','dark','toga'],
epicurus:['curly','long','dark','toga'],augustine:['bald','short','grey','bishop'],anselm:['tonsure','none','grey','habit'],aquinas:['tonsure','none','dark','habit','broad'],
hobbes:['long','goatee','grey','coat'],descartes:['long','mustache','dark','coat'],elisabeth:['bun','none','dark','dress','female'],spinoza:['long','mustache','dark','coat'],
locke:['long','none','brown','coat'],berkeley:['wig','none','white','coat'],hume:['wig','none','white','coat','broad'],rousseau:['wig','none','white','coat'],
kant:['wig','none','white','coat','thin'],bentham:['long','none','white','coat'],hegel:['short','none','grey','coat'],mill:['bald','none','brown','coat'],
kierkegaard:['quiff','none','brown','coat','thin'],marx:['big','full','grey','coat'],nietzsche:['short','bigmus','brown','coat'],wittgenstein:['curly','none','dark','coat','thin'],
laozi:['bald','whitelong','white','robe'],confucius:['ru','long','grey','robe'],buddha:['ushnisha','none','dark','monk'],mozi:['band','short','dark','plain'],
gaozi:['ru','short','dark','robe'],mencius:['ru','long','dark','robe'],huishi:['ru','mustache','dark','robe'],zhuangzi:['topknot','long','dark','plain'],
xunzi:['ru','full','grey','robe'],hanfei:['ru','goatee','dark','robe','thin'],nagasena:['monk','none','dark','monk'],nagarjuna:['monk','none','dark','monk'],
huineng:['monk','none','dark','plain'],zhuxi:['futou','long','grey','robe'],luxiangshan:['futou','full','dark','robe'],wangyangming:['futou','goatee','dark','robe','thin'],
xiongshili:['short','short','grey','robe']
};
const HC={grey:'#8d8a84',dark:'#2b2622',white:'#e9e6df',brown:'#6b4a33'};
const RB={toga:['#efe9dc','#bfb6a3'],bishop:['#7a2b2b','#5a1e1e'],habit:['#6a5440','#4e3d2e'],coat:['#2f2c3a','#1f1d28'],dress:['#5b3a5e','#40284a'],robe:['#33465a','#24323f'],plain:['#7b6a52','#5d4f3c'],monk:['#c7742c','#9b5720']};
const SEALC=['#c2311d','#2f5d8a','#5b6b3a','#7a4b8c','#9a6b1f'];
function inner(id){
  const a=AV[id]||(window.AV_EXTRA||{})[id];const ink='#231f1a';
  if(!a)return null;
  const [hair,beard,hcN,robeN,ex]=a,hc=HC[hcN],[r1,r2]=RB[robeN];
  const rx=ex=='broad'?19:ex=='thin'?14.5:16.5,ry=19.5,cx=50,cy=45;
  let s='';
  // robe + neck
  s+=`<path d="M14,100 Q16,72 50,68 Q84,72 86,100Z" fill="${r1}" stroke="${ink}" stroke-width="1.2"/>`;
  if(robeN=='toga')s+=`<path d="M30,76 Q48,84 70,73" fill="none" stroke="${r2}" stroke-width="3"/>`;
  if(robeN=='coat')s+=`<path d="M43,70 L50,84 L57,70" fill="#f4f1ea" stroke="${ink}" stroke-width="1"/>`;
  if(robeN=='robe'||robeN=='plain')s+=`<path d="M38,70 L50,90 L62,70" fill="none" stroke="${r2}" stroke-width="3"/>`;
  if(robeN=='monk')s+=`<path d="M30,74 Q55,80 72,100" fill="none" stroke="${r2}" stroke-width="5"/>`;
  if(robeN=='habit')s+=`<path d="M32,72 Q50,64 68,72 L66,80 Q50,74 34,80Z" fill="${r2}"/>`;
  if(robeN=='bishop')s+=`<path d="M46,70 L46,100 M54,70 L54,100" stroke="#d9b45a" stroke-width="2"/>`;
  s+=`<rect x="44" y="58" width="12" height="12" fill="#e9c7a2"/>`;
  // back hair
  if(hair=='long')s+=`<path d="M${cx-rx-3},40 Q${cx-rx-6},70 ${cx-rx+2},72 L${cx+rx-2},72 Q${cx+rx+6},70 ${cx+rx+3},40 Q50,14 ${cx-rx-3},40Z" fill="${hc}"/>`;
  if(hair=='wig')s+=`<path d="M${cx-rx-5},36 Q${cx-rx-8},62 ${cx-rx-2},66 L${cx+rx+2},66 Q${cx+rx+8},62 ${cx+rx+5},36 Q50,16 ${cx-rx-5},36Z" fill="${hc}" stroke="#bdb8ad" stroke-width="1"/>`;
  if(hair=='bun')s+=`<circle cx="50" cy="22" r="8" fill="${hc}"/><path d="M${cx-rx-2},44 Q${cx-rx-4},62 ${cx-rx+3},60 L${cx+rx-3},60 Q${cx+rx+4},62 ${cx+rx+2},44Z" fill="${hc}"/>`;
  if(hair=='big')s+=`<path d="M${cx-rx-9},50 Q${cx-rx-12},18 50,16 Q${cx+rx+12},18 ${cx+rx+9},50 Q${cx+rx+6},62 ${cx+rx},58 L${cx-rx},58 Q${cx-rx-6},62 ${cx-rx-9},50Z" fill="${hc}"/>`;
  // ears + face
  s+=`<ellipse cx="${cx-rx}" cy="47" rx="3" ry="5" fill="#eccaa6" stroke="${ink}" stroke-width="1"/><ellipse cx="${cx+rx}" cy="47" rx="3" ry="5" fill="#eccaa6" stroke="${ink}" stroke-width="1"/>`;
  s+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#f1d4b5" stroke="${ink}" stroke-width="1.4"/>`;
  // beard (under features)
  const bc=beard=='whitelong'?'#efede8':hc;
  if(beard=='full')s+=`<path d="M${cx-rx+1},46 Q${cx-rx},70 50,74 Q${cx+rx},70 ${cx+rx-1},46 Q${cx+rx-4},58 50,57 Q${cx-rx+4},58 ${cx-rx+1},46Z" fill="${bc}"/>`;
  if(beard=='long'||beard=='whitelong')s+=`<path d="M${cx-rx+2},48 Q${cx-rx+2},72 50,88 Q${cx+rx-2},72 ${cx+rx-2},48 Q${cx+rx-5},58 50,57 Q${cx-rx+5},58 ${cx-rx+2},48Z" fill="${bc}"/>`;
  if(beard=='short')s+=`<path d="M${cx-rx+2},50 Q${cx-rx+3},64 50,66 Q${cx+rx-3},64 ${cx+rx-2},50 Q${cx+rx-6},60 50,59 Q${cx-rx+6},60 ${cx-rx+2},50Z" fill="${bc}" opacity=".9"/>`;
  if(beard=='goatee')s+=`<path d="M45,58 Q50,72 55,58Z" fill="${bc}"/>`;
  // eyes, brows, nose, mouth
  const eb=ex=='female'?'#3a2a20':ink;
  s+=`<circle cx="${cx-6}" cy="43" r="1.7" fill="${ink}"/><circle cx="${cx+6}" cy="43" r="1.7" fill="${ink}"/>`;
  s+=`<path d="M${cx-10},38.5 Q${cx-6},36.5 ${cx-2.5},38.5 M${cx+2.5},38.5 Q${cx+6},36.5 ${cx+10},38.5" stroke="${beard=='whitelong'?'#bcb8b0':eb}" stroke-width="1.4" fill="none"/>`;
  s+=ex=='broad'?`<path d="M48,45 Q46,51 50,52 Q54,51 52,45" fill="none" stroke="${ink}" stroke-width="1.1"/>`:`<path d="M50,44 Q48.5,50 51,50.5" fill="none" stroke="${ink}" stroke-width="1.1"/>`;
  if(beard=='mustache')s+=`<path d="M43,55 Q50,51 57,55" stroke="${hc}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  if(beard=='bigmus')s+=`<path d="M40,57 Q50,47 60,57 Q55,53 50,53 Q45,53 40,57Z" fill="${hc}"/>`;
  if(beard=='goatee')s+=`<path d="M44,54.5 Q50,51.5 56,54.5" stroke="${hc}" stroke-width="2" fill="none"/>`;
  if(!['full','long','whitelong','bigmus','mustache'].includes(beard))s+=`<path d="M46,56 Q50,58.5 54,56" stroke="${ex=='female'?'#a2443a':ink}" stroke-width="1.2" fill="none"/>`;
  // front hair / hats
  if(hair=='bald')s+=`<path d="M${cx-rx+1},40 Q${cx-rx-1},33 ${cx-rx+5},30 M${cx+rx-1},40 Q${cx+rx+1},33 ${cx+rx-5},30" stroke="${hc}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  if(hair=='tonsure')s+=`<path d="M${cx-rx},38 Q50,22 ${cx+rx},38 Q${cx+rx-3},31 50,30 Q${cx-rx+3},31 ${cx-rx},38Z" fill="${hc}"/>`;
  if(hair=='short'||hair=='long'||hair=='bun')s+=`<path d="M${cx-rx},40 Q${cx-rx},24 50,24 Q${cx+rx},24 ${cx+rx},40 Q${cx+rx-3},31 ${cx+4},31 Q${cx-6},30 ${cx-rx},40Z" fill="${hc}"/>`;
  if(hair=='curly'){for(let i=0;i<7;i++){const t=Math.PI*(1-i/6);s+=`<circle cx="${50+Math.cos(t)*(rx-1)}" cy="${33-Math.sin(t)*9}" r="5.2" fill="${hc}"/>`}}
  if(hair=='quiff')s+=`<path d="M${cx-rx},40 Q${cx-rx-2},18 ${cx+4},16 Q${cx+rx+3},20 ${cx+rx},40 Q${cx+rx-3},30 50,30 Q${cx-rx+3},31 ${cx-rx},40Z" fill="${hc}"/>`;
  if(hair=='wig')s+=`<path d="M${cx-rx-1},38 Q50,20 ${cx+rx+1},38 Q${cx+rx-4},30 50,30 Q${cx-rx+4},30 ${cx-rx-1},38Z" fill="${hc}" stroke="#bdb8ad" stroke-width="1"/><circle cx="${cx-rx-4}" cy="50" r="4" fill="${hc}" stroke="#bdb8ad"/><circle cx="${cx+rx+4}" cy="50" r="4" fill="${hc}" stroke="#bdb8ad"/>`;
  if(hair=='big')s+=`<path d="M${cx-rx},40 Q50,26 ${cx+rx},40 Q${cx+rx-2},28 50,27 Q${cx-rx+2},28 ${cx-rx},40Z" fill="${hc}"/>`;
  if(hair=='turban')s+=`<path d="M${cx-rx-2},36 Q50,8 ${cx+rx+2},36 Q50,28 ${cx-rx-2},36Z" fill="#e9e3d4" stroke="${ink}" stroke-width="1.1"/>`;
  if(hair=='ru')s+=`<path d="M${cx-rx+1},34 Q50,26 ${cx+rx-1},34 L${cx+rx-3},24 Q50,14 ${cx-rx+3},24Z" fill="#1d1a17"/><rect x="47" y="12" width="6" height="12" rx="2" fill="#1d1a17"/><path d="M${cx-rx},40 Q${cx-rx},33 ${cx-rx+4},33 M${cx+rx},40 Q${cx+rx},33 ${cx+rx-4},33" stroke="${hc}" stroke-width="2.5"/>`;
  if(hair=='futou')s+=`<path d="M${cx-rx+1},35 Q50,27 ${cx+rx-1},35 L${cx+rx-2},22 Q50,13 ${cx-rx+2},22Z" fill="#1d1a17"/><path d="M${cx-rx+2},29 L${cx-rx-14},26 M${cx+rx-2},29 L${cx+rx+14},26" stroke="#1d1a17" stroke-width="2.6" stroke-linecap="round"/>`;
  if(hair=='band')s+=`<path d="M${cx-rx},38 Q${cx-rx},24 50,24 Q${cx+rx},24 ${cx+rx},38Z" fill="${hc}"/><path d="M${cx-rx},35 Q50,30 ${cx+rx},35" stroke="#7a3a2a" stroke-width="3.2" fill="none"/>`;
  if(hair=='topknot')s+=`<path d="M${cx-rx},40 Q${cx-rx},24 50,24 Q${cx+rx},24 ${cx+rx},40 Q50,30 ${cx-rx},40Z" fill="${hc}"/><circle cx="50" cy="20" r="6" fill="${hc}"/><rect x="40" y="19" width="20" height="2.2" fill="#8a6a3a"/>`;
  if(hair=='ushnisha'){s+=`<path d="M${cx-rx},40 Q${cx-rx},23 50,23 Q${cx+rx},23 ${cx+rx},40 Q50,32 ${cx-rx},40Z" fill="#26324a"/><circle cx="50" cy="20" r="7" fill="#26324a"/>`;for(let i=0;i<6;i++)s+=`<circle cx="${38+i*4.8}" cy="${30-Math.sin(i/5*Math.PI)*4}" r="1.2" fill="#55658a"/>`;s+=`<circle cx="50" cy="38" r="1.3" fill="#c2311d"/>`}
  if(hair=='monk')s+=`<path d="M${cx-rx+3},32 Q50,25 ${cx+rx-3},32" stroke="#e5bf98" stroke-width="2" fill="none"/>`;
  return s;}
function avatar(p,size,cls){
  if(!p)return'';const k=Math.abs([...p.id].reduce((a,c)=>a*31+c.charCodeAt(0),7))%SEALC.length;
  const bg=p.r=='e'?'#e3e9e2':'#ece5d6';
  const i=inner(p.id);
  if(i)return `<svg class="av ${cls||''}" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${p.n}示意頭像"><clipPath id="c-${p.id}-${size}"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#c-${p.id}-${size})"><rect width="100" height="100" fill="${bg}"/>${i}</g></svg>`;
  return `<svg class="av seal ${cls||''}" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${p.n}印章標記"><circle cx="50" cy="50" r="50" fill="${SEALC[k]}"/><rect x="22" y="22" width="56" height="56" rx="6" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/><text x="50" y="${p.n.length>2?60:64}" text-anchor="middle" font-size="${p.n.length>2?30:38}" font-weight="900" fill="#fff" font-family="Noto Serif TC,serif">${p.n[0]}</text></svg>`;}
window.AVATAR=avatar;window.AVATAR_INNER=inner;

/* ---------- animation shell ---------- */
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function stepper(el,title,steps,render){
  let i=0;
  el.innerHTML=`<div class="an-h"><b>動畫</b><span>${title}</span></div><div class="an-stage"></div><div class="an-cap" aria-live="polite"></div>
  <div class="an-ctl"><button class="an-b" data-d="-1" aria-label="上一步">← 上一步</button><div class="an-dots">${steps.map((s,j)=>`<button data-j="${j}" aria-label="第 ${j+1} 步：${s.t}"></button>`).join('')}</div><button class="an-b p" data-d="1">下一步 →</button></div>`;
  const stage=el.querySelector('.an-stage'),cap=el.querySelector('.an-cap');
  const go=j=>{i=Math.max(0,Math.min(steps.length-1,j));const s=steps[i];
    cap.innerHTML=`<span class="an-n">第 ${i+1} / ${steps.length} 步</span><h4>${s.t}</h4><p>${s.d}</p>${s.m?`<p class="an-m"><b>象徵</b>${s.m}</p>`:''}`;
    el.querySelectorAll('.an-dots button').forEach((b,j)=>b.classList.toggle('on',j==i));
    el.querySelector('[data-d="-1"]').disabled=i==0;const nx=el.querySelector('[data-d="1"]');nx.textContent=i==steps.length-1?'重新開始 ↺':'下一步 →';
    render(stage,i);};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d){const d=+b.dataset.d;go(d>0&&i==steps.length-1?0:i+d)}else if(b.dataset.j)go(+b.dataset.j)});
  el.tabIndex=0;el.addEventListener('keydown',e=>{if(e.target.tagName=='BUTTON'&&e.key!='ArrowLeft'&&e.key!='ArrowRight')return;if(e.key=='ArrowRight'){e.preventDefault();go(i+1)}if(e.key=='ArrowLeft'){e.preventDefault();go(i-1)}});
  return go;}

/* ---------- 1. 洞穴寓言（鏡頭版） ---------- */
const WAY=[[620,650],[672,650],[1050,650],[1110,560],[1040,470],[1130,380],[1178,302],[1252,316],[1418,322],[1352,318]];
const CAVE=[
{t:'牆上的影子',cam:[0,170,980,514],w:1,pose:'sit',d:'囚徒自小被鎖在洞穴深處，頸和腳都被綁住，只能望著前方的洞壁。身後高處燒著一堆火，火與囚徒之間有一道矮牆，有人在牆後舉著各種器物走過，像木偶戲的屏風。囚徒一生只見過牆上的影子，連自己和同伴，也只見過影子。',m:'未經反省的意見、感官印象、別人告訴我們的說法。囚徒甚至會比賽誰最會預測下一個影子：這就是他們的「知識」。'},
{t:'鬆綁、轉身',cam:[420,330,780,409],w:1,pose:'shade',d:'一個囚徒被鬆綁，被迫站起來、轉身、望向火光。眼睛刺痛，他看不清那些器物。有人告訴他：你以前看見的都是虛幻，這些才更接近真實。他卻覺得牆上的影子比眼前的東西更清楚。',m:'反省的開始：第一次發現影子原來有來源。真理起初令人不舒服，人會本能地想轉回頭。'},
{t:'走上崎嶇陡峭的路',cam:[700,190,780,409],w:4,pose:'walk',d:'他被硬拉著，沿著崎嶇陡峭的路往上走，一直被拖到陽光底下。這個過程痛苦而緩慢，他會抗拒、會憤怒。',m:'教育是整個靈魂的「轉向」，不是把知識倒進空瓶。沒有人能一步登天。'},
{t:'先看影子與水中倒影',cam:[1120,196,420,220],w:7,pose:'down',glare:1,d:'剛到洞外，耀眼的陽光令他甚麼都看不見。他要慢慢適應：最容易看的，是影子和水中的倒影。',m:'在柏拉圖的「線喻」中，這一層對應數學推理：仍然借助圖像（例如畫出來的圓），但已經指向不可見的真理。'},
{t:'再看實物，晚上看星月',cam:[1080,70,520,273],w:8,pose:'up',night:1,d:'然後他能看清事物本身。到了晚上，他抬頭看星星和月亮的光，這比在白天直視太陽容易。',m:'由圖像走向事物本身：開始直接把握理型，例如「圓本身」、「正義本身」。'},
{t:'最後直視太陽',cam:[1040,36,560,294],w:9,pose:'shade',sun:1,d:'最後，他能直接觀看太陽本身，並且明白：正是太陽帶來四季和歲月，主宰可見世界的一切，某程度上也是他們以前在洞中所見一切的原因。',m:'太陽象徵「善的理型」：它令其他理型可以被認識，就像太陽令萬物可以被看見，也令萬物生長。'},
{t:'回到洞穴',cam:[360,410,660,346],w:1,pose:'reach',back:1,d:'他憐憫昔日的同伴，回到洞中。可是剛從陽光下回來，眼睛一時不習慣黑暗，辨認影子反而不如別人。同伴嘲笑他，說上去一趟把眼睛弄壞了，根本不值得往上走；誰再想帶他們出去，抓得到就殺了他。',m:'哲學家的處境：既是解放者，也被誤解。柏拉圖在暗指他的老師蘇格拉底被雅典處死。'}];
function heroSVG(){return `<g class="h-legs"><g class="h-l1"><path d="M-5,-34 L-8,-2" stroke="#d9cfb8" stroke-width="7" stroke-linecap="round"/><path d="M-8,-2 l-6,2" stroke="#6b4a33" stroke-width="5" stroke-linecap="round"/></g><g class="h-l2"><path d="M5,-34 L8,-2" stroke="#cfc4ab" stroke-width="7" stroke-linecap="round"/><path d="M8,-2 l7,2" stroke="#6b4a33" stroke-width="5" stroke-linecap="round"/></g></g>
 <path d="M-13,-74 Q0,-80 13,-74 L16,-30 Q0,-24 -16,-30Z" fill="#efe8d8" stroke="#8a7f69" stroke-width="1.5"/><path d="M-15,-44 L15,-44" stroke="#8a5a2c" stroke-width="3"/><path d="M-12,-74 L8,-40" stroke="#d4c9b1" stroke-width="3"/>
 <g class="h-arm-b"><path d="M-11,-70 Q-18,-56 -16,-42" stroke="#e6c6a0" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>
 <g class="h-head"><circle cx="0" cy="-90" r="12" fill="#f0d2b0" stroke="#6b5a45" stroke-width="1.4"/><path d="M-12,-92 Q-12,-104 0,-104 Q12,-104 12,-94 Q6,-99 -2,-98 Q-8,-97 -12,-92Z" fill="#4a3a2c"/><circle cx="6" cy="-91" r="1.6" fill="#2b2420"/><path d="M11,-88 l3,2 l-3,1" fill="#e6c09a" stroke="#6b5a45" stroke-width="1"/><path d="M-8,-80 Q0,-74 9,-80 Q4,-72 -3,-73Z" fill="#5a4636"/></g>
 <g class="h-arm" data-p="down"><path d="M11,-70 Q16,-56 15,-42" stroke="#f0d2b0" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>
 <g class="h-arm" data-p="shade"><path d="M11,-70 Q22,-82 10,-96" stroke="#f0d2b0" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>
 <g class="h-arm" data-p="reach"><path d="M11,-70 Q26,-66 38,-70" stroke="#f0d2b0" stroke-width="5.5" fill="none" stroke-linecap="round"/><circle cx="40" cy="-70" r="3.4" fill="#f0d2b0"/></g>`}
function prisoner(x,id){return `<g class="pr" id="${id}" transform="translate(${x},650)">
 <path d="M-4,-8 L-48,-6 L-50,0 L-2,0Z" fill="#241d16"/><circle cx="-50" cy="-3" r="5" fill="#241d16"/>
 <path d="M-14,-62 Q-2,-66 10,-58 L14,-6 L-16,-6Z" fill="#241d16"/>
 <path d="M-12,-50 Q-30,-38 -36,-24" stroke="#241d16" stroke-width="6" fill="none" stroke-linecap="round"/>
 <g class="pr-head"><circle cx="-6" cy="-74" r="11" fill="#241d16"/><path d="M-17,-76 Q-6,-90 6,-78" fill="#1a140f"/></g>
 <rect x="-34" y="-62" width="56" height="7" rx="2" fill="#5b4632" stroke="#2b2118"/><circle cx="-28" cy="-58.5" r="1.6" fill="#8a7c62"/><circle cx="16" cy="-58.5" r="1.6" fill="#8a7c62"/>
 <path d="M-46,-2 q6,8 12,4 q6,8 12,4 q6,8 12,4" stroke="#8a7c62" stroke-width="2.2" fill="none"/><rect x="-14" y="-6" width="4" height="12" fill="#5b4632"/></g>`}
function pupSVG(obj){return `<g><circle cx="0" cy="-96" r="10" fill="#1d1712"/><path d="M-12,-84 Q0,-90 12,-84 L14,-30 L-14,-30Z" fill="#1d1712"/><path d="M8,-80 Q20,-100 18,-122" stroke="#1d1712" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M18,-122 L18,-160" stroke="#5a4634" stroke-width="3"/><g transform="translate(18,-160)">${obj}</g></g>`}
const OBJ={vase:'<path d="M-10,0 Q-14,-14 -6,-22 L-6,-28 L6,-28 L6,-22 Q14,-14 10,0Z" fill="#7a5d3e"/><path d="M-8,-30 L8,-30" stroke="#7a5d3e" stroke-width="3"/>',
horse:'<path d="M-22,0 L-20,-14 Q-10,-20 6,-18 L14,-30 L20,-28 L18,-18 L22,-12 L16,-10 L14,0 L10,0 L10,-10 L-14,-10 L-16,0Z" fill="#7a5d3e"/>',
man:'<circle cx="0" cy="-30" r="6" fill="#7a5d3e"/><path d="M-7,-22 L7,-22 L6,-8 L4,0 L-4,0 L-6,-8Z" fill="#7a5d3e"/>',
tree:'<path d="M-2,0 L-2,-12 L2,-12 L2,0Z" fill="#7a5d3e"/><path d="M0,-34 L-14,-10 L14,-10Z" fill="#7a5d3e"/>'};
let tweenId=0;
function cave(el){
  let labels=false,cur=null,wayIdx=1,heroPos=[...WAY[1]];
  const go=stepper(el,'柏拉圖的洞穴寓言（《理想國》第七卷）',CAVE,(stage,i)=>{
    if(!stage.firstChild){
      const stars=Array.from({length:40},(_,k)=>{const x=1100+((k*97)%500),y=10+((k*53)%280);return `<circle cx="${x}" cy="${y}" r="${k%5?1.2:2}" fill="#fff" opacity="${.5+(k%3)*.2}"/>`}).join('');
      const motes=Array.from({length:16},(_,k)=>`<circle class="mote" style="animation-delay:${-k*.7}s;animation-duration:${8+k%5}s" cx="${880+((k*61)%260)}" cy="${380+((k*83)%240)}" r="${1+(k%3)*.6}" fill="#fff6dc"/>`).join('');
      stage.innerHTML=`<div class="cv-wrap"><svg viewBox="0 170 980 514" class="an-svg cv" role="img" aria-label="洞穴寓言動畫">
      <defs>
       <linearGradient id="cvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0e6"/><stop offset=".7" stop-color="#cfe3f2"/><stop offset="1" stop-color="#f8e7b6"/></linearGradient>
       <radialGradient id="cvSun"><stop offset="0" stop-color="#fffef2"/><stop offset=".25" stop-color="#fff0a8"/><stop offset=".6" stop-color="#ffd860" stop-opacity=".45"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
       <radialGradient id="cvFire" cx=".5" cy=".5"><stop offset="0" stop-color="#ffc35a" stop-opacity=".55"/><stop offset=".35" stop-color="#ff8a2a" stop-opacity=".22"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient>
       <radialGradient id="cvFireCore"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#ffb347"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
       <linearGradient id="cvRock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#231d17"/><stop offset="1" stop-color="#3a2f24"/></linearGradient>
       <linearGradient id="cvIn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d3227"/><stop offset=".7" stop-color="#2e261e"/><stop offset="1" stop-color="#3a2f25"/></linearGradient>
       <linearGradient id="cvRay" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".4"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient>
       <linearGradient id="cvPond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa2d4"/><stop offset="1" stop-color="#3f74a8"/></linearGradient>
       <clipPath id="cvPondClip"><ellipse cx="1300" cy="332" rx="62" ry="11"/></clipPath>
      </defs>
      <rect x="0" y="0" width="1600" height="840" fill="url(#cvSky)"/>
      <g class="cv-sun"><g class="cv-rays">${Array.from({length:16},(_,k)=>`<path d="M1500,90 L${1500+Math.cos(k/16*6.283)*150},${90+Math.sin(k/16*6.283)*150} L${1500+Math.cos((k+.35)/16*6.283)*150},${90+Math.sin((k+.35)/16*6.283)*150}Z" fill="#fff3b8" opacity=".35"/>`).join('')}</g><circle cx="1500" cy="90" r="120" fill="url(#cvSun)"/><circle cx="1500" cy="90" r="26" fill="#fffbe0"/></g>
      <path d="M1180,250 Q1260,200 1340,240 Q1420,190 1500,236 Q1560,210 1600,230 L1600,330 L1180,310Z" fill="#a8bccb" opacity=".7"/>
      <g class="cv-night"><rect x="1080" y="0" width="520" height="340" fill="#0d1631"/>${stars}<circle cx="1210" cy="110" r="16" fill="#f4f1e2"/><circle cx="1217" cy="105" r="14" fill="#0d1631"/></g>
      <path d="M0,0 H1120 C1150,80 1165,200 1178,302 Q1400,316 1600,330 V840 H0Z" fill="url(#cvRock)"/>
      <path d="M1178,302 Q1400,316 1600,330 L1600,342 Q1400,328 1180,314Z" fill="#5f8a3e"/>
      ${Array.from({length:30},(_,k)=>{const x=1185+k*14,y=303+(x-1178)*0.067;return `<path d="M${x},${y} l-2,-7 M${x},${y} l2,-8 M${x},${y} l5,-5" stroke="#4c7a32" stroke-width="1.6"/>`}).join('')}
      <g class="cv-tree"><path d="M1466,326 L1462,250 Q1466,236 1472,250 L1476,326Z" fill="#6b4a33"/><circle cx="1470" cy="226" r="34" fill="#4f7a39"/><circle cx="1446" cy="244" r="24" fill="#5c8a42"/><circle cx="1494" cy="244" r="24" fill="#456e32"/><circle cx="1470" cy="200" r="22" fill="#65954a"/></g>
      <ellipse cx="1300" cy="332" rx="62" ry="11" fill="url(#cvPond)"/>
      <g clip-path="url(#cvPondClip)"><g class="cv-ripple" opacity=".55"><circle cx="1290" cy="342" r="10" fill="#e6c9a6"/><path d="M1280,326 Q1300,320 1318,326" stroke="#e3f0fa" stroke-width="1.5" fill="none"/></g></g>
      <g class="cv-nightfg"><rect x="1178" y="160" width="422" height="200" fill="#0d1631"/></g>
      <path d="M20,170 Q300,96 700,126 Q960,146 1100,180 C1135,215 1152,262 1162,304 L1150,420 Q1140,560 1100,650 L20,660Z" fill="url(#cvIn)"/>
      <path d="M40,214 L430,200 L438,640 L40,646Z" fill="#4e4134"/>
      ${Array.from({length:14},(_,k)=>`<path d="M${60+(k*29)%360},${230+(k*67)%380} l${18+(k%4)*6},${(k%3)-1}" stroke="#5c4d3e" stroke-width="2"/>`).join('')}
      <path d="M20,650 L1110,650 L1110,840 L20,840Z" fill="#2a221b"/>
      <path class="cv-ledge" d="M1050,650 L1110,560 L1040,470 L1130,380 L1178,302" stroke="#5c4b39" stroke-width="16" fill="none" stroke-linejoin="round"/>
      <path d="M1050,650 L1110,560 L1040,470 L1130,380 L1178,302" stroke="#8e7a5c" stroke-width="2.5" stroke-dasharray="2 10" fill="none" stroke-linecap="round"/>
      <polygon class="cv-ray" points="1150,160 1178,302 920,650 720,650" fill="url(#cvRay)"/>
      ${motes}
      <g class="cv-shadow" fill="#1a140f" opacity=".82">
        <g class="sh sh1" transform="translate(110,600)"><path d="M0,0 L0,-150" stroke="#1a140f" stroke-width="5"/><g transform="translate(0,-150) scale(2)">${OBJ.vase}</g></g>
        <g class="sh sh2" transform="translate(210,600)"><path d="M0,0 L0,-140" stroke="#1a140f" stroke-width="5"/><g transform="translate(0,-140) scale(2)">${OBJ.horse}</g></g>
        <g class="sh sh3" transform="translate(300,600)"><path d="M0,0 L0,-160" stroke="#1a140f" stroke-width="5"/><g transform="translate(0,-160) scale(2)">${OBJ.man}</g></g>
        <g class="sh sh4" transform="translate(385,600)"><path d="M0,0 L0,-120" stroke="#1a140f" stroke-width="5"/><g transform="translate(0,-120) scale(2)">${OBJ.tree}</g></g>
        <circle cx="120" cy="602" r="17" opacity=".7"/><circle cx="190" cy="604" r="17" opacity=".7"/><circle cx="260" cy="602" r="17" opacity=".7"/>
      </g>
      <g class="pup p1" transform="translate(718,650)">${pupSVG(OBJ.vase)}</g><g class="pup p2" transform="translate(768,650)">${pupSVG(OBJ.horse)}</g><g class="pup p3" transform="translate(818,650)">${pupSVG(OBJ.man)}</g><g class="pup p4" transform="translate(866,650)">${pupSVG(OBJ.tree)}</g>
      <path d="M690,598 L910,598 L910,650 L690,650Z" fill="#3a2e22" stroke="#251d15" stroke-width="2"/>${Array.from({length:7},(_,k)=>`<path d="M${700+k*31},600 v48" stroke="#2c231a" stroke-width="2"/>`).join('')}
      <circle class="cv-glow" cx="985" cy="620" r="760" fill="url(#cvFire)"/>
      <g class="cv-fire"><path d="M950,650 L1020,640 M955,640 L1015,652" stroke="#4a3322" stroke-width="9" stroke-linecap="round"/><circle cx="985" cy="618" r="40" fill="url(#cvFireCore)"/>
       <path class="fl f1" d="M962,646 Q960,610 978,622 Q980,584 992,614 Q1004,596 1004,646Z" fill="#ff9a2e"/><path class="fl f2" d="M972,646 Q974,620 984,628 Q990,606 996,646Z" fill="#ffd36b"/></g>
      ${prisoner(500,'pr1')}${prisoner(560,'pr2')}${prisoner(620,'pr3')}
      <g class="cv-hero" transform="translate(672,650)"><g class="h-flip">${heroSVG()}</g></g>
      <g class="cv-bub"><g transform="translate(470,500)"><rect x="-70" y="-26" width="150" height="36" rx="18" fill="#f2eee4"/><path d="M-10,10 l8,12 l6,-12Z" fill="#f2eee4"/><text x="5" y="-2" text-anchor="middle" font-size="17" fill="#14120f" font-weight="700">他的眼睛壞了！</text></g>
        <g transform="translate(600,470)"><rect x="-82" y="-26" width="170" height="36" rx="18" fill="#f2eee4"/><path d="M-6,10 l6,12 l8,-12Z" fill="#f2eee4"/><text x="3" y="-2" text-anchor="middle" font-size="17" fill="#8f2a1c" font-weight="700">別想帶我們出去！</text></g></g>
      <g class="cv-lab" font-size="18" font-weight="700" fill="#fff" stroke="#14120f" stroke-width="4" paint-order="stroke">
        <text x="240" y="236" text-anchor="middle">洞壁上的影子</text><text x="560" y="690" text-anchor="middle">被鎖住的囚徒</text><text x="800" y="690" text-anchor="middle">矮牆</text><text x="800" y="420" text-anchor="middle">舉著器物走過的人</text><text x="985" y="560" text-anchor="middle">火</text><text x="1210" y="470">崎嶇的路</text><text x="1160" y="150" text-anchor="end">洞口</text><text x="1300" y="365" text-anchor="middle">水中倒影</text><text class="lab-sun" x="1400" y="96" text-anchor="middle">太陽</text></g>
      <rect class="cv-flash" x="0" y="0" width="1600" height="840" fill="#fffbe8" opacity="0" pointer-events="none"/>
      </svg><button class="cv-lbtn" aria-pressed="false">顯示標籤</button></div>`;
      const lb=stage.querySelector('.cv-lbtn');lb.addEventListener('click',e=>{e.stopPropagation();labels=!labels;lb.setAttribute('aria-pressed',labels);lb.textContent=labels?'隱藏標籤':'顯示標籤';stage.querySelector('svg').classList.toggle('labels',labels)});
    }
    const sv=stage.querySelector('svg'),s=CAVE[i],R=reduce();
    sv.classList.toggle('st0',i==0);sv.classList.toggle('night',!!s.night);sv.classList.toggle('sunup',!!s.sun);sv.classList.toggle('back',!!s.back);sv.classList.toggle('outside',i>=3&&i<=5);
    sv.querySelector('#pr3').style.opacity=i==0?1:0;
    const hero=sv.querySelector('.cv-hero');hero.style.opacity=i==0?0:1;
    hero.querySelectorAll('.h-arm').forEach(a=>a.style.display=(a.dataset.p==(s.pose=='walk'||s.pose=='sit'||s.pose=='down'||s.pose=='up'?'down':s.pose))?'':'none');
    hero.querySelector('.h-head').setAttribute('transform',s.pose=='down'?'rotate(22 0 -90)':s.pose=='up'||s.sun?'rotate(-24 0 -90)':'');
    // camera
    const from=cur||s.cam,to=s.cam,id=++tweenId,t0=performance.now(),dur=R||!cur?0:1500;cur=to;
    const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    // hero path
    const a=wayIdx,b=s.w;let pts=[];if(a<=b)for(let k=a;k<=b;k++)pts.push(WAY[k]);else for(let k=a;k>=b;k--)pts.push(WAY[k]);
    if(i==0){pts=[WAY[1]]}
    pts[0]=heroPos.slice();
    const segs=[];let tot=0;for(let k=1;k<pts.length;k++){const L=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);segs.push(L);tot+=L}
    const hdur=R?0:Math.min(2600,Math.max(400,tot*3.2));wayIdx=b;
    const flip=hero.querySelector('.h-flip');
    if(s.glare&&!R){const f=sv.querySelector('.cv-flash');f.style.transition='none';f.style.opacity=0;setTimeout(()=>{f.style.transition='opacity .25s';f.style.opacity=.9;setTimeout(()=>{f.style.transition='opacity 1.8s';f.style.opacity=0},280)},Math.max(0,hdur-200))}
    hero.classList.toggle('walking',tot>1&&!R);
    const step=now=>{if(id!==tweenId)return;
      const tc=dur?Math.min(1,(now-t0)/dur):1,e=ease(tc);
      sv.setAttribute('viewBox',from.map((v,k)=>v+(to[k]-v)*e).join(' '));
      const th=hdur?Math.min(1,(now-t0)/hdur):1;let d=th*tot,k=0;while(k<segs.length&&d>segs[k]){d-=segs[k];k++}
      let x,y,dir;if(k>=segs.length||!segs.length){[x,y]=pts[pts.length-1];dir=s.back?-1:(pts.length>1?Math.sign(pts[pts.length-1][0]-pts[pts.length-2][0])||1:1)}
      else{const A=pts[k],B=pts[k+1],u=segs[k]?d/segs[k]:0;x=A[0]+(B[0]-A[0])*u;y=A[1]+(B[1]-A[1])*u;dir=Math.sign(B[0]-A[0])||1}
      heroPos=[x,y];hero.setAttribute('transform',`translate(${x},${y})`);flip.setAttribute('transform',`scale(${dir},1)`);
      if(tc<1||th<1)requestAnimationFrame(step);else hero.classList.remove('walking');};
    requestAnimationFrame(step);
  });go(0);}

/* ---------- 2. 四種條件推理（可能情況篩選） ---------- */
const COND={
mp:{n:'肯定前件',p2:'下雨了。（P）',c:'所以地面會濕。（Q）',keep:'P',want:'Q',ok:1,w:'篩選後剩下的情況全部在 P 圈內，而 P 圈完全被 Q 圈包住，所以每一個剩下的情況都是「地面濕」。結論沒有任何反例。'},
mt:{n:'否定後件',p2:'地面不濕。（非 Q）',c:'所以沒有下雨。（非 P）',keep:'notQ',want:'notP',ok:1,w:'剩下的情況都在 Q 圈以外；P 圈完全在 Q 圈裏面，所以這些情況沒有一個是下雨。科學否證用的就是這個形式。'},
ac:{n:'肯定後件',p2:'地面濕了。（Q）',c:'所以下過雨。（P）',keep:'Q',want:'P',ok:0,w:'剩下的是 Q 圈裏所有情況。其中有些不在 P 圈：灑水車、水管爆了、有人潑水。這些就是反例，所以結論不是必然。'},
da:{n:'否定前件',p2:'沒有下雨。（非 P）',c:'所以地面不濕。（非 Q）',keep:'notP',want:'notQ',ok:0,w:'剩下的是 P 圈以外的所有情況，其中仍有落在 Q 圈的：沒有下雨，地面也可能因為灑水車而濕。這些就是反例。'}};
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}
function cond(el){
  const r=rng(42),inP=(x,y)=>Math.hypot(x-250,y-175)<68,inQ=(x,y)=>Math.hypot(x-300,y-175)<133;
  const pts=[];const want={P:16,QnotP:20,notQ:30},have={P:0,QnotP:0,notQ:0};let guard=0;
  while(guard++<5000&&(have.P<want.P||have.QnotP<want.QnotP||have.notQ<want.notQ)){const x=24+r()*512,y=24+r()*292;const g=inP(x,y)?'P':inQ(x,y)?'QnotP':(Math.hypot(x-300,y-175)>146?'notQ':null);if(!g||have[g]>=want[g])continue;if(pts.some(p=>Math.hypot(p.x-x,p.y-y)<17))continue;if(Math.abs(x-300)<70&&Math.abs(y-52)<18||Math.abs(x-250)<62&&Math.abs(y-120)<18||x<190&&y<50||[[250,178],[392,112],[372,252],[200,262],[488,58],[70,290]].some(([nx,ny])=>Math.hypot(nx-x,ny-y)<30||Math.abs(nx-x)<40&&ny-y>4&&ny-y<26))continue;have[g]++;pts.push({x,y,g})}
  const named=[[250,178,'P','下雨'],[392,112,'QnotP','灑水車'],[372,252,'QnotP','水管爆了'],[200,262,'QnotP','有人潑水'],[488,58,'notQ','晴天'],[70,290,'notQ','陰天']];
  named.forEach(([x,y,g,t])=>pts.push({x,y,g,t}));
  const sat=(p,k)=>k=='P'?p.g=='P':k=='Q'?p.g!='notQ':k=='notQ'?p.g=='notQ':p.g!='P';
  el.innerHTML=`<div class="an-h"><b>互動</b><span>四種條件推理：讓「可能的情況」自己說話</span></div>
  <div class="cd-grid"><div class="an-stage"><svg viewBox="0 0 560 340" class="an-svg cd" role="img" aria-label="條件推理的可能情況圖">
   <rect x="8" y="8" width="544" height="324" rx="18" fill="#221e19" stroke="#4a443b"/>
   <circle class="cd-q" cx="300" cy="175" r="140" fill="rgb(242 238 228/.05)" stroke="#f2eee4" stroke-width="2"/><circle class="cd-p" cx="250" cy="175" r="75" fill="rgb(255 123 98/.08)" stroke="#ff7b62" stroke-width="2.5"/>
   <text x="24" y="38" fill="#a8a294" font-size="18">所有可能的情況</text>
   <text x="300" y="58" fill="#f2eee4" font-size="22" text-anchor="middle" font-weight="700">Q：地面濕</text>
   <text x="250" y="126" fill="#ff9b86" font-size="22" text-anchor="middle" font-weight="700">P：下雨</text>
   <g class="cd-pts">${pts.map((p,k)=>`<g class="pt" data-k="${k}"><circle cx="${p.x}" cy="${p.y}" r="${p.t?8:5}"/>${p.t?`<text x="${p.x}" y="${p.y-13}" text-anchor="middle" font-size="18" stroke="#14120f" stroke-width="4" paint-order="stroke">${p.t}</text>`:''}</g>`).join('')}</g>
  </svg></div>
  <div class="cd-side"><div class="cd-btns">${Object.entries(COND).map(([k,v])=>`<button data-k="${k}">${v.n}</button>`).join('')}</div>
   <ol class="cd-steps"><li data-s="1"><i>P1</i><span>如果下雨，地面會濕。<small>所以所有「下雨」的情況都在 Q 圈內。</small></span></li><li data-s="2"><i>P2</i><span class="p2"></span></li><li data-s="3"><i>結論</i><span class="cc"></span></li></ol>
   <div class="cd-out" aria-live="polite"></div><button class="an-b cd-re">↺ 重播</button></div></div>`;
  const sv=el.querySelector('svg'),G=[...sv.querySelectorAll('.pt')];let timers=[],mode='ac';
  const play=k=>{mode=k;timers.forEach(clearTimeout);timers=[];const c=COND[k],R=reduce();
    el.querySelectorAll('.cd-btns button').forEach(b=>b.classList.toggle('on',b.dataset.k==k));
    el.querySelector('.p2').textContent=c.p2;el.querySelector('.cc').textContent=c.c;el.querySelector('.cd-out').innerHTML='';
    const S=el.querySelectorAll('.cd-steps li');const mark=n=>S.forEach(li=>li.classList.toggle('on',+li.dataset.s<=n));
    G.forEach(g=>{g.setAttribute('class','pt')});mark(1);
    const t2=()=>{mark(2);G.forEach((g,j)=>{if(!sat(pts[j],c.keep))g.classList.add('out')})};
    const t3=()=>{mark(3);let bad=0;G.forEach((g,j)=>{if(sat(pts[j],c.keep)){if(sat(pts[j],c.want))g.classList.add('good');else{g.classList.add('bad');bad++}}});
      el.querySelector('.cd-out').innerHTML=`<div class="cd-v ${c.ok?'ok':'no'}">${c.ok?'有效：沒有反例，結論必然成立':`無效：找到 ${bad} 個反例`}</div><p>${c.w}</p>`};
    if(R){t2();t3()}else{timers.push(setTimeout(t2,1100),setTimeout(t3,2400))}};
  el.querySelector('.cd-btns').addEventListener('click',e=>{const b=e.target.closest('button');if(b)play(b.dataset.k)});
  el.querySelector('.cd-re').addEventListener('click',()=>play(mode));
  let started=false;const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;play('ac');io.disconnect()}},{threshold:.4});io.observe(el);
  G.forEach(g=>g.classList.add('pt'));el.querySelector('.p2').textContent=COND.ac.p2;el.querySelector('.cc').textContent=COND.ac.c;}

/* ---------- 3. 無知之幕（幕布版） ---------- */
const SOC=[
{k:'eq',n:'平均社會',d:'人人收入一樣。',v:Array(10).fill(40)},
{k:'rw',n:'差異原則社會',d:'有不平等，但最窮的人也比平均社會好。',v:[45,50,55,60,65,70,80,90,105,120]},
{k:'lf',n:'自由放任社會',d:'總財富最多，但貧富懸殊。',v:[5,10,20,30,50,70,100,150,250,400]}];
function veil(el){
  let pick=null,busy=false;const hist={eq:[],rw:[],lf:[]};
  const avg=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length),col=v=>v<=10?'#c2311d':v<45?'#d9822b':v<=80?'#c9b458':'#7fd49a';
  el.innerHTML=`<div class="an-h"><b>遊戲</b><span>無知之幕：你會選擇住在哪個社會？</span></div>
  <p class="vl-intro">三個社會各有 10 個人，數字是每月收入的相對值。你看得見三個社會的分配，卻<b>不知道自己會是其中哪一個人</b>：性別、家庭、天賦、運氣，全部在幕後。先選一個社會，再揭開無知之幕。多抽幾次，看看結果。</p>
  <div class="vl-grid">${SOC.map(s=>`<button class="vl-soc" data-k="${s.k}"><span class="vl-t">${s.n}</span><span class="vl-d">${s.d}</span><span class="vl-st">平均 <b>${avg(s.v)}</b> · 最少 <b>${Math.min(...s.v)}</b> · 總和 <b>${s.v.reduce((a,b)=>a+b,0)}</b></span>
   <span class="vl-bars">${s.v.slice().reverse().map((x,j)=>`<span class="vl-r" data-i="${9-j}"><svg class="vl-ic" viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="6" r="4" fill="${col(x)}"/><path d="M3,19 Q10,8 17,19Z" fill="${col(x)}"/></svg><i style="width:${Math.max(2,x/400*100)}%"></i><em>${x}</em></span>`).join('')}<span class="vl-curtain" aria-hidden="true"><span>命運抽籤中……</span></span></span><span class="vl-h"></span></button>`).join('')}</div>
  <div class="vl-ctl"><button class="an-b p" id="vlGo" disabled>先選一個社會</button><div class="vl-out" aria-live="polite"></div></div><div class="vl-sum"></div>`;
  const go=el.querySelector('#vlGo'),out=el.querySelector('.vl-out'),sum=el.querySelector('.vl-sum');
  el.querySelector('.vl-grid').addEventListener('click',e=>{const b=e.target.closest('.vl-soc');if(!b||busy)return;pick=b.dataset.k;
    el.querySelectorAll('.vl-soc').forEach(x=>x.classList.toggle('on',x===b));go.disabled=false;go.textContent='揭開無知之幕';});
  const renderSum=()=>{const rows=SOC.filter(s=>hist[s.k].length);if(!rows.length)return;const tot=Object.values(hist).flat().length;
    sum.innerHTML=`<h4>你的抽籤紀錄</h4><table><thead><tr><th>社會</th><th>次數</th><th>平均收入</th><th>最差一次</th></tr></thead><tbody>${rows.map(s=>`<tr><td>${s.n}</td><td>${hist[s.k].length}</td><td>${avg(hist[s.k])}</td><td>${Math.min(...hist[s.k])}</td></tr>`).join('')}</tbody></table>
    ${tot>=3?`<p class="vl-rawls"><b>羅爾斯會怎樣說？</b>在真實人生裏，你只能抽一次，而且不能重來。自由放任社會的平均最高，但你有五分之一機會只得 5 或 10；差異原則社會保證就算最差的位置，也有 45。面對這樣不能重來、攸關一生的賭局，羅爾斯認為理性的人會選擇令「最壞情況」盡量好的社會。<br><b>反方會說：</b>如果你不怕風險呢？你剛才實際的選擇，透露了你是哪一種人。</p>`:''}`;};
  go.addEventListener('click',()=>{if(!pick||busy)return;busy=true;go.disabled=true;
    const s=SOC.find(x=>x.k==pick),card=el.querySelector(`.vl-soc[data-k="${pick}"]`),rows=[...card.querySelectorAll('.vl-r')],cur=card.querySelector('.vl-curtain'),R=reduce();
    rows.forEach(r=>r.classList.remove('hit','land'));card.querySelectorAll('.vl-you').forEach(y=>y.remove());out.textContent='';
    const final=Math.floor(Math.random()*10);
    const reveal=()=>{const r=rows.find(r=>+r.dataset.i==final);r.classList.add('land');r.insertAdjacentHTML('beforeend','<b class="vl-you">你</b>');const v=s.v[final];hist[pick].push(v);
      out.innerHTML=`你在<b>${s.n}</b>中是第 <b>${10-final}</b> 富的人，收入 <b class="big">${v}</b>。${v<=10?'很不幸，你落在最底層。在這個社會，10 個人中有 2 個會遇到這樣的命運。':v==Math.min(...s.v)?'你是這個社會最窮的人。羅爾斯要問的正是：這個「最壞的情況」你能否接受？':''}`;
      card.querySelector('.vl-h').innerHTML=hist[pick].map(x=>`<span style="border-left:3px solid ${col(x)}">${x}</span>`).join('');renderSum();busy=false;go.disabled=false;go.textContent='再抽一次';};
    if(R){reveal();return}
    cur.classList.add('down');let n=14,t=60;
    const tick=()=>{rows.forEach(r=>r.classList.remove('hit'));if(n<=0){cur.classList.remove('down');setTimeout(reveal,450);return}rows[Math.floor(Math.random()*10)].classList.add('hit');n--;t*=1.13;setTimeout(tick,t)};
    setTimeout(tick,700);});}

window.ANIMS={cave,cond,veil};
window.ANIM_LIB={stepper,reduce};
})();
