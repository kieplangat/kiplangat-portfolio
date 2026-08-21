// Enable reveal-on-scroll only once JS is confirmed running (keeps content visible without JS)
document.documentElement.classList.add('js-ready');

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Certification filter
const filterButtons = document.querySelectorAll('.filter-btn');
const recordCards = document.querySelectorAll('.record-card');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    recordCards.forEach(card => {
      const show = filter === 'all' || card.dataset.cat === filter;
      card.style.display = show ? '' : 'none';
    });
  });
});

// Soft enter-transition on scroll (progressive enhancement only — content is
// already visible without this; see .reveal defaults in styles.css)
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px -10% 0px' });
  revealEls.forEach(el => io.observe(el));

  // Safety net: guarantee every element settles into view even if an
  // observer callback is missed (fast scrolls, odd layouts, etc.)
  setTimeout(() => revealEls.forEach(el => el.classList.add('in')), 3000);
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// Skill proficiency bars — fill in when scrolled into view
const skillBars = document.querySelectorAll('.skill-bar-fill');
if ('IntersectionObserver' in window) {
  const barIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target.dataset.w || 0;
        entry.target.style.width = target + '%';
        barIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillBars.forEach(bar => barIo.observe(bar));
  // Safety net, matching the .reveal fallback above
  setTimeout(() => skillBars.forEach(bar => { bar.style.width = (bar.dataset.w || 0) + '%'; }), 3000);
} else {
  skillBars.forEach(bar => { bar.style.width = (bar.dataset.w || 0) + '%'; });
}
