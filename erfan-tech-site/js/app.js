// ═══════════════════════════════════════════════════════════
//  🧠  منطق سایت — عرفان تک
//  📌 دست نزنید
// ═══════════════════════════════════════════════════════════

const PLACEHOLDER_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><rect fill="#f1f5f9" width="600" height="600"/><g fill="none" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><rect x="200" y="240" width="200" height="150" rx="16"/><circle cx="300" cy="315" r="40"/><path d="M240 240l20-30h80l20 30"/></g></svg>'
);

const App = {
  lang: localStorage.getItem('erfan_lang') || (typeof CONFIG !== 'undefined' ? CONFIG.defaultLang : 'fa'),
  cart: JSON.parse(localStorage.getItem('erfan_cart') || '[]'),

  t(key) {
    const dict = {
      home: { en: 'Home', fa: 'خانه' },
      shop: { en: 'Shop', fa: 'فروشگاه' },
      about: { en: 'About', fa: 'درباره ما' },
      contact: { en: 'Contact', fa: 'تماس' },
      search_placeholder: { en: 'Search products...', fa: 'جستجوی محصولات...' },
      cart: { en: 'Cart', fa: 'سبد خرید' },
      hero_badge: { en: 'Trusted Technology Retailer in Kabul', fa: 'فروشنده معتبر فناوری در کابل' },
      hero_title: { en: 'Technology. Trust. Innovation.', fa: 'فناوری. اعتماد. نوآوری.' },
      hero_subtitle: { en: 'Quality technology products at fair prices. Shop online with delivery across Afghanistan. Wholesale and retail available.', fa: 'محصولات فناوری باکیفیت با قیمت منصفانه. خرید آنلاین با ارسال سراسری در افغانستان. فروش عمده و پرچون.' },
      shop_now: { en: 'Shop Now', fa: 'همین حالا خرید کنید' },
      explore_categories: { en: 'Explore Categories', fa: 'مشاهده دسته‌ها' },
      featured_categories: { en: 'Shop by Category', fa: 'خرید بر اساس دسته' },
      featured_categories_sub: { en: 'Find exactly what you need', fa: 'دقیقاً آنچه نیاز دارید را پیدا کنید' },
      our_products: { en: 'Our Products', fa: 'محصولات ما' },
      our_products_sub: { en: 'Browse our full collection', fa: 'مجموعه کامل ما را ببینید' },
      why_title: { en: 'Why Choose Erfan Tech', fa: 'چرا عرفان تک را انتخاب کنید' },
      why_sub: { en: 'Quality products and service you can rely on', fa: 'محصولات باکیفیت و خدماتی که می‌توانید به آن اعتماد کنید' },
      why1_title: { en: 'Quality Assured', fa: 'تضمین کیفیت' },
      why1_text: { en: 'Every product is carefully selected and tested for reliability.', fa: 'هر محصول با دقت انتخاب و برای اطمینان‌پذیری آزمایش می‌شود.' },
      why2_title: { en: 'Nationwide Delivery', fa: 'ارسال سراسری' },
      why2_text: { en: 'Fast delivery in Kabul and reliable shipping across Afghanistan.', fa: 'ارسال سریع در کابل و ارسال مطمئن در سراسر افغانستان.' },
      why3_title: { en: 'Expert Support', fa: 'پشتیبانی متخصص' },
      why3_text: { en: 'Friendly guidance before and after your purchase.', fa: 'راهنمایی دوستانه قبل و بعد از خرید.' },
      all_products: { en: 'All Products', fa: 'همه محصولات' },
      filters: { en: 'Filters', fa: 'فیلترها' },
      category: { en: 'Category', fa: 'دسته' },
      price_range: { en: 'Price Range', fa: 'محدوده قیمت' },
      in_stock: { en: 'In Stock', fa: 'موجود' },
      sort_by: { en: 'Sort by', fa: 'مرتب‌سازی' },
      sort_popular: { en: 'Popularity', fa: 'محبوبیت' },
      sort_newest: { en: 'Newest', fa: 'جدیدترین' },
      sort_price_low: { en: 'Price: Low to High', fa: 'قیمت: کم به زیاد' },
      sort_price_high: { en: 'Price: High to Low', fa: 'قیمت: زیاد به کم' },
      results: { en: 'products found', fa: 'محصول یافت شد' },
      no_results: { en: 'No products match your filters.', fa: 'محصولی با این فیلترها یافت نشد.' },
      no_products: { en: 'No products yet. Add your first product in js/products.js', fa: 'هنوز محصولی اضافه نشده. اولین محصول را در js/products.js اضافه کنید.' },
      add_to_cart: { en: 'Add to Cart', fa: 'افزودن به سبد' },
      buy_now: { en: 'Buy Now', fa: 'خرید فوری' },
      quantity: { en: 'Quantity', fa: 'تعداد' },
      related: { en: 'Related Products', fa: 'محصولات مرتبط' },
      delivery_text: { en: 'Delivery available in Kabul and nationwide. Contact us for details.', fa: 'ارسال در کابل و سراسر کشور. برای جزئیات با ما تماس بگیرید.' },
      contact_for_price: { en: 'Contact for price', fa: 'قیمت تماس' },
      your_cart: { en: 'Your Cart', fa: 'سبد خرید شما' },
      empty_cart: { en: 'Your cart is empty', fa: 'سبد خرید شما خالی است' },
      continue_shopping: { en: 'Continue Shopping', fa: 'ادامه خرید' },
      subtotal: { en: 'Subtotal', fa: 'جمع جزء' },
      delivery: { en: 'Delivery', fa: 'هزینه ارسال' },
      free: { en: 'Calculated at checkout', fa: 'در مرحله پرداخت محاسبه می‌شود' },
      total: { en: 'Total', fa: 'جمع کل' },
      checkout: { en: 'Proceed to Checkout', fa: 'ادامه به پرداخت' },
      remove: { en: 'Remove', fa: 'حذف' },
      order_summary: { en: 'Order Summary', fa: 'خلاصه سفارش' },
      customer_info: { en: 'Customer Information', fa: 'اطلاعات مشتری' },
      full_name: { en: 'Full Name', fa: 'نام کامل' },
      phone: { en: 'Phone Number', fa: 'شماره تلفن' },
      city: { en: 'City', fa: 'شهر' },
      address: { en: 'Delivery Address', fa: 'آدرس تحویل' },
      notes: { en: 'Order Notes (optional)', fa: 'یادداشت سفارش (اختیاری)' },
      payment_method: { en: 'Payment Method', fa: 'روش پرداخت' },
      cod: { en: 'Cash on Delivery', fa: 'پرداخت در محل' },
      cod_note: { en: 'Pay when you receive your order. We will confirm via WhatsApp.', fa: 'هنگام دریافت سفارش پرداخت کنید. تأیید از طریق واتساپ انجام می‌شود.' },
      place_order: { en: 'Place Order', fa: 'ثبت سفارش' },
      order_success: { en: 'Thank you! Your order has been received. We will contact you shortly via WhatsApp to confirm.', fa: 'متشکریم! سفارش شما دریافت شد. به زودی از طریق واتساپ برای تأیید با شما تماس خواهیم گرفت.' },
      about_title: { en: 'About Erfan Tech', fa: 'درباره عرفان تک' },
      about_p1: { en: 'Erfan Tech is a technology retailer based in Kabul, Afghanistan. We sell quality technology products at fair prices, wholesale and retail.', fa: 'عرفان تک یک فروشنده فناوری مستقر در کابل، افغانستان است. ما محصولات فناوری باکیفیت را با قیمت منصفانه، عمده و پرچون می‌فروشیم.' },
      about_p2: { en: 'We also provide China sourcing services: purchasing from China, product inspection, and shipping from China to Afghanistan and worldwide.', fa: 'همچنین خدمات خرید از چین ارائه می‌دهیم: خرید از چین، چک اجناس، و انتقال از چین به افغانستان و سراسر جهان.' },
      about_p3: { en: 'Our goal is to deliver quality products and reliable import services with honest advice and good customer support.', fa: 'هدف ما ارائه محصولات باکیفیت و خدمات واردات مطمئن همراه با مشاوره صادقانه و پشتیبانی خوب است.' },
      mission: { en: 'Mission', fa: 'ماموریت' },
      mission_text: { en: 'Deliver trusted technology products and outstanding service to every customer.', fa: 'ارائه محصولات فناوری قابل اعتماد و خدمات عالی به هر مشتری.' },
      vision: { en: 'Vision', fa: 'چشم‌انداز' },
      vision_text: { en: 'To become one of Afghanistan’s most trusted technology retailers.', fa: 'تبدیل شدن به یکی از قابل‌اعتمادترین فروشندگان فناوری افغانستان.' },
      contact_title: { en: 'Contact Us', fa: 'تماس با ما' },
      contact_sub: { en: 'We are here to help. Reach out anytime.', fa: 'ما اینجاییم تا کمک کنیم. هر زمان تماس بگیرید.' },
      store_address: { en: 'Store Address', fa: 'آدرس فروشگاه' },
      phone_label: { en: 'Phone', fa: 'تلفن' },
      whatsapp_label: { en: 'WhatsApp', fa: 'واتساپ' },
      email_label: { en: 'Email', fa: 'ایمیل' },
      our_services: { en: 'Our Services', fa: 'خدمات ما' },
      service1: { en: 'China Sourcing & Purchasing', fa: 'خرید و سورسنگ از چین' },
      service2: { en: 'Shipping from China to Afghanistan', fa: 'انتقال از چین به افغانستان' },
      service3: { en: 'Shipping from China Worldwide', fa: 'انتقال از چین به تمام جهان' },
      service4: { en: 'Product Inspection (Check Goods)', fa: 'چک اجناس' },
      service5: { en: 'Wholesale & Retail Sales', fa: 'فروش عمده و پرچون' },
      send_message: { en: 'Send Message', fa: 'ارسال پیام' },
      message: { en: 'Your Message', fa: 'پیام شما' },
      map_placeholder: { en: 'Google Maps integration placeholder', fa: 'محل نمایش نقشه گوگل' },
      tagline: { en: 'Technology. Trust. Innovation.', fa: 'فناوری. اعتماد. نوآوری.' },
      quick_links: { en: 'Quick Links', fa: 'لینک‌های سریع' },
      categories_footer: { en: 'Categories', fa: 'دسته‌ها' },
      support: { en: 'Support', fa: 'پشتیبانی' },
      rights: { en: '© 2025 Erfan Tech. All rights reserved.', fa: '© ۲۰۲۵ عرفان تک. تمامی حقوق محفوظ است.' },
      made_in: { en: 'Based in Kabul, Afghanistan', fa: 'مستقر در کابل، افغانستان' },
      added_to_cart: { en: 'Added to cart', fa: 'به سبد اضافه شد' },
    };
    return (dict[key] && dict[key][this.lang]) || key;
  },

  init() {
    this.cart = this.cart.filter(item => PRODUCTS.find(p => p.id === item.id));
    this.saveCart();
    this.applyLang();
    this.bindGlobalEvents();
    this.updateCartCount();
    this.updateBranding();
    this.renderPage();
  },

  setLang(lang) {
    this.lang = lang;
    localStorage.setItem('erfan_lang', lang);
    this.applyLang();
    this.updateBranding();
    this.renderPage();
  },

  applyLang() {
    document.body.classList.toggle('rtl', this.lang === 'fa');
    document.documentElement.lang = this.lang === 'fa' ? 'fa' : 'en';
    document.documentElement.dir = this.lang === 'fa' ? 'rtl' : 'ltr';
  },

  updateBranding() {
    document.querySelectorAll('.logo-mark').forEach(el => {
      if (CONFIG.logoImage) {
        el.innerHTML = `<img src="${CONFIG.logoImage}" alt="${CONFIG.siteName}" style="height:100%;width:auto;max-width:${CONFIG.logoWidth || '160px'};object-fit:contain;">`;
      } else {
        el.textContent = CONFIG.logoText;
      }
    });
    document.querySelectorAll('.logo-text').forEach(el => {
      if (CONFIG.logoImage) {
        el.style.display = 'none';
      } else {
        el.textContent = this.lang === 'fa' ? CONFIG.siteNameFa : CONFIG.siteName;
      }
    });
    document.querySelectorAll('[data-whatsapp]').forEach(el => {
      el.href = `https://wa.me/${CONFIG.whatsapp}`;
    });
    document.querySelectorAll('[data-phone]').forEach(el => {
      el.textContent = CONFIG.phone;
    });
    document.querySelectorAll('[data-email]').forEach(el => {
      el.textContent = CONFIG.email;
      el.href = `mailto:${CONFIG.email}`;
    });
    document.title = `${this.lang === 'fa' ? CONFIG.siteNameFa : CONFIG.siteName} — ${this.t('tagline')}`;
  },

  formatPrice(amount) {
    if (!amount || amount === 0) return this.t('contact_for_price');
    const currency = this.lang === 'fa' ? CONFIG.currencyFa : CONFIG.currency;
    return amount.toLocaleString(this.lang === 'fa' ? 'fa-AF' : 'en-US') + ' ' + currency;
  },

  getProductImage(product) {
    if (product.image) return `images/${product.image}`;
    return `images/${product.id}.jpg`;
  },

  productName(product) {
    return this.lang === 'fa' ? (product.nameFa || product.name) : product.name;
  },

  productDesc(product) {
    return this.lang === 'fa' ? (product.descriptionFa || product.description) : product.description;
  },

  getCategoryName(catId) {
    const cat = CATEGORIES.find(c => c.id === catId);
    return cat ? cat.name[this.lang] : catId;
  },

  addToCart(productId, qty = 1) {
    const id = parseInt(productId, 10);
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;
    const existing = this.cart.find(i => i.id === id);
    if (existing) existing.qty += qty;
    else this.cart.push({ id, qty });
    this.saveCart();
    this.updateCartCount();
    this.showToast(this.t('added_to_cart'));
  },

  updateQty(productId, qty) {
    const id = parseInt(productId, 10);
    const item = this.cart.find(i => i.id === id);
    if (!item) return;
    if (qty < 1) { this.removeFromCart(id); return; }
    item.qty = qty;
    this.saveCart();
    this.updateCartCount();
    if (window.location.hash.startsWith('#cart')) this.renderPage();
  },

  removeFromCart(productId) {
    const id = parseInt(productId, 10);
    this.cart = this.cart.filter(i => i.id !== id);
    this.saveCart();
    this.updateCartCount();
    this.renderPage();
  },

  saveCart() {
    localStorage.setItem('erfan_cart', JSON.stringify(this.cart));
  },

  getCartTotal() {
    return this.cart.reduce((sum, item) => {
      const p = PRODUCTS.find(pr => pr.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  },

  updateCartCount() {
    const count = this.cart.reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  showToast(msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  },

  navigate(hash) { window.location.hash = hash; },

  getRoute() {
    const hash = window.location.hash.slice(1) || 'home';
    const [page, param] = hash.split('/');
    return { page: page.split('?')[0], param, full: hash };
  },

  bindGlobalEvents() {
    window.addEventListener('hashchange', () => this.renderPage());

    document.addEventListener('click', (e) => {
      if (e.target.closest('.menu-toggle')) {
        document.querySelector('.mobile-nav')?.classList.toggle('open');
      }
      if (e.target.closest('.mobile-nav a')) {
        document.querySelector('.mobile-nav')?.classList.remove('open');
      }
      if (e.target.closest('[data-lang]')) {
        this.setLang(e.target.closest('[data-lang]').dataset.lang);
      }
      if (e.target.closest('[data-add-cart]')) {
        this.addToCart(e.target.closest('[data-add-cart]').dataset.addCart);
      }
      if (e.target.closest('[data-product]')) {
        e.preventDefault();
        this.navigate(`product/${e.target.closest('[data-product]').dataset.product}`);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.target.matches('.search-input') && e.key === 'Enter') {
        const q = e.target.value.trim();
        this.navigate(q ? `shop?q=${encodeURIComponent(q)}` : 'shop');
      }
    });
  },

  renderPage() {
    const { page, param } = this.getRoute();
    const main = document.getElementById('main');
    if (!main) return;

    document.querySelectorAll('.nav a, .mobile-nav a').forEach(a => {
      a.classList.remove('active');
      const href = a.getAttribute('href') || '';
      if ((page === 'home' && href === '#home') ||
          (page === 'shop' && href === '#shop') ||
          (page === 'about' && href === '#about') ||
          (page === 'contact' && href === '#contact') ||
          ((page === 'cart' || page === 'checkout') && href === '#cart')) {
        a.classList.add('active');
      }
    });

    this.updateStaticTexts();

    if (page === 'home') main.innerHTML = this.renderHome();
    else if (page === 'shop') main.innerHTML = this.renderShop();
    else if (page === 'product') main.innerHTML = this.renderProduct(param);
    else if (page === 'cart') main.innerHTML = this.renderCart();
    else if (page === 'checkout') main.innerHTML = this.renderCheckout();
    else if (page === 'about') main.innerHTML = this.renderAbout();
    else if (page === 'contact') main.innerHTML = this.renderContact();
    else main.innerHTML = this.renderHome();

    this.bindPageEvents(page);
    window.scrollTo(0, 0);
  },

  updateStaticTexts() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (key) el.textContent = this.t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (key) el.placeholder = this.t(key);
    });
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === this.lang);
    });
  },

  productCard(p) {
    const name = this.productName(p);
    const catName = this.getCategoryName(p.category);
    const img = this.getProductImage(p);
    return `
      <article class="product-card">
        <a href="#product/${p.id}" data-product="${p.id}" class="product-image">
          <img src="${img}" alt="${name}" loading="lazy" onerror="this.onerror=null;this.src='${PLACEHOLDER_IMG}'">
        </a>
        <div class="product-body">
          <div class="product-category">${catName}</div>
          <h3 class="product-name"><a href="#product/${p.id}" data-product="${p.id}">${name}</a></h3>
          <div class="product-footer">
            <div class="product-price">${this.formatPrice(p.price)}</div>
            <button class="add-to-cart-btn" data-add-cart="${p.id}" title="${this.t('add_to_cart')}" aria-label="${this.t('add_to_cart')}">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
            </button>
          </div>
        </div>
      </article>
    `;
  },

  renderHome() {
    const productsHtml = PRODUCTS.length
      ? `<div class="products-grid">${PRODUCTS.map(p => this.productCard(p)).join('')}</div>`
      : `<div class="empty-state"><p>${this.t('no_products')}</p></div>`;

    return `
      <section class="hero">
        <div class="container">
          <div class="hero-content">
            <div class="hero-badge">${this.t('hero_badge')}</div>
            <h1>${this.t('hero_title')}</h1>
            <p>${this.t('hero_subtitle')}</p>
            <div class="hero-actions">
              <a href="#shop" class="btn btn-primary btn-lg">${this.t('shop_now')}</a>
              <a href="#shop" class="btn btn-outline btn-lg">${this.t('explore_categories')}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2 class="section-title">${this.t('featured_categories')}</h2>
          <p class="section-subtitle">${this.t('featured_categories_sub')}</p>
          <div class="categories-grid">
            ${CATEGORIES.map(c => `
              <a href="#shop?cat=${c.id}" class="category-card">
                <div class="category-icon">${c.icon}</div>
                <h3>${c.name[this.lang]}</h3>
              </a>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section" style="background: var(--bg-soft);">
        <div class="container">
          <h2 class="section-title">${this.t('our_products')}</h2>
          <p class="section-subtitle">${this.t('our_products_sub')}</p>
          ${productsHtml}
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2 class="section-title" style="text-align:center;">${this.t('why_title')}</h2>
          <p class="section-subtitle" style="text-align:center;">${this.t('why_sub')}</p>
          <div class="why-grid">
            <div class="why-card">
              <div class="why-icon">✓</div>
              <h3>${this.t('why1_title')}</h3>
              <p>${this.t('why1_text')}</p>
            </div>
            <div class="why-card">
              <div class="why-icon">🚚</div>
              <h3>${this.t('why2_title')}</h3>
              <p>${this.t('why2_text')}</p>
            </div>
            <div class="why-card">
              <div class="why-icon">💬</div>
              <h3>${this.t('why3_title')}</h3>
              <p>${this.t('why3_text')}</p>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderShop() {
    const hash = window.location.hash.slice(1);
    const params = new URLSearchParams(hash.includes('?') ? hash.split('?')[1] : '');
    let cat = params.get('cat') || '';
    let q = (params.get('q') || '').toLowerCase();
    let sort = params.get('sort') || 'popular';
    let maxPrice = parseInt(params.get('max') || '9999999', 10);

    let filtered = [...PRODUCTS];
    if (cat) filtered = filtered.filter(p => p.category === cat);
    if (q) filtered = filtered.filter(p =>
      (p.name || '').toLowerCase().includes(q) ||
      (p.nameFa || '').includes(q) ||
      this.getCategoryName(p.category).toLowerCase().includes(q)
    );
    filtered = filtered.filter(p => p.price === 0 || p.price <= maxPrice);

    if (sort === 'price_low') filtered.sort((a, b) => a.price - b.price);
    else if (sort === 'price_high') filtered.sort((a, b) => b.price - a.price);
    else if (sort === 'newest') filtered.sort((a, b) => b.id - a.id);
    else filtered.sort((a, b) => a.id - b.id);

    const maxProductPrice = Math.max(...PRODUCTS.map(p => p.price), 15000);

    return `
      <div class="container">
        <div class="shop-layout">
          <aside class="filters">
            <h3>${this.t('filters')}</h3>
            <div class="filter-group">
              <label>${this.t('category')}</label>
              <select id="filter-cat">
                <option value="">${this.t('all_products')}</option>
                ${CATEGORIES.map(c => `<option value="${c.id}" ${cat === c.id ? 'selected' : ''}>${c.name[this.lang]}</option>`).join('')}
              </select>
            </div>
            <div class="filter-group">
              <label>${this.t('price_range')}: <span id="price-val">${maxPrice.toLocaleString()}</span> ${this.lang === 'fa' ? CONFIG.currencyFa : CONFIG.currency}</label>
              <input type="range" id="filter-price" min="500" max="${maxProductPrice}" step="100" value="${Math.min(maxPrice, maxProductPrice)}">
            </div>
            <div class="filter-group">
              <label>${this.t('sort_by')}</label>
              <select id="filter-sort">
                <option value="popular" ${sort === 'popular' ? 'selected' : ''}>${this.t('sort_popular')}</option>
                <option value="newest" ${sort === 'newest' ? 'selected' : ''}>${this.t('sort_newest')}</option>
                <option value="price_low" ${sort === 'price_low' ? 'selected' : ''}>${this.t('sort_price_low')}</option>
                <option value="price_high" ${sort === 'price_high' ? 'selected' : ''}>${this.t('sort_price_high')}</option>
              </select>
            </div>
          </aside>
          <div>
            <div class="shop-header">
              <div class="results-count">${filtered.length} ${this.t('results')}</div>
            </div>
            ${filtered.length ? `
              <div class="products-grid">
                ${filtered.map(p => this.productCard(p)).join('')}
              </div>
            ` : `<div class="empty-state"><p>${this.t('no_results')}</p></div>`}
          </div>
        </div>
      </div>
    `;
  },

  renderProduct(param) {
    const id = parseInt(param, 10);
    const p = PRODUCTS.find(pr => pr.id === id);
    if (!p) return `<div class="container empty-state"><p>Product not found</p><a href="#shop" class="btn btn-primary">${this.t('continue_shopping')}</a></div>`;

    const name = this.productName(p);
    const desc = this.productDesc(p);
    const img = this.getProductImage(p);
    const related = PRODUCTS.filter(pr => pr.category === p.category && pr.id !== p.id).slice(0, 4);

    return `
      <div class="container">
        <div class="product-detail">
          <div class="product-gallery">
            <img src="${img}" alt="${name}" onerror="this.onerror=null;this.src='${PLACEHOLDER_IMG}'">
          </div>
          <div class="product-info">
            <div class="product-category">${this.getCategoryName(p.category)}</div>
            <h1>${name}</h1>
            <div class="price">${this.formatPrice(p.price)}</div>
            ${p.stock > 0 ? `<div class="product-meta"><span class="stock-status">${this.t('in_stock')} (${p.stock})</span></div>` : ''}
            ${desc ? `<p class="product-desc">${desc}</p>` : ''}
            <div class="qty-selector">
              <span>${this.t('quantity')}:</span>
              <button type="button" id="qty-minus">−</button>
              <span id="qty-value">1</span>
              <button type="button" id="qty-plus">+</button>
            </div>
            <div class="product-actions">
              <button class="btn btn-primary" id="add-cart-detail" data-id="${p.id}">${this.t('add_to_cart')}</button>
              <button class="btn btn-secondary" id="buy-now" data-id="${p.id}">${this.t('buy_now')}</button>
            </div>
            <p style="margin-top:1.5rem;font-size:0.9rem;color:var(--text-muted);">${this.t('delivery_text')}</p>
          </div>
        </div>
        ${related.length ? `
          <div style="padding-bottom:3rem;">
            <h2 class="section-title">${this.t('related')}</h2>
            <div class="products-grid">
              ${related.map(pr => this.productCard(pr)).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  },

  renderCart() {
    if (this.cart.length === 0) {
      return `
        <div class="container">
          <div class="empty-state">
            <p>${this.t('empty_cart')}</p>
            <a href="#shop" class="btn btn-primary" style="margin-top:1rem;">${this.t('continue_shopping')}</a>
          </div>
        </div>
      `;
    }

    const itemsHtml = this.cart.map(item => {
      const p = PRODUCTS.find(pr => pr.id === item.id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <img src="${this.getProductImage(p)}" alt="${this.productName(p)}" onerror="this.onerror=null;this.src='${PLACEHOLDER_IMG}'">
          <div class="cart-item-info">
            <h4><a href="#product/${p.id}" data-product="${p.id}">${this.productName(p)}</a></h4>
            <div class="price">${this.formatPrice(p.price)}</div>
            <div class="qty-selector" style="margin-top:0.5rem;">
              <button type="button" data-qty-minus="${p.id}">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-plus="${p.id}">+</button>
            </div>
          </div>
          <div class="cart-item-actions">
            <div style="font-weight:600;">${this.formatPrice(p.price * item.qty)}</div>
            <button class="remove-btn" data-remove="${p.id}">${this.t('remove')}</button>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="container cart-page">
        <h1 style="margin-bottom:1.5rem;">${this.t('your_cart')}</h1>
        <div class="cart-layout">
          <div class="cart-items">${itemsHtml}</div>
          <div class="cart-summary">
            <h3>${this.t('order_summary')}</h3>
            <div class="summary-row"><span>${this.t('subtotal')}</span><span>${this.formatPrice(this.getCartTotal())}</span></div>
            <div class="summary-row"><span>${this.t('delivery')}</span><span>${this.t('free')}</span></div>
            <div class="summary-row total"><span>${this.t('total')}</span><span>${this.formatPrice(this.getCartTotal())}</span></div>
            <a href="#checkout" class="btn btn-primary btn-block" style="margin-top:1.25rem;">${this.t('checkout')}</a>
          </div>
        </div>
      </div>
    `;
  },

  renderCheckout() {
    if (this.cart.length === 0) { this.navigate('cart'); return ''; }
    return `
      <div class="container cart-page">
        <h1 style="margin-bottom:1.5rem;">${this.t('checkout')}</h1>
        <div class="cart-layout">
          <div>
            <h3 style="margin-bottom:1rem;">${this.t('customer_info')}</h3>
            <form class="checkout-form" id="checkout-form">
              <div class="form-group">
                <label>${this.t('full_name')} *</label>
                <input type="text" name="name" required placeholder="${this.t('full_name')}">
              </div>
              <div class="form-group">
                <label>${this.t('phone')} *</label>
                <input type="tel" name="phone" required placeholder="07X XXX XXXX">
              </div>
              <div class="form-group">
                <label>${this.t('city')} *</label>
                <input type="text" name="city" required placeholder="${this.lang === 'fa' ? 'کابل' : 'Kabul'}">
              </div>
              <div class="form-group">
                <label>${this.t('address')} *</label>
                <textarea name="address" required placeholder="${this.t('address')}"></textarea>
              </div>
              <div class="form-group">
                <label>${this.t('notes')}</label>
                <textarea name="notes"></textarea>
              </div>
              <div class="payment-note">
                <strong>${this.t('payment_method')}:</strong> ${this.t('cod')}<br>
                ${this.t('cod_note')}
              </div>
              <button type="submit" class="btn btn-primary btn-block btn-lg">${this.t('place_order')}</button>
            </form>
          </div>
          <div class="cart-summary">
            <h3>${this.t('order_summary')}</h3>
            ${this.cart.map(item => {
              const p = PRODUCTS.find(pr => pr.id === item.id);
              return p ? `<div class="summary-row"><span>${this.productName(p)} × ${item.qty}</span><span>${this.formatPrice(p.price * item.qty)}</span></div>` : '';
            }).join('')}
            <div class="summary-row total"><span>${this.t('total')}</span><span>${this.formatPrice(this.getCartTotal())}</span></div>
          </div>
        </div>
      </div>
    `;
  },

  renderAbout() {
    return `
      <div class="page-hero">
        <div class="container">
          <h1>${this.t('about_title')}</h1>
          <p>${this.t('tagline')}</p>
        </div>
      </div>
      <div class="container">
        <div class="content-block">
          <p>${this.t('about_p1')}</p>
          <p>${this.t('about_p2')}</p>
          <p>${this.t('about_p3')}</p>
          <h2 style="margin-top:2.5rem;margin-bottom:1rem;">${this.t('our_services')}</h2>
          <ul style="list-style:disc;padding-inline-start:1.5rem;color:var(--text-secondary);line-height:1.9;">
            <li>${this.t('service1')}</li>
            <li>${this.t('service2')}</li>
            <li>${this.t('service3')}</li>
            <li>${this.t('service4')}</li>
            <li>${this.t('service5')}</li>
          </ul>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-top:2.5rem;">
            <div class="why-card">
              <h3>${this.t('mission')}</h3>
              <p>${this.t('mission_text')}</p>
            </div>
            <div class="why-card">
              <h3>${this.t('vision')}</h3>
              <p>${this.t('vision_text')}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderContact() {
    const address = this.lang === 'fa' ? CONFIG.addressFa : CONFIG.address;
    return `
      <div class="page-hero">
        <div class="container">
          <h1>${this.t('contact_title')}</h1>
          <p>${this.t('contact_sub')}</p>
        </div>
      </div>
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <div class="contact-item">
              <div class="contact-icon">📍</div>
              <div>
                <h4>${this.t('store_address')}</h4>
                <p>${address}</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">📞</div>
              <div>
                <h4>${this.t('phone_label')}</h4>
                <p>${CONFIG.phone}</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">💬</div>
              <div>
                <h4>${this.t('whatsapp_label')}</h4>
                <p><a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">${CONFIG.phone}</a></p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">✉️</div>
              <div>
                <h4>${this.t('email_label')}</h4>
                <p>${CONFIG.email}</p>
              </div>
            </div>
            <div class="map-placeholder">${this.t('map_placeholder')}</div>
          </div>
          <div>
            <form class="checkout-form" id="contact-form">
              <div class="form-group">
                <label>${this.t('full_name')}</label>
                <input type="text" name="name" required>
              </div>
              <div class="form-group">
                <label>${this.t('phone')}</label>
                <input type="tel" name="phone" required>
              </div>
              <div class="form-group">
                <label>${this.t('message')}</label>
                <textarea name="message" required></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-block">${this.t('send_message')}</button>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  bindPageEvents(page) {
    if (page === 'shop') {
      const cat = document.getElementById('filter-cat');
      const price = document.getElementById('filter-price');
      const sort = document.getElementById('filter-sort');
      const priceVal = document.getElementById('price-val');

      const applyFilters = () => {
        const params = new URLSearchParams();
        if (cat?.value) params.set('cat', cat.value);
        if (price?.value) params.set('max', price.value);
        if (sort?.value) params.set('sort', sort.value);
        this.navigate('shop?' + params.toString());
      };

      cat?.addEventListener('change', applyFilters);
      sort?.addEventListener('change', applyFilters);
      price?.addEventListener('input', () => {
        if (priceVal) priceVal.textContent = parseInt(price.value).toLocaleString();
      });
      price?.addEventListener('change', applyFilters);
    }

    if (page === 'product') {
      let qty = 1;
      const qtyEl = document.getElementById('qty-value');
      document.getElementById('qty-minus')?.addEventListener('click', () => {
        if (qty > 1) { qty--; qtyEl.textContent = qty; }
      });
      document.getElementById('qty-plus')?.addEventListener('click', () => {
        qty++; qtyEl.textContent = qty;
      });
      document.getElementById('add-cart-detail')?.addEventListener('click', (e) => {
        this.addToCart(e.currentTarget.dataset.id, qty);
      });
      document.getElementById('buy-now')?.addEventListener('click', (e) => {
        this.addToCart(e.currentTarget.dataset.id, qty);
        this.navigate('checkout');
      });
    }

    if (page === 'cart') {
      document.querySelectorAll('[data-qty-minus]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = this.cart.find(i => i.id === parseInt(btn.dataset.qtyMinus, 10));
          if (item) this.updateQty(item.id, item.qty - 1);
        });
      });
      document.querySelectorAll('[data-qty-plus]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = this.cart.find(i => i.id === parseInt(btn.dataset.qtyPlus, 10));
          if (item) this.updateQty(item.id, item.qty + 1);
        });
      });
      document.querySelectorAll('[data-remove]').forEach(btn => {
        btn.addEventListener('click', () => this.removeFromCart(btn.dataset.remove));
      });
    }

    if (page === 'checkout') {
      document.getElementById('checkout-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target));
        const orderText = `🛒 سفارش جدید از ${CONFIG.siteNameFa}\n\n👤 نام: ${data.name}\n📞 تلفن: ${data.phone}\n🏙 شهر: ${data.city}\n📍 آدرس: ${data.address}\n📝 یادداشت: ${data.notes || '-'}\n\n💰 جمع کل: ${this.formatPrice(this.getCartTotal())}\n\n📦 محصولات:\n${this.cart.map(i => {
          const p = PRODUCTS.find(pr => pr.id === i.id);
          return p ? `• ${this.productName(p)} × ${i.qty}` : '';
        }).filter(Boolean).join('\n')}`;
        window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(orderText)}`, '_blank');
        alert(this.t('order_success'));
        this.cart = [];
        this.saveCart();
        this.updateCartCount();
        this.navigate('home');
      });
    }

    if (page === 'contact') {
      document.getElementById('contact-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert(this.lang === 'fa' ? 'پیام شما ارسال شد. به زودی با شما تماس می‌گیریم.' : 'Your message has been sent. We will contact you soon.');
        e.target.reset();
      });
    }
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());