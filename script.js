const CMS_STORAGE_KEY = "northstack-cms-data-v4";
const THEME_STORAGE_KEY = "northstack-theme-data-v4";
const LANGUAGE_STORAGE_KEY = "northstack-language-v1";
const publishedState = typeof window !== "undefined" && window.PUBLISHED_STATE ? window.PUBLISHED_STATE : {};

const defaultMediaSettings = {
  fit: "contain",
  scale: 100,
  x: 50,
  y: 50
};

const defaultLocalizedContentEn = {
  site: {
    navPrimary: "Services",
    navSecondary: "Contact"
  },
  logoStrip: {
    message: "Trusted by product teams that need senior mobile and web software support"
  },
  hero: {
    title: "Mobile & Web\nSoftware Consulting\nand Support",
    description: "Architecture reviews, delivery support, release rescue and ongoing engineering partnership for teams shipping modern apps.",
    price: "Available for audits, delivery support and monthly retainers",
    buttonText: "Book a call"
  },
  cards: [
    {
      label: "Mobile Delivery",
      title: "iOS and Android execution support",
      description: "Stabilize mobile releases, unblock roadmap work and fix architecture debt without slowing product delivery.",
      price: "Ideal for launch prep and release recovery",
      buttonText: "Explore"
    },
    {
      label: "Web Platforms",
      title: "Frontend systems that stay maintainable",
      description: "Improve UI quality, performance and delivery confidence across product sites, dashboards and customer-facing apps.",
      price: "Best for redesigns, refactors and delivery acceleration",
      buttonText: "Explore"
    },
    {
      label: "Support & Rescue",
      title: "Senior help when releases go sideways",
      description: "Production bug triage, codebase recovery and practical support for teams that need momentum again.",
      price: "Flexible support for incidents and ongoing care",
      buttonText: "Talk to us"
    }
  ],
  logos: ["Product Teams", "Scaleups", "Agencies", "SaaS Platforms"],
  spotlight: {
    label: "Core Offer",
    title: "Fractional technical partner",
    description: "Step into architecture, execution planning and hands-on engineering support when your team needs senior leverage without the overhead of a full in-house hire.",
    primaryButton: "Start a project",
    secondaryButton: "See how we work",
    specs: [
      { label: "Coverage", value: "Mobile, web, architecture" },
      { label: "Engagement", value: "Audit, build, support" },
      { label: "Response", value: "Structured and senior-led" }
    ]
  },
  productPair: [
    {
      label: "Audit Sprint",
      title: "Codebase and product delivery review",
      description: "Get a senior read on architecture risk, workflow friction and the exact changes that will unblock delivery.",
      primaryButton: "Request audit",
      secondaryButton: "See scope",
      meta: [{ label: "Typical output", value: "Action plan, risks, roadmap" }]
    },
    {
      label: "Ongoing Support",
      title: "Embedded delivery and technical support",
      description: "Stay close to roadmap delivery with release oversight, implementation support and reliable technical direction.",
      primaryButton: "Discuss support",
      secondaryButton: "View options",
      meta: [
        { label: "Format", value: "Retainer or sprint-based" },
        { label: "Focus", value: "Releases, quality, velocity" },
        { label: "Fit", value: "Teams needing senior backup" }
      ]
    }
  ],
  testimonials: [
    {
      quote: "We brought them in to steady a difficult mobile release and ended up keeping them close for architecture and delivery support. The difference was immediate.",
      author: "Elif Kaya, Product Lead"
    },
    {
      quote: "Their feedback cut through weeks of uncertainty. We had a clear plan, cleaner frontend structure and a much calmer release cycle within the first engagement.",
      author: "Marcus Hill, CTO"
    },
    {
      quote: "What stood out was the balance of hands-on execution and practical leadership. They solved urgent issues without creating consultancy theatre around it.",
      author: "Derya Demir, Founder"
    }
  ],
  quality: {
    title: "Senior support, from\narchitecture to delivery",
    description: "The work is structured to reduce risk, improve clarity and help teams keep shipping with confidence.",
    cards: [
      {
        title: "Architecture that holds up",
        description: "We review the system you have, not the one you wish you had, and make it safer to evolve.",
        linkText: "See approach"
      },
      {
        title: "Delivery support with context",
        description: "From roadmap pressure to release blockers, support is aligned with what product teams actually need.",
        linkText: "See delivery model"
      },
      {
        title: "Support after launch too",
        description: "Bug triage, incident response and code health improvements stay part of the process after release.",
        linkText: "See support model"
      }
    ]
  },
  benefits: [
    {
      title: "Hands-on senior execution",
      description: "You get implementation support, not just advisory decks and generic recommendations."
    },
    {
      title: "Clear communication",
      description: "Tradeoffs, risks and next steps are written plainly so product and engineering stay aligned."
    },
    {
      title: "Reliable ongoing support",
      description: "Stay covered during launches, post-release cleanup and ongoing roadmap pressure."
    }
  ],
  cta: {
    title: "Need senior support on your next release?",
    description: "Bring in focused help for mobile apps, web platforms, product delivery and technical support without slowing the team down.",
    buttonText: "Start the conversation"
  },
  footer: {
    tagline: "Senior mobile and web software consulting for teams that need clarity, delivery confidence and steady technical support.",
    copyright: "© northstack 2026",
    columns: [
      {
        title: "Services",
        links: ["Mobile consulting", "Web consulting", "Architecture review", "Release support", "Engineering retainers"]
      },
      {
        title: "Company",
        links: ["About", "How we work", "Case studies", "Contact", "Newsletter"]
      },
      {
        title: "Support",
        links: ["Launch support", "Incident response", "Technical audits", "Privacy & legal", "Book a call"]
      }
    ]
  }
};

