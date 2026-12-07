const products = [
  {id:1,cat:"mobiles",name:"Nova X Pro 5G",price:64999,old:69999,tag:"BESTSELLER",rating:"4.8",img:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=700&q=85"},
  {id:2,cat:"mobiles",name:"PixelWave 9",price:52999,old:57999,tag:"JUST IN",rating:"4.7",img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85"},
  {id:3,cat:"mobiles",name:"Galaxy S Lite",price:38999,old:42999,tag:"POPULAR",rating:"4.6",img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85"},
  {id:4,cat:"mobiles",name:"iPhone 15",price:69900,old:74900,tag:"DEAL",rating:"4.9",img:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=700&q=85"},
  {id:5,cat:"mobiles",name:"OnePlus Nord 5",price:27999,old:30999,tag:"GREAT VALUE",rating:"4.5",img:"https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=700&q=85"},
  {id:6,cat:"mobiles",name:"Moto Edge Neo",price:21999,old:24999,tag:"DEAL",rating:"4.4",img:"https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=700&q=85"},
  {id:7,cat:"mobiles",name:"Redmi Note Max",price:18999,old:21999,tag:"POPULAR",rating:"4.5",img:"https://images.unsplash.com/photo-1598327106026-d9521da673d1?auto=format&fit=crop&w=700&q=85"},
  {id:8,cat:"mobiles",name:"Nothing Phone (2a)",price:23999,old:26999,tag:"TRENDING",rating:"4.6",img:"https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=700&q=85"},
  {id:9,cat:"mobiles",name:"Vivo V40",price:34999,old:37999,tag:"JUST IN",rating:"4.5",img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85"},
  {id:10,cat:"mobiles",name:"Realme GT Air",price:31999,old:35999,tag:"HOT PICK",rating:"4.4",img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85"},
  {id:11,cat:"laptops",name:"MacBook Air 13",price:99900,old:109900,tag:"BESTSELLER",rating:"4.9",img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85"},
  {id:12,cat:"laptops",name:"ZenBook OLED 14",price:89990,old:94990,tag:"JUST IN",rating:"4.8",img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85"},
  {id:13,cat:"laptops",name:"IdeaPad Slim 5",price:62990,old:68990,tag:"GREAT VALUE",rating:"4.6",img:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=85"},
  {id:14,cat:"laptops",name:"HP Pavilion Plus",price:74990,old:79990,tag:"POPULAR",rating:"4.6",img:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=85"},
  {id:15,cat:"laptops",name:"Dell Inspiron 14",price:57990,old:62990,tag:"DEAL",rating:"4.5",img:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=700&q=85"},
  {id:16,cat:"laptops",name:"Acer Swift Go",price:68990,old:72990,tag:"HOT PICK",rating:"4.5",img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85"},
  {id:17,cat:"laptops",name:"ASUS TUF Gaming",price:84990,old:92990,tag:"GAMING",rating:"4.7",img:"https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=700&q=85"},
  {id:18,cat:"laptops",name:"Lenovo Yoga 7",price:92990,old:99990,tag:"2-IN-1",rating:"4.7",img:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=85"},
  {id:19,cat:"laptops",name:"MSI Modern 15",price:54990,old:59990,tag:"DEAL",rating:"4.4",img:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=700&q=85"},
  {id:20,cat:"laptops",name:"Surface Laptop Go",price:79990,old:84990,tag:"COMPACT",rating:"4.6",img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85"},
  {id:21,cat:"clothes",name:"Everyday Cotton Tee",price:799,old:1199,tag:"BESTSELLER",rating:"4.7",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85"},
  {id:22,cat:"clothes",name:"Relaxed Fit Shirt",price:1499,old:1999,tag:"JUST IN",rating:"4.6",img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=85"},
  {id:23,cat:"clothes",name:"Classic Denim Jacket",price:2499,old:3299,tag:"POPULAR",rating:"4.8",img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85"},
  {id:24,cat:"clothes",name:"Straight Fit Jeans",price:1899,old:2499,tag:"GREAT VALUE",rating:"4.5",img:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=85"},
  {id:25,cat:"clothes",name:"Soft Knit Sweater",price:2199,old:2899,tag:"COZY PICK",rating:"4.7",img:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=85"},
  {id:26,cat:"clothes",name:"Linen Blend Trousers",price:1799,old:2299,tag:"JUST IN",rating:"4.4",img:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=85"},
  {id:27,cat:"clothes",name:"Everyday Hoodie",price:1999,old:2599,tag:"POPULAR",rating:"4.6",img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85"},
  {id:28,cat:"clothes",name:"Minimal Midi Dress",price:2299,old:2999,tag:"TRENDING",rating:"4.7",img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85"},
  {id:29,cat:"clothes",name:"Canvas Overshirt",price:1699,old:2199,tag:"HOT PICK",rating:"4.5",img:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85"},
  {id:30,cat:"clothes",name:"Weekend Cargo Pants",price:1899,old:2499,tag:"DEAL",rating:"4.5",img:"https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=700&q=85"}
];

const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
const cart = {};
const grids = [...document.querySelectorAll(".product-grid")];
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const toast = document.getElementById("toast");
let toastTimer;

function renderProducts(){
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;
  grids.forEach(grid => {
    const category = grid.dataset.category;
    let items = products.filter(p => p.cat === category && (p.name.toLowerCase().includes(query) || category.includes(query)));
    if(sortSelect.value === "low") items.sort((a,b)=>a.price-b.price);
    if(sortSelect.value === "high") items.sort((a,b)=>b.price-a.price);
    visibleCount += items.length;
    grid.innerHTML = items.length ? items.map(p => `
      <article class="product-card">
        <div class="product-image"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="tag">${p.tag}</span>
          <button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div>
        <div class="product-info"><span class="product-category">${categoryLabel(p.cat)}</span><h4 title="${p.name}">${p.name}</h4>
          <div class="price-row"><span class="price">${money(p.price)}</span><span class="old-price">${money(p.old)}</span></div>
          <div class="rating">★ ${p.rating} <span style="color:#a0a3a8">· Inclusive of all taxes</span></div></div>
      </article>`).join("") : `<div class="no-results">No matching products in this section.</div>`;
  });
  document.getElementById("resultCount").textContent = `${visibleCount} product${visibleCount===1?"":"s"}`;
}
function categoryLabel(cat){return cat==="mobiles"?"MOBILE PHONES":cat==="laptops"?"LAPTOPS":"CLOTHING"}
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200)}
function addToCart(id){cart[id]=(cart[id]||0)+1;updateCart();showToast("Added to your bag ✨")}
function updateCart(){
  const count=Object.values(cart).reduce((a,b)=>a+b,0);
  document.getElementById("cartCount").textContent=count;
  const chosen=products.filter(p=>cart[p.id]);
  document.getElementById("cartItems").innerHTML=chosen.length?chosen.map(p=>`
    <div class="cart-line"><img src="${p.img}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${cart[p.id]}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}">✕</button></div>`).join(""):`<div class="empty-cart">Your bag is looking a little empty.<br>Find something you love ✨</div>`;
  const total=chosen.reduce((sum,p)=>sum+p.price*cart[p.id],0);
  document.getElementById("cartSubtotal").textContent=money(total);
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartBackdrop").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartBackdrop").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true")}

document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");if(add)addToCart(Number(add.dataset.add));
  const qty=e.target.closest("[data-qty]");if(qty){const id=Number(qty.dataset.qty);cart[id]+=Number(qty.dataset.delta);if(cart[id]<=0)delete cart[id];updateCart()}
  const remove=e.target.closest("[data-remove]");if(remove){delete cart[Number(remove.dataset.remove)];updateCart()}
});
searchInput.addEventListener("input",renderProducts);
sortSelect.addEventListener("change",renderProducts);
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("cartBackdrop").addEventListener("click",closeCart);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
document.getElementById("checkoutButton").addEventListener("click",()=>showToast("Demo store: checkout is not connected yet."));
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();showToast("You're on the list — thank you!");e.target.reset()});
renderProducts();