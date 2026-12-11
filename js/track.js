/* Track page: look up an order by its reference code. */
(function () {
  const form = document.getElementById("track-form");
  if (!form) return;

  const result = document.getElementById("track-result");
  const steps = ["placed", "preparing", "out-for-delivery", "delivered"];

  function show(order) {
    const current = steps.indexOf(order.status);
    result.innerHTML = `
      <div class="card">
        <h3>Order ${order.id}</h3>
        <p class="muted">Placed ${new Date(order.createdAt).toLocaleString()}</p>
        <ol class="timeline">
          ${steps
            .map(
              (s, i) =>
                `<li class="${i <= current ? "done" : ""}">${s.replace(/-/g, " ")}</li>`
            )
            .join("")}
        </ol>
        <p><strong>Total:</strong> ${formatPKR(order.total)}</p>
      </div>`;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = String(new FormData(form).get("code") || "").trim().toUpperCase();
    const order = findOrder(code);
    if (!order) {
      result.innerHTML = '<p class="empty">No order found for that code.</p>';
      return;
    }
    show(order);
  });
})();