const defaultLocalizedContentTr = {
  site: {
    navPrimary: "Hizmetler",
    navSecondary: "Iletisim"
  },
  logoStrip: {
    message: "Kidemli mobil ve web yazilim destegine ihtiyac duyan urun ekipleri tarafindan tercih ediliyor"
  },
  hero: {
    title: "Mobil ve Web\nYazilim Danismanligi\nve Destek",
    description: "Mimari inceleme, teslimat destegi, sorunlu release kurtarma ve modern urun ekipleri icin surekli muhendislik partnerligi.",
    price: "Denetim, teslimat destegi ve aylik retainer modelleriyle calisir",
    buttonText: "Gorusme planla"
  },
  cards: [
    {
      label: "Mobil Teslimat",
      title: "iOS ve Android teslimat destegi",
      description: "Mobil release sureclerini stabil hale getirir, yol haritasi islerini acar ve mimari borcu teslimati yavaslatmadan azaltiriz.",
      price: "Lansman hazirligi ve release toparlama icin uygundur",
      buttonText: "Incele"
    },
    {
      label: "Web Platformlari",
      title: "Bakimi kolay frontend sistemleri",
      description: "Urun siteleri, paneller ve musteriye acik uygulamalarda UI kalitesini, performansi ve teslimat guvenini guclendiririz.",
      price: "Yeniden tasarim, refactor ve teslimat hizlandirma icin uygundur",
      buttonText: "Incele"
    },
    {
      label: "Destek ve Kurtarma",
      title: "Zor release donemlerinde kidemli destek",
      description: "Canli ortam hatalari, kod tabani toparlama ve yeniden ivme kazanmak isteyen ekipler icin pratik teknik destek saglariz.",
      price: "Olay bazli veya surekli destek modelleri",
      buttonText: "Konusalim"
    }
  ],
  logos: ["Urun Ekipleri", "Scaleup'lar", "Ajanslar", "SaaS Platformlari"],
  spotlight: {
    label: "Ana Teklif",
    title: "Fractional teknik partner",
    description: "Tam zamanli kidemli bir ise alim yukune girmeden; mimari, planlama ve uygulama desteginde dogrudan teknik kaldirac saglariz.",
    primaryButton: "Proje baslat",
    secondaryButton: "Nasil calisiriz",
    specs: [
      { label: "Kapsam", value: "Mobil, web, mimari" },
      { label: "Model", value: "Audit, build, support" },
      { label: "Yanit", value: "Yapili ve kidemli destek" }
    ]
  },
  productPair: [
    {
      label: "Audit Sprint",
      title: "Kod tabani ve teslimat incelemesi",
      description: "Mimari riskleri, is akisindaki surtunmeyi ve teslimati acacak dogru teknik adimlari netlestiririz.",
      primaryButton: "Audit iste",
      secondaryButton: "Kapsami gor",
      meta: [{ label: "Tipik cikti", value: "Aksiyon plani, riskler, yol haritasi" }]
    },
    {
      label: "Surekli Destek",
      title: "Gomulu teslimat ve teknik destek",
      description: "Release takibi, uygulama destegi ve teknik yon ile yol haritasi teslimatina daha guvenli ilerlersiniz.",
      primaryButton: "Destegi gorus",
      secondaryButton: "Secenekleri incele",
      meta: [
        { label: "Format", value: "Retainer veya sprint bazli" },
        { label: "Odak", value: "Release, kalite, hiz" },
        { label: "Uygunluk", value: "Kidemli teknik destege ihtiyaci olan ekipler" }
      ]
    }
  ],
  testimonials: [
    {
      quote: "Zor bir mobil release doneminde destek icin dahil oldular, sonrasinda mimari ve teslimat destegi icin birlikte devam ettik. Etkisi ilk haftadan hissedildi.",
      author: "Elif Kaya, Urun Lideri"
    },
    {
      quote: "Belirsizligi cok hizli temizlediler. Ilk calismada net bir planimiz, daha temiz bir frontend yapimiz ve daha sakin bir release dongumuz oldu.",
      author: "Marcus Hill, CTO"
    },
    {
      quote: "En guclu taraflari teknik liderlik ile uygulamayi ayni anda yurute bilmeleri. Acil sorunlari cozerken gereksiz danismanlik tiyatrosu yaratmadilar.",
      author: "Derya Demir, Kurucu"
    }
  ],
  quality: {
    title: "Kidemli destek,\nmimariden teslimata",
    description: "Calisma sekli riski azaltmak, netlik saglamak ve ekiplerin guvenle urun cikarmasina yardim etmek uzere kurgulanir.",
    cards: [
      {
        title: "Saglam mimari kararlar",
        description: "Hayal edilen sistemi degil, mevcut sistemi degerlendirir ve daha guvenli sekilde evrilmesini saglariz.",
        linkText: "Yaklasimi gor"
      },
      {
        title: "Baglamli teslimat destegi",
        description: "Yol haritasi baskisi ve release blokajlari gibi gercek urun sorunlarina gore destek veririz.",
        linkText: "Teslimat modelini gor"
      },
      {
        title: "Lansmandan sonra da destek",
        description: "Hata triage, incident response ve kod sagligi iyilestirmeleri release sonrasinda da surecin parcasi olur.",
        linkText: "Destek modelini gor"
      }
    ]
  },
  benefits: [
    {
      title: "Uygulayan kidemli destek",
      description: "Sadece oneriler degil, gercek uygulama ve teslimat destegi alirsiniz."
    },
    {
      title: "Net iletisim",
      description: "Tradeoff, risk ve sonraki adimlar hem urun hem muhendislik tarafinin anlayacagi kadar acik yazilir."
    },
    {
      title: "Surekli teknik destek",
      description: "Lansman, release sonrasi toparlama ve devam eden yol haritasi baskisinda ekip yalniz kalmaz."
    }
  ],
  cta: {
    title: "Bir sonraki release'iniz icin kidemli destege mi ihtiyaciniz var?",
    description: "Mobil uygulamalar, web platformlari, teslimat surecleri ve teknik destek ihtiyaclari icin odakli yardim alin.",
    buttonText: "Konusmayi baslat"
  },
  footer: {
    tagline: "Netlik, teslimat guveni ve surekli teknik destek isteyen ekipler icin kidemli mobil ve web yazilim danismanligi.",
    copyright: "© northstack 2026",
    columns: [
      {
        title: "Hizmetler",
        links: ["Mobil danismanlik", "Web danismanlik", "Mimari inceleme", "Release destegi", "Muhendislik retainerlari"]
      },
      {
        title: "Sirket",
        links: ["Hakkimizda", "Calisma sekli", "Vaka calismalari", "Iletisim", "Bulten"]
      },
      {
        title: "Destek",
        links: ["Lansman destegi", "Incident response", "Teknik audit", "Gizlilik ve hukuk", "Gorusme planla"]
      }
    ]
  }
};

