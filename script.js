/* ============================================================
   Universal Moto Parts — script.js
   Vanilla JavaScript | SPA routing | LocalStorage cart
   Structure designed for future REST API / DB integration
   ============================================================ */

'use strict';

/* ===========================
   PRODUCT DATA
   Future: Replace with API call: GET /api/products
   =========================== */
const products = [
  {
    id: 1,
    name: 'ลูกสูบเครื่องยนต์ Honda Wave 110',
    price: 850,
    category: 'engine',
    emoji: '🔩',
    description: 'ลูกสูบเครื่องยนต์แท้ศูนย์ Honda สำหรับ Wave 110 ทุกรุ่นปี 2015–2024 วัสดุอลูมิเนียมอัลลอยความทนทานสูง ผ่านการรับประกันคุณภาพจากโรงงาน',
    specs: { ยี่ห้อรถ: 'Honda Wave 110', ขนาด: '50mm', วัสดุ: 'Aluminium Alloy', รับประกัน: '12 เดือน' },
    stock: true,
    bestseller: true,
  },
  {
    id: 2,
    name: 'ผ้าเบรกหน้า Yamaha Aerox',
    price: 420,
    category: 'brake',
    emoji: '🛑',
    description: 'ผ้าเบรกดิสก์หน้าคุณภาพสูง สำหรับ Yamaha Aerox 155 ทุกรุ่น สูตรเซรามิกลดฝุ่น ระบายความร้อนดี หยุดได้ฉับพลัน',
    specs: { ยี่ห้อรถ: 'Yamaha Aerox 155', ประเภท: 'ดิสก์เบรก', วัสดุ: 'Ceramic Formula', รับประกัน: '6 เดือน' },
    stock: true,
    bestseller: true,
  },
  {
    id: 3,
    name: 'ไฟหน้า LED Kawasaki Z400',
    price: 2800,
    category: 'electrical',
    emoji: '💡',
    description: 'ชุดไฟหน้า LED แบบ Plug & Play สำหรับ Kawasaki Z400 ความสว่าง 6000K สีขาวบริสุทธิ์ กันน้ำมาตรฐาน IP67 อายุการใช้งาน 50,000 ชั่วโมง',
    specs: { ยี่ห้อรถ: 'Kawasaki Z400', กำลังไฟ: '30W', อุณหภูมิสี: '6000K', กันน้ำ: 'IP67' },
    stock: true,
    bestseller: false,
  },
  {
    id: 4,
    name: 'โช๊คหน้า Suzuki GSX-R150',
    price: 3500,
    category: 'suspension',
    emoji: '⚙',
    description: 'โช๊คอัพหน้าปรับระดับได้ 5 ระดับสำหรับ Suzuki GSX-R150 วัสดุ CNC อลูมิเนียม น้ำหนักเบา รองรับการขับขี่ได้ทุกสภาพถนน',
    specs: { ยี่ห้อรถ: 'Suzuki GSX-R150', ระดับปรับ: '5 ระดับ', วัสดุ: 'CNC Aluminium', รับประกัน: '12 เดือน' },
    stock: true,
    bestseller: true,
  },
  {
    id: 5,
    name: 'กรองอากาศ GPX Demon 150',
    price: 390,
    category: 'engine',
    emoji: '🌀',
    description: 'กรองอากาศประสิทธิภาพสูงสำหรับ GPX Demon 150 GR เพิ่มการไหลเวียนของอากาศ เพิ่มแรงม้า ล้างทำความสะอาดได้ อายุการใช้งานยาวนาน',
    specs: { ยี่ห้อรถ: 'GPX Demon 150', ประเภท: 'High-Flow Filter', ล้างได้: 'ใช่', รับประกัน: '6 เดือน' },
    stock: true,
    bestseller: false,
  },
  {
    id: 6,
    name: 'กระจกมองหลัง Universal Sport',
    price: 580,
    category: 'accessory',
    emoji: '🔍',
    description: 'กระจกมองหลังทรงสปอร์ตแบบ Universal ปรับได้ 360° ขั้วเกลียวมาตรฐาน M10 ใส่ได้กับมอเตอร์ไซค์ทุกรุ่น วัสดุโครเมียมกันสนิม',
    specs: { ขนาด: '125mm', ขั้ว: 'M10 Universal', วัสดุ: 'Chrome Alloy', การปรับ: '360°' },
    stock: true,
    bestseller: true,
  },
  {
    id: 7,
    name: 'สายโซ่ Honda CBR500R',
    price: 1250,
    category: 'engine',
    emoji: '⛓',
    description: 'สายโซ่ 520H X-Ring คุณภาพสูงสำหรับ Honda CBR500R ชุบซีลยาง X-Ring กันน้ำ กันฝุ่น ลดการยืดตัว ทนทานกว่าโซ่ธรรมดา 3 เท่า',
    specs: { ยี่ห้อรถ: 'Honda CBR500R', ประเภท: '520H X-Ring', จำนวนข้อ: '110 ข้อ', รับประกัน: '12 เดือน' },
    stock: true,
    bestseller: false,
  },
  {
    id: 8,
    name: 'คาลิปเปอร์เบรก Yamaha MT-15',
    price: 2200,
    category: 'brake',
    emoji: '🔧',
    description: 'คาลิปเปอร์เบรกดิสก์หน้าของแท้ศูนย์ Yamaha สำหรับ MT-15 V2 ระบบ 2 Piston ประสิทธิภาพการหยุดรถสูงสุด ทนความร้อนได้ดีเยี่ยม',
    specs: { ยี่ห้อรถ: 'Yamaha MT-15', ประเภท: '2-Piston', วัสดุ: 'Forged Aluminium', รับประกัน: '12 เดือน' },
    stock: false,
    bestseller: false,
  },
  {
    id: 9,
    name: 'ชุดไฟท้าย LED Kawasaki Ninja',
    price: 1800,
    category: 'electrical',
    emoji: '🔴',
    description: 'ชุดไฟท้ายพร้อมไฟเลี้ยว LED สำหรับ Kawasaki Ninja 400 ดีไซน์สปอร์ต มองเห็นได้ไกล ประหยัดพลังงาน ติดตั้งได้ทันทีแบบ Plug & Play',
    specs: { ยี่ห้อรถ: 'Kawasaki Ninja 400', กำลังไฟ: '5W', กันน้ำ: 'IP65', การติดตั้ง: 'Plug & Play' },
    stock: true,
    bestseller: false,
  },
  {
    id: 10,
    name: 'แฮนด์การ์ด ป้องกันลม Universal',
    price: 750,
    category: 'accessory',
    emoji: '🏍',
    description: 'แฮนด์การ์ดป้องกันลมและฝนสำหรับมอเตอร์ไซค์ Universal ขั้วจับขนาด 22–28mm วัสดุ ABS แข็งแรง ทนแดด ทนฝน ดีไซน์สปอร์ตสวยงาม',
    specs: { ขนาดขั้ว: '22–28mm', วัสดุ: 'ABS Plastic', สี: 'ดำด้าน', รับประกัน: '6 เดือน' },
    stock: true,
    bestseller: false,
  },
  {
    id: 11,
    name: 'โช๊คหลัง Adjustable Suzuki Gixxer',
    price: 4200,
    category: 'suspension',
    emoji: '🔩',
    description: 'โช๊คอัพหลังปรับ Preload ได้ 10 ระดับสำหรับ Suzuki Gixxer SF 250 เหมาะทั้งการขับขี่บนถนนและ Track Day สปริงสแตนเลสกันสนิม',
    specs: { ยี่ห้อรถ: 'Suzuki Gixxer SF', ระดับปรับ: '10 ระดับ', สปริง: 'Stainless Steel', รับประกัน: '18 เดือน' },
    stock: true,
    bestseller: true,
  },
  {
    id: 12,
    name: 'ท่อไอเสีย Slip-On GPX Legend',
    price: 5900,
    category: 'accessory',
    emoji: '💨',
    description: 'ท่อไอเสียแบบ Slip-On วัสดุสแตนเลส SUS304 สำหรับ GPX Legend 200 เสียงไพเราะ เพิ่มแรงม้า ลดน้ำหนัก 1.2 kg ติดตั้งง่ายไม่ต้องดัดแปลง',
    specs: { ยี่ห้อรถ: 'GPX Legend 200', วัสดุ: 'SUS304 Stainless', น้ำหนักเบาขึ้น: '1.2 kg', รับประกัน: '12 เดือน' },
    stock: true,
    bestseller: true,
  },
];

