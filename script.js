/* ══════════════════════════════════════════════════════════
   AMANDIP SINGH | PORTFOLIO — SCRIPT.JS
   ══════════════════════════════════════════════════════════ */

'use strict';

// ─── GLOBALS ──────────────────────────────────────────────
let portfolioData = null;
let skillsAnimated = false;

// ══════════════════════════════════════════════════════════
// 1. LOADING SCREEN
// ══════════════════════════════════════════════════════════
const LOAD_MESSAGES = [
  'INITIALIZING SYSTEM...',
  'LOADING MODULES...',
  'COMPILING ASSETS...',
  'RENDERING INTERFACE...',
  'SYSTEM READY.',
];

function runLoader() {
  const loader  = document.getElementById('loaderWrap');
  const bar     = document.getElementById('loaderBar');
  const status  = document.getElementById('loaderStatus');
  const percent = document.getElementById('loaderPercent');

  document.body.classList.add('loading');

  let p = 0;
  let msgIdx = 0;

  const iv = setInterval(() => {
    // Accelerate towards 100
    const step = p < 70 ? Math.random() * 4 + 1 : Math.random() * 2 + 0.5;
    p = Math.min(p + step, 100);

    bar.style.width = p + '%';
    percent.textContent = Math.floor(p) + '%';

    const msgThreshold = (msgIdx + 1) / LOAD_MESSAGES.length * 100;
    if (p >= msgThreshold && msgIdx < LOAD_MESSAGES.length - 1) {
      msgIdx++;
      status.textContent = LOAD_MESSAGES[msgIdx];
    }

    if (p >= 100) {
      clearInterval(iv);
      status.textContent = LOAD_MESSAGES[LOAD_MESSAGES.length - 1];
      percent.textContent = '100%';

      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        // Trigger entrance animations
        setTimeout(revealHeroElements, 200);
      }, 500);
    }
  }, 40);
}

// ══════════════════════════════════════════════════════════
// 2. CUSTOM CURSOR
// ══════════════════════════════════════════════════════════
function initCursor() {
  const outer = document.getElementById('cursorOuter');
  const inner = document.getElementById('cursorInner');
  if (!outer || !inner) return;

  let mouseX = 0, mouseY = 0;
  let outerX = 0, outerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    inner.style.left = mouseX + 'px';
    inner.style.top  = mouseY + 'px';
  });

  // Smooth outer cursor with lag
  function animateOuter() {
    outerX += (mouseX - outerX) * 0.14;
    outerY += (mouseY - outerY) * 0.14;
    outer.style.left = outerX + 'px';
    outer.style.top  = outerY + 'px';
    requestAnimationFrame(animateOuter);
  }
  animateOuter();

  // Hover interaction
  const hoverTargets = 'a, button, .project-card, .skill-card, .achievement-card, .interest-card, input, textarea, .nav-link, .btn, .social-link';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      outer.classList.add('hovered');
      inner.classList.add('hovered');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      outer.classList.remove('hovered');
      inner.classList.remove('hovered');
    }
  });

  // Click effect
  document.addEventListener('mousedown', () => {
    outer.style.transform = 'translate(-50%,-50%) scale(0.8)';
    inner.style.transform = 'translate(-50%,-50%) scale(1.5)';
  });
  document.addEventListener('mouseup', () => {
    outer.style.transform = 'translate(-50%,-50%) scale(1)';
    inner.style.transform = 'translate(-50%,-50%) scale(1)';
  });
}

// ══════════════════════════════════════════════════════════
// 3. PARTICLE CANVAS (Hero Background)
// ══════════════════════════════════════════════════════════
function initParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = 80;
  const particles = [];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * canvas.width;
      this.y  = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 1.5 + 0.5;
      this.alpha  = Math.random() * 0.5 + 0.1;
      this.color  = Math.random() > 0.6 ? '#00d4ff' : Math.random() > 0.5 ? '#7c3aed' : '#f0abfc';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,212,255,${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(loop);
  }
  loop();
}

// ══════════════════════════════════════════════════════════
// 4. TYPING EFFECT
// ══════════════════════════════════════════════════════════
function initTypingEffect(phrases) {
  const el = document.getElementById('typingText');
  if (!el) return;

  let phraseIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 2200);
        return;
      }
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? 60 : 90);
  }
  setTimeout(type, 800);
}

