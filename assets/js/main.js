// ====== Mobile nav toggle ======
const toggle = document.getElementById('navToggle');
const nav = document.getElementById('primaryNav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ====== Sticky header shadow on scroll ======
const header = document.getElementById('siteHeader');
const onScroll = () => {
  if (!header) return;
  if (window.scrollY > 8) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ====== Reveal on scroll ======
const revealTargets = document.querySelectorAll('.section, .hero-card, .card, .stat');
revealTargets.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('in'));
}

// ====== Footer year ======
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ====== Simple form validation ======
function validateForm(form) {
  const phone = form.phone && form.phone.value.replace(/\D/g, '');
  if (phone && phone.length < 10) {
    alert('Please enter a valid 10-digit phone number.');
    return false;
  }
  return true;
}
window.validateForm = validateForm;
