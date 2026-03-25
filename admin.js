function setValueByPath(target, path, value) {
  const keys = path.split(".");
  let current = target;

  keys.forEach((part, index) => {
    const key = /^\d+$/.test(part) ? Number(part) : part;
    const isLast = index === keys.length - 1;
    const next = keys[index + 1];

    if (isLast) {
      current[key] = value;
      return;
    }

    if (current[key] === undefined) {
      current[key] = /^\d+$/.test(next) ? [] : {};
    }

    current = current[key];
  });
}

function fieldMarkup(label, name, value, options = {}) {
  const {
    type = "text",
    rows = 4,
    full = false,
    help = "",
    choices = []
  } = options;

  const safeLabel = window.StorefrontCMS.escapeHtml(label);
  const safeName = window.StorefrontCMS.escapeHtml(name);
  const safeValue = window.StorefrontCMS.escapeHtml(value);
  const helpMarkup = help ? `<p class="admin-help">${window.StorefrontCMS.escapeHtml(help)}</p>` : "";

  if (type === "textarea") {
    return `
      <label class="admin-field ${full ? "admin-field--full" : ""}">
        <span class="admin-label">${safeLabel}</span>
        ${helpMarkup}
        <textarea name="${safeName}" rows="${rows}">${safeValue}</textarea>
      </label>
    `;
  }

  if (type === "color") {
    return `
      <label class="admin-field ${full ? "admin-field--full" : ""}">
        <span class="admin-label">${safeLabel}</span>
        ${helpMarkup}
        <input type="color" name="${safeName}" value="${safeValue}">
      </label>
    `;
  }

  if (type === "select") {
    return `
      <label class="admin-field ${full ? "admin-field--full" : ""}">
        <span class="admin-label">${safeLabel}</span>
        ${helpMarkup}
        <select name="${safeName}">
          ${choices
            .map(
              (choice) => `
                <option value="${window.StorefrontCMS.escapeHtml(choice.value)}" ${choice.value === value ? "selected" : ""}>
                  ${window.StorefrontCMS.escapeHtml(choice.label)}
                </option>
              `
            )
            .join("")}
        </select>
      </label>
    `;
  }

  return `
    <label class="admin-field ${full ? "admin-field--full" : ""}">
      <span class="admin-label">${safeLabel}</span>
      ${helpMarkup}
      <input type="text" name="${safeName}" value="${safeValue}">
    </label>
  `;
}

function rangeField(label, name, value, options = {}) {
  const {
    min = 0,
    max = 100,
    step = 1,
    suffix = ""
  } = options;

  return `
    <label class="admin-range">
      <div class="admin-range__row">
        <span class="admin-label">${window.StorefrontCMS.escapeHtml(label)}</span>
        <span class="admin-range__value">${window.StorefrontCMS.escapeHtml(`${value}${suffix}`)}</span>
      </div>
      <input
        type="range"
        name="${window.StorefrontCMS.escapeHtml(name)}"
        min="${min}"
        max="${max}"
        step="${step}"
        value="${window.StorefrontCMS.escapeHtml(value)}"
        data-suffix="${window.StorefrontCMS.escapeHtml(suffix)}"
      >
    </label>
  `;
}

function imageEditorMarkup(prefix, media, sizeGuide) {
  return `
    <div class="admin-field admin-field--full">
      <div class="admin-image-editor">
        <div class="admin-image-editor__header">
          <div>
            <span class="admin-label">Image editor</span>
            <p class="admin-help">Recommended slot: ${window.StorefrontCMS.escapeHtml(sizeGuide)}. Use Contain to show the full image, or Cover to fill the frame and allow crop.</p>
          </div>
        </div>
        <div class="admin-image-editor__grid">
          ${fieldMarkup("Fit mode", `${prefix}.media.fit`, media.fit, {
            type: "select",
            choices: [
              { value: "contain", label: "Contain - show full image" },
              { value: "cover", label: "Cover - fill frame" }
            ]
          })}
          ${rangeField("Zoom", `${prefix}.media.scale`, media.scale, { min: 40, max: 180, suffix: "%" })}
          ${rangeField("Focus X", `${prefix}.media.x`, media.x, { min: 0, max: 100, suffix: "%" })}
          ${rangeField("Focus Y", `${prefix}.media.y`, media.y, { min: 0, max: 100, suffix: "%" })}
        </div>
      </div>
    </div>
  `;
}

