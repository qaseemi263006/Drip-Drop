/**
 * Drip Drop — Product Catalog & Cart Helpers
 * Shared by pages/accessories.html and pages/search.html
 */

(function () {
  "use strict";

  const CART_STORAGE_KEY = "dripdrop_cart";
  const SELECTED_PRODUCT_KEY = "dripdrop_selected_product";

  const PRODUCTS = [
    // Accessories Collection (8 items)
    {
      id: "dd-crown-cap",
      name: "Crown Signature Snapback Cap",
      category: "Accessories",
      subCategory: "Headwear",
      tag: "Limited",
      price: 1799,
      defaultSize: "One Size",
      image: "../images/acc-crown-cap.svg",
      alt: "Matte black Drip Drop snapback cap with embroidered white and purple crown logo",
      subtitle: "Structured cotton twill · Embroidered crown",
      keywords: "cap hat snapback headwear black purple crown",
      featuredOrder: 1
    },
    {
      id: "crown-knit-beanie",
      name: "Crown Knit Beanie",
      category: "Accessories",
      subCategory: "Headwear",
      tag: "Essential",
      price: 1299,
      defaultSize: "One Size",
      image: "../images/women-crown-beanie.jpg",
      alt: "Black ribbed Crown Knit Beanie with embroidered crown patch",
      subtitle: "Chunky ribbed knit · Fold-over cuff",
      keywords: "beanie knit winter hat headwear crown",
      featuredOrder: 2
    },
    {
      id: "chrome-drip-crossbody",
      name: "Chrome Drip Crossbody",
      category: "Accessories",
      subCategory: "Bags",
      tag: "Limited",
      price: 1899,
      defaultSize: "One Size",
      image: "../images/women-chrome-crossbody.svg",
      alt: "Black and metallic lavender Chrome Drip Crossbody bag with silver chain strap",
      subtitle: "Glossy vegan leather · Detachable chain",
      keywords: "bag sling crossbody purse chain lavender",
      featuredOrder: 3
    },
    {
      id: "drip-canvas-tote",
      name: "Drip Heavyweight Canvas Tote",
      category: "Accessories",
      subCategory: "Bags",
      tag: "New Drop",
      price: 1499,
      defaultSize: "One Size",
      image: "../images/acc-drip-tote.svg",
      alt: "Black heavyweight canvas tote bag featuring lavender Drip Drop crown emblem",
      subtitle: "14 oz cotton canvas · Fits 15-inch laptop",
      keywords: "tote bag carryall campus everyday black",
      featuredOrder: 4
    },
    {
      id: "eclipse-street-shades",
      name: "Eclipse Street Sunglasses",
      category: "Accessories",
      subCategory: "Eyewear & Jewelry",
      tag: "Trending",
      price: 2299,
      defaultSize: "One Size",
      image: "../images/acc-eclipse-shades.svg",
      alt: "Matte black rectangular sunglasses with purple tinted UV400 lenses",
      subtitle: "UV400 purple-tinted lenses · Acetate frame",
      keywords: "sunglasses shades glasses eyewear uv purple",
      featuredOrder: 5
    },
    {
      id: "crown-link-chain",
      name: "Silver Crown Link Chain",
      category: "Accessories",
      subCategory: "Eyewear & Jewelry",
      tag: "Bestseller",
      price: 1599,
      defaultSize: "One Size",
      image: "../images/acc-crown-chain.svg",
      alt: "Silver curb link necklace with black and purple enamel crown pendant",
      subtitle: "Stainless steel curb links · Crown pendant",
      keywords: "chain necklace jewelry pendant silver crown",
      featuredOrder: 6
    },
    {
      id: "purple-webbing-belt",
      name: "Purple Buckle Webbing Belt",
      category: "Accessories",
      subCategory: "Belts & Socks",
      tag: "Street Drop",
      price: 1199,
      defaultSize: "One Size",
      image: "../images/acc-utility-belt.svg",
      alt: "Black nylon webbing belt with vibrant purple quick-release tactical buckle",
      subtitle: "Heavy nylon webbing · Quick-release clasp",
      keywords: "belt utility webbing buckle purple waist",
      featuredOrder: 7
    },
    {
      id: "crown-crew-socks",
      name: "Crown Ribbed Crew Socks (2-Pack)",
      category: "Accessories",
      subCategory: "Belts & Socks",
      tag: "2-Pack",
      price: 899,
      defaultSize: "One Size",
      image: "../images/acc-street-socks.svg",
      alt: "Two pairs of Drip Drop ribbed crew socks in black and lavender",
      subtitle: "Cushioned combed cotton · Black & lavender",
      keywords: "socks crew pack cotton lavender footwear",
      featuredOrder: 8
    },

    // Apparel Items already in repo (for site-wide Search Results)
    {
      id: "grafitti-hoodie",
      name: "Grafitti Hoodie",
      category: "Hoodies",
      subCategory: "Women's Drop",
      tag: "Featured",
      price: 3799,
      defaultSize: "M",
      image: "../images/women-grafitti-hoodie.jpg",
      alt: "Oversized black Grafitti Hoodie with lavender and pink Drip Drop print",
      subtitle: "420 GSM French terry · Oversized drop fit",
      keywords: "hoodie sweatshirt fleece graffiti women oversized",
      featuredOrder: 9
    },
    {
      id: "starlight-hoodie",
      name: "Starlight Hoodie",
      category: "Hoodies",
      subCategory: "Women's Drop",
      tag: "Bestseller",
      price: 3499,
      defaultSize: "M",
      image: "../images/women-starlight-hoodie.jpg",
      alt: "Pastel lavender Starlight Hoodie with Y2K chrome sparkle graphics",
      subtitle: "Soft lavender fleece · Y2K starlight print",
      keywords: "hoodie lavender pastel y2k fleece women",
      featuredOrder: 10
    },
    {
      id: "cyber-bow-crop-tee",
      name: "Cyber Bow Crop Tee",
      category: "Crop Tees",
      subCategory: "Women's Drop",
      tag: "Y2K Edit",
      price: 2199,
      defaultSize: "M",
      image: "../images/women-cyber-bow-tee.svg",
      alt: "Black Cyber Bow Crop Tee with pastel pink metallic bow graphic",
      subtitle: "240 GSM stretch jersey · Fitted baby tee",
      keywords: "tee shirt tshirt crop top y2k bow black",
      featuredOrder: 11
    },
    {
      id: "parachute-cargos",
      name: "Parachute Cargos",
      category: "Cargo Pants",
      subCategory: "Women's Drop",
      tag: "Trending",
      price: 3899,
      defaultSize: "M",
      image: "../images/women-parachute-cargos.jpg",
      alt: "Charcoal black wide-leg Parachute Cargos with lavender bungee drawcords",
      subtitle: "Wide-leg ripstop · Lavender bungee toggles",
      keywords: "cargo pants trousers parachute wide leg bottoms",
      featuredOrder: 12
    },
    {
      id: "drip-puffer-jacket",
      name: "Drip Puffer Jacket",
      category: "Hoodies",
      subCategory: "Women's Drop",
      tag: "Winter Drop",
      price: 4999,
      defaultSize: "M",
      image: "../images/women-drip-puffer.jpg",
      alt: "Cropped glossy black Drip Puffer Jacket with lavender inner lining",
      subtitle: "Cropped gloss shell · Cloud-loft insulation",
      keywords: "jacket puffer winter outerwear coat black",
      featuredOrder: 13
    },
    {
      id: "vibe-baggy-joggers",
      name: "Vibe Baggy Joggers",
      category: "Cargo Pants",
      subCategory: "Women's Drop",
      tag: "Cozy Fit",
      price: 2799,
      defaultSize: "M",
      image: "../images/women-baggy-joggers.svg",
      alt: "Cream and lavender oversized Vibe Baggy Joggers with crown embroidery",
      subtitle: "360 GSM brushed fleece · Wide-leg drape",
      keywords: "joggers sweatpants trousers fleece cream baggy",
      featuredOrder: 14
    }
  ];

  let toastTimer = null;

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPrice(amount) {
    return "Rs. " + Math.round(Number(amount) || 0).toLocaleString("en-PK");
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
    const toastEl = document.getElementById("dd-cart-toast");
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function addToCart(product, buttonEl) {
    const cart = readCart();
    const chosenSize = product.defaultSize || "One Size";

    const existing = cart.find(function (item) {
      if (!item || item.id !== product.id) return false;
      const itemSize = item.size || chosenSize;
      return itemSize === chosenSize && (item.promoCode || "") === "";
    });

    if (existing) {
      existing.quantity = (Number(existing.quantity) || 1) + 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.price,
        size: chosenSize,
        quantity: 1,
        image: product.image,
        promoCode: ""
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
      buttonEl.textContent = "Added ✓";
      buttonEl.classList.add("is-added");
      setTimeout(function () {
        buttonEl.textContent = "Add to Cart";
        buttonEl.classList.remove("is-added");
      }, 1100);
    }

    showToast(product.name + " added to cart.");
  }

  function createProductCardHTML(product, showCategoryBadge) {
    const safeId = escapeHtml(product.id);
    const safeName = escapeHtml(product.name);
    const safeTag = escapeHtml(product.tag);
    const safeSubcat = escapeHtml(product.subCategory);
    const safeCat = escapeHtml(product.category);
    const safeDesc = escapeHtml(product.subtitle);
    const safeImg = escapeHtml(product.image);
    const safeAlt = escapeHtml(product.alt);
    const safeSize = escapeHtml(product.defaultSize || "One Size");

    const catBadge = showCategoryBadge
      ? '<span class="dd-product-cat-pill">' + safeCat + "</span>"
      : "";

    return (
      '<article class="dd-product-card">' +
        '<div class="dd-product-media">' +
          '<span class="dd-product-tag">' + safeTag + "</span>" +
          (window.DripDropUI ? window.DripDropUI.heartButton(product) : "") +
          catBadge +
          '<a href="product-detail.html?id=' + safeId + '" data-detail-id="' + safeId + '">' +
            '<img src="' + safeImg + '" alt="' + safeAlt + '" loading="lazy">' +
          "</a>" +
        "</div>" +
        '<div class="dd-product-body">' +
          '<span class="dd-product-subcat">' + safeSubcat + "</span>" +
          '<h3 class="dd-product-title">' +
            '<a href="product-detail.html?id=' + safeId + '" data-detail-id="' + safeId + '">' + safeName + "</a>" +
          "</h3>" +
          '<p class="dd-product-desc">' + safeDesc + "</p>" +
          '<div class="dd-product-price-row">' +
            '<span class="dd-product-price">' + formatPrice(product.price) + "</span>" +
            '<span class="dd-product-size">' + safeSize + "</span>" +
          "</div>" +
          '<div class="dd-product-actions">' +
            '<a class="dd-details-btn" href="product-detail.html?id=' + safeId + '" data-detail-id="' + safeId + '">Details</a>' +
            '<button type="button" class="dd-cart-btn" data-add-id="' + safeId + '">Add to Cart</button>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function bindCardActions(containerEl) {
    if (!containerEl) return;
    if (window.DripDropUI) window.DripDropUI.bindWishlistButtons(containerEl);

    containerEl.querySelectorAll("[data-add-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const product = PRODUCTS.find(function (item) {
          return item.id === btn.dataset.addId;
        });
        if (product) {
          addToCart(product, btn);
        }
      });
    });

    containerEl.querySelectorAll("[data-detail-id]").forEach(function (link) {
      link.addEventListener("click", function () {
        try {
          localStorage.setItem(SELECTED_PRODUCT_KEY, link.dataset.detailId);
        } catch {
          // Ignore storage errors
        }
      });
    });
  }

  window.DripDropCatalog = {
    PRODUCTS: PRODUCTS,
    formatPrice: formatPrice,
    addToCart: addToCart,
    createProductCardHTML: createProductCardHTML,
    bindCardActions: bindCardActions
  };
})();
