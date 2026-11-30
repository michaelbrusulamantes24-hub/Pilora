const STORAGE_KEY='PILORA-cart';
export function createCart(products,onChange){
  let items={};
  try{items=JSON.parse(localStorage.getItem(STORAGE_KEY)||localStorage.getItem('verdene-cart')||'{}')}catch{items={}}
  const persist=()=>{localStorage.setItem(STORAGE_KEY,JSON.stringify(items));onChange(api)};
  const api={
    add(id){if(!products.some(p=>p.id===id))return;items[id]=(items[id]||0)+1;persist()},
    setQuantity(id,quantity){if(!products.some(p=>p.id===id))return;if(quantity<=0)delete items[id];else items[id]=Math.floor(quantity);persist()},
    remove(id){delete items[id];persist()},
    get lines(){return Object.entries(items).filter(([,qty])=>qty>0).map(([id,qty])=>({product:products.find(p=>p.id===id),quantity:qty})).filter(line=>line.product)},
    get count(){return this.lines.reduce((sum,line)=>sum+line.quantity,0)},
    get subtotal(){return this.lines.reduce((sum,line)=>sum+line.product.price*line.quantity,0)}
  };
  return api;
}
