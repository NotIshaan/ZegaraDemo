(function () {
  "use strict";

  const VALID_LANGS = new Set(["en", "ar"]);
  const SITE_CONFIG = {
    phoneDisplay: "+971 4 000 0000",
    phoneHref: "tel:+97140000000",
    whatsappNumber: "971500000000",
    email: "info@zegara.com",
    linkedin: "https://www.linkedin.com",
    instagram: "https://www.instagram.com",
    x: "https://x.com"
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang && VALID_LANGS.has(paramLang)) {
      return paramLang;
    }
    try {
      const saved = window.localStorage.getItem("zegara_lang");
      if (saved && VALID_LANGS.has(saved)) {
        return saved;
      }
    } catch (_) {
      // Ignore storage errors
    }
    return "en";
  }

  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function getWhatsAppUrl(message) {
    const text = encodeURIComponent(message || "Hello ZEGARA team, I would like to discuss a real estate inquiry in Dubai.");
    return "https://wa.me/" + SITE_CONFIG.whatsappNumber + "?text=" + text;
  }

  function renderHeader(currentPage, lang) {
    const host = document.getElementById("site-header");
    if (!host) return;

    const dict = window.ZEGARA_I18N[lang];
    const navItems = [
      { id: "home", href: "index.html", label: dict.nav.home },
      { id: "about", href: "about.html", label: dict.nav.about },
      { id: "services", href: "services.html", label: dict.nav.services },
      { id: "why", href: "why-zegara.html", label: dict.nav.why },
      { id: "contact", href: "contact.html", label: dict.nav.contact }
    ];

    const linksHtml = navItems
      .map((item) => {
        const current = item.id === currentPage ? ' aria-current="page"' : "";
        return `<a class="site-nav__link" href="${escapeHtml(item.href)}?lang=${escapeHtml(lang)}"${current}>${escapeHtml(item.label)}</a>`;
      })
      .join("");

    const mobileLinksHtml = navItems
      .map((item) => {
        const current = item.id === currentPage ? ' aria-current="page"' : "";
        return `<a class="mobile-nav__link" href="${escapeHtml(item.href)}?lang=${escapeHtml(lang)}"${current}>${escapeHtml(item.label)}</a>`;
      })
      .join("");

    host.innerHTML = `
      <a class="skip-link" href="#main-content">${escapeHtml(dict.nav.skip)}</a>
      <header class="site-header">
        <div class="container site-header__inner">
          <a class="brand-link" href="index.html?lang=${escapeHtml(lang)}" aria-label="ZEGARA">
            <svg class="brand-mark" viewBox="0 0 36 36" width="38" height="38" aria-hidden="true">
              <rect x="1" y="1" width="34" height="34" fill="none" stroke="#C5A467" stroke-width="1.5" />
              <path d="M10 11h16L10 25h16" fill="none" stroke="#C5A467" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" />
            </svg>
            <span class="brand-wordmark">ZEGARA</span>
          </a>

          <nav class="site-nav" aria-label="Primary">
            ${linksHtml}
          </nav>

          <div class="header-actions">
            <a class="btn btn--gold btn--sm header-cta" href="contact.html?lang=${escapeHtml(lang)}">${escapeHtml(dict.nav.headerCta)}</a>
            <button type="button" class="lang-switch" id="lang-toggle-btn">${escapeHtml(dict.nav.langToggle)}</button>
            <button type="button" class="menu-toggle" id="mobile-menu-open" aria-label="${escapeHtml(dict.nav.openMenu)}" aria-controls="mobile-nav-dialog">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
                <path d="M3 5h14M3 10h14M3 15h14" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <dialog class="mobile-dialog" id="mobile-nav-dialog" aria-label="Navigation">
        <div class="mobile-dialog__header">
          <span class="brand-wordmark">ZEGARA</span>
          <button type="button" class="mobile-dialog__close" id="mobile-menu-close" aria-label="${escapeHtml(dict.nav.closeMenu)}">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" />
            </svg>
          </button>
        </div>
        <nav class="mobile-nav" aria-label="Mobile">
          ${mobileLinksHtml}
        </nav>
        <div class="btn-group">
          <a class="btn btn--gold" href="${escapeHtml(getWhatsAppUrl())}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.home.ctaWhatsapp)}</a>
          <a class="btn btn--outline-gold" href="${escapeHtml(SITE_CONFIG.phoneHref)}">${escapeHtml(SITE_CONFIG.phoneDisplay)}</a>
        </div>
      </dialog>
    `;

    const langBtn = document.getElementById("lang-toggle-btn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const nextLang = lang === "en" ? "ar" : "en";
        setLanguage(nextLang);
      });
    }

    const dialog = document.getElementById("mobile-nav-dialog");
    const openBtn = document.getElementById("mobile-menu-open");
    const closeBtn = document.getElementById("mobile-menu-close");
    if (dialog && openBtn && closeBtn) {
      openBtn.addEventListener("click", () => dialog.showModal());
      closeBtn.addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
          dialog.close();
        }
      });
    }
  }

  function renderFooter(lang) {
    const host = document.getElementById("site-footer");
    if (!host) return;

    const dict = window.ZEGARA_I18N[lang];
    const year = new Date().getFullYear();

    host.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a class="brand-link" href="index.html?lang=${escapeHtml(lang)}" aria-label="ZEGARA">
                <svg class="brand-mark" viewBox="0 0 36 36" width="38" height="38" aria-hidden="true">
                  <rect x="1" y="1" width="34" height="34" fill="none" stroke="#C5A467" stroke-width="1.5" />
                  <path d="M10 11h16L10 25h16" fill="none" stroke="#C5A467" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" />
                </svg>
                <span class="brand-wordmark">ZEGARA</span>
              </a>
              <p style="margin-top: 16px; max-width: 34ch;">${escapeHtml(dict.footer.tagline)}</p>
            </div>

            <div>
              <h3 class="footer-heading">${escapeHtml(dict.footer.pagesHeading)}</h3>
              <ul class="footer-links">
                <li><a href="index.html?lang=${escapeHtml(lang)}">${escapeHtml(dict.nav.home)}</a></li>
                <li><a href="about.html?lang=${escapeHtml(lang)}">${escapeHtml(dict.nav.about)}</a></li>
                <li><a href="why-zegara.html?lang=${escapeHtml(lang)}">${escapeHtml(dict.nav.why)}</a></li>
                <li><a href="contact.html?lang=${escapeHtml(lang)}">${escapeHtml(dict.nav.contact)}</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">${escapeHtml(dict.footer.servicesHeading)}</h3>
              <ul class="footer-links">
                <li><a href="services.html?lang=${escapeHtml(lang)}">${escapeHtml(dict.home.tabSales)}</a></li>
                <li><a href="services.html?lang=${escapeHtml(lang)}">${escapeHtml(dict.home.tabBuy)}</a></li>
                <li><a href="services.html?lang=${escapeHtml(lang)}">${escapeHtml(dict.home.tabLease)}</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">${escapeHtml(dict.footer.contactHeading)}</h3>
              <ul class="footer-links">
                <li><a href="${escapeHtml(SITE_CONFIG.phoneHref)}">${escapeHtml(SITE_CONFIG.phoneDisplay)}</a></li>
                <li><a href="mailto:${escapeHtml(SITE_CONFIG.email)}">${escapeHtml(SITE_CONFIG.email)}</a></li>
                <li><a href="${escapeHtml(getWhatsAppUrl())}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.contact.whatsappValue)}</a></li>
                <li>${escapeHtml(dict.contact.addressValue)}</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; ${year} ${escapeHtml(dict.footer.copyright)}</p>
            <div style="display: flex; gap: 20px;">
              <a href="${escapeHtml(SITE_CONFIG.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="${escapeHtml(SITE_CONFIG.instagram)}" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="${escapeHtml(SITE_CONFIG.x)}" target="_blank" rel="noopener noreferrer">X</a>
            </div>
          </div>
        </div>
      </footer>
      <a class="whatsapp-float" href="${escapeHtml(getWhatsAppUrl())}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(dict.contact.whatsappValue)}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span>${escapeHtml(dict.footer.whatsappFloat)}</span>
      </a>
    `;
  }

  function applyTranslations(lang) {
    const dict = window.ZEGARA_I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    const page = document.body.dataset.page || "home";
    const metaMap = {
      home: [dict.meta.homeTitle, dict.meta.homeDesc],
      about: [dict.meta.aboutTitle, dict.meta.aboutDesc],
      services: [dict.meta.servicesTitle, dict.meta.servicesDesc],
      why: [dict.meta.whyTitle, dict.meta.whyDesc],
      contact: [dict.meta.contactTitle, dict.meta.contactDesc]
    };

    if (metaMap[page]) {
      document.title = metaMap[page][0];
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute("content", metaMap[page][1]);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNestedValue(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-lang-link]").forEach((anchor) => {
      const baseHref = anchor.getAttribute("data-lang-link");
      if (baseHref) {
        anchor.setAttribute("href", baseHref + "?lang=" + encodeURIComponent(lang));
      }
    });

    document.querySelectorAll("[data-wa-link]").forEach((anchor) => {
      const msg = lang === "ar"
        ? "مرحبا فريق زيغارا، أرغب في الاستفسار عن خدماتكم العقارية في دبي."
        : "Hello ZEGARA team, I would like to discuss a real estate inquiry in Dubai.";
      anchor.setAttribute("href", getWhatsAppUrl(msg));
    });

    renderHeader(page, lang);
    renderFooter(lang);
  }

  function setLanguage(lang) {
    if (!VALID_LANGS.has(lang)) return;
    try {
      window.localStorage.setItem("zegara_lang", lang);
    } catch (_) {
      // Ignore storage errors
    }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.toString());
    applyTranslations(lang);
  }

  function initMandateTabs() {
    const tabs = document.querySelectorAll("[data-mandate-tab]");
    const panels = document.querySelectorAll("[data-mandate-panel]");
    if (!tabs.length || !panels.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-mandate-tab");
        tabs.forEach((t) => {
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        panels.forEach((panel) => {
          panel.hidden = panel.getAttribute("data-mandate-panel") !== target;
        });
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-inquiry-form");
    const dialog = document.getElementById("inquiry-dialog");
    if (!form || !dialog) return;

    const closeBtn = document.getElementById("dialog-close-btn");
    const emailBtn = document.getElementById("dialog-email-btn");
    const waBtn = document.getElementById("dialog-wa-btn");

    if (closeBtn) {
      closeBtn.addEventListener("click", () => dialog.close());
    }

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const service = String(data.get("service") || "").trim();
      const message = String(data.get("message") || "").trim();

      const summary = [
        "Name: " + name,
        "Email: " + email,
        "Phone: " + phone,
        "Service: " + service,
        "Message: " + message
      ].join("\n");

      if (emailBtn) {
        const subject = encodeURIComponent("ZEGARA Inquiry: " + service);
        const body = encodeURIComponent(summary);
        emailBtn.setAttribute("href", "mailto:" + SITE_CONFIG.email + "?subject=" + subject + "&body=" + body);
      }

      if (waBtn) {
        waBtn.setAttribute("href", getWhatsAppUrl(summary));
      }

      dialog.showModal();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const lang = getInitialLang();
    applyTranslations(lang);
    initMandateTabs();
    initContactForm();
  });
})();