// ══════════════════════════════════════════════════════════
// 5. NAVBAR
// ══════════════════════════════════════════════════════════
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  // Scroll effect
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // Highlight active section
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY  = window.scrollY + 120;
    sections.forEach(sec => {
      const top    = sec.offsetTop;
      const height = sec.offsetHeight;
      const link   = document.querySelector(`.nav-link[href="#${sec.id}"]`);
      if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    });
  }
}

// ══════════════════════════════════════════════════════════
// 6. SCROLL REVEAL
// ══════════════════════════════════════════════════════════
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .edu-card, .skill-card, .project-card, .achievement-card, .interest-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        if (entry.target.classList.contains('skill-card') && !skillsAnimated) {
          setTimeout(animateSkillBars, 200);
          skillsAnimated = true;
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

// ══════════════════════════════════════════════════════════
// 7. SKILL BARS ANIMATION
// ══════════════════════════════════════════════════════════
function animateSkillBars() {
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    const level = bar.dataset.level;
    bar.style.width = level + '%';
  });
}

// ══════════════════════════════════════════════════════════
// 8. BACK TO TOP
// ══════════════════════════════════════════════════════════
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ══════════════════════════════════════════════════════════
// 9. HERO ELEMENT STAGGER
// ══════════════════════════════════════════════════════════
function revealHeroElements() {
  const elements = document.querySelectorAll('.hero .reveal-up');
  elements.forEach((el, i) => {
    setTimeout(() => el.classList.add('revealed'), i * 130);
  });
}

// ══════════════════════════════════════════════════════════
// 10. CONTACT FORM VALIDATION
// ══════════════════════════════════════════════════════════
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  const validators = {
    formName:    { el: null, err: 'errName',    fn: v => v.trim().length >= 2 ? '' : 'Name must be at least 2 characters.' },
    formEmail:   { el: null, err: 'errEmail',   fn: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address.' },
    formSubject: { el: null, err: 'errSubject', fn: v => v.trim().length >= 3 ? '' : 'Subject must be at least 3 characters.' },
    formMessage: { el: null, err: 'errMessage', fn: v => v.trim().length >= 10 ? '' : 'Message must be at least 10 characters.' },
  };

  Object.keys(validators).forEach(id => {
    validators[id].el = document.getElementById(id);
    validators[id].el.addEventListener('blur', () => validate(id));
    validators[id].el.addEventListener('input', () => {
      if (validators[id].el.classList.contains('error')) validate(id);
    });
  });

  function validate(id) {
    const v = validators[id];
    const val = v.el.value;
    const msg = v.fn(val);
    document.getElementById(v.err).textContent = msg;
    v.el.classList.toggle('error', !!msg);
    return !msg;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const allValid = Object.keys(validators).map(id => validate(id)).every(Boolean);
    if (!allValid) return;

    const btn = form.querySelector('.btn-primary');
    btn.querySelector('.btn-text').textContent = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.querySelector('.btn-text').textContent = 'Send Message ✦';
      btn.disabled = false;
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1600);
  });
}

// ══════════════════════════════════════════════════════════
// 11. SKILLS CATEGORY FILTER
// ══════════════════════════════════════════════════════════
function initSkillsFilter() {
  const catBtns = document.querySelectorAll('.skill-cat-btn');
  const cards   = document.querySelectorAll('.skill-card');

  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.cat;

      cards.forEach(card => {
        const show = filter === 'All' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });
}

// ══════════════════════════════════════════════════════════
// 12. FETCH & RENDER DATA FROM JSON
// ══════════════════════════════════════════════════════════
async function loadPortfolioData() {
  try {
    const res  = await fetch('data.json');
    portfolioData = await res.json();
    renderAll(portfolioData);
  } catch (err) {
    console.warn('Could not load data.json, using fallback.', err);
  }
}

function renderAll(data) {
  renderAbout(data);
  renderHeroStats(data);
  renderEducation(data);
  renderSkills(data);
  renderProjects(data);
  renderAchievements(data);
  renderInterests(data);
  renderContact(data);
  renderSocials(data);
  initTypingEffect([
    data.title,
    'AI Enthusiast & Developer',
    'Future Tech Innovator',
    'Web & AI Explorer',
  ]);
}

