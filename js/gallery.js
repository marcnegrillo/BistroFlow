/* ===== gallery.js — BistroFlow gallery lightbox + testimonials + FAQ ===== */

document.addEventListener('DOMContentLoaded', () => {

  /* ========== LIGHTBOX ========== */
  const lightbox  = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lightbox-img');
  const lbClose   = document.getElementById('lightbox-close');
  const lbPrev    = document.getElementById('lightbox-prev');
  const lbNext    = document.getElementById('lightbox-next');
  const gallItems = document.querySelectorAll('.gallery-item');
  let current     = 0;

  if (lightbox && lbImg) {
    gallItems.forEach((item, i) => {
      item.addEventListener('click', () => { current = i; openLB(i); });
    });

    function openLB(i) {
      const img = gallItems[i].querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLB() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
    lbClose && lbClose.addEventListener('click', closeLB);
    lbPrev && lbPrev.addEventListener('click', () => { current = (current - 1 + gallItems.length) % gallItems.length; openLB(current); });
    lbNext && lbNext.addEventListener('click', () => { current = (current + 1) % gallItems.length; openLB(current); });
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLB(); });
    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLB();
      if (e.key === 'ArrowLeft')  { current = (current - 1 + gallItems.length) % gallItems.length; openLB(current); }
      if (e.key === 'ArrowRight') { current = (current + 1) % gallItems.length; openLB(current); }
    });
  }

  /* ========== TESTIMONIAL SLIDER ========== */
  const track  = document.querySelector('.testimonial-track');
  const cards  = document.querySelectorAll('.testimonial-card');
  const dots   = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  if (!track || !cards.length) return;

  let idx = 0;
  const perView = () => window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;

  function goTo(i) {
    const pv = perView();
    const max = cards.length - pv;
    idx = Math.max(0, Math.min(i, max));
    const pct = (100 / pv) * idx;
    track.style.transform = `translateX(-${pct}%)`;
    dots.forEach((d, di) => d.classList.toggle('active', di === idx));
  }

  prevBtn && prevBtn.addEventListener('click', () => goTo(idx - 1));
  nextBtn && nextBtn.addEventListener('click', () => goTo(idx + 1));
  dots.forEach((d, di) => d.addEventListener('click', () => goTo(di)));
  window.addEventListener('resize', () => goTo(idx));

  // Auto-slide every 5s
  setInterval(() => {
    const pv = perView();
    const next = idx + 1 > cards.length - pv ? 0 : idx + 1;
    goTo(next);
  }, 5000);

  /* ========== FAQ ACCORDION ========== */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const q = item.querySelector('.faq-question');
    if (!q) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(it => it.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

});
