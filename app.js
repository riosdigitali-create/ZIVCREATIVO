
import {Horizons} from './horizons.js?v=20261222-art1';
import {OrbitalIntro} from './intro.js?v=20261222-art1';
import {SpaceEffects} from './space-effects.js?v=20261222-art1';
const media=matchMedia('(prefers-reduced-motion: reduce)');
const motion=document.querySelector('#motion');
let paused=media.matches;
const background=new Horizons(document.querySelector('#horizons'),{order:[2,3,4,0,1],orbitalStart:true});
const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}},{threshold:.08});
for(const element of document.querySelectorAll('.reveal'))observer.observe(element);
document.body.classList.add('js-motion');
function applyMotion(){
 document.body.classList.toggle('paused',paused);
 motion.textContent=paused?'Activar movimiento':'Pausar movimiento';
 motion.setAttribute('aria-pressed',String(paused));background.setPaused(paused);
 if(paused)for(const element of document.querySelectorAll('.reveal'))element.classList.add('visible');
}
motion.addEventListener('click',()=>{paused=!paused;applyMotion();});
media.addEventListener('change',()=>{paused=media.matches;applyMotion();});applyMotion();
let progressFrame=0;
function progress(){
 progressFrame=0;const metrics=window.zivScrollMetrics?.()||{top:scrollY,max:Math.max(1,document.documentElement.scrollHeight-innerHeight)};
 const p=Math.min(1,metrics.top/metrics.max);
 document.querySelector('#progress').style.transform=`scaleX(${p})`;
 document.documentElement.style.setProperty('--page-progress',String(p));
 document.documentElement.style.setProperty('--parallax-y',paused?'0px':`${-100*p}px`);
}
const onPageScroll=()=>{if(!progressFrame)progressFrame=requestAnimationFrame(progress);};
addEventListener('scroll',onPageScroll,{passive:true});document.body.addEventListener('scroll',onPageScroll,{passive:true});addEventListener('resize',progress);progress();


const flight=new OrbitalIntro(background);
document.querySelector('.watch').addEventListener('click',()=>flight.start(true).catch(()=>flight.finish()));
new SpaceEffects(background);
