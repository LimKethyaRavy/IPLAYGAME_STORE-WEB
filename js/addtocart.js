     const products = [
  {
    id: 1,
    name: 'ASUS ROG G615JHR-RV073',
    price: 2380,
    img: null,
    specs: { CPU: 'Intel® Core™ i7-14650HX', RAM: '16GB DDR5', Storage: '1TB M.2 PCIe', GPU: 'NVIDIA RTX 4060', Display: '16" FHD 165Hz' }
  },
  {
    id: 2,
    name: 'ASUS ROG Strix G16 G614',
    price: 1999,
    img: null,
    specs: { CPU: 'Intel® Core™ i9-13980HX', RAM: '32GB DDR5', Storage: '2TB M.2 PCIe', GPU: 'NVIDIA RTX 4070', Display: '16" QHD 240Hz' }
  },
  {
    id: 3,
    name: 'ASUS ROG Zephyrus G14',
    price: 1749,
    img: null,
    specs: { CPU: 'AMD Ryzen 9 7940HS', RAM: '16GB DDR5', Storage: '1TB M.2 PCIe', GPU: 'NVIDIA RTX 4060', Display: '14" QHD+ 165Hz' }
  },
  {
    id: 4,
    name: 'ASUS TUF Gaming F15',
    price: 1199,
    img: null,
    specs: { CPU: 'Intel® Core™ i7-13700H', RAM: '16GB DDR4', Storage: '512GB M.2 PCIe', GPU: 'NVIDIA RTX 4050', Display: '15.6" FHD 144Hz' }
  },
  {
    id: 5,
    name: 'ASUS ROG Flow X13',
    price: 1599,
    img: null,
    specs: { CPU: 'AMD Ryzen 9 7940HS', RAM: '16GB DDR5', Storage: '1TB M.2 PCIe', GPU: 'NVIDIA RTX 4060', Display: '13.4" QHD+ 165Hz' }
  },
  {
    id: 6,
    name: 'ASUS ProArt Studiobook 16',
    price: 2799,
    img: null,
    specs: { CPU: 'Intel® Core™ i9-13980HX', RAM: '64GB DDR5', Storage: '4TB M.2 PCIe', GPU: 'NVIDIA RTX 4090', Display: '16" OLED 120Hz' }
  },
];
 
// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem('asusCart') || '[]');
 
function saveCart() { localStorage.setItem('asusCart', JSON.stringify(cart)); }
 
function getTotalItems() { return cart.reduce((s, i) => s + i.qty, 0); }
 
function updateBadge() {
  const badge = document.getElementById('cartBadge');
  const count = getTotalItems();
  badge.textContent = count;
  if (count > 0) badge.classList.add('visible');
  else badge.classList.remove('visible');
}
 
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2500);
}
 
function bumpBadge() {
  const badge = document.getElementById('cartBadge');
  badge.classList.remove('bump');
  void badge.offsetWidth;
  badge.classList.add('bump');
}
 
function addToCart(id, btnEl) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, name: product.name, price: product.price, qty: 1 });
  saveCart();
  updateBadge();
  bumpBadge();
  showToast(product.name.split(' ').slice(0,4).join(' ') + ' added to cart');
 
  // Button feedback
  btnEl.textContent = '✓ Added';
  btnEl.classList.add('added');
  setTimeout(() => {
    btnEl.textContent = 'Add to Cart';
    btnEl.classList.remove('added');
  }, 1500);
}
 
function renderProducts() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-img">
        <span class="placeholder">💻</span>
      </div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-price">${p.price.toLocaleString()}$</div>
        <ul class="product-specs">
          ${Object.entries(p.specs).map(([k,v]) => `<li>- ${k}: <span>${v}</span></li>`).join('')}
        </ul>
        <button class="add-btn" onclick="addToCart(${p.id}, this)">Add to Cart</button>
      </div>
    </div>
  `).join('');
}
 
renderProducts();
updateBadge();