// About
function renderAbout(data) {
  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setText('aboutText',       data.about);
  setText('detailName',      data.name);
  setText('detailCourse',    data.education[0]?.degree || '—');
  setText('detailUniversity',data.university);
  setText('detailEmail',     data.email);
  setText('detailLocation',  data.location);
}

// Hero Stats
function renderHeroStats(data) {
  const el = document.getElementById('heroStats');
  if (!el || !data.stats) return;
  el.innerHTML = data.stats.map(s => `
    <div class="hero-stat-item">
      <span class="hero-stat-value">${s.value}</span>
      <span class="hero-stat-label">${s.label}</span>
    </div>
  `).join('');
}

// Education
function renderEducation(data) {
  const container = document.getElementById('educationTimeline');
  if (!container) return;
  container.innerHTML = data.education.map((edu, i) => `
    <div class="edu-card" style="transition-delay:${i * 0.15}s">
      <div class="edu-top">
        <span class="edu-year">📅 ${edu.year}</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="edu-status ${edu.status === 'Currently Pursuing' ? 'current' : 'done'}">${edu.status}</span>
        </div>
      </div>
      <div class="edu-degree">${edu.degree}</div>
      <div class="edu-institution">🏛️ ${edu.institution}</div>
      <div class="edu-desc">${edu.description}</div>
    </div>
  `).join('');
  // Re-observe new elements
  reinitReveal('.edu-card');
}

// Skills
function renderSkills(data) {
  const grid      = document.getElementById('skillsGrid');
  const catsEl    = document.getElementById('skillsCategories');
  if (!grid || !data.skills) return;

  const cats = ['All', ...new Set(data.skills.map(s => s.category))];

  catsEl.innerHTML = cats.map(c => `
    <button class="skill-cat-btn ${c === 'All' ? 'active' : ''}" data-cat="${c}">${c}</button>
  `).join('');

  grid.innerHTML = data.skills.map((skill, i) => `
    <div class="skill-card" data-category="${skill.category}" style="transition-delay:${i * 0.06}s">
      <div class="skill-top">
        <span class="skill-name">${skill.name}</span>
        <span class="skill-percent">${skill.level}%</span>
      </div>
      <div class="skill-bar-track">
        <div class="skill-bar-fill" data-level="${skill.level}" style="width:0%"></div>
      </div>
      <span class="skill-category-tag">${skill.category}</span>
    </div>
  `).join('');

  initSkillsFilter();
  reinitReveal('.skill-card');
}

// Projects
function renderProjects(data) {
  const grid = document.getElementById('projectsGrid');
  if (!grid || !data.projects) return;
  grid.innerHTML = data.projects.map((proj, i) => `
    <div class="project-card" style="transition-delay:${i * 0.12}s">
      <div class="project-img-wrap">
        <img
          src="${proj.image}"
          alt="${proj.title}"
          class="project-img"
          loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
        />
        <div class="project-img-fallback" style="display:none">🚀</div>
        <div class="project-overlay"></div>
      </div>
      <div class="project-body">
        <div class="project-num">// Project 0${i + 1}</div>
        <div class="project-title">${proj.title}</div>
        <p class="project-desc">${proj.description}</p>
        <div class="project-tech">
          ${proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="${proj.demo}" class="project-link demo" target="_blank" rel="noopener">Live Demo</a>
          <a href="${proj.github}" class="project-link github" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
    </div>
  `).join('');
  reinitReveal('.project-card');
}

// Achievements
function renderAchievements(data) {
  const grid = document.getElementById('achievementsGrid');
  if (!grid || !data.achievements) return;
  grid.innerHTML = data.achievements.map((ach, i) => `
    <div class="achievement-card" style="transition-delay:${i * 0.1}s">
      <span class="ach-icon">${ach.icon}</span>
      <div class="ach-year">${ach.year}</div>
      <div class="ach-title">${ach.title}</div>
      <p class="ach-desc">${ach.desc}</p>
    </div>
  `).join('');
  reinitReveal('.achievement-card');
}

// Interests
function renderInterests(data) {
  const grid = document.getElementById('interestsGrid');
  if (!grid || !data.interests) return;
  grid.innerHTML = data.interests.map((item, i) => `
    <div class="interest-card" style="transition-delay:${i * 0.08}s">
      <span class="interest-icon">${item.icon}</span>
      <div class="interest-title">${item.title}</div>
      <p class="interest-desc">${item.desc}</p>
    </div>
  `).join('');
  reinitReveal('.interest-card');
}

