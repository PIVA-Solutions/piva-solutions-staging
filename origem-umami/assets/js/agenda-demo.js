(() => {
  const demo = document.getElementById("agenda-demo");
  const slots = demo.querySelector(".agenda-slots");
  const output = demo.querySelector("output");
  const format = minutes => Math.floor(minutes / 60) + "h" + String(minutes % 60).padStart(2, "0");

  function render() {
    const duration = Number(demo.querySelector('[name="servico"]:checked').value);
    slots.replaceChildren();
    output.textContent = "Selecione um horário para ver quando termina.";
    // Minutos a partir da meia-noite. Reserva fictícia das 10h às 11h.
    for (let start = 9 * 60; start + duration <= 12 * 60; start += 30) {
      if (start < 11 * 60 && start + duration > 10 * 60) continue;
      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "horario";
      radio.value = String(start);
      radio.addEventListener("change", () => {
        output.textContent = `Simulação das ${format(start)} às ${format(start + duration)} (${duration} min).`;
      });
      label.append(radio, format(start));
      slots.append(label);
    }
  }
  demo.querySelectorAll('[name="servico"]').forEach(input => input.addEventListener("change", render));
  render();
  demo.hidden = false;
})();
