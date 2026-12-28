(() => {
  const panel = document.getElementById("estimativa");
  const count = panel.querySelector("#vezes");
  const minutes = panel.querySelector("#minutos");
  const result = panel.querySelector("output");

  function calculate() {
    if (!count.validity.valid || !minutes.validity.valid) {
      result.value = "Use repetições inteiras e minutos positivos com até uma casa decimal.";
      return;
    }

    const seconds = Math.round(count.valueAsNumber * minutes.valueAsNumber * 60);
    if (!Number.isSafeInteger(seconds)) {
      result.value = "Confira os valores informados.";
      return;
    }
    const h = Math.floor(seconds / 3600);
    const m = Math.floor(seconds / 60) % 60;
    const s = seconds % 60;
    result.value = [h && h.toLocaleString("pt-BR") + " h", m && m + " min", s && s + " s"]
      .filter(Boolean).join(" ") + " por semana";
  }

  panel.addEventListener("input", calculate);
  calculate();
  panel.hidden = false;
})();
