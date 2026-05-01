// Rontoms — main.js
// NeonFrame Web Design | 2026-05-01
// ES modules; no build step required.

// ================================================================
// LOADER
// Fade in logo 300ms, pause 200ms, then fade out page loader
// and reveal page. Total under 1 second.
// ================================================================
const loader = document.getElementById('loader');

window.addEventListener('DOMContentLoaded', () => {
  // Logo already fades in via CSS animation (opacity 0 -> 1 over 300ms)
  // After 300ms fade + 200ms pause = 500ms, dismiss loader
  setTimeout(() => {
    if (loader) {
      loader.classList.add('fade-out');
      setTimeout(() => {
        loader.style.display = 'none';
      }, 400); // matches CSS transition duration
    }
    // Reveal body after loader gone
    document.body.style.opacity = '1';
  }, 500);
});

// Hide body during load to avoid flash, then reveal with fade
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 400ms ease';
setTimeout(() => { document.body.style.opacity = '1'; }, 500);


// ================================================================
// NAV — scroll behavior + hamburger
// ================================================================
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileDrawer = document.getElementById('mobileDrawer');
const drawerLinks = document.querySelectorAll('.drawer-link');

// Sticky nav: transparent over hero, slate bg after 80px scroll
function onScroll() {
  if (window.scrollY > 80) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  tickParallax();
}
window.addEventListener('scroll', onScroll, { passive: true });

// Hamburger toggle
function toggleDrawer(open) {
  const isOpen = open !== undefined ? open : !mobileDrawer.classList.contains('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.classList.toggle('open', isOpen);
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
}

hamburger.addEventListener('click', () => toggleDrawer());

// Close drawer on link click
drawerLinks.forEach(link => {
  link.addEventListener('click', () => toggleDrawer(false));
});

// Close drawer on outside click
document.addEventListener('click', (e) => {
  if (mobileDrawer.classList.contains('open') &&
      !mobileDrawer.contains(e.target) &&
      !hamburger.contains(e.target)) {
    toggleDrawer(false);
  }
});


// ================================================================
// HERO PARALLAX
// Mild: 0.4x scroll rate. Hero only, per spec.
// ================================================================
const heroBg = document.querySelector('.hero-bg');

function tickParallax() {
  if (!heroBg) return;
  const scrollY = window.scrollY;
  const heroH = document.getElementById('hero').offsetHeight;
  if (scrollY <= heroH) {
    heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
  }
}


// ================================================================
// SCROLL REVEAL
// Fade-up: translateY(20px)->0, opacity 0->1, 350ms ease-out.
// Applied to .reveal-block elements.
// Not applied to photo grid (photos appear immediately per spec).
// ================================================================
const revealEls = document.querySelectorAll('.reveal-block');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));
