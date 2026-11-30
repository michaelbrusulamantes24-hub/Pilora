import {PRODUCTS} from './products.js';
import {createCart} from './cart.js';
import {initNavigation} from './navigation.js';
import {initSearch} from './search.js';
import {initTheme} from './theme.js';
import {initAnimations} from './animations.js';
import {fetchCatalog} from './api.js';
import {money} from './currency.js';
import {initHeroCarousel} from './hero-carousel.js';

let products=[...PRODUCTS],filter='All',query='',promoIndex=0,quoteIndex=0,toastTimer;
const grid=document.querySelector('#product-grid'),menu=initNavigation();
initTheme();initAnimations();initHeroCarousel();

function toast(message){const el=document.querySelector('.toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}

function renderProducts(){
  const sort=document.querySelector('#sort-select').value;
  let shown=products.filter(p=>(filter==='All'||p.category===filter)&&`${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(query.toLowerCase()));
  if(sort==='low')shown.sort((a,b)=>a.price-b.price);if(sort==='high')shown.sort((a,b)=>b.price-a.price);
  grid.innerHTML=shown.length?shown.map((p,i)=>`<article class="product-card" style="animation-delay:${i*55}ms"><div class="product-image" data-quick="${p.id}"><img loading="lazy" src="${p.image}" alt="${p.name}"/><span class="product-label">${p.tag}</span><button class="favorite" aria-label="Save ${p.name}" data-favorite="${p.id}">♡</button><button class="quick-view" data-quick="${p.id}">Quick view</button></div><div class="product-info"><div class="product-topline"><div><h3>${p.name}</h3><div class="rating">★★★★★ <span>${p.rating} (${p.reviews})</span></div></div><span class="product-price">${money(p.price)}</span></div><p>${p.desc}</p><button class="add-button" data-add="${p.id}">Add to bag&nbsp;&nbsp; +</button></div></article>`).join(''):'<p class="no-results">No little rituals found. Try another search.</p>';
}

function renderCart(){
  if(!cart)return;
  const count=cart.count,total=cart.subtotal;
  document.querySelector('.cart-count').textContent=count;document.querySelector('.drawer-count').textContent=`(${count})`;
  document.querySelector('.cart-empty').style.display=count?'none':'block';document.querySelector('.cart-summary').classList.toggle('visible',count>0);
  document.querySelector('.subtotal b').textContent=money(total);document.querySelector('.shipping-progress b').textContent=money(Math.max(0,500-total));document.querySelector('.shipping-progress i').style.width=`${Math.min(100,total/500*100)}%`;
  document.querySelector('.cart-items').innerHTML=cart.lines.map(({product:p,quantity})=>`<article class="cart-item"><img src="${p.image}" alt="${p.name}"/><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="quantity-control"><button aria-label="Decrease quantity" data-qty="${p.id}" data-change="-1">−</button><span>${quantity}</span><button aria-label="Increase quantity" data-qty="${p.id}" data-change="1">+</button></div><button class="remove-item" data-remove="${p.id}">Remove</button></div><b>${money(p.price*quantity)}</b></article>`).join('');
}
let cart=createCart(products,renderCart);renderCart();

function showQuick(id){const p=products.find(item=>item.id===id);if(!p)return;document.querySelector('.modal-content').innerHTML=`<img src="${p.image}" alt="${p.name}"/><div class="modal-details"><span class="eyebrow">${p.category.toUpperCase()} · ${p.tag}</span><h2>${p.name}</h2><div class="rating">★★★★★ <span>${p.rating} · ${p.reviews} reviews</span></div><p>${p.desc}</p><p>Made with thoughtfully sourced botanicals. Gentle enough for everyday, and always a pleasure to reach for.</p><h3>${money(p.price)}</h3><button class="button button-dark" data-add="${p.id}">Add to bag <span>↗</span></button></div>`;document.querySelector('.quick-modal').showModal()}

document.addEventListener('click',event=>{
  const add=event.target.closest('[data-add]');if(add){cart.add(add.dataset.add);toast(`${products.find(p=>p.id===add.dataset.add)?.name||'Item'} added to your bag`);if(document.querySelector('.quick-modal').open)document.querySelector('.quick-modal').close();return}
  const quick=event.target.closest('[data-quick]');if(quick){showQuick(quick.dataset.quick);return}
  const favorite=event.target.closest('[data-favorite]');if(favorite){favorite.classList.toggle('active');favorite.textContent=favorite.classList.contains('active')?'♥':'♡';toast(favorite.classList.contains('active')?'Saved to your favorites':'Removed from favorites');return}
  const quantity=event.target.closest('[data-qty]');if(quantity){const line=cart.lines.find(item=>item.product.id===quantity.dataset.qty);cart.setQuantity(quantity.dataset.qty,(line?.quantity||0)+Number(quantity.dataset.change));return}
  const remove=event.target.closest('[data-remove]');if(remove){cart.remove(remove.dataset.remove);toast('Removed from your bag')}
});

document.querySelectorAll('.filter-chip').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filter-chip.active')?.classList.remove('active');button.classList.add('active');filter=button.dataset.filter;renderProducts()}));
document.querySelector('#sort-select').addEventListener('change',renderProducts);
initSearch(value=>{query=value;renderProducts()},()=>{menu.close();document.querySelector('#shop').scrollIntoView({behavior:'smooth',block:'start'})});

const drawer=document.querySelector('.cart-drawer'),overlay=document.querySelector('.overlay');
function closeCart(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');if(!document.querySelector('.main-nav').classList.contains('open'))overlay.classList.remove('open')}
document.querySelector('.cart-toggle').addEventListener('click',()=>{menu.close();drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');overlay.classList.add('open')});
document.querySelector('.drawer-close').addEventListener('click',closeCart);overlay.addEventListener('click',closeCart);document.querySelector('.continue-shopping').addEventListener('click',closeCart);
document.querySelector('.checkout-button').addEventListener('click',event=>{
  const button=event.currentTarget;
  if(!cart.count){toast('Your bag is empty. Add a product before checkout.');return}
  if(button.disabled)return;
  button.disabled=true;
  window.location.assign('pages/checkout.html');
});
document.querySelector('.modal-close').addEventListener('click',()=>document.querySelector('.quick-modal').close());document.querySelector('.quick-modal').addEventListener('click',event=>{if(event.target===event.currentTarget)event.currentTarget.close()});

document.querySelectorAll('.category-card').forEach(card=>card.addEventListener('click',()=>{filter=card.dataset.category;document.querySelectorAll('.filter-chip').forEach(button=>button.classList.toggle('active',button.dataset.filter===filter));renderProducts()}));
document.querySelector('#newsletter-form').addEventListener('submit',event=>{event.preventDefault();const input=document.querySelector('#email'),message=document.querySelector('#form-message');if(!input.checkValidity()){input.reportValidity();return}message.textContent='You’re on the list. A little goodness is headed your way ✳';message.style.color='#71815f';input.value='';toast('Thanks for joining us!')});

const quotes=[{text:'My morning routine finally feels like a moment for me. And my skin? Happier than it’s been in years.',person:'Maya R.'},{text:'The kind of skincare that makes you feel good before you even put it on. The cleanser is a forever favorite.',person:'Elena T.'},{text:'Simple, gentle, and actually lovely to use. My skin barrier and I are both much happier.',person:'Nina S.'}];
function setQuote(index){quoteIndex=(index+quotes.length)%quotes.length;const quote=quotes[quoteIndex];document.querySelector('#quote-text').textContent=quote.text;document.querySelector('#quote-index').textContent=`0${quoteIndex+1} — 03`}
document.querySelector('.quote-prev').addEventListener('click',()=>setQuote(quoteIndex-1));document.querySelector('.quote-next').addEventListener('click',()=>setQuote(quoteIndex+1));

const promos=[{eyebrow:'YOUR NEW DAILY RITUAL',title:'Less routine.<br/><em>More ritual.</em>',text:'Everything your skin needs, nothing it doesn’t. Meet the three-step ritual that makes getting ready feel like slowing down.',image:'./assets/images/pilora/99796117-808a-40f9-be01-e3cd73a6d49d.jpg'},{eyebrow:'A LITTLE SOMETHING EXTRA',title:'Good skin.<br/><em>Good planet.</em>',text:'Save 15% on your first ritual set, thoughtfully packed in refillable, recyclable glass.',image:'./assets/images/pilora/c3ab8f23-baf3-47c0-8686-4243785590a7.jpg'},{eyebrow:'MEET YOUR NEW FAVORITES',title:'Small batch.<br/><em>Big feeling.</em>',text:'Freshly made botanical essentials, created to make your everyday feel a little more special.',image:'./assets/images/pilora/14c0be13-eb22-42e3-a57c-110dac1719ef.jpg'}];
function setPromo(index){promoIndex=(index+promos.length)%promos.length;const promo=promos[promoIndex],section=document.querySelector('.promo');section.querySelector('.promo-copy .eyebrow').textContent=promo.eyebrow;section.querySelector('.promo-copy h2').innerHTML=promo.title;section.querySelector('.promo-copy>p').textContent=promo.text;section.querySelector('.promo-image img').src=promo.image;section.querySelector('.promo-pagination>span').textContent=`0${promoIndex+1}`}
document.querySelector('.promo-prev').addEventListener('click',()=>setPromo(promoIndex-1));document.querySelector('.promo-next').addEventListener('click',()=>setPromo(promoIndex+1));
let promoTimer=setInterval(()=>setPromo(promoIndex+1),6500);document.querySelector('.promo').addEventListener('mouseenter',()=>{clearInterval(promoTimer);promoTimer=null});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeCart()});
renderProducts();
fetchCatalog().then(remoteProducts=>{if(remoteProducts?.length){products=remoteProducts;cart=createCart(products,renderCart);renderProducts();renderCart()}}).catch(()=>{/* Keep the local sample catalog available when the API is not configured. */});
