/* ============================================================
   CodeAIBC Coffee — localStorage data layer
   All cart, order, reservation, wishlist and account data is
   stored in the browser so the site works without a server.
   ============================================================ */

const Store = (() => {
  const KEYS = {
    cart: "cc_cart",
    orders: "cc_orders",
    reservations: "cc_reservations",
    wishlist: "cc_wishlist",
    user: "cc_user",
    users: "cc_users",
    adminProducts: "cc_admin_products",
    adminOrderStatus: "cc_admin_status"
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  /* ---------- Cart ---------- */
  function getCart() {
    return read(KEYS.cart, []);
  }

  function saveCart(items) {
    write(KEYS.cart, items);
  }

  /* Add a configured line item. Identical configurations merge. */
  function addToCart(item) {
    const cart = getCart();
    const key = JSON.stringify(item.options || {}) + item.productId;
    const existing = cart.find(i => i.key === key);
    if (existing) {
      existing.qty += item.qty;
    } else {
      cart.push({ ...item, key });
    }
    saveCart(cart);
    return cart;
  }

  function updateQty(key, qty) {
    const cart = getCart().map(i => (i.key === key ? { ...i, qty: Math.max(1, qty) } : i));
    saveCart(cart);
    return cart;
  }

  function removeFromCart(key) {
    const cart = getCart().filter(i => i.key !== key);
    saveCart(cart);
    return cart;
  }

  function clearCart() {
    saveCart([]);
  }

  /* ---------- Wishlist ---------- */
  function getWishlist() {
    return read(KEYS.wishlist, []);
  }

  function toggleWishlist(productId) {
    let list = getWishlist();
    if (list.includes(productId)) {
      list = list.filter(id => id !== productId);
    } else {
      list.push(productId);
    }
    write(KEYS.wishlist, list);
    return list;
  }

  /* ---------- Orders ---------- */
  function getOrders() {
    return read(KEYS.orders, []);
  }

  function saveOrders(orders) {
    write(KEYS.orders, orders);
  }

  function addOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);
    return orders;
  }

  function findOrder(id) {
    return getOrders().find(o => o.id === id) || null;
  }

  function updateOrderStatus(id, status) {
    const orders = getOrders().map(o => {
      if (o.id !== id) return o;
      const history = (o.history || []).concat({ status, at: new Date().toISOString() });
      return { ...o, status, history };
    });
    saveOrders(orders);
    return orders;
  }

  /* ---------- Reservations ---------- */
  function getReservations() {
    return read(KEYS.reservations, []);
  }

  function saveReservations(list) {
    write(KEYS.reservations, list);
  }

  function addReservation(res) {
    const list = getReservations();
    list.unshift(res);
    saveReservations(list);
    return list;
  }

  function updateReservationStatus(id, status) {
    const list = getReservations().map(r => (r.id === id ? { ...r, status } : r));
    saveReservations(list);
    return list;
  }

  /* ---------- Accounts ---------- */
  function getUsers() {
    return read(KEYS.users, []);
  }

  function saveUsers(list) {
    write(KEYS.users, list);
  }

  function getUser() {
    return read(KEYS.user, null);
  }

  function setUser(user) {
    write(KEYS.user, user);
  }

  function logout() {
    localStorage.removeItem(KEYS.user);
  }

  /* ---------- Loyalty ---------- */
  function loyaltyPoints(user) {
    if (!user) return 0;
    const orders = getOrders().filter(o => o.email === user.email && o.status !== "Cancelled");
    const spent = orders.reduce((sum, o) => sum + o.total, 0);
    const earned = Math.floor(spent * LOYALTY.pointsPerRupee);
    const redeemed = orders.reduce((sum, o) => sum + (o.pointsRedeemed || 0), 0);
    return Math.max(0, earned - redeemed);
  }

  function membershipLevel(user) {
    const orders = getOrders().filter(o => user && o.email === user.email && o.status !== "Cancelled");
    const spent = orders.reduce((sum, o) => sum + o.total, 0);
    let level = LOYALTY.levels[0];
    LOYALTY.levels.forEach(l => {
      if (spent >= l.min) level = l;
    });
    return level;
  }

  return {
    KEYS,
    getCart, saveCart, addToCart, updateQty, removeFromCart, clearCart,
    getWishlist, toggleWishlist,
    getOrders, saveOrders, addOrder, findOrder, updateOrderStatus,
    getReservations, saveReservations, addReservation, updateReservationStatus,
    getUsers, saveUsers, getUser, setUser, logout,
    loyaltyPoints, membershipLevel
  };
})();