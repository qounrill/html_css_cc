/* ==========================================================================
   Main Interactivity — Mengenal 6 Bahasa Pemrograman
   ========================================================================== */

(function () {
  "use strict";

  const data = window.MATERI_CONTENT;
  if (!data) return;

  const state = {
    selectedLanguage: "all",
    tableQuery: "",
    glossaryQuery: "",
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* 1. Sticky Header Border & Mobile Drawer */
  const siteHeader = document.getElementById("siteHeader");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  window.addEventListener(
    "scroll",
    () => {
      if (!siteHeader) return;
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 10);
    },
    { passive: true }
  );

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const next = !mobileDrawer.classList.contains("is-open");
      mobileDrawer.classList.toggle("is-open", next);
      mobileMenuBtn.setAttribute("aria-expanded", String(next));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        mobileDrawer.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.focus();
      }
    });
  }

  /* 2. Curved Hero Panoramic Gallery */
  const galleryStage = document.getElementById("curvedGalleryStage");


function renderCurvedGallery() {
    if (!galleryStage) return;

    const logos = {
        cpp: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
        python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        javascript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        php: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
        csharp: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg"
    };

    const ghostLeft = `
        <div class="gallery-card gallery-card--ghost-left"
             aria-hidden="true"></div>
    `;

    const ghostRight = `
        <div class="gallery-card gallery-card--ghost-right"
             aria-hidden="true"></div>
    `;

    const cardsMarkup = data.languages
        .map((lang) => `
            <button
                type="button"
                class="gallery-card"
                data-pos="${lang.pos}"
                data-lang-id="${lang.id}"
                aria-label="Lihat materi ${escapeHtml(lang.name)}"
            >
                <span class="gallery-card__badge">
                    ${escapeHtml(lang.letter)}. ${escapeHtml(lang.shortBadge)}
                </span>

                <div class="gallery-card__logo-wrap">
                    <img
                        class="gallery-card__logo"
                        src="${logos[lang.id]}"
                        alt="Logo ${escapeHtml(lang.name)}"
                        loading="lazy"
                    >
                </div>

                <span class="gallery-card__footer">
                    <span class="gallery-card__name">
                        ${escapeHtml(lang.name)}
                    </span>

                    <span class="gallery-card__role">
                        ${escapeHtml(lang.roleSummary)}
                    </span>
                </span>
            </button>
        `)
        .join("");

    galleryStage.innerHTML = ghostLeft + cardsMarkup + ghostRight;

    galleryStage.querySelectorAll("[data-lang-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const langId = btn.getAttribute("data-lang-id");
            selectLanguage(langId, true);
        });
    });
}


  /* 3. Explorer 6 Bahasa Pemrograman */
  const filterBar = document.getElementById("langFilterBar");
  const languagesGrid = document.getElementById("languagesGrid");

  function renderFilterBar() {
    if (!filterBar) return;
    const pills = [
      { id: "all", label: "Semua" },
      ...data.languages.map((l) => ({ id: l.id, label: l.name })),
    ];

    filterBar.innerHTML = pills
      .map(
        (p) => `
      <button
        type="button"
        class="filter-pill ${state.selectedLanguage === p.id ? "is-active" : ""}"
        data-filter-lang="${p.id}"
        aria-pressed="${state.selectedLanguage === p.id}"
      >
        ${escapeHtml(p.label)}
      </button>
    `
      )
      .join("");

    filterBar.querySelectorAll("[data-filter-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectLanguage(btn.getAttribute("data-filter-lang"), false);
      });
    });
  }

  function renderLanguageCards() {
    if (!languagesGrid) return;

    const visibleLanguages =
      state.selectedLanguage === "all"
        ? data.languages
        : data.languages.filter((l) => l.id === state.selectedLanguage);

    languagesGrid.classList.toggle("is-single", visibleLanguages.length === 1);

    languagesGrid.innerHTML = visibleLanguages
      .map(
        (lang) => `
      <article class="lang-card" id="lang-${lang.id}">
        <div class="lang-card__head">
          <div class="lang-card__identity">
            <span class="lang-card__swatch" style="background-color: ${lang.swatchColor};">${escapeHtml(lang.shortBadge)}</span>
            <div>
              <div class="lang-card__letter">Bagian 3.${escapeHtml(lang.letter)}</div>
              <h3 class="lang-card__name">${escapeHtml(lang.name)}</h3>
            </div>
          </div>
          <span class="bento-chip">${escapeHtml(lang.roleSummary)}</span>
        </div>

        <p class="lang-card__definition"><strong>Pengertian:</strong> ${escapeHtml(lang.definition)}</p>

        <div class="lang-columns">
          <div class="lang-subbox">
            <h4 class="lang-subbox__label">Karakteristik</h4>
            <ul class="lang-list">
              ${lang.characteristics.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
            </ul>
          </div>
          <div class="lang-subbox">
            <h4 class="lang-subbox__label">Kegunaan</h4>
            <ul class="lang-list">
              ${lang.uses.map((u) => `<li>${escapeHtml(u)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="code-box">
          <div class="code-box__bar">
            <span>Contoh kode (${escapeHtml(lang.codeLang)})</span>
            <button type="button" class="copy-code-btn" data-copy-id="${lang.id}">Salin kode</button>
          </div>
          <pre><code>${escapeHtml(lang.code)}</code></pre>
        </div>

        <div class="pros-cons-grid">
          <div class="pros-box">
            <h4 class="lang-subbox__label">Kelebihan</h4>
            <p>${escapeHtml(lang.pros)}</p>
          </div>
          <div class="cons-box">
            <h4 class="lang-subbox__label">Kekurangan</h4>
            <p>${escapeHtml(lang.cons)}</p>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    languagesGrid.querySelectorAll("[data-copy-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const lang = data.languages.find((l) => l.id === btn.getAttribute("data-copy-id"));
        if (!lang) return;
        try {
          await navigator.clipboard.writeText(lang.code);
          btn.textContent = "Tersalin";
          setTimeout(() => {
            btn.textContent = "Salin kode";
          }, 1600);
        } catch (_err) {
          btn.textContent = "Salin manual";
        }
      });
    });
  }

  function selectLanguage(langId, shouldScroll) {
    state.selectedLanguage = langId || "all";
    renderFilterBar();
    renderLanguageCards();

    if (shouldScroll) {
      const target = document.getElementById("bahasa-explorer") || document.getElementById("bahasa");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  /* 4. Comparison Table */
  const tableSearchInput = document.getElementById("tableSearchInput");
  const comparisonBody = document.getElementById("comparisonBody");
  const tableEmptyState = document.getElementById("tableEmptyState");

  function renderComparisonTable() {
    if (!comparisonBody) return;
    const q = state.tableQuery.trim().toLowerCase();
    const rows = data.languages.filter((lang) => {
      if (!q) return true;
      return (
        lang.name.toLowerCase().includes(q) ||
        lang.comparisonUsage.toLowerCase().includes(q) ||
        lang.comparisonTech.toLowerCase().includes(q)
      );
    });

    if (rows.length === 0) {
      comparisonBody.innerHTML = "";
      if (tableEmptyState) tableEmptyState.hidden = false;
      return;
    }

    if (tableEmptyState) tableEmptyState.hidden = true;
    comparisonBody.innerHTML = rows
      .map(
        (lang) => `
      <tr>
        <td class="comparison-table__lang">${escapeHtml(lang.name)}</td>
        <td>${escapeHtml(lang.comparisonUsage)}</td>
        <td>${escapeHtml(lang.comparisonTech)}</td>
      </tr>
    `
      )
      .join("");
  }

  if (tableSearchInput) {
    tableSearchInput.addEventListener("input", (event) => {
      state.tableQuery = event.target.value;
      renderComparisonTable();
    });
  }

  /* 5. Guide Recommendations */
  const guideGrid = document.getElementById("guideGrid");

  function renderGuideGrid() {
    if (!guideGrid) return;
    guideGrid.innerHTML = data.recommendations
      .map(
        (item) => `
      <article class="guide-card">
        <p class="guide-card__goal">${escapeHtml(item.goal)}</p>
        <span class="guide-card__rec">${escapeHtml(item.recommendation)}</span>
      </article>
    `
      )
      .join("");
  }

  /* 6. Glossary */
  const glossarySearchInput = document.getElementById("glossarySearchInput");
  const glossaryGrid = document.getElementById("glossaryGrid");
  const glossaryEmptyState = document.getElementById("glossaryEmptyState");

  function renderGlossary() {
    if (!glossaryGrid) return;
    const q = state.glossaryQuery.trim().toLowerCase();
    const items = data.glossary.filter((item) => {
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
      );
    });

    if (items.length === 0) {
      glossaryGrid.innerHTML = "";
      if (glossaryEmptyState) glossaryEmptyState.hidden = false;
      return;
    }

    if (glossaryEmptyState) glossaryEmptyState.hidden = true;
    glossaryGrid.innerHTML = items
      .map(
        (item) => `
      <article class="glossary-card">
        <h3 class="glossary-card__term">${escapeHtml(item.term)}</h3>
        <p class="glossary-card__def">${escapeHtml(item.definition)}</p>
      </article>
    `
      )
      .join("");
  }

  if (glossarySearchInput) {
    glossarySearchInput.addEventListener("input", (event) => {
      state.glossaryQuery = event.target.value;
      renderGlossary();
    });
  }

  /* Initialize */
  renderCurvedGallery();
  renderFilterBar();
  renderLanguageCards();
  renderComparisonTable();
  renderGuideGrid();
  renderGlossary();
})();
