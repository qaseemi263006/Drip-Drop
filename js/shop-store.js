/**
 * Drip Drop — Shared Storefront Storage & Formatting Helpers
 * Reusable across Wishlist, Shopping Cart, and Checkout pages.
 * Keeps full compatibility with index.html and js/main.js cart schema.
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    CART: "dripdrop_cart",
    WISHLIST: "dripdrop_wishlist",
    PROMO: "dripdrop_promo",
    ORDERS: "dripdrop_orders",
  };

  function getBasePrefix() {
    const explicitBase = document.documentElement.dataset.basePath;
    if (explicitBase) {
      return explicitBase.endsWith("/") ? explicitBase : `${explicitBase}/`;
    }
    const normalizedPath = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    return normalizedPath.includes("/pages/") ? "../" : "";
  }

  function resolveAssetPath(assetPath) {
    if (!assetPath || typeof assetPath !== "string") return "";
    const trimmed = assetPath.trim();
    if (!trimmed) return "";
    if (
      trimmed.startsWith("../") ||
      trimmed.startsWith("/") ||
      trimmed.startsWith("http://") ||
      trimmed.startsWith("https://") ||
      trimmed.startsWith("data:")
    ) {
      return trimmed;
    }
    return `${getBasePrefix()}${trimmed}`;
  }

  function formatPrice(amount) {
    const num = Number(amount);
    const safeAmount = Number.isFinite(num) && num >= 0 ? num : 0;
    return "Rs. " + safeAmount.toLocaleString("en-PK");
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function readStorageArray(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter(function (item) {
            return (
              item &&
              typeof item === "object" &&
              item.id !== undefined &&
              item.id !== null &&
              item.id !== ""
            );
          })
        : [];
    } catch {
      return [];
    }
  }

  function writeStorageArray(key, items) {
    const list = Array.isArray(items) ? items : [];
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      // Ignore storage errors if private mode blocks localStorage
    }
    return list;
  }

  function notifyCartBadge() {
    if (window.DripDropUI && typeof window.DripDropUI.updateCartBadge === "function") {
      window.DripDropUI.updateCartBadge();
    }
  }

  function readCart() {
    return readStorageArray(STORAGE_KEYS.CART);
  }

  function saveCart(items) {
    const saved = writeStorageArray(STORAGE_KEYS.CART, items);
    notifyCartBadge();
    return saved;
  }

  function getCartCount() {
    return readCart().reduce(function (total, item) {
      const qty =
        item.quantity === undefined || item.quantity === null || item.quantity === ""
          ? 1
          : Number(item.quantity);
      return total + (Number.isFinite(qty) && qty > 0 ? qty : 0);
    }, 0);
  }

  /**
   * Add a product to dripdrop_cart using the schema expected by index.html & js/main.js.
   */
  function addToCart(product, quantity) {
    if (!product || !product.id) return readCart();
    const qtyToAdd = Number.isFinite(Number(quantity)) && Number(quantity) > 0
      ? Math.floor(Number(quantity))
      : 1;

    const cart = readCart();
    const targetId = String(product.id);
    const existing = cart.find(function (item) {
      return String(item.id) === targetId;
    });

    if (existing) {
      const currentQty = Number(existing.quantity) || 1;
      existing.quantity = Math.min(99, currentQty + qtyToAdd);
    } else {
      cart.push({
        id: targetId,
        name: String(product.name || "Drip Drop Item"),
        price: Number(product.price) || 0,
        image: String(product.image || ""),
        quantity: Math.min(99, qtyToAdd),
      });
    }

    return saveCart(cart);
  }

  function readWishlist() {
    return readStorageArray(STORAGE_KEYS.WISHLIST);
  }

  function saveWishlist(items) {
    return writeStorageArray(STORAGE_KEYS.WISHLIST, items);
  }

  function addToWishlist(product) {
    if (!product || !product.id) {
      return { added: false, items: readWishlist() };
    }

    const wishlist = readWishlist();
    const targetId = String(product.id);
    const exists = wishlist.some(function (item) {
      return String(item.id) === targetId;
    });

    if (exists) {
      return { added: false, items: wishlist };
    }

    wishlist.push({
      id: targetId,
      name: String(product.name || "Drip Drop Item"),
      price: Number(product.price) || 0,
      image: String(product.image || ""),
      category: product.category ? String(product.category) : "",
      subtitle: product.subtitle ? String(product.subtitle) : "",
      tag: product.tag ? String(product.tag) : "",
    });

    return { added: true, items: saveWishlist(wishlist) };
  }

  function removeFromWishlist(productId) {
    const targetId = String(productId);
    const wishlist = readWishlist();
    const updated = wishlist.filter(function (item) {
      return String(item.id) !== targetId;
    });
    return saveWishlist(updated);
  }

  function clearWishlist() {
    return saveWishlist([]);
  }

  function moveWishlistItemToCart(productId) {
    const targetId = String(productId);
    const wishlist = readWishlist();
    const target = wishlist.find(function (item) {
      return String(item.id) === targetId;
    });

    if (!target) {
      return { movedItem: null, cart: readCart(), wishlist: wishlist };
    }

    const cart = addToCart(target, 1);
    const updatedWishlist = wishlist.filter(function (item) {
      return String(item.id) !== targetId;
    });
    saveWishlist(updatedWishlist);

    return {
      movedItem: target,
      cart: cart,
      wishlist: updatedWishlist,
    };
  }

  function moveAllWishlistToCart() {
    const wishlist = readWishlist();
    if (wishlist.length === 0) {
      return { count: 0, cart: readCart() };
    }

    let cart = readCart();
    wishlist.forEach(function (item) {
      cart = addToCart(item, 1);
    });
    clearWishlist();

    return {
      count: wishlist.length,
      cart: cart,
    };
  }

  let toastTimer = null;

  function showToast(message, toastElement) {
    const el = toastElement || document.getElementById("dd-shop-toast");
    if (!el || !message) return;

    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2500);
  }

  window.DripDropStore = {
    STORAGE_KEYS: STORAGE_KEYS,
    resolveAssetPath: resolveAssetPath,
    formatPrice: formatPrice,
    escapeHtml: escapeHtml,
    readCart: readCart,
    saveCart: saveCart,
    getCartCount: getCartCount,
    addToCart: addToCart,
    readWishlist: readWishlist,
    saveWishlist: saveWishlist,
    addToWishlist: addToWishlist,
    removeFromWishlist: removeFromWishlist,
    clearWishlist: clearWishlist,
    moveWishlistItemToCart: moveWishlistItemToCart,
    moveAllWishlistToCart: moveAllWishlistToCart,
    showToast: showToast,
  };
})();
