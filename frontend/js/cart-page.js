import {PRODUCTS} from './products.js';
import {fetchCatalog} from './api.js';
import {money} from './currency.js';

const CART_KEY='PILORA-cart';
const root=document.querySelector('#cart-page-items');
const total=document.querySelector('#cart-page-total');
const checkout=document.querySelector('#cart-page-checkout');
let products=PRODUCTS;

function readEntries(){
  try{
    const saved=JSON.parse(localStorage.getItem(CART_KEY)||localStorage.getItem('verdene-cart')||'{}');
    return saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{};
  }catch{return {}}
}

let entries=readEntries();

function addText(parent,tag,className,text){
  const element=document.createElement(tag);
  if(className)element.className=className;
  element.textContent=text;
  parent.append(element);
  return element;
}

function render(){
  const rows=Object.entries(entries)
    .map(([id,quantity])=>({product:products.find(item=>item.id===id),quantity:Math.floor(Number(quantity))}))
    .filter(row=>row.product&&row.quantity>0);
  root.replaceChildren();
  if(!rows.length){
    addText(root,'p','','Your bag is having a quiet moment.');
    total.textContent='';
    checkout.hidden=true;
    return;
  }

  checkout.hidden=false;
  let subtotal=0;
  for(const {product,quantity} of rows){
    const lineTotal=product.price*quantity;subtotal+=lineTotal;
    const row=document.createElement('article');row.className='cart-page-row';
    const image=document.createElement('img');
    image.src=product.image.startsWith('http')?product.image:new URL(product.image.replace(/^\.\//,''),new URL('../',window.location.href)).href;
    image.alt=product.name;image.loading='lazy';row.append(image);
    const details=document.createElement('div');
    addText(details,'h2','',product.name);
    addText(details,'p','',`${quantity} × ${money(product.price)} each`);
    addText(details,'p','cart-page-line-total',`Line total: ${money(lineTotal)}`);
    row.append(details);
    const actions=document.createElement('div');actions.className='cart-page-actions';
    const decrease=addText(actions,'button','','−');decrease.type='button';decrease.dataset.quantity=product.id;decrease.dataset.change='-1';decrease.setAttribute('aria-label',`Decrease ${product.name} quantity`);
    addText(actions,'span','cart-page-quantity',String(quantity));
    const increase=addText(actions,'button','','+');increase.type='button';increase.dataset.quantity=product.id;increase.dataset.change='1';increase.setAttribute('aria-label',`Increase ${product.name} quantity`);
    const remove=addText(actions,'button','cart-page-remove','Remove');remove.type='button';remove.dataset.remove=product.id;
    row.append(actions);root.append(row);
  }
  total.textContent=`Subtotal: ${money(subtotal)}`;
}

root.addEventListener('click',event=>{
  const remove=event.target.closest('[data-remove]');
  if(remove){delete entries[remove.dataset.remove];}
  const quantity=event.target.closest('[data-quantity]');
  if(quantity){
    const id=quantity.dataset.quantity;
    const updated=Math.floor(Number(entries[id]))+Number(quantity.dataset.change);
    if(updated<=0)delete entries[id];else entries[id]=updated;
  }
  if(!remove&&!quantity)return;
  localStorage.setItem(CART_KEY,JSON.stringify(entries));
  render();
});

window.addEventListener('storage',event=>{
  if(event.key===CART_KEY||event.key==='verdene-cart'){entries=readEntries();render()}
});

async function init(){
  try{const catalog=await fetchCatalog();if(catalog?.length)products=catalog}catch{/* Keep the local catalog when the API is unavailable. */}
  render();
}

init();
