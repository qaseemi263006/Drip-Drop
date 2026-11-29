/**
 * Drip Drop — Search Results Page Logic (pages/search.html)
 * Searches across the store catalog with category filters, sorting, and cart actions.
 */

(function () {
  "use strict";

  const catalog = window.DripDropCatalog;
  if (!catalog) return;

  const searchForm = document.getElementById("search-page-form");
  const searchInput = document.getElementById("search-page-input");
  const clearBtn = document.getElementById("search-page-clear");
  const sortSelect = document.getElementById("search-sort-select");
  const statusEl = document.getElementById("search-status-text");
  const resetBtn = document.getElementById("search-reset-btn");
  const gridEl = document.getElementById("search-results-grid");
  const emptyStateEl = document.getElementById("search-empty-state");
  const emptyMsgEl = document.getElementById("search-empty-message");
  const emptyResetBtn = document.getElementById("search-empty-reset");
  const filterButtons = document.querySelectorAll("[data-search-cat]");
  const quickChips = document.querySelectorAll("[data-quick-query]");

  if (!gridEl) return;

  const params = new URLSearchParams(window.location.search);
  const initialQuery = (params.get("q") || params.get("search") || "").trim();

  const state = {
    query: initialQuery,
    category: "All",
    sort: "relevance"
  };

  if (searchInput && initialQuery) {
    searchInput.value = initialQuery;
  }

  function updateUrlQuery(query) {
    if (!window.history || typeof window.history.replaceState !== "function") return;
    const url = new URL(window.location.href);
    if (query) {
      url.searchParams.set("q", query);
    } else {
      url.searchParams.delete("q");
      url.searchParams.delete("search");
    }
    window.history.replaceState(null, "", url.toString());
  }

  function getRelevanceScore(product, query) {
    if (!query) return 0;
    const name = product.name.toLowerCase();
    const cat = product.category.toLowerCase();
    const sub = product.subCategory.toLowerCase();
    const desc = product.subtitle.toLowerCase();
    const keys = product.keywords.toLowerCase();

    let score = 0;
    if (name === query) score += 100;
    else if (name.startsWith(query)) score += 60;
    else if (name.includes(query)) score += 40;

    if (cat.includes(query) || sub.includes(query)) score += 25;
    if (keys.includes(query)) score += 15;
    if (desc.includes(query)) score += 10;
    return score;
  }

  function getMatchingProducts() {
    const query = state.query.trim().toLowerCase();

    const filtered = catalog.PRODUCTS.filter(function (item) {
      const matchesCategory =
        state.category === "All" || item.category === state.category;

      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.subCategory.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.tag.toLowerCase().includes(query) ||
        item.keywords.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });

    if (state.sort === "price-asc") {
      filtered.sort(function (a, b) {
        return a.price - b.price;
      });
    } else if (state.sort === "price-desc") {
      filtered.sort(function (a, b) {
        return b.price - a.price;
      });
    } else if (state.sort === "name-asc") {
      filtered.sort(function (a, b) {
        return a.name.localeCompare(b.name);
      });
    } else if (query) {
      filtered.sort(function (a, b) {
        const diff = getRelevanceScore(b, query) - getRelevanceScore(a, query);
        return diff !== 0 ? diff : a.featuredOrder - b.featuredOrder;
      });
    } else {
      filtered.sort(function (a, b) {
        return a.featuredOrder - b.featuredOrder;
      });
    }

    return filtered;
  }

  function renderResults() {
    const items = getMatchingProducts();
    const trimmedQuery = state.query.trim();
    const isFiltered =
      trimmedQuery !== "" ||
      state.category !== "All" ||
      state.sort !== "relevance";

    if (statusEl) {
      if (trimmedQuery && state.category !== "All") {
        statusEl.textContent =
          "Showing " + items.length + ' result(s) for "' + trimmedQuery + '" in ' + state.category;
      } else if (trimmedQuery) {
        statusEl.textContent =
          "Showing " + items.length + ' result(s) for "' + trimmedQuery + '"';
      } else if (state.category !== "All") {
        statusEl.textContent =
          "Showing " + items.length + " item(s) in " + state.category;
      } else {
        statusEl.textContent =
          "Showing all " + items.length + " products in Drip Drop catalog";
      }
    }

    if (resetBtn) {
      resetBtn.hidden = !isFiltered;
    }

    if (items.length === 0) {
      gridEl.innerHTML = "";
      if (emptyMsgEl) {
        emptyMsgEl.textContent = trimmedQuery
          ? 'No products matched "' + trimmedQuery + '". Try keywords like "hoodie", "cap", "cargos", or "beanie".'
          : "No products matched the selected category filter.";
      }
      if (emptyStateEl) emptyStateEl.hidden = false;
      return;
    }

    if (emptyStateEl) emptyStateEl.hidden = true;

    gridEl.innerHTML = items
      .map(function (item) {
        return catalog.createProductCardHTML(item, true);
      })
      .join("");

    catalog.bindCardActions(gridEl);
  }

  function resetAllSearch() {
    state.query = "";
    state.category = "All";
    state.sort = "relevance";

    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "relevance";

    filterButtons.forEach(function (btn) {
      const isAll = btn.dataset.searchCat === "All";
      btn.classList.toggle("is-active", isAll);
      btn.setAttribute("aria-pressed", String(isAll));
    });

    updateUrlQuery("");
    renderResults();
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      state.query = searchInput.value.trim();
      updateUrlQuery(state.query);
      renderResults();
    });

    searchInput.addEventListener("input", function () {
      state.query = searchInput.value;
      updateUrlQuery(state.query.trim());
      renderResults();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      state.query = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      updateUrlQuery("");
      renderResults();
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.category = btn.dataset.searchCat || "All";
      filterButtons.forEach(function (otherBtn) {
        const active = otherBtn === btn;
        otherBtn.classList.toggle("is-active", active);
        otherBtn.setAttribute("aria-pressed", String(active));
      });
      renderResults();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      state.sort = sortSelect.value;
      renderResults();
    });
  }

  quickChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      const q = chip.dataset.quickQuery || "";
      state.query = q;
      if (searchInput) searchInput.value = q;
      updateUrlQuery(q);
      renderResults();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", resetAllSearch);
  }

  if (emptyResetBtn) {
    emptyResetBtn.addEventListener("click", resetAllSearch);
  }

  // Handle shared header search bar event from js/main.js
  document.addEventListener("dripdrop:search", function (event) {
    const query = event.detail && event.detail.query ? event.detail.query.trim() : "";
    if (!query) return;

    event.preventDefault();
    state.query = query;
    if (searchInput) searchInput.value = query;
    updateUrlQuery(query);
    renderResults();

    const feedbackEl = document.getElementById("dd-search-feedback");
    const count = getMatchingProducts().length;
    if (feedbackEl) {
      feedbackEl.textContent =
        'Updated results below: ' + count + ' match(es) for "' + query + '".';
    }

    gridEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  renderResults();
})();