const defaultCmsData = {
  shared: {
    site: {
      brand: "northstack"
    },
    logoStrip: {
      backgroundColor: "#ffffff",
      textColor: "#101010"
    },
    hero: {
      image: "",
      backgroundColor: "#ff8a1f",
      textColor: "#ffffff",
      media: { ...defaultMediaSettings }
    },
    cards: [
      {
        image: "",
        backgroundColor: "#d6e3ea",
        textColor: "#101010",
        media: { ...defaultMediaSettings }
      },
      {
        image: "",
        backgroundColor: "#f4dc74",
        textColor: "#101010",
        media: { ...defaultMediaSettings }
      },
      {
        image: "",
        backgroundColor: "#cfbfd8",
        textColor: "#101010",
        media: { ...defaultMediaSettings }
      }
    ],
    spotlight: {
      image: "",
      backgroundColor: "#e5bcc8",
      textColor: "#101010",
      media: { ...defaultMediaSettings }
    },
    productPair: [
      {
        image: "",
        backgroundColor: "#efecdf",
        textColor: "#101010",
        media: { ...defaultMediaSettings }
      },
      {
        image: "",
        backgroundColor: "#bfd8eb",
        textColor: "#101010",
        media: { ...defaultMediaSettings }
      }
    ],
    testimonials: [
      { backgroundColor: "#ffffff", textColor: "#101010" },
      { backgroundColor: "#ffffff", textColor: "#101010" },
      { backgroundColor: "#ffffff", textColor: "#101010" }
    ],
    quality: {
      cards: [
        {
          image: "",
          backgroundColor: "#fbfbfb",
          textColor: "#101010",
          media: { ...defaultMediaSettings }
        },
        {
          image: "",
          backgroundColor: "#fbfbfb",
          textColor: "#101010",
          media: { ...defaultMediaSettings }
        },
        {
          image: "",
          backgroundColor: "#fbfbfb",
          textColor: "#101010",
          media: { ...defaultMediaSettings }
        }
      ]
    },
    benefits: [
      { backgroundColor: "#ffffff", textColor: "#101010" },
      { backgroundColor: "#ffffff", textColor: "#101010" },
      { backgroundColor: "#ffffff", textColor: "#101010" }
    ],
    cta: {
      image: "",
      backgroundColor: "#f2f3f4",
      textColor: "#101010",
      media: { ...defaultMediaSettings }
    },
    footer: {
      backgroundColor: "#ffffff",
      textColor: "#101010"
    }
  },
  translations: {
    en: defaultLocalizedContentEn,
    tr: defaultLocalizedContentTr
  }
};