/* ===========================
   STATE
   =========================== */
let cart = [];
let currentFilter = 'all';
let currentSearch = '';
let currentPage = 'home';

/* ===========================
   CATEGORY MAP
   =========================== */
const categoryLabels = {
  engine:     'เครื่องยนต์',
  brake:      'ระบบเบรก',
  electrical: 'ระบบไฟ',
  suspension: 'ช่วงล่าง',
  accessory:  'อุปกรณ์ตกแต่ง',
};

/* ===========================
   INIT
   =========================== */
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  renderBestSeller();
  renderProducts();
  updateCartBadge();
  initScrollEffect();
});

/* ===========================
   PAGE ROUTING (SPA)
   =========================== */
function showPage(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target page
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    currentPage = page;
  }
  // Close mobile menu
  closeMobileMenu();
  // Refresh dynamic pages
  if (page === 'cart')     renderCart();
  if (page === 'checkout') renderCheckout();
}

function setActive(el) {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  if (el) el.classList.add('active');
}

function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

/* ===========================
   HAMBURGER MENU
   =========================== */
function toggleMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
}

function closeMobileMenu() {
  document.getElementById('hamburger')?.classList.remove('open');
  document.getElementById('navLinks')?.classList.remove('open');
}

/* ===========================
   NAVBAR SCROLL EFFECT
   =========================== */
