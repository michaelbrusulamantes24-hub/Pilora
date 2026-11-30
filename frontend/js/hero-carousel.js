export function initHeroCarousel(){
  const carousel=document.querySelector('.hero-carousel');
  if(!carousel)return;
  const slides=[...carousel.querySelectorAll('[data-hero-slide]')];
  const dots=[...document.querySelectorAll('[data-hero-dot]')];
  const previous=document.querySelector('.hero-carousel-prev');
  const next=document.querySelector('.hero-carousel-next');
  if(slides.length<2)return;

  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let active=0,timer;
  const show=index=>{
    active=(index+slides.length)%slides.length;
    slides.forEach((slide,slideIndex)=>{
      const offset=(slideIndex-active+slides.length)%slides.length;
      slide.classList.toggle('is-active',offset===0);
      slide.classList.toggle('is-after',offset===1);
      slide.classList.toggle('is-before',offset===slides.length-1);
      slide.setAttribute('aria-hidden',String(offset!==0));
    });
    dots.forEach((dot,dotIndex)=>dot.setAttribute('aria-pressed',String(dotIndex===active)));
  };
  const stop=()=>{window.clearInterval(timer);timer=undefined};
  const start=()=>{
    stop();
    if(reducedMotion||document.hidden||carousel.matches(':hover')||carousel.contains(document.activeElement))return;
    timer=window.setInterval(()=>show(active+1),5200);
  };

  previous.addEventListener('click',()=>{show(active-1);start()});
  next.addEventListener('click',()=>{show(active+1);start()});
  dots.forEach((dot,index)=>dot.addEventListener('click',()=>{show(index);start()}));
  carousel.addEventListener('pointerenter',stop);
  carousel.addEventListener('pointerleave',start);
  carousel.addEventListener('focusin',stop);
  carousel.addEventListener('focusout',event=>{if(!carousel.contains(event.relatedTarget))start()});
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  show(0);
  start();
}
