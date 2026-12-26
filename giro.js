'use strict';

const menu = [
  {name:'Diavola', price:15, tag:'Spicy classic', line:'A little fire.', toppings:'Spicy salami, San Marzano tomato, fior di latte, fresh chilli and basil.', colors:['#ff8741','#e63d19','#a61d0d','#821304'], garnish:['basil','chili','ring','pomodoro','leaves','grana']},
  {name:'Orto', price:14, tag:'From the garden', line:'Go green.', toppings:'Basil pesto, grilled courgette, ricotta, rocket and cherry tomatoes.', colors:['#96ba57','#35774d','#123f30','#0e3b24'], garnish:['leaves','pomodoro','basil','cherry','basil','grana']},
  {name:'Sole', price:14, tag:'Golden hour', line:'Pure sunshine.', toppings:'Golden tomatoes, roasted yellow peppers, fior di latte and basil.', colors:['#ffd365','#d87a14','#a2440d','#8b380f'], garnish:['leaves','grana','basil','leaves','basil','grana']},
  {name:'Tartufo', price:19, tag:'Forest pick', line:'Into the wild.', toppings:'Roasted porcini, black truffle, thyme, mozzarella and shaved Parmesan.', colors:['#a47668','#543336','#281b26','#341b21'], garnish:['funghi','grana','funghi','grana','funghi','grana']},
  {name:'Pistacchio', price:18, tag:'House special', line:'Soft & rich.', toppings:'Mortadella, burrata, pistachio pesto, toasted pistachios and basil.', colors:['#ffa98b','#c85562','#852345','#692337'], garnish:['nut','leaves','nut','basil','leaves','nut']},
  {name:'Margherita', price:12, tag:'The original', line:'Simply Napoli.', toppings:'San Marzano tomato, fior di latte, fragrant basil and extra virgin olive oil.', colors:['#ff9362','#c52a31','#81151e','#780d17'], garnish:['basil','cherry','leaves','pomodoro','basil','leaves']}
];
menu.forEach(p=>p.id=p.name.toLowerCase());
const $ = s=>document.querySelector(s);
const $$ = s=>[...document.querySelectorAll(s)];
const mod = n=>((n%menu.length)+menu.length)%menu.length;
const two = n=>String(n).padStart(2,'0');
const icon = id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 760px)');
const animate = (node,frames,options)=>{ if (!reduce.matches) node.animate(frames,options); };
const ease = 'cubic-bezier(.21,.8,.22,1)';
const paint = (node,p)=>['--hot','--base','--deep','--low'].forEach((k,i)=>node.style.setProperty(k,p.colors[i]));

// Custom block capitals. Every glyph has its own origin for the staggered type animation.
const type = {
 A:[72,'M0 100 18 0H54L72 100H48L46 81H26L23 100ZM29 63H43L36 15Z'],
 C:[66,'M65 39H41V25Q41 17 34 17T27 25V75Q27 83 34 83T41 75V59H65V74Q65 101 34 101T2 74V26Q2 -1 34 -1T65 26Z'],
 D:[68,'M2 0H37Q66 0 66 26V74Q66 100 37 100H2ZM26 18V82H32Q42 82 42 72V28Q42 18 32 18Z'],
 E:[57,'M2 0H56V19H26V40H52V59H26V81H56V100H2Z'],
 F:[56,'M2 0H55V19H26V41H51V60H26V100H2Z'],
 G:[68,'M66 34H42V25Q42 17 34 17T26 25V75Q26 83 34 83T42 75V61H33V44H66V100H50L48 93Q42 101 30 101Q2 101 2 74V26Q2 -1 34 -1T66 26Z'],
 H:[69,'M2 0H26V39H43V0H67V100H43V59H26V100H2Z'],
 I:[29,'M2 0H27V100H2Z'],
 L:[53,'M2 0H26V80H52V100H2Z'],
 M:[89,'M2 0H36L45 60 54 0H87V100H66V32L55 100H35L23 32V100H2Z'],
 O:[68,'M2 27Q2 -1 34 -1T66 27V73Q66 101 34 101T2 73ZM26 25V75Q26 83 34 83T42 75V25Q42 17 34 17T26 25Z'],
 P:[65,'M2 0H37Q64 0 64 26V37Q64 63 37 63H26V100H2ZM26 18V45H31Q41 45 41 35V28Q41 18 31 18Z'],
 R:[69,'M2 0H37Q65 0 65 24V33Q65 47 53 51Q65 55 65 70V88Q65 96 68 100H43Q41 97 41 89V70Q41 60 32 60H26V100H2ZM26 18V43H32Q41 43 41 33V27Q41 18 32 18Z'],
 S:[65,'M1 65H25V75Q25 83 33 83T40 75Q40 67 25 59Q2 47 2 28V25Q2 -1 33 -1T63 25V33H40V25Q40 17 33 17T26 25Q26 33 41 41Q64 54 64 72V75Q64 101 33 101T1 75Z'],
 T:[61,'M0 0H61V20H43V100H18V20H0Z'],
 U:[68,'M2 0H26V75Q26 83 34 83T42 75V0H66V73Q66 101 34 101T2 73Z'],
 V:[71,'M0 0H25L36 79 46 0H71L54 100H17Z']
};
function word(name) {
  let x=0;
  const paths=[...name.toUpperCase()].map(char=>{
    const [width,d]=type[char];
    const path='<g transform="translate('+x+' 0)"><path d="'+d+'"/></g>';
    x+=width+1;
    return path;
  });
  const w=Math.max(44,Math.min(80,x*.148));
  return '<svg class="letters" style="--word:'+w+'vw" viewBox="0 -2 '+(x-1)+' 104" fill-rule="evenodd" preserveAspectRatio="none" aria-hidden="true">'+paths.join('')+'</svg>';
}

