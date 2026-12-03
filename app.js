// Date de lancement : le jour où la première info s'affiche.
const LAUNCH = new Date(2026, 11, 3); // 3 décembre 2026 (les mois commencent à 0)
const ARCHIVE_SIZE = 7;
const DAY_MS = 86400000;

const $ = (id) => document.getElementById(id);

function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function dayIndex(date) {
  return Math.round((startOfDay(date) - LAUNCH) / DAY_MS);
}

function factFor(index) {
  const n = FACTS.length;
  return FACTS[((index % n) + n) % n];
}

function dateOf(index) {
  // midi, pour éviter les décalages liés à l'heure d'été
  return new Date(LAUNCH.getFullYear(), LAUNCH.getMonth(), LAUNCH.getDate() + index, 12);
}

function formatDate(date, opts) {
  return date.toLocaleDateString("fr-FR", opts);
}

const LEVEL_KEY = "iq-niveau";
let level = 1;
try { level = Number(localStorage.getItem(LEVEL_KEY)) || 1; } catch (_) {}
if (![1, 2, 3].includes(level)) level = 1;

function renderLevel() {
  const fact = factFor(current);
  const text = [fact.details, fact.details2, fact.details3][level - 1] || fact.details;
  $("details").textContent = text;
  document.querySelectorAll(".level-btn").forEach((b) => {
    b.setAttribute("aria-pressed", String(Number(b.dataset.level) === level));
  });
}

let todayIndex = Math.max(0, dayIndex(new Date()));
let current = todayIndex;

function setHash(value) {
  try {
    if (location.hash !== value) history.replaceState(null, "", value || location.pathname + location.search);
  } catch (_) { /* certains cadres refusent replaceState */ }
}

function render() {
  const fact = factFor(current);
  $("emoji").textContent = fact.emoji;
  $("categorie").textContent = fact.categorie;
  $("num").textContent = `Question n° ${current + 1}`;
  $("question").textContent = fact.question;
  $("reponse").textContent = fact.reponse;
  renderLevel();
  $("bonus").textContent = fact.bonus;

  $("date-label").textContent = current === todayIndex
    ? "Aujourd'hui"
    : formatDate(dateOf(current), { weekday: "long", day: "numeric", month: "long" });

  $("answer").hidden = true;
  $("reveal").hidden = false;
  $("share-msg").textContent = "";

  $("prev").disabled = current <= 0;
  $("next").disabled = current >= todayIndex;

  const card = $("card");
  card.style.animation = "none";
  void card.offsetHeight; // relance l'animation
  card.style.animation = "";

  setHash(current === todayIndex ? "" : `#jour-${current + 1}`);
  renderArchive();
}

function renderArchive() {
  const list = $("archive-list");
  list.innerHTML = "";
  for (let i = todayIndex - 1; i >= Math.max(0, todayIndex - ARCHIVE_SIZE); i--) {
    const fact = factFor(i);
    const li = document.createElement("li");
    const btn = document.createElement("button");
    const d = document.createElement("span");
    d.className = "a-date";
    d.textContent = formatDate(dateOf(i), { day: "numeric", month: "short" });
    const q = document.createElement("span");
    q.className = "a-q";
    q.textContent = `${fact.emoji} ${fact.question}`;
    btn.append(d, q);
    btn.addEventListener("click", () => {
      current = i;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    li.appendChild(btn);
    list.appendChild(li);
  }
  $("archive").hidden = list.children.length === 0;
}

function tick() {
  const now = new Date();
  // Passage à minuit pendant que la page est ouverte : on affiche la nouvelle question.
  const idx = Math.max(0, dayIndex(now));
  if (idx !== todayIndex) {
    const wasOnToday = current === todayIndex;
    todayIndex = idx;
    if (wasOnToday) current = todayIndex;
    render();
  }
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const diff = tomorrow - now;
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  $("countdown").textContent = `Prochaine question dans ${h} h ${String(m).padStart(2, "0")} min`;
}

function readHash() {
  const match = location.hash.match(/^#jour-(\d+)$/);
  if (match) current = Math.min(todayIndex, Math.max(0, Number(match[1]) - 1));
}

$("reveal").addEventListener("click", () => {
  $("reveal").hidden = true;
  $("answer").hidden = false;
});

document.querySelectorAll(".level-btn").forEach((b) => {
  b.addEventListener("click", () => {
    level = Number(b.dataset.level);
    try { localStorage.setItem(LEVEL_KEY, String(level)); } catch (_) {}
    renderLevel();
  });
});

$("prev").addEventListener("click", () => { if (current > 0) { current--; render(); } });
$("next").addEventListener("click", () => { if (current < todayIndex) { current++; render(); } });
$("home-link").addEventListener("click", (e) => { e.preventDefault(); current = todayIndex; render(); });
window.addEventListener("hashchange", () => { readHash(); render(); });

$("share").addEventListener("click", () => {
  const fact = factFor(current);
  const text = `${fact.question}\n${fact.reponse}`;
  const done = () => { $("share-msg").textContent = "Copié. Collez-le où vous voulez."; };
  const fallback = () => {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); }
    catch (_) { $("share-msg").textContent = "Copie impossible ici : sélectionnez le texte à la main."; }
    ta.remove();
  };
  try {
    navigator.clipboard.writeText(text).then(done, fallback);
  } catch (_) { fallback(); }
});

readHash();
render();
tick();
setInterval(tick, 30000);
