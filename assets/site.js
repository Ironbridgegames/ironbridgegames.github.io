{
const NAV=`<nav><div class="wrap"><a class="brand" href="index.html"><img src="assets/bridge.png" alt=""><span>IRONBRIDGE</span></a>
<button class="ico menu" id="menuBtn" aria-label="Menu" aria-expanded="false"><i class="ph-duotone ph-list"></i></button>
<ul id="navList">
<li class="dd"><button class="ddb" aria-expanded="false"><i class="ph-duotone ph-game-controller"></i>Games<i class="ph ph-caret-down car"></i></button>
<div class="ddm"><a href="airlock.html"><b>Airlock</b><span>Survival base-builder, demo on Steam</span></a><a href="oldenhale.html"><b>Oldenhale</b><span>Medieval life simulator for mobile, in development</span></a><a href="kingdoms-tale.html"><b>Kingdoms Tale</b><span>Open world RPG, in development</span></a></div></li>
<li class="dd"><button class="ddb" aria-expanded="false"><i class="ph-duotone ph-toolbox"></i>Tools<i class="ph ph-caret-down car"></i></button>
<div class="ddm"><div class="sub"><a href="nature-lab.html" class="has"><b>Nature Lab</b><span>Vegetation authoring for Unreal</span><i class="ph ph-caret-right sc"></i></a><div class="subm"><a href="nature-lab.html"><b>Overview</b><span>Features, screenshots, specs</span></a><a href="nature-lab-guide.html"><b>Guide</b><span>Install, setup and how to use it</span></a><a href="support.html"><b>Support</b><span>FAQ and help</span></a></div></div><a href="index.html#ui-lab"><b>UI Lab <i>WIP</i></b><span>Game UI test bench</span></a><a href="index.html#map-lab"><b>Map Lab <i>WIP</i></b><span>World and county map builder</span></a><a href="index.html#avacen"><b>Avacen <i>WIP</i></b><span>World-building plugin suite</span></a></div></li>
<li><a href="index.html#studio"><i class="ph-duotone ph-buildings"></i>Studio</a></li>
<li><a href="index.html#contact"><i class="ph-duotone ph-envelope-simple"></i>Contact</a></li>
<li><button class="ico" id="sndBtn" aria-label="Sounds on" title="Sounds on / off"></button></li>
</ul></div></nav>`;
const y=new Date().getFullYear();
const FOOT=`<footer><div class="wrap"><img src="assets/logo-full.png" alt="Ironbridge Games, established 2025"><div class="links"><a href="index.html">Home</a><a href="airlock.html">Airlock</a><a href="oldenhale.html">Oldenhale</a><a href="kingdoms-tale.html">Kingdoms Tale</a><a href="nature-lab.html">Nature Lab</a><a href="nature-lab-guide.html">Guide</a><a href="licence.html">Licence</a><a href="support.html">Support</a></div><span>© 2025${y>2025?'–'+y:''} Ironbridge Games. Worlds worth getting lost in.</span></div></footer>`;
const n=document.getElementById('nav');if(n)n.outerHTML=NAV;
const f=document.getElementById('foot');if(f)f.outerHTML=FOOT;
// dropdowns + mobile menu
const dds=[...document.querySelectorAll('.dd')];
const closeAll=x=>dds.forEach(d=>{if(d!==x){d.classList.remove('open');d.querySelector('.ddb').setAttribute('aria-expanded','false')}});
dds.forEach(d=>{const b=d.querySelector('.ddb');
 b.addEventListener('click',e=>{e.stopPropagation();const o=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',o);b.setAttribute('aria-expanded',o);tick(o?660:520)});
 if(matchMedia('(hover:hover) and (min-width:761px)').matches){d.addEventListener('mouseenter',()=>{closeAll(d);d.classList.add('open')});d.addEventListener('mouseleave',()=>d.classList.remove('open'))}});
document.addEventListener('click',()=>closeAll(null));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll(null)});
const nl=document.getElementById('navList'),mb=document.getElementById('menuBtn');
mb.addEventListener('click',e=>{e.stopPropagation();const o=nl.classList.toggle('show');mb.setAttribute('aria-expanded',o);tick(600)});
nl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nl.classList.remove('show');closeAll(null)}));
// soft UI sounds
let on=!matchMedia('(prefers-reduced-motion:reduce)').matches,ac=null;
try{const v=localStorage.getItem('ib-sound');if(v!==null)on=v==='1'}catch(e){}
const sb=document.getElementById('sndBtn');
const setIcon=()=>{sb.innerHTML=`<i class="ph-duotone ph-${on?'speaker-high':'speaker-slash'}"></i>`;sb.setAttribute('aria-label',on?'Sounds on':'Sounds off')};setIcon();
function tick(fq=880,v=.035,d=.06){if(!on)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(fq,ac.currentTime);o.frequency.exponentialRampToValueAtTime(fq*.6,ac.currentTime+d);g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d+.02)}catch(e){}}
window.ibTick=tick;
sb.addEventListener('click',e=>{e.stopPropagation();on=!on;try{localStorage.setItem('ib-sound',on?'1':'0')}catch(x){}setIcon();tick(740,.05,.08)});
let last=null;document.addEventListener('pointerover',e=>{const t=e.target.closest('a,button,.card,.wc,.feat2,.gal img,.shots img');if(t&&t!==last){last=t;tick(t.matches('.card,.wc,.feat2')?420:t.matches('img')?560:900,.025,.05)}else if(!t)last=null});
document.addEventListener('click',e=>{if(e.target.closest('a,button'))tick(1200,.045,.05)},true);
// doc pages: highlight the section in view
const toc=[...document.querySelectorAll('.toc a')];
if(toc.length){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){toc.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))}}),{rootMargin:'-30% 0px -60% 0px'});document.querySelectorAll('.prose h2[id],.prose h3[id]').forEach(h=>io.observe(h))}
}

// guide pictures: click to see them full size
document.addEventListener('click',e=>{const z=document.querySelector('.zoom');if(z){z.remove();return}
const im=e.target.closest('.fig img');if(!im)return;const d=document.createElement('div');d.className='zoom';d.innerHTML='<img alt="">';d.firstChild.src=im.src;d.firstChild.alt=im.alt;document.body.appendChild(d)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.zoom')?.remove()});