// Contact Info
function renderContact(data) {
  const setContactVal = (parentId, val) => {
    const el = document.getElementById(parentId);
    if (el) el.querySelector('.contact-val').textContent = val;
  };
  setContactVal('contactEmail',    data.email);
  setContactVal('contactPhone',    data.phone);
  setContactVal('contactLocation', data.location);
}

// Social Links
function renderSocials(data) {
  const container = document.getElementById('socialLinks');
  if (!container || !data.socials) return;

  const icons = {
    github: '🐙', linkedin: '💼', twitter: '🐦', instagram: '📸',
  };
  container.innerHTML = Object.entries(data.socials).map(([platform, url]) => `
    <a href="${url}" target="_blank" rel="noopener" class="social-link">
      <span>${icons[platform] || '🔗'}</span>
      <span>${platform.charAt(0).toUpperCase() + platform.slice(1)}</span>
    </a>
  `).join('');
}

// ─── Reinit Reveal for Dynamically Added Elements ─────────
function reinitReveal(selector) {
  const elements = document.querySelectorAll(selector);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        if (entry.target.classList.contains('skill-card') && !skillsAnimated) {
          setTimeout(animateSkillBars, 300);
          skillsAnimated = true;
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ══════════════════════════════════════════════════════════
// 13. HERO NAME GLITCH EFFECT
// ══════════════════════════════════════════════════════════
function initGlitchEffect() {
  const nameEl = document.getElementById('heroName');
  if (!nameEl) return;
  const original = nameEl.textContent;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';

  nameEl.addEventListener('mouseenter', () => {
    let iterations = 0;
    const total = 10;
    const iv = setInterval(() => {
      nameEl.textContent = original.split('').map((char, i) => {
        if (char === ' ') return ' ';
        if (i < iterations) return original[i];
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      iterations += 0.5;
      if (iterations >= original.length) {
        clearInterval(iv);
        nameEl.textContent = original;
      }
    }, 40);
  });
}

// ══════════════════════════════════════════════════════════
// 14. PROJECT CARD TILT
// ══════════════════════════════════════════════════════════
function initCardTilt() {
  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.project-card').forEach(card => {
      const rect   = card.getBoundingClientRect();
      const cardX  = rect.left + rect.width / 2;
      const cardY  = rect.top  + rect.height / 2;
      const distX  = e.clientX - cardX;
      const distY  = e.clientY - cardY;
      const maxDist = 300;

      if (Math.abs(distX) < maxDist && Math.abs(distY) < maxDist) {
        const tiltX = (distY / maxDist) * 6;
        const tiltY = -(distX / maxDist) * 6;
        card.style.transform = `translateY(-10px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
        card.style.perspective = '1000px';
      } else {
        card.style.transform = '';
      }
    });
  });

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ══════════════════════════════════════════════════════════
// 15. SMOOTH ANCHOR SCROLL
// ══════════════════════════════════════════════════════════
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// ══════════════════════════════════════════════════════════
// 16. DOWNLOAD CV PLACEHOLDER
// ══════════════════════════════════════════════════════════
function initDownloadCV() {
  const btn = document.getElementById('downloadCV');
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    // Create a placeholder text file as CV demo
    const content = `CURRICULUM VITAE\n\nName: Amandip Singh\nCourse: B.Sc. (Hons) CS & AI\nUniversity: Central University of Andhra Pradesh\n\nSkills: HTML, CSS, JavaScript, Python, C/C++, AI Basics, Git\n\nProjects:\n1. AI Study Assistant\n2. Smart Portfolio Website\n3. Student Task Manager\n\nContact: amandip@example.com`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = 'Amandip_Singh_CV.txt';
    a.click();
    URL.revokeObjectURL(url);
  });
}

// ══════════════════════════════════════════════════════════
// INIT — ENTRY POINT
// ══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  // Order matters: loader first, then everything else
  initCursor();
  runLoader();

  loadPortfolioData().then(() => {
    // These depend on DOM elements rendered after data fetch:
    initScrollReveal();
    initContactForm();
    initGlitchEffect();
    initCardTilt();
  });

  initNavbar();
  initParticles();
  initBackToTop();
  initSmoothScroll();
  initDownloadCV();
});
