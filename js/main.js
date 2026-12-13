/* ============================================
   Gaylord Fucker — Funcionalidad principal
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- NAV: sombra al hacer scroll ----------
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('nav--scrolled', window.scrollY > 40);
    });
  }

  // ---------- NAV MÓVIL ----------
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.textContent = '☰';
      });
    });
  }

  // ---------- REVEAL AL SCROLL ----------
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => io.observe(el));
  }

  // ---------- MARCAR LINK ACTIVO ----------
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  // ---------- AÑADIR reveal a elementos automáticamente ----------
  // Aplica a secciones y cards sin tener que editar cada HTML
  const autoReveal = document.querySelectorAll(
    '.section, .service-card, .project-card, .testimonial, .about-grid, .contact-form'
  );
  autoReveal.forEach(el => el.classList.add('reveal'));
});
