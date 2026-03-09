/* ═══════════════════════════════════════
   SOLÉ — app.js
   Full interactive logic
═══════════════════════════════════════ */

'use strict';

/* ─── State ─── */
const state = {
  lang:       'id',
  user:       null,
  cart:       [],
  wishlist:   [],
  shipping:   15000,
  activeProduct: null,
  selectedSize: null,
  visibleCount: 6,
  activeFilter: 'all',
  activeSort:   'default',
};

/* ─── i18n ─── */
const T = {
  id: {
    nav_home:'Beranda', nav_about:'Tentang', nav_products:'Produk', nav_contact:'Kontak',
    login:'Masuk', register:'Daftar',
    welcome_back:'Selamat datang kembali', create_acc:'Buat akun baru',
    email:'Email', password:'Kata Sandi', fullname:'Nama Lengkap',
    forgot_pass:'Lupa kata sandi?', btn_login:'Masuk', btn_register:'Buat Akun',
    or:'atau', google_login:'Lanjutkan dengan Google',
    cart_title:'Keranjang', cart_empty:'Keranjang masih kosong',
    wish_title:'Wishlist', wish_empty:'Wishlist masih kosong',
    subtotal:'Subtotal', total:'Total', shipping:'Pengiriman',
    checkout:'Lanjut Pembayaran',
    hero_eyebrow:'Koleksi Baru — Musim Semi 2026',
    hero_line1:'Setiap', hero_line2:'Langkah', hero_line3:'Bercerita',
    hero_sub:'Koleksi sepatu premium dari 50+ brand global. Temukan gaya yang berbicara tentang siapa kamu.',
    shop_now:'Belanja Sekarang', learn_more:'Pelajari Lebih',
    brands:'Brand', customers:'Pelanggan', rating:'Rating',
    best_seller:'Best Seller',
    about_tag:'Tentang Kami',
    about_title:'Kami Percaya Sepatu Adalah Ekspresi Diri',
    about_p1:'Sejak 2018, SOLÉ hadir untuk menghadirkan koleksi sepatu premium autentik dengan pengalaman berbelanja yang menyenangkan dan terpercaya di seluruh Indonesia.',
    about_p2:'Kami bermitra langsung dengan distributor resmi brand global untuk memastikan setiap pasang sepatu yang kamu terima adalah 100% original dan berkualitas tinggi.',
    pillar1_title:'Keaslian Dijamin', pillar1_desc:'Setiap produk terverifikasi original',
    pillar2_title:'Pengiriman Cepat', pillar2_desc:'Sampai dalam 1–3 hari kerja',
    pillar3_title:'Retur Mudah', pillar3_desc:'30 hari tanpa pertanyaan',
    pillar4_title:'Dukungan 24/7', pillar4_desc:'Tim kami siap membantu kapanpun',
    prod_tag:'Katalog Produk', prod_title:'Temukan Sepatu Sempurna',
    all:'Semua',
    sort_default:'Terbaru', sort_price_asc:'Harga: Rendah ke Tinggi',
    sort_price_desc:'Harga: Tinggi ke Rendah', sort_rating:'Rating Tertinggi',
    load_more:'Muat Lebih Banyak',
    choose_size:'Pilih Ukuran', add_cart:'Tambah ke Keranjang',
    original:'100% Original', returns:'30 Hari Retur', free_ship:'Gratis Ongkir',
    feat1_t:'Gratis Ongkir', feat1_d:'Min. pembelian Rp 500.000',
    feat2_t:'100% Original', feat2_d:'Semua produk terverifikasi',
    feat3_t:'Retur 30 Hari', feat3_d:'Tanpa pertanyaan',
    feat4_t:'Pembayaran Aman', feat4_d:'Enkripsi SSL 256-bit',
    contact_tag:'Kontak', contact_title:'Ada Pertanyaan? Kami Siap Membantu',
    subject:'Subjek', message:'Pesan', send_msg:'Kirim Pesan',
    phone:'No. HP', address_full:'Alamat Lengkap', city:'Kota', zip:'Kode Pos',
    hours:'Senin–Sabtu, 09.00–21.00 WIB',
    subj1:'Pertanyaan Produk', subj2:'Status Pesanan', subj3:'Retur & Refund', subj4:'Lainnya',
    footer_desc:'Toko sepatu premium Indonesia. Gaya, kualitas, dan kenyamanan dalam setiap langkah.',
    footer_shop:'Belanja', footer_help:'Bantuan', footer_newsletter:'Newsletter',
    newsletter_desc:'Dapatkan info produk terbaru dan penawaran eksklusif.',
    new_arrivals:'Produk Terbaru', best_sellers:'Best Sellers', sale:'Sale',
    faq:'FAQ', shipping_info:'Info Pengiriman', returns_pol:'Kebijakan Retur', size_guide:'Panduan Ukuran',
    privacy:'Privasi', terms:'Syarat', cookies:'Cookie',
    scroll:'Scroll', online:'Online sekarang',
    chat_greet:'Halo! 👋 Ada yang bisa kami bantu hari ini?',
    avg_rating:'Rata-rata Rating',
    payment_title:'Pembayaran', address:'Alamat', payment:'Pembayaran', confirm:'Konfirmasi',
    next:'Lanjut', back:'Kembali', pay:'Bayar Sekarang', choose_payment:'Pilih Metode Pembayaran',
    order_success:'Pesanan Berhasil!',
    order_desc:'Terima kasih telah berbelanja di SOLÉ. Konfirmasi pesanan dikirim ke email kamu.',
    continue_shop:'Lanjut Belanja',
    toast_added:'Ditambahkan ke keranjang', toast_wished:'Ditambahkan ke wishlist',
    toast_unwished:'Dihapus dari wishlist', toast_login_ok:'Berhasil masuk!',
    toast_reg_ok:'Akun berhasil dibuat!', toast_contact:'Pesan terkirim!',
    toast_newsletter:'Terima kasih telah berlangganan!',
    toast_size:'Pilih ukuran terlebih dahulu', toast_empty_cart:'Keranjang kosong!',
  },
  en: {
    nav_home:'Home', nav_about:'About', nav_products:'Products', nav_contact:'Contact',
    login:'Sign In', register:'Sign Up',
    welcome_back:'Welcome back', create_acc:'Create new account',
    email:'Email', password:'Password', fullname:'Full Name',
    forgot_pass:'Forgot password?', btn_login:'Sign In', btn_register:'Create Account',
    or:'or', google_login:'Continue with Google',
    cart_title:'Cart', cart_empty:'Your cart is empty',
    wish_title:'Wishlist', wish_empty:'Your wishlist is empty',
    subtotal:'Subtotal', total:'Total', shipping:'Shipping',
    checkout:'Proceed to Checkout',
    hero_eyebrow:'New Collection — Spring 2026',
    hero_line1:'Every', hero_line2:'Step', hero_line3:'Tells a Story',
    hero_sub:'Premium sneaker collection from 50+ global brands. Find the style that speaks about who you are.',
    shop_now:'Shop Now', learn_more:'Learn More',
    brands:'Brands', customers:'Customers', rating:'Rating',
    best_seller:'Best Seller',
    about_tag:'About Us',
    about_title:'We Believe Shoes Are Self-Expression',
    about_p1:'Since 2018, SOLÉ has been bringing authentic premium footwear with a delightful and trustworthy shopping experience across Indonesia.',
    about_p2:'We partner directly with authorized distributors of global brands to ensure every pair you receive is 100% genuine and top quality.',
    pillar1_title:'Authenticity Guaranteed', pillar1_desc:'Every product is verified original',
    pillar2_title:'Fast Delivery', pillar2_desc:'Arrives in 1–3 business days',
    pillar3_title:'Easy Returns', pillar3_desc:'30 days no questions asked',
    pillar4_title:'24/7 Support', pillar4_desc:'Our team is always ready to help',
    prod_tag:'Product Catalog', prod_title:'Find Your Perfect Shoe',
    all:'All',
    sort_default:'Latest', sort_price_asc:'Price: Low to High',
    sort_price_desc:'Price: High to Low', sort_rating:'Highest Rated',
    load_more:'Load More',
    choose_size:'Choose Size', add_cart:'Add to Cart',
    original:'100% Original', returns:'30-Day Returns', free_ship:'Free Shipping',
    feat1_t:'Free Shipping', feat1_d:'Min. purchase Rp 500,000',
    feat2_t:'100% Original', feat2_d:'All products verified',
    feat3_t:'30-Day Returns', feat3_d:'No questions asked',
    feat4_t:'Secure Payment', feat4_d:'256-bit SSL encryption',
    contact_tag:'Contact', contact_title:'Have Questions? We\'re Here',
    subject:'Subject', message:'Message', send_msg:'Send Message',
    phone:'Phone', address_full:'Full Address', city:'City', zip:'ZIP Code',
    hours:'Mon–Sat, 09:00–21:00 WIB',
    subj1:'Product Inquiry', subj2:'Order Status', subj3:'Returns & Refunds', subj4:'Other',
    footer_desc:'Indonesia\'s premium footwear store. Style, quality, and comfort in every step.',
    footer_shop:'Shop', footer_help:'Help', footer_newsletter:'Newsletter',
    newsletter_desc:'Get updates on new products and exclusive offers.',
    new_arrivals:'New Arrivals', best_sellers:'Best Sellers', sale:'Sale',
    faq:'FAQ', shipping_info:'Shipping Info', returns_pol:'Return Policy', size_guide:'Size Guide',
    privacy:'Privacy', terms:'Terms', cookies:'Cookies',
    scroll:'Scroll', online:'Online now',
    chat_greet:'Hi! 👋 How can we help you today?',
    avg_rating:'Avg Rating',
    payment_title:'Payment', address:'Address', payment:'Payment', confirm:'Confirm',
    next:'Next', back:'Back', pay:'Pay Now', choose_payment:'Choose Payment Method',
    order_success:'Order Placed!',
    order_desc:'Thank you for shopping at SOLÉ. Order confirmation has been sent to your email.',
    continue_shop:'Continue Shopping',
    toast_added:'Added to cart', toast_wished:'Added to wishlist',
    toast_unwished:'Removed from wishlist', toast_login_ok:'Signed in successfully!',
    toast_reg_ok:'Account created!', toast_contact:'Message sent!',
    toast_newsletter:'Thanks for subscribing!',
    toast_size:'Please select a size first', toast_empty_cart:'Cart is empty!',
  }
};

