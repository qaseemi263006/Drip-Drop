/**
 * Drip Drop — Accessories Page Logic (pages/accessories.html)
 * Handles sub-category filtering, search, price/name sorting, and cart updates.
 */

(function () {
  "use strict";

  const catalog = window.DripDropCatalog;
  if (!catalog) return;

  const accessories = catalog.PRODUCTS.filter(function (item) {
    return item.category === "Accessories";
  });

  const gridEl = document.getElementById("accessories-grid");
  const countEl = document.getElementById("accessories-results-count");
  const resetBtn = document.getElementById("accessories-reset-btn");
  const emptyStateEl = document.getElementById("accessories-empty-state");
  const emptyResetBtn = document.getElementById("accessories-empty-reset");
  const searchInput = document.getElementById("accessories-search-input");
  const sortSelect = document.getElementById("accessories-sort-select");
  const filterButtons = document.querySelectorAll("[data-acc-filter]");

  if (!gridEl) return;

  const state = {
    subCategory: "All",
    search: "",
    sort: "featured"
  };

  function getFilteredAccessories() {
    const query = state.search.trim().toLowerCase();

    const filtered = accessories.filter(function (item) {
      const matchesCategory =
        state.subCategory === "All" || item.subCategory === state.subCategory;

      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.subCategory.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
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
    } else {
      filtered.sort(function (a, b) {
        return a.featuredOrder - b.featuredOrder;
      });
    }

    return filtered;
  }

  function renderAccessories() {
    const items = getFilteredAccessories();
    const isFiltered =
      state.subCategory !== "All" ||
      state.search.trim() !== "" ||
      state.sort !== "featured";

    if (countEl) {
      countEl.textContent =
        "Showing " + items.length + " of " + accessories.length + " accessories";
    }

    if (resetBtn) {
      resetBtn.hidden = !isFiltered;
    }

    if (items.length === 0) {
      gridEl.innerHTML = "";
      if (emptyStateEl) emptyStateEl.hidden = false;
      return;
    }

    if (emptyStateEl) emptyStateEl.hidden = true;

    gridEl.innerHTML = items
      .map(function (item) {
        return catalog.createProductCardHTML(item, false);
      })
      .join("");

    catalog.bindCardActions(gridEl);
  }

  function resetAllFilters() {
    state.subCategory = "All";
    state.search = "";
    state.sort = "featured";

    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "featured";

    filterButtons.forEach(function (btn) {
      const isAll = btn.dataset.accFilter === "All";
      btn.classList.toggle("is-active", isAll);
      btn.setAttribute("aria-pressed", String(isAll));
    });

    renderAccessories();
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.subCategory = btn.dataset.accFilter || "All";
      filterButtons.forEach(function (otherBtn) {
        const active = otherBtn === btn;
        otherBtn.classList.toggle("is-active", active);
        otherBtn.setAttribute("aria-pressed", String(active));
      });
      renderAccessories();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      state.search = searchInput.value;
      renderAccessories();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      state.sort = sortSelect.value;
      renderAccessories();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetAllFilters);
  }

  if (emptyResetBtn) {
    emptyResetBtn.addEventListener("click", resetAllFilters);
  }

  // Integrate with shared header search bar event from js/main.js
  document.addEventListener("dripdrop:search", function (event) {
    const query = event.detail && event.detail.query ? event.detail.query.trim() : "";
    if (!query) return;

    event.preventDefault();
    state.search = query;
    if (searchInput) searchInput.value = query;
    renderAccessories();

    const feedbackEl = document.getElementById("dd-search-feedback");
    const count = getFilteredAccessories().length;
    if (feedbackEl) {
      feedbackEl.innerHTML =
        "Found " + count + ' accessory item(s) for "' + query.replace(/</g, "&lt;") + '". ' +
        '<a href="search.html?q=' + encodeURIComponent(query) + '" style="color:#eadcff;text-decoration:underline;">Search all Drip Drop categories →</a>';
    }

    gridEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  renderAccessories();
})();
