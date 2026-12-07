const $=id=>document.getElementById(id);
const show=id=>{document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));window.scrollTo(0,0)};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const NAMES=()=>[$('n1').value||'الفريق الأول',$('n2').value||'الفريق الثاني'];
// ---------- أيقونات ----------
const IC={
general:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.6 1 1.3 1 2.1h5c0-.8.3-1.5 1-2.1A6 6 0 0 0 12 3z"/>',
jordan:'<path d="M3 20l6-10 4 6 3-4 5 8z"/><circle cx="17" cy="6" r="2"/>',
football:'<circle cx="12" cy="12" r="9"/><path d="M12 8l3.5 2.5-1.3 4h-4.4l-1.3-4z"/><path d="M12 3v5M20.5 9.5l-5 1M17.5 19l-3.3-4.5M6.5 19l3.3-4.5M3.5 9.5l5 1"/>',
islam:'<path d="M20 14.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 10.5z"/><path d="M17 4l.8 1.8 1.9.3-1.4 1.3.4 1.9-1.7-1-1.7 1 .4-1.9-1.4-1.3 1.9-.3z"/>',
logos:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
geo:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
science:'<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7.5 15h9"/>',
movies:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M7 6l2 4M12 6l2 4M17 6l2 4"/>',
history:'<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M3 10l9-6 9 6z"/>',
food:'<path d="M6 3v8a2 2 0 0 0 4 0V3M8 3v18M17 3c-2 1-3 4-3 7 0 2 1 3 3 3v8"/>',
board:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
chain:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
rev:'<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
order:'<path d="M9 6h12M9 12h12M9 18h12M3 6h2M3 12h2M3 18h2"/>'};
const COL={general:['#ffb347','#ff7e00'],jordan:['#ff5f6d','#c0153a'],football:['#43e97b','#12a15c'],islam:['#38d9a9','#0b8a6f'],logos:['#a18cd1','#6a3df0'],geo:['#4facfe','#1d6fd8'],science:['#ffd93d','#e29a00'],movies:['#f857a6','#b4136f'],history:['#c79a5b','#7a4b1e'],food:['#ff8a5c','#e0431d'],
 board:['#ff8a5c','#e0431d'],chain:['#4facfe','#1d6fd8'],rev:['#a18cd1','#6a3df0'],bolt:['#ffd93d','#e29a00'],order:['#43e97b','#12a15c'],_:['#7f7fd5','#4a3fa0']};
IC.cup='<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8"/>';
IC.clock='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
IC.shirt='<path d="M8 3L3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z"/>';
IC.flag='<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>';
IC.map='<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>';
IC.chat='<path d="M4 5h16v11H9l-5 4z"/>';
const PAL=[['#ff9a9e','#e8445f'],['#84fab0','#0fa070'],['#a1c4fd','#3a6fd8'],['#fbc2eb','#c04bd6'],['#ffd86f','#f2790f'],['#96e6a1','#1a9b6c'],['#fda085','#e0452b'],['#8ec5fc','#6a4be0'],['#f6d365','#d98a00'],['#5ee7df','#2f7fd6']];
const icOf=id=>{const c=(typeof CATEGORIES!=='undefined')&&CATEGORIES.find(x=>x.id===id);return (c&&c.icon)||id};
const svg=(k,c='ic')=>`<svg class="${c}" viewBox="0 0 24 24">${IC[icOf(k)]||IC[k]||IC.general}</svg>`;
const colStyle=k=>{let c=COL[k];if(!c){const i=CATEGORIES.findIndex(x=>x.id===k);c=i>=0?PAL[i%PAL.length]:COL._}return `--c1:${c[0]};--c2:${c[1]}`};
// ---------- الأكواد والرصيد ----------
const KEY='sj_state';
const st=()=>Object.assign({played:0,credits:0,usedCodes:[]},JSON.parse(localStorage.getItem(KEY)||'{}'));
const save=s=>localStorage.setItem(KEY,JSON.stringify(s));
function canPlay(){const s=st();return s.played<SETTINGS.freeGames||s.credits>0}
function consume(){const s=st();if(s.played>=SETTINGS.freeGames)s.credits--;s.played++;save(s);refresh()}
function refresh(){const s=st();$('gname').textContent=SETTINGS.gameName;document.title=SETTINGS.gameName;
 const free=Math.max(0,SETTINGS.freeGames-s.played);const t=free+s.credits;
 const m=t>0?('جلسات لعب متبقية: '+t):'ما عندك جلسات متبقية';$('credits').textContent=m;$('credits2').textContent=m;
 $('lockTitle').textContent=t>0?'عندك جلسات متبقية':'خلصت الألعاب المجانية';$('price').textContent=SETTINGS.price;$('per').textContent=SETTINGS.sessionsPerCode||5;
 $('wa').href='https://wa.me/'+SETTINGS.whatsapp+'?text='+encodeURIComponent('مرحبا، بدي كود للعبة '+SETTINGS.gameName+' (موقع زهقان)')}
