const KEY='PILORA-theme';
export function initTheme(){
  const button=document.querySelector('.theme-toggle');
  const apply=theme=>{document.body.classList.toggle('dark',theme==='dark');button.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');localStorage.setItem(KEY,theme)};
  apply((localStorage.getItem(KEY)||localStorage.getItem('verdene-theme'))==='dark'?'dark':'light');
  button.addEventListener('click',()=>apply(document.body.classList.contains('dark')?'light':'dark'));
}
