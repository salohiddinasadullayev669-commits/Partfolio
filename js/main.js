/* ================================================================
   main.js  —  Portfolio animations & interactions
   ================================================================ */

"use strict";

/* ─── 1. NAVBAR: scroll spy + shrink ─────────────────────────── */
const nav = document.querySelector(".site-nav");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateNav() {
  if (window.scrollY > 60) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }

  let current = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute("id");
  });

  navLinks.forEach((link) => {
    link.classList.remove("active-link");
    link.closest(".nav-link-item")?.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active-link");
      link.closest(".nav-link-item")?.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateNav, { passive: true });

/* ─── 2. SMOOTH SCROLL for all anchor links ───────────────────── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

/* ─── 3. INTERSECTION OBSERVER — scroll reveal ─────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // staggered children
        entry.target.querySelectorAll("[data-stagger]").forEach((el, i) => {
          el.style.transitionDelay = `${i * 0.1}s`;
          el.classList.add("visible");
        });
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
);

document.querySelectorAll("[data-reveal]").forEach((el) => {
  revealObserver.observe(el);
});

/* ─── 4. PARALLAX on hero ────────────────────────────────────────*/
const heroSection = document.querySelector(".hero-section");
const dotGrid = document.querySelector(".dot-grid");
const accentRing = document.querySelector(".accent-ring");
const accentRing2 = document.querySelector(".accent-ring2");

window.addEventListener(
  "scroll",
  () => {
    if (!heroSection) return;
    const scrolled = window.scrollY;
    const rate = scrolled * 0.35;
    if (dotGrid) dotGrid.style.transform = `translateY(${rate * 0.4}px)`;
    if (accentRing) accentRing.style.transform = `translateY(${rate * 0.2}px) rotate(${scrolled * 0.03}deg)`;
    if (accentRing2) accentRing2.style.transform = `translateY(${rate * 0.15}px) rotate(-${scrolled * 0.02}deg)`;
  },
  { passive: true }
);

/* ─── 5. TILT effect on photo ───────────────────────────────────*/
// YANGI
const heroRight = document.querySelector(".hero-right");
if (heroRight) {
  heroRight.addEventListener("mousemove", (e) => {
    const rect = heroRight.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    heroRight.style.transition = "transform 0.15s ease";
    heroRight.style.transform = `perspective(1000px) rotateY(${dx * 6}deg) rotateX(${-dy * 5}deg) scale(1.04)`;
  });
  heroRight.addEventListener("mouseleave", () => {
    heroRight.style.transition = "transform 0.5s ease";
    heroRight.style.transform = "";
  });
}
/* ─── 6. COUNTER animation for hero stats ───────────────────────*/
function animateCounter(el, from, to, suffix, duration = 1400) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(from + (to - from) * ease);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNums = entry.target.querySelectorAll(".stat-num");
        statNums.forEach((el) => {
          const raw = el.textContent.trim();
          if (raw === "∞") return;
          const match = raw.match(/(\d+)(.*)/);
          if (match) {
            animateCounter(el, 0, parseInt(match[1]), match[2]);
          }
        });
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

const heroStats = document.querySelector(".hero-stats");
if (heroStats) statsObserver.observe(heroStats);

/* ─── 7. SKILLS progress bars animation ────────────────────────*/
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
          const pct = bar.getAttribute("data-pct");
          bar.style.width = pct + "%";
        });
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

const skillsSection = document.querySelector("#skills");
if (skillsSection) skillObserver.observe(skillsSection);

/* ─── 8. WORKS: filter tabs ────────────────────────────────────*/
const filterBtns = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.getAttribute("data-filter");
    workCards.forEach((card) => {
      const match = cat === "all" || card.getAttribute("data-cat") === cat;
      card.style.opacity = "0";
      card.style.transform = "scale(0.9)";
      setTimeout(() => {
        card.style.display = match ? "flex" : "none";
        if (match) {
          requestAnimationFrame(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          });
        }
      }, 200);
    });
  });
});

/* ─── 9. CONTACT FORM ──────────────────────────────────────────*/
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector(".form-submit");
    btn.textContent = "Yuborilmoqda…";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = "✓ Xabar yuborildi!";
      btn.classList.add("sent");
      contactForm.reset();
      setTimeout(() => {
        btn.textContent = "Xabar yuborish →";
        btn.disabled = false;
        btn.classList.remove("sent");
      }, 3000);
    }, 1400);
  });
}

/* ─── 10. LIFE timeline marker animation ───────────────────────*/
const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("line-grow");
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".timeline-line").forEach((el) =>
  timelineObserver.observe(el)
);

/* ─── 11. CURSOR GLOW (desktop only) ───────────────────────────*/
if (window.matchMedia("(pointer:fine)").matches) {
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);

  let mx = 0, my = 0, gx = 0, gy = 0;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  (function loop() {
    gx += (mx - gx) * 0.08;
    gy += (my - gy) * 0.08;
    glow.style.transform = `translate(${gx - 160}px, ${gy - 160}px)`;
    requestAnimationFrame(loop);
  })();
}

/* ─── 12. PAGE LOAD animation ───────────────────────────────────*/
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
  // stagger hero elements
  const items = document.querySelectorAll(".hero-left > *");
  items.forEach((el, i) => {
    el.style.animationDelay = `${0.1 + i * 0.12}s`;
    el.classList.add("hero-fade-in");
  });
});
