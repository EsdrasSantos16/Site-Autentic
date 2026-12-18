(function () {
  "use strict";
  var GA_ID = "G-YLRNBFMT9Y";
  var KEY = "autentic-cookies";
  var loaded = false;

  function choice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }

  function track(name, params) {
    if (loaded && window.gtag) window.gtag("event", name, params || {});
  }

  function hideBanner() {
    var b = document.querySelector(".autentic-cookie-banner");
    if (b) b.remove();
  }

  function showBanner() {
    if (document.querySelector(".autentic-cookie-banner")) return;
    var b = document.createElement("div");
    b.className = "autentic-cookie-banner";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Aviso de cookies");
    b.innerHTML =
      '<p>Usamos cookies do Google Analytics só para entender quantas pessoas visitam o site e o que procuram. Você aceita? <a href="/privacidade.html">Saiba mais</a></p>' +
      '<div class="autentic-cookie-actions">' +
        '<button type="button" class="autentic-cookie-reject">Recusar</button>' +
        '<button type="button" class="autentic-cookie-accept">Aceitar</button>' +
      '</div>';
    b.querySelector(".autentic-cookie-accept").addEventListener("click", function () {
      save("aceito"); hideBanner(); loadAnalytics();
    });
    b.querySelector(".autentic-cookie-reject").addEventListener("click", function () {
      save("recusado"); hideBanner();
      if (loaded) window.location.reload();
    });
    document.body.appendChild(b);
  }

  window.autenticCookies = { open: showBanner };

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest && ev.target.closest("a, button");
    if (!el) return;
    if (el.matches(".autentic-cookie-settings")) { ev.preventDefault(); showBanner(); return; }
    var href = el.getAttribute("href") || "";
    var text = (el.textContent || "").trim();
    if (/wa\.me\//.test(href)) {
      var origem = el.classList.contains("autentic-equipment-cta") ? "pedir_orcamento_maquina"
        : el.classList.contains("autentic-whatsapp-float") ? "botao_flutuante" : "link_whatsapp";
      track("clique_whatsapp", { origem: origem, item: el.getAttribute("aria-label") || text });
    } else if (/^tel:/.test(href)) {
      track("clique_telefone");
    } else if (/^mailto:/.test(href)) {
      track("clique_email");
    } else if (/instagram\.com/.test(href)) {
      track("clique_instagram");
    } else if (/BAIXAR CAT[AÁ]LOGO/i.test(text) || /catalogo-autentic-north\.pdf/.test(href)) {
      track("download_catalogo");
    } else if (el.tagName === "BUTTON" && /ENVIAR MENSAGEM VIA WHATSAPP/i.test(text)) {
      track("clique_whatsapp", { origem: "formulario" });
    }
  }, true);

  function start() {
    var c = choice();
    if (c === "aceito") loadAnalytics();
    else if (c !== "recusado") showBanner();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
