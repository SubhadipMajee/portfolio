/* ===================================================
   SUBHA PORTFOLIO — script.js
   =================================================== */

// --- Navbar scroll effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// --- Hamburger / mobile menu ---
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
// Close on link click
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// --- Typewriter effect ---
const phrases = [
  'Full-Stack Developer',
  'AI/ML Enthusiast',
  'MERN Stack Builder',
  'SaaS Product Maker',
  'Open to Work 2026',
];
let phraseIdx = 0;
let charIdx = 0;
let deleting = false;
const typeEl = document.getElementById('typewriter');

function type() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    typeEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typeEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(type, deleting ? 55 : 100);
}
setTimeout(type, 1000);

// --- Scroll reveal ---
const revealEls = document.querySelectorAll(
  '.about-grid, .skills-grid, .projects-grid, .timeline-item, .contact-grid, .section-heading, .section-label'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children
      const children = entry.target.querySelectorAll('.timeline-item, .project-card, .skill-group');
      if (children.length > 0) {
        children.forEach((child, idx) => {
          setTimeout(() => {
            child.classList.add('reveal', 'visible');
          }, idx * 100);
        });
      }
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => observer.observe(el));

// --- Skill tags stagger on load ---
document.querySelectorAll('.stag').forEach((tag, i) => {
  tag.style.opacity = '0';
  tag.style.transform = 'translateY(8px)';
  tag.style.transition = `opacity 0.4s ease ${i * 0.04}s, transform 0.4s ease ${i * 0.04}s, border-color 0.2s, color 0.2s`;
});
const skillsSection = document.getElementById('skills');
const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stag').forEach(tag => {
        tag.style.opacity = '1';
        tag.style.transform = 'translateY(0)';
      });
      skillsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
skillsObserver.observe(skillsSection);

// --- Contact form ---
function handleFormSubmit(btn) {
  const toast = document.getElementById('toast');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Send Message →';
    btn.disabled = false;
    // Clear fields
    document.querySelectorAll('.form-input').forEach(i => i.value = '');
    // Show toast
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }, 1500);
}

// --- Active nav link on scroll ---
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current
      ? 'var(--amber)'
      : '';
  });
}, { passive: true });

// --- Smooth parallax on hero glow ---
const heroGlow = document.querySelector('.hero-glow');
window.addEventListener('mousemove', e => {
  if (!heroGlow) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  heroGlow.style.transform = `translate(${x}px, ${y}px)`;
}, { passive: true });
