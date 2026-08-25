const CONFIG = {
  paymentUrl: "https://ipclibuy.mychariow.shop/prd_a0lbiy/checkout",
  email: "sokomdigital@gmail.com"
};

document.getElementById("year").textContent = new Date().getFullYear();

if (CONFIG.paymentUrl) {
  document.querySelectorAll(".js-pay").forEach((link) => {
    link.setAttribute("href", CONFIG.paymentUrl);
    link.setAttribute("rel", "noopener noreferrer");
  });
}

const preview = document.getElementById("preview");
if (preview) {
  document.querySelectorAll("[data-open-preview]").forEach((btn) => {
    btn.addEventListener("click", () => preview.showModal());
  });
  document.querySelectorAll("[data-close-preview]").forEach((btn) => {
    btn.addEventListener("click", () => preview.close());
  });
  preview.addEventListener("click", (event) => {
    if (event.target === preview) preview.close();
  });
}
