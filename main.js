/* ═══════════════════════════════════════════════════════════════
   ZEYAD MOHAMED PORTFOLIO — main.js  (Black & Yellow Edition)
   Uses NATIVE browser scroll — reliable on all devices/browsers
═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ──────────────── NAVBAR ──────────────── */
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ──────────────── SCROLL PROGRESS BAR ──────────────── */
  const progressBar = document.getElementById('scrollProgress');

  function onScroll() {
    const sy = window.scrollY;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (sy / maxScroll) * 100 : 0;
    progressBar.style.width = pct + '%';

    // Navbar
    if (sy > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* ──────────────── SMOOTH ANCHOR SCROLL ──────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

  /* ──────────────── CUSTOM CURSOR ──────────────── */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top  = mouseY + 'px';
    });

    function cursorLoop() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top  = ringY + 'px';
      requestAnimationFrame(cursorLoop);
    }
    cursorLoop();

    document
      .querySelectorAll('a, button, .magnetic, .glass-card, .skill-tag, .btn')
      .forEach((el) => {
        el.addEventListener('mouseenter', () =>
          document.body.classList.add('cursor-hover')
        );
        el.addEventListener('mouseleave', () =>
          document.body.classList.remove('cursor-hover')
        );
      });
  } else {
    // Touch device — hide cursor elements
    if (cursorDot)  cursorDot.style.display  = 'none';
    if (cursorRing) cursorRing.style.display = 'none';
  }

  /* ──────────────── MAGNETIC BUTTONS ──────────────── */
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) * 0.35;
      const dy = (e.clientY - cy) * 0.35;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  /* ──────────────── LIQUID RIPPLE ON CLICK ──────────────── */
  document.querySelectorAll('.btn, .contact-item').forEach((el) => {
    el.style.position = 'relative';
    el.style.overflow = 'hidden';
    el.addEventListener('click', (e) => {
      const rect = el.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = e.clientX - rect.left - 30 + 'px';
      ripple.style.top  = e.clientY - rect.top  - 30 + 'px';
      el.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  /* ──────────────── PARTICLE CANVAS ──────────────── */
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const particles = [];
    const COUNT = 70;

    function resizeCanvas() {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    class Particle {
      constructor() { this.reset(true); }
      reset(initial) {
        this.x      = Math.random() * canvas.width;
        this.y      = Math.random() * canvas.height;
        this.size   = Math.random() * 1.4 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.28;
        this.speedY = (Math.random() - 0.5) * 0.28;
        this.alpha  = initial ? Math.random() * 0.35 : 0;
        this.maxAlpha = Math.random() * 0.35 + 0.05;
        this.life   = initial ? Math.floor(Math.random() * 300) : 0;
        this.maxLife = Math.random() * 350 + 200;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life++;
        const ratio = this.life / this.maxLife;
        if (ratio < 0.15) {
          this.alpha = Math.min(this.alpha + 0.008, this.maxAlpha);
        } else if (ratio > 0.75) {
          this.alpha *= 0.975;
        }
        if (this.life >= this.maxLife || this.alpha < 0.005) this.reset(false);
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle   = '#f5d000';
        ctx.shadowBlur  = 5;
        ctx.shadowColor = '#f5d000';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < COUNT; i++) particles.push(new Particle());

    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.save();
            ctx.globalAlpha = (1 - d / 110) * 0.10;
            ctx.strokeStyle = '#f5d000';
            ctx.lineWidth   = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    }

    function particleLoop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => { p.update(); p.draw(); });
      drawConnections();
      requestAnimationFrame(particleLoop);
    }
    particleLoop();
  }

  /* ──────────────── ORB CURSOR PARALLAX ──────────────── */
  const orbs = document.querySelectorAll('.orb');
  let orbRafX = 0, orbRafY = 0;
  let targetOrbX = 0, targetOrbY = 0;

  document.addEventListener('mousemove', (e) => {
    targetOrbX = (e.clientX / window.innerWidth  - 0.5) * 2;
    targetOrbY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function orbParallax() {
    orbRafX += (targetOrbX - orbRafX) * 0.05;
    orbRafY += (targetOrbY - orbRafY) * 0.05;
    orbs.forEach((orb, i) => {
      const d = (i + 1) * 14;
      orb.style.transform = `translate(${orbRafX * d}px, ${orbRafY * d}px)`;
    });
    requestAnimationFrame(orbParallax);
  }
  orbParallax();

  /* ──────────────── FLOATING CHIP PARALLAX ──────────────── */
  const chips = document.querySelectorAll('.floating-chip');
  document.addEventListener('mousemove', (e) => {
    const rx = (e.clientX / window.innerWidth  - 0.5) * 22;
    const ry = (e.clientY / window.innerHeight - 0.5) * 22;
    chips.forEach((chip, i) => {
      const d = (i + 1) * 0.5;
      chip.style.transform = `translate(${rx * d}px, ${ry * d}px)`;
    });
  });

  /* ──────────────── HERO SCROLL PARALLAX ──────────────── */
  const heroContent = document.querySelector('.hero-content');
  const heroImage   = document.querySelector('.hero-image-wrap');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (heroContent) {
      heroContent.style.transform = `translateY(${sy * 0.15}px)`;
      heroContent.style.opacity   = Math.max(0, 1 - sy / 600).toFixed(3);
    }
    if (heroImage) {
      heroImage.style.transform = `translateY(${sy * 0.08}px)`;
      heroImage.style.opacity   = Math.max(0, 1 - sy / 700).toFixed(3);
    }
  }, { passive: true });

  /* ──────────────── SCROLL REVEAL — Intersection Observer ──────────────── */
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-fade, .reveal-left, .reveal-right, .reveal-scale'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.10, rootMargin: '0px 0px -50px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ──────────────── SKILL BARS ──────────────── */
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-fill').forEach((fill) => {
            fill.style.width = fill.dataset.width + '%';
          });
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  document.querySelectorAll('.skill-group').forEach((g) => skillObserver.observe(g));

  /* ──────────────── COUNTER ANIMATION ──────────────── */
  function animateCounter(el, target, duration) {
    let start = 0;
    const step = (target / duration) * 16;
    const id = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target + '+';
        clearInterval(id);
      } else {
        el.textContent = Math.floor(start);
      }
    }, 16);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-count]').forEach((el) => {
            animateCounter(el, parseInt(el.dataset.count), 1600);
          });
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll('.hero-stats').forEach((s) => counterObserver.observe(s));

  /* ──────────────── GLASS CARD 3D TILT ──────────────── */
  document.querySelectorAll('.glass-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `
        perspective(700px)
        rotateX(${-dy * 4}deg)
        rotateY(${dx  * 4}deg)
        translateY(-4px)
        scale(1.01)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), background 0.3s, box-shadow 0.3s';
      card.style.transform  = '';
      setTimeout(() => (card.style.transition = ''), 500);
    });
  });

  /* ──────────────── PROFILE IMAGE REVEAL ──────────────── */
  const heroPhoto = document.getElementById('heroPhoto');
  if (heroPhoto) {
    heroPhoto.style.clipPath = 'circle(0% at 50% 50%)';
    heroPhoto.style.transition = 'clip-path 1.4s cubic-bezier(0.23,1,0.32,1) 0.5s';
    requestAnimationFrame(() => {
      setTimeout(() => {
        heroPhoto.style.clipPath = 'circle(60% at 50% 50%)';
      }, 300);
    });
  }

  /* ──────────────── ACTIVE NAV HIGHLIGHT ──────────────── */
  const sections    = document.querySelectorAll('section[id]');
  const navLinkEls  = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinkEls.forEach((link) => {
            const href = link.getAttribute('href') || '';
            link.style.color = href.includes(entry.target.id) ? 'var(--accent-1)' : '';
          });
        }
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ──────────────── ACCESSIBILITY: REDUCE MOTION ──────────────── */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--dur-fast', '0.01s');
    document.documentElement.style.setProperty('--dur-mid',  '0.01s');
    document.documentElement.style.setProperty('--dur-slow', '0.01s');
    revealEls.forEach((el) => el.classList.add('revealed'));
  }

  console.log(
    '%c Zeyad Mohamed · Black & Yellow Edition ⚡ ',
    'background: #f5d000; color: #080808; padding: 6px 14px; border-radius: 6px; font-weight: 900; font-size: 13px;'
  );
})();
