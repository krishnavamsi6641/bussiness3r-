'use strict';

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Roast picker
const roasts = {
  light:  { name: 'Morning Tide',  notes: 'Bright and juicy, with blueberry and citrus.', meta: 'Ethiopia · washed', level: 33 },
  medium: { name: 'Harbor Blend',  notes: 'Balanced and smooth, with caramel and toasted almond.', meta: 'Colombia and Guatemala', level: 66 },
  dark:   { name: 'Night Watch',   notes: 'Deep and bold, with dark chocolate and a little smoke.', meta: 'Sumatra · wet-hulled', level: 100 }
};
const tabs = document.querySelectorAll('.picker-tabs button');
function showRoast(key) {
  const r = roasts[key];
  document.getElementById('roast-name').textContent = r.name;
  document.getElementById('roast-notes').textContent = r.notes;
  document.getElementById('roast-meta').textContent = r.meta;
  document.getElementById('roast-fill').style.width = r.level + '%';
  tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.roast === key)));
}
tabs.forEach((t) => t.addEventListener('click', () => showRoast(t.dataset.roast)));
showRoast('light');

// Contact form: validate, then open the visitor's email app.
// To collect submissions without email, replace this with a Formspree/Netlify form action.
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const EMAIL_TO = 'hello@example.com'; // change to your address

function setError(input, message) {
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  input.parentElement.querySelector('.error').textContent = message;
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const { name, email, plan, message } = form.elements;
  let valid = true;
  setError(name, name.value.trim() ? '' : 'Enter your name.');
  if (!name.value.trim()) valid = false;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
  setError(email, emailOk ? '' : 'Enter a valid email address.');
  if (!emailOk) valid = false;
  if (!valid) { status.textContent = ''; return; }

  const subject = encodeURIComponent('Subscription request: ' + plan.value);
  const body = encodeURIComponent(`Name: ${name.value}\nEmail: ${email.value}\nPlan: ${plan.value}\n\n${message.value}`);
  window.location.href = `mailto:${EMAIL_TO}?subject=${subject}&body=${body}`;
  status.textContent = 'Request ready. Send it from your email app and we will reply within one business day.';
  form.reset();
});
