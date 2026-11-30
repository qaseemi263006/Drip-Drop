/**
 * Drip Drop — Product Detail Add-on for Accessories Products
 * Preserves js/women.js behavior for all Women's Collection items,
 * and populates pages/product-detail.html when viewing Accessories items.
 */

(function () {
  "use strict";

  const ACCESSORY_DETAILS = {
    "dd-crown-cap": {
      rating: "4.9",
      reviewsCount: 92,
      shortDesc:
        "Structured 6-panel matte black cotton twill snapback finished with an embroidered white and purple Drip Drop crown emblem.",
      description:
        "Built for daily rotation, the Crown Signature Snapback Cap keeps a clean structured front crown, breathable stitched eyelets, and an adjustable rear snap closure. Finished with raised crown embroidery in crisp white and vibrant purple.",
      fabric: "100% Brushed Cotton Twill · Structured 6-Panel Crown",
      fitNote: "One Size (Adjustable snapback closure fits 55–61 cm).",
      care: "Spot clean gently with mild soap and cold water; air dry.",
      reviews: [
        {
          author: "Bilal R.",
          rating: "5/5",
          text: "Cleanest cap in my rotation. The purple crown stitch pops against matte black.",
          sizeBought: "One Size"
        },
        {
          author: "Hina M.",
          rating: "4.9/5",
          text: "Holds its structured shape well and fits comfortably all day.",
          sizeBought: "One Size"
        },
        {
          author: "Saad T.",
          rating: "4.8/5",
          text: "Pairs effortlessly with the black Drip Drop hoodie.",
          sizeBought: "One Size"
        }
      ]
    },
    "drip-canvas-tote": {
      rating: "4.8",
      reviewsCount: 64,
      shortDesc:
        "Heavyweight 14 oz black cotton canvas carryall with reinforced shoulder straps and lavender Drip Drop crown crest.",
      description:
        "Designed for campus days, studio runs, and city errands, the Drip Heavyweight Canvas Tote holds a 15-inch laptop, notebooks, and daily essentials without sagging. Features reinforced bar-tack stitching and an inner slip pocket.",
      fabric: "100% Heavyweight 14 oz Cotton Canvas · Reinforced Straps",
      fitNote: "One Size (40 cm × 37 cm × 11 cm · 28 cm shoulder drop).",
      care: "Spot clean or cold hand wash; hang dry.",
      reviews: [
        {
          author: "Maham S.",
          rating: "5/5",
          text: "Fits my laptop, charger, and water bottle easily. Thick sturdy canvas.",
          sizeBought: "One Size"
        },
        {
          author: "Zainab K.",
          rating: "4.8/5",
          text: "Love the lavender crown print on black — gets compliments on campus.",
          sizeBought: "One Size"
        },
        {
          author: "Omar F.",
          rating: "4.7/5",
          text: "Solid everyday tote with strong straps.",
          sizeBought: "One Size"
        }
      ]
    },
    "eclipse-street-shades": {
      rating: "4.9",
      reviewsCount: 51,
      shortDesc:
        "Rectangular Y2K streetwear sunglasses in matte black acetate paired with UV400 purple-tinted lenses.",
      description:
        "Frame every fit with the Eclipse Street Sunglasses. Crafted from lightweight polished acetate with metal hinges, subtle purple temple accents, and UV400 protective lenses in a signature Drip Drop violet tint.",
      fabric: "High-Density Cellulose Acetate Frame · UV400 Polycarbonate Lenses",
      fitNote: "One Size (Frame width 142 mm · Lens width 52 mm · Temple 145 mm).",
      care: "Wipe with included microfiber cloth; store in protective pouch.",
      reviews: [
        {
          author: "Dania A.",
          rating: "5/5",
          text: "The purple lens tint looks amazing outdoors without being too dark.",
          sizeBought: "One Size"
        },
        {
          author: "Hamza N.",
          rating: "4.9/5",
          text: "Feels sturdy and sits comfortably without slipping.",
          sizeBought: "One Size"
        },
        {
          author: "Anum Q.",
          rating: "4.8/5",
          text: "Instant Y2K vibe with oversized hoodies.",
          sizeBought: "One Size"
        }
      ]
    },
    "crown-link-chain": {
      rating: "4.8",
      reviewsCount: 77,
      shortDesc:
        "Chunky stainless steel curb-link necklace featuring a custom black and purple enamel Drip Drop crown pendant.",
      description:
        "Add subtle shine over black tees and hoodies with the Silver Crown Link Chain. Made from tarnish-resistant 316L stainless steel links with a secure lobster clasp and detachable enamel crown medallion.",
      fabric: "316L Stainless Steel · Enamel-Filled Crown Medallion",
      fitNote: "One Size (50 cm chain length + 5 cm extender · 22 mm pendant).",
      care: "Wipe dry after wear; keep away from harsh perfumes.",
      reviews: [
        {
          author: "Usman H.",
          rating: "5/5",
          text: "Good weight on the neck and hasn't tarnished after weeks of wear.",
          sizeBought: "One Size"
        },
        {
          author: "Fiza L.",
          rating: "4.8/5",
          text: "The purple crown detail stands out nicely over dark tees.",
          sizeBought: "One Size"
        },
        {
          author: "Rayan Z.",
          rating: "4.7/5",
          text: "Easy clasp and clean finish.",
          sizeBought: "One Size"
        }
      ]
    },
    "purple-webbing-belt": {
      rating: "4.7",
      reviewsCount: 43,
      shortDesc:
        "Heavy-duty black nylon webbing belt anchored by a vibrant purple quick-release tactical buckle.",
      description:
        "Built to lock in parachute cargos and baggy joggers, the Purple Buckle Webbing Belt pairs durable woven nylon webbing with a quick-release matte purple buckle stamped with the Drip Drop crown.",
      fabric: "100% High-Tensile Nylon Webbing · Alloy Quick-Release Buckle",
      fitNote: "One Size (125 cm adjustable strap fits 26–40 inch waists).",
      care: "Wipe buckle with dry cloth; hand wash strap if needed.",
      reviews: [
        {
          author: "Hassan P.",
          rating: "4.8/5",
          text: "Super easy to adjust and looks awesome hanging over cargo pants.",
          sizeBought: "One Size"
        },
        {
          author: "Iqra J.",
          rating: "4.7/5",
          text: "Purple buckle matches the Drip Drop colorway perfectly.",
          sizeBought: "One Size"
        },
        {
          author: "Taha K.",
          rating: "4.7/5",
          text: "Strong webbing, zero slipping.",
          sizeBought: "One Size"
        }
      ]
    },
    "crown-crew-socks": {
      rating: "4.9",
      reviewsCount: 88,
      shortDesc:
        "Twin-pack ribbed streetwear crew socks in obsidian black and soft lavender with jacquard crown stripes.",
      description:
        "Elevate sneaker pairings with cushioned terry footbeds and snug ribbed calves. Each pack includes one black pair with purple stripes and one lavender pair with deep purple accents, knit with the Drip Drop crown emblem.",
      fabric: "82% Combed Cotton, 15% Polyamide, 3% Elastane",
      fitNote: "One Size (Fits EU 37–44 / UK 4–9.5 comfortably).",
      care: "Machine wash cold; tumble dry low.",
      reviews: [
        {
          author: "Sana B.",
          rating: "5/5",
          text: "Soft cushioning and the lavender pair looks great with white sneakers.",
          sizeBought: "One Size"
        },
        {
          author: "Adeel M.",
          rating: "4.9/5",
          text: "Doesn't slide down even after walking across campus all day.",
          sizeBought: "One Size"
        },
        {
          author: "Noor A.",
          rating: "4.8/5",
          text: "Great value for a 2-pack.",
          sizeBought: "One Size"
        }
      ]
    }
  };

  const CART_KEY = "dripdrop_cart";
  const WISHLIST_KEY = "dripdrop_wishlist";
  const SELECTED_KEY = "dripdrop_selected_product";
  const PROMO_RATES = { DRIP15: 0.15 };

  function replaceWithClone(id) {
    const el = document.getElementById(id);
    if (!el || !el.parentNode) return el;
    const clone = el.cloneNode(true);
    el.parentNode.replaceChild(clone, el);
    return clone;
  }

  function readArray(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeArray(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
    } catch {
      // Ignore storage errors
    }
  }

  function formatRs(amount) {
    return "Rs. " + Math.round(Number(amount) || 0).toLocaleString("en-PK");
  }

  function initAccessoryDetail() {
    const catalog = window.DripDropCatalog;
    if (!catalog || !Array.isArray(catalog.PRODUCTS)) return;

    const params = new URLSearchParams(window.location.search);
    const queryId = params.get("id");
    let storedId = "";
    try {
      storedId = localStorage.getItem(SELECTED_KEY) || "";
    } catch {
      storedId = "";
    }

    const activeId = queryId || storedId;
    const extra = ACCESSORY_DETAILS[activeId];
    if (!extra) return; // Women's items & fallback remain handled by js/women.js

    const baseProduct = catalog.PRODUCTS.find(function (p) {
      return p.id === activeId;
    });
    if (!baseProduct) return;

    try {
      localStorage.setItem(SELECTED_KEY, baseProduct.id);
    } catch {
      // Ignore storage errors
    }

    const product = {
      id: baseProduct.id,
      name: baseProduct.name,
      category: baseProduct.subCategory || baseProduct.category,
      price: baseProduct.price,
      tag: baseProduct.tag.toUpperCase(),
      image: baseProduct.image,
      alt: baseProduct.alt,
      rating: extra.rating,
      reviewsCount: extra.reviewsCount,
      shortDesc: extra.shortDesc,
      description: extra.description,
      fabric: extra.fabric,
      fitNote: extra.fitNote,
      care: extra.care,
      reviews: extra.reviews,
      gallery: [
        {
          src: baseProduct.image,
          label: "Front Studio",
          filter: "none",
          position: "center center",
          scale: "1"
        },
        {
          src: baseProduct.image,
          label: "Detail Zoom",
          filter: "contrast(1.06) saturate(1.08)",
          position: "center 45%",
          scale: "1.26"
        },
        {
          src: baseProduct.image,
          label: "Full View",
          filter: "brightness(1.03)",
          position: "center center",
          scale: "0.94"
        }
      ]
    };

    const state = {
      selectedSize: "One Size",
      quantity: 1,
      appliedPromo: "",
      discountRate: 0,
      activeGalleryIndex: 0
    };

    // Replace controls that women.js bound to grafitti-hoodie
    const wishBtn = replaceWithClone("detail-wishlist-btn");
    const qtyMinusBtn = replaceWithClone("detail-qty-minus");
    const qtyPlusBtn = replaceWithClone("detail-qty-plus");
    const promoInput = replaceWithClone("detail-promo-input");
    const promoApplyBtn = replaceWithClone("detail-promo-apply");
    const addToBagBtn = replaceWithClone("detail-add-to-bag-btn");

    // Update page title & breadcrumb (link back to accessories.html)
    document.title = product.name + " | Drip Drop Accessories";
    const breadcrumbLinks = document.querySelectorAll(".breadcrumb-nav a");
    if (breadcrumbLinks[1]) {
      breadcrumbLinks[1].href = "accessories.html";
      breadcrumbLinks[1].textContent = "Accessories";
    }
    const breadcrumbName = document.getElementById("detail-breadcrumb-name");
    if (breadcrumbName) breadcrumbName.textContent = product.name;

    // Populate product text details
    const badgeEl = document.getElementById("detail-badge");
    const titleEl = document.getElementById("detail-title");
    const shortDescEl = document.getElementById("detail-short-desc");
    if (badgeEl) {
      badgeEl.textContent =
        product.tag + " · ★ " + product.rating + " (" + product.reviewsCount + " reviews)";
    }
    if (titleEl) titleEl.textContent = product.name;
    if (shortDescEl) shortDescEl.textContent = product.shortDesc;

    // Render gallery & thumbnails
    const mainImg = document.getElementById("detail-main-img");
    const viewCaption = document.getElementById("detail-view-caption");
    const thumbsWrap = document.getElementById("detail-thumbs");

    function renderGallery() {
      const item = product.gallery[state.activeGalleryIndex] || product.gallery[0];
      if (mainImg) {
        mainImg.src = item.src;
        mainImg.alt = product.name + " — " + item.label;
        mainImg.style.filter = item.filter;
        mainImg.style.objectPosition = item.position;
        mainImg.style.transform = "scale(" + item.scale + ")";
      }
      if (viewCaption) viewCaption.textContent = item.label;

      if (thumbsWrap) {
        thumbsWrap.innerHTML = product.gallery
          .map(function (g, idx) {
            const active = idx === state.activeGalleryIndex ? " is-active" : "";
            return (
              '<button type="button" class="thumb-btn' + active + '" data-addon-thumb="' + idx + '" aria-label="View ' + g.label + '">' +
                '<img src="' + g.src + '" alt="' + product.name + " " + g.label + '" style="filter:' + g.filter + ";object-position:" + g.position + ";transform:scale(" + g.scale + ')">' +
                "<span>" + g.label + "</span>" +
              "</button>"
            );
          })
          .join("");

        thumbsWrap.querySelectorAll("[data-addon-thumb]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            state.activeGalleryIndex = Number(btn.dataset.addonThumb);
            renderGallery();
          });
        });
      }
    }

    // Render One Size option cleanly
    const sizeGridEl = document.getElementById("detail-size-grid");
    const sizeLabel = document.querySelector(".control-group .control-label");
    const sizeHint = document.querySelector(".control-group .size-hint");
    if (sizeLabel) sizeLabel.textContent = "Size";
    if (sizeHint) sizeHint.textContent = "Adjustable / One Size Fits Most";
    if (sizeGridEl) {
      sizeGridEl.innerHTML =
        '<button type="button" class="size-btn is-selected" data-detail-size="One Size" aria-pressed="true">One Size</button>';
    }

    // Price, quantity & promo display
    const priceCurrentEl = document.getElementById("detail-price-current");
    const priceOriginalEl = document.getElementById("detail-price-original");
    const discountPillEl = document.getElementById("detail-discount-pill");
    const qtyValEl = document.getElementById("detail-qty-value");
    const promoFeedback = document.getElementById("detail-promo-feedback");
    const summarySubtotalEl = document.getElementById("detail-summary-subtotal");
    const summaryDiscountRow = document.getElementById("detail-summary-discount-row");
    const summaryDiscountEl = document.getElementById("detail-summary-discount");
    const summaryTotalEl = document.getElementById("detail-summary-total");

    function updatePricing() {
      const unitOriginal = product.price;
      const unitDiscounted = unitOriginal * (1 - state.discountRate);
      const rawSubtotal = unitOriginal * state.quantity;
      const discountAmount = rawSubtotal * state.discountRate;
      const finalTotal = rawSubtotal - discountAmount;

      if (priceCurrentEl) priceCurrentEl.textContent = formatRs(unitDiscounted);
      if (priceOriginalEl && discountPillEl) {
        if (state.discountRate > 0) {
          priceOriginalEl.textContent = formatRs(unitOriginal);
          priceOriginalEl.hidden = false;
          discountPillEl.textContent = state.appliedPromo + " (-15%)";
          discountPillEl.hidden = false;
        } else {
          priceOriginalEl.hidden = true;
          discountPillEl.hidden = true;
        }
      }

      if (qtyValEl) qtyValEl.textContent = String(state.quantity);
      if (qtyMinusBtn) qtyMinusBtn.disabled = state.quantity <= 1;

      if (summarySubtotalEl) summarySubtotalEl.textContent = formatRs(rawSubtotal);
      if (summaryDiscountRow && summaryDiscountEl) {
        if (state.discountRate > 0) {
          summaryDiscountRow.hidden = false;
          summaryDiscountEl.textContent =
            "-" + formatRs(discountAmount) + " (" + state.appliedPromo + ")";
        } else {
          summaryDiscountRow.hidden = true;
        }
      }
      if (summaryTotalEl) summaryTotalEl.textContent = formatRs(finalTotal);
    }

    if (qtyMinusBtn) {
      qtyMinusBtn.addEventListener("click", function () {
        if (state.quantity > 1) {
          state.quantity -= 1;
          updatePricing();
        }
      });
    }

    if (qtyPlusBtn) {
      qtyPlusBtn.addEventListener("click", function () {
        state.quantity += 1;
        updatePricing();
      });
    }

    function applyPromo() {
      if (!promoInput || !promoFeedback) return;
      const code = promoInput.value.trim().toUpperCase();
      promoFeedback.classList.remove("is-error", "is-success");

      if (!code || !PROMO_RATES[code]) {
        state.appliedPromo = "";
        state.discountRate = 0;
        promoFeedback.textContent =
          "❌ INVALID CODE — Code not recognized. Try DRIP15 for 15% off!";
        promoFeedback.classList.add("is-error");
        promoFeedback.hidden = false;
        updatePricing();
        return;
      }

      state.appliedPromo = code;
      state.discountRate = PROMO_RATES[code];
      promoFeedback.textContent = "✓ Promo " + code + " applied! You save 15% on this drop.";
      promoFeedback.classList.add("is-success");
      promoFeedback.hidden = false;
      updatePricing();
    }

    if (promoApplyBtn) promoApplyBtn.addEventListener("click", applyPromo);
    if (promoInput) {
      promoInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          event.preventDefault();
          applyPromo();
        }
      });
    }

    // Wishlist button sync
    if (wishBtn) {
      wishBtn.dataset.wishlistId = product.id;
      const saved = readArray(WISHLIST_KEY);
      const isSaved = saved.includes(product.id);
      wishBtn.classList.toggle("is-wishlisted", isSaved);
      wishBtn.setAttribute("aria-pressed", String(isSaved));
      wishBtn.innerHTML = isSaved ? "♥ Saved" : "♡ Save";

      wishBtn.addEventListener("click", function () {
        const list = readArray(WISHLIST_KEY);
        const idx = list.indexOf(product.id);
        let added = false;
        if (idx === -1) {
          list.push(product.id);
          added = true;
        } else {
          list.splice(idx, 1);
        }
        writeArray(WISHLIST_KEY, list);
        wishBtn.classList.toggle("is-wishlisted", added);
        wishBtn.setAttribute("aria-pressed", String(added));
        wishBtn.innerHTML = added ? "♥ Saved" : "♡ Save";
        document.querySelectorAll("[data-wishlist-count]").forEach(function (el) {
          el.textContent = String(list.length);
        });
      });
    }

    // Confirmation modal for Add to Bag
    function showAccessoryBagModal(subtotal) {
      let modal = document.getElementById("dd-addon-bag-modal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "dd-addon-bag-modal";
        modal.className = "dd-modal-backdrop";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-labelledby", "dd-addon-bag-title");
        modal.hidden = true;
        modal.innerHTML =
          '<div class="dd-modal-card is-confirm-modal">' +
            '<h2 class="dd-modal-title" id="dd-addon-bag-title">✓ ADDED TO YOUR BAG!</h2>' +
            '<div class="dd-confirm-details" id="dd-addon-bag-details"></div>' +
            '<div class="dd-modal-actions">' +
              '<button type="button" class="btn-outline-dd" id="dd-addon-continue-btn">Continue Shopping</button>' +
              '<a class="btn-primary-dd" href="accessories.html">Back to Accessories</a>' +
            "</div>" +
          "</div>";
        document.body.appendChild(modal);

        document.getElementById("dd-addon-continue-btn").addEventListener("click", function () {
          modal.hidden = true;
        });
        modal.addEventListener("click", function (event) {
          if (event.target === modal) modal.hidden = true;
        });
      }

      const details = document.getElementById("dd-addon-bag-details");
      if (details) {
        details.innerHTML =
          "<div><strong>Item:</strong> " + state.quantity + " × " + product.name + "</div>" +
          "<div><strong>Size:</strong> " + state.selectedSize + "</div>" +
          (state.appliedPromo
            ? '<div><span class="dd-confirm-promo">Promo ' + state.appliedPromo + " Applied (-15%)</span></div>"
            : "") +
          "<div><strong>Updated Bag Subtotal:</strong> " + formatRs(subtotal) + "</div>";
      }

      modal.hidden = false;
      document.getElementById("dd-addon-continue-btn").focus();
    }

    if (addToBagBtn) {
      addToBagBtn.addEventListener("click", function () {
        const unitDiscounted = Math.round(product.price * (1 - state.discountRate));
        const cart = readArray(CART_KEY);

        const existing = cart.find(function (item) {
          return (
            item &&
            item.id === product.id &&
            (item.size || "One Size") === state.selectedSize &&
            (item.promoCode || "") === state.appliedPromo
          );
        });

        if (existing) {
          existing.quantity = (Number(existing.quantity) || 1) + state.quantity;
        } else {
          cart.push({
            id: product.id,
            name: product.name,
            price: unitDiscounted,
            originalPrice: product.price,
            size: state.selectedSize,
            quantity: state.quantity,
            image: product.image,
            promoCode: state.appliedPromo
          });
        }

        writeArray(CART_KEY, cart);

        if (window.DripDropUI && typeof window.DripDropUI.updateCartBadge === "function") {
          window.DripDropUI.updateCartBadge();
        }

        const subtotal = cart.reduce(function (sum, item) {
          return sum + (Number(item.price) || 0) * (Number(item.quantity) || 1);
        }, 0);

        showAccessoryBagModal(subtotal);
      });
    }

    // Update product switcher chips to Accessories items
    const switcherStripLabel = document.querySelector(".product-switcher-strip p");
    const switcherChipsEl = document.getElementById("detail-switcher-chips");
    if (switcherStripLabel) switcherStripLabel.textContent = "Switch Accessory Piece:";
    if (switcherChipsEl) {
      const accessoriesList = catalog.PRODUCTS.filter(function (item) {
        return item.category === "Accessories";
      });
      switcherChipsEl.innerHTML = accessoriesList
        .map(function (item) {
          const active = item.id === product.id ? " is-active" : "";
          return (
            '<a class="switcher-chip' + active + '" href="product-detail.html?id=' + item.id + '">' +
              item.name +
            "</a>"
          );
        })
        .join("");
    }

    // Populate tabs (Description & Fabric, Reviews)
    const descTextEl = document.getElementById("tab-desc-text");
    const fabricValEl = document.getElementById("tab-fabric-val");
    const fitValEl = document.getElementById("tab-fit-val");
    const careValEl = document.getElementById("tab-care-val");
    const reviewsWrap = document.getElementById("tab-reviews-list");

    if (descTextEl) descTextEl.textContent = product.description;
    if (fabricValEl) fabricValEl.textContent = product.fabric;
    if (fitValEl) fitValEl.textContent = product.fitNote;
    if (careValEl) careValEl.textContent = product.care;
    if (reviewsWrap) {
      reviewsWrap.innerHTML = product.reviews
        .map(function (rev) {
          return (
            '<article class="review-card">' +
              '<div class="review-stars">★★★★★ ' + rev.rating + "</div>" +
              "<p>" + rev.text + "</p>" +
              '<p class="review-meta">' + rev.author + " · Verified Drop · " + rev.sizeBought + "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    renderGallery();
    updatePricing();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAccessoryDetail);
  } else {
    initAccessoryDetail();
  }
})();
