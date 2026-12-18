(function () {
  "use strict";

  const icons = {
    architecture: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 39h34M10 39V19l14-10 14 10v20M17 39V25h14v14M20 20h8M24 9v-5M10 19h28"/></svg>',
    property: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 40h34M10 40V18h10v22M28 40V8h10v32M13 23h4M13 29h4M13 35h4M31 14h4M31 20h4M31 26h4M31 32h4"/></svg>',
    renovation: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40h32M11 40V18h26v22M15 18V9h18v9M16 25h5M27 25h5M16 31h5M27 31h5M16 37h5M27 37h5"/></svg>',
    management: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 8h24v31H10zM15 14h14M15 21h14M15 28h8M15 35h5M36 31l3 3-7 7-4 1 1-4zM28 41h12"/></svg>',
    painting: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 10h24v8H8zM14 18v13M26 18v13M12 31h16v7H12zM34 10h5v28h-5z"/></svg>',
    team: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="18" cy="14" r="5"/><circle cx="31" cy="14" r="5"/><path d="M8 38c0-7 4-11 10-11s10 4 10 11M21 38c0-6 4-10 10-10 5 0 9 4 9 10M10 23h27"/></svg>',
    layout: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="9" width="32" height="30" rx="1"/><path d="M8 19h32M19 19v20M29 19v20M19 29h10"/></svg>',
    construction: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 39h32M12 39V20l12-9 12 9v19M17 25h5M26 25h5M17 31h5M26 31h5M22 39V31h4v8"/></svg>',
    floor: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 37h34M10 37V25l14-8 14 8v12M14 28h20M18 37v-6h12v6M9 18l15-8 15 8"/></svg>'
    ,
    machinery: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 38h36M9 38V24h13v14M22 30h10l7 8M25 30l4-13h8l3 13M29 17h8M13 24v-7h8v7M12 31h7M31 23h5"/></svg>'
  };

  const services = [
    ["Pavimentação e drenagem", "floor", "#projects"],
    ["Locação de máquinas", "machinery", "#equipment"],
    ["Reforma de escritório", "renovation"],
    ["Gestão de obra", "management"],
    ["Pintura externa e interna", "painting"],
    ["Implantações corporativas", "team"],
    ["Alteração de layout", "layout"],
    ["Obras e reformas", "construction"]
  ];

  const projects = [
    ["Recapeamento asfáltico", ["/attached_assets/image_1787677420883.webp", "/assets/recapeamento-1.webp"], "Pavimentação", "Boa Vista/RR"],
    ["Rede de drenagem pluvial com galerias e caixas de inspeção", ["/attached_assets/image_1788276430299.webp", "/attached_assets/image_1788276492785.webp", "/attached_assets/image_1788276532080.webp"], "Drenagem"],
    ["Piso industrial em concreto", ["/attached_assets/image_1787677523491.webp", "/attached_assets/image_1787677568550.webp"], "Pisos industriais"],
    ["Piso industrial de alta resistência com acabamento em corundum", "/attached_assets/image_1787678944970.webp", "Pisos industriais"],
    ["Muro de arrimo", "/assets/image_1781549533358-Bo37IM5-.webp", "Obras civis"],
    ["Muro pré-moldado", "/assets/image_1781540858510-qYZpFHcx.webp", "Obras civis"],
    ["Fundação em baldrame", "/assets/image_1781540889930-BYaxwSt8.webp", "Obras civis", "Autazes/AM"],
    ["Escada em concreto armado", "/assets/image_1781540873034-N9WNdpkP.webp", "Obras civis"],
    ["Alvenaria", "/assets/image_1781540937156-BxhlV5aZ.webp", "Obras civis", "Autazes/AM"],
    ["Instalações hidrossanitárias", "/attached_assets/image_1787677355625.webp", "Instalações"],
    ["Instalações elétricas", "/assets/image_1781550103135-Co0wGSK7.webp", "Instalações"],
    ["Acabamento em louças e metais", "/attached_assets/image_1787676685105.webp", "Acabamento"],
    ["Pintura interna e externa", "/attached_assets/image_1787677242332.webp", "Pintura"],
    ["Fiscalização de obra", "/attached_assets/image_1787677293786.webp", "Fiscalização"]
  ];

  function renderServices(section) {
    section.className = "autentic-services-redesign";
    section.innerHTML =
      '<div class="autentic-section-inner">' +
        '<header class="autentic-section-header">' +
          '<p class="autentic-section-kicker">Sólida experiência e conhecimento técnico</p>' +
          '<h2 class="autentic-section-heading">Nossos serviços</h2>' +
          '<p class="autentic-section-intro">Da terraplenagem ao acabamento: pavimentação, drenagem, obras civis, reformas e locação de máquinas, com planejamento e qualidade em cada etapa.</p>' +
        '</header>' +
        '<div class="autentic-services-grid">' +
          services.map(function (item) {
            return '<article class="autentic-service-item"><div class="autentic-service-icon">' + icons[item[1]] + '</div><h3>' + item[0] + '</h3><a class="autentic-service-link" href="' + (item[2] || "#projects") + '">Saiba mais</a></article>';
          }).join("") +
        '</div>' +
      '</div>';
  }

  function renderProjects(section) {
    section.className = "autentic-projects-redesign";
    const categories = ["Todas"].concat(Array.from(new Set(projects.map(function (item) { return item[2]; }))));
    section.innerHTML =
      '<div class="autentic-section-inner">' +
        '<header class="autentic-section-header">' +
          '<p class="autentic-section-kicker">Compromisso com qualidade</p>' +
          '<h2 class="autentic-section-heading">Nossas obras</h2>' +
          '<p class="autentic-section-intro">Confira alguns dos projetos e serviços realizados pela Autentic North.</p>' +
        '</header>' +
        '<div class="autentic-project-filters" role="group" aria-label="Filtrar obras por categoria">' +
          categories.map(function (category, index) {
            return '<button type="button" class="autentic-project-filter' + (index === 0 ? ' is-active' : '') + '" data-category="' + category + '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '">' + category + '</button>';
          }).join("") +
        '</div>' +
        '<div class="autentic-projects-grid">' +
          projects.map(function (item) {
            const images = Array.isArray(item[1]) ? item[1] : [item[1]];
            const gallery = '<div class="autentic-project-gallery">' +
              '<img class="autentic-project-image" src="' + images[0] + '" alt="' + item[0] + '" loading="lazy">' +
              (images.length > 1 ? '<button class="autentic-gallery-arrow autentic-gallery-prev" type="button" aria-label="Imagem anterior">‹</button><button class="autentic-gallery-arrow autentic-gallery-next" type="button" aria-label="Próxima imagem">›</button><span class="autentic-gallery-count">1 / ' + images.length + '</span>' : '') +
              '</div>';
            return '<article class="autentic-project-card" data-category="' + item[2] + '" data-gallery=\'' + JSON.stringify(images) + '\'>' + gallery + '<div class="autentic-project-content"><span class="autentic-project-tag">' + item[2] + '</span><h3>' + item[0] + '</h3><p class="autentic-project-location">' + (item[3] || 'Manaus/AM') + '</p></div></article>';
          }).join("") +
        '</div>' +
      '</div>';
    const filterButtons = section.querySelectorAll(".autentic-project-filter");
    const cards = section.querySelectorAll(".autentic-project-card");
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const category = button.dataset.category;
        filterButtons.forEach(function (filter) {
          const active = filter === button;
          filter.classList.toggle("is-active", active);
          filter.setAttribute("aria-pressed", active ? "true" : "false");
        });
        showAll = category !== "Todas";
        applyLimit(category);
      });
    });
    let showAll = false;
    const LIMITE = 6;
    const more = document.createElement("div");
    more.className = "autentic-projects-more";
    more.innerHTML = '<button type="button" class="autentic-project-filter is-active">Ver mais obras</button>';
    section.querySelector(".autentic-section-inner").appendChild(more);
    function applyLimit(category) {
      let shown = 0;
      cards.forEach(function (card) {
        const match = category === "Todas" || card.dataset.category === category;
        shown += match ? 1 : 0;
        card.hidden = !match || (!showAll && shown > LIMITE);
      });
      more.hidden = showAll || shown <= LIMITE;
    }
    more.querySelector("button").addEventListener("click", function () {
      showAll = true;
      applyLimit("Todas");
    });
    applyLimit("Todas");
    section.querySelectorAll(".autentic-project-card[data-gallery]").forEach(function (card) {
      const images = JSON.parse(card.dataset.gallery);
      if (images.length < 2) return;
      let current = 0;
      const image = card.querySelector(".autentic-project-image");
      const count = card.querySelector(".autentic-gallery-count");
      const update = function (step) {
        current = (current + step + images.length) % images.length;
        image.src = images[current];
        count.textContent = (current + 1) + " / " + images.length;
      };
      card.querySelector(".autentic-gallery-prev").addEventListener("click", function () { update(-1); });
      card.querySelector(".autentic-gallery-next").addEventListener("click", function () { update(1); });
    });
  }

  function renderCreaBadge() {
    const footer = document.querySelector("footer");
    const intro = footer && footer.querySelector(".container > div > div:first-child");
    if (!intro || intro.dataset.creaBadge) return;
    footer.classList.add("autentic-footer-redesign");
    intro.dataset.creaBadge = "true";
    intro.insertAdjacentHTML("beforeend", '<div class="autentic-crea-badge" aria-label="Empresa certificada pelo CREA"><span class="autentic-crea-seal">✓</span><span><strong>Empresa certificada pelo CREA</strong><small>Compromisso técnico e profissional</small></span></div>');
  }

  function renderWhatsapp() {
    if (document.querySelector(".autentic-whatsapp-float")) return;
    const message = encodeURIComponent("Olá! Gostaria de solicitar um orçamento com a Autentic North.");
    document.body.insertAdjacentHTML("beforeend", '<a class="autentic-whatsapp-float" href="https://wa.me/5592995047888?text=' + message + '" target="_blank" rel="noopener noreferrer" aria-label="Falar com a Autentic North pelo WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.5a12.4 12.4 0 0 0-10.7 18.7L3.8 28.3l6.3-1.5A12.5 12.5 0 1 0 16 3.5Z"/><path d="M11.8 10.2c.3-.4.6-.4 1-.3l1 .1c.3 0 .5.2.6.6l.5 1.5c.1.3 0 .6-.2.8l-.7.8c-.2.2-.2.4-.1.6.5 1 1.3 1.8 2.2 2.4.7.4 1.2.6 1.5.7.2 0 .4 0 .6-.2l.9-1c.2-.2.5-.3.8-.2l1.5.7c.3.1.5.3.5.6l-.1 1.1c0 .4-.2.7-.6.9-.5.3-1.2.4-2 .2-1.1-.3-2.5-1-3.8-2.1-1.2-1-2.4-2.3-3.1-3.5-.6-1.1-1-2.2-.9-3.1.1-.6.3-1.2.7-1.6Z"/></svg><span>WhatsApp</span></a>');
  }

  function renderEquipmentButtons() {
    const section = document.getElementById("equipment");
    if (!section || section.dataset.autenticButtons) return;
    const titles = section.querySelectorAll("h3");
    if (!titles.length) return;
    section.dataset.autenticButtons = "true";
    titles.forEach(function (title) {
      const name = title.textContent.trim();
      const text = encodeURIComponent("Olá! Gostaria de um orçamento de locação: " + name + ".");
      const link = document.createElement("a");
      link.className = "autentic-equipment-cta";
      link.href = "https://wa.me/5592995047888?text=" + text;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Pedir orçamento";
      link.setAttribute("aria-label", "Pedir orçamento de locação: " + name);
      title.parentElement.appendChild(link);
    });
  }

  function mergeMissionVision() {
    const about = document.getElementById("about");
    const section = about && about.nextElementSibling;
    if (!section || about.dataset.autenticMission) return;
    if (!/Missão/.test(section.textContent) || !/Visão/.test(section.textContent)) return;
    const grid = section.querySelector(".grid");
    const inner = about.querySelector(".container") || about;
    if (!grid) return;
    about.dataset.autenticMission = "true";
    grid.classList.add("autentic-mission-grid");
    inner.appendChild(grid);
    section.remove();
  }

  function renderTrustBand() {
    const projects = document.getElementById("projects");
    if (!projects || document.querySelector(".autentic-trust-band")) return;
    const pin = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.6 7-12a7 7 0 0 0-14 0c0 5.4 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
    const items = [
      ['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6M3 10h18"/></svg>', "Órgãos públicos", "Pavimentação, drenagem e obras públicas"],
      ['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M6 21V8h8v13M14 12h4v9M9 11h2M9 15h2M6 8l4-4 4 4"/></svg>', "Construtoras", "Locação de máquinas e execução de etapas da obra"],
      ['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V11l7-6 7 6v10M10 21v-5h4v5"/></svg>', "Empresas e particulares", "Obras civis, reformas, pisos e acabamento"]
    ];
    const band = document.createElement("section");
    band.className = "autentic-trust-band";
    band.setAttribute("aria-label", "Quem atendemos");
    band.innerHTML =
      '<div class="autentic-section-inner">' +
        '<p class="autentic-trust-title">Atendemos todo o Amazonas e Roraima</p>' +
        '<p class="autentic-trust-sub">' + pin + 'Com base em Manaus, levamos equipe e máquinas até a sua obra</p>' +
        '<div class="autentic-trust-grid">' +
          items.map(function (item) {
            return '<div class="autentic-trust-item"><span class="autentic-trust-icon">' + item[0] + '</span><span><strong>' + item[1] + '</strong><small>' + item[2] + '</small></span></div>';
          }).join("") +
        '</div>' +
      '</div>';
    projects.parentNode.insertBefore(band, projects);
  }

  const INSTAGRAM_URL = "https://www.instagram.com/autentic_north/";
  const INSTAGRAM_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" class="dot"/></svg>';

  function renderInstagram() {
    const contact = document.getElementById("contact");
    const phone = contact && contact.querySelector('a[href^="tel:"]');
    const row = phone && phone.closest(".flex.items-start");
    if (row && !contact.querySelector(".autentic-instagram-row")) {
      row.insertAdjacentHTML("afterend",
        '<div class="flex items-start gap-4 autentic-instagram-row"><div class="p-3 bg-card border border-border shrink-0 autentic-instagram-icon">' + INSTAGRAM_ICON + '</div>' +
        '<div><h4 class="font-bold text-lg mb-1">Instagram</h4><p class="text-muted-foreground"><a class="hover:text-primary transition-colors" href="' + INSTAGRAM_URL + '" target="_blank" rel="noopener noreferrer">@autentic_north</a></p></div></div>');
    }
  }

  function renderPrivacy() {
    const footer = document.querySelector("footer");
    if (footer && !footer.querySelector(".autentic-privacy-link")) {
      const rights = Array.from(footer.querySelectorAll("p, span, div")).find(function (el) {
        return el.children.length === 0 && /direitos reservados/i.test(el.textContent);
      });
      if (rights) rights.insertAdjacentHTML("beforeend", ' <a class="autentic-privacy-link" href="/privacidade.html">Política de Privacidade</a> <a class="autentic-privacy-link autentic-cookie-settings" href="#cookies">Preferências de cookies</a>');
    }
    const contact = document.getElementById("contact");
    const button = contact && Array.from(contact.querySelectorAll("button")).find(function (b) { return /whatsapp/i.test(b.textContent); });
    if (button && !contact.querySelector(".autentic-form-privacy")) {
      button.insertAdjacentHTML("afterend", '<p class="autentic-form-privacy">Seus dados são usados só para responder ao seu contato. <a href="/privacidade.html">Política de Privacidade</a></p>');
    }
  }

  function apply() {
    const servicesSection = document.getElementById("services");
    const projectsSection = document.getElementById("projects");
    if (!servicesSection || !projectsSection) return false;
    if (!servicesSection.dataset.autenticRedesigned) {
      renderServices(servicesSection);
      servicesSection.dataset.autenticRedesigned = "true";
    }
    if (!projectsSection.dataset.autenticRedesigned) {
      renderProjects(projectsSection);
      projectsSection.dataset.autenticRedesigned = "true";
    }
    renderTrustBand();
    renderCreaBadge();
    renderInstagram();
    renderPrivacy();
    renderWhatsapp();
    renderEquipmentButtons();
    mergeMissionVision();
    if (window.location.hash === "#services" || window.location.hash === "#projects") {
      window.setTimeout(function () {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target) target.scrollIntoView({ block: "start" });
      }, 0);
    }
    return true;
  }

  let attempts = 0;
  const timer = setInterval(function () {
    attempts += 1;
    if (apply() || attempts > 100) clearInterval(timer);
  }, 50);
})();