const defaultThemeData = {
  pageBackground: "#ffffff",
  ink: "#101010",
  muted: "#666666",
  border: "#ebebeb",
  buttonBackground: "#101010",
  buttonText: "#ffffff",
  secondaryButtonBackground: "#ffffff",
  secondaryButtonText: "#101010"
};

const uiStrings = {
  en: {
    heroImage: "Hero image",
    cardImage: "Card image",
    spotlightImage: "Spotlight image",
    pairImage: "Service image",
    qualityImage: "Quality image",
    ctaImage: "CTA image"
  },
  tr: {
    heroImage: "Hero gorseli",
    cardImage: "Kart gorseli",
    spotlightImage: "Spotlight gorseli",
    pairImage: "Hizmet gorseli",
    qualityImage: "Icerik gorseli",
    ctaImage: "CTA gorseli"
  }
};

function safeParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeLanguage(value) {
  return value === "tr" ? "tr" : "en";
}

function detectBrowserLanguage() {
  const language = (navigator.language || navigator.userLanguage || "en").toLowerCase();
  return language.startsWith("tr") ? "tr" : "en";
}

function loadLanguagePreference() {
  return normalizeLanguage(localStorage.getItem(LANGUAGE_STORAGE_KEY) || detectBrowserLanguage());
}

