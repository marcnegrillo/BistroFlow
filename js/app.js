/* ===== app.js — BistroFlow core scripts ===== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- LOADING SCREEN ---- */
  const loadScreen = document.getElementById('loading-screen');
  if (loadScreen) {
    setTimeout(() => loadScreen.classList.add('hidden'), 2000);
  }

  /* ---- CUSTOM CURSOR ---- */
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (dot && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left  = mx + 'px';
      dot.style.top   = my + 'px';
    });
    const animRing = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animRing);
    };
    animRing();
    document.querySelectorAll('a, button, .menu-card, .gallery-item, .faq-question').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  /* ---- PROGRESS BAR ---- */
  const bar = document.getElementById('progress-bar');
  if (bar) {
    window.addEventListener('scroll', () => {
      const p = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      bar.style.width = (p * 100) + '%';
    });
  }

  /* ---- STICKY NAVBAR ---- */
  const nav = document.getElementById('navbar');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  /* ---- ACTIVE NAV LINK ---- */
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
  const currPage = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a => {
    const href = a.getAttribute('href');
    if (href === currPage || (currPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ---- MOBILE NAV ---- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  /* ---- DARK MODE ---- */
  const dmToggle = document.getElementById('dm-toggle');
  const savedTheme = localStorage.getItem('bistroflow-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (dmToggle) {
    updateDMIcon(savedTheme);
    dmToggle.addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme');
      const next = curr === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('bistroflow-theme', next);
      updateDMIcon(next);
    });
  }
  function updateDMIcon(theme) {
    if (!dmToggle) return;
    const ic = dmToggle.querySelector('i');
    if (ic) {
      ic.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  /* ---- BACK TO TOP ---- */
  const btt = document.getElementById('back-to-top');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('visible', window.scrollY > 400);
    });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---- SCROLL REVEAL ---- */
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  reveals.forEach(el => observer.observe(el));

  /* ---- TYPING ANIMATION ---- */
  const typed = document.getElementById('typed-text');
  if (typed) {
    const words = ['Culinary Art', 'Fine Dining', 'Unforgettable Flavors', 'Our Passion'];
    let wi = 0, ci = 0, deleting = false;
    const type = () => {
      const word = words[wi];
      typed.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
      if (!deleting && ci === word.length + 1) { deleting = true; setTimeout(type, 1800); return; }
      if (deleting && ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; }
      setTimeout(type, deleting ? 60 : 90);
    };
    type();
  }

  /* ---- SMOOTH SCROLL for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

});
