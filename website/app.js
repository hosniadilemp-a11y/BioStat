/* ==========================================================================
   Cours de Biostatistiques Appliquées - Master 2 Biochimie (UMBB)
   Logique Applicative & Interactions Bilingues (Dr. Sarra BENMOUMOU-HOSNI)
   ========================================================================== */

let activeOsKey = "windows";
let openFigureIndex = null;

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNavigation();
  initSyllabusCardLangSwitches();
  initDownloadsFilter();
  initOsGuide();
  initFiguresGallery();
  initSmoothScroll();

  window.addEventListener("biostat:langchange", () => {
    renderOsSteps(activeOsKey);
    renderFiguresGallery();
    syncSyllabusCardLangPills();
    if (openFigureIndex !== null) {
      openFigureModal(openFigureIndex);
    }
  });
});

function getPack() {
  return typeof window.getI18nPack === "function" ? window.getI18nPack() : null;
}

function getLang() {
  return typeof window.getCurrentLang === "function" ? window.getCurrentLang() : "fr";
}

// --------------------------------------------------------------------------
// 1. Thème Clair par Défaut & Bascule
// --------------------------------------------------------------------------
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggleBtn");
  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem("bio_theme") || "light";
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  toggleBtn.addEventListener("click", () => {
    const activeTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = activeTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("bio_theme", newTheme);
    updateThemeIcon(newTheme);
    const pack = getPack();
    const msg = pack
      ? (newTheme === "dark" ? pack.ui.toastThemeDark : pack.ui.toastThemeLight)
      : `Mode ${newTheme === "dark" ? "Sombre" : "Clair"} activé`;
    showToast(msg);
  });
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById("themeToggleBtn");
  if (!toggleBtn) return;
  toggleBtn.innerHTML = theme === "dark" ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// --------------------------------------------------------------------------
// 2. Navigation Mobile & Menu Hamburger
// --------------------------------------------------------------------------
function initMobileNavigation() {
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileNavDrawer");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (!mobileBtn || !mobileDrawer) return;

  mobileBtn.addEventListener("click", () => {
    mobileDrawer.classList.toggle("open");
    const isOpen = mobileDrawer.classList.contains("open");
    mobileBtn.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

// --------------------------------------------------------------------------
// 2b. Sélecteur FR / EN par Carte du Syllabus
// --------------------------------------------------------------------------
function initSyllabusCardLangSwitches() {
  document.querySelectorAll(".chapter-card").forEach(card => {
    const pills = card.querySelectorAll(".chapter-lang-pill");
    pills.forEach(pill => {
      pill.addEventListener("click", () => {
        const chosen = pill.getAttribute("data-card-lang");
        pills.forEach(p => p.classList.toggle("active", p === pill));
        card.querySelectorAll(".btn-micro[data-href-fr][data-href-en]").forEach(btn => {
          btn.setAttribute("href", btn.getAttribute(chosen === "en" ? "data-href-en" : "data-href-fr"));
        });
      });
    });
  });
  syncSyllabusCardLangPills();
}

function syncSyllabusCardLangPills() {
  const lang = getLang();
  document.querySelectorAll(".chapter-card").forEach(card => {
    const pills = card.querySelectorAll(".chapter-lang-pill");
    pills.forEach(p => p.classList.toggle("active", p.getAttribute("data-card-lang") === lang));
  });
}

// --------------------------------------------------------------------------
// 3. Hub Central de Téléchargement, Filtres Catégories & Langue FR/EN
// --------------------------------------------------------------------------
function initDownloadsFilter() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const langBtns = document.querySelectorAll(".dl-lang-btn");
  const searchInput = document.getElementById("downloadSearch");
  const downloadsGrid = document.getElementById("downloadsGrid");
  const cards = document.querySelectorAll(".download-card");

  let activeCategory = "all";
  let activeDlLang = "both";
  let searchQuery = "";

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-filter");
      filterCards();
    });
  });

  langBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      langBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeDlLang = btn.getAttribute("data-dl-lang") || "both";
      applyDownloadLanguageFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterCards();
    });
  }

  function applyDownloadLanguageFilter() {
    if (downloadsGrid) {
      downloadsGrid.classList.toggle("single-lang-mode", activeDlLang !== "both");
    }
    document.querySelectorAll(".dl-action-btn[data-file-lang]").forEach(btn => {
      const fLang = btn.getAttribute("data-file-lang");
      if (activeDlLang === "both" || fLang === "both" || fLang === activeDlLang) {
        btn.classList.remove("is-hidden-lang");
      } else {
        btn.classList.add("is-hidden-lang");
      }
    });
  }

  function filterCards() {
    cards.forEach(card => {
      const cardCategory = card.getAttribute("data-category");
      const cardText = card.textContent.toLowerCase();

      const matchesCategory = (activeCategory === "all" || cardCategory === activeCategory);
      const matchesSearch = (searchQuery === "" || cardText.includes(searchQuery));

      card.style.display = (matchesCategory && matchesSearch) ? "flex" : "none";
    });
  }

  applyDownloadLanguageFilter();
}

