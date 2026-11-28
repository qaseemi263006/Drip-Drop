/**
 * Drip Drop — Women's Streetwear Collection, Product Detail & Lookbook Logic
 * Modular Vanilla JavaScript (ES6+) integrated with shared js/main.js
 */

(function () {
  "use strict";

  /* ========================================================================
     1. Storage Keys & Constants
     ======================================================================== */
  const STORAGE_KEYS = {
    CART: "dripdrop_cart", // Shared key with js/main.js
    WISHLIST: "dripdrop_wishlist",
    SELECTED_PRODUCT: "dripdrop_selected_product",
  };

  const VALID_PROMOS = {
    DRIP15: 0.15,
  };

  const BUNDLE_DISCOUNT_RATE = 0.15;

  const AI_GENERATED_DISCLOSURE =
    "Images on this website were generated using AI image generation tools.";

  /* ========================================================================
     2. Women's Streetwear Catalog Data
     ======================================================================== */
  const WOMEN_PRODUCTS = [
    {
      id: "grafitti-hoodie",
      name: "Grafitti Hoodie",
      category: "Hoodies",
      price: 3799,
      tag: "FEATURED DROP",
      rating: "4.9",
      reviewsCount: 128,
      isNew: true,
      builderRole: "top",
      sizes: ["XS", "S", "M", "L", "XL"],
      image: "../images/women-grafitti-hoodie.jpg",
      alt: "Oversized black Grafitti Hoodie with lavender and pink Drip Drop street-art print",
      gallery: [
        {
          src: "../images/women-grafitti-hoodie.jpg",
          label: "Front Studio",
          filter: "none",
          position: "center center",
          scale: "1",
        },
        {
          src: "../images/women-grafitti-hoodie.jpg",
          label: "Artwork Close-Up",
          filter: "contrast(1.08) saturate(1.12)",
          position: "center 38%",
          scale: "1.28",
        },
        {
          src: "../images/women-lookbook-lavender.svg",
          label: "Street Styling",
          filter: "none",
          position: "center top",
          scale: "1",
        },
      ],
      shortDesc:
        "Heavyweight 420 GSM French terry hoodie featuring custom lavender & pink Drip Drop graffiti lettering.",
      description:
        "Crafted for late-night city walks and effortless layering, the Grafitti Hoodie pairs a boxy drop-shoulder silhouette with hand-styled lavender and pink puff-print street typography. Double-lined hood, ribbed cuffs, and deep kangaroo pocket keep the vibe sharp and cozy.",
      fabric: "80% Combed Ring-Spun Cotton, 20% Recycled Polyester (420 GSM)",
      fitNote: "Relaxed oversized streetwear fit. Size down for a closer crop.",
      care: "Machine wash cold inside out; hang dry to protect puff print.",
      reviews: [
        {
          author: "Zoya K.",
          rating: "5/5",
          text: "The puff print pops hard under flash and the fleece weight feels genuinely premium.",
          sizeBought: "M",
        },
        {
          author: "Mahnoor A.",
          rating: "5/5",
          text: "Pairs cleanly with parachute cargos. Zero shrinkage after two washes.",
          sizeBought: "S",
        },
        {
          author: "Hira S.",
          rating: "4.8/5",
          text: "Super cozy oversized drape and the lavender tones match the website photos.",
          sizeBought: "L",
        },
      ],
    },
    {
      id: "starlight-hoodie",
      name: "Starlight Hoodie",
      category: "Hoodies",
      price: 3499,
      tag: "BESTSELLER",
      rating: "4.8",
      reviewsCount: 96,
      isNew: true,
      builderRole: "top",
      sizes: ["XS", "S", "M", "L", "XL"],
      image: "../images/women-starlight-hoodie.jpg",
      alt: "Pastel lavender Starlight Hoodie with Y2K chrome sparkle graphics",
      gallery: [
        {
          src: "../images/women-starlight-hoodie.jpg",
          label: "Front Studio",
          filter: "none",
          position: "center center",
          scale: "1",
        },
        {
          src: "../images/women-starlight-hoodie.jpg",
          label: "Chrome Detail",
          filter: "brightness(1.04) contrast(1.08)",
          position: "center 35%",
          scale: "1.26",
        },
        {
          src: "../images/women-lookbook-lavender.svg",
          label: "Styled Fit",
          filter: "none",
          position: "center top",
          scale: "1",
        },
      ],
      shortDesc:
        "Soft lavender fleece hoodie finished with metallic Y2K starlight motifs and dropped shoulders.",
      description:
        "Our signature pastel lavender piece designed around clean Y2K starlight iconography. Brushed fleece interior delivers all-day warmth without bulk, while matte black contrast stitching frames the cuffs and hem.",
      fabric: "85% Organic Cotton Fleece, 15% Polyester (380 GSM)",
      fitNote: "Boxy cropped-waist drape with roomy sleeves.",
      care: "Gentle cold wash; do not iron directly over metallic graphic.",
      reviews: [
        {
          author: "Areeba T.",
          rating: "5/5",
          text: "The exact dreamy lavender shade I wanted. Wore it with cream joggers all week.",
          sizeBought: "S",
        },
        {
          author: "Sana R.",
          rating: "4.8/5",
          text: "Soft inside and super photogenic for campus fits.",
          sizeBought: "M",
        },
        {
          author: "Noor F.",
          rating: "4.7/5",
          text: "Love the star detail on the chest. True to oversized sizing.",
          sizeBought: "M",
        },
      ],
    },
    {
      id: "cyber-bow-crop-tee",
      name: "Cyber Bow Crop Tee",
      category: "Crop Tees",
      price: 2199,
      tag: "Y2K EDIT",
      rating: "4.9",
      reviewsCount: 112,
      isNew: true,
      builderRole: "top",
      sizes: ["XS", "S", "M", "L", "XL"],
      image: "../images/women-cyber-bow-tee.svg",
      alt: "Black Cyber Bow Crop Tee with pastel pink metallic bow graphic",
      gallery: [
        {
          src: "../images/women-cyber-bow-tee.svg",
          label: "Front Studio",
          filter: "none",
          position: "center center",
          scale: "1",
        },
        {
          src: "../images/women-cyber-bow-tee.svg",
          label: "Graphic Zoom",
          filter: "contrast(1.1) saturate(1.15)",
          position: "center 40%",
          scale: "1.3",
        },
        {
          src: "../images/women-lookbook-y2k.jpg",
          label: "Night Lookbook",
          filter: "none",
          position: "center top",
          scale: "1",
        },
      ],
      shortDesc:
        "Fitted 240 GSM jersey baby tee in jet black topped with a metallic pink cyber-bow graphic.",
      description:
        "Built for high-waisted cargos and layered chains, the Cyber Bow Crop Tee hugs cleanly with high-stretch combed cotton rib. Features an iridescent pink cyber ribbon emblem that anchors any Y2K streetwear outfit.",
      fabric: "95% Combed Cotton, 5% Elastane Stretch Jersey (240 GSM)",
      fitNote: "Snug baby-tee crop hitting right above the high-waist beltline.",
      care: "Cold wash with similar dark colors; lay flat to dry.",
      reviews: [
        {
          author: "Laiba M.",
          rating: "5/5",
          text: "Thick enough not to feel flimsy and the pink bow print is crisp.",
          sizeBought: "XS",
        },
        {
          author: "Esha N.",
          rating: "5/5",
          text: "Instant go-to with parachute cargos. Got three compliments on day one.",
          sizeBought: "S",
        },
        {
          author: "Alina Z.",
          rating: "4.8/5",
          text: "Stretchy and comfy, size up if you want a slightly longer crop.",
          sizeBought: "M",
        },
      ],
    },
    {
      id: "parachute-cargos",
      name: "Parachute Cargos",
      category: "Cargo Pants",
      price: 3899,
      tag: "TRENDING",
      rating: "4.8",
      reviewsCount: 84,
      isNew: false,
      builderRole: "bottom",
      sizes: ["XS", "S", "M", "L", "XL"],
      image: "../images/women-parachute-cargos.jpg",
      alt: "Charcoal black wide-leg Parachute Cargos with lavender bungee drawcords",
      gallery: [
        {
          src: "../images/women-parachute-cargos.jpg",
          label: "Front Studio",
          filter: "none",
          position: "center center",
          scale: "1",
        },
        {
          src: "../images/women-parachute-cargos.jpg",
          label: "Pocket & Toggle",
          filter: "contrast(1.08)",
          position: "center 48%",
          scale: "1.28",
        },
        {
          src: "../images/women-lookbook-y2k.jpg",
          label: "Street Styling",
          filter: "none",
          position: "center 65%",
          scale: "1",
        },
      ],
      shortDesc:
        "Wide-leg ripstop utility cargos with articulated knees and pastel lavender bungee toggles.",
      description:
        "Engineered with crisp lightweight nylon-cotton ripstop, these parachute cargos give maximum volume and movement. Adjustable lavender drawcords at the waist and ankles let you switch from wide-leg puddle drape to cinched street cuffs.",
      fabric: "65% Cotton, 35% Technical Nylon Ripstop (Water-repellent finish)",
      fitNote: "Wide-leg relaxed fit with adjustable high/mid-rise waist toggle.",
      care: "Machine wash cold; air dry; do not bleach.",
      reviews: [
        {
          author: "Ayesha B.",
          rating: "5/5",
          text: "The lavender toggles are such a clever detail and the pockets hold everything.",
          sizeBought: "M",
        },
        {
          author: "Fatima J.",
          rating: "4.8/5",
          text: "Lightweight enough for warm weather and looks killer with baby tees.",
          sizeBought: "S",
        },
        {
          author: "Kiran W.",
          rating: "4.7/5",
          text: "Love being able to cinch the hems over chunky sneakers.",
          sizeBought: "L",
        },
      ],
    },
    {
      id: "drip-puffer-jacket",
      name: "Drip Puffer Jacket",
      category: "Hoodies",
      price: 4999,
      tag: "WINTER DROP",
      rating: "4.9",
      reviewsCount: 73,
      isNew: true,
      builderRole: "top",
      sizes: ["XS", "S", "M", "L", "XL"],
      image: "../images/women-drip-puffer.jpg",
      alt: "Cropped glossy black Drip Puffer Jacket with lavender inner lining and pink zipper pulls",
      gallery: [
        {
          src: "../images/women-drip-puffer.jpg",
          label: "Front Studio",
          filter: "none",
          position: "center center",
          scale: "1",
        },
        {
          src: "../images/women-drip-puffer.jpg",
          label: "Collar & Zip",
          filter: "contrast(1.06) brightness(1.04)",
          position: "center 28%",
          scale: "1.28",
        },
        {
          src: "../images/women-lookbook-y2k.jpg",
          label: "Layering Inspo",
          filter: "none",
          position: "center top",
          scale: "1",
        },
      ],
      shortDesc:
        "Cropped glossy obsidian puffer with pastel lavender lining, high storm collar, and pink zip pulls.",
      description:
        "Turn heads in cold drops with a boxy cropped puffer insulated with cloud-loft vegan fill. Wind-resistant satin shell meets an unexpected flash of lavender lining every time you unzip.",
      fabric: "100% Gloss Ripstop Shell, Recycled Cloud-Loft Vegan Fill",
      fitNote: "Cropped boxy puffer cut designed to layer smoothly over hoodies.",
      care: "Spot clean or gentle cold machine wash; tumble dry low with dryer balls.",
      reviews: [
        {
          author: "Rania D.",
          rating: "5/5",
          text: "Warm, puffy, and the pink zip pulls give it real character.",
          sizeBought: "M",
        },
        {
          author: "Dua H.",
          rating: "4.9/5",
          text: "Fits right over my Starlight Hoodie without feeling tight at the shoulders.",
          sizeBought: "L",
        },
        {
          author: "Mehak S.",
          rating: "4.8/5",
          text: "Super sleek finish and stands up well in windy evenings.",
          sizeBought: "S",
        },
      ],
    },
    {
      id: "vibe-baggy-joggers",
      name: "Vibe Baggy Joggers",
      category: "Cargo Pants",
      price: 2799,
      tag: "COZY FIT",
      rating: "4.7",
      reviewsCount: 65,
      isNew: false,
      builderRole: "bottom",
      sizes: ["XS", "S", "M", "L", "XL"],
      image: "../images/women-baggy-joggers.svg",
      alt: "Cream and lavender oversized Vibe Baggy Joggers with subtle crown embroidery",
      gallery: [
        {
          src: "../images/women-baggy-joggers.svg",
          label: "Front Studio",
          filter: "none",
          position: "center center",
          scale: "1",
        },
        {
          src: "../images/women-baggy-joggers.svg",
          label: "Fleece Texture",
          filter: "contrast(1.06)",
          position: "center 35%",
          scale: "1.26",
        },
        {
          src: "../images/women-lookbook-lavender.svg",
          label: "Street Styling",
          filter: "none",
          position: "center 60%",
          scale: "1",
        },
      ],
      shortDesc:
        "Plush cream-lavender wide-leg fleece joggers with deep side pockets and tonal crown embroidery.",
      description:
        "Lounge-grade comfort built for street silhouettes. Cut with a generous wide-leg drape, thick elasticated waistband, and clean open-hem stacking over platform sneakers.",
      fabric: "80% Cotton, 20% Brushed Fleece (360 GSM)",
      fitNote: "Relaxed wide-leg sweatpants fit; adjustable inner drawstring.",
      care: "Machine wash cold gentle cycle; tumble dry low.",
      reviews: [
        {
          author: "Nadia P.",
          rating: "5/5",
          text: "So soft inside and the cream shade looks ultra clean with the Starlight Hoodie.",
          sizeBought: "M",
        },
        {
          author: "Samar L.",
          rating: "4.7/5",
          text: "Deep pockets that actually fit my phone securely.",
          sizeBought: "S",
        },
        {
          author: "Yumna Q.",
          rating: "4.6/5",
          text: "Ideal length for sneakers, no awkward ankle bunching.",
          sizeBought: "M",
        },
      ],
    },
    {
      id: "crown-knit-beanie",
      name: "Crown Knit Beanie",
      category: "Accessories",
      price: 1299,
      tag: "ESSENTIAL",
      rating: "4.9",
      reviewsCount: 141,
      isNew: false,
      builderRole: "accessory",
      sizes: ["One Size"],
      image: "../images/women-crown-beanie.jpg",
      alt: "Black ribbed Crown Knit Beanie with embroidered pink and lavender crown patch",
      gallery: [
        {
          src: "../images/women-crown-beanie.jpg",
          label: "Front Studio",
          filter: "none",
          position: "center center",
          scale: "1",
        },
        {
          src: "../images/women-crown-beanie.jpg",
          label: "Crown Patch",
          filter: "contrast(1.08) saturate(1.1)",
          position: "center 62%",
          scale: "1.32",
        },
        {
          src: "../images/women-lookbook-y2k.jpg",
          label: "Styled Look",
          filter: "none",
          position: "center 18%",
          scale: "1.1",
        },
      ],
      shortDesc:
        "Chunky ribbed black cuff beanie crowned with our embroidered pink & lavender Drip Drop crest.",
      description:
        "The finishing touch for every streetwear drop. Soft itch-free acrylic-cotton rib knit stretches comfortably without losing tension, spotlighting a crisp dual-tone embroidered crown patch.",
      fabric: "60% Soft Cotton Yarn, 40% Anti-Pill Acrylic Rib Knit",
      fitNote: "Adaptive One Size (54–60 cm head circumference) with fold-over cuff.",
      care: "Hand wash cold and dry flat.",
      reviews: [
        {
          author: "Amna V.",
          rating: "5/5",
          text: "Embroidery is super neat and it does not flatten my hair too much.",
          sizeBought: "One Size",
        },
        {
          author: "Tania G.",
          rating: "5/5",
          text: "Best Rs. 1,299 accessory in the drop. Goes with every black or lavender piece.",
          sizeBought: "One Size",
        },
        {
          author: "Zara I.",
          rating: "4.8/5",
          text: "Warm, stretchy, and looks sharp on camera.",
          sizeBought: "One Size",
        },
      ],
    },
    {
      id: "chrome-drip-crossbody",
      name: "Chrome Drip Crossbody",
      category: "Accessories",
      price: 1899,
      tag: "LIMITED",
      rating: "4.8",
      reviewsCount: 54,
      isNew: true,
      builderRole: "accessory",
      sizes: ["One Size"],
      image: "../images/women-chrome-crossbody.svg",
      alt: "Black and metallic lavender Chrome Drip Crossbody bag with silver chain strap",
      gallery: [
        {
          src: "../images/women-chrome-crossbody.svg",
          label: "Front Studio",
          filter: "none",
          position: "center center",
          scale: "1",
        },
        {
          src: "../images/women-chrome-crossbody.svg",
          label: "Chain Hardware",
          filter: "contrast(1.1)",
          position: "center 38%",
          scale: "1.28",
        },
        {
          src: "../images/women-lookbook-y2k.jpg",
          label: "Night Styling",
          filter: "none",
          position: "center 45%",
          scale: "1",
        },
      ],
      shortDesc:
        "Compact Y2K mini sling in glossy black & lavender vegan leather with detachable silver chain.",
      description:
        "Carry essentials hands-free without breaking your silhouette. Dual zip compartments store phone, keys, and gloss while a chunky silver chain and pink cyber charm elevate any tee or hoodie.",
      fabric: "100% Textured Vegan PU Leather, Stainless Chrome Chain Hardware",
      fitNote: "One Size (21 cm × 13 cm × 6 cm) with adjustable 110 cm strap.",
      care: "Wipe clean with a soft damp microfiber cloth.",
      reviews: [
        {
          author: "Rhea C.",
          rating: "5/5",
          text: "Fits my phone, wallet, and lip oil easily. The chain feels sturdy.",
          sizeBought: "One Size",
        },
        {
          author: "Hana U.",
          rating: "4.8/5",
          text: "Instant Y2K upgrade for plain black hoodies.",
          sizeBought: "One Size",
        },
        {
          author: "Minahil K.",
          rating: "4.8/5",
          text: "Cute pink charm and clean metallic lavender panels.",
          sizeBought: "One Size",
        },
      ],
    },
  ];

  const LOOKBOOK_OUTFITS = [
    {
      id: "midnight-y2k-drop",
      title: "Midnight Y2K Drop",
      badge: "CURATED LOOK 01",
      image: "../images/women-lookbook-y2k.jpg",
      alt: "Midnight Y2K Drop editorial outfit featuring Cyber Bow Crop Tee, Parachute Cargos, and Crown Knit Beanie",
      description:
        "High-contrast after-hours uniform pairing our fitted Cyber Bow Crop Tee with wide-leg Parachute Cargos and the Crown Knit Beanie.",
      items: [
        { id: "cyber-bow-crop-tee", size: "S" },
        { id: "parachute-cargos", size: "S" },
        { id: "crown-knit-beanie", size: "One Size" },
      ],
    },
    {
      id: "lavender-street-fit",
      title: "Lavender Street Fit",
      badge: "CURATED LOOK 02",
      image: "../images/women-lookbook-lavender.svg",
      alt: "Lavender Street Fit editorial outfit featuring Starlight Hoodie, Vibe Baggy Joggers, and Chrome Drip Crossbody",
      description:
        "Soft-toned campus-to-studio uniform combining the oversized Starlight Hoodie, plush Vibe Baggy Joggers, and Chrome Drip Crossbody.",
      items: [
        { id: "starlight-hoodie", size: "M" },
        { id: "vibe-baggy-joggers", size: "M" },
        { id: "chrome-drip-crossbody", size: "One Size" },
      ],
    },
  ];

  /* ========================================================================
     3. Utility & LocalStorage Helpers
     ======================================================================== */
  function formatRs(amount) {
    const rounded = Math.round(Number(amount) || 0);
    return `Rs. ${rounded.toLocaleString("en-PK")}`;
  }

  function getProductById(id) {
    return WOMEN_PRODUCTS.find((p) => p.id === id) || WOMEN_PRODUCTS[0];
  }

  function readStorageArray(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeStorageArray(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
    } catch {
      // Gracefully ignore storage quota/privacy-mode errors
    }
  }

  function getCart() {
    return readStorageArray(STORAGE_KEYS.CART);
  }

  function saveCart(cart) {
    writeStorageArray(STORAGE_KEYS.CART, cart);
    if (window.DripDropUI && typeof window.DripDropUI.updateCartBadge === "function") {
      window.DripDropUI.updateCartBadge();
    }
  }

  function getCartSubtotal(cart) {
    return cart.reduce((sum, item) => {
      const qty = Number(item.quantity) || 1;
      const unit = Number(item.price) || 0;
      return sum + unit * qty;
    }, 0);
  }

  /**
   * Add one or more item entries into localStorage dripdrop_cart,
   * merging matching product + size + promoCode entries cleanly.
   */
  function addEntriesToCart(entries) {
    const cart = getCart();
    entries.forEach((entry) => {
      const existing = cart.find(
        (item) =>
          item.id === entry.id &&
          item.size === entry.size &&
          (item.promoCode || "") === (entry.promoCode || "")
      );
      if (existing) {
        existing.quantity = (Number(existing.quantity) || 1) + (Number(entry.quantity) || 1);
      } else {
        cart.push({ ...entry });
      }
    });
    saveCart(cart);
    return cart;
  }

  function getWishlist() {
    return readStorageArray(STORAGE_KEYS.WISHLIST);
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const index = list.indexOf(productId);
    let added = false;

    if (index === -1) {
      list.push(productId);
      added = true;
    } else {
      list.splice(index, 1);
      added = false;
    }

    writeStorageArray(STORAGE_KEYS.WISHLIST, list);
    updateWishlistIndicators();
    return added;
  }

  function setSelectedProductId(productId) {
    try {
      localStorage.setItem(STORAGE_KEYS.SELECTED_PRODUCT, productId);
    } catch {
      // Ignore storage restrictions
    }
  }

  function getSelectedProductId() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("id");
    if (fromQuery && WOMEN_PRODUCTS.some((p) => p.id === fromQuery)) {
      setSelectedProductId(fromQuery);
      return fromQuery;
    }

    try {
      const fromStorage = localStorage.getItem(STORAGE_KEYS.SELECTED_PRODUCT);
      if (fromStorage && WOMEN_PRODUCTS.some((p) => p.id === fromStorage)) {
        return fromStorage;
      }
    } catch {
      // Ignore
    }

    return "grafitti-hoodie";
  }

  /* ========================================================================
     4. Shared Modals, Toast, Wishlist & Bag Drawers
     ======================================================================== */
  let toastTimeout = null;

  function ensureSharedOverlays() {
    if (document.getElementById("dd-women-overlays")) return;

    const wrapper = document.createElement("div");
    wrapper.id = "dd-women-overlays";
    wrapper.innerHTML = `
      <!-- Missing Size Error Modal -->
      <div class="dd-modal-backdrop" id="dd-size-error-modal" role="dialog" aria-modal="true" aria-labelledby="dd-size-error-title" hidden>
        <div class="dd-modal-card is-error-modal">
          <h2 class="dd-modal-title" id="dd-size-error-title">Size Selection Required</h2>
          <p class="dd-modal-message" id="dd-size-error-msg">⚠️ HOLD UP! Please select a size (XS–XL) before adding to your bag.</p>
          <div class="dd-modal-actions">
            <button type="button" class="btn-primary-dd" id="dd-size-error-ok">[ Okay, Got It ]</button>
          </div>
        </div>
      </div>

      <!-- Add to Bag Confirmation Modal -->
      <div class="dd-modal-backdrop" id="dd-bag-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="dd-bag-confirm-title" hidden>
        <div class="dd-modal-card is-confirm-modal">
          <h2 class="dd-modal-title" id="dd-bag-confirm-title">✓ ADDED TO YOUR BAG!</h2>
          <div class="dd-confirm-details" id="dd-bag-confirm-details"></div>
          <div class="dd-modal-actions">
            <button type="button" class="btn-outline-dd" id="dd-continue-shopping-btn">[ Continue Shopping ]</button>
            <button type="button" class="btn-primary-dd" id="dd-view-bag-btn">[ View Bag → ]</button>
          </div>
        </div>
      </div>

      <!-- Wishlist Drawer Modal -->
      <div class="dd-modal-backdrop" id="dd-wishlist-modal" role="dialog" aria-modal="true" aria-labelledby="dd-wishlist-modal-title" hidden>
        <div class="dd-modal-card is-confirm-modal">
          <h2 class="dd-modal-title" id="dd-wishlist-modal-title">💜 Your Drip Drop Wishlist</h2>
          <div class="dd-drawer-list" id="dd-wishlist-drawer-list"></div>
          <div class="dd-modal-actions">
            <button type="button" class="btn-outline-dd" id="dd-wishlist-close-btn">Close</button>
          </div>
        </div>
      </div>

      <!-- Shopping Bag Preview Modal -->
      <div class="dd-modal-backdrop" id="dd-bag-drawer-modal" role="dialog" aria-modal="true" aria-labelledby="dd-bag-drawer-title" hidden>
        <div class="dd-modal-card is-confirm-modal">
          <h2 class="dd-modal-title" id="dd-bag-drawer-title">🛍️ Your Shopping Bag</h2>
          <div class="dd-drawer-list" id="dd-bag-drawer-list"></div>
          <p class="dd-modal-message" id="dd-bag-drawer-subtotal"></p>
          <div class="dd-modal-actions">
            <button type="button" class="btn-outline-dd" id="dd-bag-drawer-close">Continue Shopping</button>
            <a class="btn-pink-dd" href="cart.html" id="dd-bag-full-link">Open Cart Page →</a>
          </div>
        </div>
      </div>

      <!-- Lavender Wishlist Toast -->
      <div class="dd-toast" id="dd-wishlist-toast" role="status" aria-live="polite" hidden></div>
    `;

    document.body.appendChild(wrapper);

    // Wire modal dismiss handlers
    const sizeOk = document.getElementById("dd-size-error-ok");
    const sizeModal = document.getElementById("dd-size-error-modal");
    sizeOk.addEventListener("click", () => {
      sizeModal.hidden = true;
    });

    const confirmModal = document.getElementById("dd-bag-confirm-modal");
    document.getElementById("dd-continue-shopping-btn").addEventListener("click", () => {
      confirmModal.hidden = true;
    });
    document.getElementById("dd-view-bag-btn").addEventListener("click", () => {
      confirmModal.hidden = true;
      openBagDrawer();
    });

    const wishlistModal = document.getElementById("dd-wishlist-modal");
    document.getElementById("dd-wishlist-close-btn").addEventListener("click", () => {
      wishlistModal.hidden = true;
    });

    const bagDrawerModal = document.getElementById("dd-bag-drawer-modal");
    document.getElementById("dd-bag-drawer-close").addEventListener("click", () => {
      bagDrawerModal.hidden = true;
    });

    [sizeModal, confirmModal, wishlistModal, bagDrawerModal].forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) backdrop.hidden = true;
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        sizeModal.hidden = true;
        confirmModal.hidden = true;
        wishlistModal.hidden = true;
        bagDrawerModal.hidden = true;
      }
    });
  }

  function showMissingSizeModal() {
    ensureSharedOverlays();
    const modal = document.getElementById("dd-size-error-modal");
    const msg = document.getElementById("dd-size-error-msg");
    msg.textContent = "⚠️ HOLD UP! Please select a size (XS–XL) before adding to your bag.";
    modal.hidden = false;
    document.getElementById("dd-size-error-ok").focus();
  }

  function showAddedToBagModal({ itemSummary, sizeText, promoText, subtotal }) {
    ensureSharedOverlays();
    const modal = document.getElementById("dd-bag-confirm-modal");
    const details = document.getElementById("dd-bag-confirm-details");

    details.innerHTML = `
      <div><strong>Item:</strong> ${itemSummary}</div>
      <div><strong>Size:</strong> ${sizeText}</div>
      ${promoText ? `<div><span class="dd-confirm-promo">${promoText}</span></div>` : ""}
      <div><strong>Updated Bag Subtotal:</strong> ${formatRs(subtotal)}</div>
    `;

    modal.hidden = false;
    document.getElementById("dd-continue-shopping-btn").focus();
  }

  function showWishlistToast(added) {
    ensureSharedOverlays();
    const toast = document.getElementById("dd-wishlist-toast");
    toast.textContent = added
      ? "💜 SAVED TO WISHLIST! Item added to your Drip Drop favorites."
      : "Wishlist updated — item removed from your Drip Drop favorites.";
    toast.hidden = false;

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function updateWishlistIndicators() {
    const count = getWishlist().length;
    document.querySelectorAll("[data-wishlist-count]").forEach((el) => {
      el.textContent = String(count);
    });
  }

  function openWishlistDrawer() {
    ensureSharedOverlays();
    const modal = document.getElementById("dd-wishlist-modal");
    const listEl = document.getElementById("dd-wishlist-drawer-list");
    const savedIds = getWishlist();

    if (savedIds.length === 0) {
      listEl.innerHTML = `<p>No saved items yet. Tap the ♡ icon on any piece to save your favorites!</p>`;
    } else {
      listEl.innerHTML = savedIds
        .map((id) => {
          const p = getProductById(id);
          return `
            <div class="dd-drawer-item">
              <img src="${p.image}" alt="${p.alt}">
              <div>
                <h4><a href="product-detail.html?id=${p.id}">${p.name}</a></h4>
                <p>${formatRs(p.price)} · ${p.category}</p>
              </div>
              <button type="button" class="dd-drawer-remove" data-remove-wish="${p.id}">Remove</button>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll("[data-remove-wish]").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleWishlist(btn.dataset.removeWish);
          openWishlistDrawer();
          syncAllHeartButtons();
        });
      });
    }

    modal.hidden = false;
  }

  function openBagDrawer() {
    ensureSharedOverlays();
    const modal = document.getElementById("dd-bag-drawer-modal");
    const listEl = document.getElementById("dd-bag-drawer-list");
    const subtotalEl = document.getElementById("dd-bag-drawer-subtotal");
    const cart = getCart();

    if (cart.length === 0) {
      listEl.innerHTML = `<p>Your Drip Drop bag is currently empty.</p>`;
      subtotalEl.textContent = "Subtotal: Rs. 0";
    } else {
      listEl.innerHTML = cart
        .map((item, idx) => {
          const unitPrice = Number(item.price) || 0;
          const qty = Number(item.quantity) || 1;
          const promoBadge = item.promoCode ? ` (${item.promoCode})` : "";
          return `
            <div class="dd-drawer-item">
              <img src="${item.image || "../images/women-grafitti-hoodie.jpg"}" alt="${item.name}">
              <div>
                <h4>${item.name}</h4>
                <p>Qty: ${qty} · Size: ${item.size || "M"} · ${formatRs(unitPrice * qty)}${promoBadge}</p>
              </div>
              <button type="button" class="dd-drawer-remove" data-remove-bag="${idx}">Remove</button>
            </div>
          `;
        })
        .join("");

      subtotalEl.textContent = `Bag Subtotal: ${formatRs(getCartSubtotal(cart))}`;

      listEl.querySelectorAll("[data-remove-bag]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const updated = getCart();
          updated.splice(Number(btn.dataset.removeBag), 1);
          saveCart(updated);
          openBagDrawer();
        });
      });
    }

    modal.hidden = false;
  }

  function syncAllHeartButtons() {
    const saved = getWishlist();
    document.querySelectorAll("[data-wishlist-id]").forEach((btn) => {
      const id = btn.dataset.wishlistId;
      const active = saved.includes(id);
      btn.classList.toggle("is-wishlisted", active);
      btn.setAttribute("aria-pressed", String(active));
      btn.textContent = active ? "♥" : "♡";
    });
  }

  /* ========================================================================
     5. Shared Header / Footer Enhancements (Without Modifying js/main.js)
     ======================================================================== */
  function enhanceSharedHeaderAndFooter() {
    // 1. Add "Women" nav item into shared header nav lists if not already present
    const desktopNav = document.querySelector("#site-header .nav-list");
    if (desktopNav && !desktopNav.querySelector('a[href*="women.html"]')) {
      const li = document.createElement("li");
      li.className = "nav-item";
      li.innerHTML = `<a class="nav-link is-active" href="women.html" aria-current="page">Women</a>`;
      const homeItem = desktopNav.querySelector(".nav-item");
      if (homeItem && homeItem.nextSibling) {
        desktopNav.insertBefore(li, homeItem.nextSibling);
      } else {
        desktopNav.appendChild(li);
      }
    }

    const mobileNav = document.querySelector("#dd-mobile-menu .mobile-nav-list");
    if (mobileNav && !mobileNav.querySelector('a[href*="women.html"]')) {
      const li = document.createElement("li");
      li.innerHTML = `<a class="mobile-nav-link is-active" href="women.html" aria-current="page">Women</a>`;
      const firstLi = mobileNav.querySelector("li");
      if (firstLi && firstLi.nextSibling) {
        mobileNav.insertBefore(li, firstLi.nextSibling);
      } else {
        mobileNav.appendChild(li);
      }
    }

    // 2. Add Wishlist heart button next to Cart in header actions
    const headerActions = document.querySelector("#site-header .header-actions");
    const cartLink = document.getElementById("dd-cart-link");
    if (headerActions && cartLink && !document.getElementById("dd-wishlist-header-btn")) {
      const wishBtn = document.createElement("button");
      wishBtn.type = "button";
      wishBtn.id = "dd-wishlist-header-btn";
      wishBtn.className = "icon-btn desktop-only-action header-wishlist-btn";
      wishBtn.setAttribute("aria-label", "Open wishlist");
      wishBtn.innerHTML = `
        <span aria-hidden="true">♡</span>
        <span class="wishlist-badge" data-wishlist-count>${getWishlist().length}</span>
      `;
      wishBtn.addEventListener("click", openWishlistDrawer);
      headerActions.insertBefore(wishBtn, cartLink);
    }

    // Also add Wishlist pill inside subnav trigger
    const subnavWishBtn = document.getElementById("dd-subnav-wishlist-btn");
    if (subnavWishBtn) {
      subnavWishBtn.addEventListener("click", openWishlistDrawer);
    }

    // 3. Add Women link into footer Quick Links if missing
    const footerLinks = document.querySelector("#site-footer .footer-links");
    if (footerLinks && !footerLinks.querySelector('a[href*="women.html"]')) {
      const li = document.createElement("li");
      li.innerHTML = `<a class="footer-link" href="women.html">Women's Drop</a>`;
      footerLinks.insertBefore(li, footerLinks.children[1] || null);
    }

    // 4. Auto-detect AI-generated raster images in images/ and inject required footer disclosure
    const footerEl = document.getElementById("site-footer");
    const aiImagePattern = /images\/.*\.(jpg|jpeg|png|webp)$/i;
    const usesAiImages =
      Array.from(document.images).some((img) => aiImagePattern.test(img.getAttribute("src") || "")) ||
      WOMEN_PRODUCTS.some((p) => aiImagePattern.test(p.image));

    if (footerEl && usesAiImages && !footerEl.querySelector(".footer-ai-disclosure")) {
      const disclosure = document.createElement("p");
      disclosure.className = "footer-ai-disclosure";
      disclosure.textContent = AI_GENERATED_DISCLOSURE;
      footerEl.appendChild(disclosure);
    }

    // 5. Enhance Newsletter form with live email validation as user types
    const emailInput = document.getElementById("dd-newsletter-email");
    const statusEl = document.getElementById("dd-newsletter-status");
    if (emailInput && statusEl) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      emailInput.addEventListener("input", () => {
        const val = emailInput.value.trim();
        statusEl.classList.remove("is-error", "is-success");
        if (!val) {
          statusEl.textContent = "";
        } else if (!emailRegex.test(val)) {
          statusEl.textContent = "Enter a valid email (e.g. vibe@dripdrop.pk).";
          statusEl.classList.add("is-error");
        } else {
          statusEl.textContent = "Email looks good — click Subscribe!";
          statusEl.classList.add("is-success");
        }
      });
    }

    updateWishlistIndicators();
  }

  /* ========================================================================
     6. Page 1: Women's Streetwear Collection (pages/women.html)
     ======================================================================== */
  function initWomenCollectionPage() {
    const gridEl = document.getElementById("women-product-grid");
    if (!gridEl) return;

    const filterBtns = document.querySelectorAll("[data-filter-category]");
    const searchInput = document.getElementById("women-search-input");
    const sortSelect = document.getElementById("women-sort-select");
    const countEl = document.getElementById("women-results-count");
    const emptyStateEl = document.getElementById("women-empty-state");
    const resetBtn = document.getElementById("women-reset-filters-btn");

    const params = new URLSearchParams(window.location.search);
    const initialSearch = params.get("search") || "";

    const state = {
      category: "All",
      search: initialSearch,
      sort: "newest",
      cardSizes: {}, // Tracks optional quick-selected size per product card
    };

    if (searchInput && initialSearch) {
      searchInput.value = initialSearch;
    }

    function getFilteredProducts() {
      const query = state.search.trim().toLowerCase();

      const filtered = WOMEN_PRODUCTS.filter((product) => {
        const matchesCat = state.category === "All" || product.category === state.category;
        const matchesQuery =
          !query ||
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.shortDesc.toLowerCase().includes(query);
        return matchesCat && matchesQuery;
      });

      if (state.sort === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (state.sort === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
      } else {
        filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew));
      }

      return filtered;
    }

    function renderCatalog() {
      const items = getFilteredProducts();
      const wishlisted = getWishlist();

      if (countEl) {
        countEl.textContent = `Showing ${items.length} of ${WOMEN_PRODUCTS.length} pieces`;
      }

      if (items.length === 0) {
        gridEl.innerHTML = "";
        emptyStateEl.hidden = false;
        return;
      }

      emptyStateEl.hidden = true;

      gridEl.innerHTML = items
        .map((product) => {
          const activeWish = wishlisted.includes(product.id);
          const selectedSize = state.cardSizes[product.id] || "";
          const sizeChips = product.sizes
            .map((size) => {
              const isSelected = selectedSize === size ? " is-selected" : "";
              return `<button type="button" class="card-size-chip${isSelected}" data-card-size="${size}" data-product-id="${product.id}">${size}</button>`;
            })
            .join("");

          return `
            <article class="product-card" data-product-card="${product.id}">
              <div class="product-media">
                <a href="product-detail.html?id=${product.id}" data-detail-link="${product.id}">
                  <img src="${product.image}" alt="${product.alt}" loading="lazy">
                </a>
                <span class="product-tag">${product.tag}</span>
                <button type="button"
                        class="wishlist-card-btn${activeWish ? " is-wishlisted" : ""}"
                        data-wishlist-id="${product.id}"
                        aria-pressed="${activeWish}"
                        aria-label="Save ${product.name} to wishlist">
                  ${activeWish ? "♥" : "♡"}
                </button>
              </div>
              <div class="product-body">
                <span class="product-category-label">${product.category}</span>
                <h3 class="product-title">
                  <a href="product-detail.html?id=${product.id}" data-detail-link="${product.id}">${product.name}</a>
                </h3>
                <p class="product-subtitle">${product.shortDesc}</p>
                <div class="product-price-row">
                  <span class="product-price">${formatRs(product.price)}</span>
                  <span class="product-rating">★ ${product.rating} (${product.reviewsCount})</span>
                </div>
                <div class="card-size-row" aria-label="Quick select size for ${product.name}">
                  ${sizeChips}
                </div>
                <div class="card-actions">
                  <a class="card-btn card-btn-details" href="product-detail.html?id=${product.id}" data-detail-link="${product.id}">View Details</a>
                  <button type="button" class="card-btn card-btn-bag" data-quick-add="${product.id}">Add to Bag</button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      // Bind card events
      gridEl.querySelectorAll("[data-detail-link]").forEach((link) => {
        link.addEventListener("click", () => {
          setSelectedProductId(link.dataset.detailLink);
        });
      });

      gridEl.querySelectorAll("[data-wishlist-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const added = toggleWishlist(btn.dataset.wishlistId);
          syncAllHeartButtons();
          showWishlistToast(added);
        });
      });

      gridEl.querySelectorAll("[data-card-size]").forEach((chip) => {
        chip.addEventListener("click", () => {
          const pid = chip.dataset.productId;
          const size = chip.dataset.cardSize;
          state.cardSizes[pid] = state.cardSizes[pid] === size ? "" : size;
          renderCatalog();
        });
      });

      gridEl.querySelectorAll("[data-quick-add]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const product = getProductById(btn.dataset.quickAdd);
          let chosenSize = state.cardSizes[product.id];

          // One-size accessories auto-select One Size; sized apparel validates XS-XL
          if (!chosenSize && product.sizes.length === 1 && product.sizes[0] === "One Size") {
            chosenSize = "One Size";
          }

          if (!chosenSize) {
            showMissingSizeModal();
            return;
          }

          const updatedCart = addEntriesToCart([
            {
              id: product.id,
              name: product.name,
              price: product.price,
              originalPrice: product.price,
              size: chosenSize,
              quantity: 1,
              image: product.image,
              promoCode: "",
            },
          ]);

          showAddedToBagModal({
            itemSummary: `1 × ${product.name}`,
            sizeText: chosenSize,
            promoText: "",
            subtotal: getCartSubtotal(updatedCart),
          });
        });
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.filterCategory;
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderCatalog();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.search = searchInput.value;
        renderCatalog();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.category = "All";
        state.search = "";
        state.sort = "newest";
        if (searchInput) searchInput.value = "";
        if (sortSelect) sortSelect.value = "newest";
        filterBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.filterCategory === "All"));
        renderCatalog();
      });
    }

    // Listen to shared header search bar event from js/main.js
    document.addEventListener("dripdrop:search", (event) => {
      event.preventDefault();
      const query = event.detail && event.detail.query ? event.detail.query : "";
      state.search = query;
      if (searchInput) searchInput.value = query;
      renderCatalog();
      gridEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    renderCatalog();
  }

  /* ========================================================================
     7. Page 2: Women's Product Detail & Fit Guide (pages/product-detail.html)
     ======================================================================== */
  function initProductDetailPage() {
    const detailRoot = document.getElementById("product-detail-root");
    if (!detailRoot) return;

    const product = getProductById(getSelectedProductId());

    // State 1 (Default / Unselected): No size picked initially, qty = 1
    const state = {
      selectedSize: "",
      quantity: 1,
      appliedPromo: "",
      discountRate: 0,
      activeGalleryIndex: 0,
      sizeUnit: "cm",
    };

    // DOM Elements
    const breadcrumbName = document.getElementById("detail-breadcrumb-name");
    const mainImg = document.getElementById("detail-main-img");
    const viewCaption = document.getElementById("detail-view-caption");
    const thumbsWrap = document.getElementById("detail-thumbs");
    const badgeEl = document.getElementById("detail-badge");
    const titleEl = document.getElementById("detail-title");
    const wishBtn = document.getElementById("detail-wishlist-btn");
    const priceCurrentEl = document.getElementById("detail-price-current");
    const priceOriginalEl = document.getElementById("detail-price-original");
    const discountPillEl = document.getElementById("detail-discount-pill");
    const shortDescEl = document.getElementById("detail-short-desc");
    const sizeGridEl = document.getElementById("detail-size-grid");
    const qtyMinusBtn = document.getElementById("detail-qty-minus");
    const qtyPlusBtn = document.getElementById("detail-qty-plus");
    const qtyValEl = document.getElementById("detail-qty-value");
    const promoInput = document.getElementById("detail-promo-input");
    const promoApplyBtn = document.getElementById("detail-promo-apply");
    const promoFeedback = document.getElementById("detail-promo-feedback");
    const summarySubtotalEl = document.getElementById("detail-summary-subtotal");
    const summaryDiscountRow = document.getElementById("detail-summary-discount-row");
    const summaryDiscountEl = document.getElementById("detail-summary-discount");
    const summaryTotalEl = document.getElementById("detail-summary-total");
    const addToBagBtn = document.getElementById("detail-add-to-bag-btn");
    const switcherChipsEl = document.getElementById("detail-switcher-chips");

    // Populate Product Info
    document.title = `${product.name} | Drip Drop Women`;
    if (breadcrumbName) breadcrumbName.textContent = product.name;
    badgeEl.textContent = `${product.tag} · ★ ${product.rating} (${product.reviewsCount} reviews)`;
    titleEl.textContent = product.name;
    shortDescEl.textContent = product.shortDesc;

    // Wishlist button setup
    wishBtn.dataset.wishlistId = product.id;
    syncAllHeartButtons();
    wishBtn.addEventListener("click", () => {
      const added = toggleWishlist(product.id);
      syncAllHeartButtons();
      wishBtn.innerHTML = added ? "♥ Saved" : "♡ Save";
      showWishlistToast(added);
    });
    wishBtn.innerHTML = isWishlisted(product.id) ? "♥ Saved" : "♡ Save";

    // Render 3 Interactive Gallery Thumbnails
    function renderGallery() {
      const item = product.gallery[state.activeGalleryIndex] || product.gallery[0];
      mainImg.src = item.src;
      mainImg.alt = `${product.name} — ${item.label}`;
      mainImg.style.filter = item.filter;
      mainImg.style.objectPosition = item.position;
      mainImg.style.transform = `scale(${item.scale})`;
      viewCaption.textContent = item.label;

      thumbsWrap.innerHTML = product.gallery
        .map((g, idx) => {
          const active = idx === state.activeGalleryIndex ? " is-active" : "";
          return `
            <button type="button" class="thumb-btn${active}" data-thumb-idx="${idx}" aria-label="View ${g.label}">
              <img src="${g.src}" alt="${product.name} ${g.label}" style="filter:${g.filter};object-position:${g.position};transform:scale(${g.scale})">
              <span>${g.label}</span>
            </button>
          `;
        })
        .join("");

      thumbsWrap.querySelectorAll("[data-thumb-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeGalleryIndex = Number(btn.dataset.thumbIdx);
          renderGallery();
        });
      });
    }

    // Render Size Selector Pills (Unselected initially in State 1)
    function renderSizes() {
      const sizeOptions = product.sizes.includes("One Size")
        ? ["XS", "S", "M", "L", "XL"]
        : product.sizes;

      sizeGridEl.innerHTML = sizeOptions
        .map((sz) => {
          const active = state.selectedSize === sz ? " is-selected" : "";
          return `<button type="button" class="size-btn${active}" data-detail-size="${sz}" aria-pressed="${state.selectedSize === sz}">${sz}</button>`;
        })
        .join("");

      sizeGridEl.querySelectorAll("[data-detail-size]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedSize = btn.dataset.detailSize;
          renderSizes();
        });
      });
    }

    // Price & Promo Calculation (State 3)
    function updatePriceDisplay() {
      const unitOriginal = product.price;
      const unitDiscounted = unitOriginal * (1 - state.discountRate);
      const rawSubtotal = unitOriginal * state.quantity;
      const discountAmount = rawSubtotal * state.discountRate;
      const finalTotal = rawSubtotal - discountAmount;

      priceCurrentEl.textContent = formatRs(unitDiscounted);
      if (state.discountRate > 0) {
        priceOriginalEl.textContent = formatRs(unitOriginal);
        priceOriginalEl.hidden = false;
        discountPillEl.textContent = `${state.appliedPromo} (-15%)`;
        discountPillEl.hidden = false;
      } else {
        priceOriginalEl.hidden = true;
        discountPillEl.hidden = true;
      }

      qtyValEl.textContent = String(state.quantity);
      qtyMinusBtn.disabled = state.quantity <= 1;

      summarySubtotalEl.textContent = formatRs(rawSubtotal);
      if (state.discountRate > 0) {
        summaryDiscountRow.hidden = false;
        summaryDiscountEl.textContent = `-${formatRs(discountAmount)} (${state.appliedPromo})`;
      } else {
        summaryDiscountRow.hidden = true;
      }
      summaryTotalEl.textContent = formatRs(finalTotal);
    }

    qtyMinusBtn.addEventListener("click", () => {
      if (state.quantity > 1) {
        state.quantity -= 1;
        updatePriceDisplay();
      }
    });

    qtyPlusBtn.addEventListener("click", () => {
      state.quantity += 1;
      updatePriceDisplay();
    });

    // Promo validation (DRIP15 = 15% off, invalid = exact error message)
    function applyPromoCode() {
      const code = promoInput.value.trim().toUpperCase();
      promoFeedback.classList.remove("is-error", "is-success");

      if (!code || !VALID_PROMOS[code]) {
        state.appliedPromo = "";
        state.discountRate = 0;
        promoFeedback.textContent =
          "❌ INVALID CODE — Code not recognized. Try DRIP15 for 15% off!";
        promoFeedback.classList.add("is-error");
        promoFeedback.hidden = false;
        updatePriceDisplay();
        return;
      }

      state.appliedPromo = code;
      state.discountRate = VALID_PROMOS[code];
      promoFeedback.textContent = `✓ Promo ${code} applied! You save 15% on this drop.`;
      promoFeedback.classList.add("is-success");
      promoFeedback.hidden = false;
      updatePriceDisplay();
    }

    promoApplyBtn.addEventListener("click", applyPromoCode);
    promoInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        applyPromoCode();
      }
    });

    // State 2 & State 4: Add to Bag Validation + Persistence
    addToBagBtn.addEventListener("click", () => {
      if (!state.selectedSize) {
        showMissingSizeModal();
        return;
      }

      const unitDiscounted = Math.round(product.price * (1 - state.discountRate));
      const updatedCart = addEntriesToCart([
        {
          id: product.id,
          name: product.name,
          price: unitDiscounted,
          originalPrice: product.price,
          size: state.selectedSize,
          quantity: state.quantity,
          image: product.image,
          promoCode: state.appliedPromo,
        },
      ]);

      showAddedToBagModal({
        itemSummary: `${state.quantity} × ${product.name}`,
        sizeText: state.selectedSize,
        promoText: state.appliedPromo ? `Promo ${state.appliedPromo} Applied (-15%)` : "",
        subtotal: getCartSubtotal(updatedCart),
      });
    });

    // Quick switcher links for other products
    if (switcherChipsEl) {
      switcherChipsEl.innerHTML = WOMEN_PRODUCTS.map((p) => {
        const active = p.id === product.id ? " is-active" : "";
        return `<a class="switcher-chip${active}" href="product-detail.html?id=${p.id}">${p.name}</a>`;
      }).join("");
    }

    // Tabs: Description & Fabric, Size Chart (cm/inches), Customer Reviews
    const tabBtns = document.querySelectorAll("[data-tab-target]");
    const tabPanels = document.querySelectorAll("[data-tab-panel]");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tabTarget;
        tabBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        tabPanels.forEach((panel) => {
          panel.hidden = panel.dataset.tabPanel !== target;
        });
      });
    });

    // Populate Description & Fabric tab
    document.getElementById("tab-desc-text").textContent = product.description;
    document.getElementById("tab-fabric-val").textContent = product.fabric;
    document.getElementById("tab-fit-val").textContent = product.fitNote;
    document.getElementById("tab-care-val").textContent = product.care;

    // Size Chart with cm / inches toggle
    const SIZE_CHART_CM = [
      { size: "XS", chest: "98 cm", waist: "64–68 cm", length: "63 cm" },
      { size: "S", chest: "104 cm", waist: "69–74 cm", length: "65 cm" },
      { size: "M", chest: "110 cm", waist: "75–81 cm", length: "68 cm" },
      { size: "L", chest: "116 cm", waist: "82–88 cm", length: "70 cm" },
      { size: "XL", chest: "122 cm", waist: "89–96 cm", length: "73 cm" },
    ];

    const SIZE_CHART_IN = [
      { size: "XS", chest: "38.5 in", waist: "25–27 in", length: "24.8 in" },
      { size: "S", chest: "41.0 in", waist: "27–29 in", length: "25.6 in" },
      { size: "M", chest: "43.3 in", waist: "29.5–32 in", length: "26.8 in" },
      { size: "L", chest: "45.7 in", waist: "32.5–34.5 in", length: "27.6 in" },
      { size: "XL", chest: "48.0 in", waist: "35–38 in", length: "28.7 in" },
    ];

    const sizeChartBody = document.getElementById("size-chart-tbody");
    const unitBtns = document.querySelectorAll("[data-size-unit]");

    function renderSizeChart() {
      const rows = state.sizeUnit === "cm" ? SIZE_CHART_CM : SIZE_CHART_IN;
      sizeChartBody.innerHTML = rows
        .map(
          (r) => `
          <tr>
            <td><strong>${r.size}</strong></td>
            <td>${r.chest}</td>
            <td>${r.waist}</td>
            <td>${r.length}</td>
          </tr>
        `
        )
        .join("");
    }

    unitBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sizeUnit = btn.dataset.sizeUnit;
        unitBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderSizeChart();
      });
    });

    // Customer Reviews tab
    const reviewsWrap = document.getElementById("tab-reviews-list");
    reviewsWrap.innerHTML = product.reviews
      .map(
        (rev) => `
        <article class="review-card">
          <div class="review-stars">★★★★★ ${rev.rating}</div>
          <p>${rev.text}</p>
          <p class="review-meta">${rev.author} · Verified Drop · Size ${rev.sizeBought}</p>
        </article>
      `
      )
      .join("");

    renderGallery();
    renderSizes();
    updatePriceDisplay();
    renderSizeChart();

    // Redirect header search on product-detail page to women.html?search=...
    document.addEventListener("dripdrop:search", (event) => {
      event.preventDefault();
      const q = event.detail && event.detail.query ? event.detail.query : "";
      window.location.href = `women.html?search=${encodeURIComponent(q)}`;
    });
  }

  /* ========================================================================
     8. Page 3: Women's Lookbook & Interactive Outfit Builder (pages/lookbook.html)
     ======================================================================== */
  function initLookbookPage() {
    const lookbookGrid = document.getElementById("lookbook-grid");
    const builderForm = document.getElementById("outfit-builder-form");
    if (!lookbookGrid || !builderForm) return;

    // Render Curated Lookbook Cards
    lookbookGrid.innerHTML = LOOKBOOK_OUTFITS.map((look) => {
      const resolvedItems = look.items.map((entry) => ({
        ...entry,
        product: getProductById(entry.id),
      }));
      const originalTotal = resolvedItems.reduce((sum, item) => sum + item.product.price, 0);
      const bundleTotal = Math.round(originalTotal * (1 - BUNDLE_DISCOUNT_RATE));

      const piecesMarkup = resolvedItems
        .map(
          (item) => `
          <li>
            <a href="product-detail.html?id=${item.product.id}">${item.product.name} (${item.size})</a>
            <span>${formatRs(item.product.price)}</span>
          </li>
        `
        )
        .join("");

      return `
        <article class="look-card">
          <div class="look-media">
            <img src="${look.image}" alt="${look.alt}" loading="lazy">
            <span class="look-badge">${look.badge}</span>
          </div>
          <div class="look-body">
            <h3 class="graffiti-title">${look.title}</h3>
            <p class="look-desc">${look.description}</p>
            <ul class="look-pieces">${piecesMarkup}</ul>
            <div class="look-pricing-bar">
              <div class="look-bundle-price">
                <del>${formatRs(originalTotal)}</del>
                <span>${formatRs(bundleTotal)}</span>
              </div>
              <button type="button" class="btn-primary-dd" data-add-look="${look.id}">Add Look to Bag</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    lookbookGrid.querySelectorAll("[data-add-look]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const look = LOOKBOOK_OUTFITS.find((l) => l.id === btn.dataset.addLook);
        if (!look) return;

        const entries = look.items.map((entry) => {
          const p = getProductById(entry.id);
          return {
            id: p.id,
            name: p.name,
            price: Math.round(p.price * (1 - BUNDLE_DISCOUNT_RATE)),
            originalPrice: p.price,
            size: entry.size,
            quantity: 1,
            image: p.image,
            promoCode: "LOOK15",
          };
        });

        const updatedCart = addEntriesToCart(entries);
        showAddedToBagModal({
          itemSummary: `3-Piece Look: ${look.title}`,
          sizeText: look.items.map((i) => i.size).join(" / "),
          promoText: "Lookbook Bundle Applied (-15%)",
          subtotal: getCartSubtotal(updatedCart),
        });
      });
    });

    // Interactive Outfit Bundle Builder (1 Top + 1 Bottom + 1 Accessory)
    const tops = WOMEN_PRODUCTS.filter((p) => p.builderRole === "top");
    const bottoms = WOMEN_PRODUCTS.filter((p) => p.builderRole === "bottom");
    const accessories = WOMEN_PRODUCTS.filter((p) => p.builderRole === "accessory");

    const topSelect = document.getElementById("builder-top-select");
    const bottomSelect = document.getElementById("builder-bottom-select");
    const accessorySelect = document.getElementById("builder-accessory-select");
    const topSizeSelect = document.getElementById("builder-top-size");
    const bottomSizeSelect = document.getElementById("builder-bottom-size");

    const topThumb = document.getElementById("builder-top-thumb");
    const bottomThumb = document.getElementById("builder-bottom-thumb");
    const accessoryThumb = document.getElementById("builder-accessory-thumb");

    const topPriceEl = document.getElementById("builder-top-price");
    const bottomPriceEl = document.getElementById("builder-bottom-price");
    const accessoryPriceEl = document.getElementById("builder-accessory-price");

    const originalPriceEl = document.getElementById("bundle-original-price");
    const savingsEl = document.getElementById("bundle-savings-amount");
    const finalPriceEl = document.getElementById("bundle-final-price");

    function populateSelect(selectEl, items) {
      selectEl.innerHTML = items
        .map((p) => `<option value="${p.id}">${p.name} — ${formatRs(p.price)}</option>`)
        .join("");
    }

    populateSelect(topSelect, tops);
    populateSelect(bottomSelect, bottoms);
    populateSelect(accessorySelect, accessories);

    function updateBundleCalculator() {
      const top = getProductById(topSelect.value);
      const bottom = getProductById(bottomSelect.value);
      const accessory = getProductById(accessorySelect.value);

      topThumb.src = top.image;
      topThumb.alt = top.alt;
      topPriceEl.textContent = formatRs(top.price);

      bottomThumb.src = bottom.image;
      bottomThumb.alt = bottom.alt;
      bottomPriceEl.textContent = formatRs(bottom.price);

      accessoryThumb.src = accessory.image;
      accessoryThumb.alt = accessory.alt;
      accessoryPriceEl.textContent = formatRs(accessory.price);

      const originalTotal = top.price + bottom.price + accessory.price;
      const savings = Math.round(originalTotal * BUNDLE_DISCOUNT_RATE);
      const finalPrice = originalTotal - savings;

      originalPriceEl.textContent = formatRs(originalTotal);
      savingsEl.textContent = `-${formatRs(savings)} (15% OFF)`;
      finalPriceEl.textContent = formatRs(finalPrice);
    }

    [topSelect, bottomSelect, accessorySelect].forEach((sel) => {
      sel.addEventListener("change", updateBundleCalculator);
    });

    builderForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const topSize = topSizeSelect.value;
      const bottomSize = bottomSizeSelect.value;
      if (!topSize || !bottomSize) {
        showMissingSizeModal();
        return;
      }

      const top = getProductById(topSelect.value);
      const bottom = getProductById(bottomSelect.value);
      const accessory = getProductById(accessorySelect.value);

      const entries = [
        {
          id: top.id,
          name: top.name,
          price: Math.round(top.price * (1 - BUNDLE_DISCOUNT_RATE)),
          originalPrice: top.price,
          size: topSize,
          quantity: 1,
          image: top.image,
          promoCode: "BUNDLE15",
        },
        {
          id: bottom.id,
          name: bottom.name,
          price: Math.round(bottom.price * (1 - BUNDLE_DISCOUNT_RATE)),
          originalPrice: bottom.price,
          size: bottomSize,
          quantity: 1,
          image: bottom.image,
          promoCode: "BUNDLE15",
        },
        {
          id: accessory.id,
          name: accessory.name,
          price: Math.round(accessory.price * (1 - BUNDLE_DISCOUNT_RATE)),
          originalPrice: accessory.price,
          size: "One Size",
          quantity: 1,
          image: accessory.image,
          promoCode: "BUNDLE15",
        },
      ];

      const updatedCart = addEntriesToCart(entries);

      showAddedToBagModal({
        itemSummary: `3-Piece Outfit Bundle (${top.name} + ${bottom.name} + ${accessory.name})`,
        sizeText: `Top: ${topSize} · Bottom: ${bottomSize} · Acc: One Size`,
        promoText: "Outfit Builder Bundle Applied (-15%)",
        subtotal: getCartSubtotal(updatedCart),
      });
    });

    updateBundleCalculator();

    // Redirect header search on lookbook page to women.html?search=...
    document.addEventListener("dripdrop:search", (event) => {
      event.preventDefault();
      const q = event.detail && event.detail.query ? event.detail.query : "";
      window.location.href = `women.html?search=${encodeURIComponent(q)}`;
    });
  }

  /* ========================================================================
     9. Bootstrap All Women's Pages on DOMContentLoaded
     ======================================================================== */
  function initWomenPages() {
    enhanceSharedHeaderAndFooter();
    initWomenCollectionPage();
    initProductDetailPage();
    initLookbookPage();

    // Keep wishlist indicators synced across tabs
    window.addEventListener("storage", (event) => {
      if (event.key === STORAGE_KEYS.WISHLIST) {
        updateWishlistIndicators();
        syncAllHeartButtons();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWomenPages);
  } else {
    initWomenPages();
  }
})();
