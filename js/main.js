/**
 * Drip Drop — Shared Header, Footer & Navigation Logic
 * Uses Vanilla JavaScript only and works from both root (index.html) and pages/*.html.
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    CART: "dripdrop_cart",
    NEWSLETTER: "dripdrop_newsletter_emails",
    LAST_SEARCH: "dripdrop_last_search",
  };

  /**
   * Determine the relative path prefix so links work from both index.html and pages/*.html.
   * Supports explicit override via <html data-base-path=".."> if ever needed.
   */
  function getBasePrefix() {
    const explicitBase = document.documentElement.dataset.basePath;
    if (explicitBase) {
      return explicitBase.endsWith("/") ? explicitBase : `${explicitBase}/`;
    }

    const normalizedPath = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    return normalizedPath.includes("/pages/") ? "../" : "";
  }

  /**
   * Return the current HTML filename for active navigation highlighting.
   */
  function getCurrentPageFile() {
    const normalizedPath = window.location.pathname.replace(/\\/g, "/");
    const lastSegment = normalizedPath.split("/").pop();
    return (lastSegment || "index.html").toLowerCase();
  }

  /**
   * Safely read cart item count from localStorage.
   */
  function getCartCount() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CART);
      if (!raw) return 0;
      const items = JSON.parse(raw);
      if (!Array.isArray(items)) return 0;
      return items.reduce((total, item) => {
        if (!item || typeof item !== "object") return total;
        const rawQty = item.quantity;
        const qty = rawQty === undefined || rawQty === null || rawQty === "" ? 1 : Number(rawQty);
        return total + (Number.isFinite(qty) && qty > 0 ? qty : 0);
      }, 0);
    } catch {
      return 0;
    }
  }

  function getCrownSvg() {
    return `
      <svg class="brand-crown" viewBox="0 0 40 30" fill="none" aria-hidden="true">
        <path d="M4 23L2 7L12 15L20 4L28 15L38 7L36 23H4Z"
              stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M6 27H34" stroke="#a855f7" stroke-width="2.6" stroke-linecap="round"/>
      </svg>
    `;
  }

  function getSearchSvg() {
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    `;
  }

  function getCartSvg() {
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="9" cy="20" r="1.5"></circle>
        <circle cx="18" cy="20" r="1.5"></circle>
        <path d="M2 3H5L7.4 14.5A1.5 1.5 0 0 0 8.9 15.7H18.4A1.5 1.5 0 0 0 19.9 14.5L21 7H6"></path>
      </svg>
    `;
  }

  function getHamburgerSvg() {
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
           stroke-linecap="round" aria-hidden="true">
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    `;
  }


  const WISHLIST_KEY = "dripdrop_wishlist";
  function readWishlist() {
    try {
      const value = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
      return Array.isArray(value) ? value.map((item) =>
        typeof item === "string" ? { id: item, name: item, price: 0, image: "", category: "Product" } :
        item && typeof item === "object" && item.id ? item : null
      ).filter(Boolean) : [];
    } catch { return []; }
  }
  function writeWishlist(items) {
    try { localStorage.setItem(WISHLIST_KEY, JSON.stringify(items)); } catch {}
    updateWishlistBadge();
    window.dispatchEvent(new CustomEvent("dripdrop:wishlist-updated"));
    return items;
  }
  function toggleWishlist(product) {
    if (!product || !product.id) return false;
    const list = readWishlist();
    const index = list.findIndex(item => item.id === product.id);
    let added;
    if (index >= 0) { list.splice(index, 1); added = false; }
    else {
      list.push({
        id: String(product.id), name: product.name || "Drip Drop Product",
       price: Number(String(product.price || 0).replace(/[^\d.]/g, "")) || 0,
       image: product.image
  ? (/^(data:|https?:|blob:)/i.test(String(product.image))
      ? String(product.image)
      : new URL(
          String(product.image).replace(/^(\.\.\/)+/, "").replace(/^\/+/, ""),
          new URL(getBasePrefix(), window.location.href)
        ).href)
  : "",
        category: product.category || product.group || "Product",
        subtitle: product.subtitle || "", alt: product.alt || product.name || ""
      });
      added = true;
    }
    writeWishlist(list);
    return added;
  }
  function isWishlisted(id) { return readWishlist().some(item => item.id === id); }
  function updateWishlistBadge() {
    const count = readWishlist().length;
    const badge = document.getElementById("dd-wishlist-badge");
    const link = document.getElementById("dd-wishlist-link");
    const mobile = document.getElementById("dd-mobile-wishlist-count");
    if (badge) badge.textContent = String(count);
    if (mobile) mobile.textContent = String(count);
    if (link) link.setAttribute("aria-label", `Wishlist (${count} items)`);
  }
  function heartButton(product) {
    const saved = isWishlisted(product.id);
    return `<button type="button" class="dd-wishlist-toggle${saved ? " is-saved" : ""}" data-wishlist-id="${String(product.id).replace(/"/g, "&quot;")}" aria-label="${saved ? "Remove from" : "Add to"} wishlist" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>`;
  }
  function bindWishlistButtons(root) {
    (root || document).querySelectorAll("[data-wishlist-id]").forEach(button => {
      if (button.dataset.wishlistBound) return;
      button.dataset.wishlistBound = "1";
      button.addEventListener("click", () => {
        const id = button.dataset.wishlistId;
        const product = window.DripDropProductRegistry && window.DripDropProductRegistry[id];
        if (!product) return;
        const added = toggleWishlist(product);
        button.classList.toggle("is-saved", added);
        button.setAttribute("aria-pressed", String(added));
        button.setAttribute("aria-label", `${added ? "Remove from" : "Add to"} wishlist`);
        button.textContent = added ? "♥" : "♡";
      });
    });
  }
  window.DripDropProductRegistry = window.DripDropProductRegistry || {};
  window.DripDropUI = Object.assign(window.DripDropUI || {}, {
    readWishlist, toggleWishlist, isWishlisted, updateWishlistBadge,
    heartButton, bindWishlistButtons,
    registerProducts(products) {
      (products || []).forEach(product => {
        if (product && product.id) window.DripDropProductRegistry[product.id] = product;
      });
      bindWishlistButtons(document);
    }
  });
  const wishlistStyle = document.createElement("style");
  wishlistStyle.textContent = `.dd-wishlist-toggle{position:absolute;top:.65rem;right:.65rem;z-index:3;width:40px;height:40px;border:1px solid #0d0d12;border-radius:50%;background:#fff;color:#0d0d12;font-size:25px;line-height:1;cursor:pointer;box-shadow:0 2px 8px #0002}.dd-wishlist-toggle.is-saved{background:#9333ea;color:#fff}.product-media{position:relative}`;
  document.head.appendChild(wishlistStyle);

  function buildHeaderMarkup(prefix, currentFile) {
    const navItems = [
      { label: "Home", href: `${prefix}index.html`, file: "index.html" },
      { label: "About Us", href: `${prefix}pages/about.html`, file: "about.html" },
      { label: "Contact Us", href: `${prefix}pages/contact.html`, file: "contact.html" },
    ];
const shopItems = [
  { label: "Men", href: `${prefix}pages/mens-shop.html` },
  { label: "Women", href: `${prefix}pages/women.html` },
  { label: "Fragrances", href: `${prefix}pages/fragrances.html` },
  { label: "Accessories", href: `${prefix}pages/accessories.html` },
];

    const cartHref = `${prefix}pages/cart.html`;
    const cartCount = getCartCount();

   const desktopLinks = navItems
  .map((item) => {
    const activeClass = currentFile === item.file ? " is-active" : "";
    const ariaCurrent = currentFile === item.file ? ' aria-current="page"' : "";

    const link = `
      <li class="nav-item">
        <a class="nav-link${activeClass}" href="${item.href}"${ariaCurrent}>${item.label}</a>
      </li>
    `;

    const shop = item.label === "Home" ? `
      <li class="nav-item nav-item--dropdown">
        <a class="nav-link dropdown-trigger" href="${prefix}pages/mens-shop.html">
          Shop ▾
        </a>
        <ul class="nav-dropdown">
          ${shopItems.map(shopItem => `
            <li><a href="${shopItem.href}">${shopItem.label}</a></li>
          `).join("")}
        </ul>
      </li>
    ` : "";

    return link + shop;
  })
  .join("");

const mobileLinks = navItems
  .map((item) => {
    const activeClass = currentFile === item.file ? " is-active" : "";
    const ariaCurrent = currentFile === item.file ? ' aria-current="page"' : "";

    const link = `
      <li>
        <a class="mobile-nav-link${activeClass}" href="${item.href}"${ariaCurrent}>
          ${item.label}
        </a>
      </li>
    `;

    const shop = item.label === "Home" ? `
      <li>
        <a class="mobile-nav-link" href="${prefix}pages/mens-shop.html">Shop</a>
        <ul class="mobile-nav-list">
          ${shopItems.map(shopItem => `
            <li>
              <a class="mobile-nav-link" href="${shopItem.href}">
                ${shopItem.label}
              </a>
            </li>
          `).join("")}
        </ul>
      </li>
    ` : "";

    return link + shop;
  })
  .join("");
    return `
      <div class="header-inner">
        <a class="brand-link" href="${prefix}index.html" aria-label="Drip Drop Home">
          ${getCrownSvg()}
          <span class="brand-name">Drip Drop</span>
        </a>

        <nav class="site-nav" aria-label="Main navigation">
          <ul class="nav-list">
            ${desktopLinks}
          </ul>
        </nav>

        <div class="header-actions">
          <button type="button"
                  class="icon-btn desktop-only-action"
                  id="dd-search-toggle"
                  aria-label="Open search"
                  aria-expanded="false"
                  aria-controls="dd-search-bar">
            ${getSearchSvg()}
          </button>

          <a class="icon-btn desktop-only-action" id="dd-wishlist-link"
             href="${prefix}pages/wishlist.html" aria-label="Wishlist">
            <span aria-hidden="true">♡</span><span class="cart-badge wishlist-badge" id="dd-wishlist-badge">${readWishlist().length}</span>
          </a>
          <a class="icon-btn desktop-only-action"
             id="dd-cart-link"
             href="${cartHref}"
             aria-label="Shopping cart (${cartCount} items)">
            ${getCartSvg()}
            <span class="cart-badge" id="dd-cart-badge">${cartCount}</span>
          </a>

          <button type="button"
                  class="icon-btn hamburger-btn"
                  id="dd-menu-toggle"
                  aria-label="Open navigation menu"
                  aria-expanded="false"
                  aria-controls="dd-mobile-menu">
            ${getHamburgerSvg()}
          </button>
        </div>
      </div>

      <div class="header-search-bar" id="dd-search-bar" hidden>
        <form class="search-form" id="dd-search-form" novalidate>
          <label class="sr-only" for="dd-search-input">Search Drip Drop products</label>
          <input class="search-input"
                 id="dd-search-input"
                 type="search"
                 placeholder="Search hoodies, tees, fragrances, accessories..."
                 autocomplete="off">
          <button class="search-submit-btn" type="submit">Search</button>
          <button class="search-close-btn" type="button" id="dd-search-close" aria-label="Close search">&times;</button>
        </form>
        <p class="search-feedback" id="dd-search-feedback" aria-live="polite"></p>
      </div>

      <div class="mobile-menu" id="dd-mobile-menu" hidden>
        <nav aria-label="Mobile navigation">
          <ul class="mobile-nav-list">
            ${mobileLinks}
          </ul>
        </nav>
        <div class="mobile-actions-row">
          <button type="button" class="mobile-action-pill" id="dd-mobile-search-btn">
            <span>Search</span>
          </button>
          <a class="mobile-action-pill" href="${cartHref}">
            <span>Cart (<span id="dd-mobile-cart-count">${cartCount}</span>)</span>
          </a>
        </div>
      </div>
    `;
  }

  function buildFooterMarkup(prefix) {
    return `
      <div class="footer-inner">
        <div class="footer-brand">
          <a class="brand-link" href="${prefix}index.html" aria-label="Drip Drop Home">
            ${getCrownSvg()}
            <span class="brand-name">Drip Drop</span>
          </a>
          <p class="footer-tagline">Wear the Vibe. Bold streetwear &amp; signature style.</p>
        </div>
        <div>
          <h2 class="footer-heading">Shop</h2>
          <ul class="footer-links">
            <li><a class="footer-link" href="${prefix}pages/mens-shop.html">Men</a></li>
            <li><a class="footer-link" href="${prefix}pages/women.html">Women</a></li>
            <li><a class="footer-link" href="${prefix}pages/fragrances.html">Fragrances</a></li>
            <li><a class="footer-link" href="${prefix}pages/accessories.html">Accessories</a></li>
          </ul>
        </div>
        <div>
          <h2 class="footer-heading">Quick Links</h2>
          <ul class="footer-links">
            <li><a class="footer-link" href="${prefix}index.html">Home</a></li>
            <li><a class="footer-link" href="${prefix}pages/about.html">About Us</a></li>
            <li><a class="footer-link" href="${prefix}pages/contact.html">Contact Us</a></li>
            <li><a class="footer-link" href="${prefix}pages/cart.html">Cart</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">Follow Us</h2>
          <div class="social-links">
            <a class="social-link" href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Drip Drop on Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5"></rect>
                <circle cx="12" cy="12" r="4"></circle>
                <circle cx="17.5" cy="6.5" r="1"></circle>
              </svg>
            </a>
            <a class="social-link" href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" aria-label="Drip Drop on TikTok">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
              </svg>
            </a>
            <a class="social-link" href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="Drip Drop on YouTube">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="4"></rect>
                <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none"></polygon>
              </svg>
            </a>
          </div>
        </div>

        <div class="footer-newsletter">
          <h2 class="footer-heading">Newsletter</h2>
          <form class="newsletter-form" id="dd-newsletter-form" novalidate>
            <label class="sr-only" for="dd-newsletter-email">Email address</label>
            <input class="newsletter-input"
                   id="dd-newsletter-email"
                   type="email"
                   placeholder="Your Email"
                   autocomplete="email">
            <button class="newsletter-btn" type="submit">Subscribe</button>
          </form>
          <p class="newsletter-status" id="dd-newsletter-status" aria-live="polite"></p>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 Drip Drop. All rights reserved.</p>
        <p>Streetwear &amp; Lifestyle Brand</p>
      </div>
    `;
  }

  /**
   * Update cart badge counts anywhere on the page.
   * Exposed as window.DripDropUI.updateCartBadge() for teammates' pages.
   */
  function updateCartBadge() {
    const count = getCartCount();
    const cartLink = document.getElementById("dd-cart-link");
    const desktopBadge = document.getElementById("dd-cart-badge");
    const mobileCount = document.getElementById("dd-mobile-cart-count");
    if (cartLink) {
      cartLink.setAttribute("aria-label", `Shopping cart (${count} items)`);
    }
    if (desktopBadge) desktopBadge.textContent = String(count);
    if (mobileCount) mobileCount.textContent = String(count);
  }

  window.addEventListener("storage", updateWishlistBadge);

  function setupHeaderInteractions() {
    const menuToggle = document.getElementById("dd-menu-toggle");
    const mobileMenu = document.getElementById("dd-mobile-menu");
    const searchToggle = document.getElementById("dd-search-toggle");
    const mobileSearchBtn = document.getElementById("dd-mobile-search-btn");
    const searchBar = document.getElementById("dd-search-bar");
    const searchClose = document.getElementById("dd-search-close");
    const searchForm = document.getElementById("dd-search-form");
    const searchInput = document.getElementById("dd-search-input");
    const searchFeedback = document.getElementById("dd-search-feedback");

    function setMobileMenu(open) {
      if (!menuToggle || !mobileMenu) return;
      mobileMenu.hidden = !open;
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }

    function setSearchBar(open) {
      if (!searchBar) return;
      searchBar.hidden = !open;
      if (searchToggle) {
        searchToggle.setAttribute("aria-expanded", String(open));
      }
      if (open && searchInput) {
        searchInput.focus();
      } else if (searchFeedback) {
        searchFeedback.textContent = "";
        searchFeedback.classList.remove("is-error");
      }
    }

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", function () {
        const isOpen = !mobileMenu.hidden;
        setMobileMenu(!isOpen);
        if (!isOpen) setSearchBar(false);
      });
    }

    if (searchToggle && searchBar) {
      searchToggle.addEventListener("click", function () {
        const isOpen = !searchBar.hidden;
        setSearchBar(!isOpen);
        if (!isOpen) setMobileMenu(false);
      });
    }

    if (mobileSearchBtn && searchBar) {
      mobileSearchBtn.addEventListener("click", function () {
        setMobileMenu(false);
        setSearchBar(true);
      });
    }

    if (searchClose) {
      searchClose.addEventListener("click", function () {
        setSearchBar(false);
      });
    }

    if (searchForm && searchInput && searchFeedback) {
      searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const query = searchInput.value.trim();

        if (!query) {
          searchFeedback.textContent = "Please enter a keyword to search Drip Drop.";
          searchFeedback.classList.add("is-error");
          searchInput.focus();
          return;
        }

        searchFeedback.classList.remove("is-error");
        try {
          sessionStorage.setItem(STORAGE_KEYS.LAST_SEARCH, query);
        } catch {
          // Ignore storage restrictions
        }

        const searchEvent = new CustomEvent("dripdrop:search", {
          cancelable: true,
          detail: { query },
        });
        const notHandled = document.dispatchEvent(searchEvent);

        if (notHandled) {
          searchFeedback.textContent = `Search saved for "${query}".`;
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMobileMenu(false);
        setSearchBar(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        setMobileMenu(false);
      }
    });

    window.addEventListener("storage", function (event) {
      if (event.key === STORAGE_KEYS.CART) {
        updateCartBadge();
    updateWishlistBadge();
      }
    });
  }

  function setupNewsletterForm() {
    const form = document.getElementById("dd-newsletter-form");
    const emailInput = document.getElementById("dd-newsletter-email");
    const status = document.getElementById("dd-newsletter-status");
    if (!form || !emailInput || !status) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = emailInput.value.trim().toLowerCase();

      status.classList.remove("is-error", "is-success");

      if (!email) {
        status.textContent = "Please enter your email address.";
        status.classList.add("is-error");
        emailInput.focus();
        return;
      }

      if (!emailRegex.test(email)) {
        status.textContent = "Please enter a valid email address (e.g. name@example.com).";
        status.classList.add("is-error");
        emailInput.focus();
        return;
      }

      let savedEmails = [];
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.NEWSLETTER);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) savedEmails = parsed;
      } catch {
        savedEmails = [];
      }

      if (savedEmails.includes(email)) {
        status.textContent = "This email is already subscribed to Drip Drop.";
        status.classList.add("is-success");
        return;
      }

      savedEmails.push(email);
      try {
        localStorage.setItem(STORAGE_KEYS.NEWSLETTER, JSON.stringify(savedEmails));
      } catch {
        // Ignore storage errors if private mode blocks localStorage
      }

      status.textContent = "Subscribed! Welcome to Drip Drop.";
      status.classList.add("is-success");
      emailInput.value = "";
    });
  }

  function initSharedLayout() {
    const prefix = getBasePrefix();
    const currentFile = getCurrentPageFile();

    const headerEl = document.getElementById("site-header");
    if (headerEl && headerEl.children.length === 0) {
      headerEl.classList.add("site-header");
      headerEl.innerHTML = buildHeaderMarkup(prefix, currentFile);
    }

    const footerEl = document.getElementById("site-footer");
    if (footerEl && footerEl.children.length === 0) {
      footerEl.classList.add("site-footer");
      footerEl.innerHTML = buildFooterMarkup(prefix);
    }

    setupHeaderInteractions();
    setupNewsletterForm();
    updateCartBadge();
    updateWishlistBadge();
  }

  window.DripDropUI = Object.assign(window.DripDropUI || {}, {
    updateCartBadge: updateCartBadge,
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSharedLayout);
  } else {
    initSharedLayout();
  }
})();