const hero=$('.hero'), stage=$('.stage'), dots=$('#dots'), auto=$('.auto'), panel=$('#panel');
const plates=[], features=[], table=[], bag=menu.map(()=>0);
const picture=p=>'<img src="'+p.id+'.webp" alt="'+p.name+' pizza" width="1080" height="1080" draggable="false">';
const addLabel=p=>'Add to bag <i></i> €'+p.price+icon('plus');
menu.forEach((p,i)=>{
  const dish=document.createElement('button');
  dish.className='dish';
  dish.innerHTML=picture(p);
  dish.tabIndex=-1;
  dish.setAttribute('aria-label','Show '+p.name);
  dish.addEventListener('click',()=>{ if(!suppressClick && i!==active) select(i); });
  $('#plates').append(dish);
  plates.push(dish);

  const dot=document.createElement('button');
  dot.setAttribute('aria-label','Select '+p.name);
  dot.addEventListener('click',()=>select(i));
  dots.append(dot);

  $('#index').insertAdjacentHTML('beforeend','<a href="#'+p.id+'">'+p.name+'</a>');
  const section=document.createElement('article');
  section.className='feature';
  section.id=p.id;
  paint(section,p);
  section.innerHTML=`
    <div class="ghost">${word(p.name)}</div>
    <div class="art">
      <div class="dish">${picture(p)}</div>
      ${p.garnish.slice(0,3).map(file=>'<img class="extra" alt="" src="'+file+'.webp">').join('')}
    </div>
    <div class="info">
      <div class="tag">${two(i+1)} <i></i> ${p.tag}</div>
      <h2 aria-label="${p.name}">${word(p.name)}</h2>
      <h3>${p.line}</h3>
      <p>${p.toppings}</p>
      <button class="add pill" aria-label="Add ${p.name} to bag for €${p.price}">${addLabel(p)}</button>
    </div>`;
  section.querySelector('.add').onclick=()=>add(i);
  $('#pizzas').append(section);
  features.push({section,art:section.querySelector('.art'),pizza:section.querySelector('.dish img'), ghost:section.querySelector('.ghost'),info:section.querySelector('.info')});
  const link=document.createElement('a');
  link.href='#'+p.id;
  link.className='dish';
  link.innerHTML=picture(p);
  link.setAttribute('aria-label','See '+p.name+' on the menu');
  $('#tavola').append(link);
  table.push(link);
});

