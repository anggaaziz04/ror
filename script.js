'use strict';

/* ═══════════════════════════════════════════════════════
   1. PAGE LOADER
═══════════════════════════════════════════════════════ */
(function initLoader() {
  const loader = document.getElementById('pageLoader');
  const fill   = document.getElementById('loaderFill');
  if (!loader) return;

  let pct = 0;
  const iv = setInterval(() => {
    pct += Math.random() * 18 + 8;
    if (pct > 100) pct = 100;
    if (fill) fill.style.width = pct + '%';
    if (pct >= 100) {
      clearInterval(iv);
      setTimeout(() => loader.classList.add('hidden'), 400);
    }
  }, 120);
})();

/* ═══════════════════════════════════════════════════════
   2. CUSTOM CURSOR
═══════════════════════════════════════════════════════ */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring || window.matchMedia('(pointer:coarse)').matches) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  // ring lags behind for smooth effect
  (function animRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  // hover detection
  const hoverEls = document.querySelectorAll('a, button, .program-card, .tokoh-card, .galeri-thumb, .filter-btn');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });

  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
})();

/* ═══════════════════════════════════════════════════════
   3. SCROLL PROGRESS BAR
═══════════════════════════════════════════════════════ */
function updateScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (window.scrollY / total * 100) + '%';
}

/* ═══════════════════════════════════════════════════════
   4. NAVBAR
═══════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const links     = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateScrollProgress();
    updateActiveLink();
    toggleBackToTop();
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  links.forEach(l => l.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    document.body.style.overflow = '';
  }));

  function updateActiveLink() {
    let cur = '';
    document.querySelectorAll('section[id]').forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) cur = s.id;
    });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
  }
})();

/* ═══════════════════════════════════════════════════════
   5. PARTICLE CANVAS (hero)
═══════════════════════════════════════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts = [];

  function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }

  class P {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.8 + 0.4;
      this.vx = (Math.random() - .5) * .4;
      this.vy = (Math.random() - .5) * .4;
      this.a  = Math.random() * .5 + .1;
      this.c  = Math.random() > .5 ? '251,191,36' : '37,99,235';
    }
    draw() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.c},${this.a})`;
      ctx.fill();
    }
  }

  function lines() {
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 110) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(37,99,235,${.06 * (1 - d / 110)})`;
          ctx.lineWidth = .5;
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
  }

  resize();
  pts = Array.from({ length: 70 }, () => new P());
  window.addEventListener('resize', resize, { passive: true });

  (function loop() {
    ctx.clearRect(0, 0, W, H);
    lines();
    pts.forEach(p => p.draw());
    requestAnimationFrame(loop);
  })();
})();

/* ═══════════════════════════════════════════════════════
   6. EMBLEM PARTICLES
═══════════════════════════════════════════════════════ */
(function initEmblemParticles() {
  const cont = document.getElementById('emblemParticles');
  if (!cont) return;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'emblem-particle';
    const angle = Math.random() * 360;
    const rad   = 60 + Math.random() * 50;
    const size  = Math.random() * 4 + 2;
    const dur   = Math.random() * 2000 + 1500;
    const del   = Math.random() * 2500;
    const px    = Math.cos(angle * Math.PI / 180) * (rad + 40) + 'px';
    const py    = Math.sin(angle * Math.PI / 180) * (rad + 40) + 'px';
    const sx    = Math.cos(angle * Math.PI / 180) * rad;
    const sy    = Math.sin(angle * Math.PI / 180) * rad;
    p.style.cssText = `width:${size}px;height:${size}px;left:calc(50% + ${sx}px);top:calc(50% + ${sy}px);--px:${px};--py:${py};animation:particleFloat ${dur}ms ease-out ${del}ms infinite;opacity:0;`;
    cont.appendChild(p);
  }
})();

/* ═══════════════════════════════════════════════════════
   7. SCROLL-REVEAL (Intersection Observer)
═══════════════════════════════════════════════════════ */
(function initReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = parseInt(e.target.dataset.delay || '0', 10);
        setTimeout(() => e.target.classList.add('visible'), delay);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => obs.observe(el));
})();

