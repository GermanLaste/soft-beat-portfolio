(() => {
  const panel = document.getElementById("synth");
  const dialog = panel.closest("dialog");
  const letters = "AWSEDFTGYHUJK";
  const notes = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si", "Do"];
  panel.innerHTML = `
    <div class="syn-controls">
      <div class="syn-scope" aria-hidden="true">
        <svg viewBox="0 0 192 44" preserveAspectRatio="none"><path/></svg>
        <span>—</span>
      </div>
      <div class="syn-voices" role="group" aria-label="Timbre">
        <button type="button" data-wave="sine" aria-pressed="true">
          <svg viewBox="0 0 24 14" aria-hidden="true"><path d="M0 7Q6 -5 12 7T24 7"/></svg>Suave
        </button>
        <button type="button" data-wave="triangle" aria-pressed="false">
          <svg viewBox="0 0 24 14" aria-hidden="true"><path d="M0 7L6 1L18 13L24 7"/></svg>Cristal
        </button>
        <button type="button" data-wave="square" aria-pressed="false">
          <svg viewBox="0 0 24 14" aria-hidden="true"><path d="M0 7H3V2H12V12H21V7H24"/></svg>Arcade
        </button>
      </div>
    </div>
    <div class="syn-keys" role="group" aria-label="Teclado de una octava"></div>
    <div class="syn-help" role="status">Tocá las teclas o usá las letras marcadas.</div>`;

  const keyboard = panel.querySelector(".syn-keys");
  const line = panel.querySelector(".syn-scope path");
  const display = panel.querySelector(".syn-scope span");
  const timbres = panel.querySelectorAll("[data-wave]");
  const keys = notes.map((note, i) => {
    const key = document.createElement("button");
    key.type = "button";
    key.textContent = letters[i];
    key.dataset.note = i;
    key.setAttribute(
      "aria-label",
      note.replace("♯", " sostenido") + (i === 12 ? " 5" : " 4") + ", " + letters[i],
    );
    key.setAttribute("aria-keyshortcuts", letters[i]);
    if (note.includes("♯")) {
      key.className = "syn-black";
      key.style.left = keyboard.querySelectorAll("button:not(.syn-black)").length * 12.5 + "%";
    }
    keyboard.append(key);
    return key;
  });

  let audio,
    scope,
    wave = "sine",
    frame;
  const samples = new Float32Array(512);
  const held = new Map();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function draw() {
    frame = null;
    const live = held.size && !reduced.matches;
    if (live) scope.getFloatTimeDomainData(samples);
    let d = "";
    for (let x = 0; x <= 192; x++) {
      const s = Math.sin((x * Math.PI) / 32);
      const preview = wave === "sine" ? s : wave === "square" ? Math.sign(s) : (2 * Math.asin(s)) / Math.PI;
      const v = live ? Math.tanh(samples[x * 2] * 13) : preview * 0.66;
      d += (x ? "L" : "M") + x + " " + Math.round(22 - v * 19);
    }
    line.setAttribute("d", d);
    if (live) frame = requestAnimationFrame(draw);
  }
  draw();

  function refresh() {
    const active = Array.from(held.values(), (voice) => voice.index);
    keys.forEach((key, index) => key.classList.toggle("syn-down", active.includes(index)));
    display.textContent = notes[active.at(-1)] || "—";
    if (!held.size || !frame) {
      cancelAnimationFrame(frame);
      draw();
    }
  }
  function release(id) {
    const voice = held.get(id);
    if (!voice) return;
    const now = audio.currentTime;
    voice.gain.gain.cancelScheduledValues(now);
    voice.gain.gain.setTargetAtTime(0, now, 0.027);
    voice.osc.stop(now + 0.15);
    held.delete(id);
    refresh();
  }
  function play(id, index) {
    if (held.get(id)?.index === index) return;
    release(id);
    try {
      if (!audio) {
        audio = new AudioContext();
        scope = audio.createAnalyser();
        scope.fftSize = samples.length;
        scope.connect(audio.destination);
      }
      if (audio.state !== "running") audio.resume().catch(unavailable);
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = wave;
      osc.frequency.value = 440 * 2 ** ((index - 9) / 12);
      const now = audio.currentTime;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(wave === "square" ? 0.045 : 0.085, now + 0.009);
      osc.connect(gain).connect(scope);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
      osc.start(now);
      held.set(id, { index, osc, gain });
      refresh();
    } catch {
      unavailable();
    }
  }
  function silence() {
    for (const id of held.keys()) release(id);
  }
  function unavailable() {
    silence();
    panel.querySelector(".syn-help").textContent = "No se pudo activar el audio en este navegador.";
  }
  timbres.forEach((button) =>
    button.addEventListener("click", () => {
      wave = button.dataset.wave;
      timbres.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      silence();
      draw();
    }),
  );

  keyboard.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || !event.target.hasAttribute("data-note")) return;
    keyboard.setPointerCapture(event.pointerId);
    play(event.pointerId, Number(event.target.dataset.note));
  });
  keyboard.addEventListener("pointermove", (event) => {
    if (!keyboard.hasPointerCapture(event.pointerId)) return;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    if (keyboard.contains(target) && target.hasAttribute("data-note")) {
      play(event.pointerId, Number(target.dataset.note));
    } else release(event.pointerId);
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    keyboard.addEventListener(type, (event) => release(event.pointerId));
  }
  keyboard.addEventListener("click", (event) => {
    if (event.detail !== 0 || !event.target.hasAttribute("data-note")) return;
    const id = Symbol();
    play(id, Number(event.target.dataset.note));
    setTimeout(() => release(id), 330);
  });
  document.addEventListener("keydown", (event) => {
    if (!dialog.open || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    const index = letters.indexOf(event.key.toUpperCase());
    if (index < 0) return;
    event.preventDefault();
    play(event.code, index);
  });
  document.addEventListener("keyup", (event) => release(event.code));
  dialog.addEventListener("close", silence);
  window.addEventListener("blur", silence);
  document.addEventListener("visibilitychange", silence);
})();