function saveLanguagePreference(language) {
  const normalized = normalizeLanguage(language);
  localStorage.setItem(LANGUAGE_STORAGE_KEY, normalized);
  return normalized;
}

function normalizeWithTemplate(source, template) {
  if (Array.isArray(template)) {
    return template.map((item, index) => normalizeWithTemplate(source?.[index], item));
  }

  if (template && typeof template === "object") {
    return Object.fromEntries(
      Object.keys(template).map((key) => [key, normalizeWithTemplate(source?.[key], template[key])])
    );
  }

  return typeof source === typeof template ? source : template;
}

function normalizeCmsData(raw = {}) {
  const source = typeof raw === "object" && raw ? raw : {};

  return {
    shared: normalizeWithTemplate(source.shared, defaultCmsData.shared),
    translations: {
      en: normalizeWithTemplate(source.translations?.en, defaultLocalizedContentEn),
      tr: normalizeWithTemplate(source.translations?.tr, defaultLocalizedContentTr)
    }
  };
}

function normalizeThemeData(raw = {}) {
  return normalizeWithTemplate(raw, defaultThemeData);
}

function loadCmsData() {
  const parsed = safeParse(localStorage.getItem(CMS_STORAGE_KEY), publishedState.cmsData || defaultCmsData);
  window.cmsData = normalizeCmsData(parsed);
  return window.cmsData;
}

function saveCmsData(nextData) {
  const normalized = normalizeCmsData(nextData);
  window.cmsData = normalized;
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}

function loadThemeData() {
  const parsed = safeParse(localStorage.getItem(THEME_STORAGE_KEY), publishedState.themeData || defaultThemeData);
  window.themeData = normalizeThemeData(parsed);
  return window.themeData;
}

function saveThemeData(nextData) {
  const normalized = normalizeThemeData(nextData);
  window.themeData = normalized;
  localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}

function getLocalizedContent(cmsData, language) {
  return cmsData.translations[normalizeLanguage(language)] || cmsData.translations.en;
}

function ensureDynamicStyleTag() {
  let tag = document.getElementById("dynamic-theme-styles");

  if (!tag) {
    tag = document.createElement("style");
    tag.id = "dynamic-theme-styles";
    document.head.appendChild(tag);
  }

  return tag;
}

function applyTheme(theme) {
  const normalized = normalizeThemeData(theme);
  document.documentElement.style.setProperty("--page-background", normalized.pageBackground);
  document.documentElement.style.setProperty("--ink", normalized.ink);
  document.documentElement.style.setProperty("--muted", normalized.muted);
  document.documentElement.style.setProperty("--border", normalized.border);
  document.documentElement.style.setProperty("--button-background", normalized.buttonBackground);
  document.documentElement.style.setProperty("--button-text", normalized.buttonText);
  document.documentElement.style.setProperty("--secondary-button-background", normalized.secondaryButtonBackground);
  document.documentElement.style.setProperty("--secondary-button-text", normalized.secondaryButtonText);
  return normalized;
}

function mediaRule(selector, media) {
  return `
    ${selector} img {
      object-fit: ${media.fit};
      object-position: ${media.x}% ${media.y}%;
      transform: scale(${media.scale / 100});
    }
  `;
}