// --------------------------------------------------------------------------
// 4. Guide des TP & Sélecteur d'OS
// --------------------------------------------------------------------------
function initOsGuide() {
  const osBtns = document.querySelectorAll(".os-btn");

  osBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      osBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeOsKey = btn.getAttribute("data-os") || "windows";
      renderOsSteps(activeOsKey);
    });
  });

  renderOsSteps(activeOsKey);
}

function renderOsSteps(os) {
  const stepsContainer = document.getElementById("guideStepsContainer");
  if (!stepsContainer) return;
  const pack = getPack();
  if (!pack || !pack.osGuide) return;
  const steps = pack.osGuide[os] || pack.osGuide.windows;
  const copyLabel = pack.ui.copyBtn || '<i class="fas fa-copy"></i> Copier';

  stepsContainer.innerHTML = steps.map(s => `
    <div class="step-item">
      <div class="step-badge">${s.step}</div>
      <div class="step-content">
        <h4>${s.title}</h4>
        <p>${s.desc}</p>
        <div class="terminal-box">
          <code>${s.cmd}</code>
          <button class="terminal-copy-btn" onclick="copyToClipboard('${escapeJsString(s.cmd)}')">
            ${copyLabel}
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

function escapeJsString(str) {
  return str.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, '\\"');
}

// --------------------------------------------------------------------------
// 5. Galerie Scientifique des Figures HD & Modale KaTeX
// --------------------------------------------------------------------------
function initFiguresGallery() {
  const modal = document.getElementById("figureModal");
  const closeBtn = document.getElementById("modalCloseBtn");

  renderFiguresGallery();

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

function renderFiguresGallery() {
  const galleryGrid = document.getElementById("galleryGrid");
  if (!galleryGrid) return;
  const pack = getPack();
  if (!pack || !pack.figures) return;
  const hintHtml = pack.ui.galClickHint || '<i class="fas fa-info-circle"></i> Voir formule mathématique & interprétation';

  galleryGrid.innerHTML = pack.figures.map((fig, idx) => `
    <div class="figure-card" onclick="openFigureModal(${idx})">
      <div class="figure-img-container">
        <img src="${fig.img}" alt="${fig.title}" loading="lazy">
        <div class="figure-zoom-overlay">
          <i class="fas fa-search-plus"></i>
        </div>
      </div>
      <div class="figure-body">
        <div class="figure-chapter">${fig.chapter}</div>
        <h4>${fig.title}</h4>
        <p>${fig.context}</p>
        <div class="figure-click-hint">
          ${hintHtml}
        </div>
      </div>
    </div>
  `).join("");
}

function openFigureModal(index) {
  const pack = getPack();
  if (!pack || !pack.figures) return;
  const fig = pack.figures[index];
  if (!fig) return;

  openFigureIndex = index;
  const modal = document.getElementById("figureModal");
  document.getElementById("modalImg").src = fig.img;
  document.getElementById("modalImg").alt = fig.title;
  document.getElementById("modalChapter").textContent = fig.chapter;
  document.getElementById("modalTitle").textContent = fig.title;
  document.getElementById("modalMethod").textContent = fig.method;
  document.getElementById("modalContext").textContent = fig.context;
  document.getElementById("modalInterpretation").textContent = fig.interpretation;

  const formulaContainer = document.getElementById("modalFormula");
  if (formulaContainer) {
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(fig.formula, formulaContainer, {
          displayMode: true,
          throwOnError: false
        });
      } catch (err) {
        console.error("Erreur KaTeX:", err);
        formulaContainer.textContent = fig.formula;
      }
    } else {
      formulaContainer.textContent = fig.formula;
    }
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("figureModal");
  if (!modal) return;
  openFigureIndex = null;
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// --------------------------------------------------------------------------
// 6. Copie Presse-Papier & Notifications Toast
// --------------------------------------------------------------------------
function copyToClipboard(text) {
  const pack = getPack();
  navigator.clipboard.writeText(text).then(() => {
    showToast(pack ? pack.ui.toastCopyOk : "Commande copiée dans le presse-papier !");
  }).catch(() => {
    showToast(pack ? pack.ui.toastCopyErr : "Impossible de copier automatiquement.");
  });
}

function showToast(message) {
  let toast = document.getElementById("siteToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "siteToast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}
window.showToast = showToast;

// --------------------------------------------------------------------------
// 7. Défilement Fluide Navigation & Indicateur de Section Active
// --------------------------------------------------------------------------
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  const sections = document.querySelectorAll("section[id], header[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let currentId = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  }, { passive: true });
}

// ==========================================================================
// Rendu Typographique Mathématique Global KaTeX (Auto-Render)
// ==========================================================================
window.renderAllLatex = function(element) {
  if (typeof window.renderMathInElement === "function") {
    try {
      window.renderMathInElement(element || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
        throwOnError: false
      });
    } catch (err) {
      console.warn("KaTeX render error:", err);
    }
  }
};

function initKatexAutoRender() {
  function tryRender() {
    window.renderAllLatex(document.body);
  }

  tryRender();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", tryRender);
  }
  window.addEventListener("load", tryRender);
}

initKatexAutoRender();
