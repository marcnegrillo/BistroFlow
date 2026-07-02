/* ===== reservation.js — BistroFlow form validation ===== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reservation-form');
  if (!form) return;

  const rules = {
    name:     { test: v => v.trim().length >= 2,            msg: 'Please enter your full name.' },
    email:    { test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email.' },
    phone:    { test: v => /^\+?[\d\s\-()]{7,}$/.test(v),  msg: 'Please enter a valid phone number.' },
    date:     { test: v => { if (!v) return false; const today = new Date().toISOString().split('T')[0]; return v >= today; }, msg: 'Please select a future date.' },
    time:     { test: v => v !== '',                         msg: 'Please select a time slot.' },
    guests:   { test: v => +v >= 1 && +v <= 20,             msg: 'Please enter 1–20 guests.' },
  };

  function validate(field) {
    const rule = rules[field.name];
    if (!rule) return true;
    const ok = rule.test(field.value);
    const errEl = document.getElementById('err-' + field.name);
    field.classList.toggle('error', !ok);
    if (errEl) { errEl.textContent = rule.msg; errEl.classList.toggle('show', !ok); }
    return ok;
  }

  Object.keys(rules).forEach(name => {
    const el = form.querySelector(`[name="${name}"]`);
    if (el) el.addEventListener('blur', () => validate(el));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let allOk = true;
    Object.keys(rules).forEach(name => {
      const el = form.querySelector(`[name="${name}"]`);
      if (el && !validate(el)) allOk = false;
    });
    if (allOk) {
      form.style.display = 'none';
      const success = document.getElementById('form-success');
      if (success) success.classList.add('show');
    }
  });

  /* ---- Set min date to today ---- */
  const dateInput = form.querySelector('[name="date"]');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  /* ---- Contact form ---- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const contactRules = {
      'c-name':    { test: v => v.trim().length >= 2,              msg: 'Please enter your name.' },
      'c-email':   { test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email.' },
      'c-message': { test: v => v.trim().length >= 10,              msg: 'Please enter a message (10+ characters).' },
    };

    function validateContact(field) {
      const rule = contactRules[field.name];
      if (!rule) return true;
      const ok = rule.test(field.value);
      const errEl = document.getElementById('err-' + field.name);
      field.classList.toggle('error', !ok);
      if (errEl) { errEl.textContent = rule.msg; errEl.classList.toggle('show', !ok); }
      return ok;
    }

    Object.keys(contactRules).forEach(name => {
      const el = contactForm.querySelector(`[name="${name}"]`);
      if (el) el.addEventListener('blur', () => validateContact(el));
    });

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      let allOk = true;
      Object.keys(contactRules).forEach(name => {
        const el = contactForm.querySelector(`[name="${name}"]`);
        if (el && !validateContact(el)) allOk = false;
      });
      if (!allOk) return;
      const btn = contactForm.querySelector('.btn-submit');
      if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
        btn.style.background = '#4CAF50';
      }
      contactForm.reset();
    });
  }

  /* ---- Newsletter form ---- */
  const nlForms = document.querySelectorAll('.newsletter-form');
  nlForms.forEach(nlf => {
    nlf.addEventListener('submit', e => {
      e.preventDefault();
      const input = nlf.querySelector('input[type="email"]');
      if (!input) return;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        input.style.borderColor = '#E05555';
        input.placeholder = 'Enter a valid email';
        return;
      }
      const btn = nlf.querySelector('button');
      if (btn) { btn.textContent = '✓ Subscribed!'; btn.style.background = '#4CAF50'; }
      input.value = '';
      input.style.borderColor = '';
    });
  });
});