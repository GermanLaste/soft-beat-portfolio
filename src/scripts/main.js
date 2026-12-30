const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener("focusin", (e) => {
  if (!nav.contains(e.target) && !menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
document.querySelectorAll("[data-open]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const modal = document.getElementById(btn.dataset.open);
    modal.showModal();
    modal.scrollTop = 0;
  });
});
document.querySelectorAll("dialog").forEach((modal) => {
  modal.addEventListener("close", () => {
    modal.querySelector("video")?.pause();
    if (location.hash === "#" + modal.id) history.replaceState(null, "", "#proyectos");
  });
  modal.querySelector(".close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
});
// Permite compartir una ficha concreta sin obligar a buscarla en la grilla.
function openLinkedProject() {
  const modal = document.getElementById(location.hash.slice(1));
  if (modal?.tagName !== "DIALOG" || modal.open) return;
  const trigger = document.querySelector(`article [data-open="${modal.id}"]`);
  document.getElementById("proyectos").scrollIntoView({ behavior: "instant" });
  trigger?.focus({ preventScroll: true });
  modal.showModal();
  modal.scrollTop = 0;
}
openLinkedProject();
window.addEventListener("hashchange", openLinkedProject);
const clock = document.querySelector("time");
const buenosAires = new Intl.DateTimeFormat("es-AR", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: clock.dataset.zone,
});
function updateTime() {
  clock.textContent = buenosAires.format(new Date());
}
updateTime();
setInterval(updateTime, 15000);

const cat = document.querySelector("#cat span");
let petCount = 0,
  catTimer,
  copyTimer;
document.querySelector("#cat").addEventListener("click", () => {
  clearTimeout(catTimer);
  cat.textContent = ["Miau! ♥", "Prrrr...", "git miau", "♥ ♥ ♥"][petCount++ % 4];
  catTimer = setTimeout(() => (cat.textContent = ""), 2100);
});

document.querySelector("#copy").addEventListener("click", async () => {
  const email = document.querySelector(".mail a");
  const result = document.querySelector("#copied");
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(email.textContent);
    result.textContent = "¡Correo copiado!";
  } catch {
    const selection = getSelection();
    selection.selectAllChildren(email);
    result.textContent = "Seleccionado para copiar";
  }
  copyTimer = setTimeout(() => (result.textContent = ""), 3200);
});
