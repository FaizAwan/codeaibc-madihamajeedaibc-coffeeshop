/* Reservations page: book a table and list existing bookings. */
(function () {
  const form = document.getElementById("reservation-form");
  if (!form) return;

  const listBox = document.getElementById("reservation-list");
  const dateInput = document.getElementById("res-date");

  if (dateInput) {
    const today = new Date().toISOString().slice(0, 10);
    dateInput.min = today;
    dateInput.value = today;
  }

  function renderList() {
    if (!listBox) return;
    const items = getReservations();
    if (!items.length) {
      listBox.innerHTML = '<p class="muted">No reservations yet.</p>';
      return;
    }
    listBox.innerHTML = items
      .map(
        (r) => `
        <div class="card-row">
          <div>
            <strong>${r.name}</strong>
            <p class="muted">${r.date} at ${r.time} for ${r.guests} guest(s)</p>
          </div>
          <span class="status status-${r.status}">${r.status}</span>
        </div>`
      )
      .join("");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const date = String(data.get("date") || "");
    const time = String(data.get("time") || "");
    const guests = parseInt(data.get("guests"), 10) || 1;

    if (!name || !phone || !date || !time) {
      toast("Please fill in all fields");
      return;
    }

    addReservation({ name, phone, date, time, guests, status: "pending" });
    toast("Reservation request sent");
    form.reset();
    if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);
    renderList();
  });

  renderList();
})();