(() => {
 'use strict';
 const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement,body=document.body,header=$('.bridge'),menu=$('.nav-toggle');
 const hero=$('#inicio'),title=$('#inicio h1'),copy=$('.hero-bottom'),services=all('.conversion-service'),links=all('.to-service'),sections=all('main>section[id]'),nav=all('.bridge nav a');
 const small=matchMedia('(max-width:700px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
 const moving=()=>!reduced.matches&&!body.classList.contains('paused');
 function showMenu(on){
  header.classList.toggle('open',on);
  menu.setAttribute('aria-expanded',String(on));menu.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú');
 }
 menu.addEventListener('click',()=>showMenu(!header.classList.contains('open')));
 document.addEventListener('click',e=>{if(!header.contains(e.target)||e.target.closest('a'))showMenu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){showMenu(false);menu.focus({preventScroll:true})}});
 header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))showMenu(false)});
 small.addEventListener('change',()=>showMenu(false));
 function set(e,k,v){if(e.style.getPropertyValue(k)!==v)e.style.setProperty(k,v)}
 const px=n=>n.toFixed(1)+'px',deg=n=>n.toFixed(2)+'deg';
 const stars=$('#streaks'),ctx=stars.getContext('2d');
 let w=0,h=0,pilot=0,last=0,speed=0,raf=0,lx=0,ly=0,tx=0,ty=0,far=false;
 const grains=Array.from({length:130},()=>[Math.random(),Math.random(),Math.random()]);
 function resize(){
  w=hero.clientWidth;h=hero.clientHeight;
  const dpr=Math.min(devicePixelRatio||1,1.5);
  stars.width=Math.round(w*dpr);stars.height=Math.round(h*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);
  if(small.matches){
   const a=title.getBoundingClientRect(),b=copy.getBoundingClientRect();
   pilot=(a.bottom+b.top)*.5-hero.getBoundingClientRect().top;
   set(hero,'--pilot-top',px(pilot));set(hero,'--sky-top',px(pilot-.54*h));
  }else pilot=h*.49;
  schedule();
 }
 function paint(p){
  if(!ctx)return;
  ctx.clearRect(0,0,w,h);
  if(!moving())return;
  const ox=w*.72,oy=pilot;
  ctx.lineCap='round';
  for(const [u,v,d] of grains){
   const k=1+((d+p*.28)%1)*.4;
   const x=ox+(u*w-ox)*k,y=oy+(v*h-oy)*k;
   if(x<0||x>w||y<0||y>h)continue;
   const l=clamp(speed*.0015,0,.10)*d;
   ctx.strokeStyle='rgba(204,220,255,'+(.13+d*.56)+')';ctx.lineWidth=.4+d;
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(x-ox)*l+.23,y+(y-oy)*l+.23);ctx.stroke();
  }
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(render)}
 hero.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!moving()||small.matches)return;
  tx=(e.clientX/w-.5)*22;ty=(e.clientY/h-.5)*16;schedule();
 },{passive:true});
 hero.addEventListener('pointerleave',()=>{tx=ty=0;schedule()});
 const route=$('.orbit-route'),ring=$('.ring-world'),orbit=$('.vision-orbit'),quote=$('.quote-art');
 function render(){
  raf=0;
  const m=window.zivScrollMetrics(),y=m.top,vh=m.height,move=moving();
  header.classList.toggle('is-scrolled',y>24);
  const p=clamp(y/h),active=sections.filter(s=>s.getBoundingClientRect().top<vh*.38).pop()?.id;
  nav.forEach(a=>{
   const current=a.hash==='#'+(active==='vision'?'simulador':active);
   if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  });
  if(y<h+8||!far){
   far=y>=h+8;
   speed=move?Math.min(85,Math.max(Math.abs(y-last),speed*.78)):0;
   lx+=(tx-lx)*.14;ly+=(ty-ly)*.14;
   const t=move?p:0,phone=small.matches;
   set(hero,'--sky-shift',px(h*t*(phone?.075:.24)));set(hero,'--zoom',(1+t*.28).toFixed(3));
   set(hero,'--copy-shift',px(t*45));set(hero,'--copy-alpha',String(clamp(1-(t-.27)*1.8)));
   set(hero,'--pilot-x',px(move?lx+(phone?-.09:-.105)*w*t:0));set(hero,'--pilot-y',px(move?ly+h*t*(phone?.047:.24):0));
   set(hero,'--bank',deg(10-28*t));set(hero,'--depth',(1-t*.72).toFixed(3));set(hero,'--pilot-alpha',String(clamp(1-(t-.55)*2.4)));
   paint(p);
   if(move&&!far&&(speed>.6||Math.abs(tx-lx)+Math.abs(ty-ly)>.2))schedule();
  }
  last=y;
  const center=vh*.54;let best=Infinity,nearest=0;
  services.forEach((card,i)=>{
   const r=card.getBoundingClientRect(),diff=r.top+r.height/2-center;
   if(Math.abs(diff)<best){best=Math.abs(diff);nearest=i}
   if(r.top>vh+200||r.bottom< -200)return;
   const u=move?clamp(diff/vh,-1,1):0,amount=Math.max(0,Math.abs(u)-.15);
   set(card,'--card-scale',(1-amount*.105).toFixed(3));set(card,'--card-turn',deg(u*-7));set(card,'--card-y',px(20*u));set(card,'--image-rise',px(19*u));
  });
  links.forEach((a,i)=>{if(i===nearest){a.setAttribute('aria-current','step');set(a,'--tint',getComputedStyle(services[i]).getPropertyValue('--service-accent'))}else a.removeAttribute('aria-current')});
  const phase=e=>{const b=e.getBoundingClientRect();return move?clamp((vh-b.top)/(vh+b.height))-.5:0};
  const f=phase(orbit),g=phase(ring);
  set(orbit,'--orbit-y',px(-f*96));set(orbit,'--orbit-r',deg(17*f));
  set(ring,'--ring-y',px(-g*160));set(ring,'--ring-turn',deg(-g*26));set(quote,'--quote-turn',deg(phase(quote)*33));
  const b=route.getBoundingClientRect();set(route,'--route-progress',String(move?clamp((vh*.81-b.top)/Math.max(b.height,1)):1));
 }
 const observer=new ResizeObserver(resize);
 [hero,title,copy].forEach(e=>observer.observe(e));
 [window,body].forEach(e=>e.addEventListener('scroll',schedule,{passive:true}));
 window.addEventListener('resize',resize);reduced.addEventListener('change',schedule);
 new MutationObserver(schedule).observe(body,{attributes:true,attributeFilter:['class']});
 new ResizeObserver(schedule).observe($('main'));
 resize();
})();
