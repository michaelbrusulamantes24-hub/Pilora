// PILORA campaign and product photography supplied with the project.
const image = (name) => `./assets/images/pilora/${name}.jpg`;
export const PRODUCT_IMAGES = {
  cleanser: image('0300474f-0cee-4887-992a-2380d78de8c8'),
  handCream: image('cada4885-9a93-431c-8c4a-76619809115e'),
  set: image('c3ab8f23-baf3-47c0-8686-4243785590a7'),
  packaging: image('99796117-808a-40f9-be01-e3cd73a6d49d'),
  balm: image('9052c400-31a2-4b5b-83f1-3c57e8de7373'),
  coconut: image('813ff198-78b7-4ebb-9e1f-42a7c2b588ac'),
  doubleCream: image('34be2905-7abc-49dc-9635-a2af7a27e359'),
  cream: image('26bd2e6f-958f-4b8c-98ed-6281c4a6d768'),
  ritual: image('14c0be13-eb22-42e3-a57c-110dac1719ef'),
  tubes: image('08f10171-7613-4734-a99b-c38d01e1b422'),
  tube: image('f71e6bd2-ae7c-4b31-98ff-ac5e40532caf')
};

// Sample catalog. Add an entry here and put its image in the matching category folder.
export const PRODUCTS = [
  {id:'dew-cleanser',name:'Dewdrop Gel Cleanser',category:'Cleansers',kind:'skincare',price:199,rating:'4.9',reviews:128,tag:'BEST LOVED',desc:'A fresh, cushiony cleanse with aloe and green tea. Leaves skin feeling like skin.'},
  {id:'glow-serum',name:'Good Morning Vitamin C',category:'Serums',kind:'skincare',price:349,rating:'4.8',reviews:96,tag:'JUST IN',desc:'A brightening daily serum with stable vitamin C and soothing botanical extracts.'},
  {id:'cloud-cream',name:'Cloud Nine Moisturizer',category:'Moisturizers',kind:'skincare',price:299,rating:'5.0',reviews:214,tag:'SKIN FAVORITE',desc:'A lightweight, comforting cream with ceramides to keep your barrier happy.'},
  {id:'night-oil',name:'Slow Down Face Oil',category:'Serums',kind:'skincare',price:429,rating:'4.9',reviews:82,tag:'NIGHT RITUAL',desc:'A silky blend of squalane and evening primrose for a nourished morning glow.'},
  {id:'soft-body',name:'Sunday Body Butter',category:'Body care',kind:'bodycare',price:249,rating:'4.8',reviews:65,tag:'LIMITED BATCH',desc:'A rich, velvety body cream with shea butter and a soft, barely-there scent.'},
  {id:'daily-spf',name:'Daylight Mineral SPF 30',category:'Moisturizers',kind:'skincare',price:399,rating:'4.7',reviews:143,tag:'EVERYDAY ESSENTIAL',desc:'Gentle mineral protection with a sheer finish. Your daily dose of daylight.'}
].map((product,index)=>({...product,image:[PRODUCT_IMAGES.cleanser,PRODUCT_IMAGES.handCream,PRODUCT_IMAGES.cream,PRODUCT_IMAGES.tube,PRODUCT_IMAGES.doubleCream,PRODUCT_IMAGES.balm][index]}));
