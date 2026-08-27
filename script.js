const CONFIG = {
  paymentUrl: "https://ipclibuy.mychariow.shop/prd_950n2y/checkout"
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
          value: 2.9,
          currency: "USD"
        });
      }
    });
  });
}

const US_BUYS = [
  ["James", "Houston"],
  ["Marcus", "Atlanta"],
  ["Chris", "Chicago"],
  ["Ryan", "Dallas"],
  ["Tyler", "Phoenix"],
  ["Jordan", "Miami"],
  ["Alex", "New York"],
  ["Kevin", "Los Angeles"],
  ["Brandon", "Denver"],
  ["Mike", "Seattle"],
  ["Anthony", "Philadelphia"],
  ["Justin", "Austin"],
  ["Derek", "Detroit"],
  ["Nathan", "Charlotte"],
  ["Eric", "San Diego"],
  ["Jason", "Boston"],
  ["Brian", "Nashville"],
  ["Kyle", "Tampa"],
  ["Andre", "Baltimore"],
  ["Luis", "San Antonio"],
  ["Carlos", "Orlando"],
  ["Derrick", "Cleveland"],
  ["Malik", "Washington"],
  ["Omar", "Las Vegas"],
  ["Sean", "Portland"]
];

(function startPurchaseToasts() {
  const pop = document.getElementById("buy-pop");
  if (!pop) return;
  const line = pop.querySelector("p");
  const queue = US_BUYS.slice().sort(() => Math.random() - 0.5);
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
