const lessonIndex=Math.max(0,library.findIndex(l=>l.id===new URLSearchParams(location.search).get('lesson')));
const lesson=library[lessonIndex];
const key=lesson.id;
lesson.build();
const label='Lesson '+(lessonIndex+1);
const duration=plan.reduce((sum,section)=>sum+section.mins,0);
document.title=lesson.title+' | Afia’s Reading Adventure';
function shelf(){
  modal.innerHTML='<div class="dhead"><h2 id="dtitle">My lessons</h2>'+btn('close',ic('close'),'icon','Close')+'</div><div class="dbody">'+library.map(listLabel).join('')+'</div>';
  if(!modal.open)modal.showModal();
}

let i=-1,saved=-1,correct=false,timer=0,until=0,remaining=300,running=false;
try{const n=Number(localStorage.getItem(key)??-1);if(Number.isInteger(n)&&n>=0&&n<deck.length-1)saved=n}catch{}
const btn=(action,label,cls='',title='')=>'<button type="button" data-do="'+action+'" class="'+cls+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+label+'</button>';
const book=()=>btn('home',ic('book')+'Afia’s Reading Adventure','logo','Lesson home');
const full=()=>document.fullscreenEnabled||document.webkitFullscreenEnabled?btn('full',ic(document.fullscreenElement||document.webkitFullscreenElement?'shrink':'expand'),'out icon','Toggle full screen'):'';
let chosen=[],tileSolved=false;
const homeArt=()=>lesson.number?art(lesson.number-2,lesson.alt,'front'):cat;
function art(idx,alt,cls=''){
 return '<div role="img" aria-label="'+alt+'" class="art '+cls+(idx<6?' first':' more')+'" style="background-position:'+([0,50,100][idx%3])+'% '+(idx%6<3?0:100)+'%"></div>';
}
const readNotes=id=>{try{return JSON.parse(localStorage.getItem(id+'.words')||'{}')||{}}catch{return {}}};
let marks=readNotes(key);
function record(v){
 const x=deck[i];if(x.type!=='assess')return;
 if(!reviewing)delete marks.firstScore;
 marks[x.w]=v;
 try{localStorage.setItem(key+'.words',JSON.stringify(marks))}catch{}
 advance();
}
function listLabel(item,index){
 let pos=-1;try{pos=Number(localStorage.getItem(item.id)??-1)}catch{}
 const m=readNotes(item.id),count=(item.check||[]).filter(w=>m[w]===1).length;
 const text=index===lessonIndex?'Selected':pos>0?'Resume':item.check&&item.check.every(w=>w in m)?count+' / 5 solo':'Open';
 return '<button data-do="load'+index+'" class="chap shelfrow '+(index===lessonIndex?'active':'')+'"><b>'+(index+1)+'</b><span>'+item.title+'<em>'+(item.focus||'Short a · at, mat, sat, cat')+'</em></span><small>'+text+'</small></button>';
}
function spellView(x){
 return '<div class="spell"><div class="clue">'+x.clue+'</div><div class="boxes" id="boxes"></div><div class="tiles">'+x.tiles.map((t,k)=>btn('tile'+k,t,'tile')).join('')+'</div><div class="spellbar">'+btn('undo','Undo','out')+'<div role="status" id="feedback"></div>'+btn('clear','Clear','out')+'</div></div>';
}
function tilesUpdate(){
 const x=deck[i],done=chosen.length===3;
 tileSolved=done&&chosen.map(k=>x.tiles[k]).join('')===x.w;
 const boxes=$('boxes');
 boxes.innerHTML=[0,1,2].map(n=>'<span class="'+(tileSolved?'won':'')+'">'+(x.tiles[chosen[n]]||'')+'</span>').join('');
 const tip=done?(tileSolved?'Yes! Read it smoothly.':'Try a sound again. Tap Undo.'):'Tap one tile for each sound.';
 $('feedback').textContent=tip;app.querySelectorAll('.tile').forEach((b,k)=>{b.disabled=chosen.includes(k)||done});
 app.querySelector('footer .solid').textContent=tileSolved?'Next':'Skip';
}
function outcome(){
 const alone=lesson.check.filter(w=>marks[w]===1);
 const practice=lesson.check.filter(w=>marks[w]===0);
 const unknown=lesson.check.filter(w=>!(w in marks));
 const missed=practice.concat(unknown);
 const first=Number.isInteger(marks.firstScore)?'First try '+marks.firstScore+'/5 · Latest':'Reading check';
 const one=alone.length===5?'Read a favorite sentence together. Try the next lesson when ready.':practice.length?'Blend these words together and try them again.':unknown.length?'Mark the remaining words to finish the check.':'';
 return '<div class="summary"><div class="kicker">'+first+'</div><h2>'+alone.length+' of 5 on my own</h2>'+
 [['On my own',alone],['With help',practice],['Unmarked',unknown]].filter(a=>a[1].length).map(([title,arr])=>'<div class="lineup"><small>'+title+'</small>'+arr.join(' &nbsp; ')+'</div>').join('')+
 '<p>'+one+'</p>'+(missed.length?btn('revisit','Try these words','out'):'')+'</div>';
}
let revisit=[];
let reviewing=false;
function advance(){
 if(reviewing&&deck[i]?.type==='assess'){
  if(revisit.length)return go(revisit.shift());
  reviewing=false;return go(deck.findIndex(x=>x.type==='result'));
 }
 go(i+1);
}
function newBody(x){
 if(x.type==='compare'){
 const mark=w=>units(w).map((u,k)=>k===x.pos?'<span class="red">'+u+'</span>':u).join('');
 return '<div class="compare"><p>'+x.cue+'</p><div><span>'+mark(x.prev)+'</span><span>'+mark(x.w)+'</span></div></div>';
 }
 if(x.type==='spell')return spellView(x);
 if(x.type==='line'||x.type==='reread')return '<div class="readpage '+(x.type==='reread'?'alllines':'')+'"><p>'+(x.type==='reread'?'Read the story again.':'Your words are green.')+'</p><div>'+x.html+'</div></div>';
 if(x.type==='art')return '<div class="panel">'+art(lesson.number-2,lesson.alt,'reveal')+'<p>Tell the story in your own words.</p></div>';
 if(x.type==='assess')return '<div class="assess"><p>Read it on your own.</p><span class="word plain">'+x.w+'</span><div class="row">'+btn('alone','On my own','lime')+btn('helped','With help','out')+'</div></div>';
 if(x.type==='result')return outcome();
 return '';
}
function moreActions(a){
 if(i<0)return false;
 const x=deck[i];
 if(x.type==='spell'){
  if(a==='clear'||a==='undo'||a.startsWith('tile')){
    if(a==='clear')chosen=[];
    else if(a==='undo')chosen.pop();
    else if(chosen.length<3&&!chosen.includes(+a.slice(4)))chosen.push(+a.slice(4));
    tilesUpdate();return true;
  }
 }
 if(x.type==='result'&&a==='revisit'){
   revisit=lesson.check.filter(w=>marks[w]!==1).map(w=>deck.findIndex(x=>x.type==='assess'&&x.w===w));
   if(!Number.isInteger(marks.firstScore))marks.firstScore=lesson.check.filter(w=>marks[w]===1).length;
   reviewing=true;if(revisit.length)go(revisit.shift());return true;
 }
 if(x.type==='assess'&&['helped','alone'].includes(a)){record(a==='alone'?1:0);return true}
 return false;
}

