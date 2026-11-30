import {PRODUCTS} from './products.js';
import {fetchCatalog} from './api.js';
import {money} from './currency.js';

const CART_KEY='PILORA-cart';
const SHIPPING_FEE=100;
const FREE_SHIPPING_TARGET=500;
const emptyState=document.querySelector('#checkout-empty');
const layout=document.querySelector('#checkout-layout');
const itemsRoot=document.querySelector('#checkout-items');
const form=document.querySelector('#checkout-form');
const feedback=document.querySelector('#checkout-feedback');
let activeProducts=PRODUCTS;

function readCart(){
  try{
    const saved=JSON.parse(localStorage.getItem(CART_KEY)||localStorage.getItem('verdene-cart')||'{}');
    return saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{};
  }catch{return {}}
}

function getLines(products){
  const saved=readCart();
  return Object.entries(saved).map(([id,quantity])=>({product:products.find(item=>item.id===id),quantity:Math.floor(Number(quantity))}))
    .filter(line=>line.product&&line.quantity>0);
}

function appendText(parent,tag,className,value){
  const node=document.createElement(tag);
  if(className)node.className=className;
  node.textContent=value;
  parent.append(node);
  return node;
}

function render(lines){
  if(!lines.length){layout.hidden=true;emptyState.hidden=false;return}
  emptyState.hidden=true;layout.hidden=false;
  let subtotal=0;
  itemsRoot.replaceChildren();
  for(const {product,quantity} of lines){
    const lineTotal=product.price*quantity;subtotal+=lineTotal;
    const row=document.createElement('article');row.className='checkout-item';
    const image=document.createElement('img');
    image.src=product.image.startsWith('http')?product.image:new URL(product.image.replace(/^\.\//,''),new URL('../',window.location.href)).href;
    image.alt=product.name;image.loading='lazy';row.append(image);
    const details=document.createElement('div');details.className='checkout-item-details';
    appendText(details,'h3','',product.name);
    const variant=product.variant||product.size;
    if(variant)appendText(details,'p','checkout-variant',`Variant: ${variant}`);
    appendText(details,'p','checkout-quantity',`Qty ${quantity} × ${money(product.price)}`);
    row.append(details);appendText(row,'b','checkout-line-total',money(lineTotal));itemsRoot.append(row);
  }
  const delivery=subtotal>=FREE_SHIPPING_TARGET?0:SHIPPING_FEE;
  document.querySelector('#checkout-subtotal').textContent=money(subtotal);
  document.querySelector('#checkout-shipping').textContent=delivery===0?'Complimentary':money(delivery);
  document.querySelector('#checkout-total').textContent=money(subtotal+delivery);
}

async function init(){
  let products=PRODUCTS;
  try{const catalog=await fetchCatalog();if(catalog?.length)products=catalog}catch{/* Use the same local sample catalog as the storefront. */}
  activeProducts=products;
  render(getLines(products));
}

form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  if(!getLines(activeProducts).length){layout.hidden=true;emptyState.hidden=false;return}
  const submitButton=form.querySelector('.checkout-submit');
  submitButton.disabled=true;
  feedback.textContent='Your order was successful! Taking you back home…';
  localStorage.setItem(CART_KEY,'{}');
  localStorage.removeItem('verdene-cart');
  window.setTimeout(()=>window.location.replace('../index.html#home'),2200);
});

window.addEventListener('storage',event=>{
  if(event.key===CART_KEY||event.key==='verdene-cart')init();
});

init();
