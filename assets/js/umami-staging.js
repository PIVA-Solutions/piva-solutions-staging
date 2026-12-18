// Integração exclusiva do staging. Sem ID, só emite um evento local para testes.
(() => {
  "use strict";
  const root = "/piva-solutions-staging/";
  if (location.origin !== "https://piva-solutions.github.io" || !location.pathname.startsWith(root)) return;
  const page = "/" + location.pathname.slice(root.length).replace(/(^|\/)index\.html$/, "$1");
  const pages = ["/", "/produtos.html", "/privacidade/", "/criacao-de-sites/", "/landing-pages/",
    "/sites-para-revendas/", "/desenvolvimento-de-sistemas/", "/automacoes/", "/piva-agenda/",
    "/sites-para-barbearias/", "/sites-para-clinicas-de-estetica/"];
  if (!pages.includes(page)) return;
  const website = document.currentScript.dataset.websiteId;
  const enabled = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(website || "");

  // Somente códigos de campanha conhecidos. Nunca repassar parâmetros livres.
  const allowed = {
    utm_source: ["google", "bing", "instagram", "facebook", "meta", "linkedin", "whatsapp", "newsletter", "piva", "teste"],
    utm_medium: ["cpc", "paid", "paid_social", "social", "organic", "email", "referral", "qr", "teste"],
    utm_campaign: ["piva", "sites", "barbearias", "estetica", "agenda", "revendas", "institucional", "teste", "staging"],
    utm_content: ["bio", "story", "stories", "feed", "banner", "reels", "link", "teste"],
    utm_term: ["sites", "landing-pages", "barbearias", "estetica", "agenda", "revendas", "teste"]
  };
  function clean(params) {
    const result = {};
    for (const [key, list] of Object.entries(allowed)) {
      const value = params.get(key)?.toLowerCase();
      if (list.includes(value)) result[key] = value;
    }
    return result;
  }
  function origin() {
    const tags = clean(new URLSearchParams(location.search));
    const internal = document.referrer.startsWith(location.origin + root);
    const key = "piva.staging.campanha";
    if (internal && !Object.keys(tags).length) {
      try {
        const previous = new URLSearchParams(sessionStorage.getItem(key) || "");
        const source = previous.get("origem");
        if (["direta", "outra", ...allowed.utm_source].includes(source)) return { origem: source, ...clean(previous) };
      } catch {}
    }
    let source = "direta";
    if (document.referrer && !internal) {
      source = "outra";
      try {
        const host = new URL(document.referrer).hostname;
        for (const domain of ["google.com", "google.com.br", "bing.com", "instagram.com", "facebook.com", "linkedin.com", "whatsapp.com"]) {
          if (host === domain || host.endsWith("." + domain)) source = domain.split(".")[0];
        }
      } catch {}
    }
    const data = { origem: tags.utm_source || source, ...tags };
    try { sessionStorage.setItem(key, new URLSearchParams(data).toString()); } catch {}
    return data;
  }
  const campaign = origin();
  // API de eventos do Umami Cloud. Não carregar o tracker automático nem ler o texto dos links.
  function send(name, data) {
    const payload = { hostname: location.hostname, url: page };
    if (name) Object.assign(payload, { name, data });
    if (!enabled) {
      document.dispatchEvent(new CustomEvent("piva:simulacao", { detail: payload }));
      return;
    }
    fetch("https://gateway.umami.is/api/send", {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
      redirect: "error", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "event", payload: { website, ...payload } })
    }).catch(() => {});
  }
  document.addEventListener("click", event => {
    const button = event.target.closest("a,button");
    if (!button) return;
    const area = button.closest(".pedido") ? "orcamento" : button.closest("header") ? "cabecalho" :
      button.closest("footer") ? "rodape" : button.closest(".hero") ? "inicio" :
      button.closest(".finish") ? "contato" : "conteudo";
    if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(button.hostname)) {
      send("whatsapp_click", { area, ...campaign });
    } else if (button.matches(".btn,.header-cta,.link")) {
      const target = button.protocol === "mailto:" ? "email" :
        button.origin !== location.origin ? "externo" :
        ["#proposta", "#simulacao", "#tempo", "#exemplos", "#contato"].includes(button.hash) ? button.hash.slice(1) : "interno";
      send("cta_click", { area, destino: target });
    }
  }, true);
  document.addEventListener("change", event => {
    const el = event.target;
    if (!el.matches('.pedido input[type="checkbox"]')) return;
    const index = [...el.closest(".pedido").querySelectorAll('input[type="checkbox"]')].indexOf(el);
    const codes = page === "/sites-para-barbearias/" ? ["precos", "galeria", "mapa", "contato", "agenda"] :
      ["catalogo", "equipe", "avaliacao", "agenda", "orientacoes"];
    if (codes[index]) send("orcamento_change", { recurso: codes[index], acao: el.checked ? "incluir" : "remover" });
  });
  send();
})();
