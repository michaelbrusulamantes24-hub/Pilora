export async function fetchCatalog(){
  const configured=window.PILORA_CONFIG?.apiBaseUrl;
  if(!configured)return null;
  const endpoint=new URL('products.php',new URL(configured,window.location.href));
  const response=await fetch(endpoint,{headers:{Accept:'application/json'}});
  if(!response.ok)throw new Error(`Catalog API returned ${response.status}`);
  const body=await response.json();
  if(!Array.isArray(body.data))throw new Error('Catalog API response did not contain a product list');
  return body.data.map(item=>({...item,price:Number(item.price),rating:Number(item.rating).toFixed(1),reviews:Number(item.reviews),image:item.image.startsWith('http')?item.image:`./${item.image.replace(/^\.\//,'')}`}));
}
