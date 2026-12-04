/* Menu, navegação por seção e efeitos de entrada. */
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navlinks');
const header = document.querySelector('.header');
const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
const sections = ['conteudo','sobre','especialidades','atendimento','contato'].map(id=>document.getElementById(id)).filter(Boolean);
const mobile = window.matchMedia('(max-width:900px)');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
function setMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.querySelector('.menu-label').textContent=open?'Fechar':'Menu';
}
function closeMenu(){setMenu(false);}
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
if(mobile.addEventListener)mobile.addEventListener('change',closeMenu);else if(mobile.addListener)mobile.addListener(closeMenu);
function select(id){links.forEach(link=>{if(link.hash==='#'+id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}
let pending=false,lockUntil=0,unlockTimer;
function update(){pending=false;if(performance.now()<lockUntil)return;const offset=header.getBoundingClientRect().height+Math.min(100,innerHeight*.15);let id='conteudo';for(const section of sections){if(section.getBoundingClientRect().top<=offset)id=section.id;}if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)id='contato';select(id);}
function schedule(){if(!pending){pending=true;requestAnimationFrame(update);}}
function goTo(id,animate=true){
 const target=document.getElementById(id);if(!target)return;
 closeMenu();select(id);
 lockUntil=performance.now()+1100;clearTimeout(unlockTimer);
 // Explicit scrolling also works when a preview blocks native fragment navigation.
 const y=id==='conteudo'?0:Math.max(0,window.scrollY+target.getBoundingClientRect().top-header.getBoundingClientRect().height-12);
 window.scrollTo({top:y,behavior:animate&&!reduced.matches?'smooth':'instant'});
 unlockTimer=setTimeout(()=>{lockUntil=0;schedule();},1150);
}
links.forEach(link=>link.addEventListener('click',event=>{
 const id=link.hash.slice(1);if(!document.getElementById(id))return;
 event.preventDefault();
 goTo(id);
 try{if(location.hash!==link.hash)history.pushState(null,'',link.hash);}catch(error){/* local previews may restrict history */}
}));
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
window.addEventListener('popstate',()=>goTo(location.hash.slice(1)||'conteudo',false));
window.addEventListener('hashchange',()=>goTo(location.hash.slice(1)||'conteudo',false));
// Keep the menu and section navigation independent from optional visual effects.
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
if('IntersectionObserver' in window&&!reduced.matches){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');observer.unobserve(entry.target);}});},{threshold:0.06});document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('pending');observer.observe(el);}});}
update();
