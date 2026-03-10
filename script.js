/* ============================================
   ANTONIO MARCOS — PORTFOLIO
   JavaScript: Animations & Interactions
   ============================================ */

// Apply saved theme and language BEFORE DOMContentLoaded to avoid flash
(function () {
  // Theme
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  // Language
  const savedLang = localStorage.getItem("language");
  const browserLang = navigator.language.startsWith("pt") ? "pt" : "en";
  const defaultLang = savedLang || browserLang;
  document.documentElement.setAttribute("lang", defaultLang);
})();

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons
  lucide.createIcons();

  // ---- Theme Toggle ----
  initThemeToggle();

  // ---- Language Toggle ----
  initLanguageToggle();

  // ---- Typing Animation ----
  initTypingAnimation();

  // ---- Scroll Effects ----
  initScrollEffects();

  // ---- Mobile Navigation ----
  initMobileNav();

  // ---- Scroll Reveal ----
  initScrollReveal();
});

/* ---------- Theme Toggle (Dark/Light) ---------- */
function initThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.getAttribute("data-theme") === "dark";

    if (isDark) {
      html.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    } else {
      html.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  });

  // Also listen for OS theme changes
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!localStorage.getItem("theme")) {
        if (e.matches) {
          document.documentElement.setAttribute("data-theme", "dark");
        } else {
          document.documentElement.removeAttribute("data-theme");
        }
      }
    });
}

/* ---------- Language Toggle ---------- */
function initLanguageToggle() {
  const toggle = document.getElementById("langToggle");
  if (!toggle) return;

  const currentLang = document.documentElement.getAttribute("lang") || "en";
  updateLanguageElements(currentLang);

  toggle.addEventListener("click", () => {
    const isEn = document.documentElement.getAttribute("lang") === "en";
    const newLang = isEn ? "pt" : "en";

    document.documentElement.setAttribute("lang", newLang);
    localStorage.setItem("language", newLang);
    updateLanguageElements(newLang);

    // Restart typing animation explicitly
    const el = document.getElementById("typingText");
    if (el) el.textContent = "";
  });
}

function updateLanguageElements(lang) {
  // Update toggle button text
  const toggleText = document.querySelector(".lang-text");
  if (toggleText) {
    toggleText.textContent = lang === "en" ? "🇺🇸" : "🇧🇷";
  }

  // Update text contents
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      // Use innerHTML to parse any <strong> or <br> tags
      el.innerHTML = translations[lang][key];
    }
  });

  // Update placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute("placeholder", translations[lang][key]);
    }
  });
}

/* ---------- Typing Animation ---------- */
function initTypingAnimation() {
  const el = document.getElementById("typingText");
  if (!el) return;

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeDelay = 100;

  function type() {
    const currentLang = document.documentElement.getAttribute("lang") || "en";
    const titles = [
      translations[currentLang]["typing.0"],
      translations[currentLang]["typing.1"],
      translations[currentLang]["typing.2"],
      translations[currentLang]["typing.3"],
      translations[currentLang]["typing.4"],
    ];

    const currentTitle = titles[titleIndex] || "";

    if (isDeleting) {
      el.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typeDelay = 50;
    } else {
      el.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typeDelay = 100;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      typeDelay = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typeDelay = 400; // Pause before new word
    }

    setTimeout(type, typeDelay);
  }

  // Start after a short delay
  setTimeout(type, 800);
}

/* ---------- Scroll Effects (Navbar) ---------- */
function initScrollEffects() {
  const navbar = document.getElementById("navbar");
  const scrollIndicator = document.querySelector(".hero-scroll-indicator");
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        // Navbar background on scroll
        if (scrollY > 60) {
          navbar.classList.add("scrolled");
        } else {
          navbar.classList.remove("scrolled");
        }

        // Fade out scroll indicator
        if (scrollIndicator) {
          scrollIndicator.style.opacity = Math.max(0, 1 - scrollY / 300);
        }

        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Mobile Navigation ---------- */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  if (!toggle || !links) return;

  function closeMenu() {
    toggle.classList.remove("active");
    links.classList.remove("active");
    document.body.classList.remove("nav-open");
    document.body.style.overflow = "";
  }

  function openMenu() {
    toggle.classList.add("active");
    links.classList.add("active");
    document.body.classList.add("nav-open");
    document.body.style.overflow = "hidden";
  }

  toggle.addEventListener("click", () => {
    if (links.classList.contains("active")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close menu when a link is clicked, then scroll after animation
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const href = link.getAttribute("href");
      closeMenu();

      // Wait for the close animation to finish before scrolling
      setTimeout(() => {
        if (href === "#") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }
      }, 350);
    });
  });

  // Close menu on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("active")) {
      closeMenu();
    }
  });
}

/* ---------- Scroll Reveal ---------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");

  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Add staggered delay for items in the same section
          setTimeout(() => {
            entry.target.classList.add("revealed");
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ---------- Contact Form ---------- */
function handleSubmit(e) {
  e.preventDefault();

  const form = document.getElementById("contactForm");
  const name = form.querySelector("#name").value;
  const email = form.querySelector("#email").value;
  const subject = form.querySelector("#subject").value;
  const message = form.querySelector("#message").value;

  // Open mailto with form data
  const mailtoLink = `mailto:antoniojswe@gmail.com?subject=${encodeURIComponent(subject || "Portfolio Contact")}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`,
  )}`;

  window.open(mailtoLink, "_blank");

  // Visual feedback
  const btn = form.querySelector(".btn-submit");
  const originalHTML = btn.innerHTML;
  btn.innerHTML =
    '<i data-lucide="check" style="width:16px;height:16px"></i> Sent!';
  btn.style.background = "#22c55e";
  btn.style.borderColor = "#22c55e";

  lucide.createIcons();

  setTimeout(() => {
    btn.innerHTML = originalHTML;
    btn.style.background = "";
    btn.style.borderColor = "";
    lucide.createIcons();
    form.reset();
  }, 3000);
}

/* ---------- Smooth Scroll for Nav Links ---------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
