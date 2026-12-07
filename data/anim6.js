/* 單元七動畫 */
(function(){
const K=window.ANIM_KIT,E=window.ANIM_ENGINES;if(!K||!E)return;
const {css,head,at,stepper,reduce}=K,AN=window.ANIMS;

/* 7-1 對稱論證與剝奪論 */
css(`.sym-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.sym-tabs button{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4}.sym-tabs button.on{background:#f2eee4;color:#14120f;font-weight:700}
.sym svg{display:block;width:100%;height:auto;border-radius:12px;background:#14120f}.sym input{width:100%;accent-color:#ff7b62;height:32px}
.sym .mir{transform-box:fill-box;transform-origin:100% 50%;animation:mir 3.5s ease-in-out infinite}@keyframes mir{0%,20%{scale:1 1;opacity:.9}50%,70%{scale:-1 1;opacity:.9}100%{scale:1 1;opacity:.9}}
.sym .dep{animation:dep 2s ease-in-out infinite alternate}@keyframes dep{to{opacity:.45}}`);
AN.symmetry=el=>{let mode=0,age=45;
  el.innerHTML=K.head('互動','出生前與死後：兩段「不存在」一樣嗎？')+`<div class="sym-tabs">${['伊壁鳩魯','盧克萊修的鏡子','內格爾的剝奪論'].map((t,k)=>`<button data-k="${k}">${t}</button>`).join('')}</div><div class="sym"><svg viewBox="0 0 700 220" role="img" aria-label="生前與死後的時間線"></svg>
   <label style="display:block;margin-top:8px;color:#d6d0c3">死亡時的年齡：<b class="sym-a"></b> 歲</label><input type="range" min="5" max="95" value="45" aria-label="死亡時的年齡"></div><div class="an-cap" style="min-height:96px"></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap');
  const draw=()=>{const x0=200,x1=200+age*3.2,full=200+85*3.2;el.querySelectorAll('.sym-tabs button').forEach((b,j)=>b.classList.toggle('on',j==mode));el.querySelector('.sym-a').textContent=age;
    sv.innerHTML=`<line x1="10" y1="110" x2="690" y2="110" stroke="#3a362f" stroke-width="2"/>
     <rect x="10" y="96" width="${x0-10}" height="28" fill="#26221d"/><text x="${(x0+10)/2}" y="150" text-anchor="middle" fill="#8f897c" font-size="13">出生前：無窮的不存在</text>
     <rect x="${x1}" y="96" width="${690-x1}" height="28" fill="#26221d"/><text x="${(x1+690)/2}" y="150" text-anchor="middle" fill="#8f897c" font-size="13">死後：無窮的不存在</text>
     <rect x="${x0}" y="92" width="${x1-x0}" height="36" rx="6" fill="#c9b458"/><text x="${(x0+x1)/2}" y="115" text-anchor="middle" fill="#14120f" font-size="13" font-weight="700">${age>14?'人生':''}</text>
     <circle cx="${x0}" cy="110" r="7" fill="#f2eee4"/><text x="${x0}" y="80" text-anchor="middle" fill="#f2eee4" font-size="12.5">出生</text><circle cx="${x1}" cy="110" r="7" fill="#ff7b62"/><text x="${x1}" y="80" text-anchor="middle" fill="#ff9b86" font-size="12.5">死亡</text>
     ${mode==0?`<text x="${(x0+x1)/2}" y="60" text-anchor="middle" fill="#ffd23f" font-size="14">只有這一段有感覺，才有好與壞</text>`:''}
     ${mode==1?`<g class="mir"><rect x="10" y="96" width="${x0-10}" height="28" fill="#7fb0e6" opacity=".35"/></g><text x="350" y="40" text-anchor="middle" fill="#7fb0e6" font-size="14">生前的時間是一面鏡子，映照死後的時間</text>`:''}
     ${mode==2&&x1<full?`<rect class="dep" x="${x1}" y="92" width="${full-x1}" height="36" rx="6" fill="none" stroke="#ff7b62" stroke-width="2.5" stroke-dasharray="6 5"/><text x="${(x1+full)/2}" y="70" text-anchor="middle" fill="#ff9b86" font-size="13.5" font-weight="700">被剝奪的美好歲月</text>`:''}
     ${mode==2?`<g><rect x="60" y="164" width="200" height="40" rx="8" fill="#26221d" stroke="#4a463e"/><text x="160" y="182" text-anchor="middle" fill="#d6d0c3" font-size="12.5">如果早一百年出生……</text><text x="160" y="198" text-anchor="middle" fill="#ff9b86" font-size="12.5">那會是另一個人，不是你</text></g>`:''}`;
    cap.innerHTML=mode==0?'<p><b>伊壁鳩魯：</b>一切好與壞都在於感覺。死亡之後，感覺已經結束，所以死亡不可能對死者是壞的。拖動滑桿，不論死在哪個年齡，死後那一段都是「沒有感覺」。</p>'
      :mode==1?'<p><b>盧克萊修：</b>出生前那無窮的時間，我們毫不在意。死後的時間只是它的鏡像。既然不為前者難過，也就不該害怕後者。</p>'
      :`<p><b>剝奪論：</b>死亡之所以壞，是因為它奪走了本來可以有的美好人生（橙色虛線）。${age<40?'死得越早，被剝奪的越多。':age>80?'到了高齡，被剝奪的歲月已經很少。':''}生前的不存在卻沒有奪走甚麼：你不可能更早出生，因為那會是由不同精子和卵子形成的另一個人。所以兩段不存在並不對稱。</p>`};
  el.querySelector('.sym-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){mode=+b.dataset.k;draw()}});
  el.querySelector('input').addEventListener('input',e=>{age=+e.target.value;draw()});draw();};

/* 7-2 會飲篇 */
css(`.sp2 svg{display:block;width:100%;height:auto;border-radius:12px;background:#1a1626}
.sp2 .roll{animation:roll 4s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes roll{to{rotate:360deg}}
.sp2 .h1,.sp2 .h2{transition:translate 1.4s cubic-bezier(.5,0,.3,1),rotate 1.4s}.sp2 .bolt{opacity:0}.sp2.split .bolt{animation:bolt .8s}@keyframes bolt{0%,100%{opacity:0}20%,60%{opacity:1}}
.sp2 .rung{transition:fill .6s,opacity .6s}.sp2 .top{opacity:0;transition:opacity 1s}.sp2.beauty .top{opacity:1}.sp2 .top circle{animation:gl2 2s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes gl2{to{scale:1.3;opacity:.6}}
.sp2 .lad,.sp2 .myth{transition:opacity .8s}`);
const SPS=[
{t:'原初的人：球形的',d:'阿里斯托芬說，原初的人類是圓球形的，背和兩側連成一圈，有四隻手、四隻腳，一個頭上有兩張臉。他們能像翻筋斗一樣滾動前進，強大而傲慢，甚至想攻上天庭。'},
{t:'宙斯把人劈成兩半',d:'眾神不想消滅人類，卻要削弱他們。宙斯把每個人從中間劈開，就像用頭髮切開熟雞蛋。'},
{t:'尋找另一半',d:'從此每一半都思念另一半，渴望重新合而為一。阿里斯托芬說：「愛就是對完整的渴望和追求。」',m:'這就是「另一半」這個說法的來源。'},
{t:'第俄提瑪：愛的階梯',d:'蘇格拉底轉述女祭司第俄提瑪的教導：愛不是找回失去的一半，而是渴望永遠擁有美好。愛的人一步步向上攀：一個身體、一切身體之美、靈魂之美、生活方式與制度之美、知識之美……',m:'每一級都比下一級更廣、更持久。'},
{t:'美本身',d:'走到階梯頂端，愛者會忽然看見「美本身」：永恆、不生不滅、不增不減，一切美的事物都分有它。第俄提瑪說，人生若有值得活的時刻，就是凝視美本身的時刻。',m:'這才是「柏拉圖式愛情」的原意：由個人之愛提升到對美與智慧的愛。'}];
AN.symposium=el=>{stepper(el,'柏拉圖《會飲篇》：兩種愛的故事',SPS,(stage,i)=>{
  if(!stage.firstChild){const half=(cls,flip)=>`<g class="${cls}"><g transform="translate(200,150)"><path d="M0,-60 A60,60 0 0 ${flip?1:0} 0,60Z" fill="#e0b48c" stroke="#6b5a45" stroke-width="2"/><circle cx="${flip?24:-24}" cy="-18" r="4" fill="#2b2420"/><path d="M${flip?14:-14},10 q${flip?10:-10},6 ${flip?20:-20},0" stroke="#6b5a45" stroke-width="2" fill="none"/>
    <path d="M${flip?30:-30},-50 l${flip?24:-24},-24 M${flip?40:-40},44 l${flip?26:-26},26 M${flip?54:-54},-20 l${flip?30:-30},-6 M${flip?52:-52},24 l${flip?30:-30},10" stroke="#e0b48c" stroke-width="7" stroke-linecap="round"/></g></g>`;
    stage.innerHTML=`<div class="sp2"><svg viewBox="0 0 640 300" role="img" aria-label="會飲篇"><g class="myth"><g class="roll">${half('h1',0)}${half('h2',1)}</g>
      <path class="bolt" d="M210,0 L188,110 L214,110 L190,220" stroke="#ffd23f" stroke-width="6" fill="none"/></g>
     <g class="lad" opacity="0"><path d="M380,290 L420,20 M500,290 L540,20" stroke="#8a6a4a" stroke-width="6"/>${['一個身體','一切身體之美','靈魂之美','生活與制度之美','知識之美'].map((t,k)=>`<g><path class="rung" data-k="${k}" d="M${386+k*7},${266-k*52} L${506+k*7},${266-k*52}" stroke="#5a4a3a" stroke-width="7"/><text x="${300}" y="${271-k*52}" text-anchor="end" fill="#d6d0c3" font-size="14">${t}</text></g>`).join('')}
      <g class="top"><circle cx="480" cy="24" r="26" fill="#ffd23f" opacity=".4"/><circle cx="480" cy="24" r="10" fill="#fffbe0"/><text x="300" y="30" text-anchor="end" fill="#ffd23f" font-size="16" font-weight="700">美本身</text></g></g></svg></div>`}
  const s=stage.querySelector('.sp2'),h1=stage.querySelector('.h1'),h2=stage.querySelector('.h2'),roll=stage.querySelector('.roll');
  stage.querySelector('.myth').setAttribute('opacity',i<=2?1:0);stage.querySelector('.lad').setAttribute('opacity',i>=3?1:0);
  roll.style.animationPlayState=i==0&&!reduce()?'running':'paused';if(i>0)roll.style.animation='none';else roll.style.animation='';
  s.classList.remove('split');if(i==1){void s.offsetWidth;s.classList.add('split')}
  h1.style.translate=i==1?'-50px 0':i==2?'-130px 30px':'0 0';h2.style.translate=i==1?'50px 0':i==2?'190px -10px':'0 0';h1.style.rotate=i==2?'-15deg':'0deg';h2.style.rotate=i==2?'20deg':'0deg';
  s.classList.toggle('beauty',i==4);stage.querySelectorAll('.rung').forEach(r=>{const k=+r.dataset.k;r.setAttribute('stroke',i>=3&&(i==4||k<=Math.min(4,k))?(i==4?'#ffd23f':'#c9a230'):'#5a4a3a')});
  if(i==3&&!reduce()){stage.querySelectorAll('.rung').forEach((r,k)=>{r.setAttribute('stroke','#5a4a3a');setTimeout(()=>r.setAttribute('stroke','#c9a230'),300+k*400)})}})(0);};

/* 7-3 控制之內 */
AN.control=E.sorter({title:'斯多葛練習：這件事在你的控制之內嗎？',bins:['在我控制之內','不在我控制之內'],cards:[
{t:'明天會不會下雨',a:1,why:'天氣完全不由你決定。斯多葛會說：帶傘（你的行動）是你的事，下不下雨不是。'},
{t:'我溫習時是否專心',a:0,why:'專注與否取決於你自己的意願和判斷。'},
{t:'別人怎樣評價我',a:1,why:'別人的看法屬於別人。愛比克泰德把名聲列為不在控制之內的事。'},
{t:'我怎樣回應別人的批評',a:0,why:'你可以選擇反思、解釋或放下，這完全在你。'},
{t:'考試題目難不難',a:1,why:'題目由出題人決定。你能控制的是準備的方法和努力。'},
{t:'我是否誠實',a:0,why:'品格與選擇正是斯多葛認為唯一真正屬於自己的東西。'},
{t:'朋友會不會生我的氣',a:1,why:'你可以真誠道歉（控制之內），但他的情緒是他的。'},
{t:'我把今天的挫折看成甚麼',a:0,why:'愛比克泰德說：困擾人的不是事物本身，而是人對事物的看法。'},
{t:'我的身高',a:1,why:'身體屬於愛比克泰德所說「不在我們控制之內」的一類。'},
{t:'我是否盡力準備面試',a:0,why:'努力在你；面試結果則不完全在你。'}]});

/* 7-4 宇宙視角 */
css(`.cz svg{display:block;width:100%;height:auto;border-radius:12px;background:#07080f}.cz input{width:100%;accent-color:#ffd23f;height:32px}
.cz .lv{opacity:0;transition:opacity 1s,scale 1.2s cubic-bezier(.5,0,.3,1);transform-box:fill-box;transform-origin:center;scale:.4}.cz .lv.on{opacity:1;scale:1}.cz .lv.past{opacity:0;scale:3}`);
const CZ=[['你','身高約 1.7 米。你此刻的煩惱、計劃、所愛的人，都在這裏。'],['你的城市','香港面積約 1,100 平方公里，七百多萬人，每人都有自己的煩惱和計劃。'],['地球','直徑約 12,700 公里，約八十億人。由太空看，看不見任何一條國界。'],['太陽系','光由太陽走到海王星要四個多小時。地球是一粒藍色的小點。'],['銀河系','直徑約十萬光年，有數千億顆恆星，太陽只是其中一顆普通的星。'],['可觀測宇宙','直徑約九百三十億光年，有數以千億計的星系。在這個尺度上，人類的一切都看不見了。']];
AN.cosmic=el=>{let k=0;
  const pic=j=>j==0?'<circle cx="320" cy="118" r="18" fill="#f0d2b0"/><path d="M296,140 Q320,130 344,140 L350,220 L290,220Z" fill="#33465a"/>'
   :j==1?Array.from({length:22},(_,q)=>`<rect x="${180+q*13}" y="${210-((q*37)%90)-20}" width="10" height="${(q*37)%90+20}" fill="#2a3a55"/>`).join('')+'<circle cx="320" cy="200" r="3" fill="#ffd23f"/>'
   :j==2?'<circle cx="320" cy="130" r="90" fill="#2a5a86"/><path d="M270,90 q30,-10 50,10 q20,20 0,40 q-30,10 -40,-20Z M340,150 q30,0 40,30 q-20,20 -40,0Z" fill="#4f7a39"/><circle cx="320" cy="130" r="90" fill="none" stroke="#9cc0e6" stroke-width="3" opacity=".5"/>'
   :j==3?'<circle cx="320" cy="130" r="22" fill="#ffd860"/>'+[40,60,85,110,150,190,220,250].map((r,q)=>`<ellipse cx="320" cy="130" rx="${r}" ry="${r*.35}" fill="none" stroke="#3a3f55"/><circle cx="${320+r}" cy="130" r="${q==2?4:3}" fill="${q==2?'#6aa2d4':'#a8a294'}"/>`).join('')
   :j==4?Array.from({length:240},(_,q)=>{const a=q*.18,r=4+q*.55;return `<circle cx="${320+Math.cos(a)*r*1.2}" cy="${130+Math.sin(a)*r*.45}" r="${q%9?0.9:1.6}" fill="#e8e4ff" opacity="${.3+((q*7)%10)/14}"/>`}).join('')+'<circle cx="320" cy="130" r="14" fill="#fff6d8" opacity=".6"/>'
   :Array.from({length:160},(_,q)=>`<path d="M${(q*97)%640},${(q*53)%250} l${(q%3)+2},${((q*11)%5)-2}" stroke="#c8b8ff" stroke-width="${1+(q%3)*.5}" opacity="${.25+((q*13)%10)/16}" stroke-linecap="round"/>`).join('');
  el.innerHTML=K.head('互動','由你的書桌到宇宙：退後一步看人生')+`<div class="cz"><svg viewBox="0 0 640 250" role="img" aria-label="宇宙尺度">${CZ.map((_,j)=>`<g class="lv" data-j="${j}">${pic(j)}</g>`).join('')}<text class="cz-t" x="20" y="30" fill="#f2eee4" font-size="17" font-weight="700"></text></svg>
   <input type="range" min="0" max="5" step="1" value="0" aria-label="尺度"></div><div class="an-ctl" style="justify-content:flex-start"><button class="an-b" data-back>回到人的視角</button></div><div class="an-cap" style="min-height:110px"></div>`;
  const inp=el.querySelector('input'),cap=el.querySelector('.an-cap');
  const draw=()=>{el.querySelectorAll('.lv').forEach(g=>{const j=+g.dataset.j;g.classList.toggle('on',j==k);g.classList.toggle('past',j<k)});el.querySelector('.cz-t').textContent=CZ[k][0];
    cap.innerHTML=`<p>${CZ[k][1]}</p>`+(k>=4?'<p><b style="color:#ffd23f">內格爾：</b>人有一種奇特的能力，可以這樣退後一步，從宇宙的角度看自己，發現一切追求都沒有最終的根據。但看完之後，我們還是要回到書桌前，認真地準備明天的考試。這種「認真」與「看穿」的衝突，就是荒謬。他建議用一點幽默與反諷，而不是絕望，去面對它。</p>':k==0?'<p>拖動滑桿，一級一級退後，看看你的人生在更大的尺度下是甚麼樣子。</p>':'')};
  inp.addEventListener('input',()=>{k=+inp.value;draw()});el.querySelector('[data-back]').addEventListener('click',()=>{k=0;inp.value=0;draw();cap.innerHTML+='<p>回到人的視角：你的朋友仍然重要，你的承諾仍然要守。宇宙不在乎，不代表<b>你</b>不必在乎。</p>'});draw();};

/* 7-5 三種友誼 */
AN.friends=E.sorter({title:'亞里士多德的三種友誼：這屬於哪一種？',bins:['利益之交','快樂之交','德性之交'],cards:[
{t:'一起做小組功課，功課交了就不再聯絡。',a:0,why:'關係建基於共同的用處，用處沒了就散。'},
{t:'每次打機都找他，因為他很搞笑。',a:1,why:'建基於一起的樂趣。'},
{t:'你失意時，他直言你的錯處，並陪你一起改過。',a:2,why:'他希望你變好，是為了你自己，這是德性之交的標誌。'},
{t:'生意夥伴，合作賺錢時很熟絡。',a:0,why:'典型的利益之交。'},
{t:'一起支持同一隊球隊，球季完了就少見面。',a:1,why:'共同的興趣帶來快樂，興趣淡了，關係也淡。'},
{t:'多年來欣賞對方的為人，各自成長，也希望對方更好。',a:2,why:'欣賞品格本身，最穩固的友誼。'},
{t:'為了認識他有錢的親戚才接近他。',a:0,why:'把對方當作工具，連利益之交也算不上真誠，但動機屬於利益。'},
{t:'旅行時認識的玩伴，旅程結束就各散東西。',a:1,why:'快樂之交，常見於年輕人和短暫相遇。'}]});
})();
