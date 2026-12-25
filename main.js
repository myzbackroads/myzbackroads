const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

if (toggle && nav) {
  const closeMenu = ({ returnFocus = false } = {}) => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open main navigation menu");
    if (returnFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Close main navigation menu" : "Open main navigation menu",
    );
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeMenu({ returnFocus: true });
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && nav.classList.contains("open")) closeMenu();
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();


// Play only the chosen excerpt; never start audio automatically.
const players = [...document.querySelectorAll('audio')];
players.forEach((player) => {
  player.addEventListener('play', () => players.forEach((other) => {
    if (other !== player && !other.paused) other.pause();
  }));
  player.addEventListener('error', () => {
    const message = document.createElement('p');
    message.className = 'audio-error';
    message.setAttribute('role', 'status');
    message.textContent = 'Preview unavailable. Please use the music link below.';
    if (!player.nextElementSibling?.classList.contains('audio-error')) player.after(message);
  });
});
const catalog = document.getElementById('catalog-details');
function openCatalogForHash() {
  if (!catalog || !location.hash) return;
  let target;
  try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
  if (target && catalog.contains(target) && !catalog.open) {
    catalog.open = true;
    requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }
}
window.addEventListener('hashchange', openCatalogForHash);
openCatalogForHash();