function initScrollEffect() {
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });
}

/* ===========================
   RENDER HELPERS
   =========================== */

/**
 * Create a product card element.
 * @param {Object} product
 * @param {boolean} showBadge - Show "Best Seller" badge
 * @returns {HTMLElement}
 */
function createProductCard(product, showBadge = false) {
  const card = document.createElement('div');
  card.className = 'product-card';

  const badgeHTML = showBadge
    ? `<div class="product-badge">⭐ Best Seller</div>`
    : (!product.stock ? `<div class="product-badge" style="background:#666">หมดสต็อก</div>` : '');

  card.innerHTML = `
    <div class="product-image-wrap">
      <div class="product-emoji-img">${product.emoji}</div>
      ${badgeHTML}
    </div>
    <div class="product-body">
      <span class="product-category">${categoryLabels[product.category] || product.category}</span>
      <div class="product-name">${product.name}</div>
      <div class="product-desc">${product.description.slice(0, 80)}…</div>
      <div class="product-price">${formatPrice(product.price)} <small>บาท</small></div>
    </div>
    <div class="product-actions">
      <button class="btn btn--ghost" onclick="renderProductDetail(${product.id})">รายละเอียด</button>
      <button class="btn btn--primary" onclick="addToCart(${product.id})"
        ${!product.stock ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>
        + ตะกร้า
      </button>
    </div>
  `;
  return card;
}

/* ===========================
   RENDER: BEST SELLER
   Future: GET /api/products?bestseller=true&limit=6
   =========================== */
