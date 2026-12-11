/* ============================================================
   CodeAIBC Coffee — shared UI helpers (header, footer, toast)
   ============================================================ */

/* Format a number as PKR, e.g. PKR 1,250 */
function formatPKR(amount) {
  return "PKR " + Math.round(amount).toLocaleString("en-PK");
}

/* Show a short notification at the bottom of the screen */
function toast(message) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* Number of items in the cart, for the header badge */
function cartCount() {
  return Store.getCart().reduce((sum, i) => sum + i.qty, 0);
}

/* Render the announcement bar, header and footer into the page.
   Each page includes <header id="site-header"></header> and
   <footer id="site-footer"></footer>. */
function renderChrome(activePage) {
  const links = [
    ["index.html", "Home"],
    ["menu.html", "Menu"],
    ["about.html", "About"],
    ["story.html", "Our Story"],
    ["reservations.html", "Reservations"],
    ["contact.html", "Contact"]
  ];

  const header = document.getElementById("site-header");
  if (header) {
    const user = Store.getUser();
    header.innerHTML = `
      <div class="announce">Free delivery on orders above PKR ${DELIVERY.freeAbove.toLocaleString("en-PK")} &middot; Use code WELCOME10 for 10% off</div>
      <nav class="nav">
        <a href="index.html" class="brand" aria-label="CodeAIBC Coffee home">
          <span class="brand-mark">CC</span>
          <span class="brand-text">CodeAIBC<small>Coffee</small></span>
        </a>
        <ul class="nav-links" id="nav-links">
          ${links.map(([href, label]) =>
            `<li><a href="${href}" class="${href === activePage ? "active" : ""}">${label}</a></li>`
          ).join("")}
        </ul>
        <div class="nav-icons">
          <a href="menu.html" class="icon-btn" aria-label="Search the menu" title="Search">&#128269;</a>
          <a href="account.html#wishlist" class="icon-btn" aria-label="Wishlist" title="Wishlist">&#9825;<span class="badge">${Store.getWishlist().length}</span></a>
          <a href="account.html" class="icon-btn" aria-label="Account" title="${user ? "My account" : "Sign in"}">&#128100;</a>
          <a href="cart.html" class="icon-btn cart-btn" aria-label="Cart" title="Cart">&#128722;<span class="badge" id="cart-badge">${cartCount()}</span></a>
          <button class="menu-toggle" aria-label="Open menu" onclick="document.getElementById('nav-links').classList.toggle('open')">&#9776;</button>
        </div>
      </nav>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="footer-inner">
        <div>
          <h4>CodeAIBC Coffee</h4>
          <p>Every Sip Tells a Story.</p>
        </div>
        <div>
          <h4>Visit</h4>
          <p>Ferozepur Road, Lahore<br>Open daily 8:00 AM &ndash; 10:00 PM</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="menu.html">Menu</a></li>
            <li><a href="reservations.html">Reservations</a></li>
            <li><a href="track.html">Track Order</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
      </div>
      <p class="footer-bottom">&copy; ${new Date().getFullYear()} CodeAIBC Coffee. All rights reserved.</p>`;
  }
}

/* Refresh the cart badge after a change (call from any page) */
function refreshCartBadge() {
  const badge = document.getElementById("cart-badge");
  if (badge) badge.textContent = cartCount();
}