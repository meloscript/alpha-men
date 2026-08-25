const CONFIG = {
  paymentUrl: "https://ipclibuy.mychariow.shop/prd_a0lbiy/checkout",
  email: "sokomdigital@gmail.com"
};

document.getElementById("year").textContent = new Date().getFullYear();

if (CONFIG.paymentUrl) {
  document.querySelectorAll(".js-pay").forEach((link) => {
    link.setAttribute("href", CONFIG.paymentUrl);
    link.setAttribute("rel", "noopener noreferrer");
    link.addEventListener("click", () => {
      if (typeof window.fbq === "function") {
        window.fbq("track", "InitiateCheckout", {
          content_name: "ALPHA MEN",
          value: 1500,
          currency: "NGN"
        });
      }
    });
  });
}

const NG_BUYS = [
  ["Emeka", "Lagos"],
  ["Tunde", "Ibadan"],
  ["Chinedu", "Abuja"],
  ["Ibrahim", "Kano"],
  ["Adewale", "Ikeja"],
  ["Yusuf", "Kaduna"],
  ["Chukwuemeka", "Enugu"],
  ["Seyi", "Abeokuta"],
  ["Nnamdi", "Port Harcourt"],
  ["Kunle", "Akure"],
  ["Musa", "Jos"],
  ["Babatunde", "Ilorin"],
  ["Ifeanyi", "Owerri"],
  ["Ahmed", "Maiduguri"],
  ["Femi", "Abeokuta"],
  ["Obinna", "Aba"],
  ["Samuel", "Benin City"],
  ["Daniel", "Uyo"],
  ["Victor", "Warri"],
  ["Michael", "Calabar"],
  ["Chidi", "Onitsha"],
  ["Hassan", "Sokoto"],
  ["Oluwaseun", "Osogbo"],
  ["Kelvin", "Asaba"],
  ["David", "Lagos"]
];

(function startPurchaseToasts() {
  const pop = document.getElementById("buy-pop");
  if (!pop) return;
  const line = pop.querySelector("p");
  const queue = NG_BUYS.slice().sort(() => Math.random() - 0.5);
  let i = 0;

  function show() {
    const [name, city] = queue[i % queue.length];
    i += 1;
    line.innerHTML = `<strong>${name}</strong> (${city}) just bought`;
    pop.classList.add("is-on");
    window.setTimeout(() => pop.classList.remove("is-on"), 4500);
  }

  window.setTimeout(() => {
    show();
    window.setInterval(show, 7000);
  }, 4000);
})();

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
