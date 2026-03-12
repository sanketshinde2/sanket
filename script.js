/* ===================================================
   SANKET SHINDE — PORTFOLIO JAVASCRIPT
   Handles: Loader, Cursor, Navbar, Typing, Counters,
            Scroll Reveal, Hamburger, Contact Form,
            Theme Toggle, Parallax, Card Glow
   =================================================== */

'use strict';

/* ── Loader ── */
document.body.style.overflow = 'hidden';

window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('done');
    document.body.style.overflow = '';
    kickOffAnimations();
    // Start typing after loader clears
    setTimeout(typeRole, 400);
  }, 1500);
});

/* ── Custom Cursor (desktop only) ── */
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

// Only activate cursor on devices that support hover (not touch)
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  let rafId = null;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) cursor.style.transform = `translate(${mouseX - 5}px, ${mouseY - 5}px)`;
  });

  function animateFollower() {
    // Pause RAF when tab is hidden to save resources
    if (document.hidden) {
      rafId = requestAnimationFrame(animateFollower);
      return;
    }
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    if (cursorFollower) {
      cursorFollower.style.transform = `translate(${followerX - 18}px, ${followerY - 18}px)`;
    }
    rafId = requestAnimationFrame(animateFollower);
  }
  rafId = requestAnimationFrame(animateFollower);

  // Hover effect on interactive elements
  document.querySelectorAll('a, button, .project-card, .skill-tag, .ach-card, .edu-card, .patent-card').forEach(el => {
    el.addEventListener('mouseenter', () => { if (cursorFollower) cursorFollower.classList.add('hover'); });
    el.addEventListener('mouseleave', () => { if (cursorFollower) cursorFollower.classList.remove('hover'); });
  });
} else {
  // Hide cursor elements on touch devices
  if (cursor) cursor.style.display = 'none';
  if (cursorFollower) cursorFollower.style.display = 'none';
}

/* ── Navbar Scroll ── */
const navbar = document.getElementById('navbar');
const handleNavScroll = () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', handleNavScroll, { passive: true });

/* ── Hamburger Menu ── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function closeMobileNav() {
  if (!hamburger || !navLinks) return;
  hamburger.classList.remove('active');
  navLinks.classList.remove('open');
  document.body.style.overflow = '';
}

if (hamburger && navLinks) {
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)) {
      closeMobileNav();
    }
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMobileNav();
      hamburger.focus();
    }
  });
}

/* ── Typing Effect ── */
const roles = [
  'Java Backend Developer',
  'Spring Boot Engineer',
  'AI & Metaverse Builder',
  'Computer Science Engineer',
  'Full Stack Enthusiast',
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleText = document.getElementById('roleText');

function typeRole() {
  if (!roleText) return;
  const current = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
    roleText.textContent = current.substring(0, charIndex);
  } else {
    charIndex++;
    roleText.textContent = current.substring(0, charIndex);
  }

  // Finished typing full word
  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    setTimeout(typeRole, 2200);
    return;
  }
  // Finished deleting
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 500);
    return;
  }

  setTimeout(typeRole, isDeleting ? 40 : 75);
}

/* ── Scroll Reveal ── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 70);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);

function kickOffAnimations() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  initCounters();
}

/* ── Number Counter ── */
function initCounters() {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        if (!isNaN(target)) animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));
}

function animateCounter(el, target) {
  const duration = 1600;
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

/* ── Active Nav Link on Scroll ── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const activeLinkObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.35, rootMargin: '-60px 0px -40% 0px' });

sections.forEach(section => activeLinkObserver.observe(section));

/* ── Smooth Anchor Scrolling ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Contact Form ── */
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (contactForm && formNote) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inputName').value.trim();
    const email = document.getElementById('inputEmail').value.trim();
    const message = document.getElementById('inputMessage').value.trim();
    const submitBtn = document.getElementById('submitFormBtn');

    // Clear previous state
    formNote.textContent = '';
    formNote.className = 'form-note';

    if (!name || !email || !message) {
      formNote.textContent = '⚠ Please fill in all required fields.';
      formNote.className = 'form-note error';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formNote.textContent = '⚠ Please enter a valid email address.';
      formNote.className = 'form-note error';
      return;
    }

    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      formNote.textContent = '✓ Message sent! I\'ll get back to you soon.';
      formNote.className = 'form-note success';
      contactForm.reset();
      submitBtn.innerHTML = `Send Message <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
      submitBtn.disabled = false;
      setTimeout(() => {
        formNote.textContent = '';
        formNote.className = 'form-note';
      }, 6000);
    }, 1400);
  });
}

/* ── Parallax Orbs on Mouse Move (hero only) ── */
const orb1 = document.querySelector('.orb-1');
const orb2 = document.querySelector('.orb-2');
const heroSection = document.querySelector('.hero');

if (heroSection && window.matchMedia('(hover: hover)').matches) {
  let ticking = false;
  heroSection.addEventListener('mousemove', (e) => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const { left, top, width, height } = heroSection.getBoundingClientRect();
      const x = (e.clientX - left - width / 2) / width;
      const y = (e.clientY - top - height / 2) / height;
      if (orb1) orb1.style.transform = `translate(${x * 28}px, ${y * 18}px)`;
      if (orb2) orb2.style.transform = `translate(${-x * 22}px, ${-y * 14}px)`;
      ticking = false;
    });
  });
}

/* ── Project Card Spotlight Glow ── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const { left, top, width, height } = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${((e.clientX - left) / width) * 100}%`);
    card.style.setProperty('--mouse-y', `${((e.clientY - top) / height) * 100}%`);
  });
});

/* ── Theme Toggle ── */
const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

(function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  htmlEl.setAttribute('data-theme', saved);
  if (themeToggle) themeToggle.textContent = saved === 'light' ? '🌙' : '☀️';
})();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeToggle.textContent = next === 'light' ? '🌙' : '☀️';
  });
}

console.log('%c Sanket Shinde — Portfolio ✓', 'color:#C9A84C;font-size:13px;font-weight:bold;');
