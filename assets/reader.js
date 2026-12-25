const lessonIndex=Math.max(0,library.findIndex(l=>l.id===new URLSearchParams(location.search).get('lesson')));
const lesson=library[lessonIndex];
const key=lesson.id;
lesson.build();
const label='Lesson '+(lessonIndex+1);
const duration=plan.reduce((sum,section)=>sum+section.mins,0);
document.title=lesson.title+' | Afia’s Reading Adventure';
function shelf(){
  modal.innerHTML='<div class="dhead"><h2 id="dtitle">My lessons</h2>'+btn('close',ic('close'),'icon','Close')+'</div><div class="dbody">'+library.map((item,index)=>btn('load'+index,'<b>'+(index+1)+'</b><span>'+item.title+'</span><small>'+(index===lessonIndex?'Selected':'Open')+'</small>','chap '+(index===lessonIndex?'active':''))).join('')+'</div>';
  if(!modal.open)modal.showModal();
}

let i=-1,saved=-1,correct=false,timer=0,until=0,remaining=300,running=false;
try{const n=Number(localStorage.getItem(key)??-1);if(Number.isInteger(n)&&n>=0&&n<deck.length-1)saved=n}catch{}
const btn=(action,label,cls='',title='')=>'<button type="button" data-do="'+action+'" class="'+cls+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+label+'</button>';
const book=()=>btn('home',ic('book')+'Afia’s Reading Adventure','logo','Lesson home');
const full=()=>document.fullscreenEnabled||document.webkitFullscreenEnabled?btn('full',ic(document.fullscreenElement||document.webkitFullscreenElement?'shrink':'expand'),'out icon','Toggle full screen'):'';
const cat='<img alt="A smiling orange kitten reading a book" class="cover" src="'+cover+'">';
const hills='<svg class="hills" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true"><path fill="#d9efdf" d="M0 33Q160 2 405 79T937 86T1440 32V140H0Z"/><path fill="#bde5cf" d="M0 60Q180 116 440 88T967 100T1440 59V140H0Z"/><path fill="#8fceb0" d="M0 99Q105 60 299 130H0M1115 130Q1318 110 1440 69V130Z"/></svg>';
function save(n){saved=n;try{localStorage.setItem(key,n)}catch{}}
function home(){
 stopClock();i=-1;document.body.className='';
 app.innerHTML='<header>'+book()+'<nav>'+btn('shelf','Lessons','quiet')+btn('guide',ic('tip')+'Parent guide','out')+full()+'</nav></header><div class="splash"><div class="intro"><div class="kicker">'+label+'</div><h1>Let’s read,<br><span>Afia!<svg class="swoop" viewBox="0 0 220 24" preserveAspectRatio="none" aria-hidden="true"><path fill="#ffb52d" d="M2 15Q64 -5 216 10Q223 13 215 17Q110 8 7 23Q0 23 2 15"/></svg></span></h1><div class="meta">'+ic('clock')+duration+' minutes with breaks</div><div class="actions">'+btn('start',ic('play')+(saved>0?'Resume':'Start lesson'),'solid')+btn('plan',ic('plan')+'Lesson plan','link')+'</div></div>'+cat+'</div>'+hills;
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
 if(x.type==='end')return '<div class="celebrate">'+cat+'<div><h2>Well done,<br>Afia!</h2><p>Give yourself a high five!</p></div></div>';
 if(x.type==='word')return '<button class="stage" data-do="next" aria-label="'+x.w.replaceAll(' ','')+'. Tap to advance."><span class="cue">'+x.cue+'</span>'+card(x)+'</button>';
 if(x.type==='pick'){
 const labels=lesson.prompts;
 return '<div class="panel"><p>'+x.cue+'</p><div class="picks">'+x.options.map((w,j)=>btn('pick'+j,w,'pick '+(x.answer.length>1?'wide':''))).join('')+'</div><div role="status" class="feedback" id="feedback">Grown-up · '+(labels[x.answer]||'Tap Hint for the prompt.')+'</div></div>'
 }
 if(x.type==='story'||x.type==='storyPic')return '<div class="panel">'+(x.type==='storyPic'?cat.replace('class="cover"','class="cover" style="width:min(33vh,50vw)"'):'<p>You read the green words.</p>')+'<div class="story">'+lesson.story+'</div></div>';
 return '<div class="panel"><span class="badge">'+ic(x.icon)+'</span><h2>'+x.title+'</h2><p>'+x.desc+'</p>'+(x.type==='rest'?'<button class="out" id="clock" data-do="clock"></button>':'')+'</div>';
}
function go(n){
 if(modal.open)modal.close();
 if(n<0)return home();if(n>=deck.length)return;
 stopClock();remaining=300;i=n;correct=false;
 const x=deck[i],ch=plan[x.ch],end=x.type==='end';
 if(!end)save(i);
 document.body.className='play '+(x.type==='rest'?'mint':end||x.icon==='star'?'boost':'');
 const rail=plan.map((a,j)=>'<i class="'+(j===x.ch?'current':'')+'"><b style="width:'+(j<x.ch?100:j>x.ch?0:100*(i-a.start+1)/((plan[j+1]?.start??deck.length)-a.start))+'%"></b></i>').join('');
 const title='<span class="hideSmall">'+(end?label:(lesson.headings[x.ch]||ch.title))+'</span>';
 const next=end?'Home':x.next||'Next';
 app.innerHTML='<header><div class="planTitle">'+btn('plan',ic('plan')+'Plan','out')+title+'</div><nav>'+btn('hint',ic('tip')+'Hint','quiet')+full()+'</nav></header><div id="rail" aria-hidden="true">'+rail+'</div><main>'+body(x)+'<div id="hint" hidden>'+x.tip+'</div></main><footer>'+btn('back','Back','out')+'<div class="counter">'+(end?label:'Card '+(i+1)+' / '+(deck.length-1))+'</div>'+btn(end?'done':'next',next,'solid')+'</footer>';
 if(x.type==='rest')clock();
 if(x.type==='pick')app.querySelector('footer .solid').textContent='Skip';
 app.querySelector('[data-do=hint]').setAttribute('aria-expanded','false');
}
function popup(guide){
 const content=guide?
 lesson.parentGuide+'<div class="actions">'+btn('plan','Lesson plan','out')+btn('close','Got it','solid')+'</div>':
 '<p>Choose a section to begin. The times include talking and play. Take a break whenever you like.</p><div class="lessonlist">'+plan.map((p,j)=>'<button class="chap '+(deck[i]?.ch===j?'active':'')+'" data-do="section'+j+'"><b>'+(j+1)+'</b><span>'+p.title+'</span><small>'+p.mins+' min</small></button>').join('')+'</div><h3>'+(i<0?'For today':plan[deck[i].ch].title)+'</h3><p>'+(i<0?lesson.intro:plan[deck[i].ch].guide)+'</p><div class="actions">'+btn('guide','Parent guide','out')+(i>=0?btn('home','Home','out')+btn('finish','Finish today','solid'):btn('section0','Start from the beginning','solid'))+'</div>';
 modal.innerHTML='<div class="dhead"><h2 id="dtitle">'+(guide?'Parent guide':'Lesson plan · '+duration+' min')+'</h2>'+btn('close',ic('close'),'icon','Close')+'</div><div class="dbody">'+content+'</div>';
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function handle(a){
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
 if(a==='next')return go(i+1);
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
