import {firebaseConfig,useEmulators} from '../config.js';

let connection;
export async function catalogClient(){
 if(!connection)connection=(async()=>{
  const sdk=await import('../vendor/firebase-sdk.js');
  const app=sdk.initializeApp(firebaseConfig,'mac-public-catalog');
  const db=sdk.getFirestore(app);
  if(useEmulators)sdk.connectFirestoreEmulator(db,'127.0.0.1',8081);
  return {sdk,db};
 })();
 return connection;
}
export async function catalogData(){
 const {sdk,db}=await catalogClient();
 const [products,settings]=await Promise.all([
  sdk.getDocsFromServer(sdk.query(sdk.collection(db,'catalogProducts'),sdk.where('visible','==',true))),
  sdk.getDocFromServer(sdk.doc(db,'catalogSettings','store'))
 ]);
 return {products:products.docs.map(x=>({id:x.id,...x.data()})),settings:settings.data()||{storeName:'MAC Store',whatsapp:''}};
}
export function orderLines(cart,products){
 let running=0;
 return cart.map(({productId,qty})=>{
  const p=products.find(x=>x.id===productId);
  if(!p?.visible||!p.available||!Number.isInteger(qty)||qty<1||qty>10||(p.quantity!==null&&qty>p.quantity))throw Error('Un producto ya no tiene las unidades solicitadas. Actualiza el catálogo.');
  const lineTotalCents=p.priceCents*qty;running+=lineTotalCents;
  return {productId,name:p.name,qty,unitPriceCents:p.priceCents,lineTotalCents,runningTotalCents:running};
 });
}
export async function createCatalogOrder(data){
 const {sdk,db}=await catalogClient();
 const id=crypto.randomUUID(),ref=sdk.doc(db,'catalogOrders',id);
 await sdk.setDoc(ref,{...data,status:'new',adminNotes:'',createdAt:sdk.serverTimestamp()});
 return id;
}
