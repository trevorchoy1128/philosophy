/* 互動對話引擎：你親自參與對話，選擇回應，走不同分支
   用法：AN.名字=window.ANIM_ENGINES.talk({
     title:'標題', intro:'開場說明（可選）', boardTitle:'看板標題',
     cast:{so:{n:'蘇格拉底',id:'socrates'}, ...},        // NPC；id 為人物 id 會顯示頭像，否則用 c 顏色
     you:'你的角色名（例如「你（扮演將軍拉凱斯）」）',
     start:'a',
     nodes:{
       a:{w:'so',t:'NPC 說的話',b:[看板事件], next:'b'},          // next：自動接下一個節點
       b:{w:'so',t:'……', choices:[{t:'你的回應',go:'c',b:[看板事件],tag:'good|weak|bold'}]},
       c:{w:'_',t:'旁白'},                                          // w:'_' 為旁白
       z:{w:'so',t:'……',end:true,sum:'結局總結（可含 HTML）'}
     }
   })
   看板事件：{id:'d1',t:'文字',s:'broken|good',why:'小字說明'}（同 id 會更新）
*/
(function(){
const K=window.ANIM_KIT,E=window.ANIM_ENGINES;if(!K||!E)return;
const {css,head,av,reduce}=K;
css(`.tk{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:18px}
.tk-log{max-height:480px;min-height:280px;overflow:auto;padding-right:4px;scroll-behavior:smooth}
.tk-m{display:flex;gap:10px;align-items:flex-start;margin:0 0 12px;animation:tkIn .4s ease-out}@keyframes tkIn{from{opacity:0;translate:0 10px}}
.tk-m>div{background:#24201b;border-radius:14px;padding:10px 14px;max-width:86%}.tk-m b{display:block;font-size:13px;color:#a8a294}.tk-m p{margin:2px 0 0;color:#f2eee4;font-size:16.5px;line-height:1.75}.tk-m p small{display:block;color:#a8a294;font-size:14px;margin-top:4px}
.tk-m.me{flex-direction:row-reverse;text-align:right}.tk-m.me>div{background:#c2311d}.tk-m.me b{color:#ffd0c4}.tk-m.me p{color:#fff}
.tk-ini{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;color:#fff;font:900 17px "Noto Serif TC",serif;flex:none}
.tk-n0{text-align:center;color:#a8a294;font-size:14.5px;margin:4px 0 14px;font-style:italic;animation:tkIn .4s}
.tk-typing{display:flex;gap:5px;padding:12px 16px;background:#24201b;border-radius:14px;width:max-content;margin:0 0 12px 52px}.tk-typing i{width:7px;height:7px;border-radius:50%;background:#a8a294;animation:tkDot 1s infinite}.tk-typing i:nth-child(2){animation-delay:.15s}.tk-typing i:nth-child(3){animation-delay:.3s}@keyframes tkDot{50%{opacity:.25;translate:0 -3px}}
.tk-ch{display:grid;gap:8px;margin-top:12px}.tk-ch button{min-height:52px;text-align:start;border-radius:14px;border:1.5px solid #4a463e;background:#1c1915;color:#f2eee4;padding:10px 14px;line-height:1.55;font-size:15.5px;transition:border-color .2s,background .2s,translate .2s;animation:tkIn .4s backwards}
.tk-ch button:hover,.tk-ch button:focus-visible{border-color:#ff7b62;background:#26201a;translate:3px 0}.tk-ch button::before{content:"你說：";color:#ff9b86;font-size:12.5px;display:block}
.tk-ch-h{font-size:13px;color:#ffd23f;margin-top:6px}
.tk-board{background:#1c1915;border:1px solid #3a362f;border-radius:14px;padding:14px;align-self:start}.tk-board h5{margin:0 0 10px;font:700 15px "Noto Serif TC",serif;color:#ff9b86}
.tk-it{border-radius:10px;padding:9px 12px;margin-bottom:8px;background:#26221d;font-size:15px;transition:all .4s}.tk-it small{display:block;color:#a8a294;font-size:13px}
.tk-it.broken{background:#3a1f1a;text-decoration:line-through;text-decoration-color:#ff7b62;color:#c9a39a}.tk-it.broken small{text-decoration:none;color:#ffb3a3}.tk-it.good{background:#1f3326}.tk-it.fl{animation:tkFl .9s}@keyframes tkFl{0%{box-shadow:0 0 0 0 rgb(255 123 98/.8)}100%{box-shadow:0 0 0 12px rgb(255 123 98/0)}}
.tk-path{display:flex;gap:4px;flex-wrap:wrap;margin-top:10px}.tk-path span{width:10px;height:10px;border-radius:50%;background:#4a463e}.tk-path span.g{background:#7fd49a}.tk-path span.w{background:#ffd23f}.tk-path span.b{background:#7fb0e6}
.tk-end{background:#26201a;border:1.5px solid #ffd23f;border-radius:14px;padding:14px 16px;margin-top:10px;color:#d6d0c3;animation:tkIn .5s}.tk-end h4{margin:0 0 6px;font:700 18px "Noto Serif TC",serif;color:#ffd23f}
.tk-intro{color:#d6d0c3;margin:0 0 12px}
@media(max-width:760px){.tk{grid-template-columns:1fr}.tk-log{max-height:420px}}`);
function talk(o){return el=>{
  el.innerHTML=head('你來對話',o.title)+(o.intro?`<p class="tk-intro">${o.intro}</p>`:'')+`<div class="tk"><div><div class="tk-log" aria-live="polite"></div><div class="tk-ch"></div></div><div class="tk-board"><h5>${o.boardTitle||'對話看板'}</h5><div class="tk-bd"></div><div class="tk-path" aria-label="你的選擇路徑"></div></div></div>
   <div class="an-ctl" style="justify-content:flex-start"><button class="an-b" data-re>↺ 重新開始</button><button class="an-b" data-un disabled>↶ 收回上一個選擇</button></div>`;
  const log=el.querySelector('.tk-log'),ch=el.querySelector('.tk-ch'),bd=el.querySelector('.tk-bd'),pathEl=el.querySelector('.tk-path'),un=el.querySelector('[data-un]');
  let hist=[],board=[],path=[],timer=0,gen=0;
  const bubble=(w,t)=>{if(w=='_')return `<p class="tk-n0">${t}</p>`;if(w=='me')return `<div class="tk-m me"><span class="tk-ini" style="background:#8f2a1c">你</span><div><b>${o.you||'你'}</b><p>${t}</p></div></div>`;
    const c=o.cast[w]||{n:w,c:'#4a463e'};return `<div class="tk-m">${c.id&&K.PP(c.id)?av(c.id,42):`<span class="tk-ini" style="background:${c.c||'#4a463e'}">${c.n[0]}</span>`}<div><b>${c.n}</b><p>${t}</p></div></div>`};
  const applyB=evs=>(evs||[]).forEach(ev=>{const f=board.find(x=>x.id==ev.id);if(f)Object.assign(f,ev,{fl:1});else if(ev.t)board.push({...ev,fl:1})});
  const drawB=()=>{bd.innerHTML=board.length?board.map(x=>`<div class="tk-it ${x.s||''} ${x.fl?'fl':''}">${x.t}${x.why?`<small>${x.why}</small>`:''}</div>`).join(''):'<p class="tk-n0" style="margin:0">（隨對話更新）</p>';board.forEach(x=>x.fl=0);
    pathEl.innerHTML=path.map(t=>`<span class="${t=='good'?'g':t=='weak'?'w':t=='bold'?'b':''}"></span>`).join('')};
  const scroll=()=>{log.scrollTop=log.scrollHeight};
  const show=(id,g)=>{if(g!==gen)return;const n=o.nodes[id];if(!n)return;ch.innerHTML='';
    const say=()=>{if(g!==gen)return;const ty=log.querySelector('.tk-typing');if(ty)ty.remove();log.insertAdjacentHTML('beforeend',bubble(n.w,n.t));applyB(n.b);drawB();scroll();
      if(n.end){ch.innerHTML=`<div class="tk-end"><h4>對話結束</h4>${n.sum||''}<p style="margin:8px 0 0;font-size:14px;color:#a8a294">按「重新開始」，試試另一條路。</p></div>`;scroll();return}
      if(n.choices){ch.innerHTML=n.choices.map((c,k)=>`<button data-k="${k}" style="animation-delay:${k*.08}s">${c.t}</button>`).join('');ch.dataset.node=id;scroll();return}
      if(n.next)show(n.next,g)};
    if(n.w!='_'&&!reduce()){log.insertAdjacentHTML('beforeend','<div class="tk-typing" aria-hidden="true"><i></i><i></i><i></i></div>');scroll();timer=setTimeout(say,Math.min(1400,500+String(n.t).length*12))}else timer=setTimeout(say,reduce()?0:250)};
  const start=()=>{gen++;clearTimeout(timer);hist=[];board=[];path=[];log.innerHTML='';drawB();un.disabled=true;show(o.start,gen)};
  ch.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const n=o.nodes[ch.dataset.node],c=n.choices[+b.dataset.k];
    hist.push({html:log.innerHTML,board:JSON.parse(JSON.stringify(board)),path:path.slice(),node:ch.dataset.node});un.disabled=false;
    ch.innerHTML='';log.insertAdjacentHTML('beforeend',bubble('me',c.t));applyB(c.b);path.push(c.tag||'');drawB();scroll();gen++;const g=gen;timer=setTimeout(()=>show(c.go,g),reduce()?0:350)});
  un.addEventListener('click',()=>{const h=hist.pop();if(!h)return;gen++;clearTimeout(timer);log.innerHTML=h.html;board=h.board;path=h.path;drawB();un.disabled=!hist.length;const g=gen;
    const n=o.nodes[h.node];ch.innerHTML=n.choices.map((c,k)=>`<button data-k="${k}">${c.t}</button>`).join('');ch.dataset.node=h.node;scroll()});
  el.querySelector('[data-re]').addEventListener('click',start);
  let started=false;new IntersectionObserver((es,io)=>{if(es[0].isIntersecting&&!started){started=true;start();io.disconnect()}},{threshold:.2}).observe(el);
  if(!('IntersectionObserver' in window))start();};}