$('haveCode').onclick=()=>show('lock');$('lockBack').onclick=()=>{refresh();show('hub')};
$('codeBtn').onclick=()=>{const c=$('codeIn').value.trim().toUpperCase();const s=st();
 const key=Object.keys(SETTINGS.codes).find(k=>k.toUpperCase()===c);
 if(!key)return $('codeMsg').textContent='الكود غير صحيح';
 const unl=SETTINGS.codes[key]>=1000; // كود المالك: يعمل دائما ويعيد الجلسات
 if(!unl&&s.usedCodes.includes(key))return $('codeMsg').textContent='هاد الكود مفعّل عندك أصلاً';
 if(unl){s.credits=Math.max(s.credits,SETTINGS.codes[key]);save(s);$('codeMsg').textContent='تم التفعيل! أصبحت الجلسات مفتوحة';$('codeIn').value='';refresh();return}
 s.usedCodes.push(key);s.credits+=SETTINGS.codes[key];save(s);$('codeMsg').textContent='تم التفعيل! أضفنا '+SETTINGS.codes[key]+' جلسات';$('codeIn').value='';refresh()};
$('start').onclick=()=>show('hub');$('hubBack').onclick=()=>show('home');
// ---------- القائمة ----------
const GAMES=[
 {k:'board',n:'لوحة الأسئلة',d:'٦ فئات و٣٦ سؤال، فريقين ومساعدات',f:()=>startBoard()},
 {k:'chain',n:'ولا كلمة',d:'كلمة تبدأ بآخر حرف من الكلمة السابقة',f:()=>startChain()},
 {k:'rev',n:'كلمات معكوسة',d:'خمنوا الكلمة الأصلية',f:()=>startRev()},
 {k:'bolt',n:'تحدي السرعة',d:'أسئلة سريعة ضد الوقت',f:()=>startSpeed()},
 {k:'order',n:'ترتيب',d:'رتبوا العناصر بالترتيب الصحيح',f:()=>startOrder()}];
$('hubgrid').innerHTML=GAMES.map((g,i)=>`<button class="gcard" style="${colStyle(g.k)};animation-delay:${i*.07}s" data-i="${i}">${svg(g.k)}<span>${g.n}<br><small>${g.d}</small></span></button>`).join('');
document.querySelectorAll('.gcard').forEach(b=>b.onclick=()=>{if(!canPlay())return show('lock');GAMES[b.dataset.i].f()});
// ---------- أدوات مشتركة ----------
let tm=null;
function stopTimer(){clearInterval(tm);tm=null}
function runCountdown(n,onTick,onEnd){stopTimer();let l=n;onTick(l,n);tm=setInterval(()=>{l--;onTick(l,n);if(l<=0){stopTimer();onEnd&&onEnd()}},1000)}
function ringSet(l,total,ringEl,fg,timerEl){fg.style.strokeDashoffset=283*(1-Math.max(l,0)/total);ringEl.classList.toggle('low',l<=5&&l>0);timerEl.textContent=Math.max(l,0)}
const ringHTML=(v)=>`<div class="ring" id="mring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" class="rbg"/><circle cx="50" cy="50" r="45" class="rfg" id="mfg"/></svg><div class="timer" id="mtimer">${v}</div></div>`;
function miniRing(n,onEnd){runCountdown(n,(l,t)=>ringSet(l,t,$('mring'),$('mfg'),$('mtimer')),onEnd)}
function miniScore(names,scores,turn){$('miniScore').innerHTML=[0,1].map(i=>`<div class="team ${'ab'[i]}${turn===i?' active':''}"><span>${names[i]}</span><b>${scores[i]}</b></div>`).join('')}
function openMini(title){$('miniTitle').textContent=title;show('mini')}
$('miniBack').onclick=()=>{stopTimer();refresh();show('hub')};
function finishWith(names,scores){stopTimer();$('fn1').textContent=names[0];$('fn2').textContent=names[1];$('fs1').textContent=scores[0];$('fs2').textContent=scores[1];
 $('winner').textContent=scores[0]===scores[1]?'تعادل!':'الفائز: '+names[scores[0]>scores[1]?0:1];show('win');if(scores[0]!==scores[1])confetti()}
