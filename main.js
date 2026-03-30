/* ═══════════════════════════════════════════════
   main.js — Aryan Yadav Portfolio
   All interactivity: typed text, scroll reveal,
   mobile menu, active nav highlight, micro-interactions.
   ═══════════════════════════════════════════════ */

"use strict";

/* ══════════════════════════════
   1. TYPED TEXT EFFECT
   Cycles through titles in the hero section.
   To add/change roles → edit the ROLES array.
══════════════════════════════ */
const ROLES = [
  "AI Software Engineer",
  "Full Stack Developer",
  "MERN Stack Developer",
  "GenAI Enthusiast",
  "Python Developer",
  "Problem Solver",
];

const typedEl    = document.getElementById("typed-text");
let roleIndex    = 0;
let charIndex    = 0;
let isDeleting   = false;

function typeEffect() {
  const currentRole = ROLES[roleIndex];

  if (isDeleting) {
    typedEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  // Finished typing → pause, then delete
  if (!isDeleting && charIndex === currentRole.length) {
    setTimeout(() => { isDeleting = true; }, 1800);
  }

  // Finished deleting → move to next role
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex  = (roleIndex + 1) % ROLES.length;
  }

  const speed = isDeleting ? 55 : 100;
  setTimeout(typeEffect, speed);
}

// Start after hero animations settle
setTimeout(typeEffect, 1600);


/* ══════════════════════════════
   2. SCROLL REVEAL
   Any element with class .reveal animates into
   view when it enters the viewport.
══════════════════════════════ */
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* ══════════════════════════════
   3. STAGGERED REVEAL DELAYS
   Adds progressive transition-delay to card groups
   so they cascade in one by one.
══════════════════════════════ */
function addStaggerDelay(selector, delayStep = 0.1) {
  document.querySelectorAll(selector).forEach((el, index) => {
    el.style.transitionDelay = `${index * delayStep}s`;
  });
}

addStaggerDelay(".lang-card",    0.08);
addStaggerDelay(".skill-card",   0.10);
addStaggerDelay(".project-card", 0.12);
addStaggerDelay(".cert-card",    0.10);


/* ══════════════════════════════
   4. NAVBAR — scroll border glow
   Adds a subtle cyan glow to the bottom border
   when the user scrolls past 80px.
══════════════════════════════ */
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.style.borderBottomColor = "rgba(0, 229, 255, 0.15)";
  } else {
    navbar.style.borderBottomColor = "var(--border, #1e2d45)";
  }
});


/* ══════════════════════════════
   5. MOBILE MENU
   Opens / closes the full-screen overlay nav.
══════════════════════════════ */
const hamburger  = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");
const closeBtn   = document.getElementById("close-menu");

function openMenu() {
  mobileMenu.classList.add("open");
  document.body.style.overflow = "hidden"; // prevent background scroll
}

function closeMenu() {
  mobileMenu.classList.remove("open");
  document.body.style.overflow = "";
}

hamburger.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);

// Close on any mobile link click
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
    closeMenu();
  }
});


/* ══════════════════════════════
   6. ACTIVE NAV LINK HIGHLIGHT
   Watches which section is in view and highlights
   the matching desktop nav link with accent colour.
══════════════════════════════ */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${entry.target.id}`;
          link.style.color = isActive ? "var(--accent)" : "";
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => sectionObserver.observe(section));


/* ══════════════════════════════
   7. SKILL TAG — tilt micro-interaction
   Adds a tiny random rotation on hover for life.
══════════════════════════════ */
document.querySelectorAll(".skill-tag").forEach((tag) => {
  tag.addEventListener("mouseenter", () => {
    const tilt = (Math.random() - 0.5) * 5; // -2.5deg to +2.5deg
    tag.style.transform = `rotate(${tilt}deg) scale(1.06)`;
    tag.style.transition = "transform 0.15s ease";
  });

  tag.addEventListener("mouseleave", () => {
    tag.style.transform = "rotate(0deg) scale(1)";
  });
});


/* ══════════════════════════════
   8. LANG CARD — counter animation
   Animates a subtle scale pulse when lang cards enter view.
══════════════════════════════ */
const langCards = document.querySelectorAll(".lang-card");

const langObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "none";
        entry.target.style.opacity   = "1";
        entry.target.style.transform = "translateY(0)";
        langObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

langCards.forEach((card) => langObserver.observe(card));