function imageFields(prefix, item, sizeGuide) {
  return `
    ${fieldMarkup("Image URL", `${prefix}.image`, item.image, {
      full: true,
      help: `Use a local or remote image URL. Recommended source: ${sizeGuide}.`
    })}
    ${imageEditorMarkup(prefix, item.media, sizeGuide)}
  `;
}

function sectionMarkup(id, title, description, fields) {
  return `
    <section class="admin-card" id="${id}">
      <div class="admin-card__header">
        <div>
          <h2>${window.StorefrontCMS.escapeHtml(title)}</h2>
          <p>${window.StorefrontCMS.escapeHtml(description)}</p>
        </div>
        <div class="admin-card__actions">
          <button
            class="admin-secondary-button"
            type="button"
            data-save-section="${window.StorefrontCMS.escapeHtml(id)}"
            data-save-label="${window.StorefrontCMS.escapeHtml(title)}"
          >
            Save section
          </button>
        </div>
      </div>
      <div class="admin-grid">
        ${fields}
      </div>
    </section>
  `;
}

function colorFields(prefix, item) {
  return `
    ${fieldMarkup("Background", `${prefix}.backgroundColor`, item.backgroundColor, { type: "color" })}
    ${fieldMarkup("Text color", `${prefix}.textColor`, item.textColor, { type: "color" })}
  `;
}

function localizedPath(language, suffix) {
  return `translations.${language}.${suffix}`;
}

function renderLanguageTabs(activeLanguage) {
  return `
    <div class="admin-language-switch" aria-label="Content language">
      <button class="admin-language-switch__button ${activeLanguage === "tr" ? "is-active" : ""}" type="button" data-admin-language="tr">TR Content</button>
      <button class="admin-language-switch__button ${activeLanguage === "en" ? "is-active" : ""}" type="button" data-admin-language="en">EN Content</button>
    </div>
  `;
}

