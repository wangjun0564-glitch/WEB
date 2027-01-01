/*
 * BlueJet International Trade — site content (single source of truth).
 *
 * 内容与骨架分离：本文件保存全站文案与数据，页面版式在 assets/js/main.js。
 * 三态约定：
 *   confirmed  已定（有依据：LJT-001 需求单 / 公司基本资料 / 图册草稿标准型号）
 *   placeholder 占位（位置已留，内容等主人/工厂提供）
 *   tbc        待补（未定稿，页面显示 TBC，不编造）
 *
 * 禁止写入：任何价格数字、未确认认证、未经核实的产能/面积/年数/客户数、
 * 假 WhatsApp 号、图册上的目标市场标记（与首批市场不一致，页面不标）。
 * 产品规格以《免漆板产品图册 草稿.pdf》(2026-12-27) 为参考口径，成品规格以工厂定稿为准。
 */
window.SITE_CONTENT = {
  meta: {
    brand: "BlueJet International Trade Co., Ltd.",
    shortBrand: "BlueJet",
    email: "ericyelee@gmail.com",
    whatsapp: {
      status: "placeholder",
      // 外贸 WhatsApp 号待主人提供；url 为 null 时只显示占位、不生成任何链接。
      // 号定下来后只改这里：填 "https://wa.me/<号码>"，常驻按钮与联系卡自动变为可点击。
      url: null,
      text: "WhatsApp number coming soon — our business number will be added here once it is ready."
    },
    pricingStatement: "FOB / EXW quotation on request",
    location: "Huzhou, China",
    specDisclaimer: "Specifications shown are reference values from the product catalogue draft; final specifications are subject to factory confirmation."
  },

  nav: [
    { label: "Home", href: "index.html" },
    { label: "Products", href: "products.html" },
    { label: "Factory & Materials", href: "factory.html" },
    { label: "Contact", href: "contact.html" }
  ],

  hero: {
    eyebrow: "BlueJet International Trade Co., Ltd. · Huzhou, China",
    title: "Melamine Board Flat-Pack Cabinets — Own Factory, Huzhou, China",
    lead: "Ready-to-assemble (RTA) cabinets in melamine-faced board for importers, distributors and project buyers. Three series for the entryway, living room and bedroom — supplied flat-packed for container-efficient shipping.",
    chips: ["RTA flat-pack", "Entryway · Living · Bedroom", "Huzhou, China"],
    primaryCta: { label: "Explore products", href: "products.html" },
    secondaryCta: { label: "Request a quotation", href: "contact.html" }
  },

  // 采购路径卡（首页首屏下方）
  paths: [
    {
      id: "importers",
      title: "Importers & Distributors",
      subtitle: "Source a flat-pack collection",
      text: "Compare models, sizes, board specs and packing, then send your target list for one consolidated quotation.",
      href: "products.html",
      action: "View the range"
    },
    {
      id: "projects",
      title: "Project Buyers",
      subtitle: "Furnish a whole project",
      text: "Share your unit list, quantities or room requirements and we will match the right cabinet models for your project.",
      href: "contact.html",
      action: "Send a project inquiry"
    },
    {
      id: "oem",
      title: "OEM & Private Label",
      subtitle: "Develop your range",
      text: "Private-label cartons and manuals, model changes or a dedicated range — tell us your requirement and we will confirm the details with you.",
      href: "contact.html",
      action: "Discuss OEM"
    }
  ],

  // 按客户类型分栏（客户拿得到什么）
  customerTypes: {
    title: "Who we supply",
    subtitle: "What you get, by customer type",
    mixedLoading: {
      title: "40HQ mixed loading",
      text: "Mix models across the Entryway, Living and Bedroom series in one 40HQ container — one consolidated shipment for your range.",
      href: "contact.html",
      action: "Plan a mixed load"
    },
    columns: [
      {
        title: "Retailers",
        intro: "Flat-pack cabinet lines for your store or online range.",
        items: [
          "A focused range of entryway, living room and bedroom cabinets under clear model codes",
          "RTA flat-pack packaging that keeps freight and storage compact",
          "Sizes and board specifications your team needs to plan a retail assortment"
        ]
      },
      {
        title: "Distributors",
        intro: "A compact range to cover the home, ready for container loading.",
        items: [
          "Three series — Entryway, Living and Bedroom — sourced from one supplier",
          "40HQ mixed loading: combine models across all three series in one container",
          "Quotation on request against your target models and quantities"
        ]
      },
      {
        title: "Project Buyers",
        intro: "Cabinets matched to unit schedules and project requirements.",
        items: [
          "Entryway, living room and bedroom models for unit lists and fit-out schedules",
          "Send quantities and the destination port and we will prepare a quotation for your project",
          "RTA flat-pack delivery keeps on-site storage and handling simple"
        ]
      }
    ]
  },

  // 3 系列（产品页分类树）
  series: [
    {
      id: "entryway",
      name: "Entryway",
      slug: "entryway.html",
      order: 1,
      tagline: "Shoe cabinets and console tables for the entryway",
      blurb: "A compact entryway range — shoe cabinets in three widths and an entryway console table, both flat-packed as RTA.",
      models: ["MF-SH01", "MF-EC01"]
    },
    {
      id: "living",
      name: "Living",
      slug: "living.html",
      order: 2,
      tagline: "TV stands and fireplace consoles for the living room",
      blurb: "Media consoles for different screen sizes, including a fireplace TV console with a flame-retardant lining.",
      models: ["MF-TV01", "MF-TV02"]
    },
    {
      id: "bedroom",
      name: "Bedroom",
      slug: "bedroom.html",
      order: 3,
      tagline: "Flat-pack 2-door and 3-door wardrobes",
      blurb: "Hinged-door wardrobes supplied as RTA flat packs — a 2-door model and a 3-door model with drawers.",
      models: ["MF-WD01", "MF-WD02"]
    }
  ],

  // 6 个标准型号（规格来自 LJT-001 需求单，按《免漆板产品图册 草稿.pdf》2026-12-27 标准型号）
  products: [
    {
      model: "MF-SH01",
      series: "entryway",
      name: "Shoe Cabinet / Shoe Storage",
      sizes: "800 / 1000 / 1200 × 350 × 1000 mm",
      board: "15 / 18 mm MFC",
      packing: "1 carton / piece",
      assembly: "RTA",
      extra: null,
      hardware: "TBC",
      cartonSize: "TBC",
      loadingQty: "TBC",
      moq: "TBC",
      status: { image: "placeholder", specs: "confirmed", hardware: "tbc", cartonSize: "tbc", loadingQty: "tbc", moq: "tbc" }
    },
    {
      model: "MF-EC01",
      series: "entryway",
      name: "Entryway Console Table",
      sizes: "1000 × 350 × 800 mm",
      board: "18 mm MFC",
      packing: "1 carton / piece",
      assembly: "RTA",
      extra: null,
      hardware: "TBC",
      cartonSize: "TBC",
      loadingQty: "TBC",
      moq: "TBC",
      status: { image: "placeholder", specs: "confirmed", hardware: "tbc", cartonSize: "tbc", loadingQty: "tbc", moq: "tbc" }
    },
    {
      model: "MF-TV01",
      series: "living",
      name: "TV Stand / Media Console",
      sizes: "1200 / 1500 / 1800 / 2000 mm (60\"–80\" TV range)",
      board: "15 / 18 mm MFC; 5 mm back panel",
      packing: "1 carton / piece",
      assembly: "RTA",
      extra: "Back panel: 5 mm",
      hardware: "TBC",
      cartonSize: "TBC",
      loadingQty: "TBC",
      moq: "TBC",
      status: { image: "placeholder", specs: "confirmed", hardware: "tbc", cartonSize: "tbc", loadingQty: "tbc", moq: "tbc" }
    },
    {
      model: "MF-TV02",
      series: "living",
      name: "Fireplace TV Console",
      sizes: "1500 / 1800 mm (60\" / 70\")",
      board: "18 mm MFC + flame-retardant lining",
      packing: "1 carton / piece",
      assembly: "RTA",
      extra: null,
      hardware: "TBC",
      cartonSize: "TBC",
      loadingQty: "TBC",
      moq: "TBC",
      status: { image: "placeholder", specs: "confirmed", hardware: "tbc", cartonSize: "tbc", loadingQty: "tbc", moq: "tbc" }
    },
    {
      model: "MF-WD01",
      series: "bedroom",
      name: "2-Door Wardrobe / Closet",
      sizes: "800 × 600 × 1800 mm",
      board: "18 mm MFC",
      packing: "2 cartons / piece",
      assembly: "RTA",
      extra: "Hanging rail load ≥ 25 kg",
      hardware: "TBC",
      cartonSize: "TBC",
      loadingQty: "TBC",
      moq: "TBC",
      status: { image: "placeholder", specs: "confirmed", hardware: "tbc", cartonSize: "tbc", loadingQty: "tbc", moq: "tbc" }
    },
    {
      model: "MF-WD02",
      series: "bedroom",
      name: "3-Door Wardrobe with Drawers",
      sizes: "1200 / 1500 × 600 × 2000 mm",
      board: "18 mm MFC / HMR (optional)",
      packing: "2 cartons / piece",
      assembly: "RTA",
      extra: null,
      hardware: "TBC",
      cartonSize: "TBC",
      loadingQty: "TBC",
      moq: "TBC",
      status: { image: "placeholder", specs: "confirmed", hardware: "tbc", cartonSize: "tbc", loadingQty: "tbc", moq: "tbc" }
    }
  ],

  productsPage: {
    title: "Products",
    lead: "Three series, six standard models — melamine board flat-pack cabinets for the entryway, living room and bedroom. All models are supplied as RTA flat packs and quoted on request.",
    note: "Model specifications follow the product catalogue draft. Hardware, carton size, container loading and MOQ are marked TBC until confirmed by the factory."
  },

  factory: {
    title: "Factory & Materials",
    lead: "Melamine board flat-pack cabinets from our own factory in Huzhou, China. From board cutting to the export carton, every order follows the same six production steps.",
    processTitle: "Six production steps",
    steps: [
      { n: "01", name: "Cutting", text: "Melamine boards are cut to the panel sizes for each model." },
      { n: "02", name: "Edge Banding", text: "Cut panels are edge-banded for a clean, sealed finish." },
      { n: "03", name: "Drilling", text: "Panels are drilled for fittings and hardware." },
      { n: "04", name: "Trial Assembly", text: "Panels are trial-assembled to check fit before packing." },
      { n: "05", name: "Quality Inspection", text: "Assembled pieces and components are checked against the specification." },
      { n: "06", name: "Packing", text: "Flat-pack parts, hardware and instructions are packed into the export carton." }
    ],
    workshopTitle: "Workshop",
    workshopText: "Workshop photos are being prepared and will be added here.",
    workshopSlots: ["Cutting & edge banding line", "Assembly & inspection area", "Packing & warehouse"],
    finishesTitle: "Board finishes",
    finishesText: "Finish samples are being confirmed with the factory. The current finish range will be shown here — ask us for available finishes.",
    finishSlots: 6,
    packingTitle: "Hardware pack & export carton",
    packingText: "Hardware pack contents and export carton details are being confirmed.",
    packingCards: [
      { title: "Hardware pack", value: "TBC", note: "Contents and fittings per model are being confirmed." },
      { title: "Export carton", value: "TBC", note: "Carton grade and dimensions are being confirmed per model." }
    ],
    tradeTitle: "Trade capability",
    tradeRows: [
      { label: "Incoterms", value: "EXW / FOB / CIF" },
      { label: "Payment terms", value: "30% T/T deposit + 70% against copy of B/L" },
      { label: "Lead time", value: "Standard lead time + 15% buffer; regular stock orders 20 days" },
      { label: "Factory / port of loading", value: "Huzhou, China" },
      { label: "Quotation", value: "FOB / EXW quotation on request" }
    ],
    note: "Only confirmed information is shown here. Items still being verified are marked TBC and added once confirmed."
  },

  inquiry: {
    title: "Request a quotation",
    lead: "Tell us your target models, quantities and destination port. Send your inquiry by email and we will reply with an FOB / EXW quotation on request.",
    whatsappLabel: "WhatsApp",
    formTitle: "Inquiry form",
    formFields: [
      { id: "name", label: "Full name", type: "text", required: true, autocomplete: "name", placeholder: "Your name" },
      { id: "company", label: "Company", type: "text", required: true, autocomplete: "organization", placeholder: "Company name" },
      { id: "country", label: "Country", type: "text", required: true, autocomplete: "country-name", placeholder: "Country" },
      { id: "category", label: "Target category", type: "select", required: true, options: [
        { value: "", label: "Select a category" },
        { value: "entryway", label: "Entryway series" },
        { value: "living", label: "Living series" },
        { value: "bedroom", label: "Bedroom series" },
        { value: "multiple", label: "Mixed — multiple series" }
      ] },
      { id: "quantity", label: "Quantity", type: "text", required: true, placeholder: "Estimated quantity or container plan" },
      { id: "port", label: "Destination port", type: "text", required: true, placeholder: "e.g. Port Klang" }
    ],
    submitLabel: "Prepare inquiry",
    // 未接后端：表单只做前端校验，不发送任何数据。
    formNotice: "This form is not connected to a backend yet — nothing is sent automatically. Submit to check your entries, then email us at ericyelee@gmail.com (an email draft can be opened for you).",
    formSuccess: "Your entries are complete. This form is not connected to a backend yet, so your inquiry has NOT been sent. Click the button below to open a pre-filled email draft to ericyelee@gmail.com, or email us directly.",
    validation: {
      required: "Please complete this field."
    }
  }
};