function confetti(){const c=$('confetti');c.innerHTML='';const cols=['#ff3d81','#19c3ff','#ffd93d','#5af08f','#a18cd1','#ff8a00'];
 for(let i=0;i<70;i++){const e=document.createElement('i');e.style.cssText=`left:${Math.random()*100}%;background:${cols[i%6]};animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()*1.2}s`;c.append(e)}setTimeout(()=>c.innerHTML='',6000)}
$('again').onclick=()=>{$('confetti').innerHTML='';refresh();show('hub')};
const awardRow=(names,id)=>`<div class="row"><button class="btn tA" data-w="0">${names[0]}</button><button class="btn tB" data-w="1">${names[1]}</button><button class="btn ghost" data-w="-1">ولا أحد</button></div>`;
// ---------- ولا كلمة ----------
const nz=c=>({'أ':'ا','إ':'ا','آ':'ا','ى':'ي','ة':'ت','ؤ':'و','ئ':'ي'}[c]||c);
const EASY=Array.from('ابتجحخدرزسشصطعفقكلمنهوي');
// ---------- تتبع الأسئلة المعروضة (لكل متصفح) ----------
const SEEN2='sj_seen2';
function seenAll(){try{return JSON.parse(localStorage.getItem(SEEN2)||'{}')}catch(e){return {}}}
function seenSave(o){try{localStorage.setItem(SEEN2,JSON.stringify(o))}catch(e){}}
function takeFresh(key,all,n){const o=seenAll();const sn=new Set(o[key]||[]);const fresh=all.filter(x=>!sn.has(x));let pick,keep;
 if(fresh.length>=n){pick=shuffle(fresh).slice(0,n);keep=[...sn,...pick]}
 else{const rest=shuffle(all.filter(x=>!fresh.includes(x))).slice(0,n-fresh.length);pick=shuffle([...fresh,...rest]);keep=[...pick]}
 o[key]=keep;seenSave(o);return pick}
function markSeen(key,id){const o=seenAll();const a=o[key]||[];if(!a.includes(id)){a.push(id);o[key]=a;seenSave(o)}}
function startChain(){consume();const names=NAMES();const W={names,scores:[0,0],turn:0,used:[],letter:EASY[Math.floor(Math.random()*EASY.length)]};openMini('ولا كلمة');chainTurn(W)}
function chainTurn(W){miniScore(W.names,W.scores,W.turn);
 if(W.scores[0]>=10||W.scores[1]>=10)return finishWith(W.names,W.scores);
 $('miniBody').innerHTML=`<div class="banner">دور: ${W.names[W.turn]}</div><div class="letter">${W.letter}</div>
 <p class="sub">اكتبوا كلمة تبدأ بحرف <b>${W.letter}</b> (بدون ال التعريف). أول فريق يوصل ١٠ نقاط يفوز.</p>${ringHTML(20)}
 <input id="wIn" placeholder="اكتب الكلمة" autocomplete="off"><div class="msg" id="wMsg"></div>
 <div class="row"><button class="btn" id="wOk">تأكيد</button><button class="btn ghost" id="wHint">تلميح (-1)</button></div>
 <button class="btn ghost" id="wSkip">ما عرفنا / خلص الوقت</button>`;
 const skip=()=>{stopTimer();W.scores[1-W.turn]++;W.letter=EASY[Math.floor(Math.random()*EASY.length)];W.turn=1-W.turn;chainTurn(W)};
 miniRing(20,skip);
 $('wSkip').onclick=skip;
 $('wHint').onclick=()=>{const c=nz(W.letter);const o=WORDS.filter(w=>nz(w[0])===c&&!W.used.includes(w));
  if(!o.length)return $('wMsg').textContent='ما في تلميح';W.scores[W.turn]=Math.max(0,W.scores[W.turn]-1);miniScore(W.names,W.scores,W.turn);$('wMsg').textContent='مثال: '+o[Math.floor(Math.random()*o.length)]};
 const ok=()=>{const w=$('wIn').value.trim().replace(/^ال/,'');if(w.length<2)return $('wMsg').textContent='اكتب كلمة صحيحة';
  if(nz(w[0])!==nz(W.letter))return $('wMsg').textContent='لازم تبدأ بحرف '+W.letter;
  if(W.used.includes(w))return $('wMsg').textContent='انقالت قبل';
  W.used.push(w);W.scores[W.turn]++;stopTimer();
  let last=nz(Array.from(w).pop());if(!EASY.includes(last)&&!'ظذثضغ'.includes(last))last=EASY[Math.floor(Math.random()*EASY.length)];
  W.letter=last;W.turn=1-W.turn;chainTurn(W)};
 $('wOk').onclick=ok;$('wIn').onkeydown=e=>{if(e.key==='Enter')ok()};setTimeout(()=>$('wIn')&&$('wIn').focus(),50)}