function renderBestSeller() {
  const grid = document.getElementById('bestsellerGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const bestItems = products.filter(p => p.bestseller).slice(0, 6);
  bestItems.forEach(p => {
    grid.appendChild(createProductCard(p, true));
  });
}

/* ===========================
   RENDER: PRODUCT LIST
   Future: GET /api/products?category=X&search=Y
   =========================== */
function renderProducts(filtered = null) {
  const grid     = document.getElementById('productsGrid');
  const noResult = document.getElementById('noResults');
  if (!grid) return;
  grid.innerHTML = '';

  const list = filtered !== null ? filtered : getFilteredProducts();

  if (list.length === 0) {
    noResult.style.display = 'block';
    return;
  }
  noResult.style.display = 'none';

  list.forEach((p, i) => {
    const card = createProductCard(p, p.bestseller);
    card.style.animationDelay = `${i * 0.05}s`;
    grid.appendChild(card);
  });
}

/* ===========================
   RENDER: PRODUCT DETAIL
   Future: GET /api/products/:id
   =========================== */
function renderProductDetail(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  showPage('detail');

  const specsHTML = Object.entries(product.specs)
    .map(([k, v]) => `
      <div class="spec-row">
        <span class="spec-key">${k}</span>
        <span class="spec-val">${v}</span>
      </div>`)
    .join('');

  document.getElementById('productDetailContent').innerHTML = `
    <div class="detail-image-wrap">
      <div class="detail-emoji">${product.emoji}</div>
    </div>
    <div class="detail-info">
      <div class="detail-category">${categoryLabels[product.category] || product.category}</div>
      <h1 class="detail-name">${product.name}</h1>
      <div class="detail-price">${formatPrice(product.price)} <small style="font-size:.9rem;font-weight:500;color:#777">บาท</small></div>
      <p class="detail-desc">${product.description}</p>
      <div class="detail-specs">
        <h4>ข้อมูลจำเพาะ</h4>
        ${specsHTML}
      </div>
      <div class="stock-status">
        <span class="stock-dot ${product.stock ? 'in' : 'out'}"></span>
        <span>${product.stock ? 'มีสินค้า พร้อมจัดส่ง' : 'สินค้าหมดชั่วคราว'}</span>
      </div>
      <div class="detail-actions">
        <button class="btn btn--primary btn--lg"
          onclick="addToCart(${product.id})"
          ${!product.stock ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>
          🛒 เพิ่มลงตะกร้า
        </button>
        <button class="btn btn--ghost btn--lg" onclick="showPage('products')">← กลับ</button>
      </div>
    </div>
  `;
}

/* ===========================
   SEARCH
   =========================== */
function searchProducts() {
  currentSearch = document.getElementById('searchInput').value.toLowerCase().trim();
  renderProducts();
}

/* ===========================
   FILTER
   =========================== */
function filterProducts(category, btn) {
  currentFilter = category;

  // Update tab UI
  if (btn) {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
  }

  renderProducts();
}

/* Get filtered list based on current state */
function getFilteredProducts() {
  return products.filter(p => {
    const matchCat    = currentFilter === 'all' || p.category === currentFilter;
    const matchSearch = !currentSearch ||
      p.name.toLowerCase().includes(currentSearch) ||
      p.description.toLowerCase().includes(currentSearch) ||
      (categoryLabels[p.category] || '').includes(currentSearch);
    return matchCat && matchSearch;
  });
}

/* ===========================
   CART: ADD
   Future: POST /api/cart { userId, productId, qty }
   =========================== */
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product || !product.stock) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 });
  }

  saveCart();
  updateCartBadge();
  showToast(`✅ เพิ่ม "${product.name}" ลงตะกร้าแล้ว`);

  // Re-render if cart page is open
  if (currentPage === 'cart') renderCart();
}

/* ===========================
   CART: REMOVE
   Future: DELETE /api/cart/:itemId
   =========================== */
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCart();
}

/* ===========================
   CART: UPDATE QUANTITY
   Future: PATCH /api/cart/:itemId { qty }
   =========================== */
function updateQuantity(productId, newQty) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  newQty = parseInt(newQty);
  if (isNaN(newQty) || newQty < 1) {
    removeFromCart(productId);
    return;
  }
  if (newQty > 99) newQty = 99;

  item.qty = newQty;
  saveCart();
  updateCartBadge();

  // Update subtotal cell without full re-render for smoothness
  const subtotalEl = document.getElementById(`subtotal-${productId}`);
  if (subtotalEl) subtotalEl.textContent = formatPrice(item.price * item.qty) + ' บาท';

  // Update summary
  renderCartSummary();
}