function applyContentStyles(shared) {
  const tag = ensureDynamicStyleTag();
  const css = `
    .logo-strip { background: ${shared.logoStrip.backgroundColor}; color: ${shared.logoStrip.textColor}; }
    .hero-panel { background: ${shared.hero.backgroundColor}; color: ${shared.hero.textColor}; }
    .catalog-card--1 { background: ${shared.cards[0].backgroundColor}; color: ${shared.cards[0].textColor}; }
    .catalog-card--2 { background: ${shared.cards[1].backgroundColor}; color: ${shared.cards[1].textColor}; }
    .catalog-card--3 { background: ${shared.cards[2].backgroundColor}; color: ${shared.cards[2].textColor}; }
    .spotlight-panel { background: ${shared.spotlight.backgroundColor}; color: ${shared.spotlight.textColor}; }
    .pair-card--1 { background: ${shared.productPair[0].backgroundColor}; color: ${shared.productPair[0].textColor}; }
    .pair-card--2 { background: ${shared.productPair[1].backgroundColor}; color: ${shared.productPair[1].textColor}; }
    .testimonial-card--1 { background: ${shared.testimonials[0].backgroundColor}; color: ${shared.testimonials[0].textColor}; }
    .testimonial-card--2 { background: ${shared.testimonials[1].backgroundColor}; color: ${shared.testimonials[1].textColor}; }
    .testimonial-card--3 { background: ${shared.testimonials[2].backgroundColor}; color: ${shared.testimonials[2].textColor}; }
    .quality-card--1 { background: ${shared.quality.cards[0].backgroundColor}; color: ${shared.quality.cards[0].textColor}; }
    .quality-card--2 { background: ${shared.quality.cards[1].backgroundColor}; color: ${shared.quality.cards[1].textColor}; }
    .quality-card--3 { background: ${shared.quality.cards[2].backgroundColor}; color: ${shared.quality.cards[2].textColor}; }
    .benefit-card--1 { background: ${shared.benefits[0].backgroundColor}; color: ${shared.benefits[0].textColor}; }
    .benefit-card--2 { background: ${shared.benefits[1].backgroundColor}; color: ${shared.benefits[1].textColor}; }
    .benefit-card--3 { background: ${shared.benefits[2].backgroundColor}; color: ${shared.benefits[2].textColor}; }
    .cta-band { background: ${shared.cta.backgroundColor}; color: ${shared.cta.textColor}; }
    .store-footer { background: ${shared.footer.backgroundColor}; color: ${shared.footer.textColor}; }
    ${mediaRule(".hero-media", shared.hero.media)}
    ${mediaRule(".catalog-card--1 .catalog-media", shared.cards[0].media)}
    ${mediaRule(".catalog-card--2 .catalog-media", shared.cards[1].media)}
    ${mediaRule(".catalog-card--3 .catalog-media", shared.cards[2].media)}
    ${mediaRule(".spotlight-media", shared.spotlight.media)}
    ${mediaRule(".pair-card--1 .pair-media", shared.productPair[0].media)}
    ${mediaRule(".pair-card--2 .pair-media", shared.productPair[1].media)}
    ${mediaRule(".quality-card--1 .quality-media", shared.quality.cards[0].media)}
    ${mediaRule(".quality-card--2 .quality-media", shared.quality.cards[1].media)}
    ${mediaRule(".quality-card--3 .quality-media", shared.quality.cards[2].media)}
    ${mediaRule(".cta-media", shared.cta.media)}
  `;

  tag.textContent = css;
}

function multilineHtml(value) {
  return escapeHtml(value).replace(/\n/g, "<br>");
}

function renderFilledButton(text) {
  return `<button class="shop-button" type="button">${escapeHtml(text)}</button>`;
}

function renderTextButton(text) {
  return `<button class="text-link" type="button">${escapeHtml(text)}</button>`;
}

function renderMediaSlot(url, alt, className, placeholderLabel) {
  if (url.trim()) {
    return `
      <div class="${className} has-media">
        <img src="${escapeHtml(url)}" alt="${escapeHtml(alt)}">
      </div>
    `;
  }

  return `
    <div class="${className} media-placeholder">
      <span>${escapeHtml(placeholderLabel)}</span>
    </div>
  `;
}

