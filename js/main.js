document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#order-form");
  if (!form) return;

  const phone = form.dataset.waPhone || "";
  const mail = form.dataset.mail || "";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (form.querySelector("#name")?.value || "").trim();
    const contact = (form.querySelector("#phone")?.value || "").trim();
    const details = (form.querySelector("#details")?.value || "").trim();

    const lines = [
      "BelBor — inquiry",
      name ? "Name: " + name : "",
      contact ? "Phone/WhatsApp: " + contact : "",
      details ? "Dimensions/Notes: " + details : ""
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join("\n"));

    if (phone) {
      window.open("https://wa.me/" + phone + "?text=" + text, "_blank", "noopener");
    } else if (mail) {
      window.location.href = "mailto:" + mail + "?subject=BelBor%20inquiry&body=" + text;
    }
  });
});