// PILORA product and campaign photography supplied with the project.
const image = (name, extension = 'jpg') => `./assets/images/pilora/${name}.${extension}`;
export const PRODUCT_IMAGES = {
  handCreamJar: image('addition1', 'png'),
  handCreamTube: image('addition2', 'png'),
  handCreamDuo: image('cada4885-9a93-431c-8c4a-76619809115e'),
  handCreamAndBalm: image('14c0be13-eb22-42e3-a57c-110dac1719ef'),
  balmSet: image('99796117-808a-40f9-be01-e3cd73a6d49d'),
  balmTubes: image('08f10171-7613-4734-a99b-c38d01e1b422')
};

// Keep catalog data centralized so product cards, quick view, bag and checkout
// all use the same descriptive names and supplied photography.
export const PRODUCTS = [
  {id:'dew-cleanser',name:'Pili Hand Cream — Jar',category:'Body care',kind:'bodycare',price:199,rating:'4.9',reviews:128,tag:'BEST LOVED',desc:'PILI-based hand cream in a keepsake jar, shown with botanical styling.',image:PRODUCT_IMAGES.handCreamJar},
  {id:'glow-serum',name:'Pili Hand Cream — Travel Tube',category:'Body care',kind:'bodycare',price:349,rating:'4.8',reviews:96,tag:'JUST IN',desc:'A portable tube of PILORA pili-based hand cream for your everyday bag.',image:PRODUCT_IMAGES.handCreamTube},
  {id:'cloud-cream',name:'Pili Hand Cream Duo',category:'Body care',kind:'bodycare',price:299,rating:'5.0',reviews:214,tag:'SKIN FAVORITE',desc:'Two jars of PILORA pili-based hand cream, presented together.',image:PRODUCT_IMAGES.handCreamDuo},
  {id:'night-oil',name:'Pili Lip Balm & Hand Cream Set',category:'Sets',kind:'bodycare',price:429,rating:'4.9',reviews:82,tag:'NIGHT RITUAL',desc:'A coordinated PILORA set featuring a hand cream jar and lip balm tube.',image:PRODUCT_IMAGES.handCreamAndBalm},
  {id:'soft-body',name:'Pili Lip Balm Gift Set',category:'Lip care',kind:'skincare',price:249,rating:'4.8',reviews:65,tag:'LIMITED BATCH',desc:'PILORA pili-based lip balm packaging with a matching hand cream jar.',image:PRODUCT_IMAGES.balmSet},
  {id:'daily-spf',name:'Pili Lip Balm Tube Pair',category:'Lip care',kind:'skincare',price:399,rating:'4.7',reviews:143,tag:'EVERYDAY ESSENTIAL',desc:'Two PILORA balm tubes, photographed in the brand’s soft botanical style.',image:PRODUCT_IMAGES.balmTubes}
];