function t(key){ return T[state.lang][key] || key }

/* ─── Products Data ─── */
const PRODUCTS = [
  { id:1,  brand:'Nike',       name:'Air Max 270',      price:1600000, origPrice:null, rating:4.9, reviews:128, emoji:'👟', cat:'nike',       badge:'new',     sizes:[38,39,40,41,42,43], desc:'Sepatu lifestyle ikonik dengan Air Max unit terbesar di heel, memberikan kenyamanan sepanjang hari.' },
  { id:2,  brand:'Adidas',     name:'Ultraboost 22',    price:2800000, origPrice:3200000, rating:4.8, reviews:96, emoji:'👟', cat:'adidas',     badge:'sale',    sizes:[39,40,41,42,43], desc:'Performa lari terbaik dengan Boost midsole untuk energi pengembalian maksimal.' },
  { id:3,  brand:'New Balance',name:'574 Classic',      price:1500000, origPrice:null, rating:4.7, reviews:74, emoji:'👟', cat:'newbalance',  badge:null,      sizes:[38,39,40,41,42], desc:'Sneaker klasik dengan warisan 1988, desain abadi yang cocok untuk gaya casual.' },
  { id:4,  brand:'Vans',       name:'Old Skool',        price:895000,  origPrice:null, rating:4.9, reviews:210, emoji:'👟', cat:'vans',       badge:null,      sizes:[37,38,39,40,41,42,43], desc:'Ikon streetwear sejati dengan signature side stripe dan rubber waffle outsole.' },
  { id:5,  brand:'Converse',   name:'Chuck 70 High',    price:1190000, origPrice:1350000, rating:4.8, reviews:155, emoji:'👟', cat:'converse',  badge:'sale',    sizes:[38,39,40,41,42,43,44], desc:'Versi premium dari sneaker legendaris Chuck Taylor, hadir dengan material berkualitas.' },
  { id:6,  brand:'Puma',       name:'RS-X Reinvention', price:1250000, origPrice:null, rating:4.6, reviews:43, emoji:'👟', cat:'puma',       badge:'new',     sizes:[39,40,41,42,43], desc:'Desain chunky retro terinspirasi era 80an dengan sole RS running system.' },
  { id:7,  brand:'Nike',       name:'Jordan 1 Retro High',price:3200000,origPrice:null,rating:5.0, reviews:305, emoji:'👟', cat:'nike',      badge:'limited', sizes:[40,41,42,43,44], desc:'Sepatu basket legendaris yang menjadi ikon budaya sneaker global sejak 1985.' },
  { id:8,  brand:'Adidas',     name:'Stan Smith Lux',   price:1900000, origPrice:null, rating:4.7, reviews:52, emoji:'👟', cat:'adidas',     badge:'limited', sizes:[37,38,39,40,41,42], desc:'Reinterpretasi mewah dari silhouette tenis klasik dengan material premium.' },
  { id:9,  brand:'New Balance',name:'990v6',            price:2400000, origPrice:null, rating:4.9, reviews:88, emoji:'👟', cat:'newbalance', badge:'new',     sizes:[39,40,41,42,43,44], desc:'Made in USA, puncak keahlian New Balance dalam hal craftsmanship dan kenyamanan.' },
  { id:10, brand:'Vans',       name:'Sk8-Hi',           price:1050000, origPrice:1200000, rating:4.8, reviews:130, emoji:'👟', cat:'vans',    badge:'sale',    sizes:[37,38,39,40,41,42,43], desc:'High-top iconic dengan ankle support dan signature waffle sole untuk skateboarding.' },
  { id:11, brand:'Converse',   name:'Run Star Legacy',  price:1450000, origPrice:null, rating:4.5, reviews:39, emoji:'👟', cat:'converse',  badge:null,      sizes:[38,39,40,41,42], desc:'Silhouette modern berani dengan platform chunky untuk gaya yang berani.' },
  { id:12, brand:'Nike',       name:'Dunk Low Panda',   price:2100000, origPrice:null, rating:5.0, reviews:421, emoji:'👟', cat:'nike',      badge:'limited', sizes:[38,39,40,41,42,43,44], desc:'Colorway paling iconic dari Nike Dunk Low dengan colorblock hitam-putih klasik.' },
];