function renderMetaRow(items, modifier) {
  return `
    <div class="meta-row ${modifier}">
      ${items
        .map(
          (item) => `
            <div class="meta-item">
              <span class="meta-label">${escapeHtml(item.label)}</span>
              <span class="meta-value">${escapeHtml(item.value)}</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderFooterColumns(columns) {
  return columns
    .map(
      (column) => `
        <div class="footer-column">
          <h4 class="footer-column__title">${escapeHtml(column.title)}</h4>
          <div class="footer-links">
            ${column.links.map((link) => `<a href="#">${escapeHtml(link)}</a>`).join("")}
          </div>
        </div>
      `
    )
    .join("");
}

function renderLanguageSwitch(activeLanguage) {
  return `
    <div class="language-switch" aria-label="Language switch">
      <button class="language-switch__button ${activeLanguage === "tr" ? "is-active" : ""}" type="button" data-language="tr">TR</button>
      <button class="language-switch__button ${activeLanguage === "en" ? "is-active" : ""}" type="button" data-language="en">EN</button>
    </div>
  `;
}

function renderLandingPage() {
  if (document.body.dataset.page !== "landing") {
    return;
  }

  const cmsData = loadCmsData();
  const themeData = loadThemeData();
  const language = window.currentLanguage || loadLanguagePreference();
  const shared = cmsData.shared;
  const content = getLocalizedContent(cmsData, language);
  const copy = uiStrings[language];

  window.currentLanguage = language;
  document.documentElement.lang = language;
  document.title = shared.site.brand;

  applyTheme(themeData);
  applyContentStyles(shared);

  const app = document.getElementById("app");

  app.innerHTML = `
    <div class="storefront">
      <header class="storefront-header">
        <a class="store-brand" href="index.html">${escapeHtml(shared.site.brand)}</a>
        <nav class="store-nav" aria-label="Primary">
          <a href="#">${escapeHtml(content.site.navPrimary)}</a>
        </nav>
        <div class="store-utility">
          ${renderLanguageSwitch(language)}
          <button class="bag-button" type="button" aria-label="Menu">
            <span class="bag-icon" aria-hidden="true"></span>
          </button>
          <a href="#">${escapeHtml(content.site.navSecondary)}</a>
        </div>
      </header>

      <main class="storefront-main">
        <section class="hero-panel">
          <div class="hero-copy">
            <h1>${multilineHtml(content.hero.title)}</h1>
            <p>${escapeHtml(content.hero.description)}</p>
            <div class="price-block">${escapeHtml(content.hero.price)}</div>
            ${renderFilledButton(content.hero.buttonText)}
          </div>
          ${renderMediaSlot(shared.hero.image, content.hero.title, "hero-media", copy.heroImage)}
        </section>

        <section class="catalog-grid">
          ${content.cards
            .map(
              (card, index) => `
                <article class="catalog-card catalog-card--${index + 1}">
                  <div class="catalog-card__copy">
                    <span class="catalog-card__label">${escapeHtml(card.label)}</span>
                    <h2>${escapeHtml(card.title)}</h2>
                    <p>${escapeHtml(card.description)}</p>
                    <div class="price-block">${escapeHtml(card.price)}</div>
                    ${renderFilledButton(card.buttonText)}
                  </div>
                  ${renderMediaSlot(shared.cards[index].image, card.title, "catalog-media", copy.cardImage)}
                </article>
              `
            )
            .join("")}
        </section>

        <section class="logo-strip">
          <p>${escapeHtml(content.logoStrip.message)}</p>
          <div class="logo-strip__grid">
            ${content.logos.map((logo) => `<span>${escapeHtml(logo)}</span>`).join("")}
          </div>
        </section>

        <section class="spotlight-panel">
          <div class="spotlight-copy">
            <span class="eyebrow">${escapeHtml(content.spotlight.label)}</span>
            <h2>${escapeHtml(content.spotlight.title)}</h2>
            <p>${escapeHtml(content.spotlight.description)}</p>
            <div class="product-actions">
              ${renderFilledButton(content.spotlight.primaryButton)}
              ${renderTextButton(content.spotlight.secondaryButton)}
            </div>
          </div>
          ${renderMediaSlot(shared.spotlight.image, content.spotlight.title, "spotlight-media", copy.spotlightImage)}
          ${renderMetaRow(content.spotlight.specs, "meta-row--spotlight")}
        </section>

        <section class="pair-grid">
          ${content.productPair
            .map(
              (product, index) => `
                <article class="pair-card pair-card--${index + 1}">
                  <div class="pair-card__copy">
                    <span class="eyebrow">${escapeHtml(product.label)}</span>
                    <h3>${escapeHtml(product.title)}</h3>
                    <p>${escapeHtml(product.description)}</p>
                    <div class="product-actions">
                      ${renderFilledButton(product.primaryButton)}
                      ${renderTextButton(product.secondaryButton)}
                    </div>
                  </div>
                  ${renderMediaSlot(shared.productPair[index].image, product.title, "pair-media", copy.pairImage)}
                  ${renderMetaRow(product.meta, index === 0 ? "meta-row--single" : "meta-row--triple")}
                </article>
              `
            )
            .join("")}
        </section>

        <section class="testimonial-grid">
          ${content.testimonials
            .map(
              (item, index) => `
                <article class="testimonial-card testimonial-card--${index + 1}">
                  <p>${escapeHtml(item.quote)}</p>
                  <span>${escapeHtml(item.author)}</span>
                </article>
              `
            )
            .join("")}
        </section>

        <section class="quality-section">
          <div class="quality-intro">
            <h2>${multilineHtml(content.quality.title)}</h2>
            <p>${escapeHtml(content.quality.description)}</p>
          </div>
          <div class="quality-grid">
            ${content.quality.cards
              .map(
                (card, index) => `
                  <article class="quality-card quality-card--${index + 1}">
                    ${renderMediaSlot(shared.quality.cards[index].image, card.title, "quality-media", copy.qualityImage)}
                    <div class="quality-card__copy">
                      <h3>${escapeHtml(card.title)}</h3>
                      <p>${escapeHtml(card.description)}</p>
                      ${renderTextButton(card.linkText)}
                    </div>
                  </article>
                `
              )
              .join("")}
          </div>
        </section>

        <section class="benefits-grid">
          ${content.benefits
            .map(
              (benefit, index) => `
                <article class="benefit-card benefit-card--${index + 1}">
                  <h3>${escapeHtml(benefit.title)}</h3>
                  <p>${escapeHtml(benefit.description)}</p>
                </article>
              `
            )
            .join("")}
        </section>

        <section class="cta-band">
          ${renderMediaSlot(shared.cta.image, content.cta.title, "cta-media", copy.ctaImage)}
          <div class="cta-band__copy">
            <h2>${escapeHtml(content.cta.title)}</h2>
            <p>${escapeHtml(content.cta.description)}</p>
            ${renderFilledButton(content.cta.buttonText)}
          </div>
        </section>
      </main>

      <footer class="store-footer">
        <div class="store-footer__top">
          <div class="store-footer__brand">
            <a class="store-brand" href="index.html">${escapeHtml(shared.site.brand)}</a>
            <p>${escapeHtml(content.footer.tagline)}</p>
          </div>
          <div class="store-footer__columns">
            ${renderFooterColumns(content.footer.columns)}
          </div>
        </div>
        <div class="store-footer__bottom">
          <span>${escapeHtml(content.footer.copyright)}</span>
          <div class="social-row">
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="Twitter">tw</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </footer>
    </div>
  `;

  bindLandingEvents();
}

function bindLandingEvents() {
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      const language = saveLanguagePreference(button.getAttribute("data-language"));
      window.currentLanguage = language;
      renderLandingPage();
    });
  });
}

window.StorefrontCMS = {
  defaultCmsData,
  defaultThemeData,
  cloneData,
  escapeHtml,
  loadCmsData,
  saveCmsData,
  loadThemeData,
  saveThemeData,
  loadLanguagePreference,
  saveLanguagePreference,
  normalizeCmsData,
  normalizeThemeData,
  getLocalizedContent,
  applyTheme,
  applyContentStyles
};

document.addEventListener("DOMContentLoaded", renderLandingPage);
