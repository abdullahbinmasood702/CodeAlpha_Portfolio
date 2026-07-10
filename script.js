// ============================================
// Portfolio — interactions
// ============================================

// ---------- Mobile nav toggle ----------

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---------- Hero terminal typing effect ----------

const typedLineEl = document.getElementById('typedLine');
const linesToType = [
  "  name: 'Alex Rivera',",
  "  role: 'Aspiring Software Developer',",
  "  loves: ['clean UI', 'solving bugs', 'coffee'],",
  "};",
];

let lineIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = linesToType[lineIndex];

  if (!deleting) {
    typedLineEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = false;
      setTimeout(() => {
        deleting = true;
        typeLoop();
      }, 1400);
      return;
    }
  } else {
    typedLineEl.textContent = current.slice(0, charIndex);
    charIndex--;
    if (charIndex < 0) {
      deleting = false;
      lineIndex = (lineIndex + 1) % linesToType.length;
      charIndex = 0;
    }
  }

  setTimeout(typeLoop, deleting ? 25 : 45);
}

typeLoop();

// ---------- Scroll reveal ----------

const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealEls.forEach((el) => revealObserver.observe(el));

// ---------- Navbar shrink on scroll ----------

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.style.boxShadow = '0 8px 24px -12px rgba(0,0,0,0.5)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ---------- Contact form (front-end only demo) ----------

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = contactForm.querySelector('[name="name"]').value.trim();

  formStatus.textContent = `Thanks${name ? ', ' + name : ''} — this form is a front-end demo, so nothing was actually sent. Connect it to a backend or a service like Formspree to receive real messages.`;
  contactForm.reset();
});
