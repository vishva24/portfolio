// ─── Footer year ────────────────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ─── Nav: transparent → frosted glass on scroll ──────────────────────────────
const header = document.getElementById('site-header');

new IntersectionObserver(
  ([entry]) => header.classList.toggle('scrolled', !entry.isIntersecting),
  { threshold: 0.1 }
).observe(document.getElementById('hero'));

// ─── Nav: hamburger toggle ───────────────────────────────────────────────────
const navToggle = document.getElementById('nav-toggle');
const navLinksEl = document.getElementById('nav-links');

function closeMenu() {
  header.classList.remove('nav-open');
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', () => {
  const isOpen = header.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close when a link is clicked
navLinksEl.addEventListener('click', e => {
  if (e.target.tagName === 'A') closeMenu();
});

// Close when clicking outside the header
document.addEventListener('click', e => {
  if (header.classList.contains('nav-open') && !header.contains(e.target)) {
    closeMenu();
  }
});

// ─── Nav: active link highlight on scroll ────────────────────────────────────
const allNavAnchors = navLinksEl.querySelectorAll('a');
const sections = document.querySelectorAll('main > section[id]');

// Build id → anchor map for sections that have a nav entry
const navMap = {};
allNavAnchors.forEach(a => {
  navMap[a.getAttribute('href').slice(1)] = a;
});

// A section becomes "active" when it occupies the middle band of the viewport
(function initActiveNav() {
  const obs = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        allNavAnchors.forEach(a => a.classList.remove('active'));
        const link = navMap[entry.target.id];
        if (link) link.classList.add('active');
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach(s => obs.observe(s));
}());

// ─── Scroll fade-in ──────────────────────────────────────────────────────────
// CSS class is added via JS so the page is fully readable without JS
const animateEls = document.querySelectorAll('[data-animate]');
animateEls.forEach(el => el.classList.add('fade-in'));

(function initFadeIn() {
  const obs = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target); // only fire once per element
        }
      });
    },
    { threshold: 0.08 }
  );
  animateEls.forEach(el => obs.observe(el));
}());