function renderAdminPage() {
  if (document.body.dataset.page !== "admin") {
    return;
  }

  if (!window.cmsData) {
    window.cmsData = window.StorefrontCMS.cloneData(window.StorefrontCMS.loadCmsData());
  }

  if (!window.themeData) {
    window.themeData = { ...window.StorefrontCMS.loadThemeData() };
  }

  if (!window.adminLanguage) {
    window.adminLanguage = window.StorefrontCMS.loadLanguagePreference();
  }

  const shared = window.cmsData.shared;
  const content = window.StorefrontCMS.getLocalizedContent(window.cmsData, window.adminLanguage);
  const app = document.getElementById("app");

  document.title = "northstack Admin";
  window.StorefrontCMS.applyTheme(window.themeData);
  window.StorefrontCMS.applyContentStyles(shared);

  app.innerHTML = `
    <div class="admin-app">
      <aside class="admin-sidebar">
        <a class="admin-brand" href="index.html">${window.StorefrontCMS.escapeHtml(shared.site.brand)}</a>
        <p class="admin-sidebar__eyebrow">Dynamic storefront controls</p>
        <nav class="admin-sidebar__nav">
          <a href="#global">Global</a>
          <a href="#hero">Hero</a>
          <a href="#cards">Cards</a>
          <a href="#logos">Logos</a>
          <a href="#spotlight">Spotlight</a>
          <a href="#pair">Product Pair</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#quality">Quality</a>
          <a href="#benefits">Benefits</a>
          <a href="#cta">CTA</a>
          <a href="#footer">Footer</a>
          <a href="#theme">Theme</a>
        </nav>
        <a class="admin-open-link" href="index.html">Open storefront</a>
      </aside>

      <main class="admin-main">
        <header class="admin-topbar">
          <div>
            <h1>Content Manager</h1>
            <p>Colors, images, crop controls and bilingual content are persisted locally. Edit shared visuals once, then switch language to manage copy.</p>
          </div>
          <div class="admin-topbar__meta">
            ${renderLanguageTabs(window.adminLanguage)}
            <div class="admin-topbar__actions">
              <button class="admin-secondary-button" type="button" data-download-publish>Download publish JSON</button>
              <button class="admin-primary-button" type="button" data-copy-publish>Copy publish data</button>
            </div>
            <span class="admin-badge">CMS state persisted</span>
            <span class="admin-status" id="save-status">Ready</span>
          </div>
        </header>

        <form id="admin-form" class="admin-form">
          ${sectionMarkup(
            "global",
            "Global",
            "Brand and navigation content for the active language.",
            `
              ${fieldMarkup("Brand", "shared.site.brand", shared.site.brand)}
              ${fieldMarkup("Primary nav", localizedPath(window.adminLanguage, "site.navPrimary"), content.site.navPrimary)}
              ${fieldMarkup("Secondary nav", localizedPath(window.adminLanguage, "site.navSecondary"), content.site.navSecondary)}
              ${fieldMarkup("Logo strip text", localizedPath(window.adminLanguage, "logoStrip.message"), content.logoStrip.message, { type: "textarea", rows: 3, full: true })}
              ${colorFields("shared.logoStrip", shared.logoStrip)}
            `
          )}

          ${sectionMarkup(
            "hero",
            "Hero",
            "Headline, call-to-action and hero image.",
            `
              ${fieldMarkup("Title", localizedPath(window.adminLanguage, "hero.title"), content.hero.title, { type: "textarea", rows: 4, full: true })}
              ${fieldMarkup("Description", localizedPath(window.adminLanguage, "hero.description"), content.hero.description, { type: "textarea", rows: 3, full: true })}
              ${fieldMarkup("Price / support line", localizedPath(window.adminLanguage, "hero.price"), content.hero.price, { full: true })}
              ${fieldMarkup("Button text", localizedPath(window.adminLanguage, "hero.buttonText"), content.hero.buttonText)}
              ${imageFields("shared.hero", shared.hero, "760x390 px")}
              ${colorFields("shared.hero", shared.hero)}
            `
          )}

          <div id="cards">
            ${content.cards
              .map(
                (card, index) =>
                  sectionMarkup(
                    `card-${index + 1}`,
                    `Card ${index + 1}`,
                    "Top bento card content and shared image controls.",
                    `
                      ${fieldMarkup("Label", localizedPath(window.adminLanguage, `cards.${index}.label`), card.label)}
                      ${fieldMarkup("Title", localizedPath(window.adminLanguage, `cards.${index}.title`), card.title)}
                      ${fieldMarkup("Description", localizedPath(window.adminLanguage, `cards.${index}.description`), card.description, { type: "textarea", rows: 3, full: true })}
                      ${fieldMarkup("Support line", localizedPath(window.adminLanguage, `cards.${index}.price`), card.price)}
                      ${fieldMarkup("Button text", localizedPath(window.adminLanguage, `cards.${index}.buttonText`), card.buttonText)}
                      ${imageFields(`shared.cards.${index}`, shared.cards[index], "365x242 px")}
                      ${colorFields(`shared.cards.${index}`, shared.cards[index])}
                    `
                  )
              )
              .join("")}
          </div>

          ${sectionMarkup(
            "logos",
            "Logos / Labels",
            "Text strip shown under the bento cards.",
            content.logos
              .map((logo, index) => fieldMarkup(`Label ${index + 1}`, localizedPath(window.adminLanguage, `logos.${index}`), logo))
              .join("")
          )}

          ${sectionMarkup(
            "spotlight",
            "Spotlight",
            "Main featured service block.",
            `
              ${fieldMarkup("Eyebrow", localizedPath(window.adminLanguage, "spotlight.label"), content.spotlight.label)}
              ${fieldMarkup("Title", localizedPath(window.adminLanguage, "spotlight.title"), content.spotlight.title)}
              ${fieldMarkup("Description", localizedPath(window.adminLanguage, "spotlight.description"), content.spotlight.description, { type: "textarea", rows: 4, full: true })}
              ${fieldMarkup("Primary button", localizedPath(window.adminLanguage, "spotlight.primaryButton"), content.spotlight.primaryButton)}
              ${fieldMarkup("Secondary button", localizedPath(window.adminLanguage, "spotlight.secondaryButton"), content.spotlight.secondaryButton)}
              ${imageFields("shared.spotlight", shared.spotlight, "1114x360 px")}
              ${colorFields("shared.spotlight", shared.spotlight)}
              ${content.spotlight.specs
                .map(
                  (spec, index) => `
                    ${fieldMarkup(`Spec ${index + 1} label`, localizedPath(window.adminLanguage, `spotlight.specs.${index}.label`), spec.label)}
                    ${fieldMarkup(`Spec ${index + 1} value`, localizedPath(window.adminLanguage, `spotlight.specs.${index}.value`), spec.value)}
                  `
                )
                .join("")}
            `
          )}

          <div id="pair">
            ${content.productPair
              .map(
                (item, index) =>
                  sectionMarkup(
                    `pair-${index + 1}`,
                    `Service Pair ${index + 1}`,
                    "Side-by-side service card with shared media controls.",
                    `
                      ${fieldMarkup("Eyebrow", localizedPath(window.adminLanguage, `productPair.${index}.label`), item.label)}
                      ${fieldMarkup("Title", localizedPath(window.adminLanguage, `productPair.${index}.title`), item.title)}
                      ${fieldMarkup("Description", localizedPath(window.adminLanguage, `productPair.${index}.description`), item.description, { type: "textarea", rows: 3, full: true })}
                      ${fieldMarkup("Primary button", localizedPath(window.adminLanguage, `productPair.${index}.primaryButton`), item.primaryButton)}
                      ${fieldMarkup("Secondary button", localizedPath(window.adminLanguage, `productPair.${index}.secondaryButton`), item.secondaryButton)}
                      ${imageFields(`shared.productPair.${index}`, shared.productPair[index], "560x372 px")}
                      ${colorFields(`shared.productPair.${index}`, shared.productPair[index])}
                      ${item.meta
                        .map(
                          (meta, metaIndex) => `
                            ${fieldMarkup(`Meta ${metaIndex + 1} label`, localizedPath(window.adminLanguage, `productPair.${index}.meta.${metaIndex}.label`), meta.label)}
                            ${fieldMarkup(`Meta ${metaIndex + 1} value`, localizedPath(window.adminLanguage, `productPair.${index}.meta.${metaIndex}.value`), meta.value)}
                          `
                        )
                        .join("")}
                    `
                  )
              )
              .join("")}
          </div>

          <div id="testimonials">
            ${content.testimonials
              .map(
                (item, index) =>
                  sectionMarkup(
                    `testimonial-${index + 1}`,
                    `Testimonial ${index + 1}`,
                    "Localized quote text with shared surface colors.",
                    `
                      ${fieldMarkup("Quote", localizedPath(window.adminLanguage, `testimonials.${index}.quote`), item.quote, { type: "textarea", rows: 5, full: true })}
                      ${fieldMarkup("Author", localizedPath(window.adminLanguage, `testimonials.${index}.author`), item.author, { full: true })}
                      ${colorFields(`shared.testimonials.${index}`, shared.testimonials[index])}
                    `
                  )
              )
              .join("")}
          </div>

          ${sectionMarkup(
            "quality",
            "Quality Intro",
            "Section heading for the active language.",
            `
              ${fieldMarkup("Title", localizedPath(window.adminLanguage, "quality.title"), content.quality.title, { type: "textarea", rows: 3, full: true })}
              ${fieldMarkup("Description", localizedPath(window.adminLanguage, "quality.description"), content.quality.description, { type: "textarea", rows: 3, full: true })}
            `
          )}

          ${content.quality.cards
            .map(
              (item, index) =>
                sectionMarkup(
                  `quality-card-${index + 1}`,
                  `Quality Card ${index + 1}`,
                  "Content, image and crop controls.",
                  `
                    ${fieldMarkup("Title", localizedPath(window.adminLanguage, `quality.cards.${index}.title`), item.title)}
                    ${fieldMarkup("Description", localizedPath(window.adminLanguage, `quality.cards.${index}.description`), item.description, { type: "textarea", rows: 4, full: true })}
                    ${fieldMarkup("Link text", localizedPath(window.adminLanguage, `quality.cards.${index}.linkText`), item.linkText)}
                    ${imageFields(`shared.quality.cards.${index}`, shared.quality.cards[index], "365x260 px")}
                    ${colorFields(`shared.quality.cards.${index}`, shared.quality.cards[index])}
                  `
                )
            )
            .join("")}

          <div id="benefits">
            ${content.benefits
              .map(
                (item, index) =>
                  sectionMarkup(
                    `benefit-${index + 1}`,
                    `Benefit ${index + 1}`,
                    "Short support proof block.",
                    `
                      ${fieldMarkup("Title", localizedPath(window.adminLanguage, `benefits.${index}.title`), item.title)}
                      ${fieldMarkup("Description", localizedPath(window.adminLanguage, `benefits.${index}.description`), item.description, { type: "textarea", rows: 3, full: true })}
                      ${colorFields(`shared.benefits.${index}`, shared.benefits[index])}
                    `
                  )
              )
              .join("")}
          </div>

          ${sectionMarkup(
            "cta",
            "CTA",
            "Final conversion block content and media editor.",
            `
              ${fieldMarkup("Title", localizedPath(window.adminLanguage, "cta.title"), content.cta.title, { full: true })}
              ${fieldMarkup("Description", localizedPath(window.adminLanguage, "cta.description"), content.cta.description, { type: "textarea", rows: 3, full: true })}
              ${fieldMarkup("Button text", localizedPath(window.adminLanguage, "cta.buttonText"), content.cta.buttonText)}
              ${imageFields("shared.cta", shared.cta, "480x210 px")}
              ${colorFields("shared.cta", shared.cta)}
            `
          )}

          ${sectionMarkup(
            "footer",
            "Footer",
            "Footer content for the active language plus shared colors.",
            `
              ${fieldMarkup("Tagline", localizedPath(window.adminLanguage, "footer.tagline"), content.footer.tagline, { type: "textarea", rows: 3, full: true })}
              ${fieldMarkup("Copyright", localizedPath(window.adminLanguage, "footer.copyright"), content.footer.copyright)}
              ${colorFields("shared.footer", shared.footer)}
            `
          )}

          ${content.footer.columns
            .map(
              (column, index) =>
                sectionMarkup(
                  `footer-column-${index + 1}`,
                  `Footer Column ${index + 1}`,
                  "Localized footer links.",
                  `
                    ${fieldMarkup("Title", localizedPath(window.adminLanguage, `footer.columns.${index}.title`), column.title)}
                    ${column.links
                      .map((link, linkIndex) =>
                        fieldMarkup(
                          `Link ${linkIndex + 1}`,
                          localizedPath(window.adminLanguage, `footer.columns.${index}.links.${linkIndex}`),
                          link
                        )
                      )
                      .join("")}
                  `
                )
            )
            .join("")}

          ${sectionMarkup(
            "theme",
            "Theme",
            "Global border, button and page tokens.",
            `
              ${fieldMarkup("Page background", "theme.pageBackground", window.themeData.pageBackground, { type: "color" })}
              ${fieldMarkup("Ink", "theme.ink", window.themeData.ink, { type: "color" })}
              ${fieldMarkup("Muted text", "theme.muted", window.themeData.muted, { type: "color" })}
              ${fieldMarkup("Border", "theme.border", window.themeData.border, { type: "color" })}
              ${fieldMarkup("Primary button bg", "theme.buttonBackground", window.themeData.buttonBackground, { type: "color" })}
              ${fieldMarkup("Primary button text", "theme.buttonText", window.themeData.buttonText, { type: "color" })}
              ${fieldMarkup("Secondary button bg", "theme.secondaryButtonBackground", window.themeData.secondaryButtonBackground, { type: "color" })}
              ${fieldMarkup("Secondary button text", "theme.secondaryButtonText", window.themeData.secondaryButtonText, { type: "color" })}
            `
          )}
        </form>
      </main>
    </div>
  `;

  bindAdminEvents();
}

