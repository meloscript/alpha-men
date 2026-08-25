const CONFIG = {
  paymentUrl: "https://ipclibuy.mychariow.shop/prd_a0lbiy/checkout",
  email: "sokomdigital@gmail.com"
};

const variants = {
  a: {
    html: "Become the man <em>no woman</em> can forget",
    lede: "65 pages. 100% natural. Delivered instantly on WhatsApp or email."
  },
  b: {
    html: "You finish too fast? <em>Here's how to change that</em>",
    lede: "A simple protocol, 100% natural. PDF delivered instantly."
  },
  c: {
    html: "The method <em>few men know</em>",
    lede: "Clear natural techniques. You get the guide right away."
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

const pools = [
  {
    names: [
      "Kouadio", "Koffi", "Yao", "Kouamé", "Konan", "Amani", "Bakary", "Seydou",
      "Adama", "Moussa", "Franck", "Serge", "Wilfried", "Didier", "Landry",
      "Yannick", "Junior", "Stéphane", "Armand", "Brice", "Hervé", "Cheick",
      "Mamadou", "Issa", "Karim", "Ousmane", "Souleymane", "Cédric", "Jean-Marc",
      "Patrick", "Alain", "Désiré", "Honoré", "Ange", "Abou", "Christian",
      "Éric", "Gilles", "Marcel"
    ],
    places: [
      "Yopougon", "Cocody", "Abobo", "Adjamé", "Treichville", "Marcory",
      "Koumassi", "Port-Bouët", "Riviera", "Angré", "Deux Plateaux", "Biétry",
      "Vridi", "Gonzagueville", "Niangon", "Williamsville", "Bassam",
      "Bingerville", "Anyama", "Plateau", "Attécoubé", "Palmeraie", "Zone 4",
      "Siporex", "Toit Rouge", "Angré 8e", "Riviera 2", "Abobo Gare"
    ]
  },
  {
    names: [
      "Chinedu", "Emeka", "Tunde", "Femi", "Kunle", "Wale", "Nnamdi", "Ifeanyi",
      "Olumide", "Adebayo", "Seyi", "Tobi", "Chukwudi", "Obinna", "Kayode",
      "Segun", "Uche", "Tochukwu", "Jide", "Dele", "Chidi", "Ikenna", "Efe",
      "Osaze", "Ahmed", "Musa", "Yusuf", "Babatunde", "Chibuzo", "Seun",
      "Bode", "Nosa", "Timi", "Gbolahan"
    ],
    places: [
      "Lagos", "Abuja", "Port Harcourt", "Ibadan", "Kano", "Enugu", "Benin City",
      "Abeokuta", "Kaduna", "Warri", "Ikeja", "Surulere", "Lekki", "Ilorin",
      "Jos", "Onitsha", "Aba", "Calabar", "Uyo", "Asaba", "Owerri", "Akure",
      "Zaria", "Ajah", "Yaba", "Garki", "Wuse", "Trans Amadi"
    ]
  },
  {
    names: [
      "Kwame", "Kofi", "Kwesi", "Yaw", "Kojo", "Kwabena", "Akwasi", "Kwaku",
      "Fiifi", "Nana", "Kwadwo", "Richmond", "Prince", "Emmanuel", "Isaac",
      "Francis", "Bright", "Justice", "Courage", "Kelvin", "Derrick", "Bernard",
      "Godwin", "Evans", "Dennis", "Felix", "Papa", "Kobina"
    ],
    places: [
      "Accra", "Kumasi", "Tamale", "Takoradi", "Cape Coast", "Tema", "Ashaiman",
      "Madina", "Kasoa", "Sunyani", "Ho", "Koforidua", "Techiman", "Obuasi",
      "Spintex", "East Legon", "Dansoman", "Nungua", "Adenta", "Kaneshie",
      "Osu", "Achimota", "Dome", "Weija"
    ]
  }
];
const lines = [
  (n, p) => `<strong>${n}</strong> · ${p} just bought — delivered instantly`,
  (n, p) => `<strong>${n}</strong> in ${p} has the PDF now`,
  (n, p) => `<strong>${n}</strong> · ${p} just paid. Already received.`
];

const pop = document.getElementById("buy-pop");
const popText = pop.querySelector("p");
let lastKey = "";
let lastPool = null;

function pick(list, avoid) {
  let item;
  do {
    item = list[Math.floor(Math.random() * list.length)];
  } while (list.length > 1 && item === avoid);
  return item;
}

function showBuyPop() {
  if (document.hidden) return;
  const pool = pick(pools, lastPool);
  lastPool = pool;
  const name = pick(pool.names, lastKey.split("|")[0]);
  const place = pick(pool.places, lastKey.split("|")[1]);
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

