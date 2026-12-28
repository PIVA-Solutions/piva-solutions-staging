(() => {
  const panel = document.querySelector(".pedido");
  const output = panel.querySelector("output");
  const links = document.querySelectorAll('main a[href^="https://wa.me/"]');
  const message = output.textContent;
  const url = new URL(links[0].href);
  function update() {
    const items = Array.from(panel.querySelectorAll("input:checked"), el => "\u2022 " + el.value);
    output.textContent = items.length ? message + "\n\nTenho interesse nestes recursos:\n" + items.join("\n") : message;
    url.searchParams.set("text", output.textContent);
    links.forEach(link => { link.href = url.href; });
  }
  panel.addEventListener("change", update);
  window.addEventListener("pageshow", update);
  update();
  document.getElementById("pedido-intro").hidden = false;
  panel.hidden = false;
})();