/* ─── Preloader ─── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('done');
    initReveal();
    renderProducts();
  }, 1800);
});

/* ─── Custom Cursor ─── */
const $cursor    = document.getElementById('cursor');
const $cursorDot = document.getElementById('cursor-dot');
let mx = 0, my = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  $cursorDot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
});

(function animateCursor(){
  cx += (mx - cx) * 0.15;
  cy += (my - cy) * 0.15;
  $cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
  requestAnimationFrame(animateCursor);
})();

/* ─── Header Scroll ─── */
window.addEventListener('scroll', () => {
  const h = document.getElementById('site-header');
  h.classList.toggle('scrolled', window.scrollY > 30);
});

/* ─── Reveal on Scroll ─── */
function initReveal(){
  const els = document.querySelectorAll('.reveal,.reveal-right');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ─── Language ─── */
function switchLang(lang, btn){
  state.lang = lang;
  document.querySelector('html').setAttribute('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = T[lang][key];
    if(val !== undefined) el.textContent = val;
  });

  closeLangDrop();
  closeMobileMenu();
  toast(lang === 'id' ? '🇮🇩 Bahasa Indonesia' : '🇺🇸 English');
  renderProducts();
}

function toggleLangDrop(){
  document.getElementById('lang-drop').classList.toggle('hidden');
}
function closeLangDrop(){
  document.getElementById('lang-drop').classList.add('hidden');
}
document.addEventListener('click', e => {
  if(!e.target.closest('.lang-drop-wrap')) closeLangDrop();
  if(!e.target.closest('#search-wrap') && !e.target.closest('.search-toggle')){
    document.getElementById('search-dropdown').classList.add('hidden');
  }
});

