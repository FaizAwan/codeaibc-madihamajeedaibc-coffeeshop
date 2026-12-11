/* Cart page: list items, change quantities, apply totals. */
(function () {
  const list = document.getElementById("cart-items");
  const summary = document.getElementById("cart-summary");
  if (!list) return;

  function render() {
    const cart = getCart();
    if (!cart.length) {
      list.innerHTML =
        '<p class="empty">Your cart is empty. <a href="menu.html">Browse the menu</a></p>';
      if (summary) summary.innerHTML = "";
      refreshCartBadge();
      return;
    }

    let subtotal = 0;
    list.innerHTML = cart
      .map((line) => {
        const p = findProduct(line.id);
        if (!p) return "";
        const lineTotal = p.price * line.qty;
        subtotal += lineTotal;
        return `
          <div class="cart-line">
            <img src="${img(p.image)}" alt="${p.name}">
            <div class="cart-line-info">
              <strong>${p.name}</strong>
              <span class="muted">${formatPKR(p.price)} each</span>
            </div>
            <div class="qty-control">
              <button data-dec="${p.id}" aria-label="Decrease">&minus;</button>
              <span>${line.qty}</span>
              <button data-inc="${p.id}" aria-label="Increase">+</button>
            </div>
            <strong class="line-total">${formatPKR(lineTotal)}</strong>
            <button class="link-btn" data-remove="${p.id}">Remove</button>
          </div>`;
      })
      .join("");

    if (summary) {
      const delivery = subtotal >= 3000 ? 0 : 250;
      summary.innerHTML = `
        <h2>Order summary</h2>
        <div class="sum-row"><span>Subtotal</span><span>${formatPKR(subtotal)}</span></div>
        <div class="sum-row"><span>Delivery</span><span>${delivery ? formatPKR(delivery) : "Free"}</span></div>
        <div class="sum-row total"><span>Total</span><span>${formatPKR(subtotal + delivery)}</span></div>
        <a class="btn btn-block" href="reservations.html">Continue to checkout</a>
        <button class="btn btn-ghost btn-block" id="clear-cart">Clear cart</button>`;
    }
    refreshCartBadge();
  }

  list.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    const rem = e.target.closest("[data-remove]");
    if (inc) {
      const line = getCart().find((l) => l.id === inc.dataset.inc);
      updateQty(inc.dataset.inc, (line ? line.qty : 0) + 1);
    }
    if (dec) {
      const line = getCart().find((l) => l.id === dec.dataset.dec);
      updateQty(dec.dataset.dec, (line ? line.qty : 1) - 1);
    }
    if (rem) removeFromCart(rem.dataset.remove);
    if (inc || dec || rem) render();
  });

  if (summary) {
    summary.addEventListener("click", (e) => {
      if (e.target.id === "clear-cart") {
        clearCart();
        toast("Cart cleared");
        render();
      }
    });
  }

  render();
})();