/* ==========================================================================
   NR Girl Dress Collection — Storefront Interactivity
   Catalog Filtering, Quick View, Wishlist, Bag Drawer, WhatsApp & Checkout
   ========================================================================== */

(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 5000;
  const FLAT_SHIPPING_FEE = 250;
  const WHATSAPP_NUMBER = '923001234567'; // Replace with boutique's live WhatsApp number

  const PRODUCTS = [
    {
      id: 'nr-zara-emerald',
      name: 'Zara Emerald Organza Frock',
      category: 'Festive',
      price: 11850,
      comparePrice: 13500,
      fabric: 'Pure Organza & Chiffon',
      pieces: '3-Piece Suit (Peshwas, Trouser, Dupatta)',
      tag: 'Sale',
      tagType: 'sale',
      image: 'assets/emerald-festive.jpg',
      colors: [
        { name: 'Emerald Green', hex: '#1c5443' },
        { name: 'Antique Gold', hex: '#b69252' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      newestRank: 5,
      featuredRank: 1,
      stitchingFee: 1500,
      description:
        'A floor-grazing emerald green organza frock enriched with intricate antique gold tilla and dabka borders along the bodice, sleeves, and flared hem. Paired with a softly scattered embroidered chiffon dupatta for effortless festive poise.'
    },
    {
      id: 'nr-meher-rose',
      name: 'Meher Dusty Rose Lawn Suit',
      category: 'Lawn',
      price: 5450,
      comparePrice: null,
      fabric: 'Premium Cotton Lawn',
      pieces: '3-Piece Suit (Shirt, Trouser, Printed Dupatta)',
      tag: 'New In',
      tagType: 'new',
      image: 'assets/rose-lawn.jpg',
      colors: [
        { name: 'Dusty Rose', hex: '#d39fa0' },
        { name: 'Ivory Blossom', hex: '#e9ded7' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      newestRank: 6,
      featuredRank: 2,
      stitchingFee: 1000,
      description:
        'Tailored from ultra-breathable combed cotton lawn, Meher features delicate botanical resham embroidery on the neckline and daman paired with a feather-light floral dupatta—ideal for warm sunlit gatherings.'
    },
    {
      id: 'nr-aiza-bridal',
      name: 'Aiza Ivory Bridal Maxi',
      category: 'Bridal',
      price: 24500,
      comparePrice: 27900,
      fabric: 'Embroidered Net & Raw Silk',
      pieces: '3-Piece Couture (Maxi, Lehenga Slip, Veil Dupatta)',
      tag: 'Bridal Edit',
      tagType: 'bridal',
      image: 'assets/ivory-bridal.jpg',
      colors: [
        { name: 'Ivory Pearl', hex: '#efe7d8' },
        { name: 'Champagne Gold', hex: '#c8ab78' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      newestRank: 4,
      featuredRank: 3,
      stitchingFee: 2500,
      description:
        'Crafted for nikah and walima receptions, our signature ivory maxi showcases hand-placed pearl, zardozi, and champagne sequin motifs on sheer net with a matching scalloped bridal veil dupatta.'
    },
    {
      id: 'nr-sana-saffron',
      name: 'Sana Saffron Embroidered Kurta',
      category: 'Casual Pret',
      price: 4650,
      comparePrice: null,
      fabric: 'Soft Slub Cotton',
      pieces: '3-Piece Pret (Kurta, Cream Trouser, Organza Dupatta)',
      tag: 'Bestseller',
      tagType: 'new',
      image: 'assets/mustard-pret.jpg',
      colors: [
        { name: 'Warm Saffron', hex: '#cf9736' },
        { name: 'Sand Cream', hex: '#e8decb' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      newestRank: 3,
      featuredRank: 4,
      stitchingFee: 0,
      description:
        'Effortless everyday elegance in sunlit saffron mustard cotton with tonal ivory threadwork around the slit neckline and cuffs. Finished with straight cream trousers and a scalloped sheer organza dupatta.'
    },
    {
      id: 'nr-noor-mint',
      name: 'Noor Sage Mint Chikankari',
      category: 'Lawn',
      price: 6250,
      comparePrice: 6950,
      fabric: 'Eyelet Lawn & Cotton Net',
      pieces: '3-Piece Suit (Chikankari Shirt, Culotte, Dupatta)',
      tag: 'Sale',
      tagType: 'sale',
      image: 'assets/mint-chikankari.jpg',
      colors: [
        { name: 'Sage Mint', hex: '#bdd0c0' },
        { name: 'Soft Pearl', hex: '#f1eee8' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      newestRank: 2,
      featuredRank: 5,
      stitchingFee: 1000,
      description:
        'Breezy sage mint eyelet chikankari decorated with scalloped lace hems and embroidered wide-leg trousers. Matched with an airy embroidered cotton net dupatta for refined daytime comfort.'
    },
    {
      id: 'nr-hania-champagne',
      name: 'Hania Champagne Anarkali',
      category: 'Festive',
      price: 16400,
      comparePrice: null,
      fabric: 'Tissue Organza & Silk Lining',
      pieces: '3-Piece Formal (Anarkali, Gharara Skirt, Dupatta)',
      tag: 'Limited Edit',
      tagType: 'bridal',
      image: 'assets/champagne-anarkali.jpg',
      colors: [
        { name: 'Champagne Ivory', hex: '#e4d4b7' },
        { name: 'Muted Gold', hex: '#b89761' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      newestRank: 1,
      featuredRank: 6,
      stitchingFee: 2000,
      description:
        'Our campaign hero piece: a sunlit ivory and champagne gold panelled Anarkali adorned with heritage vertical motifs, luminous mirror highlights, and a flowing scalloped organza dupatta.'
    }
  ];

  // Persistent State
  const state = {
    category: 'All',
    sort: 'featured',
    search: '',
    cart: loadJSON('nr_cart', []),
    wishlist: loadJSON('nr_wishlist', []),
    qv: {
      productId: null,
      size: 'M',
      stitching: 'Stitched',
      color: '',
      qty: 1
    }
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota failures
    }
  }

  function formatPKR(amount) {
    return 'PKR ' + Number(amount).toLocaleString('en-PK');
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  // Toast helper
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  // Body scroll lock sync
  function syncScrollLock() {
    const anyOpen = document.querySelector('.drawer.open, .modal.open, .mobile-nav.open');
    document.body.classList.toggle('no-scroll', Boolean(anyOpen));
  }

  // Filtering & Sorting
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCat = state.category === 'All' || p.category === state.category;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });

    switch (state.sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list = [...list].sort((a, b) => b.newestRank - a.newestRank);
        break;
      default:
        list = [...list].sort((a, b) => a.featuredRank - b.featuredRank);
    }
    return list;
  }

  // Render Product Grid
  function renderProducts() {
    const grid = document.getElementById('productGrid');
    const countEl = document.getElementById('resultsCount');
    const noteEl = document.getElementById('activeSearchNote');
    const queryLabel = document.getElementById('searchQueryLabel');

    const items = getFilteredProducts();
    countEl.textContent = `${items.length} ${items.length === 1 ? 'dress' : 'dresses'}`;

    if (state.search.trim()) {
      noteEl.classList.add('visible');
      queryLabel.textContent = `Showing results for "${state.search.trim()}"`;
    } else {
      noteEl.classList.remove('visible');
    }

    if (!items.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No dresses matched your filter</h3>
          <p>Try clearing your search or exploring all seasonal silhouettes.</p>
          <button type="button" class="btn btn-primary" id="resetCatalogBtn">Show All Dresses</button>
        </div>
      `;
      document.getElementById('resetCatalogBtn')?.addEventListener('click', () => {
        state.category = 'All';
        state.search = '';
        document.getElementById('searchInput').value = '';
        syncFilterTabs();
        renderProducts();
      });
      return;
    }

    grid.innerHTML = items
      .map((p) => {
        const wished = state.wishlist.includes(p.id);
        const tagClass = p.tagType === 'sale' ? 'sale' : p.tagType === 'bridal' ? 'bridal' : '';
        const swatches = p.colors
          .map(
            (c) =>
              `<span class="swatch-dot" style="background-color:${c.hex}" title="${c.name}" aria-label="${c.name}"></span>`
          )
          .join('');

        return `
          <article class="product-card" data-product-id="${p.id}">
            <div class="product-media">
              ${p.tag ? `<span class="product-tag ${tagClass}">${p.tag}</span>` : ''}
              <button
                type="button"
                class="wishlist-btn ${wished ? 'active' : ''}"
                data-toggle-wish="${p.id}"
                aria-label="${wished ? 'Remove from wishlist' : 'Save to wishlist'}"
                aria-pressed="${wished}"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                  <path d="M12 20.5s-7.5-4.7-9.5-9.2C.9 7.8 3.2 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.8 1.5-1.7 3.2-2.8 5.2-2.8 3.6 0 5.9 3.3 4.3 6.8-2 4.5-9.5 9.2-9.5 9.2z"/>
                </svg>
              </button>
              <img src="${p.image}" alt="${p.name}" />
              <div class="product-overlay-actions">
                <button type="button" class="overlay-btn overlay-btn-add" data-quick-add="${p.id}">Add to Bag</button>
                <button type="button" class="overlay-btn overlay-btn-view" data-quick-view="${p.id}">Quick View</button>
              </div>
            </div>
            <div class="product-info">
              <div class="product-meta-row">
                <span class="product-fabric">${p.category}</span>
                <div class="product-swatches">${swatches}</div>
              </div>
              <button type="button" class="product-title" data-quick-view="${p.id}">${p.name}</button>
              <div class="product-price-row">
                <span class="price-current">${formatPKR(p.price)}</span>
                ${p.comparePrice ? `<span class="price-compare">${formatPKR(p.comparePrice)}</span>` : ''}
              </div>
              <span class="product-pieces">${p.fabric}</span>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function syncFilterTabs() {
    document.querySelectorAll('.filter-tab').forEach((btn) => {
      const active = btn.dataset.filter === state.category;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function selectCategory(cat, scrollToShop = false) {
    state.category = cat;
    syncFilterTabs();
    renderProducts();
    if (scrollToShop) {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Badge updates
  function updateBadges() {
    const cartTotalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const cartBadge = document.getElementById('cartBadge');
    cartBadge.textContent = String(cartTotalQty);
    cartBadge.classList.toggle('visible', cartTotalQty > 0);
    document.getElementById('cartDrawerCount').textContent = String(cartTotalQty);

    const wishBadge = document.getElementById('wishlistBadge');
    wishBadge.textContent = String(state.wishlist.length);
    wishBadge.classList.toggle('visible', state.wishlist.length > 0);
  }

  // Cart Operations
  function addToCart({ productId, size = 'M', stitching = 'Stitched', color, qty = 1 }) {
    const product = getProduct(productId);
    if (!product) return;

    const chosenColor = color || product.colors[0].name;
    const unitPrice =
      stitching === 'Unstitched' ? product.price : product.price;
    const key = `${productId}__${size}__${stitching}__${chosenColor}`;
    const existing = state.cart.find((item) => item.key === key);

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        productId,
        name: product.name,
        image: product.image,
        size: stitching === 'Unstitched' ? 'Fabric' : size,
        stitching,
        color: chosenColor,
        unitPrice,
        qty
      });
    }

    saveJSON('nr_cart', state.cart);
    updateBadges();
    renderCart();
    showToast(`Added "${product.name}" to your bag`);
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveJSON('nr_cart', state.cart);
    updateBadges();
    renderCart();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    saveJSON('nr_cart', state.cart);
    updateBadges();
    renderCart();
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
    return { subtotal, shipping, total: subtotal + shipping };
  }

  function renderCart() {
    const progressEl = document.getElementById('shippingProgress');
    const bodyEl = document.getElementById('cartItemsContainer');
    const footerEl = document.getElementById('cartFooter');
    const { subtotal, shipping, total } = getCartTotals();

    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

    if (subtotal === 0) {
      progressEl.innerHTML = `Add <strong>${formatPKR(FREE_SHIPPING_THRESHOLD)}</strong> worth of pieces for free delivery across Pakistan.<div class="shipping-track"><div class="shipping-fill" style="width:0%"></div></div>`;
    } else if (remaining > 0) {
      progressEl.innerHTML = `You're <strong>${formatPKR(remaining)}</strong> away from Free Nationwide Delivery.<div class="shipping-track"><div class="shipping-fill" style="width:${pct}%"></div></div>`;
    } else {
      progressEl.innerHTML = `<strong style="color:var(--emerald)">Unlocked!</strong> You qualify for Free Nationwide Delivery.<div class="shipping-track"><div class="shipping-fill" style="width:100%;background-color:var(--emerald)"></div></div>`;
    }

    if (!state.cart.length) {
      bodyEl.innerHTML = `
        <div class="drawer-empty">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
            <path d="M6 8h12l1 12H5L6 8z" />
            <path d="M9 8V6a3 3 0 016 0v2" />
          </svg>
          <h3>Your bag is empty</h3>
          <p style="font-size:13.5px;margin:0 0 20px;">Explore embroidered festive wear, summer lawn, and bridal couture.</p>
          <button type="button" class="btn btn-primary" data-close-drawer>Browse Collection</button>
        </div>
      `;
      footerEl.innerHTML = '';
      return;
    }

    bodyEl.innerHTML = state.cart
      .map(
        (item) => `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
            <div>
              <h3 class="cart-item-title">${item.name}</h3>
              <p class="cart-item-meta">${item.stitching} &bull; Size: ${item.size} &bull; ${item.color}</p>
              <div class="cart-item-bottom">
                <div class="qty-control">
                  <button type="button" class="qty-btn" data-qty-minus="${item.key}" aria-label="Decrease quantity">&minus;</button>
                  <span class="qty-val">${item.qty}</span>
                  <button type="button" class="qty-btn" data-qty-plus="${item.key}" aria-label="Increase quantity">+</button>
                </div>
                <strong style="font-size:13.5px;font-variant-numeric:tabular-nums;">${formatPKR(item.unitPrice * item.qty)}</strong>
              </div>
              <button type="button" class="remove-btn" data-remove-item="${item.key}">Remove</button>
            </div>
          </div>
        `
      )
      .join('');

    footerEl.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span>${formatPKR(subtotal)}</span></div>
      <div class="summary-row"><span>Delivery</span><span>${shipping === 0 ? 'Free' : formatPKR(shipping)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatPKR(total)}</span></div>
      <button type="button" class="btn btn-primary btn-full" id="proceedCheckoutBtn">Proceed to Checkout</button>
      <a
        href="${buildCartWhatsAppURL()}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-whatsapp btn-full"
        style="margin-top:8px;"
      >
        Order via WhatsApp
      </a>
    `;

    document.getElementById('proceedCheckoutBtn')?.addEventListener('click', () => {
      closeDrawers();
      openCheckoutModal();
    });
  }

  function buildCartWhatsAppURL() {
    const { total } = getCartTotals();
    const lines = state.cart.map(
      (i) => `- ${i.name} (${i.stitching}, ${i.size}, ${i.color}) x${i.qty} = ${formatPKR(i.unitPrice * i.qty)}`
    );
    const msg = `Assalam-o-Alaikum! I would like to order from NR Girl Dress Collection:\n${lines.join('\n')}\nTotal: ${formatPKR(total)}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  // Wishlist Operations
  function toggleWishlist(productId) {
    const product = getProduct(productId);
    if (!product) return;
    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast(`Saved "${product.name}" to wishlist`);
    } else {
      state.wishlist.splice(idx, 1);
      showToast(`Removed from wishlist`);
    }
    saveJSON('nr_wishlist', state.wishlist);
    updateBadges();
    renderProducts();
    renderWishlist();
  }

  function renderWishlist() {
    const bodyEl = document.getElementById('wishlistItemsContainer');
    if (!state.wishlist.length) {
      bodyEl.innerHTML = `
        <div class="drawer-empty">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
            <path d="M12 20.5s-7.5-4.7-9.5-9.2C.9 7.8 3.2 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.8 1.5-1.7 3.2-2.8 5.2-2.8 3.6 0 5.9 3.3 4.3 6.8-2 4.5-9.5 9.2-9.5 9.2z"/>
          </svg>
          <h3>No saved dresses yet</h3>
          <p style="font-size:13.5px;margin:0 0 20px;">Tap the heart on any dress to bookmark your favorites.</p>
          <button type="button" class="btn btn-primary" data-close-drawer>Explore Collection</button>
        </div>
      `;
      return;
    }

    bodyEl.innerHTML = state.wishlist
      .map((id) => getProduct(id))
      .filter(Boolean)
      .map(
        (p) => `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" class="cart-item-img" />
            <div>
              <h3 class="cart-item-title">${p.name}</h3>
              <p class="cart-item-meta">${p.fabric} &bull; ${formatPKR(p.price)}</p>
              <div style="display:flex;gap:8px;margin-top:8px;">
                <button type="button" class="btn btn-primary" style="min-height:34px;padding:0 14px;font-size:10.5px;" data-wish-to-bag="${p.id}">Add to Bag</button>
                <button type="button" class="remove-btn" style="margin:0;align-self:center;" data-toggle-wish="${p.id}">Remove</button>
              </div>
            </div>
          </div>
        `
      )
      .join('');
  }

  // Quick View Modal
  function openQuickView(productId) {
    const p = getProduct(productId);
    if (!p) return;
    state.qv = {
      productId: p.id,
      size: 'M',
      stitching: 'Stitched',
      color: p.colors[0].name,
      qty: 1
    };
    renderQuickView();
    openModal('quickViewModal');
  }

  function renderQuickView() {
    const p = getProduct(state.qv.productId);
    if (!p) return;
    const content = document.getElementById('quickViewContent');
    const isUnstitched = state.qv.stitching === 'Unstitched';
    const waText = `Assalam-o-Alaikum! I'd like to order "${p.name}" (${state.qv.stitching}${isUnstitched ? '' : ', Size ' + state.qv.size}, ${state.qv.color}) x${state.qv.qty} — ${formatPKR(p.price * state.qv.qty)}.`;
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

    content.innerHTML = `
      <div class="qv-grid">
        <div class="qv-media">
          <img src="${p.image}" alt="${p.name}" />
        </div>
        <div class="qv-details">
          <div>
            <p class="eyebrow" style="margin-bottom:6px;">${p.category}</p>
            <h2 class="qv-title">${p.name}</h2>
          </div>
          <div class="qv-price">
            <span class="price-current">${formatPKR(p.price)}</span>
            ${p.comparePrice ? `<span class="price-compare">${formatPKR(p.comparePrice)}</span>` : ''}
          </div>
          <p class="qv-desc">${p.description}</p>

          <div>
            <div class="qv-label"><span>Stitching</span></div>
            <div class="option-row">
              ${['Stitched', 'Unstitched']
                .map(
                  (opt) =>
                    `<button type="button" class="option-btn ${state.qv.stitching === opt ? 'active' : ''}" data-qv-stitch="${opt}">${opt}</button>`
                )
                .join('')}
            </div>
          </div>

          ${
            isUnstitched
              ? ''
              : `<div>
                  <div class="qv-label">
                    <span>Size</span>
                    <button type="button" class="size-guide-inline" id="qvSizeGuideBtn">Size Guide</button>
                  </div>
                  <div class="option-row">
                    ${p.sizes
                      .map(
                        (s) =>
                          `<button type="button" class="option-btn ${state.qv.size === s ? 'active' : ''}" data-qv-size="${s}">${s}</button>`
                      )
                      .join('')}
                  </div>
                </div>`
          }

          <div>
            <div class="qv-label"><span>Color: ${state.qv.color}</span></div>
            <div class="option-row">
              ${p.colors
                .map(
                  (c) => `
                  <button type="button" class="color-option ${state.qv.color === c.name ? 'active' : ''}" data-qv-color="${c.name}">
                    <span class="swatch-dot" style="background-color:${c.hex}"></span>
                    ${c.name}
                  </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="qv-actions">
            <div style="display:flex;gap:10px;">
              <div class="qty-control" style="height:46px;">
                <button type="button" class="qty-btn" style="height:44px;width:36px;" data-qv-qty="-1" aria-label="Decrease quantity">&minus;</button>
                <span class="qty-val" style="min-width:30px;">${state.qv.qty}</span>
                <button type="button" class="qty-btn" style="height:44px;width:36px;" data-qv-qty="1" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="btn btn-primary" style="flex:1;" id="qvAddToBagBtn">Add to Bag</button>
            </div>
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-full">
              Order on WhatsApp
            </a>
          </div>

          <ul class="qv-meta-list">
            <li><strong>Includes:</strong> ${p.pieces}</li>
            <li><strong>Fabric:</strong> ${p.fabric}</li>
            <li><strong>Dispatch:</strong> Ships within 48 hours across Pakistan</li>
          </ul>
        </div>
      </div>
    `;

    content.querySelectorAll('[data-qv-stitch]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.qv.stitching = btn.dataset.qvStitch;
        renderQuickView();
      })
    );
    content.querySelectorAll('[data-qv-size]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.qv.size = btn.dataset.qvSize;
        renderQuickView();
      })
    );
    content.querySelectorAll('[data-qv-color]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.qv.color = btn.dataset.qvColor;
        renderQuickView();
      })
    );
    content.querySelectorAll('[data-qv-qty]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.qv.qty = Math.max(1, state.qv.qty + Number(btn.dataset.qvQty));
        renderQuickView();
      })
    );
    document.getElementById('qvSizeGuideBtn')?.addEventListener('click', () => {
      openModal('sizeGuideModal');
    });
    document.getElementById('qvAddToBagBtn')?.addEventListener('click', () => {
      addToCart(state.qv);
      closeAllModals();
      openDrawer('cartDrawer');
    });
  }

  // Checkout Modal
  function openCheckoutModal() {
    const { subtotal, shipping, total } = getCartTotals();
    const content = document.getElementById('checkoutContent');
    content.innerHTML = `
      <p class="eyebrow">Express Checkout</p>
      <h2 class="section-title" style="font-size:2rem;">Complete Your Order</h2>
      <p style="margin:6px 0 0;color:var(--muted);font-size:13.5px;">
        Pay via Cash on Delivery anywhere in Pakistan, or choose digital transfer.
      </p>

      <form id="checkoutForm">
        <div class="form-grid">
          <div class="form-field">
            <label for="coName">Full Name</label>
            <input id="coName" type="text" required placeholder="e.g. Ayesha Khan" />
          </div>
          <div class="form-field">
            <label for="coPhone">Phone / WhatsApp</label>
            <input id="coPhone" type="tel" required placeholder="03XX-XXXXXXX" />
          </div>
          <div class="form-field">
            <label for="coCity">City</label>
            <select id="coCity" required>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Faisalabad">Faisalabad</option>
              <option value="Multan">Multan</option>
              <option value="Peshawar">Peshawar</option>
              <option value="Sialkot">Sialkot</option>
              <option value="Gujranwala">Gujranwala</option>
              <option value="Quetta">Quetta</option>
              <option value="Other">Other City</option>
            </select>
          </div>
          <div class="form-field">
            <label for="coEmail">Email (Optional)</label>
            <input id="coEmail" type="email" placeholder="name@example.com" />
          </div>
          <div class="form-field full">
            <label for="coAddress">Street Address</label>
            <textarea id="coAddress" required placeholder="House #, Street, Area / Sector"></textarea>
          </div>
          <div class="form-field full">
            <label>Payment Method</label>
            <div class="payment-options">
              <label class="pay-radio">
                <input type="radio" name="payMethod" value="Cash on Delivery" checked />
                <span>Cash on Delivery</span>
              </label>
              <label class="pay-radio">
                <input type="radio" name="payMethod" value="JazzCash / EasyPaisa" />
                <span>JazzCash / EasyPaisa</span>
              </label>
              <label class="pay-radio">
                <input type="radio" name="payMethod" value="Bank Transfer" />
                <span>Bank Transfer</span>
              </label>
            </div>
          </div>
        </div>

        <div class="checkout-summary-box">
          <div class="summary-row"><span>Items (${state.cart.reduce((s, i) => s + i.qty, 0)})</span><span>${formatPKR(subtotal)}</span></div>
          <div class="summary-row"><span>Delivery</span><span>${shipping === 0 ? 'Free' : formatPKR(shipping)}</span></div>
          <div class="summary-row total" style="margin-bottom:0;"><span>Total Payable</span><span>${formatPKR(total)}</span></div>
        </div>

        <button type="submit" class="btn btn-primary btn-full">Place Order</button>
      </form>
    `;

    openModal('checkoutModal');

    document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('coName').value.trim();
      const city = document.getElementById('coCity').value;
      const method = document.querySelector('input[name="payMethod"]:checked')?.value || 'Cash on Delivery';
      const orderId = 'NR-' + Math.floor(100000 + Math.random() * 899999);

      state.cart = [];
      saveJSON('nr_cart', state.cart);
      updateBadges();
      renderCart();

      content.innerHTML = `
        <div class="order-confirm-box">
          <div class="confirm-check" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p class="eyebrow">Order Confirmed</p>
          <h2 class="section-title" style="font-size:2.1rem;">Shukriya, ${name}!</h2>
          <p style="margin:12px 0 22px;color:var(--ink-soft);font-size:14.5px;line-height:1.65;">
            Your order <strong>${orderId}</strong> for <strong>${formatPKR(total)}</strong> (${method}) to <strong>${city}</strong> has been received. Our team will confirm dispatch on WhatsApp shortly.
          </p>
          <p style="margin:0 0 24px;font-size:12px;color:var(--muted);">
            Demo storefront note: Connect this form to your live WhatsApp/order backend before taking real payments.
          </p>
          <button type="button" class="btn btn-primary" data-close-modal>Continue Shopping</button>
        </div>
      `;
    });
  }

  // Modal & Drawer Helpers
  function openDrawer(id) {
    closeDrawers();
    document.getElementById(id)?.classList.add('open');
    document.getElementById(id)?.setAttribute('aria-hidden', 'false');
    syncScrollLock();
  }

  function closeDrawers() {
    document.querySelectorAll('.drawer.open').forEach((d) => {
      d.classList.remove('open');
      d.setAttribute('aria-hidden', 'true');
    });
    syncScrollLock();
  }

  function openModal(id) {
    document.getElementById(id)?.classList.add('open');
    document.getElementById(id)?.setAttribute('aria-hidden', 'false');
    syncScrollLock();
  }

  function closeAllModals() {
    document.querySelectorAll('.modal.open').forEach((m) => {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    });
    syncScrollLock();
  }

  function closeMobileNav() {
    document.getElementById('mobileNav')?.classList.remove('open');
    document.getElementById('mobileNav')?.setAttribute('aria-hidden', 'true');
    document.getElementById('openMobileMenu')?.setAttribute('aria-expanded', 'false');
    syncScrollLock();
  }

  // Global Event Binding
  function initEvents() {
    // Sticky header elevation
    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    });

    // Category filter tabs
    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => selectCategory(tab.dataset.filter, false));
    });

    // Category visual cards
    document.querySelectorAll('[data-category-pick]').forEach((card) => {
      card.addEventListener('click', () => selectCategory(card.dataset.categoryPick, true));
    });

    // Nav & footer filter links
    document.querySelectorAll('[data-filter-link]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        selectCategory(link.dataset.filterLink, true);
      });
    });

    // Sort dropdown
    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    // Search overlay
    const searchOverlay = document.getElementById('searchOverlay');
    const searchInput = document.getElementById('searchInput');
    document.getElementById('openSearchBtn').addEventListener('click', () => {
      searchOverlay.classList.add('open');
      searchOverlay.setAttribute('aria-hidden', 'false');
      setTimeout(() => searchInput.focus(), 120);
    });
    document.getElementById('closeSearchBtn').addEventListener('click', () => {
      searchOverlay.classList.remove('open');
      searchOverlay.setAttribute('aria-hidden', 'true');
    });
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderProducts();
      if (state.search.trim().length >= 2) {
        const shopEl = document.getElementById('shop');
        const rect = shopEl.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.8) {
          shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
    document.getElementById('clearSearchBtn').addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      renderProducts();
    });

    // Header drawers
    document.getElementById('openCartBtn').addEventListener('click', () => {
      renderCart();
      openDrawer('cartDrawer');
    });
    document.getElementById('openWishlistBtn').addEventListener('click', () => {
      renderWishlist();
      openDrawer('wishlistDrawer');
    });

    // Mobile nav
    document.getElementById('openMobileMenu').addEventListener('click', () => {
      document.getElementById('mobileNav').classList.add('open');
      document.getElementById('mobileNav').setAttribute('aria-hidden', 'false');
      document.getElementById('openMobileMenu').setAttribute('aria-expanded', 'true');
      syncScrollLock();
    });

    // Size guide triggers
    ['openSizeGuideNav', 'openSizeGuideMobile', 'openSizeGuideStory', 'openSizeGuideFooter'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', () => openModal('sizeGuideModal'));
    });

    // Delegated clicks
    document.addEventListener('click', (e) => {
      const t = e.target;
      if (t.closest('[data-close-drawer]')) closeDrawers();
      if (t.closest('[data-close-modal]')) closeAllModals();
      if (t.closest('[data-close-mobile]')) closeMobileNav();

      const qvBtn = t.closest('[data-quick-view]');
      if (qvBtn) openQuickView(qvBtn.dataset.quickView);

      const qaBtn = t.closest('[data-quick-add]');
      if (qaBtn) {
        addToCart({ productId: qaBtn.dataset.quickAdd, size: 'M', stitching: 'Stitched', qty: 1 });
        openDrawer('cartDrawer');
      }

      const wishBtn = t.closest('[data-toggle-wish]');
      if (wishBtn) toggleWishlist(wishBtn.dataset.toggleWish);

      const wtbBtn = t.closest('[data-wish-to-bag]');
      if (wtbBtn) {
        addToCart({ productId: wtbBtn.dataset.wishToBag, size: 'M', stitching: 'Stitched', qty: 1 });
        openDrawer('cartDrawer');
      }

      const minusBtn = t.closest('[data-qty-minus]');
      if (minusBtn) updateCartQty(minusBtn.dataset.qtyMinus, -1);

      const plusBtn = t.closest('[data-qty-plus]');
      if (plusBtn) updateCartQty(plusBtn.dataset.qtyPlus, 1);

      const remBtn = t.closest('[data-remove-item]');
      if (remBtn) removeCartItem(remBtn.dataset.removeItem);
    });

    // Newsletter form
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterEmail');
      if (!input.value.trim()) return;
      input.value = '';
      showToast('Thank you for joining the NR Edit List!');
    });

    // ESC closes active overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
        closeDrawers();
        closeMobileNav();
        searchOverlay.classList.remove('open');
        searchOverlay.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // Boot
  renderProducts();
  updateBadges();
  renderCart();
  renderWishlist();
  initEvents();
})();
