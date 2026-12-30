(function () {
  "use strict";
  const body = document.body;
  for (const prop of ["i", "v", "h"]) {
    document.querySelectorAll("[data-var-" + prop + "]").forEach(el =>
      el.style.setProperty("--" + prop, el.getAttribute("data-var-" + prop)));
  }
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k === "vars") for (const [n, x] of Object.entries(v)) el.style.setProperty(n, String(x));
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) {
      if (kid === null || kid === undefined || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(kid));
    }
    return el;
  }
  function wireNav(nav, menuBtn, headerEl) {
    const triggers = [...nav.querySelectorAll(".nav__trigger")];
    const mq = window.matchMedia("(min-width: 64rem)");
    let timer;
    const setOpen = (t, open) => {
      t.setAttribute("aria-expanded", String(open));
      document.getElementById(t.getAttribute("aria-controls")).hidden = !open;
      headerEl.classList.toggle("mega-open", triggers.some((x) => x.getAttribute("aria-expanded") === "true"));
    };
    const closeAll = (except) => triggers.forEach((t) => { if (t !== except) setOpen(t, false); });
    // O botão voltar do aparelho fecha o menu em vez de sair da página.
    const setDrawer = (open, how) => {
      const was = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.querySelector(".sr-only").textContent = open ? "Fechar menu" : "Menu";
      headerEl.classList.toggle("drawer-open", open);
      document.documentElement.classList.toggle("no-scroll", open);
      if (!open) closeAll();
      if (open && !was) history.pushState({ pivaMenu: true }, "");
      else if (!open && was && history.state && history.state.pivaMenu) {
        if (how === "link") history.replaceState(null, ""); else if (how !== "pop") history.back();
      }
    };
    addEventListener("popstate", () => { if (menuBtn.getAttribute("aria-expanded") === "true") setDrawer(false, "pop"); });
    for (const t of triggers) {
      t.addEventListener("click", () => { const open = t.getAttribute("aria-expanded") !== "true"; if (mq.matches) closeAll(t); setOpen(t, open); });
      const li = t.parentElement;
      li.addEventListener("pointerenter", (e) => { if (!mq.matches || e.pointerType !== "mouse") return; clearTimeout(timer); timer = setTimeout(() => { closeAll(t); setOpen(t, true); }, 90); });
      li.addEventListener("pointerleave", (e) => { if (!mq.matches || e.pointerType !== "mouse") return; clearTimeout(timer); timer = setTimeout(() => setOpen(t, false), 220); });
    }
    menuBtn.addEventListener("click", () => setDrawer(menuBtn.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) { closeAll(); setDrawer(false, "link"); } });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const open = triggers.find((t) => t.getAttribute("aria-expanded") === "true");
      if (open && mq.matches) { setOpen(open, false); open.focus(); return; }
      if (menuBtn.getAttribute("aria-expanded") === "true") { setDrawer(false); menuBtn.focus(); }
    });
    document.addEventListener("click", (e) => { if (mq.matches && !nav.contains(e.target)) closeAll(); });
    nav.addEventListener("focusout", (e) => { if (mq.matches && e.relatedTarget && !nav.contains(e.relatedTarget)) closeAll(); });
    mq.addEventListener("change", () => { setDrawer(false); closeAll(); });
  }

  wireNav(document.getElementById("site-nav"), document.querySelector(".menu-btn"), document.querySelector(".site-header"));
  const legal = document.querySelector(".site-footer__legal[data-year]");
  if (legal) legal.textContent = legal.textContent.replace(/© [0-9]{4}/, "© " + new Date().getFullYear());

  const track = document.getElementById("garage-track");
  if (track) {
    const filters = document.querySelector(".garage__filters");
    const [prev, next] = document.querySelectorAll(".garage__arrow");
    const count = document.querySelector(".garage__count");
    const bays = () => [...track.children].filter((b) => !b.hidden);
    const step = () => { const b = bays()[0]; return b ? b.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : 300; };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
      const n = bays().length, idx = max > 2 && track.scrollLeft >= max ? n : Math.min(n, Math.round(track.scrollLeft / step()) + 1);
      count.textContent = String(idx).padStart(2, "0") + " / " + String(n).padStart(2, "0");
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }));
    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.target !== track) return;
      if (e.key === "ArrowRight") { e.preventDefault(); next.click(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev.click(); }
    });
    filters.addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]"); if (!b) return;
      for (const x of filters.children) x.setAttribute("aria-pressed", String(x === b));
      const f = b.dataset.filter;
      for (const bay of track.children) bay.hidden = !(f === "todos" || bay.dataset.group === f);
      track.scrollTo({ left: 0 });
      update();
    });

    let drag = null;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, left: track.scrollLeft, moved: false };
    });
    window.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) { drag.moved = true; track.classList.add("is-dragging"); }
      if (drag.moved) track.scrollLeft = drag.left - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!drag) return;
      const moved = drag.moved; drag = null;
      track.classList.remove("is-dragging");
      if (moved) {
        const swallow = (ev) => { ev.preventDefault(); ev.stopPropagation(); };
        track.addEventListener("click", swallow, { capture: true, once: true });
        setTimeout(() => track.removeEventListener("click", swallow, { capture: true }), 50);

        track.scrollTo({ left: Math.round(track.scrollLeft / step()) * step(), behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
    track.addEventListener("dragstart", (e) => e.preventDefault());
    requestAnimationFrame(update);
    window.addEventListener("resize", update);
  }

  const pipe = document.querySelector(".pipe");
  if (pipe) {
    const steps = document.querySelector(".gears");
    const rows = pipe.querySelectorAll(".pipe__row");
    const STATE = ["concluído", "em andamento", "na fila"];
    let cur = -1;
    function engage(i) {
      if (i === cur) return; cur = i;
      rows.forEach((r, k) => {
        const st = k < i ? 0 : k === i ? 1 : 2;
        r.dataset.st = String(st);
        r.lastChild.textContent = STATE[st];
      });
      steps.querySelectorAll(".gear").forEach((g, k) => { g.classList.toggle("is-on", k === i); g.classList.toggle("is-past", k < i); });
      pipe.querySelector(".pipe__count").textContent = (i + 1) + "/" + rows.length;
      pipe.style.setProperty("--done", String((i + 0.5) / rows.length));
    }
    engage(0);
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) engage(Number(e.target.dataset.i)); }, { rootMargin: "-45% 0px -45% 0px" });
      steps.querySelectorAll(".gear").forEach((g) => io.observe(g));
    }
  }

  for (const tabs of document.querySelectorAll('.showcase [role="tablist"]')) {
    const panels = tabs.parentNode.querySelectorAll('[role="tabpanel"]');
    const list = () => [...tabs.querySelectorAll("[role=tab]")];
    const select = (b) => list().forEach((x, i) => { const on = x === b; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; panels[i].hidden = !on; });
    tabs.addEventListener("click", (e) => { const b = e.target.closest("[role=tab]"); if (b) select(b); });
    tabs.addEventListener("keydown", (e) => {
      const l = list(), i = l.indexOf(document.activeElement); if (i < 0) return;
      const m = { ArrowRight: (i + 1) % l.length, ArrowLeft: (i - 1 + l.length) % l.length, Home: 0, End: l.length - 1 }[e.key];
      if (m !== undefined) { e.preventDefault(); l[m].focus(); select(l[m]); }
    });
  }
  const main = document.getElementById("conteudo");
  const stops = [...main.querySelectorAll("[data-stop]")].map((el) => ({ id: el.id, label: el.dataset.stop, el }));

  const root = document.documentElement, isHome = body.dataset.page === "home";
  const hudPct = document.querySelector(".hud__pct");
  const stopLinks = [...document.querySelectorAll(".road__stop")];
  const fills = [...document.querySelectorAll(".fill-text")];

  for (const el of fills) {
    const walk = (node) => {
      for (const n of [...node.childNodes]) {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => frag.append(/\S/.test(w) ? h("span", { class: "w" }, w) : w));
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      }
    };
    walk(el);
  }

  const stopItems = [...document.querySelectorAll(".road__stops > li")];
  function placeStops() {
    const max = Math.max(1, root.scrollHeight - innerHeight);
    const positions = stops.map(st => Math.min(1, Math.max(0,
      (st.el.getBoundingClientRect().top + scrollY - innerHeight * 0.45) / max)));
    positions.forEach((at, i) => {
      if (stopItems[i]) stopItems[i].style.setProperty("--at", at.toFixed(4));
    });
  }
  let ticking = false, previousStop = -1;
  const wordGroups = reduceMotion ? [] : fills.map(el => ({el, words: el.querySelectorAll(".w"), last: -1}));
  function onScroll() {
    ticking = false;
    const max = Math.max(1, root.scrollHeight - innerHeight);
    const p = Math.min(1, Math.max(0, scrollY / max));
    // Leia as posições antes de alterar classes e propriedades herdadas.
    let cur = 0;
    stops.forEach((st, i) => { if (st.el.getBoundingClientRect().top < innerHeight * 0.45) cur = i; });
    for (const group of wordGroups) {
      const top = group.el.getBoundingClientRect().top;
      group.lit = Math.round(Math.min(1, Math.max(0, (innerHeight * 0.85 - top) / (innerHeight * 0.5))) * group.words.length);
    }
    if (!isHome) { root.style.setProperty("--p", p.toFixed(4)); root.style.setProperty("--sy", String(Math.round(scrollY))); }
    if (previousStop !== cur) {
      previousStop = cur;
      stopLinks.forEach((a, i) => {
        a.classList.toggle("is-on", i === cur);
        a.classList.toggle("is-past", i < cur);
        if (i === cur) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    const percent = Math.round(p * 100) + "%";
    if (hudPct && hudPct.textContent !== percent) hudPct.textContent = percent;
    for (const group of wordGroups) {
      if (group.last === group.lit) continue;
      group.last = group.lit;
      group.words.forEach((w, i) => w.classList.toggle("is-lit", i < group.lit));
    }
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", () => { placeStops(); onScroll(); });
  addEventListener("load", placeStops);
  if (reduceMotion) fills.forEach((el) => el.querySelectorAll(".w").forEach((w) => w.classList.add("is-lit")));
  requestAnimationFrame(() => { placeStops(); onScroll(); });

  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".scene:not(.hero) > .wrap, .garage__rail, .lane, .sign, .pillar, .bay").forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }
  setTimeout(() => body.classList.add("is-ignited"), 60);

  const term = document.querySelector(".term");
  if (term) {
    const lines = [...term.querySelectorAll(".term__line")];
    const typeAll = async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (const ln of lines) {
        ln.classList.add("is-on");
        const txt = ln.dataset.type;
        if (txt) {
          const out = ln.querySelector(".term__txt");
          for (let k = 1; k <= txt.length; k++) { out.textContent = txt.slice(0, k); await wait(38); }
          await wait(260);
        } else await wait(320);
      }
      term.classList.add("is-done");
    };
    if (reduceMotion) { lines.forEach((ln) => { ln.classList.add("is-on"); const o = ln.querySelector(".term__txt"); if (o) o.textContent = ln.dataset.type; }); term.classList.add("is-done"); }
    else setTimeout(typeAll, 900);
  }

  const stage = document.querySelector(".hero__stage");
  if (stage && finePointer && !reduceMotion) {
    document.querySelector(".hero").addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      stage.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      stage.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  }

  for (const el of document.querySelectorAll(".lg-target, .btn")) {
    el.classList.add("lg");
    el.append(h("span", { class: "lg__fx", "aria-hidden": "true" }));
  }
  let active = null, raf = 0, last = null;
  const paint = () => {
    raf = 0; if (!active || !last) return;
    const r = active.getBoundingClientRect();
    const x = last.clientX - r.left, y = last.clientY - r.top;
    active.style.setProperty("--mx", x + "px"); active.style.setProperty("--my", y + "px");
    if (finePointer && !reduceMotion && active.classList.contains("magnetic")) {
      active.style.setProperty("--tx", ((x / r.width - 0.5) * 10).toFixed(1) + "px");
      active.style.setProperty("--ty", ((y / r.height - 0.5) * 8).toFixed(1) + "px");
    }
  };
  const release = (el) => { el.classList.remove("is-lit"); el.style.removeProperty("--tx"); el.style.removeProperty("--ty"); };
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest && e.target.closest(".lg");
    if (el !== active) { if (active) release(active); active = el; if (el) el.classList.add("is-lit"); }
    last = e; if (active && !raf) raf = requestAnimationFrame(paint);
  }, { passive: true });
  document.addEventListener("pointerleave", () => { if (active) release(active); active = null; });
  document.addEventListener("pointerdown", (e) => {
    const el = e.target.closest && e.target.closest(".lg"); if (!el) return;
    const r = el.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2.2;
    const drop = h("span", { class: "lg__drop", "aria-hidden": "true" });
    Object.assign(drop.style, { width: size + "px", height: size + "px", left: e.clientX - r.left - size / 2 + "px", top: e.clientY - r.top - size / 2 + "px" });
    el.append(drop);
    drop.addEventListener("animationend", () => drop.remove());
    setTimeout(() => drop.remove(), 1200);
  });
  document.addEventListener("pointerup", (e) => {
    if (e.pointerType === "mouse") return;
    const el = e.target.closest && e.target.closest(".lg"); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px"); el.style.setProperty("--my", e.clientY - r.top + "px");
    el.classList.add("is-lit"); setTimeout(() => el.classList.remove("is-lit"), 900);
  });

  // Progresso das etapas da home: uma linha reta acompanha a rolagem e acende as etapas, que ficam acesas.
  const rail = document.querySelector(".rail");
  if (rail) {
    const steps = [...rail.querySelectorAll(".step")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)"), wide = window.matchMedia("(min-width: 56.25rem)");
    let queued = false, last = -1;
    const frame = () => {
      queued = false;
      const r = rail.getBoundingClientRect();
      const p = still.matches ? 1 : Math.min(1, Math.max(0, wide.matches ? (innerHeight * 0.8 - r.top) / (innerHeight * 0.45) : (innerHeight * 0.7 - r.top) / r.height));
      if (Math.abs(p - last) < 0.004) return;
      last = p;
      rail.style.setProperty("--prog", p.toFixed(3));
      steps.forEach((st, i) => st.classList.toggle("is-on", still.matches || (wide.matches ? p > (i + 0.2) / steps.length : st.getBoundingClientRect().top < innerHeight * 0.7)));
    };
    const request = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", () => { last = -1; request(); });
    still.addEventListener("change", () => { last = -1; request(); });
    frame();
  }

  // Botão flutuante do WhatsApp: aparece depois da abertura e some perto do rodapé.
  const fab = document.querySelector(".fab");
  if (fab && "IntersectionObserver" in window) {
    let past = false, foot = false;
    const sync = () => fab.classList.toggle("is-on", past && !foot);
    const first = document.getElementById("topo") || main.firstElementChild, footer = document.querySelector(".site-footer");
    if (first) new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); }, { rootMargin: "-72px 0px 0px 0px" }).observe(first);
    if (footer) new IntersectionObserver(([e]) => { foot = e.isIntersecting; sync(); }).observe(footer);
  }

  if (location.hash) {
    const t = document.getElementById(location.hash.slice(1));
    if (t) setTimeout(() => {
      const top = t.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0);
      scrollTo({ top, behavior: "instant" });
      document.querySelectorAll(".reveal").forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add("is-in"); });
      onScroll();
    }, 60);
  }
})();