/* ─── Mobile Menu ─── */
function toggleMobileMenu(){
  const m = document.getElementById('mobile-menu');
  const h = document.getElementById('hamburger');
  m.classList.toggle('hidden');
  h.classList.toggle('open');
}
function closeMobileMenu(){
  document.getElementById('mobile-menu').classList.add('hidden');
  document.getElementById('hamburger').classList.remove('open');
}

/* ─── Search ─── */
function toggleSearch(){
  const w = document.getElementById('search-wrap');
  w.classList.toggle('open');
  if(w.classList.contains('open')) document.getElementById('search-input').focus();
}

function liveSearch(q){
  const dd = document.getElementById('search-dropdown');
  if(!q.trim()){ dd.classList.add('hidden'); return; }

  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.brand.toLowerCase().includes(q.toLowerCase())
  ).slice(0,5);

  if(!results.length){ dd.classList.add('hidden'); return; }

  dd.innerHTML = results.map(p => `
    <div class="search-item" onclick="openProduct(${p.id})">
      <div class="si-emoji">${p.emoji}</div>
      <div class="si-info">
        <strong>${p.name}</strong>
        <small>${p.brand} · ${formatPrice(p.price)}</small>
      </div>
    </div>
  `).join('');
  dd.classList.remove('hidden');
}

