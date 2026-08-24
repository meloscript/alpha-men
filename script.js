const CONFIG = {
  paymentUrl: "",
  email: "sokomdigital@gmail.com"
};

const variants = {
  a: {
    html: "Deviens l'homme <em>qu'aucune femme</em> ne peut oublier",
    lede: "Le guide simple et 100% naturel pour durer plus longtemps au lit et reprendre confiance — reçu en quelques minutes.",
    cta: "Je veux le guide — 600 FCFA"
  },
  b: {
    html: "Tu finis trop vite ? <em>Voici comment changer ça</em>",
    lede: "Un protocole simple, 100% naturel, pour reprendre le contrôle et la confiance. 65 pages, reçu en quelques minutes.",
    cta: "Je règle ça maintenant — 600 FCFA"
  },
  c: {
    html: "La méthode que <em>peu d'hommes connaissent</em>",
    lede: "Techniques naturelles, claires, applicables dès ce soir. Guide de 65 pages, livré par email ou WhatsApp.",
    cta: "Découvrir la méthode — 600 FCFA"
  }
};

const params = new URLSearchParams(location.search);
const variant = variants[params.get("v")] || variants.a;
document.getElementById("hero-title").innerHTML = variant.html;
document.getElementById("hero-lede").textContent = variant.lede;
document.getElementById("hero-cta").textContent = variant.cta;
document.getElementById("year").textContent = new Date().getFullYear();

if (CONFIG.paymentUrl) {
  document.querySelectorAll(".js-pay").forEach((link) => {
    link.setAttribute("href", CONFIG.paymentUrl);
    link.setAttribute("rel", "noopener");
  });
}

const preview = document.getElementById("preview");
document.querySelectorAll("[data-open-preview]").forEach((btn) => {
  btn.addEventListener("click", () => preview.showModal());
});
document.querySelectorAll("[data-close-preview]").forEach((btn) => {
  btn.addEventListener("click", () => preview.close());
});
preview.addEventListener("click", (event) => {
  if (event.target === preview) preview.close();
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.animationDelay = `${Math.min(i % 6, 5) * 80}ms`;
    if (el.classList.contains("in")) return;
    io.observe(el);
  });
}
