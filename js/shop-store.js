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

  // Provisional shipping pricing values — update here to adjust Cart & Checkout totals
  const PRICING_CONFIG = {
    STANDARD_SHIPPING_FEE: 250,
    EXPRESS_SHIPPING_FEE: 600,
    FREE_SHIPPING_THRESHOLD: 5000,
    MAX_ITEM_QUANTITY: 99,
  };

  const DELIVERY_METHODS = {
    standard: {
      id: "standard",
      label: "Standard Delivery",
      eta: "3-5 business days",
    },
    express: {
      id: "express",
      label: "Express Delivery",
      eta: "1-2 business days",
    },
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

  /**
   * Normalize a cart item's quantity to an integer in [0, MAX_ITEM_QUANTITY].
   * Missing/empty quantity defaults to 1; invalid or non-positive values return 0.
   */
  function normalizeItemQuantity(item) {
    if (!item || typeof item !== "object") return 0;
    const rawQty =
      item.quantity === undefined || item.quantity === null || item.quantity === ""
        ? 1
        : Number(item.quantity);
    if (!Number.isFinite(rawQty) || rawQty <= 0) return 0;
    return Math.min(PRICING_CONFIG.MAX_ITEM_QUANTITY, Math.floor(rawQty));
  }

  function getCartCount() {
    return readCart().reduce(function (total, item) {
      return total + normalizeItemQuantity(item);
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
      existing.quantity = Math.min(PRICING_CONFIG.MAX_ITEM_QUANTITY, currentQty + qtyToAdd);
    } else {
      cart.push({
        id: targetId,
        name: String(product.name || "Drip Drop Item"),
        price: Number(product.price) || 0,
        image: String(product.image || ""),
        quantity: Math.min(PRICING_CONFIG.MAX_ITEM_QUANTITY, qtyToAdd),
      });
    }

    return saveCart(cart);
  }

  function updateCartItemQuantity(productId, quantity) {
    const targetId = String(productId);
    const parsedQty = Math.floor(Number(quantity));
    const safeQty = Number.isFinite(parsedQty)
      ? Math.max(1, Math.min(PRICING_CONFIG.MAX_ITEM_QUANTITY, parsedQty))
      : 1;

    const cart = readCart();
    const target = cart.find(function (item) {
      return String(item.id) === targetId;
    });

    if (!target) return cart;
    target.quantity = safeQty;
    return saveCart(cart);
  }

  function removeFromCart(productId) {
    const targetId = String(productId);
    const updated = readCart().filter(function (item) {
      return String(item.id) !== targetId;
    });
    return saveCart(updated);
  }

  function clearCart() {
    return saveCart([]);
  }

  function moveCartItemToWishlist(productId) {
    const targetId = String(productId);
    const cart = readCart();
    const target = cart.find(function (item) {
      return String(item.id) === targetId;
    });

    if (!target) {
      return {
        movedItem: null,
        addedToWishlist: false,
        cart: cart,
        wishlist: readWishlist(),
      };
    }

    const wishlistResult = addToWishlist(target);
    const updatedCart = removeFromCart(targetId);

    return {
      movedItem: target,
      addedToWishlist: wishlistResult.added,
      cart: updatedCart,
      wishlist: wishlistResult.items,
    };
  }

  function calculateCartTotals(items, options) {
    const list = Array.isArray(items) ? items : readCart();
    const opts = options && typeof options === "object" ? options : {};

    const standardShippingFee =
      opts.shippingFee !== undefined && Number.isFinite(Number(opts.shippingFee))
        ? Math.max(0, Number(opts.shippingFee))
        : PRICING_CONFIG.STANDARD_SHIPPING_FEE;

    const freeShippingThreshold =
      opts.freeShippingThreshold !== undefined &&
      Number.isFinite(Number(opts.freeShippingThreshold))
        ? Math.max(0, Number(opts.freeShippingThreshold))
        : PRICING_CONFIG.FREE_SHIPPING_THRESHOLD;

    let itemCount = 0;
    let subtotal = 0;

    list.forEach(function (item) {
      if (!item || typeof item !== "object") return;
      const qty = normalizeItemQuantity(item);
      const price = Number.isFinite(Number(item.price)) && Number(item.price) >= 0
        ? Number(item.price)
        : 0;

      itemCount += qty;
      subtotal += price * qty;
    });

    const isFreeShipping = itemCount > 0 && subtotal >= freeShippingThreshold;
    const shipping = itemCount === 0 || isFreeShipping ? 0 : standardShippingFee;
    const amountToFreeShipping =
      itemCount > 0 && subtotal < freeShippingThreshold
        ? freeShippingThreshold - subtotal
        : 0;

    return {
      itemCount: itemCount,
      subtotal: subtotal,
      shipping: shipping,
      total: subtotal + shipping,
      standardShippingFee: standardShippingFee,
      freeShippingThreshold: freeShippingThreshold,
      isFreeShipping: isFreeShipping,
      amountToFreeShipping: amountToFreeShipping,
    };
  }

  function calculateCheckoutTotals(items, deliveryMethod, options) {
    const methodKey = deliveryMethod === "express" ? "express" : "standard";
    const methodMeta = DELIVERY_METHODS[methodKey];
    const opts = options && typeof options === "object" ? options : {};
    const baseTotals = calculateCartTotals(items, opts);

    const expressShippingFee =
      opts.expressShippingFee !== undefined && Number.isFinite(Number(opts.expressShippingFee))
        ? Math.max(0, Number(opts.expressShippingFee))
        : PRICING_CONFIG.EXPRESS_SHIPPING_FEE;

    if (methodKey === "express" && baseTotals.itemCount > 0) {
      return {
        itemCount: baseTotals.itemCount,
        subtotal: baseTotals.subtotal,
        shipping: expressShippingFee,
        total: baseTotals.subtotal + expressShippingFee,
        standardShippingFee: baseTotals.standardShippingFee,
        expressShippingFee: expressShippingFee,
        freeShippingThreshold: baseTotals.freeShippingThreshold,
        isFreeShipping: false,
        amountToFreeShipping: 0,
        deliveryMethod: methodMeta.id,
        deliveryLabel: methodMeta.label,
        deliveryEta: methodMeta.eta,
      };
    }

    return {
      itemCount: baseTotals.itemCount,
      subtotal: baseTotals.subtotal,
      shipping: baseTotals.shipping,
      total: baseTotals.total,
      standardShippingFee: baseTotals.standardShippingFee,
      expressShippingFee: expressShippingFee,
      freeShippingThreshold: baseTotals.freeShippingThreshold,
      isFreeShipping: baseTotals.isFreeShipping,
      amountToFreeShipping: baseTotals.amountToFreeShipping,
      deliveryMethod: methodMeta.id,
      deliveryLabel: methodMeta.label,
      deliveryEta: methodMeta.eta,
    };
  }

  function readOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter(function (order) {
            return order && typeof order === "object" && order.orderId;
          })
        : [];
    } catch {
      return [];
    }
  }

  function saveOrder(order) {
    if (!order || typeof order !== "object" || !order.orderId) return null;
    const orders = readOrders();
    orders.unshift(order);
    writeStorageArrayOrders(STORAGE_KEYS.ORDERS, orders);
    return order;
  }

  function writeStorageArrayOrders(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      // Ignore storage errors if private mode blocks localStorage
    }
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
    PRICING_CONFIG: PRICING_CONFIG,
    DELIVERY_METHODS: DELIVERY_METHODS,
    resolveAssetPath: resolveAssetPath,
    formatPrice: formatPrice,
    escapeHtml: escapeHtml,
    readCart: readCart,
    saveCart: saveCart,
    getCartCount: getCartCount,
    addToCart: addToCart,
    updateCartItemQuantity: updateCartItemQuantity,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    moveCartItemToWishlist: moveCartItemToWishlist,
    calculateCartTotals: calculateCartTotals,
    calculateCheckoutTotals: calculateCheckoutTotals,
    readOrders: readOrders,
    saveOrder: saveOrder,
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