function submitSearch(){
  document.getElementById('search-input').value = '';
  document.getElementById('search-dropdown').classList.add('hidden');
}

/* ─── Auth ─── */
function openAuth(){
  if(state.user){
    state.user = null;
    document.getElementById('auth-btn').innerHTML = '<i class="fas fa-user"></i>';
    toast('👋 Berhasil keluar');
    return;
  }
  openModal('modal-auth');
}

function switchAuth(tab, btn){
  document.querySelectorAll('.atab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('auth-login').classList.toggle('hidden', tab !== 'login');
  document.getElementById('auth-register').classList.toggle('hidden', tab !== 'register');
}

function doLogin(){
  const email = document.getElementById('l-email').value.trim();
  const pass  = document.getElementById('l-pass').value;
  if(!email || !pass){ toast('⚠️ Isi email dan password'); return; }
  state.user = { name: email.split('@')[0], email };
  document.getElementById('auth-btn').innerHTML = `<i class="fas fa-user-check"></i>`;
  closeModal('modal-auth');
  toast(t('toast_login_ok'));
}

function doRegister(){
  const name  = document.getElementById('r-name').value.trim();
  const email = document.getElementById('r-email').value.trim();
  const pass  = document.getElementById('r-pass').value;
  if(!name || !email || !pass){ toast('⚠️ Lengkapi semua field'); return; }
  state.user = { name, email };
  document.getElementById('auth-btn').innerHTML = `<i class="fas fa-user-check"></i>`;
  closeModal('modal-auth');
  toast(t('toast_reg_ok'));
}

function togglePw(id, btn){
  const inp = document.getElementById(id);
  const show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  btn.innerHTML = `<i class="fas fa-eye${show ? '' : '-slash'}"></i>`;
}

/* ─── Products Render ─── */
function getFilteredSorted(){
  let list = [...PRODUCTS];

  if(state.activeFilter !== 'all')
    list = list.filter(p => p.cat === state.activeFilter);

  switch(state.activeSort){
    case 'price-asc':  list.sort((a,b) => a.price - b.price); break;
    case 'price-desc': list.sort((a,b) => b.price - a.price); break;
    case 'rating':     list.sort((a,b) => b.rating - a.rating); break;
  }
  return list;
}

function renderProducts(){
  const grid  = document.getElementById('product-grid');
  const list  = getFilteredSorted();
  const shown = list.slice(0, state.visibleCount);
  const lmBtn = document.getElementById('load-more-btn');

  grid.innerHTML = shown.map((p,i) => {
    const wished   = state.wishlist.some(w => w.id === p.id);
    const discount = p.origPrice ? Math.round((1 - p.price/p.origPrice)*100) : null;
    let badgeHtml  = '';
    if(p.badge === 'new') badgeHtml = `<span class="pbadge pbadge-new">NEW</span>`;
    if(p.badge === 'sale') badgeHtml = `<span class="pbadge pbadge-sale">-${discount}%</span>`;
    if(p.badge === 'limited') badgeHtml = `<span class="pbadge pbadge-limited">LIMITED</span>`;

    return `
      <div class="prod-card reveal" style="animation-delay:${i*60}ms" data-id="${p.id}">
        <div class="prod-img" onclick="openProduct(${p.id})">
          <div class="shoe-inner">${p.emoji}</div>
          <div class="prod-badges">${badgeHtml}</div>
          <button class="prod-wish ${wished?'wished':''}" onclick="event.stopPropagation();toggleWishlist(${p.id})" aria-label="Wishlist">
            <i class="fas fa-heart"></i>
          </button>
        </div>
        <div class="prod-body">
          <div class="prod-brand-name">${p.brand}</div>
          <div class="prod-name" onclick="openProduct(${p.id})">${p.name}</div>
          <div class="prod-rating-row">
            <span class="stars">${renderStars(p.rating)}</span>
            <span>${p.rating} (${p.reviews})</span>
          </div>
          <div class="prod-price-row">
            <div>
              <span class="prod-price">${formatPrice(p.price)}</span>
              ${p.origPrice ? `<span class="prod-orig-price">${formatPrice(p.origPrice)}</span>` : ''}
            </div>
            <button class="prod-add-btn" onclick="quickAdd(${p.id})" aria-label="Add to cart">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
      </div>`;
  }).join('');

  lmBtn.style.display = list.length > state.visibleCount ? 'inline-flex' : 'none';
  setTimeout(initReveal, 50);
}

function renderStars(r){
  const full  = Math.floor(r);
  const half  = r % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function filterBy(cat, btn){
  state.activeFilter = cat;
  state.visibleCount = 6;
  document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}

function sortProducts(val){
  state.activeSort = val;
  renderProducts();
}

function loadMore(){
  state.visibleCount += 6;
  renderProducts();
}

/* ─── Product Modal ─── */
function openProduct(id){
  const p = PRODUCTS.find(x => x.id === id);
  if(!p) return;
  state.activeProduct = p;
  state.selectedSize  = null;

  document.getElementById('pmodal-img').textContent  = p.emoji;
  document.getElementById('pmodal-brand').textContent = p.brand.toUpperCase();
  document.getElementById('pmodal-name').textContent  = p.name;
  document.getElementById('pmodal-rating').innerHTML  = `${renderStars(p.rating)} <span>(${p.reviews} ulasan)</span>`;
  document.getElementById('pmodal-price').textContent = formatPrice(p.price);
  document.getElementById('pmodal-desc').textContent  = p.desc;

  const sizeGrid = document.getElementById('pmodal-sizes');
  sizeGrid.innerHTML = p.sizes.map(s => `
    <button class="size-btn" onclick="selectSize(${s},this)">${s}</button>
  `).join('');

  const btn = document.getElementById('pmodal-wish-btn');
  const wished = state.wishlist.some(w => w.id === p.id);
  btn.classList.toggle('wished', wished);

  openModal('modal-product');
}

function selectSize(s, btn){
  state.selectedSize = s;
  document.querySelectorAll('#pmodal-sizes .size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function addFromModal(){
  if(!state.selectedSize){ toast('⚠️ ' + t('toast_size')); return; }
  addToCart(state.activeProduct, state.selectedSize);
  closeModal('modal-product');
}

function toggleWishModal(){
  if(!state.activeProduct) return;
  toggleWishlist(state.activeProduct.id);
  const wished = state.wishlist.some(w => w.id === state.activeProduct.id);
  document.getElementById('pmodal-wish-btn').classList.toggle('wished', wished);
}

/* ─── Cart ─── */
function quickAdd(id){
  const p = PRODUCTS.find(x => x.id === id);
  if(!p) return;
  const size = p.sizes[0];
  addToCart(p, size);
}

function addToCart(p, size){
  const existing = state.cart.find(c => c.id === p.id && c.size === size);
  if(existing){ existing.qty++; }
  else { state.cart.push({ ...p, size, qty: 1 }); }
  updateCartBadge();
  renderCart();
  toast('🛒 ' + t('toast_added'));
  bumpBadge('cart-count');
}

function removeFromCart(id, size){
  state.cart = state.cart.filter(c => !(c.id === id && c.size === size));
  updateCartBadge();
  renderCart();
}

function changeQty(id, size, delta){
  const item = state.cart.find(c => c.id === id && c.size === size);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) removeFromCart(id, size);
  else { renderCart(); }
  updateCartBadge();
}

function renderCart(){
  const wrap   = document.getElementById('cart-items');
  const empty  = document.getElementById('cart-empty');
  const footer = document.getElementById('cart-footer');

  if(!state.cart.length){
    wrap.innerHTML = '';
    empty.classList.remove('hidden');
    footer.classList.add('hidden');
    return;
  }

  empty.classList.add('hidden');
  footer.classList.remove('hidden');

  wrap.innerHTML = state.cart.map(c => `
    <div class="ci">
      <div class="ci-img">${c.emoji}</div>
      <div class="ci-info">
        <div class="ci-brand">${c.brand}</div>
        <div class="ci-name">${c.name}</div>
        <div class="ci-size">UK ${c.size}</div>
        <div class="ci-bottom">
          <span class="ci-price">${formatPrice(c.price * c.qty)}</span>
          <div class="ci-qty">
            <button onclick="changeQty(${c.id},${c.size},-1)">−</button>
            <span>${c.qty}</span>
            <button onclick="changeQty(${c.id},${c.size},1)">+</button>
          </div>
          <button class="ci-remove" onclick="removeFromCart(${c.id},${c.size})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    </div>
  `).join('');

  updateCartTotals();
}

function updateCartTotals(){
  const sub   = state.cart.reduce((a,c) => a + c.price*c.qty, 0);
  const grand = sub + state.shipping;
  document.getElementById('cart-total-price').textContent = formatPrice(sub);
  document.getElementById('cart-grand-price').textContent = formatPrice(grand);
  document.getElementById('co-sub').textContent   = formatPrice(sub);
  document.getElementById('co-total').textContent = formatPrice(grand);
}

function updateShip(input){
  state.shipping = parseInt(input.value);
  document.getElementById('co-ship').textContent = formatPrice(state.shipping);
  updateCartTotals();
}

function updateCartBadge(){
  const n = state.cart.reduce((a,c) => a+c.qty, 0);
  document.getElementById('cart-count').textContent = n;
}

function openCart(){ 
  renderCart();
  document.getElementById('cart-backdrop').classList.add('open');
  document.getElementById('cart-drawer').classList.add('open');
}
function closeCart(){
  document.getElementById('cart-backdrop').classList.remove('open');
  document.getElementById('cart-drawer').classList.remove('open');
}

/* ─── Wishlist ─── */
function toggleWishlist(id){
  const p = PRODUCTS.find(x => x.id === id);
  const exists = state.wishlist.findIndex(w => w.id === id);
  if(exists >= 0){
    state.wishlist.splice(exists, 1);
    toast('💔 ' + t('toast_unwished'));
  } else {
    state.wishlist.push(p);
    toast('❤️ ' + t('toast_wished'));
    bumpBadge('wish-count');
  }
  document.getElementById('wish-count').textContent = state.wishlist.length;
  renderWishlist();

  // update card button
  const card = document.querySelector(`.prod-card[data-id="${id}"] .prod-wish`);
  if(card) card.classList.toggle('wished', exists < 0);
}

function renderWishlist(){
  const wrap  = document.getElementById('wish-items');
  const empty = document.getElementById('wish-empty');

  if(!state.wishlist.length){ wrap.innerHTML=''; empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');

  wrap.innerHTML = state.wishlist.map(p => `
    <div class="ci">
      <div class="ci-img" style="cursor:pointer" onclick="closeWish();openProduct(${p.id})">${p.emoji}</div>
      <div class="ci-info">
        <div class="ci-brand">${p.brand}</div>
        <div class="ci-name">${p.name}</div>
        <div class="ci-bottom">
          <span class="ci-price">${formatPrice(p.price)}</span>
          <button class="ci-remove" onclick="toggleWishlist(${p.id})"><i class="fas fa-heart-broken"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}

function openWish(){
  renderWishlist();
  document.getElementById('wish-backdrop').classList.add('open');
  document.getElementById('wish-drawer').classList.add('open');
}
function closeWish(){
  document.getElementById('wish-backdrop').classList.remove('open');
  document.getElementById('wish-drawer').classList.remove('open');
}

/* ─── Checkout ─── */
function checkout(){
  if(!state.cart.length){ toast('⚠️ ' + t('toast_empty_cart')); return; }
  closeCart();
  updateCartTotals();
  coNext(1);
  openModal('modal-checkout');
}

function coNext(step){
  [1,2,3].forEach(i => {
    document.getElementById(`co-step-${i}`).classList.toggle('hidden', i !== step);
    const s = document.getElementById(`cstep-${i}`);
    s.classList.toggle('active', i === step);
    s.classList.toggle('done', i < step);
  });

  if(step === 3){
    document.getElementById('order-num').textContent =
      'SL-' + new Date().toISOString().slice(0,10).replace(/-/g,'') + '-' + Math.floor(Math.random()*9000+1000);
    state.cart = [];
    updateCartBadge();
    renderCart();
  }
}

/* ─── Modals ─── */
function openModal(id){
  const m = document.getElementById(id);
  m.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id){
  const m = document.getElementById(id);
  m.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.modal-backdrop').forEach(m => {
  m.addEventListener('click', e => {
    if(e.target === m) closeModal(m.id);
  });
});

/* ─── Live Chat ─── */
const chatReplies = {
  id: ['Tentu, kami akan membantu! 😊', 'Bisa dijelaskan lebih lanjut?', 'Terima kasih! Tim kami akan segera merespons.', 'Cek halaman FAQ kami untuk informasi lebih lengkap.', 'Pesananmu aman bersama kami! 🎉'],
  en: ['Of course, we\'re happy to help! 😊', 'Could you tell us more?', 'Thank you! Our team will respond shortly.', 'Check our FAQ page for more information.', 'Your order is safe with us! 🎉'],
};

function toggleChat(){
  const box = document.getElementById('chat-box');
  box.classList.toggle('hidden');
  if(!box.classList.contains('hidden')){
    document.querySelector('.chat-badge').style.display = 'none';
  }
}

function sendChat(){
  const inp = document.getElementById('chat-input');
  const msg = inp.value.trim();
  if(!msg) return;
  inp.value = '';

  const msgs = document.getElementById('chat-msgs');
  msgs.innerHTML += `<div class="chat-msg user-msg"><div class="msg-bubble">${msg}</div></div>`;

  setTimeout(() => {
    const replies = chatReplies[state.lang];
    const reply   = replies[Math.floor(Math.random()*replies.length)];
    msgs.innerHTML += `<div class="chat-msg agent-msg"><div class="msg-bubble">${reply}</div></div>`;
    msgs.scrollTop  = msgs.scrollHeight;
  }, 900);

  msgs.scrollTop = msgs.scrollHeight;
}

/* ─── Contact / Newsletter ─── */
function sendContact(){
  toast('📬 ' + t('toast_contact'));
}
function subscribeNewsletter(){
  toast('✅ ' + t('toast_newsletter'));
}

/* ─── Toast ─── */
function toast(msg, duration = 3000){
  const wrap = document.getElementById('toast-wrap');
  const el   = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    el.addEventListener('animationend', () => el.remove());
  }, duration);
}

/* ─── Badge Bump ─── */
function bumpBadge(id){
  const el = document.getElementById(id);
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 400);
}

/* ─── Format Price ─── */
function formatPrice(n){
  return 'Rp ' + n.toLocaleString('id-ID');
}

/* ─── Keyboard ─── */
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){
    closeCart(); closeWish();
    ['modal-auth','modal-product','modal-checkout'].forEach(closeModal);
  }
});