function increaseQty(productId) {
  const item = cart.find(i => i.id === productId);
  if (item) updateQuantity(productId, item.qty + 1);
}

function decreaseQty(productId) {
  const item = cart.find(i => i.id === productId);
  if (item) updateQuantity(productId, item.qty - 1);
}

/* ===========================
   CART: CALCULATE TOTAL
   =========================== */
function calculateTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function calculateTotalItems() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/* ===========================
   CART: SAVE / LOAD (LocalStorage)
   Future: Replace with API session or user account
   =========================== */
function saveCart() {
  try {
    localStorage.setItem('ump_cart', JSON.stringify(cart));
  } catch (e) {
    console.warn('LocalStorage unavailable:', e);
  }
}

function loadCart() {
  try {
    const stored = localStorage.getItem('ump_cart');
    cart = stored ? JSON.parse(stored) : [];
  } catch (e) {
    cart = [];
  }
}

/* ===========================
   CART BADGE
   =========================== */
function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const count = calculateTotalItems();
  badge.textContent = count;
  badge.classList.remove('pop');
  void badge.offsetWidth; // reflow
  badge.classList.add('pop');
}

/* ===========================
   RENDER: CART PAGE
   =========================== */
function renderCart() {
  const container = document.getElementById('cartContent');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <h3>ตะกร้าสินค้าว่างเปล่า</h3>
        <p>ยังไม่มีสินค้าในตะกร้า เลือกสินค้าที่ต้องการได้เลย</p>
        <button class="btn btn--primary btn--lg" onclick="showPage('products'); setActive(document.querySelectorAll('.nav-link')[1])">เลือกซื้อสินค้า →</button>
      </div>`;
    return;
  }

  const itemsHTML = cart.map(item => `
    <div class="cart-item" id="cart-item-${item.id}">
      <div class="cart-item-image">${item.emoji}</div>
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)} บาท / ชิ้น</div>
      </div>
      <div class="cart-item-actions">
        <div class="qty-control">
          <button class="qty-btn" onclick="decreaseQty(${item.id})">−</button>
          <input class="qty-input" type="number" value="${item.qty}" min="1" max="99"
            onchange="updateQuantity(${item.id}, this.value)"
            onfocus="this.select()" />
          <button class="qty-btn" onclick="increaseQty(${item.id})">+</button>
        </div>
        <div class="cart-item-subtotal" id="subtotal-${item.id}">${formatPrice(item.price * item.qty)} บาท</div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})" title="ลบสินค้า">🗑</button>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">${itemsHTML}</div>
      <div id="cartSummaryWrap"></div>
    </div>`;

  renderCartSummary();
}

function renderCartSummary() {
  const wrap = document.getElementById('cartSummaryWrap');
  if (!wrap) return;
  const total      = calculateTotal();
  const totalItems = calculateTotalItems();
  const shipping   = total >= 2000 ? 0 : 80;
  const grandTotal = total + shipping;

  wrap.innerHTML = `
    <div class="cart-summary">
      <h3>สรุปการสั่งซื้อ</h3>
      <div class="summary-row"><span>จำนวนสินค้า</span><span>${totalItems} ชิ้น</span></div>
      <div class="summary-row"><span>ยอดรวมสินค้า</span><span>${formatPrice(total)} บาท</span></div>
      <div class="summary-row">
        <span>ค่าจัดส่ง</span>
        <span style="color:${shipping===0?'#22c55e':'inherit'}">${shipping === 0 ? 'ฟรี 🎉' : formatPrice(shipping) + ' บาท'}</span>
      </div>
      ${total > 0 && total < 2000 ? `<div style="font-size:.78rem;color:var(--gray-500);text-align:right">ซื้อเพิ่ม ${formatPrice(2000-total)} บาท รับส่งฟรี!</div>` : ''}
      <div class="summary-row total"><span>ยอดรวมทั้งสิ้น</span><span>${formatPrice(grandTotal)} บาท</span></div>
      <button class="btn btn--primary btn--full" onclick="showPage('checkout'); setActive(document.querySelectorAll('.nav-link')[3])">ดำเนินการชำระเงิน →</button>
      <button class="btn btn--ghost btn--full" style="margin-top:10px" onclick="showPage('products'); setActive(document.querySelectorAll('.nav-link')[1])">ช้อปต่อ</button>
    </div>`;
}

/* ===========================
   RENDER: CHECKOUT PAGE
   =========================== */
function renderCheckout() {
  const itemsEl  = document.getElementById('checkoutItems');
  const totalsEl = document.getElementById('orderTotals');
  if (!itemsEl || !totalsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p style="color:var(--gray-500);text-align:center;padding:20px 0">ไม่มีสินค้าในตะกร้า</p>';
    totalsEl.innerHTML = '';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="order-item">
      <span class="order-item-name">${item.name}</span>
      <span class="order-item-qty">x${item.qty}</span>
      <span class="order-item-price">${formatPrice(item.price * item.qty)} ฿</span>
    </div>
  `).join('');

  const total      = calculateTotal();
  const shipping   = total >= 2000 ? 0 : 80;
  const grandTotal = total + shipping;

  totalsEl.innerHTML = `
    <div class="order-total-row"><span>ยอดสินค้า</span><span>${formatPrice(total)} บาท</span></div>
    <div class="order-total-row"><span>ค่าจัดส่ง</span><span style="color:${shipping===0?'#22c55e':'inherit'}">${shipping === 0 ? 'ฟรี' : formatPrice(shipping) + ' บาท'}</span></div>
    <div class="order-total-row grand"><span>รวมทั้งหมด</span><span>${formatPrice(grandTotal)} บาท</span></div>
  `;
}