/* ═══════════════════════════════════════════════════════
   8. COUNTER ANIMATION
═══════════════════════════════════════════════════════ */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  let started = false;

  const obs = new IntersectionObserver(e => {
    if (e[0].isIntersecting && !started) {
      started = true;
      counters.forEach(el => {
        const target = +el.dataset.target;
        const step   = target / (1800 / 16);
        let cur = 0;
        const iv = setInterval(() => {
          cur = Math.min(cur + step, target);
          el.textContent = Math.floor(cur).toLocaleString();
          if (cur >= target) clearInterval(iv);
        }, 16);
      });
    }
  }, { threshold: 0.5 });

  const s = document.querySelector('.hero-stats');
  if (s) obs.observe(s);
})();

/* ═══════════════════════════════════════════════════════
   9. MAGNETIC BUTTONS
═══════════════════════════════════════════════════════ */
(function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r  = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width  / 2) * 0.35;
      const dy = (e.clientY - r.top  - r.height / 2) * 0.35;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
      setTimeout(() => btn.style.transition = '', 500);
    });
  });
})();

/* ═══════════════════════════════════════════════════════
   10. CARD 3D TILT
═══════════════════════════════════════════════════════ */
(function initTilt() {
  document.querySelectorAll('.program-card, .tokoh-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
      const dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
      card.style.transform = `perspective(900px) rotateX(${dy * -5}deg) rotateY(${dx * 5}deg) translateY(-8px)`;
      card.style.transition = 'transform 0.05s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
    });
  });
})();

/* ═══════════════════════════════════════════════════════
   11. TYPING EFFECT (hero slogan)
═══════════════════════════════════════════════════════ */
(function initTyping() {
  const el = document.querySelector('.hero-slogan');
  if (!el) return;
  const text = el.textContent;
  el.textContent = '';
  el.style.opacity = '1';
  el.style.animation = 'none';
  let i = 0;
  setTimeout(() => {
    const iv = setInterval(() => {
      el.textContent += text[i++];
      if (i >= text.length) clearInterval(iv);
    }, 42);
  }, 1400);
})();

/* ═══════════════════════════════════════════════════════
   12. GLITCH EFFECT (periodic)
═══════════════════════════════════════════════════════ */
(function initGlitch() {
  const el = document.querySelector('.glitch-text');
  if (!el) return;
  setInterval(() => {
    el.classList.add('glitching');
    setTimeout(() => el.classList.remove('glitching'), 300);
  }, 4000);
})();

/* ═══════════════════════════════════════════════════════
   13. TABS
═══════════════════════════════════════════════════════ */
(function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const tc = document.getElementById('tab-' + btn.dataset.tab);
      if (tc) { tc.classList.add('active'); }
    });
  });
})();

/* ═══════════════════════════════════════════════════════
   14. GALLERY FILTER + LIGHTBOX
═══════════════════════════════════════════════════════ */
(function initGallery() {
  const btns  = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.galeri-item');
  const lb    = document.getElementById('lightbox');
  const lbC   = document.getElementById('lightboxContent');
  const lbX   = document.getElementById('lightboxClose');

  btns.forEach(b => {
    b.addEventListener('click', () => {
      btns.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const f = b.dataset.filter;
      items.forEach((item, idx) => {
        const show = f === 'all' || item.dataset.category === f;
        item.classList.toggle('hidden', !show);
        if (show) {
          item.style.animation = 'none';
          setTimeout(() => { item.style.animation = `fadeIn 0.4s ease ${idx * 50}ms both`; }, 10);
        }
      });
    });
  });

  items.forEach(item => {
    item.querySelector('.galeri-thumb').addEventListener('click', () => {
      const title = item.querySelector('.galeri-info h4')?.textContent || '';
      const desc  = item.querySelector('.galeri-info span')?.textContent || '';
      const emoji = item.querySelector('.galeri-emoji')?.textContent || '🖼️';
      lbC.innerHTML = `<div style="font-size:4.5rem;margin-bottom:1.25rem;animation:bounceIn .6s ease">${emoji}</div><h3 style="font-size:1.5rem;color:#fbbf24;margin-bottom:.5rem">${title}</h3><p style="color:#94a3b8">${desc}</p>`;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLB() { lb.classList.remove('open'); document.body.style.overflow = ''; }
  lbX?.addEventListener('click', closeLB);
  lb?.addEventListener('click', e => { if (e.target === lb) closeLB(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLB(); });
})();

/* ═══════════════════════════════════════════════════════
   15. RIPPLE ON BUTTONS
═══════════════════════════════════════════════════════ */
(function initRipple() {
  if (!document.getElementById('rippleStyle')) {
    const s = document.createElement('style');
    s.id = 'rippleStyle';
    s.textContent = '@keyframes ripple{to{transform:scale(4);opacity:0}}';
    document.head.appendChild(s);
  }
  document.querySelectorAll('.btn-primary, .card-btn').forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', e => {
      const r = btn.getBoundingClientRect();
      const sz = Math.max(r.width, r.height);
      const rp = document.createElement('span');
      rp.style.cssText = `position:absolute;width:${sz}px;height:${sz}px;left:${e.clientX-r.left-sz/2}px;top:${e.clientY-r.top-sz/2}px;background:rgba(255,255,255,.22);border-radius:50%;transform:scale(0);animation:ripple .65s linear;pointer-events:none;z-index:5`;
      btn.appendChild(rp);
      setTimeout(() => rp.remove(), 700);
    });
  });
})();

/* ═══════════════════════════════════════════════════════
   16. CONTACT FORM
═══════════════════════════════════════════════════════ */
(function initForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const btnK    = document.getElementById('btnKirim');

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const sp = btnK.querySelector('span');
    const ic = btnK.querySelector('i');
    btnK.disabled = true;
    sp.textContent = 'Mengirim...';
    ic.className   = 'fas fa-spinner fa-spin';
    setTimeout(() => {
      form.style.display = 'none';
      success.classList.add('show');
    }, 1800);
  });

  const nbBtn   = document.getElementById('btnNewsletter');
  const nbEmail = document.getElementById('newsletterEmail');
  nbBtn?.addEventListener('click', () => {
    if (!nbEmail?.value.trim()) return;
    nbBtn.innerHTML = '<i class="fas fa-check"></i>';
    nbBtn.style.background = 'var(--gold)';
    nbEmail.value = '';
    nbEmail.placeholder = 'Berhasil! ✨';
    setTimeout(() => {
      nbBtn.innerHTML = '<i class="fas fa-arrow-right"></i>';
      nbBtn.style.background = '';
      nbEmail.placeholder = 'Email kamu...';
    }, 3000);
  });
})();

