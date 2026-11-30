export function initNavigation(){
  const button=document.querySelector('.menu-toggle'),menu=document.querySelector('.main-nav'),overlay=document.querySelector('.overlay');menu.inert=true;
  const close=()=>{menu.classList.remove('open');menu.setAttribute('aria-hidden','true');menu.inert=true;button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');overlay.classList.remove('open')};
  const open=()=>{menu.inert=false;menu.classList.add('open');menu.setAttribute('aria-hidden','false');button.setAttribute('aria-expanded','true');button.setAttribute('aria-label','Close navigation');overlay.classList.add('open')};
  button.addEventListener('click',()=>menu.classList.contains('open')?close():open());
  menu.querySelector('.menu-close').addEventListener('click',close);
  menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',close));
  overlay.addEventListener('click',close);
  document.addEventListener('keydown',event=>{if(event.key==='Escape')close()});
  return {close,open};
}