/* ===========================
   CHECKOUT: SUBMIT
   Future: POST /api/orders { customer, items, total, payment }
   =========================== */
function checkout() {
  if (cart.length === 0) {
    showToast('❌ ไม่มีสินค้าในตะกร้า');
    return;
  }

  // Validate form
  const fields = ['fullname', 'phone', 'email', 'address'];
  let valid = true;

  fields.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('error');
    if (!el.value.trim()) {
      el.classList.add('error');
      valid = false;
    }
  });

  if (!valid) {
    showToast('❌ กรุณากรอกข้อมูลให้ครบถ้วน');
    return;
  }

  // Simple email validation
  const emailEl = document.getElementById('email');
  if (emailEl && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
    emailEl.classList.add('error');
    showToast('❌ กรุณากรอก Email ให้ถูกต้อง');
    return;
  }

  // Generate order ID
  const orderId = 'UMP-' + Date.now().toString().slice(-8);
  document.getElementById('modalOrderId').textContent = 'หมายเลขคำสั่งซื้อ: ' + orderId;

  showSuccessModal();
}

/* ===========================
   SUCCESS MODAL
   =========================== */
function showSuccessModal() {
  document.getElementById('successModal').classList.add('show');
}

function closeModal() {
  document.getElementById('successModal').classList.remove('show');

  // Clear cart
  cart = [];
  saveCart();
  updateCartBadge();

  // Reset form
  ['fullname', 'phone', 'email', 'address'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  // Go home
  showPage('home');
  setActive(document.querySelectorAll('.nav-link')[0]);
}

/* Close modal on overlay click */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('successModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
});

/* ===========================
   TOAST NOTIFICATION
   =========================== */
let toastTimer = null;

function showToast(message) {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  if (toastTimer) clearTimeout(toastTimer);

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  toastTimer = setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

/* ===========================
   UTILITY: FORMAT PRICE
   =========================== */
function formatPrice(n) {
  return n.toLocaleString('th-TH');
}
