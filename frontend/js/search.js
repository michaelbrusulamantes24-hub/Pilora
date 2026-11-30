export function initSearch(onSearch,onSubmit){
  const input=document.querySelector('#search-input');
  const form=input.closest('form');
  input.addEventListener('input',()=>onSearch(input.value));
  form.addEventListener('submit',event=>{event.preventDefault();onSubmit(input.value)});
}
