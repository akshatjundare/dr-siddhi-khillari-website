// ============ Mobile nav ============
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('primary-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    toggle.focus();
  }
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// ============ Scroll reveal ============
const observer = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); observer.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ============ Testimonial carousel ============
const slides = document.getElementById('tSlides');
const slideEls = Array.from(slides.children);
const dotsWrap = document.getElementById('tDots');
const status = document.getElementById('tStatus');
let index = 0;

slideEls.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 't-dot';
  dot.setAttribute('role', 'tab');
  dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1) + ' of ' + slideEls.length);
  dot.addEventListener('click', () => goTo(i));
  dotsWrap.appendChild(dot);
});
const dots = Array.from(dotsWrap.children);

function goTo(i) {
  index = (i + slideEls.length) % slideEls.length;
  slides.style.transform = 'translateX(-' + (index * 100) + '%)';
  dots.forEach((d, di) => d.setAttribute('aria-current', String(di === index)));
  status.textContent = 'Testimonial ' + (index + 1) + ' of ' + slideEls.length;
}
document.getElementById('tPrev').addEventListener('click', () => goTo(index - 1));
document.getElementById('tNext').addEventListener('click', () => goTo(index + 1));
document.querySelector('.testimonial-wrap').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') goTo(index - 1);
  if (e.key === 'ArrowRight') goTo(index + 1);
});
goTo(0);

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;
function startAuto() { if (prefersReduced) return; timer = setInterval(() => goTo(index + 1), 6000); }
function stopAuto() { clearInterval(timer); }
const tw = document.querySelector('.testimonial-wrap');
tw.addEventListener('mouseenter', stopAuto);
tw.addEventListener('mouseleave', startAuto);
tw.addEventListener('focusin', stopAuto);
tw.addEventListener('focusout', startAuto);
startAuto();

// ============ Contact form ============
// NOTE: this form validates on the client only. It is NOT wired to a backend
// or email service yet — connect it to Netlify Forms, Formspree, or your own
// endpoint before relying on it to receive real enquiries.
const CLINIC_WHATSAPP = '918828392347';

const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

function setFieldError(id, hasError) {
  const field = document.getElementById(id);
  const err = document.getElementById(id + '-error');
  field.setAttribute('aria-invalid', hasError ? 'true' : 'false');
  if (err) err.classList.toggle('show', hasError);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fname = document.getElementById('fname');
  const lname = document.getElementById('lname');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const treatment = document.getElementById('treatment');
  const message = document.getElementById('message');

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  const phoneOk = /^[0-9+()\-\s]{7,15}$/.test(phone.value.trim());

  setFieldError('fname', fname.value.trim() === '');
  setFieldError('lname', lname.value.trim() === '');
  setFieldError('email', !emailOk);
  setFieldError('phone', !phoneOk);
  setFieldError('treatment', treatment.value === '');

  if (fname.value.trim() === '' || lname.value.trim() === '' || !emailOk || !phoneOk || treatment.value === '') {
    formStatus.textContent = 'Please fix the highlighted fields and try again.';
    formStatus.className = 'form-status show error';
    return;
  }

  // Build a pre-filled WhatsApp message from the form so the enquiry reaches
  // the clinic instantly, since there is no backend wired up yet.
  const text = `Hi Dr. Siddhi, I'd like to book an appointment.%0A%0AName: ${fname.value.trim()} ${lname.value.trim()}%0AEmail: ${email.value.trim()}%0APhone: ${phone.value.trim()}%0ATreatment: ${treatment.value}%0AMessage: ${message.value.trim() || '-'}`;

  formStatus.textContent = "Thanks! Opening WhatsApp so you can send this straight to the clinic.";
  formStatus.className = 'form-status show success';

  window.open(`https://wa.me/${CLINIC_WHATSAPP}?text=${text}`, '_blank', 'noopener');
  form.reset();
});