const cat='<img alt="A smiling orange kitten reading a book" class="cover" src="'+cover+'">';
const hills='<svg class="hills" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true"><path fill="#d9efdf" d="M0 33Q160 2 405 79T937 86T1440 32V140H0Z"/><path fill="#bde5cf" d="M0 60Q180 116 440 88T967 100T1440 59V140H0Z"/><path fill="#8fceb0" d="M0 99Q105 60 299 130H0M1115 130Q1318 110 1440 69V130Z"/></svg>';
function save(n){saved=n;try{localStorage.setItem(key,n)}catch{}}
function home(){
 stopClock();i=-1;document.body.className=lesson.number?'newlesson':'';
 app.innerHTML='<header>'+book()+'<nav>'+btn('shelf','Lessons','quiet')+btn('guide',ic('tip')+'Parent guide','out')+full()+'</nav></header><div class="splash"><div class="intro"><div class="kicker">'+label+(lesson.number?' · '+lesson.focus:'')+'</div><h1>Let’s read,<br><span>Afia!<svg class="swoop" viewBox="0 0 220 24" preserveAspectRatio="none" aria-hidden="true"><path fill="#ffb52d" d="M2 15Q64 -5 216 10Q223 13 215 17Q110 8 7 23Q0 23 2 15"/></svg></span></h1><div class="meta">'+ic('clock')+duration+(lesson.number?' minutes · '+lesson.title:' minutes with breaks')+'</div><div class="actions">'+btn('start',ic('play')+(saved>0?'Resume':'Start lesson'),'solid')+btn('plan',ic('plan')+'Lesson plan','link')+'</div></div>'+homeArt()+'</div>'+hills;
}
function stopClock(){clearInterval(timer);running=false}
function clock(){
 const b=$('clock');if(!b)return;
 if(running){remaining=Math.max(0,Math.ceil((until-Date.now())/1000));if(!remaining)stopClock()}
 let label=running?'Pause':remaining===0?'Restart':remaining===300?'Start break':'Resume';
 b.innerHTML=ic(running?'pause':'clock')+label+' · '+Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
}
function toggleClock(){if(running){clock();stopClock()}else{if(remaining<=0)remaining=300;until=Date.now()+remaining*1000;running=true;timer=setInterval(clock,300)}clock()}
function card(x){
 const w=x.w.replaceAll(' ','');
 if(x.mode==='picture')return '<div class="look"><span class="pic '+w+'" role="img" aria-label="'+({mat:'A woven mat',cat:'An orange cat',sat:'A girl who sat down'})[w]+'"></span><span class="word">'+w+'</span></div>';
 let parts=x.w.split(' '),m=x.mode,html=w,cls=m;
 if(['split','merge','sounds'].includes(m)){
 cls=m==='merge'?'merging track':'split';
 html=parts.map((p,j)=>'<span class="part '+(m==='merge'?'':'dot ')+(w.length===2||j>0?'red':'')+'">'+p+'</span>').join('');
 }
 if(m==='family')html=w[0]+'<span class="red">'+w.slice(1)+'</span>';
 return '<span class="word '+cls+'" aria-label="'+w+'">'+html+'</span>';
}
function body(x){
 if(lesson.number){const page=newBody(x);if(page)return page;}
 if(x.type==='end')return '<div class="celebrate">'+(lesson.number?art(10,'A kitten hugging a golden star','prize'):cat)+'<div><h2>Well done,<br>Afia!</h2><p>Give yourself a high five!</p></div></div>';
 if(x.type==='word')return '<button class="stage" data-do="next" aria-label="'+x.w.replaceAll(' ','')+'. Tap to advance."><span class="cue">'+x.cue+'</span>'+card(x)+'</button>';
 if(x.type==='pick'){
 const labels=lesson.prompts||{};
 return '<div class="panel"><p>'+(x.clue||x.cue)+'</p><div class="picks">'+x.options.map((w,j)=>btn('pick'+j,w,'pick '+(x.answer.length>1?'wide':''))).join('')+'</div><div role="status" class="feedback" id="feedback">'+(x.clue?x.cue:'Grown-up · '+(labels[x.answer]||'Tap Hint for the prompt.'))+'</div></div>'
 }
 if(x.type==='story'||x.type==='storyPic')return '<div class="panel">'+(x.type==='storyPic'?cat.replace('class="cover"','class="cover" style="width:min(33vh,50vw)"'):'<p>You read the green words.</p>')+'<div class="story">'+lesson.story+'</div></div>';
 return '<div class="panel"><span class="badge">'+ic(x.icon)+'</span><h2>'+x.title+'</h2><p>'+x.desc+'</p>'+(x.type==='rest'?'<button class="out" id="clock" data-do="clock"></button>':'')+'</div>';
}
function go(n){
 if(modal.open)modal.close();
 if(n<0)return home();if(n>=deck.length)return;
 stopClock();chosen=[];remaining=300;i=n;correct=false;
 const x=deck[i],ch=plan[x.ch],end=x.type==='end';
 if(!end)save(i);
 document.body.className='play '+(lesson.number?'newlesson ':'')+(x.type==='rest'?'mint':end||x.icon==='star'?'boost':'');
 const rail=plan.map((a,j)=>'<i class="'+(j===x.ch?'current':'')+'"><b style="width:'+(j<x.ch?100:j>x.ch?0:100*(i-a.start+1)/((plan[j+1]?.start??deck.length)-a.start))+'%"></b></i>').join('');
 const title='<span class="hideSmall">'+(end?label:((lesson.headings[x.ch]||ch.title)+(lesson.number?' · '+ch.mins+' min':'')))+'</span>';
 const next=end?'Home':x.next||'Next';
 app.innerHTML='<header><div class="planTitle">'+btn('plan',ic('plan')+'Plan','out')+title+'</div><nav>'+btn('hint',ic('tip')+'Hint','quiet')+full()+'</nav></header><div id="rail" aria-hidden="true">'+rail+'</div><main>'+body(x)+'<div id="hint" hidden>'+x.tip+'</div></main><footer>'+btn('back','Back','out')+'<div class="counter">'+(end?label:(lesson.number?'<span class="mobileTime">'+ch.mins+' min · </span>':'')+'Card '+(i+1)+' / '+(deck.length-1))+'</div>'+btn(end?'done':'next',next,'solid')+'</footer>';
 if(lesson.number){
  app.querySelector('main').classList.add('kind-'+x.type);
  if(x.type==='panel'&&x.ch===7&&x.title===lesson.teach[0])app.querySelector('.badge').outerHTML=art(11,'A kitten teaching at a chalkboard','teacher');
  if(x.type==='spell')tilesUpdate();
  if(x.type==='assess')app.querySelector('footer .solid').textContent='Skip';
  if(x.type==='word'&&x.w.replaceAll(' ','').length>=4)app.querySelector('.word').classList.add('long');
 }
 if(x.type==='rest')clock();
 if(x.type==='pick')app.querySelector('footer .solid').textContent='Skip';
 app.querySelector('[data-do=hint]').setAttribute('aria-expanded','false');
}
function popup(guide){
 const content=guide?
 lesson.parentGuide+'<div class="actions">'+btn('plan','Lesson plan','out')+btn('close','Got it','solid')+'</div>':
 ('<p>'+(lesson.number?'Each section includes practice and discussion. Tap a section to start there.':'Choose a section to begin. The times include talking and play. Take a break whenever you like.')+'</p><div class="lessonlist">'+plan.map((p,j)=>'<button class="chap '+(deck[i]?.ch===j?'active':'')+'" data-do="section'+j+'"><b>'+(j+1)+'</b><span>'+p.title+'</span><small>'+p.mins+' min</small></button>').join('')+'</div><h3>'+(i<0?'For today':plan[deck[i].ch].title)+'</h3><p>'+(i<0?lesson.intro:plan[deck[i].ch].guide)+'</p><div class="actions">'+btn('guide','Parent guide','out')+(i>=0?btn('home','Home','out')+btn('finish','Finish today','solid'):btn('section0','Start from the beginning','solid'))+'</div>');
 modal.innerHTML='<div class="dhead"><h2 id="dtitle">'+(guide?'Parent guide':'Lesson plan · '+duration+' min')+'</h2>'+btn('close',ic('close'),'icon','Close')+'</div><div class="dbody">'+content+'</div>';
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function handle(a){
 if(moreActions(a))return;
 if(a==='back'||a==='home'||a==='finish'||a.startsWith('section'))reviewing=false;
 if(a==='shelf')return shelf();
 if(a.startsWith('load')){
  const item=library[Number(a.slice(4))];
  if(item===lesson){modal.close();return}
  const dest=new URL(location.href);
  dest.searchParams.set('lesson',item.id);
  location.href=dest.href;
  return;
 }
 if(a==='guide'||a==='plan')return popup(a==='guide');
 if(a==='close')return modal.close();
 if(a==='home'||a==='done'){if(modal.open)modal.close();if(a==='done'&&i===deck.length-1&&saved===i-1)save(-1);return home()}
 if(a==='start')return go(Math.max(0,saved));
 if(a==='finish')return go(deck.length-1);
 if(a.startsWith('section'))return go(plan[Number(a.slice(7))].start);
 if(a==='full'){
 try{const el=document.documentElement;const r=(document.fullscreenElement||document.webkitFullscreenElement)?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(el.requestFullscreen||el.webkitRequestFullscreen).call(el);r?.catch(()=>popup(true))}catch{popup(true)}return
 }
 if(i<0)return;
 if(a==='clock')return toggleClock();
 if(a==='hint'){let t=$('hint');t.hidden=!t.hidden;let b=app.querySelector('[data-do=hint]');b.setAttribute('aria-expanded',String(!t.hidden));b.classList.toggle('lime',!t.hidden);return}
 if(a==='back')return go(i-1);
 if(a==='next')return advance();
 if(a.startsWith('pick')){
 const x=deck[i],j=Number(a.slice(4));if(correct)return;
 const buttons=app.querySelectorAll('.pick');buttons.forEach(b=>b.classList.remove('try'));
 correct=x.options[j]===x.answer;buttons[j].classList.add(correct?'yes':'try');
 $('feedback').textContent=correct?'You found it! Say it once more.':'Listen again. Try another one.';
 if(correct)app.querySelector('footer .solid').textContent='Next';
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-do]');if(b)handle(b.dataset.do);else if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
document.addEventListener('keydown',e=>{if(modal.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;const a={ArrowLeft:'back',ArrowRight:'next',h:'hint',p:'plan',Escape:'home'}[e.key];if(a){e.preventDefault();handle(a)}});
for(let k of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(k,()=>{let b=app.querySelector('[data-do=full]');if(b)b.innerHTML=ic(document.fullscreenElement||document.webkitFullscreenElement?'shrink':'expand')});
home();