// ---------- كلمات معكوسة ----------
function startRev(){consume();const names=NAMES();const R={names,scores:[0,0],list:takeFresh('rev',WORDS.filter(w=>w.length>=3&&!w.endsWith('ة')),12),i:0};openMini('كلمات معكوسة');revRound(R)}
function revRound(R){miniScore(R.names,R.scores);if(R.i>=R.list.length)return finishWith(R.names,R.scores);
 const w=R.list[R.i],r=Array.from(w).reverse().join('');
 $('miniBody').innerHTML=`<div class="counter">الكلمة ${R.i+1} من ${R.list.length}</div>${ringHTML(30)}<div class="rword">${r}</div>
 <p class="sub">الكلمة مكتوبة بالعكس. أول فريق يخمنها يحكيها بصوت عالي.</p><div class="ans" id="rAns"></div>
 <button class="btn" id="rShow">اكشف الجواب</button><div id="rAw" style="display:none">${awardRow(R.names)}</div>`;
 miniRing(30);
 $('rShow').onclick=()=>{stopTimer();$('rAns').textContent=w;$('rAns').classList.add('show');$('rShow').style.display='none';$('rAw').style.display='';
  $('rAw').querySelectorAll('button').forEach(b=>b.onclick=()=>{const t=+b.dataset.w;if(t>=0)R.scores[t]++;R.i++;revRound(R)})}}
// ---------- تحدي السرعة ----------
function startSpeed(){consume();const names=NAMES();const pool=[];CATEGORIES.forEach(c=>c.q.forEach((q,i)=>{if(i<12&&q.length<3)pool.push(q)}));
 let sp=seenAll().spd||[];let fr=pool.filter(q=>!sp.includes(q[0]));if(fr.length<12){const o=seenAll();o.spd=[];seenSave(o);fr=pool}const rest=pool.filter(q=>!fr.includes(q));const S={names,scores:[0,0],team:0,pool:[...shuffle(fr),...shuffle(rest)],pos:0};openMini('تحدي السرعة');speedReady(S)}
function speedReady(S){miniScore(S.names,S.scores,S.team);
 $('miniBody').innerHTML=`<div class="banner">جاهزين؟</div><div class="letter" style="font-size:1.8rem;padding:10px;text-align:center">${S.names[S.team]}</div>
 <p class="sub">عندكم ٦٠ ثانية. المضيف يقرأ السؤال والفريق يجاوب. اضغط "صح" لكل جواب صحيح و"تخطي" للتالي.</p><button class="btn big" id="sGo">يلا</button>`;
 $('sGo').onclick=()=>speedRun(S)}
function speedRun(S){$('miniBody').innerHTML=`${ringHTML(60)}<div class="qcard" id="sQ"></div><div class="ans" style="font-size:1.3rem" id="sA"></div>
 <div class="row"><button class="btn green" id="sOk">صح</button><button class="btn ghost" id="sSkip">تخطي</button></div>`;
 const next=()=>{if(S.pos>=S.pool.length)S.pos=0;const q=S.pool[S.pos++];markSeen('spd',q[0]);$('sQ').textContent=q[0];$('sA').textContent='الجواب: '+q[1]};
 next();$('sOk').onclick=()=>{S.scores[S.team]++;miniScore(S.names,S.scores,S.team);next()};$('sSkip').onclick=next;
 miniRing(60,()=>{if(S.team===0){S.team=1;speedReady(S)}else finishWith(S.names,S.scores)})}
