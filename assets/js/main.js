/*
 * BlueJet International Trade — page rendering & interactions (6 languages).
 * Plain JavaScript, no external dependencies, works from file:// and any static host.
 * Canonical English copy lives in assets/js/content.js; translations in assets/js/i18n.js.
 */
(function () {
  "use strict";

  var C = window.SITE_CONTENT;
  var L = window.SITE_I18N;
  if (!C || !L) return;

  var PRICE = C.meta.pricingStatement;
  var EMAIL = C.meta.email;
  var currentLang = L.defaultLang || "en";

  var pageTitles = {
    "index.html": "BlueJet International Trade — Melamine Board Flat-Pack Cabinets, Huzhou, China",
    "products.html": "Products — BlueJet International Trade",
    "entryway.html": "Entryway Series — BlueJet International Trade",
    "living.html": "Living Series — BlueJet International Trade",
    "bedroom.html": "Bedroom Series — BlueJet International Trade",
    "factory.html": "Factory & Materials — BlueJet International Trade",
    "contact.html": "Contact & Inquiry — BlueJet International Trade"
  };

  /* ---------- i18n helpers ---------- */
  function isEnabled(code) {
    if (!code) return false;
    for (var i = 0; i < L.languages.length; i++) {
      if (L.languages[i].code === code && L.languages[i].enabled) return true;
    }
    return false;
  }

  function langMeta(code) {
    for (var i = 0; i < L.languages.length; i++) {
      if (L.languages[i].code === code) return L.languages[i];
    }
    return L.languages[0];
  }

  function urlLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (isEnabled(q)) return q;
    } catch (err) { /* ignore */ }
    return null;
  }

  function storedLang() {
    try {
      var s = window.localStorage.getItem(L.storageKey);
      if (isEnabled(s)) return s;
    } catch (err) { /* localStorage may be unavailable on file:// in some browsers */ }
    return null;
  }

  function t(value) {
    if (value == null) return "";
    var str = String(value);
    if (currentLang === L.defaultLang || str === "TBC") return str;
    var pack = (L.strings && L.strings[currentLang]) || {};
    return Object.prototype.hasOwnProperty.call(pack, str) ? pack[str] : str;
  }

  function fmt(str, vars) {
    return t(str).replace(/\{(\w+)\}/g, function (match, key) {
      return vars && Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match;
    });
  }

  function applyDocumentLang() {
    var meta = langMeta(currentLang);
    document.documentElement.setAttribute("lang", currentLang);
    document.documentElement.setAttribute("dir", meta.dir || "ltr");
    var title = pageTitles[pageName()];
    if (title) document.title = t(title);
  }

  function syncUrl(lang) {
    try {
      var u = new URL(window.location.href);
      u.searchParams.set("lang", lang);
      window.history.replaceState(null, "", u.toString());
    } catch (err) { /* file:// may disallow replaceState; localStorage keeps the choice */ }
  }

  function setLang(code, persist) {
    if (!isEnabled(code)) return false;
    currentLang = code;
    if (persist) {
      try { window.localStorage.setItem(L.storageKey, code); } catch (err) { /* ignore */ }
      syncUrl(code);
    }
    return true;
  }

  /* ---------- helpers ---------- */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function tr(value) { return esc(t(value)); }

  function seriesById(id) {
    for (var i = 0; i < C.series.length; i++) {
      if (C.series[i].id === id) return C.series[i];
    }
    return null;
  }

  function productsBySeries(id) {
    return C.products.filter(function (p) { return p.series === id; });
  }

  function pageName() {
    var file = window.location.pathname.split("/").pop();
    return file || "index.html";
  }

  function currentNavHref() {
    var file = pageName();
    if (seriesById(file.replace(".html", ""))) return "products.html";
    return file;
  }

  /* ---------- header / footer ---------- */
  function langSwitcherHtml() {
    var opts = L.languages.filter(function (l) { return l.enabled; }).map(function (l) {
      return '<option value="' + esc(l.code) + '"' + (l.code === currentLang ? " selected" : "") + ">" + esc(l.native) + "</option>";
    }).join("");
    return '<div class="lang-switcher">' +
      '<label class="lang-label" for="lang-select">' + tr("Language") + '</label>' +
      '<select id="lang-select" aria-label="' + tr("Select language") + '">' + opts + "</select>" +
    "</div>";
  }

  function whatsappHeaderPill() {
    var wa = C.meta.whatsapp;
    if (wa.url) {
      return '<a class="wa-pill" href="' + esc(wa.url) + '" target="_blank" rel="noopener">WhatsApp</a>';
    }
    return '<span class="wa-pill is-placeholder" role="note" title="' + tr(wa.text) + '">WhatsApp</span>';
  }

  function renderHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var current = currentNavHref();
    var links = C.nav.map(function (item) {
      var active = item.href === current ? ' class="nav-link is-active" aria-current="page"' : ' class="nav-link"';
      return '<a href="' + esc(item.href) + '"' + active + ">" + tr(item.label) + "</a>";
    }).join("");

    host.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html" aria-label="' + esc(C.meta.brand) + ' — ' + tr("Home") + '">' +
          '<span class="brand-mark" aria-hidden="true">B</span>' +
          '<span class="brand-text"><strong>' + esc(C.meta.shortBrand) + '</strong><small>' + tr("International Trade Co., Ltd.") + '</small></span>' +
        "</a>" +
        '<nav id="site-nav" class="site-nav" aria-label="Main navigation">' + links +
          '<a class="btn btn-small btn-primary nav-cta" href="contact.html">' + tr("Get a quotation") + "</a>" +
        "</nav>" +
        '<div class="header-tools">' +
          whatsappHeaderPill() +
          langSwitcherHtml() +
          '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">' + tr("Menu") + "</button>" +
        "</div>" +
      "</div>";
  }

  function renderFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    var links = C.nav.map(function (item) {
      return '<a href="' + esc(item.href) + '">' + tr(item.label) + "</a>";
    }).join("");
    var brandNoDot = String(C.meta.brand).replace(/\.$/, "");

    host.innerHTML =
      '<div class="container footer-grid">' +
        "<div>" +
          '<p class="footer-brand">' + esc(brandNoDot) + "</p>" +
          '<p class="footer-muted">' + tr("Melamine board flat-pack cabinets") + " · " + tr(C.meta.location) + "</p>" +
          '<p class="footer-muted">' + tr("Email: ") + '<a href="mailto:' + esc(EMAIL) + '">' + esc(EMAIL) + "</a></p>" +
        "</div>" +
        '<nav class="footer-nav" aria-label="Footer navigation">' + links + "</nav>" +
      "</div>" +
      '<div class="container footer-legal">' +
        "<p>" + tr("Prices: ") + tr(PRICE) + ". " + tr(C.meta.specDisclaimer) + "</p>" +
        "<p>© 2027 " + esc(brandNoDot) + ". " + tr("All rights reserved.") + "</p>" +
      "</div>";
  }

  /* ---------- shared blocks ---------- */
  function placeholderMedia(label, sublabel, extraClass) {
    return '<div class="media-placeholder ' + (extraClass || "") + '" role="img" aria-label="' + tr(label) + ' ' + tr("(placeholder)") + '">' +
      '<span class="media-icon" aria-hidden="true"></span>' +
      "<span>" + tr(label) + "</span>" +
      (sublabel ? "<strong>" + esc(sublabel) + "</strong>" : "") +
    "</div>";
  }

  function productCard(p) {
    var s = seriesById(p.series);
    var rows = [
      [t("Standard sizes"), p.sizes],
      [t("Board"), p.board]
    ];
    if (p.extra) rows.push([t("Details"), p.extra]);
    rows.push([t("Packing"), p.packing]);
    rows.push([t("Assembly"), p.assembly]);
    rows.push([t("Hardware"), p.hardware]);
    rows.push([t("Carton dimensions"), p.cartonSize]);
    rows.push([t("Container loading"), p.loadingQty]);
    rows.push([t("MOQ"), p.moq]);

    var rowsHtml = rows.map(function (row) {
      var isTbc = row[1] === "TBC";
      return "<div><dt>" + esc(row[0]) + "</dt><dd" + (isTbc ? ' class="tbc"' : "") + ">" + esc(t(row[1])) + "</dd></div>";
    }).join("");

    return '<article class="product-card" id="' + esc(p.model) + '">' +
      '<div class="product-media">' + placeholderMedia("Product photo coming soon", p.model) + "</div>" +
      '<div class="product-body">' +
        '<p class="eyebrow eyebrow-small">' + tr(s ? s.name : "") + tr(" series") + "</p>" +
        '<p class="model-code">' + esc(p.model) + "</p>" +
        "<h3>" + tr(p.name) + "</h3>" +
        '<dl class="spec-list">' + rowsHtml + "</dl>" +
        '<div class="product-foot">' +
          '<p class="price-note">' + tr(PRICE) + "</p>" +
          '<a class="btn btn-outline btn-small" href="contact.html?category=' + esc(p.series) + '">' + tr("Request a quotation") + "</a>" +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function seriesCard(s) {
    var models = productsBySeries(s.id).map(function (p) {
      return '<li><span class="model-code-inline">' + esc(p.model) + "</span> " + tr(p.name) + "</li>";
    }).join("");
    return '<article class="series-card">' +
      '<p class="series-index">' + tr("Series 0") + s.order + "</p>" +
      "<h3>" + tr(s.name) + "</h3>" +
      '<p class="series-tagline">' + tr(s.tagline) + "</p>" +
      '<ul class="series-models">' + models + "</ul>" +
      '<a class="text-link" href="' + esc(s.slug) + '">' + tr("View ") + tr(s.name) + tr(" series →") + "</a>" +
    "</article>";
  }

  function sectionHead(title, subtitle) {
    return '<div class="section-head"><h2>' + tr(title) + "</h2>" +
      (subtitle ? '<p class="section-sub">' + tr(subtitle) + "</p>" : "") + "</div>";
  }

  /* ---------- pages ---------- */
  function renderHome(main) {
    var heroChips = C.hero.chips.map(function (chip) {
      return '<li class="chip">' + tr(chip) + "</li>";
    }).join("");

    var heroSide = C.series.map(function (s) {
      return '<a class="hero-series" href="' + esc(s.slug) + '">' +
        '<span class="hero-series-name">' + tr(s.name) + "</span>" +
        '<span class="hero-series-meta">' + s.order + " · " + productsBySeries(s.id).length + tr(" models") + "</span>" +
        '<span class="hero-series-arrow" aria-hidden="true">→</span>' +
      "</a>";
    }).join("");

    var paths = C.paths.map(function (path) {
      return '<article class="path-card">' +
        "<h3>" + tr(path.title) + "</h3>" +
        '<p class="path-sub">' + tr(path.subtitle) + "</p>" +
        "<p>" + tr(path.text) + "</p>" +
        '<a class="text-link" href="' + esc(path.href) + '">' + tr(path.action) + " →</a>" +
      "</article>";
    }).join("");

    var columns = C.customerTypes.columns.map(function (col) {
      var items = col.items.map(function (item) { return "<li>" + tr(item) + "</li>"; }).join("");
      return '<article class="type-column">' +
        "<h3>" + tr(col.title) + "</h3>" +
        '<p class="type-intro">' + tr(col.intro) + "</p>" +
        "<ul>" + items + "</ul>" +
      "</article>";
    }).join("");

    var stepChips = C.factory.steps.map(function (step) {
      return '<li><span class="step-no">' + esc(step.n) + "</span>" + tr(step.name) + "</li>";
    }).join("");

    var tradeRows = C.factory.tradeRows.slice(0, 4).map(function (row) {
      return '<tr><th scope="row">' + tr(row.label) + '</th><td>' + esc(t(row.value)) + "</td></tr>";
    }).join("");

    main.innerHTML =
      '<section class="hero">' +
        '<div class="container hero-grid">' +
          '<div class="hero-copy">' +
            '<p class="eyebrow">' + tr(C.hero.eyebrow) + "</p>" +
            "<h1>" + tr(C.hero.title) + "</h1>" +
            '<p class="lead">' + tr(C.hero.lead) + "</p>" +
            '<ul class="chip-list">' + heroChips + "</ul>" +
            '<div class="btn-row">' +
              '<a class="btn btn-primary" href="' + esc(C.hero.primaryCta.href) + '">' + tr(C.hero.primaryCta.label) + "</a>" +
              '<a class="btn btn-outline" href="' + esc(C.hero.secondaryCta.href) + '">' + tr(C.hero.secondaryCta.label) + "</a>" +
            "</div>" +
            '<p class="price-note price-note-hero">' + tr("Prices: ") + tr(PRICE) + "</p>" +
          "</div>" +
          '<aside class="hero-side" aria-label="' + tr("Product series") + '">' +
            '<p class="hero-side-title">' + tr("Three series · Six standard models") + "</p>" +
            heroSide +
            '<p class="hero-side-note">' + tr("40HQ mixed loading available across all three series.") + "</p>" +
          "</aside>" +
        "</div>" +
      "</section>" +

      '<section class="section section-paths" aria-labelledby="paths-title">' +
        '<div class="container">' +
          sectionHead("Choose your procurement path", "Tell us who you are and what you need — we will take it from there.").replace("<h2>", '<h2 id="paths-title">') +
          '<div class="grid-3">' + paths + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section section-tint" aria-labelledby="types-title">' +
        '<div class="container">' +
          sectionHead(C.customerTypes.title, C.customerTypes.subtitle).replace("<h2>", '<h2 id="types-title">') +
          '<div class="grid-3">' + columns + "</div>" +
          '<div class="highlight-band">' +
            "<div>" +
              '<p class="highlight-title">' + tr(C.customerTypes.mixedLoading.title) + "</p>" +
              "<p>" + tr(C.customerTypes.mixedLoading.text) + "</p>" +
            "</div>" +
            '<a class="btn btn-light" href="' + esc(C.customerTypes.mixedLoading.href) + '">' + tr(C.customerTypes.mixedLoading.action) + "</a>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section" aria-labelledby="series-title">' +
        '<div class="container">' +
          sectionHead("Product series", "Entryway, Living and Bedroom — flat-packed cabinets in melamine-faced board.").replace("<h2>", '<h2 id="series-title">') +
          '<div class="grid-3">' + C.series.map(seriesCard).join("") + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section section-tint" aria-labelledby="factory-title">' +
        '<div class="container factory-teaser">' +
          '<div class="factory-teaser-copy">' +
            sectionHead("Factory & materials", "Own factory in Huzhou, China — from melamine board to the export carton.").replace("<h2>", '<h2 id="factory-title">') +
            "<p>" + tr("Flat-pack cabinets are produced through six steps: cutting, edge banding, drilling, trial assembly, quality inspection and packing.") + "</p>" +
            '<ol class="step-strip">' + stepChips + "</ol>" +
            '<a class="btn btn-primary" href="factory.html">' + tr("See factory & materials →") + "</a>" +
          "</div>" +
          '<div class="table-wrap factory-teaser-table">' +
            '<table class="capability-table"><caption>' + tr("Trade capability") + "</caption><tbody>" + tradeRows + "</tbody></table>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<section class="cta-band" aria-labelledby="cta-title">' +
        '<div class="container cta-inner">' +
          "<div>" +
            '<h2 id="cta-title">' + tr("Request a quotation") + "</h2>" +
            "<p>" + fmt("Send your model list, quantities and destination port — {price}.", { price: tr(PRICE) }) + "</p>" +
          "</div>" +
          '<div class="btn-row">' +
            '<a class="btn btn-light" href="contact.html">' + tr("Send an inquiry") + "</a>" +
            '<a class="btn btn-ghost-light" href="mailto:' + esc(EMAIL) + '">' + esc(EMAIL) + "</a>" +
          "</div>" +
        "</div>" +
      "</section>";
  }

  function renderProducts(main) {
    var tableRows = C.products.map(function (p) {
      var s = seriesById(p.series);
      return "<tr>" +
        "<td><strong>" + esc(p.model) + "</strong></td>" +
        "<td>" + tr(s ? s.name : "") + "</td>" +
        "<td>" + tr(p.name) + "</td>" +
        "<td>" + esc(p.sizes) + "</td>" +
        "<td>" + esc(p.board) + "</td>" +
        "<td>" + esc(p.packing) + " · " + esc(p.assembly) + "</td>" +
        '<td><a class="text-link" href="' + esc(s.slug) + "#" + esc(p.model) + '">' + tr("Details") + "</a></td>" +
      "</tr>";
    }).join("");

    main.innerHTML =
      '<section class="page-head">' +
        '<div class="container">' +
          '<p class="eyebrow">' + tr("Products") + "</p>" +
          "<h1>" + tr(C.productsPage.title) + "</h1>" +
          '<p class="lead">' + tr(C.productsPage.lead) + "</p>" +
        "</div>" +
      "</section>" +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="grid-3">' + C.series.map(seriesCard).join("") + "</div>" +
          '<div class="section-gap">' +
            sectionHead("Model overview", "All six standard models at a glance. Hardware, carton size, container loading and MOQ are TBC until confirmed.") +
            '<div class="table-wrap">' +
              '<table class="data-table">' +
                "<thead><tr><th>" + tr("Model") + "</th><th>" + tr("Series") + "</th><th>" + tr("Name") + "</th><th>" + tr("Standard sizes") + "</th><th>" + tr("Board") + "</th><th>" + tr("Packing · Assembly") + "</th><th></th></tr></thead>" +
                "<tbody>" + tableRows + "</tbody>" +
              "</table>" +
            "</div>" +
            '<p class="fine-print">' + tr(C.productsPage.note) + " " + tr(C.meta.specDisclaimer) + "</p>" +
          "</div>" +
        "</div>" +
      "</section>" +
      ctaBand();
  }

  function renderSeries(main, seriesId) {
    var s = seriesById(seriesId);
    if (!s) {
      main.innerHTML = '<section class="section"><div class="container"><h1>' + tr("Series not found") + '</h1><p><a class="text-link" href="products.html">' + tr("Back to products") + "</a></p></div></section>";
      return;
    }
    var list = productsBySeries(s.id);
    var others = C.series.filter(function (x) { return x.id !== s.id; });
    var otherLinks = others.map(function (o) {
      return '<a class="series-switch" href="' + esc(o.slug) + '"><span>' + tr("Series 0") + o.order + '</span><strong>' + tr(o.name) + "</strong></a>";
    }).join("");

    main.innerHTML =
      '<section class="page-head page-head-series">' +
        '<div class="container">' +
          '<p class="eyebrow">' + tr("Products · Series 0") + s.order + "</p>" +
          "<h1>" + tr(s.name) + "</h1>" +
          '<p class="lead">' + tr(s.tagline) + ".</p>" +
          '<p class="series-blurb">' + tr(s.blurb) + "</p>" +
        "</div>" +
      "</section>" +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="grid-2">' + list.map(productCard).join("") + "</div>" +
          '<p class="fine-print">' + tr(C.meta.specDisclaimer) + " " + tr("Items marked TBC are not yet confirmed by the factory.") + "</p>" +
          '<div class="series-switch-row" aria-label="' + tr("Other series") + '">' + otherLinks +
            '<a class="series-switch" href="products.html"><span>' + tr("All") + '</span><strong>' + tr("Products overview") + "</strong></a>" +
          "</div>" +
        "</div>" +
      "</section>" +
      ctaBand();
  }

  function renderFactory(main) {
    var F = C.factory;
    var steps = F.steps.map(function (step) {
      return '<li class="step-card"><span class="step-no">' + esc(step.n) + "</span>" +
        "<h3>" + tr(step.name) + "</h3><p>" + tr(step.text) + "</p></li>";
    }).join("");

    var workshop = F.workshopSlots.map(function (label) {
      return '<figure class="slot-card">' + placeholderMedia("Photo to be added", "") + "<figcaption>" + tr(label) + tr(" — photo coming soon") + "</figcaption></figure>";
    }).join("");

    var finishes = "";
    for (var i = 0; i < F.finishSlots; i++) {
      finishes += '<div class="finish-slot"><span class="finish-swatch" aria-hidden="true"></span><span>' + tr("Finish sample — TBC") + "</span></div>";
    }

    var packing = F.packingCards.map(function (card) {
      return '<article class="packing-card"><h3>' + tr(card.title) + '</h3><p class="packing-value">' + tr(card.value) + '</p><p>' + tr(card.note) + "</p></article>";
    }).join("");

    var tradeRows = F.tradeRows.map(function (row) {
      return '<tr><th scope="row">' + tr(row.label) + "</th><td>" + esc(t(row.value)) + "</td></tr>";
    }).join("");

    main.innerHTML =
      '<section class="page-head">' +
        '<div class="container">' +
          '<p class="eyebrow">' + tr("Own factory · ") + tr(C.meta.location) + "</p>" +
          "<h1>" + tr(F.title) + "</h1>" +
          '<p class="lead">' + tr(F.lead) + "</p>" +
        "</div>" +
      "</section>" +

      '<section class="section" aria-labelledby="process-title">' +
        '<div class="container">' +
          sectionHead(F.processTitle, "Every order follows the same six steps, from board to flat-pack carton.").replace("<h2>", '<h2 id="process-title">') +
          '<ol class="steps-grid">' + steps + "</ol>" +
        "</div>" +
      "</section>" +

      '<section class="section section-tint" aria-labelledby="workshop-title">' +
        '<div class="container">' +
          sectionHead(F.workshopTitle, F.workshopText).replace("<h2>", '<h2 id="workshop-title">') +
          '<div class="grid-3">' + workshop + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section" aria-labelledby="finishes-title">' +
        '<div class="container">' +
          sectionHead(F.finishesTitle, F.finishesText).replace("<h2>", '<h2 id="finishes-title">') +
          '<div class="finish-grid">' + finishes + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section section-tint" aria-labelledby="packing-title">' +
        '<div class="container">' +
          sectionHead(F.packingTitle, F.packingText).replace("<h2>", '<h2 id="packing-title">') +
          '<div class="grid-2">' + packing + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section" aria-labelledby="trade-title">' +
        '<div class="container">' +
          sectionHead(F.tradeTitle, "The terms we work to on export orders.").replace("<h2>", '<h2 id="trade-title">') +
          '<div class="table-wrap">' +
            '<table class="capability-table capability-table-full"><tbody>' + tradeRows + "</tbody></table>" +
          "</div>" +
          '<p class="fine-print">' + tr(F.note) + " " + tr(C.meta.specDisclaimer) + "</p>" +
        "</div>" +
      "</section>" +
      ctaBand();
  }

  function renderContact(main) {
    var I = C.inquiry;
    var fieldsHtml = I.formFields.map(function (f) {
      var id = "field-" + f.id;
      var control;
      if (f.type === "select") {
        var opts = f.options.map(function (o) {
          return '<option value="' + esc(o.value) + '">' + tr(o.label) + "</option>";
        }).join("");
        control = '<select id="' + id + '" name="' + esc(f.id) + '" required aria-describedby="error-' + esc(f.id) + '">' + opts + "</select>";
      } else {
        control = '<input id="' + id + '" name="' + esc(f.id) + '" type="' + esc(f.type) + '" required autocomplete="' + esc(f.autocomplete || "off") + '" placeholder="' + tr(f.placeholder || "") + '" aria-describedby="error-' + esc(f.id) + '">';
      }
      return '<div class="form-field">' +
        '<label for="' + id + '">' + tr(f.label) + ' <span class="req" aria-hidden="true">*</span></label>' +
        control +
        '<p class="field-error" id="error-' + esc(f.id) + '" role="alert" hidden></p>' +
      "</div>";
    }).join("");

    var wa = C.meta.whatsapp;
    var waValue = wa.url
      ? '<p class="contact-value"><a href="' + esc(wa.url) + '" target="_blank" rel="noopener">' + tr("Chat on WhatsApp") + "</a></p>"
      : '<p class="contact-value tbc">' + tr("Coming soon") + "</p>";
    var waText = wa.url
      ? "<p>" + tr("Message us on WhatsApp for a quick reply.") + "</p>"
      : "<p>" + tr(wa.text) + "</p>";

    main.innerHTML =
      '<section class="page-head">' +
        '<div class="container">' +
          '<p class="eyebrow">' + tr("Contact · Inquiry") + "</p>" +
          "<h1>" + tr(I.title) + "</h1>" +
          '<p class="lead">' + tr(I.lead) + "</p>" +
        "</div>" +
      "</section>" +
      '<section class="section">' +
        '<div class="container contact-grid">' +
          '<div class="contact-info">' +
            "<h2>" + tr("Talk to us") + "</h2>" +
            '<div class="contact-card">' +
              '<p class="contact-label">' + tr("Email") + "</p>" +
              '<p class="contact-value"><a href="mailto:' + esc(EMAIL) + '">' + esc(EMAIL) + "</a></p>" +
              "<p>" + fmt("Send your model list, quantities and destination port for an {price}.", { price: tr(PRICE) }) + "</p>" +
            "</div>" +
            '<div class="contact-card contact-card-muted">' +
              '<p class="contact-label">' + tr(I.whatsappLabel) + "</p>" +
              waValue + waText +
            "</div>" +
            '<div class="contact-card">' +
              '<p class="contact-label">' + tr("Company") + "</p>" +
              '<p class="contact-value">' + esc(C.meta.brand) + "</p>" +
              "<p>" + tr(C.meta.location) + "</p>" +
            "</div>" +
          "</div>" +
          '<div class="form-card">' +
            "<h2>" + tr(I.formTitle) + "</h2>" +
            '<p class="form-notice" role="note">' + tr(I.formNotice) + "</p>" +
            '<form id="inquiry-form" novalidate>' +
              '<div class="form-grid">' + fieldsHtml + "</div>" +
              '<button class="btn btn-primary" type="submit">' + tr(I.submitLabel) + "</button>" +
              '<div class="form-result" id="form-result" role="status" aria-live="polite" hidden></div>' +
            "</form>" +
          "</div>" +
        "</div>" +
      "</section>";
  }

  function ctaBand() {
    return '<section class="cta-band" aria-labelledby="cta-band-title">' +
      '<div class="container cta-inner">' +
        "<div>" +
          '<h2 id="cta-band-title">' + tr("Request a quotation") + "</h2>" +
          "<p>" + fmt("Send your model list, quantities and destination port — {price}.", { price: tr(PRICE) }) + "</p>" +
        "</div>" +
        '<div class="btn-row">' +
          '<a class="btn btn-light" href="contact.html">' + tr("Send an inquiry") + "</a>" +
          '<a class="btn btn-ghost-light" href="mailto:' + esc(EMAIL) + '">' + esc(EMAIL) + "</a>" +
        "</div>" +
      "</div>" +
    "</section>";
  }

  /* ---------- contact form (front-end validation only, mailto draft) ---------- */
  function initContactForm() {
    var form = document.getElementById("inquiry-form");
    if (!form) return;

    try {
      var params = new URLSearchParams(window.location.search);
      var category = params.get("category");
      var select = form.querySelector("#field-category");
      if (category && select) {
        for (var i = 0; i < select.options.length; i++) {
          if (select.options[i].value === category) { select.selectedIndex = i; break; }
        }
      }
    } catch (err) { /* ignore */ }

    function fieldError(field, message) {
      var err = form.querySelector("#error-" + field.name);
      if (message) {
        field.setAttribute("aria-invalid", "true");
        if (err) { err.textContent = message; err.hidden = false; }
      } else {
        field.removeAttribute("aria-invalid");
        if (err) { err.textContent = ""; err.hidden = true; }
      }
    }

    function validateField(field) {
      var ok = String(field.value || "").trim() !== "";
      fieldError(field, ok ? "" : t(C.inquiry.validation.required));
      return ok;
    }

    var fields = Array.prototype.slice.call(form.querySelectorAll("input, select"));
    fields.forEach(function (field) {
      field.addEventListener("input", function () { if (field.getAttribute("aria-invalid") === "true") validateField(field); });
      field.addEventListener("change", function () { validateField(field); });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstInvalid = null;
      var valid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) {
          valid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });
      var result = document.getElementById("form-result");
      if (!valid) {
        if (result) { result.hidden = true; result.innerHTML = ""; }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var data = {};
      fields.forEach(function (field) { data[field.name] = String(field.value || "").trim(); });
      var categoryLabel = "";
      var selectEl = form.querySelector("#field-category");
      if (selectEl && selectEl.options[selectEl.selectedIndex]) {
        categoryLabel = selectEl.options[selectEl.selectedIndex].textContent;
      }
      // 邮件草稿正文保持英文正本，确保业务员与海外买家可读一致（6 字段不翻译、不丢失）。
      var subject = "Quotation request — " + data.company;
      var body = [
        "Hello BlueJet International Trade,",
        "",
        "I would like to request a quotation.",
        "",
        "Name: " + data.name,
        "Company: " + data.company,
        "Country: " + data.country,
        "Target category: " + categoryLabel,
        "Quantity: " + data.quantity,
        "Destination port: " + data.port,
        "",
        "Thank you."
      ].join("\r\n");
      var mailto = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

      if (result) {
        result.hidden = false;
        result.innerHTML = "<p>" + tr(C.inquiry.formSuccess) + "</p>" +
          '<p><a class="btn btn-primary btn-small" href="' + esc(mailto) + '">' + tr("Open email draft") + "</a></p>";
        result.focus && result.focus();
      }
    });
  }

  /* ---------- navigation & language switching ---------- */
  function initNavToggle() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function initLangSwitcher() {
    var select = document.getElementById("lang-select");
    if (!select) return;
    select.addEventListener("change", function () {
      if (!setLang(select.value, true)) return;
      var values = {};
      var oldForm = document.getElementById("inquiry-form");
      if (oldForm) {
        Array.prototype.forEach.call(oldForm.querySelectorAll("input, select"), function (f) { values[f.name] = f.value; });
      }
      renderPage();
      var newForm = document.getElementById("inquiry-form");
      if (newForm) {
        Array.prototype.forEach.call(newForm.querySelectorAll("input, select"), function (f) {
          if (Object.prototype.hasOwnProperty.call(values, f.name)) f.value = values[f.name];
        });
      }
    });
  }

  function renderPage() {
    applyDocumentLang();
    renderHeader();
    renderFooter();
    initNavToggle();
    initLangSwitcher();

    var main = document.getElementById("main");
    if (!main) return;
    var page = document.body.getAttribute("data-page") || "home";

    if (page === "home") renderHome(main);
    else if (page === "products") renderProducts(main);
    else if (page === "series") renderSeries(main, document.body.getAttribute("data-series") || "");
    else if (page === "factory") renderFactory(main);
    else if (page === "contact") { renderContact(main); initContactForm(); }
  }

  // 分享型 ?lang= 链接不写 localStorage；点击站内 .html 链接时带上当前语言，避免导航回落到英文。
  function initLangLinkContinuity() {
    document.addEventListener("click", function (event) {
      if (currentLang === L.defaultLang) return;
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      var node = event.target;
      if (!node || !node.closest) return;
      var link = node.closest("a[href]");
      if (!link) return;
      var href = link.getAttribute("href");
      if (!href || !/\.html(?:[?#]|$)/i.test(href) || /^https?:/i.test(href) || /[?&]lang=/.test(href)) return;
      var parts = href.split("#");
      var base = parts[0];
      var hash = parts.length > 1 ? "#" + parts.slice(1).join("#") : "";
      event.preventDefault();
      window.location.href = base + (base.indexOf("?") === -1 ? "?" : "&") + "lang=" + encodeURIComponent(currentLang) + hash;
    });
  }

  function boot() {
    currentLang = urlLang() || storedLang() || (L.defaultLang || "en");
    if (!isEnabled(currentLang)) currentLang = L.defaultLang || "en";
    renderPage();
    initLangLinkContinuity();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
