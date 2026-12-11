/* Menu page: category filter, search and sorting. */
(function () {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const search = document.getElementById("menu-search");
  const sort = document.getElementById("menu-sort");
  const chips = document.querySelectorAll("[data-category]");
  let category = "all";

  function visible() {
    const q = (search ? search.value : "").trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const inCat = category === "all" || p.category === category;
      const inText =
        !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return inCat && inText;
    });
    const mode = sort ? sort.value : "featured";
    if (mode === "price-asc") list.sort((a, b) => a.price - b.price);
    if (mode === "price-desc") list.sort((a, b) => b.price - a.price);
    if (mode === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  function render() {
    const list = visible();
    const wish = getWishlist();
    if (!list.length) {
      grid.innerHTML = '<p class="empty">No items match your search.</p>';
      return;
    }
    grid.innerHTML = list
      .map(
        (p) => `
        <article class="card product-card">
          <a href="product.html?id=${encodeURIComponent(p.id)}">
            <img src="${img(p.image)}" alt="${p.name}" loading="lazy">
          </a>
          <div class="card-body">
            <h3>${p.name}</h3>
            <p class="muted">${p.description}</p>
            <div class="card-foot">
              <strong>${formatPKR(p.price)}</strong>
              <div class="row-actions">
                <button class="icon-btn ${wish.includes(p.id) ? "active" : ""}" data-wish="${p.id}" aria-label="Save to wishlist">&#9825;</button>
                <button class="btn btn-small" data-add="${p.id}">Add</button>
              </div>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      category = chip.dataset.category;
      chips.forEach((c) => c.classList.toggle("active", c === chip));
      render();
    })
  );
  if (search) search.addEventListener("input", render);
  if (sort) sort.addEventListener("change", render);

  grid.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    const wish = e.target.closest("[data-wish]");
    if (add) {
      addToCart(add.dataset.add, 1);
      toast("Added to cart");
      refreshCartBadge();
    }
    if (wish) {
      const on = toggleWishlist(wish.dataset.wish);
      toast(on ? "Saved to wishlist" : "Removed from wishlist");
      render();
    }
  });

  render();
})();