// ---------- ترتيب ----------
function startOrder(){consume();const names=NAMES();const byT={};ORDER_SETS.forEach(x=>byT[x[0]]=x);const O={names,scores:[0,0],list:takeFresh('ord',ORDER_SETS.map(x=>x[0]),6).map(t=>byT[t]),i:0};openMini('ترتيب');orderRound(O)}
function orderRound(O){miniScore(O.names,O.scores);if(O.i>=O.list.length)return finishWith(O.names,O.scores);
 const [t,items]=O.list[O.i];let sh=shuffle(items);if(sh.join()===items.join())sh=sh.reverse();
 $('miniBody').innerHTML=`<div class="counter">السؤال ${O.i+1} من ${O.list.length}</div><div class="bigtxt">${t}</div>
 <div class="chips">${sh.map((x,i)=>`<div class="chip" style="animation-delay:${i*.08}s">${x}</div>`).join('')}</div>
 <button class="btn" id="oShow">اكشف الترتيب</button><div id="oAw" style="display:none">${awardRow(O.names)}</div>`;
 $('oShow').onclick=()=>{document.querySelector('.chips').classList.add('rev');document.querySelector('.chips').innerHTML=items.map((x,i)=>`<div class="chip" style="animation-delay:${i*.1}s"><span class="n">${i+1}</span>${x}</div>`).join('');
  $('oShow').style.display='none';$('oAw').style.display='';$('oAw').querySelectorAll('button').forEach(b=>b.onclick=()=>{const t=+b.dataset.w;if(t>=0)O.scores[t]++;O.i++;orderRound(O)})}}
// ---------- لوحة الأسئلة (اللعبة الرئيسية) ----------
let G;
function startBoard(){G={board:{},picks:[[],[]],turn:0,scores:[0,0],used:{},helps:[[0,0,0],[0,0,0]],cur:null,names:NAMES(),paid:false};renderCats();show('setup')}
function renderCats(){const all=G.picks[0].length+G.picks[1].length;const t=G.picks[0].length<=G.picks[1].length?0:1;
 $('pickTurn').textContent=all<6?('دور '+G.names[t]+' يختار فئة'):'تم اختيار كل الفئات';
 $('cats').innerHTML='';CATEGORIES.forEach((c,i)=>{const b=document.createElement('button');b.className='cat';b.setAttribute('style',colStyle(c.id));
  b.innerHTML=svg(c.id,'ic ic')+'<span>'+c.name+'</span>';
  const o=G.picks[0].includes(i)?'a':G.picks[1].includes(i)?'b':'';if(o){b.classList.add('taken',o);b.dataset.team=G.names[o==='a'?0:1]}else if(all>=6)b.classList.add('dim');
  b.onclick=()=>{if(o||all>=6)return;G.picks[t].push(i);renderCats()};$('cats').append(b)});
 $('go').disabled=all<6}
$('go').onclick=()=>{consume();buildBoard();drawGame();show('game')};
function buildBoard(){const seen=JSON.parse(localStorage.getItem('sj_seen')||'{}');
 [...G.picks[0],...G.picks[1]].forEach(ci=>{const id=CATEGORIES[ci].id;let sn=seen[id]||[];const sel=[];
  [0,1,2].forEach(t=>{let pool=[0,1,2,3,4,5].map(x=>t*6+x);let fresh=pool.filter(x=>!sn.includes(x));
   if(fresh.length<2){sn=sn.filter(x=>!pool.includes(x));fresh=pool}
   const two=shuffle(fresh).slice(0,2);sel.push(...two);sn.push(...two)});
  G.board[ci]=sel;seen[id]=sn});localStorage.setItem('sj_seen',JSON.stringify(seen))}
