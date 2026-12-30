(() => {
  const demo = document.querySelector(".tier-demo");
  if (!demo) return;
  const dialog = demo.closest("dialog");
  const storageKey = "gl:anime-tier-list:v1";
  const rows = [...demo.querySelectorAll(".tier-row")];
  const chips = [...demo.querySelectorAll(".tier-chip")];
  const bank = rows.find(row => row.dataset.rank === "bank");
  const tray = row => row.querySelector(".tier-items");
  const message = demo.querySelector(".tier-feedback");
  const reset = demo.querySelector(".tier-reset");
  const name = chip => chip.textContent.trim();
  const label = row => row === bank ? "Pendientes" : "nivel " + row.dataset.rank;

  let choice = null;
  let gesture = null;
  let undo = null;
  let local = true;
  let suppressClick = false;

  function snapshot() {
    return Object.fromEntries(rows.map(row => [
      row.dataset.rank,
      [...tray(row).children].map(chip => chip.dataset.series)
    ]));
  }

  function restore(order) {
    for (const chip of chips) tray(bank).append(chip);
    for (const row of rows) {
      const ids = order?.[row.dataset.rank];
      if (!Array.isArray(ids)) continue;
      for (const id of ids) {
        const chip = chips.find(item => item.dataset.series === id);
        if (chip) tray(row).append(chip);
      }
    }
  }

  function refresh(save = false) {
    const count = chips.length - tray(bank).childElementCount;
    demo.querySelector(".tier-count").textContent = count + " / " + chips.length + " ubicadas";
    reset.disabled = count === 0 && !undo;
    reset.textContent = undo ? "Deshacer" : "Reiniciar";
    if (save) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(snapshot()));
        local = true;
      } catch {
        local = false;
      }
    }
    message.textContent = local ? "Tu ranking se guarda en este navegador." : "Ranking temporal en esta pestaña.";
  }

  function select(chip) {
    choice?.setAttribute("aria-pressed", "false");
    choice = chip;
    demo.classList.toggle("has-choice", Boolean(chip));
    if (chip) {
      chip.setAttribute("aria-pressed", "true");
      message.textContent = name(chip) + " · Elegí una fila.";
    } else {
      refresh();
    }
  }

  function move(chip, row) {
    if (!chip) {
      message.textContent = "Primero elegí una serie.";
      return;
    }
    undo = null;
    tray(row).append(chip);
    select(null);
    refresh(true);
    message.textContent = name(chip) + " → " + label(row) + (local ? " · Guardado local" : " · Temporal");
    chip.focus({ preventScroll: true });
  }

  try {
    restore(JSON.parse(localStorage.getItem(storageKey)));
  } catch {
    local = false;
  }
  refresh();
  reset.addEventListener("click", () => {
    const previous = undo;
    undo = previous ? null : snapshot();
    restore(previous);
    select(null);
    refresh(true);
  });

  // El mismo destino se puede activar por toque, clic o teclado.
  demo.addEventListener("click", event => {
    if (suppressClick && event.detail > 0) return;
    const chip = event.target.closest(".tier-chip");
    if (chip) select(chip === choice ? null : chip);
    else if (event.target.closest(".tier-zone")) move(choice, event.target.closest(".tier-row"));
  });

  dialog.addEventListener("keydown", event => {
    if (!choice || event.ctrlKey || event.metaKey || event.altKey) return;
    const row = rows.find(item => item.dataset.rank === event.key.toUpperCase());
    if (row) {
      event.preventDefault();
      move(choice, row);
    }
  });

  // La ficha original permanece en su sitio hasta confirmar el destino.
  demo.addEventListener("pointerdown", event => {
    if (gesture || event.button !== 0) return;
    suppressClick = false;
    const chip = event.target.closest(".tier-chip");
    if (!chip) return;
    chip.setPointerCapture(event.pointerId);
    gesture = { id: event.pointerId, chip, x: event.clientX, y: event.clientY };
  });

  function targetAt(event) {
    const row = document.elementFromPoint(event.clientX, event.clientY)?.closest(".tier-row");
    return rows.includes(row) ? row : null;
  }
  demo.addEventListener("pointermove", event => {
    if (gesture?.id !== event.pointerId) return;
    const { chip, x, y } = gesture;
    if (!gesture.ghost) {
      if (Math.hypot(event.clientX - x, event.clientY - y) < 6) return;
      gesture.ghost = chip.cloneNode(true);
      gesture.ghost.classList.add("tier-ghost");
      gesture.ghost.setAttribute("aria-hidden", "true");
      gesture.ghost.tabIndex = -1;
      demo.append(gesture.ghost);
      suppressClick = true;
    }
    gesture.ghost.style.left = event.clientX + "px";
    gesture.ghost.style.top = event.clientY + "px";
    const target = targetAt(event);
    rows.forEach(row => row.classList.toggle("tier-target", row === target));
  });

  function finish(event) {
    if (!gesture || (event?.pointerId != null && gesture.id !== event.pointerId)) return;
    const { chip, ghost } = gesture;
    gesture = null;
    if (!ghost) return;
    ghost.remove();
    rows.forEach(row => row.classList.remove("tier-target"));
    const target = event?.type === "pointerup" && targetAt(event);
    if (target) move(chip, target);
  }
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    demo.addEventListener(type, finish);
  }
  dialog.addEventListener("close", () => {
    finish();
    select(null);
  });
})();
