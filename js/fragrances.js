
/**
 * Drip Drop — Fragrances Section Logic
 * Integrates with shared js/main.js cart & search system (dripdrop_cart).
 */
(function () {
  "use strict";

  const CART_STORAGE_KEY = "dripdrop_cart";

  const WOMEN_UNISEX_FRAGRANCES = [
    {
      id: "frag-velvet-lavender",
      name: "Velvet Lavender Mist",
      profile: "Floral Woody · 100ml EDP",
      badge: "Best Seller",
      price: 4800,
      image: "../Perfume_images/image4.jpg",
      placeholderFile: "image4.jpg",
      alt: "Velvet Lavender Mist eau de parfum bottle",
      description:
        "Crisp lavender blossom layered over warm vanilla bean and soft white musk.",
      collectionPage: "women-fragrances.html",
    },
    {
      id: "frag-pink-sugar-aura",
      name: "Pink Sugar Aura",
      profile: "Sweet Gourmand · 50ml EDP",
      badge: "Women's Edit",
      price: 4200,
      image: "../Perfume_images/image5.jpg",
      placeholderFile: "image5.jpg",
      alt: "Pink Sugar Aura perfume bottle",
      description:
        "Whipped raspberry, spun sugar, and creamy sandalwood for bright daily wear.",
      collectionPage: "women-fragrances.html",
    },
    {
      id: "frag-midnight-drip",
      name: "Midnight Drip Elixir",
      profile: "Unisex Amber Floral · 100ml EDP",
      badge: "Best Seller",
      price: 5600,
      image: "../Perfume_images/image6.jpg",
      placeholderFile: "image6.jpg",
      alt: "Midnight Drip Elixir unisex fragrance bottle",
      description:
        "Blackcurrant, smoked jasmine, and dark amber crafted for late-night energy.",
      collectionPage: "women-fragrances.html",
    },
    {
      id: "frag-cloud-berry",
      name: "Cloud Berry Crush",
      profile: "Fruity Musk · 75ml EDP",
      badge: "Fresh Drop",
      price: 4500,
      image: "../Perfume_images/image7.jpg",
      placeholderFile: "image7.jpg",
      alt: "Cloud Berry Crush perfume bottle",
      description:
        "Juicy blackberry, pink peony, and airy cedarwood with a clean skin-scent trail.",
      collectionPage: "women-fragrances.html",
    },
    {
      id: "frag-iris-cashmere",
      name: "Iris & Cashmere",
      profile: "Unisex Powdery Wood · 100ml EDP",
      badge: "Unisex",
      price: 5200,
      image: "../Perfume_images/image8.jpg",
      placeholderFile: "image8.jpg",
      alt: "Iris and Cashmere unisex perfume bottle",
      description:
        "Velvet iris root, bergamot zest, and warm cashmere woods in effortless balance.",
      collectionPage: "women-fragrances.html",
    },
    {
      id: "frag-neon-rose-oud",
      name: "Neon Rose Oud",
      profile: "Unisex Spicy Floral · 100ml EDP",
      badge: "Unisex",
      price: 5900,
      image: "../Perfume_images/image9.jpg",
      placeholderFile: "image9.jpg",
      alt: "Neon Rose Oud luxury fragrance bottle",
      description:
        "Damask rose petals spiked with pink pepper and smooth golden oud.",
      collectionPage: "women-fragrances.html",
    },
  ];

  const MEN_FRAGRANCES = [
    {
      id: "frag-noir-crown-oud",
      name: "Noir Crown Oud",
      profile: "Woody Oriental · 100ml EDP",
      badge: "Best Seller",
      price: 5800,
      image: "../Perfume_images/image10.jpg",
      placeholderFile: "image10.jpg",
      alt: "Noir Crown Oud men's perfume bottle",
      description:
        "Smoky agarwood, roasted cardamom, and dark leather with commanding longevity.",
      collectionPage: "men-fragrances.html",
    },
    {
      id: "frag-obsidian-cedar",
      name: "Obsidian Cedar",
      profile: "Woody Aromatic · 100ml EDP",
      badge: "Signature",
      price: 4900,
      image: "../Perfume_images/image11.jpg",
      placeholderFile: "image11.jpg",
      alt: "Obsidian Cedar men's fragrance bottle",
      description:
        "Crushed juniper berry, black pepper, and dry Atlas cedarwood for crisp nights.",
      collectionPage: "men-fragrances.html",
    },
    {
      id: "frag-street-citrus",
      name: "Street Citrus Intense",
      profile: "Fresh Citrus Wood · 100ml EDT",
      badge: "Everyday",
      price: 4400,
      image: "../Perfume_images/image12.jpg",
      placeholderFile: "image12.jpg",
      alt: "Street Citrus Intense cologne bottle",
      description:
        "Blood orange, icy mint, and mineral ambroxan built for everyday hustle.",
      collectionPage: "men-fragrances.html",
    },
    {
      id: "frag-purple-smoke-vetiver",
      name: "Purple Smoke Vetiver",
      profile: "Earthy Spice · 75ml EDP",
      badge: "Night Drop",
      price: 5300,
      image: "../Perfume_images/image13.jpg",
      placeholderFile: "image13.jpg",
      alt: "Purple Smoke Vetiver men's perfume bottle",
      description:
        "Haitian vetiver, charred incense, and violet leaf with a bold urban edge.",
      collectionPage: "men-fragrances.html",
    },
    {
      id: "frag-cobalt-amber",
      name: "Cobalt Amber",
      profile: "Warm Spicy Amber · 100ml EDP",
      badge: "Bold",
      price: 5100,
      image: "../Perfume_images/image14.jpg",
      placeholderFile: "image14.jpg",
      alt: "Cobalt Amber men's eau de parfum bottle",
      description:
        "Saffron threads, tonka bean, and labdanum resin wrapped in smooth warmth.",
      collectionPage: "men-fragrances.html",
    },
    {
      id: "frag-chrome-sage",
      name: "Chrome Sage Drift",
      profile: "Fresh Fougere · 100ml EDP",
      badge: "Clean",
      price: 4600,
      image: "../Perfume_images/image15.jpg",
      placeholderFile: "image15.jpg",
      alt: "Chrome Sage Drift cologne bottle",
      description:
        "Wild clary sage, crisp green apple, and clean driftwood musk.",
      collectionPage: "men-fragrances.html",
    },
  ];

  // Reuses collection images (image4.jpg, image10.jpg, image6.jpg).
  const BEST_SELLER_IDS = [
    "frag-velvet-lavender",
    "frag-noir-crown-oud",
    "frag-midnight-drip",
  ];

  const ALL_FRAGRANCES = [...WOMEN_UNISEX_FRAGRANCES, ...MEN_FRAGRANCES];

  let toastTimer = null;

  function formatPKR(amount) {
    return "Rs. " + Number(amount).toLocaleString("en-PK");
  }

  function bottleIconSvg() {
    return `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
        <rect x="25" y="8" width="14" height="8" rx="2"></rect>
        <rect x="28" y="16" width="8" height="5"></rect>
        <rect x="17" y="21" width="30" height="34" rx="7"></rect>
        <circle cx="32" cy="38" r="5"></circle>
      </svg>
    `;
  }

  function readCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function showToast(message) {
    let toastEl = document.getElementById("frag-toast");
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.id = "frag-toast";
      toastEl.className = "frag-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }

    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function addToCart(product, buttonEl) {
    const cart = readCart();
    const existing = cart.find((item) => item && item.id === product.id);

    if (existing) {
      existing.quantity = (Number(existing.quantity) || 1) + 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
        category: "Fragrances",
      });
    }

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    if (window.DripDropUI && typeof window.DripDropUI.updateCartBadge === "function") {
      window.DripDropUI.updateCartBadge();
    }

    if (buttonEl) {
      buttonEl.textContent = "Added";
      buttonEl.classList.add("is-added");
      setTimeout(() => {
        buttonEl.textContent = "Add to Cart";
        buttonEl.classList.remove("is-added");
      }, 1100);
    }

    showToast(`${product.name} added to cart.`);
  }

  function attachImageFallbacks(scope) {
    const root = scope || document;
    root.querySelectorAll("img[data-frag-img]").forEach((img) => {
      const container = img.closest(".frag-card-media, .frag-cat-media, .frag-hero-bg");
      if (!container) return;

      const markMissing = () => container.classList.add("is-img-missing");
      const markLoaded = () => container.classList.remove("is-img-missing");

      img.addEventListener("error", markMissing);
      img.addEventListener("load", () => {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markMissing();
        }
      });

      if (img.complete && img.naturalWidth === 0) {
        markMissing();
      }
    });
  }

  if (window.DripDropUI) window.DripDropUI.registerProducts(
    WOMEN_UNISEX_FRAGRANCES.concat(MEN_FRAGRANCES).map(item => ({
      ...item, category: "Fragrances", subtitle: item.profile
    }))
  );

  function renderFragranceCards(gridEl, products, emptyQuery) {
    if (!gridEl) return;

    if (products.length === 0) {
      gridEl.innerHTML = `
        <div class="frag-empty-box">
          <p>No fragrances matched "${String(emptyQuery || "").replace(/"/g, "&quot;")}".</p>
          <button type="button" class="frag-btn frag-btn--pink" id="frag-reset-search-btn">
            Show All Fragrances
          </button>
        </div>
      `;
      attachImageFallbacks(gridEl);
      return;
    }

    gridEl.innerHTML = products
      .map(
        (item) => `
        <article class="frag-card">
          <div class="frag-card-media">
            <div class="frag-img-fallback" aria-hidden="true">
              ${bottleIconSvg()}
              <span>${item.name}</span>
              <small>Placeholder: ${item.placeholderFile}</small>
            </div>
            <span class="frag-card-badge">${item.badge}</span>
            ${window.DripDropUI ? window.DripDropUI.heartButton({...item, category:"Fragrances"}) : ""}
            <img src="${item.image}" alt="${item.alt}" loading="lazy" data-frag-img>
          </div>
          <div class="frag-card-body">
            <p class="frag-card-profile">${item.profile}</p>
            <h3 class="frag-card-title">${item.name}</h3>
            <p class="frag-card-desc">${item.description}</p>
            <div class="frag-card-footer">
              <span class="frag-card-price">${formatPKR(item.price)}</span>
              <button type="button" class="frag-add-btn" data-product-id="${item.id}">
                Add to Cart
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    attachImageFallbacks(gridEl);
    if (window.DripDropUI) window.DripDropUI.bindWishlistButtons(gridEl);

    gridEl.querySelectorAll(".frag-add-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const product = ALL_FRAGRANCES.find((entry) => entry.id === btn.dataset.productId);
        if (product) addToCart(product, btn);
      });
    });
  }

  function initFragrancePage() {
    attachImageFallbacks(document);

    const gridEl = document.getElementById("frag-product-grid");
    if (!gridEl) return;

    const pageType = document.body.dataset.fragPage || "shop";
    let baseProducts = [];

    if (pageType === "women") {
      baseProducts = WOMEN_UNISEX_FRAGRANCES;
    } else if (pageType === "men") {
      baseProducts = MEN_FRAGRANCES;
    } else {
      baseProducts = BEST_SELLER_IDS.map((id) =>
        ALL_FRAGRANCES.find((item) => item.id === id)
      ).filter(Boolean);
    }

    const searchStatusEl = document.getElementById("frag-search-status");
    const searchTextEl = document.getElementById("frag-search-text");
    const clearSearchBtn = document.getElementById("frag-clear-search");

    function applyFilter(query) {
      const cleaned = (query || "").trim().toLowerCase();

      if (!cleaned) {
        if (searchStatusEl) searchStatusEl.hidden = true;
        renderFragranceCards(gridEl, baseProducts, "");
        return;
      }

      const pool = pageType === "shop" ? ALL_FRAGRANCES : baseProducts;

      const matches = pool.filter(
        (item) =>
          item.name.toLowerCase().includes(cleaned) ||
          item.profile.toLowerCase().includes(cleaned) ||
          item.description.toLowerCase().includes(cleaned)
      );

      if (searchStatusEl && searchTextEl) {
        searchTextEl.textContent = `Showing ${matches.length} fragrance(s) matching "${query.trim()}"`;
        searchStatusEl.hidden = false;
      }

      renderFragranceCards(gridEl, matches, query.trim());

      const emptyReset = document.getElementById("frag-reset-search-btn");

      if (emptyReset) {
        emptyReset.addEventListener("click", () => applyFilter(""));
      }
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", () => applyFilter(""));
    }

    document.addEventListener("dripdrop:search", (event) => {
      const query = event.detail && event.detail.query ? event.detail.query.trim() : "";
      if (!query) return;

      event.preventDefault();
      applyFilter(query);

      const feedbackEl = document.getElementById("dd-search-feedback");

      if (feedbackEl) {
        const count = gridEl.querySelectorAll(".frag-card").length;
        feedbackEl.textContent =
          count > 0
            ? `Found ${count} fragrance(s) for "${query}".`
            : `No fragrances matched "${query}".`;
      }

      gridEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const params = new URLSearchParams(window.location.search);
    const initialSearch = params.get("search") || "";

    applyFilter(initialSearch);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFragrancePage);
  } else {
    initFragrancePage();
  }
})();
