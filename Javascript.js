/* ================================================
   CAR SALON – script.js
   Premium Luxury Automotive Detailing Studio
   Asansol | "Your Car Deserves Better"
   ================================================ */

'use strict';

/* ─── LOADING SCREEN ─────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initAnimations();
  }, 2200);
});

// Prevent scroll during load
document.body.style.overflow = 'hidden';

/* ─── AOS INIT ───────────────────────────────── */
function initAnimations() {
  AOS.init({
    duration: 800,
    easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)',
    once: true,
    offset: 60,
    delay: 0,
  });
}

/* ─── CUSTOM CURSOR ──────────────────────────── */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');

  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let rafId;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    rafId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Grow ring on hoverable elements
  const hoverables = 'a, button, .service-card, .gallery-item, .filter-btn, .why-card, .review-card, .nav-link';
  document.querySelectorAll(hoverables).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
})();

/* ─── NAVBAR ─────────────────────────────────── */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const navAnchors = document.querySelectorAll('.nav-link');

  // Scroll class
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navAnchors.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();

/* ─── SCROLL PROGRESS BAR ────────────────────── */
(function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total    = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = Math.min((scrolled / total) * 100, 100) + '%';
  }, { passive: true });
})();

/* ─── BACK TO TOP ────────────────────────────── */
(function initBackTop() {
  const btn = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ─── COUNTER ANIMATION ──────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  if (!counters.length) return;

  const ease = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

  function animateCounter(el) {
    const target   = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000;
    let   start    = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      el.textContent = Math.floor(ease(progress) * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* ─── PROGRESS BARS ──────────────────────────── */
(function initProgressBars() {
  const bars = document.querySelectorAll('.progress-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const w = entry.target.getAttribute('data-width');
        entry.target.style.width = w + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(b => observer.observe(b));
})();

/* ─── GALLERY FILTER ─────────────────────────── */
(function initGallery() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items      = document.querySelectorAll('.gallery-item');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      items.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'zoomIn 0.4s ease both';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // Lightbox
  const lightbox     = document.getElementById('lightbox');
  const lightboxImg  = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').src;
      lightboxImg.src = src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
})();

/* ─── SWIPER – TESTIMONIALS ──────────────────── */
(function initSwiper() {
  if (typeof Swiper === 'undefined') return;

  new Swiper('.testimonial-swiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 24,
    speed: 700,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      768: { slidesPerView: 2 },
      1100: { slidesPerView: 3 },
    },
    grabCursor: true,
    effect: 'slide',
  });
})();

/* ─── CONTACT FORM – WHATSAPP REDIRECT ──────── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('formName').value.trim();
    const phone   = document.getElementById('formPhone').value.trim();
    const service = document.getElementById('formService').value;
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !phone) {
      showFormMsg('Please fill in your name and phone number.', 'error');
      return;
    }

    const waText = encodeURIComponent(
      `Hello Car Salon! 🚗\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Service: ${service || 'Not specified'}\n` +
      (message ? `Message: ${message}` : '')
    );

    window.open(`https://wa.me/917407971178?text=${waText}`, '_blank');
    showFormMsg('Redirecting to WhatsApp… 🎉', 'success');
    form.reset();
  });

  function showFormMsg(text, type) {
    let msg = form.querySelector('.form-msg');
    if (!msg) {
      msg = document.createElement('p');
      msg.className = 'form-msg';
      msg.style.cssText = `
        margin-top: 0.8rem; padding: 0.7rem 1rem;
        border-radius: 2px; font-size: 0.88rem;
        font-family: var(--font-body); letter-spacing: 0.05em;
      `;
      form.appendChild(msg);
    }
    msg.textContent = text;
    msg.style.background = type === 'success' ? 'rgba(37,211,102,0.12)' : 'rgba(193,18,31,0.12)';
    msg.style.border      = type === 'success' ? '1px solid rgba(37,211,102,0.3)' : '1px solid rgba(193,18,31,0.3)';
    msg.style.color       = type === 'success' ? '#25d366' : '#ff4d5a';
    setTimeout(() => msg.remove(), 5000);
  }
})();

/* ─── SMOOTH ANCHOR SCROLLING ────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '80', 10);
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ─── HERO PARALLAX ──────────────────────────── */
(function initParallax() {
  const heroImg = document.querySelector('.hero-img');
  if (!heroImg) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.25}px)`;
    }
  }, { passive: true });
})();

/* ─── TILT EFFECT ON SERVICE CARDS ──────────── */
(function initTilt() {
  const cards = document.querySelectorAll('.service-card');
  if (!cards.length || window.innerWidth < 768) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -6;
      const rotateY = ((x - cx) / cx) *  6;
      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
    });
  });
})();

/* ─── DYNAMIC NOISE / GRAIN OVERLAY ─────────── */
(function initGrain() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
    position: fixed; inset: 0;
    width: 100%; height: 100%;
    pointer-events: none;
    z-index: 1;
    opacity: 0.022;
    mix-blend-mode: overlay;
  `;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let   w, h, rafId;

  function resize() {
    w = canvas.width  = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function renderGrain() {
    const img  = ctx.createImageData(w, h);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const v = Math.random() * 255 | 0;
      data[i] = data[i+1] = data[i+2] = v;
      data[i+3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    rafId = requestAnimationFrame(renderGrain);
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();
  renderGrain();
})();

/* ─── KEYBOARD ACCESSIBILITY ─────────────────── */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});
document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

/* ─── SERVICE CARD HOVER GLOW POSITION ──────── */
(function initCardGlow() {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    const glow = card.querySelector('.card-glow');
    if (!glow) return;
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      glow.style.left = (x - 50) + 'px';
      glow.style.top  = (y - 50) + 'px';
      glow.style.position = 'absolute';
    });
  });
})();

/* ─── FLOATING WHATSAPP HIDE ON SCROLL UP ────── */
(function initWAFloat() {
  const wa = document.getElementById('whatsappFloat');
  if (!wa) return;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current < lastScroll || current < 200) {
      wa.style.opacity = '1';
      wa.style.transform = '';
    } else {
      wa.style.opacity = '0.7';
    }
    lastScroll = current;
  }, { passive: true });
})();

/* ─── INJECT KEYFRAME for gallery zoom ───────── */
(function injectStyles() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes zoomIn {
      from { opacity: 0; transform: scale(0.92); }
      to   { opacity: 1; transform: scale(1); }
    }
    .keyboard-nav *:focus {
      outline: 2px solid var(--red) !important;
      outline-offset: 3px !important;
    }
  `;
  document.head.appendChild(style);
})();

console.log('%cCAR SALON 🚗', 'color:#C1121F;font-size:24px;font-weight:900;font-family:Orbitron,sans-serif;');
console.log('%cYour Car Deserves Better — Asansol', 'color:#F5F5F5;font-size:12px;letter-spacing:2px;');