// Floating cutouts occupy separate depth planes in front of and behind the dishes.
const layout=[
  [15,23,6.4,20],[85,24,8,72],[28,34,3.6,-35],[71,65,5.6,60],
  [29,72,7,-32],[65,82,2.3,-8],[5,41,3.5,-38],[95,54,4.8,25],[74,33,2.8,-60],[36,82,2.3,6]
];
const air=layout.map(([x,y,s,r],i)=>{
  const el=document.createElement('div');
  el.className='float f'+i;
  el.style.cssText='--x:'+x+'%;--y:'+y+'%;--size:'+s+'vw;--tilt:'+r+'deg';
  el.innerHTML='<img alt="">';
  $('.air').append(el);
  return el;
});
for(let j=0;j<42;j++){
  const dot=document.createElement('i'), size=2+(j*13%5);
  dot.style.cssText='width:'+size+'px;height:'+size*.6+'px;left:'+(3+(j*23.86)%94)+'%;top:'+(16+((j*j*13.7)%66))+'%;animation-delay:-'+j%9+'s;rotate:'+j*47+'deg';
  $('.crumbs').append(dot);
}
let position=0, target=0, active=-1, drag=null, suppressClick=false;
let playing=!reduce.matches, deadline=performance.now()+6900;
let pointerX=0,pointerY=0,dx=0,dy=0;
function show(index,dir) {
  if(index===active) return;
  const initial=active===-1, previous=menu[active];
  active=index;
  const p=menu[index];
  const layer=document.createElement('div');
  paint(layer,p);
  $('.wash').replaceChildren(layer);
  if(!initial) {
    // Preserve the previous background below the transition.
    paint($('.wash'),previous);
    animate(layer,[{opacity:0},{opacity:1}],{duration:550});
  }
  paint(hero,p);
  const title=$('.headline');
  title.innerHTML=word(p.name);
  title.setAttribute('aria-label',p.name);
  [...title.querySelectorAll('path')].forEach((path,j)=>{
    animate(path,[{opacity:0,transform:'translate('+dir*20+'%,35%) rotate('+dir*9+'deg)'},{opacity:1,transform:'none'}],
      {duration:580,delay:(dir>0?j:p.name.length-1-j)*32,fill:'backwards',easing:ease});
  });
  $('#number').textContent=two(index+1);
  $('#category').textContent=p.tag;
  $('#tagline').textContent=p.line;
  $('#toppings').textContent=p.toppings;
  $('#cost').textContent='€'+p.price;
  $('#heroAdd').setAttribute('aria-label','Add '+p.name+' to bag for €'+p.price);
  if(!playing) $('#announcement').textContent=p.name+', €'+p.price+'. '+p.toppings;
  [$('.caption .tag'),$('#tagline'),$('#toppings'),$('.buy')].forEach((node,j)=>{
    animate(node,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],
      {duration:500,easing:ease,delay:j*50,fill:'backwards'});
  });
  [...dots.children].forEach((dot,j)=>dot.setAttribute('aria-current',String(index===j)));
  air.forEach((el,j)=>{
    const img=el.firstChild;
    img.src=p.garnish[j%p.garnish.length]+'.webp';
    animate(img,[{opacity:0,translate:(50-layout[j][0])*.45+'vw '+(50-layout[j][1])*.58+'vh',rotate:dir*115+'deg',scale:.25},
      {opacity:1,translate:'0 0',rotate:'0deg',scale:1}],{duration:780+j*25,delay:j*18,fill:'backwards',easing:ease});
  });
}
function setPlaying(on){
  playing=on;
  auto.classList.toggle('stopped',!on);
  auto.setAttribute('aria-label',on?'Pause rotation':'Play rotation');
  deadline=performance.now()+6000;
}
function move(value){
  setPlaying(false);
  target=value;
}
function select(i){
  let delta=mod(i-mod(Math.round(position)));
  if(delta>menu.length/2) delta-=menu.length;
  move(Math.round(position)+delta);
}
$('.next').onclick=()=>move(target+1);
$('.prev').onclick=()=>move(target-1);
auto.onclick=()=>setPlaying(!playing);
$('#heroAdd').onclick=()=>add(active);
document.addEventListener('keydown',e=>{
  if(panel.open || e.altKey || e.ctrlKey || e.metaKey || scrollY>innerHeight*.7) return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    move(target+(e.key==='ArrowLeft'?-1:1));
  }
});
stage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0) return;
  suppressClick=false;
  drag={x:e.clientX,y:e.clientY,previous:e.clientX,start:position,t:e.timeStamp,v:0,id:e.pointerId,started:false};
});
stage.addEventListener('pointermove',e=>{
  if(!drag || drag.id!==e.pointerId) return;
  const distance=drag.x-e.clientX;
  if(!drag.started){
    if(Math.abs(distance)<6 || Math.abs(distance)<Math.abs(drag.y-e.clientY)) return;
    drag.started=true;
    setPlaying(false);
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('dragging');
  }
  const step=innerWidth*(mobile.matches ? .56 : .29);
  drag.v=(drag.previous-e.clientX)/Math.max(8,e.timeStamp-drag.t)/step;
  drag.previous=e.clientX;
  drag.t=e.timeStamp;
  position=drag.start+distance/step;
});
function release(e){
  if(!drag||drag.id!==e.pointerId) return;
  if(drag.started){
    suppressClick=true;
    const momentum=e.timeStamp-drag.t>100?0:Math.max(-.58,Math.min(.58,drag.v*110));
    target=Math.round(position+momentum);
    stage.classList.remove('dragging');
  }
  drag=null;
}
window.addEventListener('pointerup',release);
window.addEventListener('pointercancel',release);
window.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){
    pointerX=e.clientX/innerWidth-.5;
    pointerY=e.clientY/innerHeight-.5;
  }
});
const burger=$('#mobileMenu');
function toggleNav(open){
  $('header').classList.toggle('open',open);
  burger.setAttribute('aria-expanded',String(open));
  burger.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
burger.onclick=()=>toggleNav(burger.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{ if(!burger.contains(e.target)) toggleNav(false); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') toggleNav(false); });

// Project a rotating ring into the hero. A phase of one places the next dish at center.
let ringChanged=true;
function renderRing(t,dt) {
  if(playing && t>deadline && !drag && !panel.open && scrollY<innerHeight*.15 && (document.activeElement===auto || !hero.querySelector('button:focus-visible'))){
    target++;
    deadline=t+5700;
  }
  if(!drag?.started) {
    position+=(target-position)*(reduce.matches?1:1-Math.exp(-dt/152));
    if(Math.abs(target-position)<.0005) position=target;
  }
  const moved=ringChanged || drag?.started || position!==lastPosition;
  ringChanged=false;
  lastPosition=position;
  const direction=Math.sign(target-position)||Math.sign(drag?.v)||1;
  show(mod(Math.round(position)),direction);
  const small=mobile.matches;
  const w=moved?hero.clientWidth:0, h=moved?hero.clientHeight:0;
  const time=reduce.matches?0:t/1000;
  dx+=((reduce.matches?0:pointerX)-dx)*.075;
  dy+=((reduce.matches?0:pointerY)-dy)*.075;
  plates.forEach((node,i)=>{
    const phase=mod(i-position+3)-3;
    const spin='rotate('+(phase*72+(time ? Math.sin(time*.32+i)*3.3 : 0))+'deg)';
    if(!moved){
      if(!reduce.matches && node.style.visibility==='visible') node.firstChild.style.transform=spin;
      return;
    }
    const a=phase*Math.PI/3,depth=Math.cos(a);
    const opacity=Math.max(0,Math.min(1,(depth-.05)*3));
    if(!opacity){
      node.style.visibility='hidden';
      return;
    }
    node.style.visibility='visible';
    const factor=.08+.92*depth;
    const x=Math.sin(a)*w*(small ? .534 : .348);
    const y=(depth-1)*h*(small ? .14 : .165);
    const tilt=small ? .87 : .79;
    node.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0) rotate('+(-Math.sin(a)*13)+'deg) scale('+factor+','+factor*tilt+')';
    node.style.opacity=opacity;
    node.style.zIndex=Math.round(depth*100);
    const side=Math.abs(phase)>.5;
    if(node.hasAttribute('data-side')!==side) node.toggleAttribute('data-side',side);
    node.firstChild.style.transform=spin;
  });
  air.forEach((el,j)=>{
    const amp=j%3*11+16;
    const x=(time?Math.cos(time*.93+j*2)*5:0)+dx*amp;
    const y=(time?Math.sin(time*1.12+j*4)*10:0)+dy*amp;
    el.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+(time?Math.sin(time+j)*9:0)+'deg)';
  });
}

const tavola=$('#tavola'),story=$('#story'),floating=$('.floating');
// Native snapping handles touch and keyboard. Turn even a short mouse-wheel
// notch into one step, and absorb the remaining momentum of a trackpad flick.
let lastWheel=-Infinity, wheelDistance=0, stepped=false;
window.addEventListener('wheel',e=>{
  if(panel.open || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey ||
     !e.cancelable || Math.abs(e.deltaX)>=Math.abs(e.deltaY)) return;
  if(e.timeStamp-lastWheel>180){
    stepped=false;
    wheelDistance=0;
  }
  lastWheel=e.timeStamp;
  if(stepped){
    e.preventDefault();
    return;
  }
  const current=features.findIndex(({section})=>Math.abs(section.getBoundingClientRect().top)<2);
  const direction=Math.sign(e.deltaY);
  let next;
  if(current>=0){
    next=features[current+direction]?.section || (direction<0 ? $('.intro') : story);
  }else{
    // Enter the menu from either end without skipping the first or last dish.
    const intro=$('.intro').getBoundingClientRect();
    if(direction>0 && intro.top<2 && intro.bottom>0 && intro.bottom<=innerHeight+2){
      next=features[0].section;
    }else if(direction<0 && Math.abs(story.getBoundingClientRect().top)<2){
      next=features[features.length-1].section;
    }else return;
  }
  e.preventDefault();
  wheelDistance+=e.deltaY*(e.deltaMode===0?1:40);
  if(wheelDistance*direction<12) return;
  stepped=true;
  next.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
},{passive:false});

let scrollDirty=true;
function renderScroll(){
  const view=innerHeight;
  const isMobile=mobile.matches;
  floating.hidden=scrollY<hero.offsetHeight*.86;
  for(const {section,art,pizza,ghost,info} of features){
    const rect=section.getBoundingClientRect();
    if(rect.top>view+80 || rect.bottom< -80) continue;
    const progress=reduce.matches?0:(rect.top+rect.height/2-view/2)/view;
    const dir=section.matches(':nth-child(even)')?1:-1;
    const entry=Math.max(0,Math.abs(progress)-.16);
    art.style.transform='translate3d('+dir*entry*12+'vw,'+progress*6+'vh,0) scale('+(1-entry*.26)+')';
    pizza.style.transform='rotate('+progress*dir*120+'deg)';
    ghost.style.transform='translate3d('+progress*dir*20+'vw,0,0)';
    info.style.transform='translate3d(0,'+progress*(isMobile?3:10)+'vh,0)';
    info.style.opacity=Math.max(.05,1.48-Math.abs(progress)*1.56);
  }
  const r=story.getBoundingClientRect();
  if(r.top<view&&r.bottom>0){
    const y=reduce.matches?0:(r.top+r.height/2-view/2)/view;
    story.firstElementChild.style.transform='translateY('+y*9+'%) scale(1.16)';
  }
  scrollDirty=false;
}
function renderTable(t) {
  const rect=tavola.getBoundingClientRect();
  if(rect.top>innerHeight||rect.bottom<0) return;
  const focus=tavola.matches(':focus-within') || tavola.matches(':has(a:hover)');
  if(!reduce.matches && !focus) tableTime+=t;
  const arrival=reduce.matches?0:Math.max(0,(rect.top+rect.height/2)/innerHeight-.52);
  table.forEach((el,i)=>{
    const a=i*Math.PI/3+tableTime*.00013-arrival*1.6;
    const depth=Math.cos(a), x=Math.sin(a)*.397*rect.width,y=depth*.395*rect.height;
    el.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0) scale('+(1+depth*.16)+') rotate('+(a*57.296)+'deg)';
    el.style.zIndex=String(10+Math.round(5*depth));
  });
}
let last=0,tableTime=0,lastPosition=NaN;
function frame(t){
  requestAnimationFrame(frame);
  if(panel.open || document.hidden) return;
  // Keep full refresh while moving, cap the cost of slow idle movement.
  if(!scrollDirty && !drag && position===target && t-last<30) return;
  const dt=Math.max(0,Math.min(64,t-last));
  last=t;
  if(scrollY<hero.offsetHeight+20)renderRing(t,dt);
  if(scrollDirty)renderScroll();
  renderTable(dt);
}
window.addEventListener('scroll',()=>scrollDirty=true,{passive:true});
window.addEventListener('resize',()=>{scrollDirty=true;ringChanged=true;});
reduce.addEventListener('change',()=>{setPlaying(!reduce.matches);scrollDirty=true;ringChanged=true;});
document.addEventListener('visibilitychange',()=>deadline=performance.now()+6000);
setPlaying(!reduce.matches);
renderRing(0,0);
requestAnimationFrame(frame);
animate($('#plates'),[{transform:'translateY(14%) scale(.65)',opacity:0},{transform:'none',opacity:1}],{duration:960,easing:ease});
animate($('.belt'),[{scale:'.3 0',opacity:0},{scale:'1 1',opacity:1}],{duration:700,easing:ease});

// A local-only order preview. No form data is sent to a server.
const content=$('#content');
const count=()=>bag.reduce((sum,n)=>sum+n,0);
function add(i){
  bag[i]++;
  showBag();
}
function openPanel(html){
  setPlaying(false);
  content.innerHTML=html;
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
}
function showBag(){
  const total=bag.reduce((sum,n,i)=>sum+n*menu[i].price,0);
  $('#quantity').textContent=count();
  $('.floating span').textContent=count();
  const items=menu.map((p,i)=>bag[i]?`
    <div class="item">${picture(p)}<div><strong>${p.name}</strong>
      <div class="adjust">
        <button data-step="-1" data-id="${i}" aria-label="Remove one ${p.name}">−</button>
        <span>${bag[i]}</span>
        <button data-step="1" data-id="${i}" aria-label="Add one ${p.name}">+</button>
      </div>
    </div><b>€${bag[i]*p.price}</b></div>`:'').join('');
  openPanel(`<h2 id="panel-title">Your bag</h2>`+(total?
    items+`<div class="total">Total <span>€${total}</span></div><p>Pickup demo only. No payment or order will be sent.</p>
    <button class="pill" id="finish">Complete demo order ${icon('arrow')}</button>
    <button class="continue">Keep browsing</button>`:
    '<p>Your bag is empty. Pick a pizza to get started.</p><a class="pill continue" href="#menu">Explore menu '+icon('arrow')+'</a>'));
}
$$('[data-bag]').forEach(b=>b.onclick=showBag);
$('.close').onclick=()=>panel.close();
panel.addEventListener('click',e=>{
  const button=e.target.closest('[data-step]');
  if(button){
    const {id,step}=button.dataset;
    const y=panel.scrollTop;
    bag[id]=Math.max(0,bag[id]+Number(step));
    showBag();
    panel.scrollTop=y;
    (content.querySelector('[data-id="'+id+'"][data-step="'+step+'"]') || $('.close')).focus({preventScroll:true});
  } else if(e.target.closest('.continue'))panel.close();
  else if(e.target.closest('#finish')){
    bag.fill(0);
    $('#quantity').textContent=$('.floating span').textContent='0';
    openPanel('<h2 id="panel-title">Buon appetito!</h2><p>Demo complete. No order was sent or payment taken.</p><button class="pill continue">Back to Giro</button>');
  }else if(e.target===panel){
    const r=panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
  }
});
$('#book').onclick=()=>{
  const now=new Date();
  const today=[now.getFullYear(),two(now.getMonth()+1),two(now.getDate())].join('-');
  openPanel(`<h2 id="panel-title">Book a table</h2>
    <p>Plan a visit to our fictional pizzeria. This is a demo reservation.</p>
    <form>
      <label>Guests<select name="guests">${[1,2,3,4,5,6,7,8].map(n=>'<option '+(n===2?'selected':'')+'>'+n+'</option>').join('')}</select></label>
      <label>Date<input required name="date" type="date" min="${today}"></label>
      <label>Time<select name="time">${Array.from({length:21},(_,i)=>'<option '+(i===14?'selected':'')+'>'+two(Math.floor(i/2)+12)+':'+(i%2?'30':'00')+'</option>').join('')}</select></label>
      <p role="alert"></p><button class="pill">Preview reservation</button>
    </form>`);
  content.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.target);
    const slot=new Date(data.get('date')+'T'+data.get('time'));
    const alert=$('#panel [role=alert]');
    if(slot.getDay()===1){alert.textContent='We close on Mondays. Choose Tuesday through Sunday.';return;}
    if(slot<=new Date()){alert.textContent='Please choose a time in the future.';return;}
    const date=slot.toLocaleString('en-GB',{dateStyle:'long',timeStyle:'short'});
    openPanel('<h2 id="panel-title">Table for '+data.get('guests')+'</h2><p>'+date+'</p><p>Preview only. No real booking was made.</p><button class="pill continue">Done</button>');
  };
};