const HELPS=['جاوب جوابين','اتصال بصديق','الحفرة'];
const HELPTXT=['الفريق يقدر يعطي جوابين للسؤال','عندكم 30 ثانية تتصلون بصديق','الفريق الخصم عنده 10 ثواني فقط'];
function drawGame(){
 [0,1].forEach(t=>{$('tn'+(t+1)).textContent=G.names[t];$('ts'+(t+1)).textContent=G.scores[t];$('t'+(t+1)).classList.toggle('active',G.turn===t);
  const h=$('h'+(t+1));h.innerHTML='';HELPS.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;if(G.helps[t][i])b.classList.add('used');
   b.onclick=()=>{if(!G.cur)return;if(G.helps[t][i])return;G.helps[t][i]=1;useHelp(t,i);drawGame()};h.append(b)})});
 $('turn').textContent='الدور على: '+G.names[G.turn];
 const bd=$('board');bd.innerHTML='';const cats=[];for(let k=0;k<3;k++){cats.push(G.picks[0][k]);cats.push(G.picks[1][k])}
 cats.forEach(ci=>{const d=document.createElement('div');d.className='bh';d.setAttribute('style',colStyle(CATEGORIES[ci].id));d.innerHTML=svg(CATEGORIES[ci].id)+'<span>'+CATEGORIES[ci].name+'</span>';bd.append(d)});
 for(let r=0;r<6;r++)cats.forEach(ci=>{const b=document.createElement('button');const k=ci+'_'+r;b.className='cell'+(G.used[k]?' done':'');b.textContent=POINTS[r];b.onclick=()=>openQ(ci,r);bd.append(b)});
 if(Object.keys(G.used).length===36)setTimeout(()=>finishWith(G.names,G.scores),500)}
function openQ(ci,r){const [q,a]=CATEGORIES[ci].q[G.board[ci][r]];G.cur={ci,r,k:ci+'_'+r};
 $('qtop').setAttribute('style',colStyle(CATEGORIES[ci].id));$('qic').innerHTML=svg(CATEGORIES[ci].id);
 $('qpts').textContent=POINTS[r];$('qcat').textContent=CATEGORIES[ci].name;$('qtext').textContent=q;const qv=$('qvis');const vs=CATEGORIES[ci].q[G.board[ci][r]][2];qv.innerHTML=vs?visHTML(vs):'';qv.classList.toggle('on',!!vs);$('atext').textContent='';$('atext').classList.remove('show');
 $('hint').textContent='';$('awardRow').style.display='none';$('reveal').style.display='';$('timerBtn').style.display='';setQT(60);$('timerBtn').textContent='ابدأ الوقت';
 $('w1').textContent='نقاط لـ '+G.names[0];$('w2').textContent='نقاط لـ '+G.names[1];show('q');qHelps();
 const c=$('qtext');c.style.animation='none';void c.offsetWidth;c.style.animation=''}
function setQT(n){stopTimer();qleft=n;qtot=n;qring()}
let qleft=60,qtot=60;
function qring(){ringSet(qleft,qtot,document.querySelector('#q .ring'),$('rfg'),$('timer'))}
function qrun(){if(tm)return;tm=setInterval(()=>{qleft--;qring();if(qleft<=0){stopTimer();try{navigator.vibrate&&navigator.vibrate(300)}catch(e){}}},1000)}
function qHelps(){[0,1].forEach(t=>{$('qn'+(t+1)).textContent=G.names[t];const h=$('qh'+(t+1));h.innerHTML='';
 HELPS.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;if(G.helps[t][i])b.classList.add('used');
  b.onclick=()=>{if(G.helps[t][i])return;G.helps[t][i]=1;useHelp(t,i);qHelps()};h.append(b)})})}
function useHelp(t,i){$('hint').textContent=G.names[t]+': '+HELPS[i]+' - '+HELPTXT[i];if(i==1){setQT(30);qrun()}if(i==2){setQT(10);qrun()}}
$('timerBtn').onclick=()=>{if(tm){stopTimer();$('timerBtn').textContent='كمل'}else{qrun();$('timerBtn').textContent='وقّف'}};
$('reveal').onclick=()=>{stopTimer();const [q,a]=CATEGORIES[G.cur.ci].q[G.board[G.cur.ci][G.cur.r]];$('atext').textContent=a;$('atext').classList.add('show');$('reveal').style.display='none';$('timerBtn').style.display='none';$('awardRow').style.display='flex'};
function award(t){if(t>=0){G.scores[t]+=POINTS[G.cur.r];const e=$('ts'+(t+1));e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}G.used[G.cur.k]=1;G.cur=null;G.turn=1-G.turn;drawGame();show('game')}
$('w1').onclick=()=>award(0);$('w2').onclick=()=>award(1);$('w0').onclick=()=>award(-1);
$('endEarly').onclick=()=>{if(confirm('إنهاء اللعبة؟'))finishWith(G.names,G.scores)};
refresh();
