const KEY="edenglow_cart";
function getCart(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function saveCart(c){try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}updateCount()}
function addToCart(id){const c=getCart();c[id]=(c[id]||0)+1;saveCart(c)}
function setQty(id,q){const c=getCart();if(q<=0)delete c[id];else c[id]=q;saveCart(c)}
function updateCount(){const n=Object.values(getCart()).reduce((a,b)=>a+b,0);document.querySelectorAll(".count").forEach(e=>e.textContent=n)}
function cardHTML(p){return `<a class="card" href="product.html?id=${p.id}"><div class="ph"><img src="${p.img}" alt="${p.name}" loading="lazy"></div><h3>${p.name}</h3><p>${p.size} · <span class="price">Price on request</span></p></a>`}
document.addEventListener("DOMContentLoaded",updateCount);
