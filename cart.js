const KEY="edenglow_cart_v2";
/* cart keys: "product-id" or "product-id~variant-id" */
function getCart(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function saveCart(c){try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}updateCount()}
function makeKey(id,v){return v?id+"~"+v:id}
function addToCart(id,v){const c=getCart(),k=makeKey(id,v);c[k]=(c[k]||0)+1;saveCart(c)}
function setQty(k,q){const c=getCart();if(q<=0)delete c[k];else c[k]=q;saveCart(c)}
function resolveKey(k){const [id,vid]=k.split("~");const p=PRODUCTS.find(x=>x.id===id);if(!p)return null;
  const v=vid&&p.variants?p.variants.find(x=>x.id===vid):null;if(vid&&!v)return null;
  return {p,v,name:p.name+(v?" ("+v.label+")":""),img:v?v.img:p.img,size:v?v.label:p.size}}
function updateCount(){const n=Object.values(getCart()).reduce((a,b)=>a+b,0);document.querySelectorAll(".count").forEach(e=>e.textContent=n)}
function cardHTML(p){return `<a class="card" href="product.html?id=${p.id}"><div class="ph"><img src="${p.img}" alt="${p.name}" loading="lazy"></div><h3>${p.name}</h3><p>${p.size} · <span class="price">Price on request</span></p></a>`}
document.addEventListener("DOMContentLoaded",updateCount);
