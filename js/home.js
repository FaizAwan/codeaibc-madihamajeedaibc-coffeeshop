/* Home page: featured products and a quick reservation teaser. */
(function () {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;

  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  grid.innerHTML = featured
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
            <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
          </div>
        </div>
      </article>`
    )
    .join("");

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    addToCart(btn.dataset.add, 1);
    toast("Added to cart");
    refreshCartBadge();
  });
})();