function bindAdminEvents() {
  const form = document.getElementById("admin-form");
  const status = document.getElementById("save-status");
  const languageButtons = document.querySelectorAll("[data-admin-language]");
  const copyPublishButton = document.querySelector("[data-copy-publish]");
  const downloadPublishButton = document.querySelector("[data-download-publish]");

  function persistAll(label) {
    window.cmsData = window.StorefrontCMS.saveCmsData(window.cmsData);
    window.themeData = window.StorefrontCMS.saveThemeData(window.themeData);
    window.StorefrontCMS.applyTheme(window.themeData);
    window.StorefrontCMS.applyContentStyles(window.cmsData.shared);

    status.textContent = `${label} saved at ${new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    })}`;
  }

  function buildPublishJson() {
    return JSON.stringify(
      {
        cmsData: window.cmsData,
        themeData: window.themeData,
        languagePreference: window.StorefrontCMS.loadLanguagePreference()
      },
      null,
      2
    );
  }

  async function copyPublishData() {
    persistAll("Current state");

    try {
      await navigator.clipboard.writeText(buildPublishJson());
      status.textContent = "Publish data copied";
    } catch (error) {
      status.textContent = "Clipboard failed, use download";
    }
  }

  function downloadPublishData() {
    persistAll("Current state");

    const blob = new Blob([buildPublishJson()], { type: "application/json" });
    const link = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);
    link.href = URL.createObjectURL(blob);
    link.download = `northstack-publish-data-${date}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
    status.textContent = "Publish JSON downloaded";
  }

  function syncRangeValue(target) {
    const wrapper = target.closest(".admin-range");
    const valueNode = wrapper?.querySelector(".admin-range__value");

    if (valueNode) {
      valueNode.textContent = `${target.value}${target.dataset.suffix || ""}`;
    }
  }

  function handleFieldUpdate(event) {
    const target = event.target;

    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) {
      return;
    }

    const nextValue = target.type === "range" ? Number(target.value) : target.value;

    if (target.name.startsWith("theme.")) {
      setValueByPath(window.themeData, target.name.replace(/^theme\./, ""), nextValue);
      window.StorefrontCMS.applyTheme(window.themeData);
    } else {
      setValueByPath(window.cmsData, target.name, nextValue);
      window.StorefrontCMS.applyContentStyles(window.cmsData.shared);
    }

    if (target.type === "range") {
      syncRangeValue(target);
    }

    status.textContent = "Unsaved changes";
  }

  form.addEventListener("input", handleFieldUpdate);
  form.addEventListener("change", handleFieldUpdate);

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      window.adminLanguage = window.StorefrontCMS.saveLanguagePreference(
        button.getAttribute("data-admin-language")
      );
      renderAdminPage();
    });
  });

  copyPublishButton?.addEventListener("click", () => {
    copyPublishData();
  });

  downloadPublishButton?.addEventListener("click", () => {
    downloadPublishData();
  });

  form.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const saveButton = target.closest("[data-save-section]");

    if (!saveButton) {
      return;
    }

    persistAll(saveButton.getAttribute("data-save-label") || "Section");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    persistAll("All changes");
  });
}

document.addEventListener("DOMContentLoaded", renderAdminPage);
