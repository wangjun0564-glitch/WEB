/*
 * BlueJet International Trade — page rendering & interactions.
 * Plain JavaScript, no external dependencies, works from file:// and any static host.
 */
(function () {
  "use strict";

  var C = window.SITE_CONTENT;
  if (!C) return;

  var PRICE = C.meta.pricingStatement;
  var EMAIL = C.meta.email;

  /* ---------- helpers ---------- */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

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
  function renderHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var current = currentNavHref();
    var links = C.nav.map(function (item) {
      var active = item.href === current ? ' class="nav-link is-active" aria-current="page"' : ' class="nav-link"';
      return '<a href="' + esc(item.href) + '"' + active + ">" + esc(item.label) + "</a>";
    }).join("");

    host.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html" aria-label="' + esc(C.meta.brand) + ' — home">' +
          '<span class="brand-mark" aria-hidden="true">B</span>' +
          '<span class="brand-text"><strong>' + esc(C.meta.shortBrand) + '</strong><small>International Trade Co., Ltd.</small></span>' +
        "</a>" +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>' +
        '<nav id="site-nav" class="site-nav" aria-label="Main navigation">' + links +
          '<a class="btn btn-small btn-primary nav-cta" href="contact.html">Get a quotation</a>' +
        "</nav>" +
      "</div>";
  }

  function renderFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    var links = C.nav.map(function (item) {
      return '<a href="' + esc(item.href) + '">' + esc(item.label) + "</a>";
    }).join("");

    host.innerHTML =
      '<div class="container footer-grid">' +
        "<div>" +
          '<p class="footer-brand">' + esc(C.meta.brand) + "</p>" +
          '<p class="footer-muted">Melamine board flat-pack cabinets · ' + esc(C.meta.location) + "</p>" +
          '<p class="footer-muted">Email: <a href="mailto:' + esc(EMAIL) + '">' + esc(EMAIL) + "</a></p>" +
        "</div>" +
        '<nav class="footer-nav" aria-label="Footer navigation">' + links + "</nav>" +
      "</div>" +
      '<div class="container footer-legal">' +
        "<p>Prices: " + esc(PRICE) + ". " + esc(C.meta.specDisclaimer) + "</p>" +
        "<p>© 2027 " + esc(C.meta.brand) + ". All rights reserved.</p>" +
      "</div>";
  }

  /* ---------- shared blocks ---------- */
  function placeholderMedia(label, sublabel, extraClass) {
    return '<div class="media-placeholder ' + (extraClass || "") + '" role="img" aria-label="' + esc(label) + ' (placeholder)">' +
      '<span class="media-icon" aria-hidden="true"></span>' +
      "<span>" + esc(label) + "</span>" +
      (sublabel ? "<strong>" + esc(sublabel) + "</strong>" : "") +
    "</div>";
  }

  function productCard(p) {
    var s = seriesById(p.series);
    var rows = [
      ["Standard sizes", p.sizes],
      ["Board", p.board]
    ];
    if (p.extra) rows.push(["Details", p.extra]);
    rows.push(["Packing", p.packing]);
    rows.push(["Assembly", p.assembly]);
    rows.push(["Hardware", p.hardware]);
    rows.push(["Carton dimensions", p.cartonSize]);
    rows.push(["Container loading", p.loadingQty]);
    rows.push(["MOQ", p.moq]);

    var rowsHtml = rows.map(function (row) {
      var isTbc = row[1] === "TBC";
      return "<div><dt>" + esc(row[0]) + "</dt><dd" + (isTbc ? ' class="tbc"' : "") + ">" + esc(row[1]) + "</dd></div>";
    }).join("");

    return '<article class="product-card" id="' + esc(p.model) + '">' +
      '<div class="product-media">' + placeholderMedia("Product photo coming soon", p.model) + "</div>" +
      '<div class="product-body">' +
        '<p class="eyebrow eyebrow-small">' + esc(s ? s.name : "") + " series</p>" +
        '<p class="model-code">' + esc(p.model) + "</p>" +
        "<h3>" + esc(p.name) + "</h3>" +
        '<dl class="spec-list">' + rowsHtml + "</dl>" +
        '<div class="product-foot">' +
          '<p class="price-note">' + esc(PRICE) + "</p>" +
          '<a class="btn btn-outline btn-small" href="contact.html?category=' + esc(p.series) + '">Request a quotation</a>' +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function seriesCard(s) {
    var models = productsBySeries(s.id).map(function (p) {
      return '<li><span class="model-code-inline">' + esc(p.model) + "</span> " + esc(p.name) + "</li>";
    }).join("");
    return '<article class="series-card">' +
      '<p class="series-index">Series 0' + s.order + "</p>" +
      "<h3>" + esc(s.name) + "</h3>" +
      '<p class="series-tagline">' + esc(s.tagline) + "</p>" +
      '<ul class="series-models">' + models + "</ul>" +
      '<a class="text-link" href="' + esc(s.slug) + '">View ' + esc(s.name) + " series →</a>" +
    "</article>";
  }

  function sectionHead(title, subtitle) {
    return '<div class="section-head"><h2>' + esc(title) + "</h2>" +
      (subtitle ? '<p class="section-sub">' + esc(subtitle) + "</p>" : "") + "</div>";
  }

  /* ---------- pages ---------- */
  function renderHome(main) {
    var heroChips = C.hero.chips.map(function (chip) {
      return '<li class="chip">' + esc(chip) + "</li>";
    }).join("");

    var heroSide = C.series.map(function (s) {
      return '<a class="hero-series" href="' + esc(s.slug) + '">' +
        '<span class="hero-series-name">' + esc(s.name) + "</span>" +
        '<span class="hero-series-meta">0' + s.order + " · " + productsBySeries(s.id).length + " models</span>" +
        '<span class="hero-series-arrow" aria-hidden="true">→</span>' +
      "</a>";
    }).join("");

    var paths = C.paths.map(function (path) {
      return '<article class="path-card">' +
        "<h3>" + esc(path.title) + "</h3>" +
        '<p class="path-sub">' + esc(path.subtitle) + "</p>" +
        "<p>" + esc(path.text) + "</p>" +
        '<a class="text-link" href="' + esc(path.href) + '">' + esc(path.action) + " →</a>" +
      "</article>";
    }).join("");

    var columns = C.customerTypes.columns.map(function (col) {
      var items = col.items.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
      return '<article class="type-column">' +
        "<h3>" + esc(col.title) + "</h3>" +
        '<p class="type-intro">' + esc(col.intro) + "</p>" +
        "<ul>" + items + "</ul>" +
      "</article>";
    }).join("");

    var stepChips = C.factory.steps.map(function (step) {
      return '<li><span class="step-no">' + esc(step.n) + "</span>" + esc(step.name) + "</li>";
    }).join("");

    var tradeRows = C.factory.tradeRows.slice(0, 4).map(function (row) {
      return "<tr><th scope=\"row\">" + esc(row.label) + "</th><td>" + esc(row.value) + "</td></tr>";
    }).join("");

    main.innerHTML =
      /* 1. Hero + procurement path cards */
      '<section class="hero">' +
        '<div class="container hero-grid">' +
          '<div class="hero-copy">' +
            '<p class="eyebrow">' + esc(C.hero.eyebrow) + "</p>" +
            "<h1>" + esc(C.hero.title) + "</h1>" +
            '<p class="lead">' + esc(C.hero.lead) + "</p>" +
            '<ul class="chip-list">' + heroChips + "</ul>" +
            '<div class="btn-row">' +
              '<a class="btn btn-primary" href="' + esc(C.hero.primaryCta.href) + '">' + esc(C.hero.primaryCta.label) + "</a>" +
              '<a class="btn btn-outline" href="' + esc(C.hero.secondaryCta.href) + '">' + esc(C.hero.secondaryCta.label) + "</a>" +
            "</div>" +
            '<p class="price-note price-note-hero">Prices: ' + esc(PRICE) + "</p>" +
          "</div>" +
          '<aside class="hero-side" aria-label="Product series">' +
            '<p class="hero-side-title">Three series · Six standard models</p>' +
            heroSide +
            '<p class="hero-side-note">40HQ mixed loading available across all three series.</p>' +
          "</aside>" +
        "</div>" +
      "</section>" +

      '<section class="section section-paths" aria-labelledby="paths-title">' +
        '<div class="container">' +
          sectionHead("Choose your procurement path", "Tell us who you are and what you need — we will take it from there.").replace("<h2>", '<h2 id="paths-title">') +
          '<div class="grid-3">' + paths + "</div>" +
        "</div>" +
      "</section>" +

      /* 2. Customer type columns */
      '<section class="section section-tint" aria-labelledby="types-title">' +
        '<div class="container">' +
          sectionHead(C.customerTypes.title, C.customerTypes.subtitle).replace("<h2>", '<h2 id="types-title">') +
          '<div class="grid-3">' + columns + "</div>" +
          '<div class="highlight-band">' +
            "<div>" +
              '<p class="highlight-title">' + esc(C.customerTypes.mixedLoading.title) + "</p>" +
              "<p>" + esc(C.customerTypes.mixedLoading.text) + "</p>" +
            "</div>" +
            '<a class="btn btn-light" href="' + esc(C.customerTypes.mixedLoading.href) + '">' + esc(C.customerTypes.mixedLoading.action) + "</a>" +
          "</div>" +
        "</div>" +
      "</section>" +

      /* 3. Series overview */
      '<section class="section" aria-labelledby="series-title">' +
        '<div class="container">' +
          sectionHead("Product series", "Entryway, Living and Bedroom — flat-packed cabinets in melamine-faced board.").replace("<h2>", '<h2 id="series-title">') +
          '<div class="grid-3">' + C.series.map(seriesCard).join("") + "</div>" +
        "</div>" +
      "</section>" +

      /* 4. Factory & materials teaser */
      '<section class="section section-tint" aria-labelledby="factory-title">' +
        '<div class="container factory-teaser">' +
          '<div class="factory-teaser-copy">' +
            sectionHead("Factory & materials", "Own factory in Huzhou, China — from melamine board to the export carton.").replace("<h2>", '<h2 id="factory-title">') +
            "<p>Flat-pack cabinets are produced through six steps: cutting, edge banding, drilling, trial assembly, quality inspection and packing.</p>" +
            '<ol class="step-strip">' + stepChips + "</ol>" +
            '<a class="btn btn-primary" href="factory.html">See factory &amp; materials →</a>' +
          "</div>" +
          '<div class="table-wrap factory-teaser-table">' +
            '<table class="capability-table"><caption>Trade capability</caption><tbody>' + tradeRows + "</tbody></table>" +
          "</div>" +
        "</div>" +
      "</section>" +

      /* 5. Inquiry CTA */
      '<section class="cta-band" aria-labelledby="cta-title">' +
        '<div class="container cta-inner">' +
          "<div>" +
            '<h2 id="cta-title">Request a quotation</h2>' +
            "<p>Send your model list, quantities and destination port — " + esc(PRICE) + ".</p>" +
          "</div>" +
          '<div class="btn-row">' +
            '<a class="btn btn-light" href="contact.html">Send an inquiry</a>' +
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
        "<td>" + esc(s ? s.name : "") + "</td>" +
        "<td>" + esc(p.name) + "</td>" +
        "<td>" + esc(p.sizes) + "</td>" +
        "<td>" + esc(p.board) + "</td>" +
        "<td>" + esc(p.packing) + " · " + esc(p.assembly) + "</td>" +
        '<td><a class="text-link" href="' + esc(s.slug) + "#" + esc(p.model) + '">Details</a></td>' +
      "</tr>";
    }).join("");

    main.innerHTML =
      '<section class="page-head">' +
        '<div class="container">' +
          '<p class="eyebrow">Products</p>' +
          "<h1>" + esc(C.productsPage.title) + "</h1>" +
          '<p class="lead">' + esc(C.productsPage.lead) + "</p>" +
        "</div>" +
      "</section>" +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="grid-3">' + C.series.map(seriesCard).join("") + "</div>" +
          '<div class="section-gap">' +
            sectionHead("Model overview", "All six standard models at a glance. Hardware, carton size, container loading and MOQ are TBC until confirmed.") +
            '<div class="table-wrap">' +
              '<table class="data-table">' +
                "<thead><tr><th>Model</th><th>Series</th><th>Name</th><th>Standard sizes</th><th>Board</th><th>Packing · Assembly</th><th></th></tr></thead>" +
                "<tbody>" + tableRows + "</tbody>" +
              "</table>" +
            "</div>" +
            '<p class="fine-print">' + esc(C.productsPage.note) + " " + esc(C.meta.specDisclaimer) + "</p>" +
          "</div>" +
        "</div>" +
      "</section>" +
      ctaBand();
  }

  function renderSeries(main, seriesId) {
    var s = seriesById(seriesId);
    if (!s) {
      main.innerHTML = '<section class="section"><div class="container"><h1>Series not found</h1><p><a class="text-link" href="products.html">Back to products</a></p></div></section>';
      return;
    }
    var list = productsBySeries(s.id);
    var others = C.series.filter(function (x) { return x.id !== s.id; });
    var otherLinks = others.map(function (o) {
      return '<a class="series-switch" href="' + esc(o.slug) + '"><span>Series 0' + o.order + '</span><strong>' + esc(o.name) + "</strong></a>";
    }).join("");

    main.innerHTML =
      '<section class="page-head page-head-series">' +
        '<div class="container">' +
          '<p class="eyebrow">Products · Series 0' + s.order + "</p>" +
          "<h1>" + esc(s.name) + "</h1>" +
          '<p class="lead">' + esc(s.tagline) + ".</p>" +
          '<p class="series-blurb">' + esc(s.blurb) + "</p>" +
        "</div>" +
      "</section>" +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="grid-2">' + list.map(productCard).join("") + "</div>" +
          '<p class="fine-print">' + esc(C.meta.specDisclaimer) + " Items marked TBC are not yet confirmed by the factory.</p>" +
          '<div class="series-switch-row" aria-label="Other series">' + otherLinks +
            '<a class="series-switch" href="products.html"><span>All</span><strong>Products overview</strong></a>' +
          "</div>" +
        "</div>" +
      "</section>" +
      ctaBand();
  }

  function renderFactory(main) {
    var F = C.factory;
    var steps = F.steps.map(function (step) {
      return '<li class="step-card"><span class="step-no">' + esc(step.n) + "</span>" +
        "<h3>" + esc(step.name) + "</h3><p>" + esc(step.text) + "</p></li>";
    }).join("");

    var workshop = F.workshopSlots.map(function (label) {
      return '<figure class="slot-card">' + placeholderMedia("Photo to be added", label) + "<figcaption>" + esc(label) + " — photo coming soon</figcaption></figure>";
    }).join("");

    var finishes = "";
    for (var i = 0; i < F.finishSlots; i++) {
      finishes += '<div class="finish-slot"><span class="finish-swatch" aria-hidden="true"></span><span>Finish sample — TBC</span></div>';
    }

    var packing = F.packingCards.map(function (card) {
      return '<article class="packing-card"><h3>' + esc(card.title) + '</h3><p class="packing-value tbc">' + esc(card.value) + "</p><p>" + esc(card.note) + "</p></article>";
    }).join("");

    var tradeRows = F.tradeRows.map(function (row) {
      return '<tr><th scope="row">' + esc(row.label) + "</th><td>" + esc(row.value) + "</td></tr>";
    }).join("");

    main.innerHTML =
      '<section class="page-head">' +
        '<div class="container">' +
          '<p class="eyebrow">Own factory · ' + esc(C.meta.location) + "</p>" +
          "<h1>" + esc(F.title) + "</h1>" +
          '<p class="lead">' + esc(F.lead) + "</p>" +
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
          '<p class="fine-print">' + esc(F.note) + " " + esc(C.meta.specDisclaimer) + "</p>" +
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
          return '<option value="' + esc(o.value) + '">' + esc(o.label) + "</option>";
        }).join("");
        control = '<select id="' + id + '" name="' + esc(f.id) + '" required aria-describedby="error-' + esc(f.id) + '">' + opts + "</select>";
      } else {
        control = '<input id="' + id + '" name="' + esc(f.id) + '" type="' + esc(f.type) + '" required autocomplete="' + esc(f.autocomplete || "off") + '" placeholder="' + esc(f.placeholder || "") + '" aria-describedby="error-' + esc(f.id) + '">';
      }
      return '<div class="form-field">' +
        '<label for="' + id + '">' + esc(f.label) + ' <span class="req" aria-hidden="true">*</span></label>' +
        control +
        '<p class="field-error" id="error-' + esc(f.id) + '" role="alert" hidden></p>' +
      "</div>";
    }).join("");

    var wa = C.meta.whatsapp;
    var waValue = wa.url
      ? '<p class="contact-value"><a href="' + esc(wa.url) + '" target="_blank" rel="noopener">Chat on WhatsApp</a></p>'
      : '<p class="contact-value tbc">Coming soon</p>';
    var waText = wa.url
      ? "<p>Message us on WhatsApp for a quick reply.</p>"
      : "<p>" + esc(wa.text) + "</p>";

    main.innerHTML =
      '<section class="page-head">' +
        '<div class="container">' +
          '<p class="eyebrow">Contact · Inquiry</p>' +
          "<h1>" + esc(I.title) + "</h1>" +
          '<p class="lead">' + esc(I.lead) + "</p>" +
        "</div>" +
      "</section>" +
      '<section class="section">' +
        '<div class="container contact-grid">' +
          '<div class="contact-info">' +
            '<h2>Talk to us</h2>' +
            '<div class="contact-card">' +
              '<p class="contact-label">Email</p>' +
              '<p class="contact-value"><a href="mailto:' + esc(EMAIL) + '">' + esc(EMAIL) + "</a></p>" +
              "<p>Send your model list, quantities and destination port for an " + esc(PRICE) + ".</p>" +
            "</div>" +
            '<div class="contact-card contact-card-muted">' +
              '<p class="contact-label">' + esc(I.whatsappLabel) + "</p>" +
              waValue + waText +
            "</div>" +
            '<div class="contact-card">' +
              '<p class="contact-label">Company</p>' +
              '<p class="contact-value">' + esc(C.meta.brand) + "</p>" +
              "<p>" + esc(C.meta.location) + "</p>" +
            "</div>" +
          "</div>" +
          '<div class="form-card">' +
            '<h2>' + esc(I.formTitle) + "</h2>" +
            '<p class="form-notice" role="note">' + esc(I.formNotice) + "</p>" +
            '<form id="inquiry-form" novalidate>' +
              '<div class="form-grid">' + fieldsHtml + "</div>" +
              '<button class="btn btn-primary" type="submit">' + esc(I.submitLabel) + "</button>" +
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
          '<h2 id="cta-band-title">Request a quotation</h2>' +
          "<p>Send your model list, quantities and destination port — " + esc(PRICE) + ".</p>" +
        "</div>" +
        '<div class="btn-row">' +
          '<a class="btn btn-light" href="contact.html">Send an inquiry</a>' +
          '<a class="btn btn-ghost-light" href="mailto:' + esc(EMAIL) + '">' + esc(EMAIL) + "</a>" +
        "</div>" +
      "</div>" +
    "</section>";
  }

  /* ---------- contact form (front-end validation only, no backend) ---------- */
  function initContactForm() {
    var form = document.getElementById("inquiry-form");
    if (!form) return;

    // Preselect target category from ?category=entryway|living|bedroom|multiple
    try {
      var params = new URLSearchParams(window.location.search);
      var category = params.get("category");
      var select = form.querySelector("#field-category");
      if (category && select) {
        for (var i = 0; i < select.options.length; i++) {
          if (select.options[i].value === category) { select.selectedIndex = i; break; }
        }
      }
    } catch (err) { /* URLSearchParams unavailable: ignore */ }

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
      fieldError(field, ok ? "" : C.inquiry.validation.required);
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
        if (result) {
          result.hidden = true;
          result.innerHTML = "";
        }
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
        result.innerHTML = "<p>" + esc(C.inquiry.formSuccess) + "</p>" +
          '<p><a class="btn btn-primary btn-small" href="' + esc(mailto) + '">Open email draft</a></p>';
        result.focus && result.focus();
      }
    });
  }

  /* ---------- header nav toggle ---------- */
  function initNavToggle() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- persistent WhatsApp button (placeholder until a number is provided) ---------- */
  function renderWhatsAppFab() {
    var wa = C.meta.whatsapp;
    var host = document.createElement("div");
    host.className = "whatsapp-fab-wrap";
    if (wa.url) {
      host.innerHTML = '<a class="whatsapp-fab" href="' + esc(wa.url) + '" target="_blank" rel="noopener">WhatsApp</a>';
    } else {
      host.innerHTML = '<span class="whatsapp-fab is-placeholder" role="note" title="' + esc(wa.text) + '">WhatsApp · coming soon</span>';
    }
    document.body.appendChild(host);
  }

  /* ---------- boot ---------- */
  function boot() {
    renderHeader();
    renderFooter();
    renderWhatsAppFab();
    initNavToggle();

    var main = document.getElementById("main");
    if (!main) return;
    var page = document.body.getAttribute("data-page") || "home";

    if (page === "home") renderHome(main);
    else if (page === "products") renderProducts(main);
    else if (page === "series") renderSeries(main, document.body.getAttribute("data-series") || "");
    else if (page === "factory") renderFactory(main);
    else if (page === "contact") { renderContact(main); initContactForm(); }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
