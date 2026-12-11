/* Product detail page: reads ?id= from the URL and shows one item. */
(function () {
  const box = document.getElementById("product-detail");
  if (!box) return;

  const id = new URLSearchParams(location.search).get("id");
  const p = findProduct(id);

  if (!p) {
    box.innerHTML = '<p class="empty">Product not found. <a href="menu.html">Back to menu</a></p>';
    return;
  }

  document.title = p.name + " | Ember & Oak";
  box.innerHTML = `
    <div class="product-layout">
      <img class="product-image" src="${img(p.image)}" alt="${p.name}">
      <div>
        <p class="eyebrow">${p.category}</p>
        <h1>${p.name}</h1>
        <p class="muted">${p.description}</p>
        <p class="price">${formatPKR(p.price)}</p>
        <div class="qty-row">
          <label for="qty">Quantity</label>
          <input id="qty" type="number" min="1" max="20" value="1" class="input-small">
        </div>
        <div class="row-actions">
          <button class="btn" id="add-btn">Add to cart</button>
          <button class="btn btn-ghost" id="wish-btn">Save to wishlist</button>
        </div>
      </div>
    </div>`;

  const qtyInput = document.getElementById("qty");
  const wishBtn = document.getElementById("wish-btn");

  function syncWish() {
    const on = getWishlist().includes(p.id);
    wishBtn.textContent = on ? "Saved to wishlist" : "Save to wishlist";
  }

  document.getElementById("add-btn").addEventListener("click", () => {
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    addToCart(p.id, qty);
    toast("Added " + qty + " to cart");
    refreshCartBadge();
  });

  wishBtn.addEventListener("click", () => {
    toggleWishlist(p.id);
    syncWish();
  });

  syncWish();
})();