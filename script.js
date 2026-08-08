const nav = document.querySelector('#nav');
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 35);
});

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Gallery lightbox
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox.querySelector('img');
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.full;
    lightboxImg.alt = item.querySelector('img').alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
    document.body.classList.add('no-scroll');
  });
});
function closeLightbox(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  document.body.classList.remove('no-scroll');
}
document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeLightbox(); });

// Package filters
const filterButtons = document.querySelectorAll('.package-switcher button');
const cards = document.querySelectorAll('.package-card');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.type !== filter);
    });
  });
});

// Select package -> prefill form
const packageInput = document.querySelector('#selectedPackage');
document.querySelectorAll('.select-package').forEach(btn => {
  btn.addEventListener('click', () => {
    packageInput.value = btn.dataset.package;
    document.querySelector('#contact').scrollIntoView({behavior:'smooth'});
    setTimeout(() => document.querySelector('input[name="name"]').focus(), 650);
  });
});

// Front-end contact form. It deliberately does not claim to send data to a server.
document.querySelector('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.currentTarget;
  const name = form.elements.name.value.trim();
  const status = form.querySelector('.form-status');
  status.textContent = `Faleminderit, ${name}. Kërkesa juaj u përgatit — ju lutemi na kontaktoni edhe në Instagram për konfirmim.`;
  form.reset();
  packageInput.value = '';
});
