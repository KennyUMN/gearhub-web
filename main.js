// Sample gear mirrors the app's Supabase seed (supabase/migrations/20261118000000_init.sql).
const GEAR = [
  { name: "Nikon Z5", category: "KAMERA", price: 175000, rating: 4.8, reviews: 19, location: "Alam Sutera", img: "nikon_z5" },
  { name: "GoPro HERO12 Black", category: "KAMERA", price: 170000, rating: 4.9, reviews: 5, location: "Gading Serpong", img: "gopro_hero12" },
  { name: "FUJIFILM XF 50mm f/2 R WR", category: "LENSA", price: 50000, rating: 4.8, reviews: 12, location: "BSD City", img: "fujifilm_xf" },
  { name: "Godox SZ150R RGB LED Video Light", category: "LIGHTING", price: 120000, rating: 4.9, reviews: 20, location: "Gading Serpong", img: "godox_sz150r" },
  { name: "RODE VideoMic GO II Helix Shotgun", category: "AUDIO", price: 25000, rating: 4.9, reviews: 20, location: "Medang", img: "rode_videomic_go2" },
  { name: "Saramonic Blink 500 T4 Wireless Mic", category: "AUDIO", price: 90000, rating: 4.9, reviews: 20, location: "Kelapa Dua", img: "saramonic_blink500" },
  { name: "DJI RS 5 Gimbal Stabilizer Combo", category: "KAMERA", price: 180000, rating: 4.6, reviews: 27, location: "Karawaci", img: "dji_rs5" },
  { name: "Insta360 X5 360° 8K Camera", category: "KAMERA", price: 210000, rating: 4.7, reviews: 13, location: "Pagedangan", img: "insta360_x5" },
];

const SCREENS = {
  location: "Halaman pilih lokasi di aplikasi GearHub",
  search: "Halaman pencarian dengan daftar gear dan filter kategori",
  spec: "Detail gear dengan tab spesifikasi",
  calendar: "Kalender ketersediaan gear",
};

const SWAP_MS = 180;
const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const formatRp = (n) => rupiah.format(n).replace(/\s/g, "");

const PIN_SVG = '<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';

function gearCard(g) {
  const el = document.createElement("article");
  el.className = "gear";
  el.innerHTML = `
    <div class="gear__img">
      <img src="assets/gear/${g.img}.webp" alt="" width="300" height="300" loading="lazy">
      <span class="gear__price">${formatRp(g.price)}/hari</span>
    </div>
    <div class="gear__body">
      <p class="gear__rating"><b>★</b> ${g.rating.toFixed(1)} (${g.reviews})</p>
      <h3></h3>
      <p class="gear__loc">${PIN_SVG}<span></span></p>
    </div>`;
  el.querySelector("h3").textContent = g.name;
  el.querySelector(".gear__loc span").textContent = g.location;
  el.querySelector("img").alt = g.name;
  return el;
}

function renderGear(filter) {
  const grid = document.getElementById("gear-grid");
  const items = filter === "all" ? GEAR : GEAR.filter((g) => g.category === filter);
  grid.replaceChildren(...items.map(gearCard));
}

function initCatalog() {
  const chips = document.querySelectorAll(".chip");
  chips.forEach((chip) => chip.addEventListener("click", () => {
    chips.forEach((c) => {
      const active = c === chip;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-pressed", String(active));
    });
    renderGear(chip.dataset.filter);
  }));
  renderGear("all");
}

function initSteps() {
  const steps = document.querySelectorAll(".step");
  const screen = document.getElementById("flow-screen");
  steps.forEach((step) => step.addEventListener("click", () => {
    steps.forEach((s) => {
      const active = s === step;
      s.classList.toggle("is-active", active);
      s.setAttribute("aria-selected", String(active));
    });
    const key = step.dataset.screen;
    screen.classList.add("is-swapping");
    setTimeout(() => {
      screen.src = `assets/screens/${key}.webp`;
      screen.alt = SCREENS[key];
      screen.classList.remove("is-swapping");
    }, SWAP_MS);
  }));
}

function setFill(input) {
  const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
  input.style.setProperty("--fill", `${pct}%`);
}

function initCalc() {
  const price = document.getElementById("price");
  const days = document.getElementById("days");
  const update = () => {
    const p = Number(price.value);
    const d = Number(days.value);
    document.getElementById("price-out").textContent = formatRp(p);
    document.getElementById("days-out").textContent = `${d} hari`;
    document.getElementById("calc-total").textContent = formatRp(p * d);
    setFill(price);
    setFill(days);
  };
  price.addEventListener("input", update);
  days.addEventListener("input", update);
  update();
}

function initNav() {
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("mobile-menu");
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    menu.hidden = !open;
  };
  toggle.addEventListener("click", () => setOpen(menu.hidden));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initReveal() {
  const targets = document.querySelectorAll(".section__head, .split > *, .layer, .compare-card, .road__item, .team li, .calc, .table-wrap");
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  targets.forEach((t, i) => {
    t.classList.add("reveal");
    t.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(t);
  });
}

initNav();
initCatalog();
initSteps();
initCalc();
initReveal();