/* ═══════════════════════════════════════════════════════
   17. BACK TO TOP
═══════════════════════════════════════════════════════ */
function toggleBackToTop() {
  document.getElementById('backToTop')?.classList.toggle('visible', window.scrollY > 500);
}

document.getElementById('backToTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ═══════════════════════════════════════════════════════
   18. SMOOTH SCROLL (anchors)
═══════════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' });
  });
});

/* ═══════════════════════════════════════════════════════
   19. PARALLAX — section backgrounds on scroll
═══════════════════════════════════════════════════════ */
(function initParallax() {
  const blobs = document.querySelectorAll('.blob, .orb');
  function onScroll() {
    const sy = window.scrollY;
    blobs.forEach((b, i) => {
      const speed = 0.04 + i * 0.015;
      b.style.transform = `translateY(${sy * speed}px)`;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ═══════════════════════════════════════════════════════
   20. FLOATING SHAPES rotate on scroll
═══════════════════════════════════════════════════════ */
(function initShapeScroll() {
  const shapes = document.querySelectorAll('.float-shape');
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    shapes.forEach((s, i) => {
      s.style.transform = `translateY(${Math.sin(sy * 0.003 + i) * 20}px) rotate(${sy * 0.05 * (i % 2 === 0 ? 1 : -1)}deg)`;
    });
  }, { passive: true });
})();

/* ═══════════════════════════════════════════════════════
   21. HEADER TEXT SCRAMBLE on hover
═══════════════════════════════════════════════════════ */
(function initScramble() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789★*#';

  function scramble(el) {
    const orig = el.innerText;
    let iter   = 0;
    const iv = setInterval(() => {
      el.innerText = orig.split('').map((c, i) => {
        if (i < iter || c === ' ') return c;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      if (iter >= orig.length) { el.innerText = orig; clearInterval(iv); }
      iter += 0.4;
    }, 30);
  }

  document.querySelectorAll('.section-title').forEach(el => {
    el.addEventListener('mouseenter', () => scramble(el));
  });
})();

/* ═══════════════════════════════════════════════════════
   22. INIT
═══════════════════════════════════════════════════════ */
window.addEventListener('load', () => {
  if (window.scrollY > 50) document.getElementById('navbar')?.classList.add('scrolled');
  updateScrollProgress();
  toggleBackToTop();
  console.log('%c★ Generasi Muda Hebat ★', 'color:#fbbf24;font-size:18px;font-weight:bold;background:#06090f;padding:6px 12px;border-radius:4px');
  console.log('%cBerkarya · Menginspirasi · Membangun 🇮🇩', 'color:#60a5fa;font-size:13px;');
});
