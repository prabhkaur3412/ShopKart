(function () {
  const welcome = "Hi! Welcome to ShopKart. I'm your AI shopping assistant. What are you looking for today?";
  const loaderStartedAt = performance.now();
  let loaderDismissTimer = null;
  const reviewStorageKey = 'sk-product-reviews-v1';
  const prompts = [
    'Recommend a smartphone under ₹20,000.',
    'Find the best laptop for students.',
    'Suggest a gift under ₹1,000.',
    'Which headphones have the best battery life?',
    'Find accessories for my car.',
    "Show today's best deals.",
    'Help me track my order.',
    'Explain the difference between two products.'
  ];
  const fashionProducts = [
    { id: 'fashion-w-kurtas', name: "Women's Purple Embroidered Kurta Set", brand: '', price: 1199, category: 'fashion', subcategory: 'women-kurtas', image: 'assets/womens-purple-embroidered-kurta-set.png', desc: 'A purple embroidered kurta set with matching bottoms, as shown in the supplied product image.' },
    { id: 'fashion-w-dresses', name: "Women's Floral Midi Dress", brand: 'Mira Lane', price: 1799, rating: 4.4, category: 'fashion', subcategory: 'women-dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&h=900&q=85', desc: 'A floral midi dress for everyday and occasion wear.' },
    { id: 'fashion-w-handbags', name: "Women's Structured Handbag", brand: 'Loom & Leaf', price: 2299, rating: 4.5, category: 'fashion', subcategory: 'women-handbags', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&h=900&q=85', desc: 'A structured handbag with a spacious main compartment.' },
    { id: 'fashion-w-watches', name: "Women's Minimal Dial Watch", brand: 'Aster Time', price: 2499, rating: 4.3, category: 'fashion', subcategory: 'women-watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&h=900&q=85', desc: 'A minimalist women’s wristwatch with an analogue dial.' },
    { id: 'fashion-w-jewellery', name: "Women's Gold-Tone Pendant Set", brand: 'Mysa', price: 899, rating: 4.2, category: 'fashion', subcategory: 'women-jewellery', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&h=900&q=85', desc: 'A gold-tone pendant and matching earrings set.' },
    { id: 'fashion-w-footwear', name: "Women's Everyday Ballet Flats", brand: 'Stepwell', price: 1299, rating: 4.3, category: 'fashion', subcategory: 'women-footwear', image: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=800&h=900&q=85', desc: 'Lightweight women’s flats for everyday wear.' },
    { id: 'fashion-w-sunglasses', name: "Women's Classic Sunglasses", brand: 'Sol House', price: 999, rating: 4.1, category: 'fashion', subcategory: 'women-sunglasses', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&h=900&q=85', desc: 'Classic frame sunglasses with UV-protective lenses.' },
    { id: 'fashion-m-shirts', name: "Men's Oxford Casual Shirt", brand: 'Northfield', price: 1499, rating: 4.4, category: 'fashion', subcategory: 'men-shirts', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&h=900&q=85', desc: 'A men’s Oxford shirt with a regular fit and button front.' },
    { id: 'fashion-m-tshirts', name: "Men's Classic Crew-Neck T-Shirt", brand: 'Everyday Co.', price: 599, rating: 4.3, category: 'fashion', subcategory: 'men-t-shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&h=900&q=85', desc: 'A men’s crew-neck cotton T-shirt for casual outfits.' },
    { id: 'fashion-m-jeans', name: "Men's Straight-Fit Denim Jeans", brand: 'Blue Mile', price: 1899, rating: 4.4, category: 'fashion', subcategory: 'men-jeans', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&h=900&q=85', desc: 'Straight-fit men’s denim jeans with a classic five-pocket design.' },
    { id: 'fashion-m-watches', name: "Men's Stainless Steel Watch", brand: 'Aster Time', price: 2999, rating: 4.4, category: 'fashion', subcategory: 'men-watches', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&h=900&q=85', desc: 'A stainless steel men’s watch with an analogue display.' },
    { id: 'fashion-m-wallets', name: "Men's Compact Leather Wallet", brand: 'Hidecraft', price: 1099, rating: 4.2, category: 'fashion', subcategory: 'men-wallets', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&h=900&q=85', desc: 'A compact men’s wallet with card slots and a notes compartment.' },
    { id: 'fashion-m-shoes', name: "Men's Low-Top Running Shoes", brand: 'Paceform', price: 2199, rating: 4.5, category: 'fashion', subcategory: 'men-shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&h=900&q=85', desc: 'Lightweight men’s running shoes with a cushioned sole.' },
    { id: 'fashion-ethnic-wear', name: 'Woven Silk-Blend Ethnic Saree', brand: 'Vastra House', price: 2699, rating: 4.5, category: 'fashion', subcategory: 'ethnic-wear', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&h=900&q=85', desc: 'A traditional silk-blend saree with woven detailing.' },
    { id: 'fashion-footwear', name: 'Unisex Canvas Lace-Up Sneakers', brand: 'Daybreak', price: 1599, rating: 4.2, category: 'fashion', subcategory: 'footwear', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&h=900&q=85', desc: 'Unisex canvas sneakers with a lace-up closure.' },
    { id: 'fashion-accessories', name: 'Patterned Cotton Fashion Scarf', brand: 'Thread & Tone', price: 699, rating: 4.1, category: 'fashion', subcategory: 'fashion-accessories', image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&h=900&q=85', desc: 'A lightweight patterned cotton scarf as a fashion accessory.' }
  ];
  const fashionSections = [
    ['Women', [['women-kurtas', "Women's Kurtas"], ['women-dresses', "Women's Dresses"], ['women-handbags', "Women's Handbags"], ['women-watches', "Women's Watches"], ['women-jewellery', "Women's Jewellery"], ['women-footwear', "Women's Footwear"], ['women-sunglasses', "Women's Sunglasses"]]],
    ['Men', [['men-shirts', "Men's Shirts"], ['men-t-shirts', "Men's T-Shirts"], ['men-jeans', "Men's Jeans"], ['men-watches', "Men's Watches"], ['men-wallets', "Men's Wallets"], ['men-shoes', "Men's Shoes"]]],
    ['More fashion', [['ethnic-wear', 'Ethnic Wear'], ['footwear', 'Footwear'], ['fashion-accessories', 'Fashion Accessories']]]
  ];
  const compareIds = [];
  let chat = [{ role: 'assistant', text: welcome }];
  let assistantConfigured = false;
  let assistantStatusReady = false;
  let lastWeatherRequest = null;
  let citySearchTimer = null;
  let citySearchController = null;
  let weatherRequestController = null;
  let promotionObserver = null;
  const popularWeatherCities = ['Amritsar', 'Mohali', 'Chandigarh', 'Ludhiana', 'Jalandhar', 'Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Pune', 'Jaipur', 'Kolkata', 'Chennai'];

  function dismissSiteLoader() {
    const loader = document.querySelector('#siteLoader');
    if (!loader || loader.dataset.dismissed || loaderDismissTimer !== null) return;
    const delay = Math.max(0, 320 - (performance.now() - loaderStartedAt));
    loaderDismissTimer = window.setTimeout(() => {
      loader.dataset.dismissed = 'true';
      loader.classList.add('is-hidden');
      loader.setAttribute('aria-hidden', 'true');
      window.setTimeout(() => loader.remove(), 500);
    }, delay);
  }
  window.addEventListener('load', dismissSiteLoader, { once: true });
  window.setTimeout(dismissSiteLoader, 4500);

  const festiveCombos = [
    { id: 'combo-beauty-self-care', name: 'Beauty & Self-Care Combo', brand: 'ShopKart Festive Combos', category: 'festive-combos', desc: 'Enjoy a complete self-care experience with Glow Serum, Body Lotion and Lip Balm.', products: ['Glow Serum', 'Body Lotion', 'Lip Balm'], image: 'assets/combo-beauty-skincare.jpg', imageAlt: 'Skincare bottles and lotion arranged on a natural stone surface', old: 1799, price: 1199, offerLabel: 'Buy 1 Get 1 Free', offerDetails: 'One quantity is a BOGO set: 2 eligible combos for the listed price.' },
    { id: 'combo-fashion-gift', name: 'Fashion Gift Combo', brand: 'ShopKart Festive Combos', category: 'festive-combos', desc: 'Complete your festive look with a stylish Sling Handbag, elegant Stud Earrings and a beautiful Silk Scarf.', products: ['Sling Handbag', 'Stud Earrings', 'Silk Scarf'], image: 'assets/combo-fashion-black-coat.jpg', imageAlt: 'Fashion model wearing a long black coat in a colonnade', old: 2499, price: 1699, offerLabel: 'Buy 1 Get 1 Free', offerDetails: 'One quantity is a BOGO set: 2 eligible combos for the listed price.' },
    { id: 'combo-home-celebration', name: 'Home Celebration Combo', brand: 'ShopKart Festive Combos', category: 'festive-combos', desc: 'Bring festive warmth to your home with LED Fairy Lights, Scented Candles and Brass T-Lights.', products: ['LED Fairy Lights', 'Scented Candles', 'Brass T-Lights'], image: 'assets/combo-home-living-room.jpg', imageAlt: 'Contemporary living room with a premium modern sofa', old: 1899, price: 1299, offerLabel: 'Buy 1 Get 1 Free', offerDetails: 'One quantity is a BOGO set: 2 eligible combos for the listed price.' }
  ];

  function applyTheme() {
    let theme = 'light';
    try { theme = localStorage.getItem('sk-theme') === 'dark' ? 'dark' : 'light'; }
    catch (error) { console.warn('Could not read the saved theme preference.', error); }
    document.documentElement.dataset.theme = theme;
    const toggle = document.querySelector('#themeToggle');
    if (toggle) {
      toggle.innerHTML = theme === 'dark'
        ? '<span aria-hidden="true">☀</span><span>Light mode</span>'
        : '<span aria-hidden="true">☾</span><span>Dark mode</span>';
      toggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function money(value) {
    return `₹${Number(value || 0).toLocaleString('en-IN')}`;
  }

  function catalog() {
    const pools = [
      typeof products !== 'undefined' ? products : [],
      typeof trendProducts !== 'undefined' ? trendProducts : [],
      typeof mobileProducts !== 'undefined' ? mobileProducts : [],
      typeof laptopProducts !== 'undefined' ? laptopProducts : [],
      typeof applianceProducts !== 'undefined' ? applianceProducts : [],
      typeof groceryProducts !== 'undefined' ? groceryProducts : [],
      typeof autoAccessories !== 'undefined' ? autoAccessories : [],
      typeof editProducts !== 'undefined' ? editProducts : [],
      typeof fashionCatalog !== 'undefined' ? fashionCatalog : []
    ];
    const unique = new Map();
    pools.flat().forEach(p => { if (p && p.id && !unique.has(p.id)) unique.set(p.id, p); });
    return [...unique.values()];
  }

  function product(id) {
    return typeof getCatalogProduct === 'function' ? getCatalogProduct(id) : catalog().find(p => p.id === id);
  }

  function productTitle(p) {
    return p && (p.name || p.title) || 'Product';
  }

  function imageFor(p) {
    if (!p) return '';
    if (p.image && /^https?:\/\//i.test(p.image)) return p.image;
    if (p.img && /^https?:\/\//i.test(p.img)) return p.img;
    if (p.img) return `https://images.unsplash.com/${p.img}?auto=format&fit=crop&w=320&h=320&q=85`;
    return p.image || '';
  }

  function featureProductCard(p, actions) {
    const productActions = p.id === 'fashion-w-kurtas'
      ? `<a class="secondary" href="#/product/${encodeURIComponent(p.id)}">View Details</a><button type="button" data-compare="${esc(p.id)}">Compare</button><a class="primary" href="#/product/${encodeURIComponent(p.id)}">Choose Size</a>`
      : actions || `<a class="secondary" href="#/product/${encodeURIComponent(p.id)}">View Details</a><button type="button" data-compare="${esc(p.id)}">Compare</button><button type="button" class="primary" data-feature-add="${esc(p.id)}">Add to Cart</button>`;
    const listedPrice = p.demo
      ? `<div class="feature-product-price"><strong>Demo price ${money(p.price)}</strong>${p.old ? `<s>Demo MRP ${money(p.old)}</s>` : ''}<em>${esc(p.discount || 'Sample/demo offer — unverified')}</em></div>`
      : `<div class="feature-product-price"><strong>${money(p.price)}</strong>${p.old ? `<s>${money(p.old)}</s>` : ''}${p.discount ? `<em>${esc(p.discount)}</em>` : ''}</div>`;
    const specs = Array.isArray(p.specs) ? p.specs.slice(0, 4) : [];
    const price = p.demo
      ? `<small>Sample/demo listing; price, availability and specifications are unverified.</small>`
      : '';
    return `<article class="feature-product-card">
      <a href="#/product/${encodeURIComponent(p.id)}"><img src="${esc(imageFor(p))}" alt="${esc(productTitle(p))}" loading="lazy"></a>
      <div class="feature-product-info"><a href="#/product/${encodeURIComponent(p.id)}"><b>${esc(productTitle(p))}</b></a>
      <small>${esc(p.brand || 'Brand not specified')} · ${p.rating ? `★ ${esc(p.rating)}` : 'No verified rating'}</small>
      ${specs.length ? `<div class="card-spec-chips">${specs.map(spec => `<span>${esc(spec)}</span>`).join('')}</div>` : ''}${listedPrice}${price}
      <div class="feature-product-actions">${productActions}</div></div>
    </article>`;
  }

  function recommendationProducts(currentProduct) {
    const all = catalog().filter(p => p && p.id && p.image && Number.isFinite(Number(p.price)));
    if (!currentProduct) return all.slice(0, 4);
    const category = String(currentProduct.category || '').toLowerCase();
    let matches;
    if (category === 'mobiles') {
      matches = all.filter(p => p.id !== currentProduct.id && p.category === 'electronics'
        && /earbud|headphone|charger|phone case|mobile accessory|power bank|cable/i.test(`${productTitle(p)} ${p.desc || ''}`));
    } else if (category === 'beauty') {
      matches = all.filter(p => p.id !== currentProduct.id
        && (p.category === 'beauty' || /beauty|skincare|skin care|hydrating skin/i.test(`${productTitle(p)} ${p.desc || ''}`)));
    } else if (category === 'home' || category === 'furniture') {
      matches = all.filter(p => p.id !== currentProduct.id && ['home', 'furniture'].includes(String(p.category || '').toLowerCase()));
    } else {
      matches = all.filter(p => p.id !== currentProduct.id && String(p.category || '').toLowerCase() === category);
      if (currentProduct.collection) matches = matches.filter(p => p.collection === currentProduct.collection);
    }
    return [...new Map(matches.map(p => [p.id, p])).values()].slice(0, 4);
  }

  function recommendationSectionHtml(currentProduct) {
    const matches = recommendationProducts(currentProduct);
    return `<section class="recommendations-section" aria-labelledby="recommendationsTitle">
      <header class="recommendations-heading"><div><p class="feature-eyebrow">SHOPKART PICKS</p><h2 id="recommendationsTitle">Recommended for You</h2></div></header>
      ${matches.length
        ? `<div class="recommendation-grid">${matches.map(p => featureProductCard(p)).join('')}</div>`
        : '<p class="recommendations-empty" role="status">No related products are currently listed in the catalogue.</p>'}
    </section>`;
  }

  function readReviewStore() {
    let stored;
    try {
      stored = localStorage.getItem(reviewStorageKey);
    } catch (error) {
      console.warn('Local demo reviews could not be read from browser storage.', error);
      return { reviews: [], error: 'Local review storage is unavailable in this browser. Reviews cannot be loaded or saved.' };
    }
    if (!stored) return { reviews: [], error: '' };
    let parsed;
    try {
      parsed = JSON.parse(stored);
    } catch (error) {
      console.warn('Saved local demo reviews could not be parsed.', error);
      return { reviews: [], error: 'Saved local review data is invalid and could not be loaded.' };
    }
    if (!Array.isArray(parsed)) return { reviews: [], error: 'Saved local review data has an invalid format.' };
    const reviews = parsed.filter(review => review && typeof review.productId === 'string'
      && typeof review.reviewer === 'string' && review.reviewer.trim()
      && Number.isInteger(Number(review.rating)) && Number(review.rating) >= 1 && Number(review.rating) <= 5
      && typeof review.text === 'string' && review.text.trim() && typeof review.date === 'string');
    return {
      reviews,
      error: reviews.length === parsed.length ? '' : 'Some saved review entries were invalid and have been skipped.'
    };
  }

  function formatReviewDate(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return 'Date unavailable';
    return new Intl.DateTimeFormat('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }).format(date);
  }

  function productReviewsHtml(p, successMessage = '') {
    const store = readReviewStore();
    const reviews = store.reviews.filter(review => review.productId === p.id)
      .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
    const counts = [0, 0, 0, 0, 0];
    reviews.forEach(review => { counts[Number(review.rating) - 1] += 1; });
    const average = reviews.length
      ? (reviews.reduce((sum, review) => sum + Number(review.rating), 0) / reviews.length).toFixed(1)
      : '—';
    const breakdown = [5, 4, 3, 2, 1].map(stars => {
      const count = counts[stars - 1];
      const percent = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
      return `<div class="review-breakdown-row"><span>${stars} star</span><span class="review-breakdown-track"><i style="width:${percent}%"></i></span><b>${count}</b></div>`;
    }).join('');
    const catalogRating = Number.isFinite(Number(p.rating)) && Number(p.rating) > 0
      ? `<p class="catalog-rating-note">Catalogue rating: <strong>★ ${esc(Number(p.rating).toFixed(1))}</strong> <span>Sample/demo catalogue data; not verified.</span></p>`
      : '<p class="catalog-rating-note">No catalogue rating is available.</p>';
    const catalogueCount = p.reviewCount !== null && p.reviewCount !== undefined && String(p.reviewCount).trim() !== ''
      && Number.isInteger(Number(p.reviewCount)) && Number(p.reviewCount) >= 0
      ? `<p class="catalog-rating-note">Catalogue review count: ${esc(p.reviewCount)} <span>Unverified catalogue data.</span></p>`
      : '';
    const reviewList = reviews.length
      ? `<div class="product-review-list">${reviews.map(review => `<article class="product-review-entry">
          <header><b>${esc(review.reviewer)}</b><time datetime="${esc(review.date)}">${esc(formatReviewDate(review.date))}</time></header>
          <p class="product-review-stars" aria-label="${Number(review.rating)} out of 5 stars">${'★'.repeat(Number(review.rating))}${'☆'.repeat(5 - Number(review.rating))}</p>
          <p>${esc(review.text)}</p><small>Local demo submission · not a verified purchase</small>
        </article>`).join('')}</div>`
      : '<p class="reviews-empty">No local customer reviews have been submitted for this product yet.</p>';
    return `<section class="product-reviews" data-product-reviews="${esc(p.id)}" aria-labelledby="productReviewsTitle">
      <h2 id="productReviewsTitle">Reviews &amp; Ratings</h2>
      <p class="reviews-demo-notice">Reviews submitted here are stored only in this browser as demo data. They are not verified purchases and are not shared with ShopKart.</p>
      <div class="reviews-summary">
        <div class="reviews-average"><strong>${average}</strong><span>${reviews.length ? '★ local demo average' : 'No local ratings yet'}</span><small>${reviews.length} local demo ${reviews.length === 1 ? 'review' : 'reviews'}</small></div>
        <div class="reviews-breakdown" aria-label="Local demo review rating breakdown">${breakdown}</div>
      </div>
      ${catalogRating}${catalogueCount}
      ${store.error ? `<p class="review-storage-warning" role="status">${esc(store.error)}</p>` : ''}
      <h3>Customer reviews</h3>${reviewList}
      <form class="product-review-form" data-product-review-form data-review-product="${esc(p.id)}">
        <h3>Write a Review</h3>
        <p class="reviews-form-note">Your review will be labelled as a local demo submission.</p>
        <label>Display name<input name="reviewer" type="text" maxlength="80" autocomplete="name" required></label>
        <fieldset class="review-rating-field"><legend>Your rating</legend><div>${[1, 2, 3, 4, 5].map(stars => `<label><input type="radio" name="rating" value="${stars}" required><span>${stars}★</span></label>`).join('')}</div></fieldset>
        <label>Your review<textarea name="reviewText" rows="4" minlength="10" maxlength="1000" required></textarea></label>
        <p class="product-review-status" aria-live="polite">${esc(successMessage)}</p>
        <button type="submit" class="primary">Submit Review</button>
      </form>
    </section>`;
  }

  function saveProductReview(form) {
    const status = form.querySelector('.product-review-status');
    if (!form.reportValidity()) return;
    const productId = form.dataset.reviewProduct;
    const reviewer = String(new FormData(form).get('reviewer') || '').trim();
    const rating = Number(new FormData(form).get('rating'));
    const text = String(new FormData(form).get('reviewText') || '').trim();
    if (!reviewer || !Number.isInteger(rating) || rating < 1 || rating > 5 || text.length < 10) {
      status.textContent = 'Enter a display name, choose a 1–5 star rating, and write at least 10 characters.';
      return;
    }
    const store = readReviewStore();
    if (store.error) {
      status.textContent = store.error;
      return;
    }
    const selectedProduct = product(productId);
    if (!selectedProduct) {
      status.textContent = 'This product is no longer available, so the review could not be saved.';
      return;
    }
    const review = { productId, reviewer, rating, text, date: new Date().toISOString() };
    try {
      localStorage.setItem(reviewStorageKey, JSON.stringify([...store.reviews, review]));
    } catch (error) {
      console.warn('Local demo review could not be saved.', error);
      status.textContent = 'Your review could not be saved in this browser. Check browser storage settings and try again.';
      return;
    }
    const section = form.closest('[data-product-reviews]');
    if (section) section.outerHTML = productReviewsHtml(selectedProduct, 'Review saved locally in this browser. It is not a verified purchase.');
  }

  function productRecommendationsHtml(p) {
    return recommendationSectionHtml(p);
  }

  function homeWeatherHtml() {
    return `<section class="weather-widget" id="weatherWidget" aria-labelledby="weatherHeading">
      <div class="weather-card-main">
        <div class="weather-top-row">
          <div class="weather-current">
            <span class="weather-icon" id="weatherIcon" aria-hidden="true">☁</span>
            <div class="weather-current-copy">
              <header class="weather-card-heading">
                <div class="weather-place">
                  <p class="feature-eyebrow">LIVE LOCAL WEATHER <span aria-hidden="true">•</span> OPEN-METEO</p>
                  <div class="weather-current-line"><h2 id="weatherHeading">Choose a city</h2><strong id="weatherTemperature">—</strong><span id="weatherCondition">Weather unavailable</span></div>
                  <p id="weatherAddress" class="weather-address">Current conditions from Open-Meteo</p>
                </div>
              </header>
              <p id="weatherStatus" aria-live="polite">Choose a city or use your current location to load live weather.</p>
            </div>
          </div>
          <div class="weather-details">
            <div class="weather-stats" aria-label="Current conditions">
              <div><span class="weather-stat-icon" aria-hidden="true">↗</span><span>Feels like</span><strong id="weatherFeelsLike">—</strong></div>
              <div><span class="weather-stat-icon" aria-hidden="true">◌</span><span>Humidity</span><strong id="weatherHumidity">—</strong></div>
              <div><span class="weather-stat-icon" aria-hidden="true">⌁</span><span>Wind</span><strong id="weatherWind">—</strong></div>
            </div>
            <div class="weather-forecast"><span class="weather-stat-icon" aria-hidden="true">☼</span><div><b>Today's forecast</b><span id="weatherForecast">Forecast unavailable</span></div></div>
          </div>
          <div class="weather-actions">
            <button type="button" class="weather-location-button" id="weatherLocation">Use My Current Location</button>
            <button type="button" id="weatherRefresh" aria-label="Refresh weather" title="Refresh weather" disabled>↻</button>
          </div>
        </div>
        <div class="weather-bottom-row">
          <div class="weather-city-picker">
            <label for="weatherCity">Check Weather in Another City</label>
            <div class="weather-city-search"><input id="weatherCity" type="search" placeholder="Search any city" autocomplete="off" aria-controls="weatherCitySuggestions" aria-expanded="false">
              <div class="weather-city-suggestions" id="weatherCitySuggestions" role="listbox" aria-label="City suggestions" hidden></div>
            </div>
            <p id="weatherCityStatus" aria-live="polite"></p>
          </div>
          <small id="weatherUpdated" class="weather-updated">Not updated yet</small>
        </div>
      </div>
    </section>`;
  }

  function fashionExperienceHtml() {
    const active = location.hash.startsWith('#/fashion/') ? decodeURIComponent(location.hash.slice('#/fashion/'.length)) : '';
    return `<section class="fashion-experience" aria-label="Fashion subsections">${fashionSections.map(([group, entries]) => `
      <div class="fashion-section-group"><h2>${esc(group)}</h2><nav aria-label="${esc(group)} categories">
        ${entries.map(([slug, title]) => `<a href="#/fashion/${slug}" class="${active === slug ? 'active' : ''}" ${active === slug ? 'aria-current="page"' : ''}>${esc(title)}</a>`).join('')}
      </nav></div>`).join('')}</section>`;
  }

  function womenKurtasPage(item) {
    const listedCount = item ? 1 : 0;
    const priceMax = item ? Number(item.price) : 1199;
    const card = item
      ? fashionProductCard(item, 'A beautiful purple embroidered kurta set with matching bottoms, featuring elegant traditional detailing.')
      : '<div class="feature-empty">No products available in this category.</div>';
    return `<main class="fashion-subsection-page women-kurtas-page" id="womenKurtasPage">
      <div class="fashion-subsection-shell">
        <nav class="fashion-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>›</span><a href="#/category/fashion">Fashion</a><span>›</span><span aria-current="page">Women's Kurtas</span></nav>
        <header class="women-kurtas-heading"><p class="feature-eyebrow">SHOP BY SUBSECTION</p><h1>Women's Kurtas</h1><p>Shop the kurta set currently listed in this category.</p></header>
        <section class="women-kurtas-promo" aria-labelledby="womenKurtasPromoTitle">
          <img src="assets/promo-kurta-sets.jpg" alt="Woman wearing a pink embroidered kurta set" width="1200" height="520" fetchpriority="high">
          <div class="women-kurtas-promo-copy"><small>GRWM <span aria-hidden="true">•</span> MYSHOPKART</small><h2 id="womenKurtasPromoTitle">Kurtas Sets</h2><p class="women-kurtas-offer">Minimum 75% Off</p><p>Hurry, stocks dropping!</p><button type="button" data-kurta-scroll>Explore Now <span aria-hidden="true">→</span></button></div>
        </section>
        <div class="women-kurtas-layout">
          <aside class="women-kurtas-filter-panel" aria-label="Women's Kurtas filters">
            <header><h2>Filters</h2><button type="button" data-kurta-clear>Clear all</button></header>
            <details open><summary>Category</summary><label class="women-kurtas-filter-option"><input type="checkbox" data-kurta-filter="category" value="women-kurtas" checked><span>Women's Kurtas</span><small>${listedCount}</small></label></details>
            <details open><summary>Type</summary><label class="women-kurtas-filter-option"><input type="checkbox" data-kurta-filter="type" value="kurta-set" checked><span>Kurta set</span><small>${listedCount}</small></label></details>
            <details><summary>Occasion</summary><p class="women-kurtas-filter-note">Not specified in the catalogue.</p></details>
            <details><summary>Fabric</summary><p class="women-kurtas-filter-note">Not specified in the catalogue.</p></details>
            <details open><summary>Colour</summary><label class="women-kurtas-filter-option"><input type="checkbox" data-kurta-filter="colour" value="purple" checked><span>Purple</span><small>${listedCount}</small></label></details>
            <details><summary>Brand</summary><p class="women-kurtas-filter-note">No brand specified.</p></details>
            <details><summary>Size</summary><p class="women-kurtas-filter-note">SKU-verified size data is not available.</p></details>
            <details open><summary>Price Range</summary><label class="women-kurtas-price-label" for="womenKurtaPrice">Up to <span id="womenKurtaPriceLabel">₹${priceMax.toLocaleString('en-IN')}</span></label><input id="womenKurtaPrice" type="range" min="0" max="${priceMax || 1199}" value="${priceMax}" aria-label="Maximum price"></details>
            <details><summary>Customer Ratings</summary><label class="women-kurtas-filter-option"><input type="checkbox" data-kurta-filter="rating" value="no-verified-rating" checked><span>No verified rating</span><small>${listedCount}</small></label></details>
            <details><summary>Discount</summary><p class="women-kurtas-filter-note">No verified discount information is available.</p></details>
            <details><summary>Availability</summary><p class="women-kurtas-filter-note">Availability is not verified.</p></details>
          </aside>
          <section class="women-kurtas-results" id="womenKurtasListing" aria-label="Women's Kurtas products">
            <div class="women-kurtas-results-toolbar">
              <div><h2>Women's Kurtas</h2><p id="womenKurtaResultCount" aria-live="polite">Showing ${listedCount} ${listedCount === 1 ? 'product' : 'products'}</p></div>
              <label for="womenKurtaSort">Sort by<select id="womenKurtaSort"><option value="popularity">Popularity</option><option value="price-low">Price – Low to High</option><option value="price-high">Price – High to Low</option><option value="newest">Newest First</option><option value="discount" disabled title="Discount sorting is unavailable because no verified discount data is listed.">Discount</option></select></label>
            </div>
            <p class="women-kurtas-sort-note">Only one product is listed; sorting does not change its position. Discount data is not verified.</p>
            <div class="women-kurtas-search"><label for="fashionSearch">Search this category</label><input id="fashionSearch" type="search" placeholder="Search Women's Kurtas" autocomplete="off"></div>
            <div class="fashion-subsection-products" id="fashionSubsectionProducts" data-subcategory="women-kurtas">${card}</div>
            <div class="women-kurtas-empty" id="womenKurtasEmpty" role="status" hidden>No products match the selected filters.</div>
          </section>
        </div>
      </div>
    </main>`;
  }

  function applyWomenKurtaFilters() {
    const page = document.querySelector('#womenKurtasPage');
    if (!page) return;
    const item = fashionProducts.find(p => p.subcategory === 'women-kurtas');
    const checked = key => page.querySelector(`[data-kurta-filter="${key}"]`)?.checked !== false;
    const query = String(page.querySelector('#fashionSearch')?.value || '').trim().toLowerCase();
    const maxPrice = Number(page.querySelector('#womenKurtaPrice')?.value || 0);
    const productText = item ? `${productTitle(item)} ${item.brand || ''} ${item.desc || ''}`.toLowerCase() : '';
    const matches = Boolean(item
      && item.category === 'fashion'
      && item.subcategory === 'women-kurtas'
      && checked('category')
      && checked('type') && /\bkurta set\b/i.test(productTitle(item))
      && checked('colour') && /purple/i.test(`${productTitle(item)} ${item.desc || ''}`)
      && checked('rating') && !item.rating
      && Number(item.price) <= maxPrice
      && (!query || productText.includes(query)));
    const card = page.querySelector('#fashionSubsectionProducts .fashion-product-card');
    if (card) card.style.display = matches ? '' : 'none';
    const empty = page.querySelector('#womenKurtasEmpty');
    if (empty) empty.hidden = matches;
    const count = page.querySelector('#womenKurtaResultCount');
    if (count) count.textContent = `Showing ${matches ? 1 : 0} ${matches ? 'product' : 'products'}`;
    const priceLabel = page.querySelector('#womenKurtaPriceLabel');
    if (priceLabel) priceLabel.textContent = `₹${maxPrice.toLocaleString('en-IN')}`;
  }

  function renderFashionSubsection(slug, name) {
    const aliases = { 'women-kurta': 'women-kurtas' };
    const key = aliases[slug] || slug;
    const subsection = fashionSections.flatMap(([, entries]) => entries).find(([id]) => id === key);
    const item = fashionProducts.find(p => p.subcategory === key);
    const title = subsection ? subsection[1] : name;
    if (key === 'women-kurtas') return shell(womenKurtasPage(item), true);
    const content = `<main class="fashion-subsection-page"><div class="fashion-subsection-shell">
      <nav class="fashion-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>›</span><a href="#/category/fashion">Fashion</a><span>›</span><span>${esc(title)}</span></nav>
      <header class="fashion-subsection-heading"><p class="feature-eyebrow">SHOP BY SUBSECTION</p><h1>${esc(title)}</h1>
        <p>Products shown here are limited to this subsection.</p></header>
      ${fashionExperienceHtml()}
      <section class="fashion-category-results" aria-live="polite">
        <div class="fashion-category-tools"><label for="fashionSearch">Search this subsection</label><input id="fashionSearch" type="search" placeholder="Search ${esc(title.toLowerCase())}" autocomplete="off"></div>
        <div class="fashion-subsection-products" id="fashionSubsectionProducts" data-subcategory="${esc(key)}">${item ? fashionProductCard(item) : '<div class="feature-empty">No products available in this category</div>'}</div>
      </section>
    </div></main>`;
    return shell(content, true);
  }

  function fashionProductCard(p, description = p.desc) {
    return `<article class="fashion-product-card" data-fashion-product="${esc(p.id)}" data-fashion-subcategory="${esc(p.subcategory)}">
      <a class="fashion-product-image" href="#/product/${encodeURIComponent(p.id)}"><img src="${esc(p.image)}" alt="${esc(productTitle(p))}" loading="lazy"></a>
      <div class="fashion-product-info">${p.brand ? `<p class="feature-eyebrow">${esc(p.brand)}</p>` : ''}<h2><a href="#/product/${encodeURIComponent(p.id)}">${esc(productTitle(p))}</a></h2>
        <p class="fashion-product-description">${esc(description || '')}</p><div class="fashion-product-meta"><strong>${money(p.price)}</strong><span>${p.rating ? `★ ${esc(p.rating)}` : 'No verified rating'}</span></div>
        <div class="fashion-product-actions"><a class="secondary" href="#/product/${encodeURIComponent(p.id)}">View Details</a><button type="button" data-compare="${esc(p.id)}">Compare</button>${p.id === 'fashion-w-kurtas' ? `<a class="primary" href="#/product/${encodeURIComponent(p.id)}">Choose Size</a>` : `<button type="button" class="primary" data-feature-add="${esc(p.id)}">Add to Cart</button>`}</div>
      </div></article>`;
  }

  function smartSearchPage(query) {
    const q = String(query || '').trim().toLowerCase();
    const products = typeof allCatalogProducts === 'function' ? allCatalogProducts() : catalog();
    const matches = products.filter(p => `${productTitle(p)} ${p.brand || ''} ${p.category || ''} ${p.subcategory || ''} ${p.desc || ''}`.toLowerCase().includes(q));
    return shell(`<main class="container search-results"><div class="page-head"><h1>Search results for “${esc(query || '')}”</h1></div>
      ${matches.length ? `<div class="product-grid">${matches.map(p => featureProductCard(p)).join('')}</div>` : '<div class="empty"><h2>No matches found</h2><p>Try another product, brand or category.</p></div>'}
    </main>`);
  }

  function festiveComboCard(combo) {
    return `<article class="festive-combo-card">
      <div class="festive-combo-image"><img src="${esc(combo.image)}" alt="${esc(combo.imageAlt)}" width="960" height="560" loading="lazy" decoding="async"><span class="festive-card-badge">FESTIVE BOGO</span></div>
      <div class="festive-combo-info"><h3>${esc(combo.name)}</h3><p>${esc(combo.desc)}</p>
        <div class="festive-product-chips" aria-label="Products included">${combo.products.map(item => `<span>${esc(item)}</span>`).join('')}</div>
        <div class="festive-combo-offer">${esc(combo.offerLabel)} <span aria-hidden="true">•</span> 2 combos in each set</div>
        <div class="festive-combo-price"><s>₹${Number(combo.old).toLocaleString('en-IN')}</s><strong>₹${Number(combo.price).toLocaleString('en-IN')}</strong><small>per BOGO set</small></div>
        <button type="button" class="festive-add-button" data-feature-add="${esc(combo.id)}">Add Combo</button>
      </div>
    </article>`;
  }

  function festiveComboGrid() {
    return `<div class="festive-combo-grid">${festiveCombos.map(festiveComboCard).join('')}</div>`;
  }

  function homeFestiveHtml() {
    return `<section class="festive-sale-panel" id="festiveSale">
      <header class="festive-section-heading">
        <div><p class="festive-kicker">FOR YOU • CHRISTMAS &amp; NEW YEAR SALE</p><h2>Buy 1 Combo, Get 1 Free</h2>
        <p>Celebrate the festive season with exciting combo offers. Choose your favourite combo and get another combo absolutely free!</p></div>
        <a class="festive-view-all" href="#/festive-combos">View All Combos</a>
      </header>
      <aside class="festive-hero">
        <div class="festive-hero-copy"><span class="festive-hero-kicker">NEW YEAR SPECIAL</span><h3>Double the Joy. Pay for 1 Combo, Take 2 Home.</h3>
          <p>Enjoy our special festive BOGO offer on selected combos. Limited-time celebration offers!</p>
          <small>Offer applies to eligible combo products. Delivery and payment conditions are displayed at checkout.</small>
        </div>
        <div class="festive-hero-bogo" aria-label="Buy one, get one free"><span>BUY 1</span><span>GET 1</span><strong>FREE</strong></div>
      </aside>
      <p class="festive-pricing-note">Illustrative demo pricing. Each quantity is one BOGO set: two eligible combos for the listed price.</p>
      ${festiveComboGrid()}
    </section>`;
  }

  function festiveCollectionHtml() {
    return `<main class="festive-collection-page">
      <a class="festive-back-link" href="#/">← Back to Homepage</a>
      <header class="festive-section-heading">
        <div><p class="festive-kicker">FOR YOU • CHRISTMAS &amp; NEW YEAR SALE</p><h1>Buy 1 Combo, Get 1 Free</h1>
        <p>Choose your celebration favourites. Every listed price is for two eligible combos in one BOGO set.</p></div>
      </header>
      <p class="festive-pricing-note">Illustrative demo pricing. Delivery and payment conditions are displayed at checkout.</p>
      ${festiveComboGrid()}
    </main>`;
  }

  function priceAlertBlock(p) {
    return `<section class="price-alert feature-panel" data-price-alert="${esc(p.id)}">
      <h3>Notify Me When Price Drops</h3><p>Demo feature: alerts are not connected and no notification will be sent.</p>
      <form><label>Email address<input name="email" type="email" placeholder="you@example.com" required></label><button type="submit">Request Price Alert</button></form>
      <small class="price-alert-status" aria-live="polite"></small></section>`;
  }

  function noteRecent(id) {
    try {
      const recent = JSON.parse(localStorage.getItem('sk-recent') || '[]').filter(x => x !== id);
      recent.unshift(id);
      localStorage.setItem('sk-recent', JSON.stringify(recent.slice(0, 12)));
    } catch (error) {
      console.warn('Recently viewed products could not be saved.', error);
    }
  }

  function weatherCondition(code) {
    const value = Number(code);
    if (value === 0) return { text: 'Clear sky', icon: '☀', group: 'sunny' };
    if (value === 1 || value === 2) return { text: 'Partly cloudy', icon: '⛅', group: 'sunny' };
    if (value === 3) return { text: 'Overcast', icon: '☁', group: 'cloudy' };
    if (value === 45 || value === 48) return { text: 'Foggy', icon: '🌫', group: 'cloudy' };
    if (value >= 51 && value <= 67 || value >= 80 && value <= 82) return { text: 'Rain or showers', icon: '🌧', group: 'rainy' };
    if (value >= 71 && value <= 77 || value === 85 || value === 86) return { text: 'Snow', icon: '❄', group: 'cold' };
    if (value >= 95 && value <= 99) return { text: 'Thunderstorms', icon: '⛈', group: 'rainy' };
    return { text: 'Conditions unavailable', icon: '☁', group: 'cloudy' };
  }

  async function readWeatherResponse(response, source) {
    if (!response.ok) {
      throw new Error(`${source} request failed (HTTP ${response.status}).`);
    }
    let data;
    try {
      data = await response.json();
    } catch (error) {
      console.error(`${source} returned invalid JSON.`, error);
      throw new Error(`${source} returned an invalid response.`);
    }
    return data;
  }

  function normalizeWeatherCities(results) {
    return results.map(item => ({
      name: String(item.name || ''),
      admin1: String(item.admin1 || ''),
      country: String(item.country || ''),
      countryCode: String(item.countryCode || item.country_code || '').toUpperCase(),
      latitude: item.latitude,
      longitude: item.longitude
    })).filter(item => item.name && Number.isFinite(Number(item.latitude)) && Number.isFinite(Number(item.longitude)));
  }

  async function geocodeWeatherCity(name, countryCode, signal) {
    const params = new URLSearchParams({ name, count: '5', language: 'en', format: 'json' });
    if (countryCode) params.set('countryCode', countryCode);
    try {
      const response = await fetch(`/api/weather/cities?${params}`, { signal });
      const cities = await readWeatherResponse(response, 'Weather service city search');
      if (!Array.isArray(cities)) throw new Error('Weather service city search returned an unexpected response.');
      if (cities.length) return cities;
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      console.warn('Weather service city search failed; trying Open-Meteo directly.', error);
    }

    try {
      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`, { signal });
      const data = await readWeatherResponse(response, 'Open-Meteo city search');
      if (data.results != null && !Array.isArray(data.results)) {
        throw new Error('Open-Meteo city search returned an unexpected response.');
      }
      return normalizeWeatherCities(data.results || []);
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      console.error('Open-Meteo city search failed.', error);
      throw new Error('City search is unavailable. Try again.');
    }
  }

  async function reverseGeocodeWeatherLocation(lat, lon, signal) {
    const params = new URLSearchParams({
      format: 'jsonv2',
      lat: String(lat),
      lon: String(lon),
      zoom: '10',
      addressdetails: '1'
    });
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params}`, {
      headers: { 'Accept-Language': 'en' },
      signal
    });
    const data = await readWeatherResponse(response, 'Location lookup');
    const address = data.address || {};
    return {
      city: address.city || address.town || address.village || address.municipality || address.county || '',
      state: address.state || address.state_district || '',
      country: address.country || ''
    };
  }

  async function requestLiveWeather(payload, signal) {
    try {
      const response = await fetch('/api/weather', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal
      });
      const data = await readWeatherResponse(response, 'Weather service');
      if (data.temperature == null || !Number.isFinite(Number(data.temperature)) || data.code == null) {
        throw new Error('The weather service returned incomplete current conditions.');
      }
      return data;
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      console.warn('Weather service request failed; trying Open-Meteo directly.', error);
    }

    let lat = Number(payload.lat);
    let lon = Number(payload.lon);
    let place = {
      city: String(payload.city || ''),
      state: String(payload.state || ''),
      country: String(payload.country || '')
    };
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      if (!place.city) throw new Error('Choose a city or share your location to load live weather.');
      const matches = await geocodeWeatherCity(place.city, payload.countryCode, signal);
      const match = matches.find(city => city.name.toLowerCase() === place.city.toLowerCase()) || matches[0];
      if (!match) throw new Error(`No results found for ${place.city}. Try another city.`);
      lat = Number(match.latitude);
      lon = Number(match.longitude);
      place = { city: match.name, state: match.admin1 || place.state, country: match.country || place.country };
    }
    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      throw new Error('The selected location has invalid coordinates.');
    }

    const forecastParams = new URLSearchParams({
      latitude: String(lat),
      longitude: String(lon),
      current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min',
      forecast_days: '1',
      timezone: 'auto'
    });
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${forecastParams}`, { signal });
    const forecast = await readWeatherResponse(response, 'Open-Meteo forecast');
    const current = forecast.current;
    const daily = forecast.daily;
    if (!current || current.temperature_2m == null || current.weather_code == null ||
        !daily || !Array.isArray(daily.temperature_2m_min) || !Array.isArray(daily.temperature_2m_max) ||
        !Array.isArray(daily.weather_code)) {
      throw new Error('Open-Meteo returned incomplete weather conditions or forecast data.');
    }

    if (!place.city || !place.state) {
      try {
        const address = await reverseGeocodeWeatherLocation(lat, lon, signal);
        place = {
          city: place.city || address.city,
          state: place.state || address.state,
          country: place.country || address.country
        };
      } catch (error) {
        if (error.name === 'AbortError') throw error;
        console.error('Could not reverse-geocode the selected coordinates.', error);
      }
    }

    return {
      source: 'Open-Meteo',
      ...place,
      temperature: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      latitude: lat,
      longitude: lon,
      code: current.weather_code,
      high: daily.temperature_2m_max[0],
      low: daily.temperature_2m_min[0],
      dailyCode: daily.weather_code[0]
    };
  }

  function displayWeatherUnavailable(message) {
    const status = document.querySelector('#weatherStatus');
    if (!status) return;
    status.textContent = message;
    status.classList.remove('weather-loading');
    status.classList.add('weather-error');
    document.querySelector('#weatherTemperature').textContent = '—';
    document.querySelector('#weatherFeelsLike').textContent = '—';
    document.querySelector('#weatherHumidity').textContent = '—';
    document.querySelector('#weatherWind').textContent = '—';
    document.querySelector('#weatherCondition').textContent = 'Weather unavailable';
    document.querySelector('#weatherForecast').textContent = 'Forecast unavailable';
    document.querySelector('#weatherUpdated').textContent = 'Not updated';
    document.querySelector('#weatherIcon').textContent = '☁';
    document.querySelector('#weatherRefresh').disabled = !lastWeatherRequest;
  }

  function saveWeatherLocation(payload, data) {
    const selected = {
      city: String(payload.city || data.city || '').trim(),
      state: String(payload.state || data.state || '').trim(),
      country: payload.country || data.country || '',
      countryCode: String(payload.countryCode || data.countryCode || '').toUpperCase(),
      latitude: Number(payload.lat ?? data.latitude),
      longitude: Number(payload.lon ?? data.longitude)
    };
    if (!selected.city) return;
    try { localStorage.setItem('sk-weather-location', JSON.stringify(selected)); }
    catch (error) { console.warn('Weather location could not be saved.', error); }
    const cityInput = document.querySelector('#weatherCity');
    if (cityInput) cityInput.value = selected.city;
  }

  async function loadWeather(payload, saveLocation) {
    const status = document.querySelector('#weatherStatus');
    if (!status) return;
    if (weatherRequestController) weatherRequestController.abort();
    const controller = new AbortController();
    weatherRequestController = controller;
    lastWeatherRequest = payload;
    status.textContent = 'Loading live weather…';
    status.classList.add('weather-loading');
    status.classList.remove('weather-error');
    document.querySelector('#weatherTemperature').textContent = 'Loading…';
    document.querySelector('#weatherFeelsLike').textContent = 'Loading…';
    document.querySelector('#weatherHumidity').textContent = 'Loading…';
    document.querySelector('#weatherWind').textContent = 'Loading…';
    document.querySelector('#weatherCondition').textContent = 'Checking conditions…';
    document.querySelector('#weatherForecast').textContent = 'Loading today’s forecast…';
    document.querySelector('#weatherRefresh').disabled = true;
    try {
      const data = await requestLiveWeather(payload, controller.signal);
      if (data.temperature == null || !Number.isFinite(Number(data.temperature)) || data.code == null) {
        throw new Error('The weather service returned incomplete current conditions.');
      }
      const condition = weatherCondition(data.code);
      document.querySelector('#weatherHeading').textContent = [data.city, data.state].filter(Boolean).join(', ') || 'Weather near you';
      document.querySelector('#weatherAddress').textContent = data.country || 'Live local conditions';
      document.querySelector('#weatherIcon').textContent = condition.icon;
      status.textContent = `Live weather from ${data.source || 'Open-Meteo'}`;
      document.querySelector('#weatherTemperature').textContent = `${Number(data.temperature)}°C`;
      document.querySelector('#weatherFeelsLike').textContent = data.feelsLike == null ? 'Unavailable' : `${Number(data.feelsLike)}°C`;
      document.querySelector('#weatherHumidity').textContent = data.humidity == null ? 'Unavailable' : `${Number(data.humidity)}%`;
      document.querySelector('#weatherWind').textContent = data.windSpeed == null ? 'Unavailable' : `${Number(data.windSpeed)} km/h`;
      document.querySelector('#weatherCondition').textContent = condition.text;
      const forecast = data.low != null && data.high != null && data.dailyCode != null
        ? `${Number(data.low)}°–${Number(data.high)}°C · ${weatherCondition(data.dailyCode).text}`
        : 'Today’s forecast unavailable';
      document.querySelector('#weatherForecast').textContent = forecast;
      document.querySelector('#weatherUpdated').textContent = `Updated ${new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
      document.querySelector('#weatherRefresh').disabled = false;
      if (!data.city && !data.state) {
        document.querySelector('#weatherAddress').textContent = 'Weather is shown for your coordinates; city lookup is unavailable.';
      }
      if (saveLocation) saveWeatherLocation(payload, data);
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Unable to load live weather.', error);
        displayWeatherUnavailable(`${error.message || 'Live weather is unavailable right now.'} You can retry or select another city.`);
      }
    } finally {
      if (weatherRequestController === controller) status.classList.remove('weather-loading');
    }
  }

  function renderWeatherCitySuggestions(cities) {
    const input = document.querySelector('#weatherCity');
    const suggestions = document.querySelector('#weatherCitySuggestions');
    if (!input || !suggestions) return;
    suggestions.innerHTML = cities.map(city => {
      const label = [city.name, city.admin1, city.country].filter(Boolean).join(', ');
      return `<button type="button" role="option" aria-selected="false" data-weather-city="${esc(city.name)}" data-admin="${esc(city.admin1 || '')}" data-country="${esc(city.country || '')}" data-country-code="${esc(city.countryCode || '')}" data-lat="${esc(city.latitude ?? '')}" data-lon="${esc(city.longitude ?? '')}">${esc(label)}</button>`;
    }).join('');
    suggestions.hidden = cities.length === 0;
    input.setAttribute('aria-expanded', String(cities.length > 0));
  }

  function matchingPopularCities(query) {
    const normalized = query.trim().toLowerCase();
    return popularWeatherCities.filter(city => !normalized || city.toLowerCase().includes(normalized))
      .map(name => ({ name, country: 'India', countryCode: 'IN' }));
  }

  async function searchWeatherCities() {
    const input = document.querySelector('#weatherCity');
    const status = document.querySelector('#weatherCityStatus');
    if (!input) return;
    const name = input.value.trim();
    const popular = matchingPopularCities(name);
    if (name.length < 2) {
      renderWeatherCitySuggestions(popular);
      if (status) status.textContent = name ? 'Type at least two characters to search all cities.' : '';
      return;
    }
    if (citySearchController) citySearchController.abort();
    citySearchController = new AbortController();
    renderWeatherCitySuggestions(popular);
    if (status) status.textContent = 'Searching cities…';
    try {
      const data = await geocodeWeatherCity(name, '', citySearchController.signal);
      if (!data.length) {
        if (!popular.length) {
          renderWeatherCitySuggestions([]);
          if (status) status.textContent = 'No matching cities found. Try another spelling.';
        } else if (status) status.textContent = 'Select a matching city to load its live weather.';
        return;
      }
      const unique = [];
      [...popular, ...data].forEach(city => {
        const duplicate = unique.find(existing => existing.name.toLowerCase() === city.name.toLowerCase() &&
          (!existing.countryCode || !city.countryCode || existing.countryCode.toUpperCase() === city.countryCode.toUpperCase()));
        if (!duplicate) unique.push(city);
        else if (city.latitude != null && city.longitude != null) Object.assign(duplicate, city);
      });
      renderWeatherCitySuggestions(unique);
      if (status) status.textContent = 'Select a city to load its live weather.';
    } catch (error) {
      if (error.name === 'AbortError') return;
      console.error('City suggestions could not be loaded.', error);
      if (!popular.length) renderWeatherCitySuggestions([]);
      if (status) status.textContent = `${error.message || 'City search is unavailable.'} Try again.`;
    }
  }

  async function selectWeatherCity(cityName, countryCode, cityDetails) {
    const status = document.querySelector('#weatherCityStatus');
    const cityInput = document.querySelector('#weatherCity');
    if (cityInput) cityInput.value = cityName;
    if (status) status.textContent = `Loading live weather for ${cityName}…`;
    try {
      let match = cityDetails;
      const hasCoordinates = match && match.latitude !== '' && match.longitude !== '' &&
        match.latitude != null && match.longitude != null &&
        Number.isFinite(Number(match.latitude)) && Number.isFinite(Number(match.longitude));
      if (!hasCoordinates) {
        const data = await geocodeWeatherCity(cityName, countryCode, new AbortController().signal);
        match = data.find(item => item.name.toLowerCase() === cityName.toLowerCase() &&
          (!countryCode || item.countryCode === countryCode)) || data[0];
      }
      if (!match) throw new Error(`Could not find ${cityName}. Try another spelling.`);
      renderWeatherCitySuggestions([]);
      await loadWeather({
        city: match.name, state: match.admin1 || '', country: match.country || '',
        countryCode: match.countryCode || countryCode || '',
        lat: Number(match.latitude), lon: Number(match.longitude)
      }, true);
      if (status) status.textContent = document.querySelector('#weatherStatus')?.classList.contains('weather-error')
        ? 'Weather could not be loaded. Retry or select another city.'
        : `Weather updated for ${cityName}.`;
    } catch (error) {
      console.error(`Could not select the city ${cityName}.`, error);
      if (status) status.textContent = error.message || 'City search is unavailable. Try again.';
    }
  }

  function restoreWeatherLocation() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem('sk-weather-location') || 'null'); }
    catch (error) { console.warn('Saved weather location could not be read.', error); }
    if (!saved || !saved.city) return;
    const input = document.querySelector('#weatherCity');
    if (input) input.value = saved.city;
    const payload = { city: saved.city, state: saved.state, country: saved.country, countryCode: saved.countryCode };
    if (Number.isFinite(saved.latitude) && Number.isFinite(saved.longitude)) {
      payload.lat = saved.latitude;
      payload.lon = saved.longitude;
    }
    loadWeather(payload, false);
  }

  function bindWeather() {
    const widget = document.querySelector('#weatherWidget');
    if (!widget) {
      clearTimeout(citySearchTimer);
      if (citySearchController) citySearchController.abort();
      if (weatherRequestController) weatherRequestController.abort();
      citySearchController = null;
      weatherRequestController = null;
      return;
    }
    if (!document.body.dataset.weatherActionsBound) {
      document.body.dataset.weatherActionsBound = 'true';
      document.addEventListener('click', event => {
        if (!event.target.closest('.weather-city-picker')) renderWeatherCitySuggestions([]);
        const target = event.target.closest('button');
        if (!target) return;
        if (target.id === 'weatherLocation') {
          const status = document.querySelector('#weatherStatus');
          if (!navigator.geolocation) {
            status.textContent = 'Location is not supported by this browser. Search for a city below.';
            status.classList.add('weather-error');
            return;
          }
          status.textContent = 'Requesting location permission…';
          status.classList.remove('weather-error');
          status.classList.add('weather-loading');
          navigator.geolocation.getCurrentPosition(
            pos => loadWeather({ lat: pos.coords.latitude, lon: pos.coords.longitude }, true),
            err => {
              console.error(`Browser location request failed (code ${err.code}).`, err);
              status.classList.remove('weather-loading');
              status.classList.add('weather-error');
              status.textContent = err.code === 1
                ? 'Location access was denied. Search for a city below to see local weather.'
                : err.code === 3
                  ? 'Location request timed out. Try again or search for a city below.'
                  : 'We could not determine your location. Search for a city below.';
            },
            { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 }
          );
        } else if (target.id === 'weatherRefresh') {
          if (lastWeatherRequest) loadWeather(lastWeatherRequest, false);
        } else if (target.matches('.weather-city-suggestions [data-weather-city]')) {
          const city = {
            name: target.dataset.weatherCity, admin1: target.dataset.admin, country: target.dataset.country,
            countryCode: target.dataset.countryCode, latitude: target.dataset.lat, longitude: target.dataset.lon
          };
          selectWeatherCity(city.name, city.countryCode, city);
        }
        if (!target.closest('.weather-city-picker')) renderWeatherCitySuggestions([]);
      });
    }
    if (widget && !widget.dataset.initialized) {
      widget.dataset.initialized = 'true';
      restoreWeatherLocation();
      const input = document.querySelector('#weatherCity');
      input?.addEventListener('focus', () => {
        const query = input.value.trim();
        if (query.length < 2) renderWeatherCitySuggestions(matchingPopularCities(query));
        else searchWeatherCities();
      });
      input?.addEventListener('keydown', event => {
        if (event.key === 'Escape') renderWeatherCitySuggestions([]);
        if (event.key === 'Enter') {
          event.preventDefault();
          const first = document.querySelector('#weatherCitySuggestions [data-weather-city]');
          if (first && first.dataset.weatherCity.toLowerCase() === input.value.trim().toLowerCase()) first.click();
          else if (input.value.trim().length >= 2) selectWeatherCity(input.value.trim(), '');
        }
      });
    }
  }

  function assistantShell() {
    if (document.querySelector('#shopkartAssistant')) return;
    document.body.insertAdjacentHTML('beforeend', `<div class="assistant-root" id="shopkartAssistant">
      <button class="assistant-launcher" id="assistantOpen" type="button" aria-label="Open ShopKart AI shopping assistant" aria-expanded="false"><span aria-hidden="true">✦</span><small>Ask AI</small></button>
      <section class="assistant-panel" id="assistantPanel" aria-label="ShopKart AI chat" aria-hidden="true">
        <header class="assistant-header"><div><b>ShopKart AI</b><small>Your Shopping Buddy · <span id="assistantMode">Checking assistant…</span></small></div>
          <div><button id="assistantClear" type="button" aria-label="Clear chat">Clear Chat</button><button id="assistantClose" type="button" aria-label="Close chat">×</button></div></header>
        <div class="assistant-messages" id="assistantMessages" aria-live="polite"></div>
        <div class="assistant-suggestions" id="assistantSuggestions"></div>
        <form class="assistant-input" id="assistantForm"><label class="visually-hidden" for="assistantQuestion">Ask ShopKart AI</label><input id="assistantQuestion" placeholder="Ask about products, orders or policies…" maxlength="500" required><button type="submit" aria-label="Send message">➤</button></form>
      </section></div>`);
    renderChat();
    checkAssistantStatus();
  }

  function renderChat() {
    const messages = document.querySelector('#assistantMessages');
    const suggestions = document.querySelector('#assistantSuggestions');
    if (!messages || !suggestions) return;
    messages.innerHTML = chat.map(item => `<div class="chat-message ${item.role === 'user' ? 'user' : 'bot'}"><p>${esc(item.text)}</p>${item.action ? `<a class="chat-action-link" href="${esc(item.action.href)}">${esc(item.action.label)}</a>` : ''}${item.products && item.products.length ? `<div class="chat-products">${item.products.map(p => featureProductCard(p, `<a class="secondary" href="#/product/${encodeURIComponent(p.id)}">View Product</a><button type="button" class="primary" data-feature-add="${esc(p.id)}">Add to Cart</button>`)).join('')}</div>` : ''}${item.followups && item.followups.length ? `<div class="chat-followups">${item.followups.map(q => `<button type="button" data-assistant-question="${esc(q)}">${esc(q)}</button>`).join('')}</div>` : ''}</div>`).join('');
    suggestions.innerHTML = chat.length === 1 ? `<p>Try asking</p>${prompts.map(q => `<button type="button" data-assistant-question="${esc(q)}">${esc(q)}</button>`).join('')}` : '';
    messages.scrollTop = messages.scrollHeight;
  }

  async function checkAssistantStatus() {
    try {
      const response = await fetch('/api/assistant/status');
      if (!response.ok) throw new Error('Assistant status is unavailable.');
      const data = await response.json();
      assistantConfigured = Boolean(data.configured);
      assistantStatusReady = true;
      const label = document.querySelector('#assistantMode');
      if (label) label.textContent = assistantConfigured ? 'AI service connected' : 'Demo assistant · catalogue & FAQs';
    } catch (error) {
      const label = document.querySelector('#assistantMode');
      if (label) label.textContent = 'Demo assistant · catalogue & FAQs';
    }
  }

  function demoAnswer(question) {
    const q = question.toLowerCase();
    const all = catalog();
    let matches = [];
    let text = '';
    let followups = ['Would you like to compare any of these?', 'Do you have a budget in mind?'];
    if (/smartphone|mobile|phone/.test(q)) {
      matches = mobileProducts.filter(p => p.subcategory === 'smartphones');
      const under = q.match(/(?:under|below|less than)\s*₹?\s*([\d,]+)/i);
      if (under) matches = matches.filter(p => Number(p.price) <= Number(under[1].replace(/,/g, '')));
      if (/camera/.test(q)) matches.sort((a, b) => (parseInt(b.camera, 10) || 0) - (parseInt(a.camera, 10) || 0));
      else if (/battery/.test(q)) matches.sort((a, b) => (parseInt(b.battery, 10) || 0) - (parseInt(a.battery, 10) || 0));
      text = matches.length
        ? 'Here is the smartphone listing currently in the ShopKart catalogue. It is explicitly marked as a demo with unverified sample data.'
        : 'No smartphone listings currently match your request. The only mobile listing is a demo iPhone 18 Pro Max with unverified sample pricing.';
      followups = ['View the iPhone 18 Pro Max demo listing', 'Recommend a smartphone under ₹20,000.'];
    } else if (/laptop|notebook/.test(q)) {
      matches = all.filter(p => /laptop|notebook/i.test(`${productTitle(p)} ${p.category || ''}`));
      text = matches.length ? 'Here are the laptops currently listed in the ShopKart catalogue.' : 'ShopKart does not currently list laptops in its catalogue, so I can’t make a product recommendation for one yet.';
      followups = ['Recommend a smartphone under ₹20,000.', 'Show today’s best deals'];
    } else if (/gift/.test(q)) {
      const under = q.match(/(?:under|below|less than)\s*₹?\s*([\d,]+)/i);
      matches = all.filter(p => Number(p.price) <= Number(under ? under[1].replace(/,/g, '') : 1000)).slice(0, 5);
      text = 'These catalogue products fit your gift budget. You can open a product to check its details.';
      followups = ['Find another gift under ₹1,000.', 'Show today’s best deals'];
    } else if (/headphone|earbud|battery life|playback/.test(q)) {
      matches = all.filter(p => /headphone|earbud/i.test(productTitle(p))).sort((a, b) => (parseInt((b.desc || '').match(/(\d+)\s*hours?/i)?.[1], 10) || 0) - (parseInt((a.desc || '').match(/(\d+)\s*hours?/i)?.[1], 10) || 0)).slice(0, 4);
      text = 'The catalogue lists playback details for some audio products. The Wireless Noise Cancelling Headphones listing says up to 30 hours; other products may not include battery-life data.';
      followups = ['Show headphones under ₹5,000.', 'Compare the headphones and earbuds'];
    } else if (/car|auto|accessor/.test(q)) {
      text = 'No car or auto-accessory products are currently available in the ShopKart catalogue.';
      followups = ['Browse electronics', 'Ask about a listed product'];
    } else if (/deal|discount|offer|bestseller|trending/.test(q)) {
      matches = all.filter(p => Number(p.old) > Number(p.price)).sort((a, b) => (Number(b.old) - Number(b.price)) / Number(b.old) - (Number(a.old) - Number(a.price)) / Number(a.old)).slice(0, 5);
      text = 'These products have listed catalogue prices and offers. Historical price data and live deal verification are not connected.';
      followups = ['Show trending products', 'Find a gift under ₹1,000'];
    } else if (/track|order status|my order/.test(q)) {
      text = 'Live order tracking is not connected in this demo. You can view the demo order page, but it does not provide carrier tracking.';
      followups = ['Open my orders', 'Help with delivery or returns'];
      return { text, products: [], followups, action: { label: 'View My Orders', href: '#/my-orders' } };
    } else if (/return|refund|delivery|shipping|payment|pay|policy/.test(q)) {
      text = 'ShopKart’s demo does not have configured delivery timelines, return/refund terms, or payment-provider policies. Please contact Customer Care for confirmed policy information. Checkout and payment on this site are demo-only.';
      followups = ['Open Customer Care', 'Help me track my order'];
      return { text, products: [], followups, action: { label: 'Customer Care', href: '#/contact-us' } };
    } else if (/compare|difference/.test(q)) {
      const names = all.filter(p => q.includes(productTitle(p).toLowerCase())).slice(0, 4);
      matches = names.length ? names : mobileProducts.slice(0, 2);
      text = matches.length > 1 ? 'I found these catalogue products. Select Compare on the product cards to see their listed specifications side by side.' : 'Tell me the names of the two products you want to compare.';
      followups = ['View the iPhone 18 Pro Max demo listing', 'Recommend a smartphone under ₹20,000.'];
    } else {
      matches = all.filter(p => `${productTitle(p)} ${p.brand || ''} ${p.category || ''}`.toLowerCase().includes(q)).slice(0, 4);
      text = matches.length ? 'Here are catalogue products related to your question.' : 'I can help with ShopKart product recommendations, catalogue features and demo policies. Try asking about a phone, gift, headphones, car accessories, deals, or your order.';
      followups = ['Recommend a smartphone under ₹20,000.', 'Suggest a gift under ₹1,000.', 'How do returns and refunds work?'];
    }
    return { text, products: matches.slice(0, 5), followups };
  }

  async function answerAssistant(question) {
    chat.push({ role: 'user', text: question });
    chat.push({ role: 'assistant', text: assistantConfigured ? 'Checking the configured AI service…' : 'Looking through the ShopKart catalogue…' });
    renderChat();
    const pending = chat.length - 1;
    try {
      let result;
      if (assistantConfigured && assistantStatusReady) {
        const catalogue = catalog().slice(0, 80).map(p => ({
          id: p.id, name: productTitle(p), brand: p.brand, price: p.price, old: p.old,
          rating: p.rating, category: p.category, description: p.desc, specifications: {
            ram: p.ram, storage: p.storage, camera: p.camera, battery: p.battery, screen: p.screen, network: p.network
          }
        }));
        const response = await fetch('/api/assistant', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: question, products: catalogue })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || 'The AI service could not answer right now.');
        result = { text: data.text || 'The configured assistant returned no answer.', products: demoAnswer(question).products, followups: ['Show related products', 'Ask another question'] };
      } else {
        result = demoAnswer(question);
      }
      chat[pending] = { role: 'assistant', ...result };
    } catch (error) {
      chat[pending] = { role: 'assistant', text: `${error.message || 'The assistant could not answer right now.'} You can still browse ShopKart or try again.`, followups: ['Try again', 'Show today’s best deals'] };
    }
    renderChat();
  }

  function mountAssistant() {
    assistantShell();
  }

  function addCompareButtons() {
    document.querySelectorAll('a[href^="#/product/"]').forEach(link => {
      const id = decodeURIComponent(link.getAttribute('href').split('/').pop().split('?')[0]);
      if (!product(id)) return;
      const card = link.closest('.card, .auto-card, .grocery-card, .trend-card, .edit-card, .listing-card, article');
      if (!card || card.querySelector(`[data-compare="${CSS.escape(id)}"]`)) return;
      const target = card.querySelector('.feature-product-actions, .card-actions, .auto-actions, .grocery-actions, .listing-info, .auto-card-info, .mobile-phone-actions, .mobile-phone-info, .mobile-card-info, .appliance-card-info, .edit-card>div') || card;
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'feature-compare-btn'; button.dataset.compare = id;
      button.textContent = compareIds.includes(id) ? 'Added to Compare' : 'Compare';
      target.appendChild(button);
    });
  }

  function compareTray() {
    let tray = document.querySelector('#compareTray');
    if (!compareIds.length) { tray?.remove(); return; }
    if (!tray) {
      document.body.insertAdjacentHTML('beforeend', '<aside class="compare-tray" id="compareTray"><span id="compareCount"></span><button type="button" id="openCompare">Compare</button><button type="button" id="clearCompare">Clear</button></aside>');
      tray = document.querySelector('#compareTray');
    }
    tray.querySelector('#compareCount').textContent = `${compareIds.length} selected`;
    tray.querySelector('#openCompare').disabled = compareIds.length < 2;
  }

  function compareValue(p, key) {
    if (key === 'price') return `${p.demo ? 'Demo price · ' : ''}${money(p.price)}`;
    if (key === 'discount') return p.demo ? 'Demo discount · unverified' : p.old && Number(p.old) > Number(p.price) ? `${money(p.old)} → ${money(p.price)} (${p.discount || p.off || 'listed offer'})` : 'No previous price listed';
    if (key === 'rating') return p.rating ? `★ ${p.rating}` : 'No verified rating or review count';
    if (key === 'features') return Array.isArray(p.specs) ? p.specs.join(' · ') : p.features || p.desc || 'Not specified in catalogue';
    if (key === 'warranty') return p.warranty || 'Not specified in catalogue';
    return p[key] || 'Not specified in catalogue';
  }

  function openComparison() {
    const items = compareIds.map(product).filter(Boolean);
    if (items.length < 2) return;
    let modal = document.querySelector('#compareModal');
    if (!modal) {
      document.body.insertAdjacentHTML('beforeend', '<div class="compare-modal-backdrop" id="compareModal"><section class="compare-modal" role="dialog" aria-modal="true" aria-labelledby="compareTitle"><header><h2 id="compareTitle">Compare Products</h2><button type="button" id="closeCompare" aria-label="Close">×</button></header><div id="compareTable"></div></section></div>');
      modal = document.querySelector('#compareModal');
    }
    const specs = ['ram', 'storage', 'screen', 'camera', 'battery', 'network', 'os', 'type', 'capacity', 'motor', 'spinSpeed', 'color'];
    const keys = ['price', 'discount', 'rating', ...specs.filter(k => items.some(p => p[k])), 'features', 'warranty'];
    const labels = { price: 'Price', discount: 'Discount / listed price', rating: 'Rating', ram: 'RAM', storage: 'Storage', screen: 'Screen', camera: 'Camera', battery: 'Battery', network: 'Network', os: 'Operating system', type: 'Type', capacity: 'Capacity', motor: 'Motor', spinSpeed: 'Spin speed', color: 'Colour', features: 'Features', warranty: 'Warranty' };
    const rows = keys.map(key => {
      const values = items.map(p => compareValue(p, key));
      const different = new Set(values).size > 1;
      return `<tr><th>${labels[key] || esc(key)}</th>${items.map((p, i) => `<td class="${different ? 'comparison-different' : ''}">${esc(values[i])}</td>`).join('')}</tr>`;
    }).join('');
    document.querySelector('#compareTable').innerHTML = `<table><thead><tr><th>Product</th>${items.map(p => `<th><div class="compare-product"><img src="${esc(imageFor(p))}" alt="${esc(productTitle(p))}"><b>${esc(productTitle(p))}</b><button type="button" data-remove-compare="${esc(p.id)}">Remove</button></div></th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
    modal.classList.add('open');
  }

  function bindPromotionReveal() {
    if (promotionObserver) {
      promotionObserver.disconnect();
      promotionObserver = null;
    }
    const cards = [...document.querySelectorAll('.for-you-page .promo-card')];
    if (!cards.length) return;
    cards.forEach((card, index) => {
      card.classList.add('promo-reveal-ready');
      card.style.setProperty('--promo-delay', `${index * 75}ms`);
    });
    if (!('IntersectionObserver' in window)) {
      cards.forEach(card => card.classList.add('is-visible'));
      return;
    }
    promotionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        promotionObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    cards.forEach(card => promotionObserver.observe(card));
  }

  function bindSmartFeatures() {
    applyTheme();
    addCompareButtons();
    bindPromotionReveal();
    if (!document.body.dataset.smartFeaturesBound) {
      document.body.dataset.smartFeaturesBound = 'true';
      document.addEventListener('click', event => {
        if (!event.target.closest('.drop-wrap')) document.querySelector('#marketDrop')?.classList.remove('open');
        if (event.target.closest('#marketDrop a')) document.querySelector('#marketDrop')?.classList.remove('open');
        if (!event.target.closest('.more-wrap') || event.target.closest('#moreMenu a')) document.querySelector('#moreMenu')?.classList.remove('open');
        const target = event.target.closest('button');
        if (!target) return;
        if (target.id === 'themeToggle') {
          const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
          try { localStorage.setItem('sk-theme', theme); }
          catch (error) { console.warn('Could not save the theme preference.', error); }
          applyTheme();
          document.querySelector('#moreMenu')?.classList.remove('open');
        } else if (target.id === 'assistantOpen') {
          const panel = document.querySelector('#assistantPanel');
          panel.classList.add('open'); panel.setAttribute('aria-hidden', 'false');
          target.setAttribute('aria-expanded', 'true');
          document.querySelector('#assistantQuestion')?.focus();
        } else if (target.id === 'assistantClose') {
          document.querySelector('#assistantPanel')?.classList.remove('open');
          document.querySelector('#assistantPanel')?.setAttribute('aria-hidden', 'true');
          document.querySelector('#assistantOpen')?.setAttribute('aria-expanded', 'false');
        } else if (target.id === 'assistantClear') {
          chat = [{ role: 'assistant', text: welcome }]; renderChat();
        } else if (target.dataset.assistantQuestion) {
          const q = target.dataset.assistantQuestion;
          if (q === 'Open my orders') { location.hash = '#/my-orders'; return; }
          if (q === 'Open Customer Care') { location.hash = '#/contact-us'; return; }
          answerAssistant(q);
        } else if (target.id === 'openCompare') openComparison();
        else if (target.id === 'clearCompare') { compareIds.splice(0); compareTray(); addCompareButtons(); }
        else if (target.id === 'closeCompare') document.querySelector('#compareModal')?.classList.remove('open');
        else if (target.dataset.removeCompare) {
          const i = compareIds.indexOf(target.dataset.removeCompare);
          if (i >= 0) compareIds.splice(i, 1);
          compareTray(); addCompareButtons();
          if (compareIds.length < 2) document.querySelector('#compareModal')?.classList.remove('open');
          else openComparison();
        } else if (target.hasAttribute('data-kurta-scroll')) {
          const listing = document.querySelector('#womenKurtasListing');
          listing?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        } else if (target.hasAttribute('data-kurta-clear')) {
          const page = document.querySelector('#womenKurtasPage');
          page?.querySelectorAll('[data-kurta-filter]').forEach(input => { input.checked = true; });
          const price = page?.querySelector('#womenKurtaPrice');
          if (price) price.value = price.max;
          const search = page?.querySelector('#fashionSearch');
          if (search) search.value = '';
          const sort = page?.querySelector('#womenKurtaSort');
          if (sort) sort.value = 'popularity';
          applyWomenKurtaFilters();
        } else if (target.dataset.compare) {
          const p = product(target.dataset.compare);
          if (!p) return;
          if (compareIds.includes(p.id)) compareIds.splice(compareIds.indexOf(p.id), 1);
          else if (compareIds.length >= 4) { toast('Compare up to four products. Remove one to add another.'); return; }
          else if (compareIds.length && (product(compareIds[0]).subcategory || product(compareIds[0]).category) !== (p.subcategory || p.category)) { toast('Choose products from the same category to compare.'); return; }
          else compareIds.push(p.id);
          compareTray(); addCompareButtons();
        } else if (target.dataset.featureAdd) {
          if (typeof addCart === 'function') addCart(target.dataset.featureAdd);
        } else if (target.matches('[data-fashion-search]')) {
          const id = target.dataset.fashionSearch;
          location.hash = `#/fashion/${id}`;
        }
      });
      document.addEventListener('submit', event => {
        if (event.target.id === 'assistantForm') {
          event.preventDefault();
          const input = document.querySelector('#assistantQuestion');
          const question = input.value.trim();
          if (!question) return;
          input.value = '';
          answerAssistant(question);
        } else if (event.target.matches('[data-product-review-form]')) {
          event.preventDefault();
          saveProductReview(event.target);
        } else if (event.target.id === 'fashionSearchForm') {
          event.preventDefault();
          const query = document.querySelector('#fashionSearch').value.trim().toLowerCase();
          const list = document.querySelector('#fashionSubsectionProducts');
          const item = fashionProducts.find(p => p.subcategory === list.dataset.subcategory);
          const found = item && `${productTitle(item)} ${item.brand} ${item.desc}`.toLowerCase().includes(query);
          list.innerHTML = found ? fashionProductCard(item) : '<div class="feature-empty">No products available in this category</div>';
          addCompareButtons();
        }
        else if (event.target.matches('[data-price-alert] form')) {
          event.preventDefault();
          const form = event.target, status = form.parentElement.querySelector('.price-alert-status');
          const email = new FormData(form).get('email');
          status.textContent = 'Submitting demo request…';
          fetch('/api/price-alert', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, productId: form.closest('[data-price-alert]').dataset.priceAlert })
          }).then(async response => {
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.error || 'Unable to submit the request.');
            status.textContent = data.message || 'Price alerts are not connected. Nothing was sent.';
          }).catch(error => { status.textContent = error.message || 'Unable to submit the request.'; });
        }
      });
      document.addEventListener('input', event => {
        if (event.target.id === 'fashionSearch') {
          const query = event.target.value.trim().toLowerCase();
          const list = document.querySelector('#fashionSubsectionProducts');
          if (!list) return;
          if (list.dataset.subcategory === 'women-kurtas') {
            applyWomenKurtaFilters();
            return;
          }
          const item = fashionProducts.find(p => p.subcategory === list.dataset.subcategory);
          const found = item && `${productTitle(item)} ${item.brand} ${item.desc}`.toLowerCase().includes(query);
          list.innerHTML = found ? fashionProductCard(item) : '<div class="feature-empty">No products available in this category</div>';
          addCompareButtons();
        } else if (event.target.id === 'womenKurtaPrice') {
          applyWomenKurtaFilters();
        } else if (event.target.matches('#weatherCity')) {
          clearTimeout(citySearchTimer);
          citySearchTimer = setTimeout(searchWeatherCities, 350);
        }
      });
      document.addEventListener('change', event => {
        if (event.target.matches('#womenKurtasPage [data-kurta-filter], #womenKurtaSort')) applyWomenKurtaFilters();
      });
      document.addEventListener('error', event => {
        const image = event.target;
        if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied) return;
        image.dataset.fallbackApplied = 'true';
        const label = String(image.alt || 'Product image unavailable').slice(0, 60);
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="#f3f5f8"/><path d="M225 175h190v140H225z" fill="#e1e7ef"/><circle cx="270" cy="215" r="15" fill="#b9c7d9"/><path d="m235 295 55-55 38 37 32-30 45 48" fill="none" stroke="#9eafc4" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><text x="320" y="370" text-anchor="middle" fill="#59677b" font-family="Arial,sans-serif" font-size="18">${esc(label)}</text></svg>`;
        image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      }, true);
      window.addEventListener('hashchange', () => { mountAssistant(); bindSmartFeatures(); });
    }
    bindWeather();
  }

  Object.assign(window, {
    homeWeatherHtml, homeFestiveHtml, festiveCollectionHtml, priceAlertBlock, noteRecent, bindSmartFeatures,
    shopKartFestiveCombos: festiveCombos,
    fashionCatalog: fashionProducts, fashionExperienceHtml, renderFashionSubsection, smartSearchPage,
    recommendationSectionHtml, productRecommendationsHtml, productReviewsHtml
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { render(); mountAssistant(); bindSmartFeatures(); dismissSiteLoader(); });
  } else {
    render(); mountAssistant(); bindSmartFeatures(); dismissSiteLoader();
  }
})();
