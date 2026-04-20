// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Close menu on link click (mobile)
menu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    if (menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    }
  });
});

// Set current year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Scrollspy: highlight current section in nav (lightweight)
const navLinks = Array.from(document.querySelectorAll('.nav-menu a'));
const sections = navLinks
  .map(a => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

function onScroll() {
  const scrollPos = window.scrollY + 100; // offset for header
  let currentId = null;
  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    if (scrollPos >= top && scrollPos < top + sec.offsetHeight) {
      currentId = '#' + sec.id;
    }
  });
  navLinks.forEach(a => a.removeAttribute('aria-current'));
  if (currentId) {
    const active = navLinks.find(a => a.getAttribute('href') === currentId);
    active?.setAttribute('aria-current', 'page');
  }
}

document.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('load', onScroll);

// Respect reduced motion
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.style.scrollBehavior = 'auto';
}
