/* Menu page: search, category filter, sorting and wishlist for the full menu. */
(function () {
  const grid = document.getElementById("menu-grid");
  const search = document.getElementById("menu-search");
  const sort = document.getElementById("menu-sort");
  const filters = document.getElementById("cat-filters");
  const count = document.getElementById("menu-count");

  let activeCategory = "all";

  // Keep only products that match the category and search text.
  function visible() {
    const q = search.value.trim().toLowerCase();
    let list = PRODUCTS.filter(p => {
      const inCategory = activeCategory === "all" || p.category === activeCategory;
      const matchesText =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q));
      return inCategory && matchesText;
    });

    switch (sort.value) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      case "name": list.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break; // "default" keeps the catalogue order
    }
    return list;
  }

  // Draw the category buttons once and mark the active one.
  function renderFilters() {
    filters.innerHTML = CATEGORIES.map(c =>
      `<button type="button" class="chip ${c.id === activeCategory ? "active" : ""}" data-cat="${c.id}">${c.label}</button>`
    ).join("");
  }

  // Draw the product cards.
  function render() {
    const list = visible();
    const saved = getWishlist();

    count.textContent = `${list.length} item${list.length === 1 ? "" : "s"} shown`;

    if (list.length === 0) {
      grid.innerHTML = `<div class="empty card"><p>No items match your search.</p></div>`;
      return;
    }

    grid.innerHTML = list.map(p => {
      const liked = saved.includes(p.id);
      return `
        <article class="card">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="card-body">
            <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
            <p class="muted">${p.desc}</p>
            <p class="rating">★ ${p.rating.toFixed(1)}</p>
          </div>
          <div class="card-foot">
            <span class="price">${formatPKR(p.price)}</span>
            <div class="row-gap">
              <button type="button" class="icon-btn ${liked ? "active" : ""}" data-wish="${p.id}" aria-label="Save ${p.name} to wishlist">${liked ? "♥" : "♡"}</button>
              <button type="button" class="btn btn-small" data-add="${p.id}">Add</button>
            </div>
          </div>
        </article>`;
    }).join("");
  }

  // Event handling with delegation: one listener per control, not per card.
  filters.addEventListener("click", e => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderFilters();
    render();
  });

  grid.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      addToCart(addBtn.dataset.add, 1);
      toast("Added to cart");
      refreshCartBadge();
      return;
    }
    const wishBtn = e.target.closest("[data-wish]");
    if (wishBtn) {
      const nowSaved = toggleWishlist(wishBtn.dataset.wish);
      toast(nowSaved ? "Saved to wishlist" : "Removed from wishlist");
      render();
    }
  });

  search.addEventListener("input", render);
  sort.addEventListener("change", render);

  renderFilters();
  render();
})();