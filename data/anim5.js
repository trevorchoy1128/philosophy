/* 動畫第三批：單元五、六 */
(function(){
const K=window.ANIM_KIT,E=window.ANIM_ENGINES;if(!K||!E)return;
const {css,head,at,stepper,reduce}=K,AN=window.ANIMS;
const tabs=(name,items,on)=>`<div class="x-tabs" data-g="${name}">${items.map((t,k)=>`<button data-k="${k}" class="${k==on?'on':''}">${t}</button>`).join('')}</div>`;
css(`.x-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.x-tabs button{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #4a463e;background:transparent;color:#f2eee4;line-height:1.3}.x-tabs button.on{background:#f2eee4;color:#14120f;font-weight:700}
.x-svg{display:block;width:100%;height:auto;border-radius:12px;background:#1c1915}`);

/* ================= 5-1 大流士 ================= */
AN.darius=E.dialogue({title:'大流士的實驗（改編自希羅多德《歷史》第三卷）',boardTitle:'兩個民族的看法',
cast:{da:{n:'大流士（波斯王）',c:'#7a4b8c',side:'l'},gr:{n:'希臘人',c:'#2f5d8a',side:'r'},ca:{n:'卡拉提亞人',c:'#9a6b1f',side:'r'}},
lines:[
{w:'_',t:'波斯王大流士召來宮中的希臘人，以及來自印度的卡拉提亞人。'},
{w:'da',t:'希臘人，我問你們：要給你們多少錢，你們才肯把死去父親的遺體吃掉？'},
{w:'gr',t:'陛下，無論給多少錢，我們都絕不會做這種事！這是對父親最大的不敬。',b:[{id:'g',t:'希臘人：火化亡父 = 尊敬；吃掉 = 大不敬'}]},
{w:'da',t:'卡拉提亞人，你們的習俗是吃掉父親的遺體。要給你們多少錢，你們才肯把父親火化？'},
{w:'ca',t:'請不要說這種可怕的話！把父親的遺體燒掉，是最大的不敬。',b:[{id:'c',t:'卡拉提亞人：吃掉亡父 = 尊敬；火化 = 大不敬'}]},
{w:'_',t:'希羅多德引用詩人品達的話作結：「習俗是萬物之王。」這是文化相對主義最早的記錄之一。'},
{w:'_',t:'但再看一次：兩個民族真正的分歧在哪裏？',b:[{id:'g',s:'good',t:'希臘人：火化亡父 = 尊敬',why:'表現形式不同'},{id:'c',s:'good',t:'卡拉提亞人：吃掉亡父 = 尊敬',why:'表現形式不同'},{id:'v',s:'good',t:'深層價值：兩者都認為應該尊敬亡父',why:'這一點完全相同'}]},
{w:'_',t:'所以這個故事也可以讀成：不同文化共享同一個深層價值，只是表達方式不同。由「做法不同」推出「沒有共同的道德」，是一個推論的跳躍。'}]});
at('l5-1',0,'darius');

/* ================= 5-2 效益天秤 ================= */
css(`.us-cap{min-height:96px}.us-beam{transition:none}`);
const US=[
{n:'電車難題',A:'拉下扳手',B:'甚麼都不做',a:[['5 人得救',5]],b:[['1 人得救',1]],c:'<h4>效益主義：拉下扳手</h4><p>五個生命的快樂多於一個。按邊沁的計算，拉扳手是正確的。大部分人的直覺也同意。</p>'},
{n:'器官移植（行為效益）',A:'殺一人取器官',B:'不動手',a:[['5 個病人得救',5]],b:[['健康的人活著',1]],c:'<h4>行為效益主義：天秤又倒向動手</h4><p>單看這一次行為的後果，和電車難題一樣是一換五。但幾乎所有人都覺得醫生這樣做是極大的錯。這是效益主義最著名的難題之一：它似乎忽略了<b>權利</b>和<b>正義</b>。</p>',warn:1},
{n:'器官移植（規則效益）',A:'「醫生可以殺病人救多人」',B:'「醫生不可殺病人」',a:[['5 個病人得救',5],['人人不敢去醫院',-7]],b:[['健康的人活著',1],['社會對醫生的信任',4]],c:'<h4>規則效益主義：天秤倒回來了</h4><p>如果「醫生可以殺病人取器官」成為一條人人遵守的規則，沒有人敢去醫院，總幸福大幅下降。所以應該遵守「醫生不可殺病人」。批評者則問：如果某一次保證不會被發現呢？</p>'},
{n:'豬與蘇格拉底',A:'滿足的豬',B:'不滿足的蘇格拉底',a:[['吃飽睡足的快樂',8]],b:[['思考、友誼、藝術的快樂',5]],mill:1,c:'<h4>只計數量：豬贏了？</h4><p>如果只比較快樂的「量」，一隻吃飽睡足的豬可能勝過一個充滿疑問的哲學家。這就是批評者說的「豬的哲學」。按下「加入穆勒的質量區分」看看。</p>'}];
AN.utilscale=el=>{let k=0,millOn=false,ang=0,raf=0;
  el.innerHTML=head('互動','效益天秤：把後果放上去秤一秤')+tabs('s',US.map(s=>s.n),0)+`<svg class="x-svg" viewBox="0 0 640 300" role="img" aria-label="效益天秤"></svg><div class="an-ctl" style="justify-content:flex-start"><button class="an-b" data-mill hidden>加入穆勒的質量區分（高級快樂 × 3）</button></div><div class="an-cap us-cap"></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap'),mb=el.querySelector('[data-mill]');
  const blocks=(arr,x,y,mult)=>{let h='',yy=y;arr.forEach(([t,w])=>{const W=Math.abs(w*(mult||1)),neg=w<0,hh=Math.max(14,W*7);yy-=hh;h+=`<rect x="${x-70}" y="${yy}" width="140" height="${hh-2}" rx="4" fill="${neg?'#5a2a22':'#ffd23f'}" stroke="${neg?'#ff7b62':'#c9a230'}"/><text x="${x}" y="${yy+hh/2+4}" text-anchor="middle" font-size="12" fill="${neg?'#ffd0c4':'#14120f'}" font-weight="700">${t}（${w>0?'+':''}${Math.round(w*(mult||1))}）</text>`});return h};
  const target=()=>{const s=US[k],A=s.a.reduce((x,[,w])=>x+w,0),B=s.b.reduce((x,[,w])=>x+w,0)*(s.mill&&millOn?3:1);return Math.max(-14,Math.min(14,(B-A)*1.6))};
  const paint=()=>{const s=US[k],r=ang*Math.PI/180,L=210,cx=320,cy=96,lx=cx-L*Math.cos(r),ly=cy-L*Math.sin(r),rx=cx+L*Math.cos(r),ry=cy+L*Math.sin(r);
    sv.innerHTML=`<path d="M300,290 L320,96 L340,290Z" fill="#3a362f"/><rect x="250" y="282" width="140" height="10" rx="4" fill="#4a463e"/>
     <line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#c9a230" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="#ffd23f"/>
     <path d="M${lx},${ly} L${lx-70},${ly+110} M${lx},${ly} L${lx+70},${ly+110} M${rx},${ry} L${rx-70},${ry+110} M${rx},${ry} L${rx+70},${ry+110}" stroke="#6a655b" stroke-width="1.5"/>
     <path d="M${lx-80},${ly+110} L${lx+80},${ly+110} L${lx+66},${ly+122} L${lx-66},${ly+122}Z" fill="#6a655b"/><path d="M${rx-80},${ry+110} L${rx+80},${ry+110} L${rx+66},${ry+122} L${rx-66},${ry+122}Z" fill="#6a655b"/>
     ${blocks(s.a.filter(([,w])=>w>0),lx,ly+108)}${blocks(s.b,rx,ry+108,s.mill&&millOn?3:1)}
     ${s.a.filter(([,w])=>w<0).map(([t,w])=>`<g><rect x="${lx-80}" y="${ly+128}" width="160" height="30" rx="6" fill="#5a2a22" stroke="#ff7b62"/><text x="${lx}" y="${ly+148}" text-anchor="middle" font-size="12.5" fill="#ffd0c4" font-weight="700">${t}（${w}）</text></g>`).join('')}
     <text x="${lx}" y="${Math.min(296,ly+180)}" text-anchor="middle" fill="#f2eee4" font-size="15" font-weight="700">${s.A}</text><text x="${rx}" y="${Math.min(296,ry+180)}" text-anchor="middle" fill="#f2eee4" font-size="15" font-weight="700">${s.B}</text>
     ${s.warn&&ang<-2?`<text x="320" y="40" text-anchor="middle" fill="#ff9b86" font-size="15" font-weight="700">直覺警報：這明顯是錯的！</text>`:''}`};
  const tween=()=>{cancelAnimationFrame(raf);const to=target(),from=ang,t0=performance.now(),D=reduce()?0:900;const st=now=>{const t=D?Math.min(1,(now-t0)/D):1,e=1-Math.pow(1-t,3);ang=from+(to-from)*e+(t<1&&D?Math.sin(t*12)*(1-t)*2:0);paint();if(t<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)};
  const set=()=>{const s=US[k];el.querySelectorAll('[data-g="s"] button').forEach((b,j)=>b.classList.toggle('on',j==k));mb.hidden=!s.mill;mb.textContent=millOn?'移除質量區分（只計數量）':'加入穆勒的質量區分（高級快樂 × 3）';
    cap.innerHTML=s.mill&&millOn?'<h4>穆勒：快樂有質的分別</h4><p>智性、審美、道德的「高級快樂」比感官的「低級快樂」更有價值。兩種都經歷過的人，幾乎都會選擇前者。「做不滿足的蘇格拉底，勝過做滿足的傻瓜。」天秤倒向蘇格拉底了。</p>':s.c;tween()};
  el.querySelector('[data-g="s"]').addEventListener('click',e=>{const b=e.target.closest('button');if(b){k=+b.dataset.k;millOn=false;set()}});
  mb.addEventListener('click',()=>{millOn=!millOn;set()});paint();set();};
at('l5-2',2,'utilscale');

/* ================= 5-3 普遍化測試 ================= */
css(`.uv{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:18px;align-items:start}
.uv-crowd{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;background:#1c1915;border-radius:14px;padding:14px}
.uv-p{aspect-ratio:1;border-radius:50%;background:#4a463e;transition:background .4s,transform .4s;position:relative}.uv-p.on{background:#ff7b62;transform:scale(1.08)}.uv-p.ok.on{background:#7fd49a}
.uv-maxim{background:#f2eee4;color:#14120f;border-radius:12px;padding:12px 14px;font:700 17px/1.5 "Noto Serif TC",serif;margin-bottom:10px}.uv-maxim small{display:block;font:400 12.5px "Noto Sans TC",sans-serif;color:#6a655b}
.uv-m span{display:flex;justify-content:space-between;font-size:14px;color:#d6d0c3}.uv-m i{display:block;height:12px;border-radius:7px;background:#3a362f;overflow:hidden;margin-top:4px}.uv-m b{display:block;height:100%;background:#7fb0e6;transition:width .3s}
.uv-st{margin-top:12px;padding:12px 14px;border-radius:12px;font-weight:700;opacity:0;transform:scale(.92) rotate(-2deg);transition:all .5s cubic-bezier(.3,1.6,.5,1)}.uv-st.on{opacity:1;transform:none}.uv-st.bad{background:#c2311d;color:#fff}.uv-st.ok{background:#1d7a46;color:#fff}
@media(max-width:760px){.uv{grid-template-columns:1fr}}`);
const UV=[
{n:'虛假承諾',m:'當我缺錢時，我會借錢並假意承諾會還。',meter:'承諾還有人相信嗎',ok:0,end:'矛盾！如果人人都這樣做，「承諾」這回事就不再存在，你連作出虛假承諾都做不到。這個準則一旦普遍化就自我瓦解，所以是被禁止的。'},
{n:'打尖插隊',m:'當我趕時間時，我會插隊。',meter:'「排隊」還存在嗎',ok:0,end:'矛盾！如果人人都插隊，就根本沒有隊可以插。插隊者其實依賴別人守規矩，把自己當作例外，這正是康德要排除的。'},
{n:'為方便而說謊',m:'當說謊對我比較方便時，我會說謊。',meter:'說話還有人相信嗎',ok:0,end:'矛盾！如果人人方便時都說謊，沒有人會相信任何話，說謊也就騙不了人。'},
{n:'幫助有需要的人',m:'當別人有需要而我能幫忙時，我會幫助他。',meter:'互相幫助的世界',ok:1,end:'可以普遍化！人人都這樣做的世界不但沒有矛盾，而且是我們願意生活的世界。康德認為我們有（不完全的）義務幫助別人。'}];
AN.universal=el=>{let k=0,timer;
  el.innerHTML=head('實驗','康德的普遍化測試：如果人人都這樣做？')+tabs('m',UV.map(u=>u.n),0)+`<div class="uv"><div class="uv-crowd">${Array.from({length:40},()=>'<span class="uv-p"></span>').join('')}</div>
   <div><div class="uv-maxim"></div><div class="uv-m"><span><em class="uv-ml"></em><em class="uv-mv">100%</em></span><i><b style="width:100%"></b></i></div><div class="an-ctl" style="justify-content:flex-start"><button class="an-b p" data-go>如果人人都這樣做……</button></div><div class="uv-st"></div></div></div>`;
  const ps=[...el.querySelectorAll('.uv-p')];
  const set=()=>{clearInterval(timer);const u=UV[k];el.querySelectorAll('[data-g="m"] button').forEach((b,j)=>b.classList.toggle('on',j==k));
    el.querySelector('.uv-maxim').innerHTML=`<small>我的準則</small>${u.m}`;el.querySelector('.uv-ml').textContent=u.meter;
    const v=u.ok?20:100;el.querySelector('.uv-mv').textContent=v+'%';el.querySelector('.uv-m b').style.cssText=`width:${v}%;background:${u.ok?'#7fd49a':'#7fb0e6'}`;
    ps.forEach(p=>{p.classList.remove('on');p.classList.toggle('ok',!!u.ok)});const st=el.querySelector('.uv-st');st.className='uv-st';st.textContent='';el.querySelector('[data-go]').disabled=false};
  el.querySelector('[data-g="m"]').addEventListener('click',e=>{const b=e.target.closest('button');if(b){k=+b.dataset.k;set()}});
  el.querySelector('[data-go]').addEventListener('click',e=>{e.target.disabled=true;const u=UV[k],order=ps.map((_,j)=>j).sort(()=>Math.random()-.5);let n=0;
    const step=()=>{n++;ps[order[n-1]].classList.add('on');const f=n/ps.length,v=Math.round(u.ok?20+f*80:100*(1-f)*(1-f));el.querySelector('.uv-mv').textContent=v+'%';el.querySelector('.uv-m b').style.width=v+'%';
      if(n>=ps.length){clearInterval(timer);const st=el.querySelector('.uv-st');st.className='uv-st on '+(u.ok?'ok':'bad');st.textContent=u.end}};
    if(reduce()){while(n<ps.length)step()}else timer=setInterval(step,55)});
  set();};
at('l5-3',2,'universal');

/* ================= 5-4 中道 ================= */
css(`.mn-bar{position:relative;height:64px;border-radius:12px;background:linear-gradient(90deg,#2f5d8a,#3a362f 50%,#c2311d);margin:18px 0 6px}
.mn-zone{position:absolute;top:-6px;bottom:-6px;border:3px solid #ffd23f;border-radius:12px;background:rgb(255 210 63/.16);transition:left .8s cubic-bezier(.5,0,.3,1),width .8s}
.mn-zone span{position:absolute;top:-26px;left:50%;translate:-50% 0;font-size:13px;color:#ffd23f;white-space:nowrap}
.mn-ends{display:flex;justify-content:space-between;font-size:14px;color:#a8a294}.mn-ends b{color:#f2eee4;font-size:16px}
.mn input{width:100%;accent-color:#ffd23f;height:34px;margin-top:6px}
.mn-fb{min-height:80px;margin-top:8px;color:#d6d0c3}.mn-fb b{font:700 19px "Noto Serif TC",serif}`);
const MN=[
{v:'勇氣',lo:'懦弱',hi:'魯莽',s:[['同學在你面前被欺凌',62,18,'出面制止，或者即時找老師幫忙。'],['遇上持刀劫匪搶手機',28,18,'交出手機、記住特徵、事後報警。這時硬拚是魯莽，不是勇敢。'],['在課堂上提出與老師不同的意見',52,20,'有禮貌地提出理由，而不是不敢出聲，也不是當眾挑釁。']]},
{v:'慷慨',lo:'吝嗇',hi:'揮霍',s:[['好朋友生日',48,20,'送一份花心思、量力而為的禮物。'],['遠方發生大地震',66,18,'捐出一筆對你有意義、但不影響基本生活的金額。'],['欠下賭債的朋友再借錢',24,16,'這時借錢反而害了他。拒絕，並陪他尋求幫助。']]},
{v:'義憤',lo:'麻木',hi:'暴躁',s:[['有人插隊',38,18,'清楚而冷靜地提醒對方。'],['目睹有人欺負弱小',72,16,'強烈的憤怒正是恰當的，並化為行動。中道不等於溫和。'],['朋友無心打翻你的飲品',18,16,'一點點不快就夠了，很快放下。']]}];
AN.mean=el=>{let v=0,s=0;
  el.innerHTML=head('互動','亞里士多德的中道：恰到好處在哪裏？')+tabs('v',MN.map(m=>m.v),0)+`<div class="x-tabs" data-g="s"></div><div class="mn"><div class="mn-bar"><div class="mn-zone"><span>恰當的範圍</span></div></div><div class="mn-ends"><span><b class="mn-lo"></b>（不足）</span><span>（過度）<b class="mn-hi"></b></span></div><input type="range" min="0" max="100" value="50" aria-label="你的反應程度"><div class="mn-fb" aria-live="polite"></div></div>`;
  const inp=el.querySelector('input');
  const fb=()=>{const m=MN[v],[t,c,w,ans]=m.s[s],x=+inp.value,lo=c-w/2,hi=c+w/2;
    el.querySelector('.mn-fb').innerHTML=x<lo?`<b style="color:#7fb0e6">偏向${m.lo}</b><p>在「${t}」這個處境，你的反應不足。</p>`:x>hi?`<b style="color:#ff9b86">偏向${m.hi}</b><p>在「${t}」這個處境，你的反應過度了。</p>`:`<b style="color:#ffd23f">恰到好處：這就是${m.v}</b><p>${ans}</p>`};
  const set=()=>{const m=MN[v],[,c,w]=m.s[s];el.querySelectorAll('[data-g="v"] button').forEach((b,j)=>b.classList.toggle('on',j==v));
    el.querySelector('[data-g="s"]').innerHTML=m.s.map((x,j)=>`<button data-k="${j}" class="${j==s?'on':''}">${x[0]}</button>`).join('');
    el.querySelector('.mn-lo').textContent=m.lo;el.querySelector('.mn-hi').textContent=m.hi;const z=el.querySelector('.mn-zone');z.style.left=(c-w/2)+'%';z.style.width=w+'%';fb()};
  el.querySelector('[data-g="v"]').addEventListener('click',e=>{const b=e.target.closest('button');if(b){v=+b.dataset.k;s=0;set()}});
  el.querySelector('[data-g="s"]').addEventListener('click',e=>{const b=e.target.closest('button');if(b){s=+b.dataset.k;set()}});
  inp.addEventListener('input',fb);set();
  el.querySelector('.mn-fb').insertAdjacentHTML('afterend','<p class="ck-note">拖動滑桿，然後切換不同處境：恰當的位置會移動。這就是為甚麼中道「相對於我們」和處境，不能用公式算出來，需要實踐智慧。</p>');};
at('l5-4',2,'mean');

/* ================= 5-6 辛格：距離與旁觀者 ================= */
css(`.sg label{display:block;margin-top:10px;color:#d6d0c3;font-size:15px}.sg input{width:100%;accent-color:#ff7b62;height:32px}
.sg-m{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}.sg-m div{background:#1c1915;border-radius:12px;padding:10px 12px}.sg-m small{display:block;color:#a8a294;font-size:13px}.sg-m b{font:900 20px "Noto Serif TC",serif;color:#ffd23f}
.sg-m i{display:block;height:10px;border-radius:6px;background:#ff7b62;margin-top:6px;animation:sgp 2s ease-in-out infinite}@keyframes sgp{50%{opacity:.6}}
.sg-kid{animation:kid .8s ease-in-out infinite alternate}@keyframes kid{to{translate:0 -4px}}`);
AN.singer=el=>{
  el.innerHTML=head('互動','辛格的淺水池：距離和旁觀者重要嗎？')+`<div class="sg"><svg class="x-svg" viewBox="0 0 640 220" role="img" aria-label="淺水池思想實驗"></svg>
   <label>孩子離你的距離：<b class="sg-d"></b></label><input type="range" min="0" max="100" value="0" data-r="d" aria-label="距離">
   <label>旁邊還有多少人可以救：<b class="sg-b"></b></label><input type="range" min="0" max="12" value="0" data-r="b" aria-label="旁觀者人數">
   <div class="sg-m"><div><small>救人的代價</small><b>一雙新鞋（約 $500）</b></div><div><small>你救人的道德理由</small><b>不變</b><i></i></div></div><div class="an-cap" style="min-height:96px"></div></div>`;
  const sv=el.querySelector('svg'),dI=el.querySelector('[data-r="d"]'),bI=el.querySelector('[data-r="b"]'),cap=el.querySelector('.an-cap');
  const dist=f=>f==0?'5 米':f<30?Math.round(5+f*30)+' 米':f<60?(Math.round((f-29)*0.4*10)/10)+' 公里':Math.round(Math.pow(10,(f-60)/40*4))*1+' 公里';
  const draw=()=>{const f=+dI.value/100,nb=+bI.value,px=250+f*330,sc=1-f*.55,cy=150;
    sv.innerHTML=`<rect width="640" height="220" fill="${f>.6?'#14202e':'#1c2a1c'}"/>${f>.6?Array.from({length:18},(_,k)=>`<circle cx="${(k*71)%640}" cy="${(k*37)%80+10}" r="1" fill="#fff" opacity=".5"/>`).join(''):''}
     ${f>.3?`<path d="M90,170 Q${(90+px)/2},${170-80*f} ${px},${cy}" stroke="#ffd23f" stroke-width="1.5" stroke-dasharray="4 7" fill="none" opacity=".6"/>`:''}
     <g transform="translate(80,190)"><circle cx="0" cy="-66" r="11" fill="#f0d2b0"/><path d="M-12,-54 Q0,-58 12,-54 L14,-18 L-14,-18Z" fill="#33465a"/><path d="M-6,-18 L-8,0 M6,-18 L8,0" stroke="#33465a" stroke-width="6" stroke-linecap="round"/><rect x="-14" y="-4" width="12" height="6" rx="2" fill="#c2311d"/><rect x="4" y="-4" width="12" height="6" rx="2" fill="#c2311d"/><text x="0" y="22" text-anchor="middle" fill="#a8a294" font-size="12">你（穿著新鞋）</text></g>
     <g transform="translate(${px},${cy}) scale(${sc})"><ellipse cx="0" cy="10" rx="70" ry="18" fill="#3f74a8"/><g class="sg-kid"><circle cx="0" cy="-6" r="10" fill="#f0d2b0"/><path d="M-14,-20 l-6,-12 M14,-20 l6,-12" stroke="#f0d2b0" stroke-width="4" stroke-linecap="round"/><path d="M-30,6 Q0,-2 30,6" stroke="#cfe8ff" stroke-width="2" fill="none"/></g>
      ${Array.from({length:nb},(_,j)=>{const a=j/Math.max(1,nb)*3.14+.1,x=Math.cos(a)*96,y=-Math.sin(a)*40-10;return `<g transform="translate(${x},${y})"><circle cx="0" cy="-30" r="7" fill="#a8a294"/><path d="M-7,-22 L7,-22 L8,0 L-8,0Z" fill="#6a655b"/></g>`}).join('')}</g>
     <text x="${px}" y="${cy+40*sc+20}" text-anchor="middle" fill="#cfe8ff" font-size="13">${f>.6?'遠方因貧窮而垂危的孩子':'淺水池中快要溺斃的孩子'}</text>`;
    el.querySelector('.sg-d').textContent=dist(+dI.value);el.querySelector('.sg-b').textContent=nb+' 人';
    cap.innerHTML=f<.05&&nb==0?'<p>孩子就在你面前的淺水池，救她只會弄濕你的新鞋。幾乎所有人都會說：當然要救。現在拖動第一個滑桿，把孩子移到遠方。</p>'
      :nb>0?`<p>旁邊還有 ${nb} 個人也可以救，但他們都沒有動。這減輕了你的責任嗎？辛格說不會：別人不做，不代表你可以不做。這也回應了「世界上有那麼多富人，不用我捐」的想法。</p>`
      :`<p>孩子現在在 ${dist(+dI.value)} 外。她的生命、你需要付出的代價，都沒有改變。辛格問：<b>距離在道德上有甚麼分別？</b>如果沒有，我們就有同樣的理由，把買新鞋的錢捐給能救遠方孩子的機構。</p>`};
  dI.addEventListener('input',draw);bI.addEventListener('input',draw);draw();};
at('l5-6',0,'singer');

/* ================= 6-1 / 6-4 仁的同心圓 vs 兼愛 ================= */
css(`.rc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.rc.one{grid-template-columns:minmax(0,1fr)}.rc svg{display:block;width:100%;height:auto;max-width:440px;margin:0 auto}
.rc .ring{transition:opacity .8s}.rc .rip{animation:rip 3.6s ease-out infinite;transform-box:fill-box;transform-origin:center}@keyframes rip{from{scale:.1;opacity:.9}to{scale:1;opacity:0}}
.rc h5{margin:0 0 6px;text-align:center;font:700 17px "Noto Serif TC",serif}.rc p{text-align:center;color:#a8a294;font-size:14px;margin:4px 0 0}`);
const RINGS=['天下萬物','國人','朋友鄉里','家人','己'];
const ringSVG=(graded,col)=>`<svg viewBox="0 0 400 400" role="img" aria-label="${graded?'由親及疏的愛':'無差等的兼愛'}">${RINGS.map((t,j)=>{const r=190-j*38,op=graded?.12+j*.17:.42;return `<circle class="ring" cx="200" cy="200" r="${r}" fill="${col}" opacity="${op}"/><text x="200" y="${200-r+24}" text-anchor="middle" fill="#fff" font-size="${j==4?18:15}" font-weight="700">${t}</text>`}).join('')}
  ${graded?`<circle class="rip" cx="200" cy="200" r="190" fill="none" stroke="${col}" stroke-width="10"/>`:[0,1,2].map(j=>`<circle class="rip" style="animation-delay:${-j*1.2}s" cx="200" cy="200" r="190" fill="none" stroke="${col}" stroke-width="4"/>`).join('')}</svg>`;
const circles=mode=>el=>{let cmp=mode=='mozi';
  el.innerHTML=head('動畫',mode=='mozi'?'儒墨之爭：愛有差等，還是兼愛？':'推己及人：仁由近及遠')+`<div class="rc-b"></div>${mode=='ren'?'<div class="an-ctl" style="justify-content:flex-start"><button class="an-b" data-c>對比墨家的「兼愛」</button></div>':''}<div class="an-cap" style="min-height:80px"></div>`;
  const draw=()=>{el.querySelector('.rc-b').innerHTML=`<div class="rc ${cmp?'':'one'}"><div><h5>儒家：由親及疏</h5>${ringSVG(1,'#c2311d')}<p>「親親而仁民，仁民而愛物」（《孟子·盡心上》）</p></div>${cmp?`<div><h5>墨家：兼愛</h5>${ringSVG(0,'#2f5d8a')}<p>「視人之家若視其家」（《墨子·兼愛中》）</p></div>`:''}</div>`;
    const b=el.querySelector('[data-c]');if(b)b.textContent=cmp?'只看儒家':'對比墨家的「兼愛」';
    el.querySelector('.an-cap').innerHTML=cmp?'<p><b>儒家</b>認為愛像水波，由自己和家人開始，一圈圈推出去，越外越淡，但沒有盡頭。<b>墨家</b>批評這會導致偏私，主張對所有人一視同仁。孟子反擊說兼愛「是無父也」，違反人情；墨子則反問：你出遠門時，會把家人託付給主張兼愛的人，還是只愛自己家人的人？</p>'
      :'<p>孔子的仁從最親近的人開始：「孝弟也者，其為仁之本與！」但不止於家庭。「己欲立而立人，己欲達而達人」：像水波一樣推己及人，由家到國，再到天下萬物。中心最濃，越外越淡，這就是儒家「愛有差等」的意思。</p>'};
  el.addEventListener('click',e=>{if(e.target.closest('[data-c]')){cmp=!cmp;draw()}});draw();};
AN.ren=circles('ren');AN.mozi=circles('mozi');
at('l6-1',1,'ren');at('l6-4',0,'mozi');

/* ================= 6-2 牛山之木 ================= */
css(`.ox .tr{transition:opacity .5s}.ox-st{display:flex;gap:16px;flex-wrap:wrap;color:#d6d0c3;font-size:14.5px;margin:10px 0}.ox-st b{color:#7fd49a;font-size:18px}
.ox-q{font:500 16px/1.9 "Noto Serif TC",serif;color:#d6d0c3;background:#1c1915;border-radius:12px;padding:12px 16px;margin-top:10px}.ox-q small{display:block;color:#a8a294;font:400 13px "Noto Sans TC",sans-serif}
.ox .an-b.on{background:#ffd23f;color:#14120f;border-color:#ffd23f}`);
AN.oxmountain=el=>{
  const spots=[];for(let k=0;k<46;k++){const t=k/46,x=60+((k*137)%520),y0=210-Math.max(0,150-Math.abs(x-320)*0.55);const y=y0+8+((k*53)%Math.max(8,210-y0-6));if(y<214)spots.push([x,Math.min(212,y)])}
  let st=spots.map(()=>3),graze=false,rain=false,timer,cut=0;
  el.innerHTML=head('互動','牛山之木：人性本善，為何會變壞？')+`<svg class="x-svg ox" viewBox="0 0 640 240" role="img" aria-label="牛山"></svg>
   <div class="ox-st"><span>茂盛的樹：<b class="ox-n"></b></span><span>新芽：<b class="ox-s" style="color:#c9e27a"></b></span><span class="ox-h" style="color:#ff9b86"></span></div>
   <div class="an-ctl" style="justify-content:flex-start;gap:8px"><button class="an-b" data-a="axe">斧斤伐之（天天砍伐）</button><button class="an-b" data-a="goat">牛羊牧之（吃掉新芽）</button><button class="an-b" data-a="rain">雨露之所潤</button><button class="an-b" data-a="re">重來</button></div>
   <div class="ox-q">「牛山之木嘗美矣……斧斤伐之，可以為美乎？是其日夜之所息，雨露之所潤，非無萌櫱之生焉，牛羊又從而牧之，是以若彼濯濯也。人見其濯濯也，以為未嘗有材焉，此豈山之性也哉？」<small>《孟子·告子上》大意：牛山的樹本來很美，天天被砍、新芽又被牛羊吃掉，才變得光禿禿。人見它光禿禿，以為山本來就沒有樹，這難道是山的本性嗎？</small></div>`;
  const sv=el.querySelector('svg');
  const tree=([x,y],s)=>s==0?`<rect x="${x-3}" y="${y-5}" width="6" height="5" fill="#6b4a33"/>`:s==1?`<path d="M${x},${y} q-4,-8 -8,-6 M${x},${y} q4,-10 8,-8" stroke="#c9e27a" stroke-width="2.5" fill="none"/>`:s==2?`<path d="M${x},${y} v-14" stroke="#6b4a33" stroke-width="3"/><circle cx="${x}" cy="${y-18}" r="8" fill="#8fbf5a"/>`:`<path d="M${x},${y} v-20" stroke="#6b4a33" stroke-width="4"/><circle cx="${x}" cy="${y-28}" r="13" fill="#4f7a39"/><circle cx="${x-8}" cy="${y-20}" r="9" fill="#5c8a42"/><circle cx="${x+8}" cy="${y-21}" r="9" fill="#456e32"/>`;
  const draw=()=>{const full=st.filter(s=>s==3).length,spr=st.filter(s=>s==1||s==2).length;
    sv.innerHTML=`<rect width="640" height="240" fill="${rain?'#2a3444':'#2c3a4a'}"/><circle cx="560" cy="44" r="20" fill="#ffe8a0" opacity="${rain?.2:.9}"/>
     ${rain?Array.from({length:60},(_,k)=>`<path d="M${(k*53)%640},${(k*29)%200} l-4,12" stroke="#9cc0e6" stroke-width="1.5" opacity=".7"/>`).join(''):''}
     <path d="M0,220 Q160,210 230,120 Q320,40 410,120 Q480,200 640,216 L640,240 L0,240Z" fill="${full>25?'#3e5a2e':full>10?'#5a5a3a':'#7a6a4a'}"/>
     ${spots.map((p,k)=>tree(p,st[k])).join('')}
     ${graze?[[180,210],[260,170],[400,160],[470,205]].map(([x,y])=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="14" ry="8" fill="#f2eee4"/><circle cx="13" cy="-12" r="5" fill="#d6d0c3"/><path d="M-8,-2 v6 M8,-2 v6" stroke="#6a655b" stroke-width="2"/></g>`).join(''):''}
     ${cut>0?`<text x="20" y="28" fill="#ff9b86" font-size="14">已砍伐 ${cut} 次</text>`:''}`;
    el.querySelector('.ox-n').textContent=full;el.querySelector('.ox-s').textContent=spr;
    el.querySelector('.ox-h').textContent=full<6&&!graze?'停手吧，看看會怎樣。':full<6?'光禿禿的。這真的是山的本性嗎？':'';
    el.querySelector('[data-a="goat"]').classList.toggle('on',graze);el.querySelector('[data-a="rain"]').classList.toggle('on',rain);};
  const tick=()=>{if(!el.isConnected){clearInterval(timer);return}st=st.map(s=>{if(graze&&s<=1)return Math.random()<.6?0:s;if(s<3&&Math.random()<(rain?.45:.18))return s+1;return s});draw()};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a=='axe'){cut++;st=st.map(s=>s>=2&&Math.random()<.7?0:s)}if(a=='goat')graze=!graze;if(a=='rain')rain=!rain;if(a=='re'){st=spots.map(()=>3);graze=false;rain=false;cut=0}draw()});
  draw();timer=setInterval(tick,reduce()?2000:900);};
at('l6-2',1,'oxmountain');

/* ================= 6-3 莊周夢蝶 + 濠梁之辯 ================= */
css(`.bf svg{display:block;width:100%;height:auto;border-radius:12px}.bf .zz{transition:opacity 1.2s}.bf .fly{transition:opacity 1.2s}
.bf .wing{transform-box:fill-box;animation:flap .35s ease-in-out infinite alternate}.bf .wl{transform-origin:100% 50%}.bf .wr{transform-origin:0 50%}@keyframes flap{to{scale:.25 1}}
.bf .path{animation:bfp 9s ease-in-out infinite}@keyframes bfp{0%{translate:0 0}25%{translate:140px -50px}50%{translate:260px 10px}75%{translate:120px 40px}100%{translate:0 0}}
.bf .zzz text{animation:zz 2.4s ease-in-out infinite}@keyframes zz{0%{opacity:0;translate:0 0}50%{opacity:1}100%{opacity:0;translate:10px -20px}}
.bf .m1,.bf .m2{transition:opacity 1s}.bf.mir .m1{animation:mA 6s infinite}.bf.mir .m2{animation:mB 6s infinite}@keyframes mA{0%,40%{opacity:1}50%,90%{opacity:0}100%{opacity:1}}@keyframes mB{0%,40%{opacity:0}50%,90%{opacity:1}100%{opacity:0}}`);
const bfly=(s,c1,c2)=>`<g transform="scale(${s})"><path class="wing wl" d="M0,0 Q-22,-26 -30,-6 Q-26,6 0,2Z M0,2 Q-18,20 -10,24 Q-2,20 0,4Z" fill="${c1}" stroke="#14120f" stroke-width="1"/><path class="wing wr" d="M0,0 Q22,-26 30,-6 Q26,6 0,2Z M0,2 Q18,20 10,24 Q2,20 0,4Z" fill="${c2}" stroke="#14120f" stroke-width="1"/><path d="M0,-6 L0,20" stroke="#14120f" stroke-width="3" stroke-linecap="round"/><path d="M0,-6 q-4,-8 -8,-10 M0,-6 q4,-8 8,-10" stroke="#14120f" stroke-width="1.2" fill="none"/></g>`;
const BFS=[
{t:'莊周在樹下睡著了',d:'「昔者莊周夢為胡蝶」：從前，莊周夢見自己變成了蝴蝶。'},
{t:'栩栩然胡蝶也',d:'「栩栩然胡蝶也，自喻適志與！不知周也。」他是一隻翩翩起舞的蝴蝶，自由自在，十分快意，完全不知道自己是莊周。',m:'夢中的蝴蝶不覺得自己「其實是莊周」。那一刻，牠就是蝴蝶。'},
{t:'俄然覺，則蘧蘧然周也',d:'忽然醒來，驚疑之間，自己分明是莊周。',m:'可是，憑甚麼說醒來的才是「真」的？'},
{t:'不知周之夢為胡蝶與？胡蝶之夢為周與？',d:'不知道是莊周夢見自己變成蝴蝶，還是蝴蝶夢見自己變成莊周？莊子說：「周與胡蝶，則必有分矣。此之謂物化。」',m:'和笛卡兒一樣，莊子也在問夢與醒怎樣分辨；但笛卡兒要找到確定的「我」，莊子卻要我們放下對單一身份的執著，接受萬物的流轉（物化）。'}];
AN.butterfly=el=>{stepper(el,'莊周夢蝶（《莊子·齊物論》）',BFS,(stage,i)=>{
  if(!stage.firstChild)stage.innerHTML=`<div class="bf"><svg viewBox="0 0 640 260" role="img" aria-label="莊周夢蝶"><rect width="640" height="260" fill="#1c2430"/><circle cx="560" cy="50" r="18" fill="#f4f1e2" opacity=".85"/>
    <path d="M0,220 Q320,200 640,222 L640,260 L0,260Z" fill="#2e4a2a"/>
    <path d="M110,222 L106,110 L122,110 L118,222Z" fill="#5a4030"/><circle cx="114" cy="92" r="52" fill="#3e5a32"/><circle cx="80" cy="112" r="34" fill="#456e32"/><circle cx="150" cy="110" r="34" fill="#3a5a2c"/>
    ${[[340,214,'#ff9bb0'],[400,218,'#f2c94c'],[470,212,'#b97ad1'],[520,216,'#ff9bb0'],[290,216,'#f2c94c']].map(([x,y,c])=>`<path d="M${x},${y+8} v-14" stroke="#4f7a39" stroke-width="2"/><circle cx="${x}" cy="${y-8}" r="6" fill="${c}"/>`).join('')}
    <g class="zz"><g transform="translate(170,212)"><ellipse cx="40" cy="-6" rx="46" ry="10" fill="#d9d2c3"/><circle cx="-6" cy="-12" r="11" fill="#f0d2b0"/><path d="M-16,-16 Q-8,-28 4,-18" fill="#2b2622"/><circle cx="-8" cy="-26" r="4" fill="#2b2622"/><path d="M-2,-4 q4,-12 0,-24" stroke="#efede8" stroke-width="4" fill="none"/></g>
     <g class="zzz">${['z','z','Z'].map((z,k)=>`<text x="${180+k*12}" y="${180-k*12}" fill="#cfe8ff" font-size="${14+k*4}" style="animation-delay:${k*.6}s">${z}</text>`).join('')}</g></g>
    <g class="fly"><g class="path"><g transform="translate(300,140)">${bfly(1.4,'#ffb35a','#ff8a3d')}</g></g></g>
    <g class="m1" opacity="0"><rect x="220" y="20" width="260" height="70" rx="35" fill="#f2eee4"/><text x="350" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#14120f">莊周夢見自己是蝴蝶？</text><g transform="translate(350,72)">${bfly(.6,'#ffb35a','#ff8a3d')}</g></g>
    <g class="m2" opacity="0"><rect x="220" y="20" width="260" height="70" rx="35" fill="#ffe3b0"/><text x="350" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#14120f">還是蝴蝶夢見自己是莊周？</text><g transform="translate(350,80)"><circle cx="0" cy="-8" r="7" fill="#f0d2b0"/><path d="M-7,0 L7,0 L8,10 L-8,10Z" fill="#d9d2c3"/></g></g></svg></div>`;
  const bf=stage.querySelector('.bf'),zz=stage.querySelector('.zz'),fly=stage.querySelector('.fly');
  zz.setAttribute('opacity',i==1?.25:1);fly.setAttribute('opacity',i==1||i==3?1:0);stage.querySelector('.zzz').setAttribute('opacity',i<=1?1:0);
  bf.classList.toggle('mir',i==3);stage.querySelector('.m1').setAttribute('opacity',i==3?1:0);stage.querySelector('.m2').setAttribute('opacity',i==3?1:0);
  const head=stage.querySelector('.zz g circle');})(0);};
AN.haoliang=E.dialogue({title:'濠梁之辯（《莊子·秋水》）',boardTitle:'論證的攻防',
cast:{zz:{n:'莊子',id:'zhuangzi',side:'l'},hs:{n:'惠施',id:'huishi',side:'r'}},
lines:[
{w:'_',t:'莊子與惠子遊於濠梁之上。'},
{w:'zz',t:'鯈魚出遊從容，是魚之樂也。<small>白話：白魚游得悠閒自在，這是魚的快樂啊。</small>'},
{w:'hs',t:'子非魚，安知魚之樂？<small>白話：你不是魚，怎知道魚快樂？</small>',b:[{id:1,t:'惠施的原則：只有魚自己才知道魚的感受',why:'他心問題的古代版本'}]},
{w:'zz',t:'子非我，安知我不知魚之樂？<small>白話：你不是我，怎知道我不知道魚快樂？</small>',b:[{id:2,t:'莊子反擊（歸謬）：照你的原則，你也不能知道我'}]},
{w:'hs',t:'我非子，固不知子矣；子固非魚也，子之不知魚之樂，全矣！<small>白話：我不是你，當然不知道你；你也不是魚，所以你不知道魚的快樂，這就完全確定了！</small>',b:[{id:2,s:'broken',why:'惠施接受了這一步，反而用它加強自己的論證'},{id:3,t:'惠施：所以你不知道魚，論證完成'}]},
{w:'zz',t:'請循其本。子曰「汝安知魚樂」云者，既已知吾知之而問我。我知之濠上也。<small>白話：回到最初。你問「你怎樣知道魚快樂」，說明你已經知道我知道了，才來問我。我是在這濠水橋上知道的。</small>',b:[{id:4,t:'莊子的轉身：「安知」可解作「怎樣知道」，也可解作「在哪裏知道」',why:'我是在此時此地、直接感受到的'}]},
{w:'_',t:'誰贏了？從邏輯上看，莊子似乎利用了「安」字的歧義。但也有人認為莊子的重點是：知識總是在具體處境中發生，人與魚在濠水上的感通，本身就是一種知道。這個問題，至今仍有爭論。'}]});
at('l6-3',3,'butterfly');at('l6-3',4,'haoliang');

/* ================= 6-5 緣起之網 ================= */
css(`.wb svg{display:block;width:100%;height:auto;border-radius:12px;background:#14120f}.wb .nd{cursor:pointer;transition:opacity .6s}.wb .nd.dead{opacity:.18}.wb .nd.cut circle{stroke:#ff7b62;stroke-dasharray:4 4}
.wb .ed{stroke-dasharray:4 6;animation:wr 1.4s linear infinite;transition:opacity .6s}.wb .ed.dead{opacity:.08}@keyframes wr{to{stroke-dashoffset:-20}}`);
const WN={sun:['太陽',540,50],sea:['海洋',600,170],cloud:['雲',440,60],rain:['雨水',380,130],soil:['泥土',150,250],seed:['種子',80,170],rice:['稻米',260,190],farmer:['農夫',150,90],food:['一碗飯',360,250],you:['你',480,300],air:['空氣',600,240],parents:['父母',620,320]};
const WD={cloud:['sun','sea'],rain:['cloud'],rice:['seed','soil','rain','sun','farmer'],farmer:['food','air'],food:['rice'],you:['food','air','parents'],seed:['rice'],sea:['rain']};
AN.web=el=>{const cut=new Set();
  el.innerHTML=head('互動','緣起之網：此有故彼有，此滅故彼滅')+`<div class="wb"><svg viewBox="0 0 680 360" role="img" aria-label="緣起之網"></svg></div><div class="an-ctl" style="justify-content:flex-start"><button class="an-b" data-re>全部恢復</button></div><div class="an-cap" style="min-height:96px"></div>`;
  const sv=el.querySelector('svg'),cap=el.querySelector('.an-cap');
  const alive=()=>{const a={};Object.keys(WN).forEach(k=>a[k]=!cut.has(k));let ch=true;while(ch){ch=false;Object.keys(WN).forEach(k=>{if(a[k]&&(WD[k]||[]).some(d=>!a[d])){a[k]=false;ch=true}})}return a};
  const draw=()=>{const a=alive();
    sv.innerHTML=Object.entries(WD).flatMap(([k,ds])=>ds.map(d=>{const[,x1,y1]=WN[d],[,x2,y2]=WN[k];return `<path class="ed ${a[k]&&a[d]?'':'dead'}" d="M${x1},${y1} Q${(x1+x2)/2+20},${(y1+y2)/2-20} ${x2},${y2}" stroke="#ffd23f" stroke-width="1.8" fill="none" opacity=".6"/>`})).join('')
     +Object.entries(WN).map(([k,[t,x,y]])=>`<g class="nd ${a[k]?'':'dead'} ${cut.has(k)?'cut':''}" data-n="${k}" tabindex="0" role="button" aria-label="${t}"><circle cx="${x}" cy="${y}" r="${k=='you'?30:26}" fill="${k=='you'?'#c2311d':'#26221d'}" stroke="#ffd23f" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="#f2eee4" font-size="${t.length>2?13:15}" font-weight="700">${t}</text></g>`).join('');
    const dead=Object.keys(WN).filter(k=>!a[k]);
    cap.innerHTML=!cut.size?'<p>每個圓圈都依賴其他條件而存在，箭頭表示「依賴」。點擊任何一個圓圈，令它「滅」，看看還有甚麼會跟著消失。</p>'
      :`<p>你令「${[...cut].map(k=>WN[k][0]).join('、')}」滅去，結果 ${dead.length} 樣東西都不能存在：${dead.map(k=>WN[k][0]).join('、')}。這就是「此無故彼無，此滅故彼滅」。</p><p>沒有任何一個圓圈能獨立自存，包括「你」。佛學稱之為「無自性」，龍樹稱之為「空」：不是甚麼都沒有，而是一切都在關係之中。</p>`};
  sv.addEventListener('click',e=>{const g=e.target.closest('.nd');if(!g)return;const k=g.dataset.n;cut.has(k)?cut.delete(k):cut.add(k);draw()});
  sv.addEventListener('keydown',e=>{const g=e.target.closest('.nd');if(g&&(e.key=='Enter'||e.key==' ')){e.preventDefault();const k=g.dataset.n;cut.has(k)?cut.delete(k):cut.add(k);draw()}});
  el.querySelector('[data-re]').addEventListener('click',()=>{cut.clear();draw()});draw();};
at('l6-5',1,'web');

/* ================= 6-6 格竹與龍場悟道 ================= */
css(`.bb svg{display:block;width:100%;height:auto;border-radius:12px}.bb .sky{transition:fill 1s}.bb .hp i{display:block;height:8px;border-radius:5px;background:#3a362f;overflow:hidden;margin-top:4px}.bb .hp b{display:block;height:100%;background:#7fd49a;transition:width .8s,background .8s}
.bb .glow{opacity:0;transition:opacity 1.5s}.bb.wake .glow{opacity:1}.bb .glow circle{animation:gl 2.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes gl{to{scale:1.25;opacity:.5}}
.bb .bam{transform-box:fill-box;transform-origin:50% 100%;animation:sway 4s ease-in-out infinite alternate}@keyframes sway{to{rotate:2deg}}
.bb .zx[hidden]{display:none}.bb .zx{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin-top:10px;font:700 16px "Noto Serif TC",serif;text-align:center}.bb .zx div{background:#1c1915;border-radius:12px;padding:12px}.bb .zx span{color:#ffd23f;font-size:22px;animation:gl 1s ease-in-out infinite alternate}`);
const BBS=[
{t:'照朱熹的方法「格」竹子',d:'年輕的王陽明相信朱熹「即物窮理」的方法：每一件事物都有理，研究得夠深就能明白。他和朋友對著院子的竹子，日夜苦思竹子的理。',m:'理在外物之中，要向外尋找。'},
{t:'七日之後，病倒了',d:'朋友三天就病倒了；王陽明撐到第七天，也病倒了，一無所得。他開始懷疑：聖人之道，真的要這樣從外物中逐一尋找嗎？',m:'問題不在他不夠努力，而在方向錯了？'},
{t:'龍場悟道（1508）',d:'多年後，他因得罪權貴被貶到貴州龍場，環境極其艱苦。一個深夜，他忽然大悟：「聖人之道，吾性自足，向之求理於事物者誤也。」理不在竹子上，而在我心中。',m:'心即理：孝的理不在父母身上，而在我愛父母的心中。'},
{t:'知行合一',d:'有人說：很多人知道應該孝順卻做不到，可見知和行是兩回事。王陽明說：「知而不行，只是未知。」就像見到美色就自然喜歡，聞到臭味就自然討厭：看見和喜歡是同時的，不是先知道、再決定去喜歡。',m:'真正的道德知識，本身就包含行動的力量。'}];
AN.bamboo=el=>{let day=1,timer;stepper(el,'王陽明：格竹七日與龍場悟道',BBS,(stage,i)=>{clearInterval(timer);
  if(!stage.firstChild)stage.innerHTML=`<div class="bb"><svg viewBox="0 0 640 260" role="img" aria-label="王陽明格竹"><rect class="sky" width="640" height="260" fill="#8fb8d8"/><g class="sunm"><circle cx="560" cy="50" r="20" fill="#ffe27a"/></g>
    <path d="M0,220 L640,220 L640,260 L0,260Z" fill="#4a5a3a"/>
    <g class="grove">${[380,420,450,490,530,570].map((x,k)=>`<g class="bam" style="animation-delay:${-k*.7}s"><path d="M${x},220 L${x},${50+k*8}" stroke="#5f8a3e" stroke-width="8"/>${[0,1,2,3,4].map(j=>`<path d="M${x-5},${200-j*32} h10" stroke="#3e5a2e" stroke-width="2"/>`).join('')}<path d="M${x},${90+k*8} q20,-6 34,4 M${x},${130+k*8} q-20,-6 -32,4" stroke="#5f8a3e" stroke-width="4" fill="none" stroke-linecap="round"/></g>`).join('')}</g>
    <g class="cave" opacity="0"><path d="M300,220 Q300,60 470,60 Q640,60 640,220Z" fill="#2a241d"/><path d="M360,220 Q360,110 470,110 Q580,110 580,220Z" fill="#14120f"/></g>
    <g class="wang"><g transform="translate(250,220)"><g class="sit"><ellipse cx="0" cy="-6" rx="30" ry="8" fill="#33465a"/><path d="M-16,-60 Q0,-66 16,-60 L18,-8 L-18,-8Z" fill="#33465a"/><circle cx="0" cy="-74" r="13" fill="#f0d2b0"/><path d="M-12,-80 L12,-80 L10,-94 Q0,-100 -10,-94Z" fill="#1d1a17"/><path d="M-4,-64 q4,10 8,0" stroke="#2b2622" stroke-width="2" fill="none"/></g>
     <g class="glow"><circle cx="0" cy="-44" r="34" fill="#ffd23f" opacity=".35"/><circle cx="0" cy="-44" r="12" fill="#fff6d0"/><text x="0" y="-122" text-anchor="middle" fill="#ffd23f" font-size="18" font-weight="900">心即理</text></g></g></g>
    <text class="dl" x="20" y="34" fill="#14120f" font-size="16" font-weight="700"></text></svg><div class="hp" style="color:#d6d0c3;font-size:14px;margin-top:8px">精神與健康<i><b style="width:100%"></b></i></div><div class="zx" hidden><div>看見美色<br><small style="color:#a8a294;font-size:13px">知</small></div><span>＝</span><div>自然喜歡<br><small style="color:#a8a294;font-size:13px">行</small></div></div></div>`;
  const bb=stage.querySelector('.bb'),sky=stage.querySelector('.sky'),dl=stage.querySelector('.dl'),hp=stage.querySelector('.hp b'),sit=stage.querySelector('.sit');
  bb.classList.toggle('wake',i>=2);stage.querySelector('.cave').setAttribute('opacity',i==2?1:0);stage.querySelector('.grove').setAttribute('opacity',i==2?0:1);stage.querySelector('.zx').hidden=i!=3;
  sit.setAttribute('transform',i==1?'translate(30,0) rotate(80)':'');stage.querySelector('.hp').style.display=i<=1?'':'none';
  if(i==0){day=1;const tk=()=>{if(!el.isConnected){clearInterval(timer);return}const night=day%2==0;sky.setAttribute('fill',night?'#1c2430':'#8fb8d8');dl.setAttribute('fill',night?'#f2eee4':'#14120f');dl.textContent=`第 ${Math.ceil(day/2)} 日${night?'（夜）':''}`;hp.style.width=Math.max(15,100-day*6)+'%';hp.style.background=day>9?'#ffd23f':'#7fd49a';day=day>=13?1:day+1};tk();timer=setInterval(tk,reduce()?3000:1100)}
  else{sky.setAttribute('fill',i==1?'#5a6070':i==2?'#0f1626':'#2c3a4a');dl.textContent=i==1?'第 7 日：病倒':i==2?'貴州龍場':'';dl.setAttribute('fill','#f2eee4');hp.style.width=i==1?'8%':'100%';hp.style.background=i==1?'#ff7b62':'#7fd49a'}})(0);};
at('l6-6',2,'bamboo');
})();
