(() => {
  const demo = document.getElementById("agenda-demo");
  const output = demo.querySelector("output");
  function render() {
    const duration = Number(demo.querySelector(":checked").value);
    const slots = [];
    // Minutos a partir da meia-noite. Reserva fictícia das 10h às 11h.
    for (let start = 9 * 60; start + duration <= 12 * 60; start += 30) {
      if (start < 11 * 60 && start + duration > 10 * 60) continue;
      const time = document.createElement("span");
      time.textContent = Math.floor(start / 60) + "h" + String(start % 60).padStart(2, "0");
      slots.push(time);
    }
    output.replaceChildren(...slots);
  }
  demo.addEventListener("change", render);
  render();
  demo.hidden = false;
})();