E.talk=talk;

/* 示範：你來當拉凱斯 */
window.ANIMS.t_laches=talk({title:'你來當將軍：回答蘇格拉底「甚麼是勇氣？」',boardTitle:'你的定義',you:'你（扮演將軍拉凱斯）',
intro:'你是身經百戰的雅典將軍。蘇格拉底要問你一個看似簡單的問題。選擇你的回答，看看他會怎樣追問。',
cast:{so:{n:'蘇格拉底',id:'socrates'}},start:'a',nodes:{
a:{w:'so',t:'將軍，你一生在戰場上，一定最明白。請告訴我：甚麼是勇氣？',choices:[
 {t:'勇氣就是在戰場上守住崗位，不退縮。',go:'b1',b:[{id:'d1',t:'定義：勇氣 = 守住崗位、不退縮'}],tag:'good'},
 {t:'勇氣就是不怕死。',go:'b2',b:[{id:'d1',t:'定義：勇氣 = 不怕死'}],tag:'bold'},
 {t:'勇氣就是像我這樣的人所擁有的東西。',go:'b3',b:[{id:'d1',t:'定義：勇氣 = 「像我這樣的人」擁有的東西'}],tag:'weak'}]},
b3:{w:'so',t:'你給我的是一個例子，而不是一個定義。如果我問你甚麼是「快」，你說「像賽跑選手那樣」，我還是不知道快是甚麼。所有勇敢的人共同有甚麼？',b:[{id:'d1',s:'broken',why:'只是舉例，沒有說出共通的本質'}],next:'a2'},
a2:{w:'so',t:'再試一次吧。',choices:[{t:'那麼，勇氣就是守住崗位，不退縮。',go:'b1',b:[{id:'d2',t:'定義：勇氣 = 守住崗位、不退縮'}],tag:'good'},{t:'勇氣就是不怕死。',go:'b2',b:[{id:'d2',t:'定義：勇氣 = 不怕死'}],tag:'bold'}]},
b1:{w:'so',t:'說得好。可是有些騎兵一邊撤退一邊作戰，佯裝敗退再回頭反攻。他們沒有守住崗位，卻不勇敢嗎？',choices:[
 {t:'嗯……他們也是勇敢的。我的定義太窄了。',go:'c1',b:[{id:'d1',s:'broken',why:'反例：佯退反擊的騎兵'},{id:'d2',s:'broken',why:'反例：佯退反擊的騎兵'}],tag:'good'},
 {t:'不，撤退就是懦弱，那些騎兵不算勇敢。',go:'c2',tag:'weak'}]},
c2:{w:'so',t:'那麼斯巴達人在溫泉關戰役中，衝向波斯人，再假裝撤退引敵人追擊，然後回頭擊潰他們。斯巴達人是懦夫嗎？',choices:[{t:'……好吧，他們當然不是懦夫。我收回。',go:'c1',b:[{id:'d1',s:'broken',why:'反例：斯巴達人的佯退'},{id:'d2',s:'broken',why:'反例：斯巴達人的佯退'}],tag:'good'}]},
b2:{w:'so',t:'不怕死……一個醉漢也不怕死，一個不明白危險的小孩也不怕死。他們勇敢嗎？',choices:[
 {t:'不，他們只是不知道危險。勇氣要明白危險，仍然堅持。',go:'c1',b:[{id:'d1',s:'broken',why:'反例：醉漢、小孩不怕死，卻不是勇敢'},{id:'d2',s:'broken',why:'反例：醉漢、小孩'}],tag:'good'},
 {t:'對，他們也算勇敢。',go:'c3',tag:'weak'}]},
c3:{w:'so',t:'那麼一個人因為喝醉了，衝出馬路去撞汽車，我們應該讚美他的勇氣嗎？如果勇氣是美德，它怎可以來自糊塗？',choices:[{t:'你說得對，勇氣不能來自糊塗。',go:'c1',b:[{id:'d1',s:'broken',why:'勇氣是美德，不能來自糊塗'},{id:'d2',s:'broken',why:'勇氣是美德，不能來自糊塗'}],tag:'good'}]},
c1:{w:'so',t:'我想問的是所有情況下的勇氣：戰場上、海上、面對疾病和貧窮的，甚至抵抗慾望的。它們共同的是甚麼？',choices:[
 {t:'勇氣就是靈魂的一種堅持。',go:'d1',b:[{id:'e1',t:'定義：勇氣 = 靈魂的堅持'}],tag:'good'},
 {t:'勇氣就是知道甚麼值得害怕、甚麼不值得害怕。',go:'d2',b:[{id:'e1',t:'定義：勇氣 = 知道甚麼值得害怕'}],tag:'bold'}]},
d1:{w:'so',t:'勇氣是美好的事嗎？那麼愚蠢的堅持呢？明知是錯還固執到底，這也美好嗎？',choices:[
 {t:'不美好。那就是「有智慧的堅持」吧。',go:'e1',b:[{id:'e1',s:'broken',why:'反例：愚蠢的堅持'},{id:'e2',t:'定義：勇氣 = 有智慧的堅持'}],tag:'good'},
 {t:'愚蠢的堅持也是勇氣，只是用錯了地方。',go:'e3',tag:'bold'}]},
e3:{w:'so',t:'有趣。那麼勇氣本身就不一定是好的？可是你剛才同意勇氣是美德。美德怎可以不好？你必須放棄其中一個說法。',choices:[{t:'那我放棄「愚蠢的堅持也是勇氣」，改說有智慧的堅持。',go:'e1',b:[{id:'e1',s:'broken',why:'與「勇氣是美德」矛盾'},{id:'e2',t:'定義：勇氣 = 有智慧的堅持'}],tag:'good'}]},
e1:{w:'so',t:'一個人知道援軍快到、敵人比自己弱，於是堅持作戰；另一個人沒有這些把握，仍然堅持。誰更勇敢？',choices:[
 {t:'當然是沒有把握的那個。',go:'f1',tag:'good'},{t:'有把握的那個，因為他更有智慧。',go:'f2',tag:'bold'}]},
f1:{w:'so',t:'可是他的堅持比較「不智慧」。我們剛說有智慧的堅持才是勇氣，現在卻說較不智慧的更勇敢。你看，我們又困住了。',b:[{id:'e2',s:'broken',why:'矛盾：越有把握，反而越不勇敢？'}],next:'g'},
f2:{w:'so',t:'但我們一般會說，明知形勢不利仍然堅持的人才最勇敢。如果勇氣只是精明的計算，那和商人計算利潤有甚麼分別？',b:[{id:'e2',s:'broken',why:'把勇氣變成計算，失去了勇氣的意思'}],next:'g'},
d2:{w:'so',t:'這是我的朋友尼西亞斯的說法。但如果勇氣是一種「知識」，醫生最知道疾病的危險，那他是否面對疾病最勇敢的人？而且，知道甚麼值得害怕，就要知道未來的好與壞；這不就變成了關於一切好壞的知識，也就是全部美德？那勇氣和其他美德還有甚麼分別？',b:[{id:'e1',s:'broken',why:'勇氣變成了「全部美德」，失去了自己的特點'}],next:'g'},
g:{w:'_',t:'你沉默了一會兒。你明明知道甚麼是勇氣，卻說不出來。',choices:[{t:'我竟然說不出心中明明知道的東西，真令人惱火！',go:'h',tag:'good'},{t:'也許勇氣根本無法定義。',go:'h2',tag:'bold'}]},
h:{w:'so',t:'不要灰心，將軍。我們至少知道了自己不知道甚麼，這比以為自己知道更好。也許我們都該像勇敢的人一樣，堅持追問下去。',end:true,sum:'<p>這正是《拉凱斯篇》的結局：對話以困惑（aporia）收場。你經歷了蘇格拉底的反詰法：每提出一個定義，就被反例或矛盾推翻。重點不是找到答案，而是看清自己的信念是否站得住。</p>'},
h2:{w:'so',t:'也許吧。但如果勇氣無法定義，我們怎樣教導年輕人勇敢？怎樣分辨勇敢和魯莽？我寧可承認自己暫時不知道，也不想太早放棄。',end:true,sum:'<p>你提出了一個二十世紀維根斯坦也會支持的想法：有些概念也許沒有精確定義（見第二單元「家族相似」）。蘇格拉底則代表另一種態度：即使暫時找不到答案，追問本身就有價值。</p>'}}});
K.at('l1-2',1,'t_laches');
})();
