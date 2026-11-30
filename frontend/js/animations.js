export function initAnimations(){
  const nodes=document.querySelectorAll('.section-heading,.story-copy,.newsletter,.testimonial,.category-card,.values-strip>div');
  if(!('IntersectionObserver' in window)){nodes.forEach(node=>node.classList.add('in-view'));return}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:.12});
  nodes.forEach(node=>{node.classList.add('reveal');observer.observe(node)});
}
