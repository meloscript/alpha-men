const CONFIG = {
  paymentUrl: "https://ipclibuy.mychariow.shop/prd_a0lbiy/checkout",
  email: "sokomdigital@gmail.com"
};

const variants = {
  a: {
    html: "Deviens l'homme <em>qu'aucune femme</em> ne peut oublier",
    lede: "65 pages. 100% naturel. Reçu en quelques minutes."
  },
  b: {
    html: "Tu finis trop vite ? <em>Voici comment changer ça</em>",
    lede: "Un protocole simple, 100% naturel. 65 pages, reçu en quelques minutes."
  },
  c: {
    html: "La méthode que <em>peu d'hommes connaissent</em>",
    lede: "Techniques naturelles, claires, applicables dès ce soir."
  }
};

const params = new URLSearchParams(location.search);
const variant = variants[params.get("v")] || variants.a;
document.getElementById("hero-title").innerHTML = variant.html;
document.getElementById("hero-lede").textContent = variant.lede;
document.getElementById("year").textContent = new Date().getFullYear();

if (CONFIG.paymentUrl) {
  document.querySelectorAll(".js-pay").forEach((link) => {
    link.setAttribute("href", CONFIG.paymentUrl);
    link.setAttribute("rel", "noopener noreferrer");
  });
}
