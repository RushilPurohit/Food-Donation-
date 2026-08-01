// ============================================================
//  FOODSHARE — Main JavaScript
// ============================================================

/* ── Loading Screen ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    if (ls) ls.classList.add('hidden');
  }, 1400);
});

/* ── Navbar Scroll Shadow + Active Link ── */
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
  toggleScrollTop();
});

// Highlight current page link
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.href === location.href) link.classList.add('active');
});

/* ── Hamburger Menu ── */
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
}

/* ── Scroll-To-Top ── */
const scrollTopBtn = document.getElementById('scroll-top');
function toggleScrollTop() {
  if (!scrollTopBtn) return;
  scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
}
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Animated Counters ── */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const suffix = el.getAttribute('data-suffix') || '';
  let current  = 0;
  const duration = 2000;
  const step   = Math.ceil(target / (duration / 16));
  const timer  = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current.toLocaleString() + suffix;
  }, 16);
}

/* ── Intersection Observer ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));

/* Counter observer */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

/* Progress bar observer */
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.progress-fill');
      if (fill) fill.style.width = fill.getAttribute('data-width');
      progressObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.progress-item').forEach(el => progressObserver.observe(el));

/* ── FAQ Accordion ── */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ── Gallery Lightbox ── */
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
document.querySelectorAll('.gallery-item[data-src]').forEach(item => {
  item.addEventListener('click', () => {
    if (!lightbox) return;
    lightboxImg.src = item.getAttribute('data-src');
    lightbox.classList.add('active');
  });
});
if (lightbox) {
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
      lightbox.classList.remove('active');
    }
  });
}

/* ── Form Validation ── */
function validateField(field) {
  const group  = field.closest('.form-group');
  if (!group) return true;
  const error  = group.querySelector('.form-error');
  const val    = field.value.trim();
  let   ok     = true;
  let   msg    = '';

  if (field.hasAttribute('required') && !val) {
    ok = false; msg = 'This field is required.';
  } else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    ok = false; msg = 'Enter a valid email address.';
  } else if (field.type === 'tel' && val && !/^\+?[\d\s-]{7,15}$/.test(val)) {
    ok = false; msg = 'Enter a valid phone number.';
  }

  group.classList.toggle('error',   !ok);
  group.classList.toggle('success',  ok && !!val);
  if (error) error.textContent = msg;
  return ok;
}

document.querySelectorAll('.validated-form').forEach(form => {
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => validateField(field));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let allOk = true;
    form.querySelectorAll('input, select, textarea').forEach(field => {
      if (!validateField(field)) allOk = false;
    });
    if (allOk) {
      const msg = form.querySelector('.form-success-msg');
      form.querySelector('.form-fields').style.display = 'none';
      if (msg) msg.style.display = 'block';
    }
  });
});

/* ── Newsletter Form ── */
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input[type=email]');
    if (input && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      input.value = '';
      showToast('🎉 Subscribed successfully! Thank you.');
    } else {
      showToast('Please enter a valid email.', 'error');
    }
  });
}

/* ── Toast Notifications ── */
function showToast(msg, type = 'success') {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed;bottom:90px;right:28px;z-index:9999;
    background:${type==='error'?'#C62828':' #2E7D32'};
    color:#fff;padding:14px 22px;border-radius:10px;
    font-size:.9rem;font-weight:600;box-shadow:0 4px 20px rgba(0,0,0,.2);
    animation:fadeInUp .4s ease;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

/* ── Smooth anchor scroll (for same-page) ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
