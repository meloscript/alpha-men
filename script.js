const CONFIG = {
  paymentUrl: "https://ipclibuy.mychariow.shop/prd_a0lbiy/checkout",
  email: "sokomdigital@gmail.com"
};

const variants = {
  a: {
    html: "Deviens l'homme <em>qu'aucune femme</em> ne peut oublier",
    lede: "65 pages. 100% naturel. Reçu instantanément par WhatsApp ou email."
  },
  b: {
    html: "Tu finis trop vite ? <em>Voici comment changer ça</em>",
    lede: "Un protocole simple, 100% naturel. PDF reçu instantanément."
  },
  c: {
    html: "La méthode que <em>peu d'hommes connaissent</em>",
    lede: "Techniques naturelles, claires. Tu reçois le guide tout de suite."
  }
};

const params = new URLSearchParams(location.search);
const variant = variants[params.get("v")] || variants.a;
document.getElementById("hero-title").innerHTML = variant.html;
document.getElementById("hero-lede").textContent = variant.lede;
document.getElementById("year").textContent = new Date().getFullYear();

const COUNT_KEY = "alpha-men-offer-end";
function offerEnd() {
  const stored = Number(localStorage.getItem(COUNT_KEY));
  if (stored && stored > Date.now()) return stored;
  const end = Date.now() + (3 * 60 + 11) * 60 * 1000 + 42 * 1000;
  localStorage.setItem(COUNT_KEY, String(end));
  return end;
}
const endAt = offerEnd();
function pad(n) { return String(n).padStart(2, "0"); }
function tickCount() {
  const left = Math.max(0, endAt - Date.now());
  const d = Math.floor(left / 86400000);
  const h = Math.floor((left % 86400000) / 3600000);
  const m = Math.floor((left % 3600000) / 60000);
  const s = Math.floor((left % 60000) / 1000);
  document.querySelectorAll(".js-d").forEach((el) => { el.textContent = pad(d); });
  document.querySelectorAll(".js-h").forEach((el) => { el.textContent = pad(h); });
  document.querySelectorAll(".js-m").forEach((el) => { el.textContent = pad(m); });
  document.querySelectorAll(".js-s").forEach((el) => { el.textContent = pad(s); });
}
tickCount();
window.setInterval(tickCount, 1000);

if (CONFIG.paymentUrl) {
  document.querySelectorAll(".js-pay").forEach((link) => {
    link.setAttribute("href", CONFIG.paymentUrl);
    link.setAttribute("rel", "noopener noreferrer");
  });
}

const names = [
  "Kouadio", "Koffi", "Yao", "Kouamé", "Konan", "Amani", "Bakary", "Seydou",
  "Ibrahim", "Adama", "Moussa", "Franck", "Serge", "Wilfried", "Didier",
  "Landry", "Yannick", "Junior", "Stéphane", "Armand", "Brice", "Hervé",
  "Cheick", "Mamadou", "Issa", "Karim", "Ousmane", "Souleymane", "Cédric",
  "Jean-Marc", "Patrick", "Alain", "Désiré", "Honoré", "Ange", "Abou",
  "Christian", "Éric", "Gilles", "Marcel"
];
const places = [
  "Yopougon", "Cocody", "Abobo", "Adjamé", "Treichville", "Marcory",
  "Koumassi", "Port-Bouët", "Riviera", "Angré", "Deux Plateaux", "Biétry",
  "Vridi", "Gonzagueville", "Niangon", "Williamsville", "Bassam",
  "Bingerville", "Anyama", "Plateau", "Attécoubé", "Palmeraie", "Zone 4",
  "Siporex", "Toit Rouge", "Angré 8e", "Riviera 2", "Abobo Gare"
];
const lines = [
  (n, p) => `<strong>${n}</strong> · ${p} vient d'acheter — reçu instantanément`,
  (n, p) => `<strong>${n}</strong> à ${p} a le PDF maintenant`,
  (n, p) => `<strong>${n}</strong> · ${p} vient de payer. Déjà reçu.`
];

const pop = document.getElementById("buy-pop");
const popText = pop.querySelector("p");
let lastKey = "";

function pick(list, avoid) {
  let item;
  do {
    item = list[Math.floor(Math.random() * list.length)];
  } while (list.length > 1 && item === avoid);
  return item;
}

function showBuyPop() {
  if (document.hidden) return;
  const name = pick(names, lastKey.split("|")[0]);
  const place = pick(places, lastKey.split("|")[1]);
  lastKey = `${name}|${place}`;
  const line = lines[Math.floor(Math.random() * lines.length)];
  popText.innerHTML = line(name, place);
  pop.hidden = false;
  requestAnimationFrame(() => pop.classList.add("is-on"));
  window.setTimeout(() => {
    pop.classList.remove("is-on");
    window.setTimeout(() => {
      if (!pop.classList.contains("is-on")) pop.hidden = true;
    }, 400);
  }, 3500);
}

function loopBuyPop() {
  showBuyPop();
  window.setTimeout(loopBuyPop, 10000);
}

window.setTimeout(loopBuyPop, 4000);

