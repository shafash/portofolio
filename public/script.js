/* ================================================================
   ACHMAD NURUL YAKIN — PROFESSIONAL DRIVER PORTFOLIO
   script.js  |  Scroll reveal · Sticky nav · Mobile menu · Counter
================================================================ */

/* ---- Sticky navigation ------------------------------------- */
(function initNav() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load in case page is already scrolled
})();

/* ---- Mobile menu toggle ------------------------------------ */
(function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    // Animate hamburger to X
    toggle.classList.toggle('active', open);
  });

  /* Close menu when any nav-link is clicked */
  links.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('active');
    });
  });

  /* Close menu on outside click */
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      links.classList.remove('open');
      toggle.classList.remove('active');
    }
  });
})();

/* ---- Scroll-reveal (Intersection Observer) ----------------- */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          /* Stagger siblings inside the same parent */
          const siblings = entry.target.parentElement.querySelectorAll('.reveal:not(.visible)');
          siblings.forEach((sibling, idx) => {
            if (sibling === entry.target) {
              sibling.style.transitionDelay = '0s';
            }
          });
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();

/* ---- Staggered reveal for grid children -------------------- */
(function initStaggeredReveal() {
  const grids = [
    '.achievements-grid',
    '.skills-wrapper',
    '.contact-grid',
    '.area-grid',
    '.about-cards',
  ];

  grids.forEach(selector => {
    const parent = document.querySelector(selector);
    if (!parent) return;

    const children = parent.querySelectorAll('.reveal');
    children.forEach((child, idx) => {
      /* Apply a small stagger delay relative to index */
      child.style.transitionDelay = `${idx * 0.08}s`;
    });
  });
})();

/* ---- Active nav link highlight on scroll ------------------- */
(function initActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-link--cta)');
  if (!sections.length || !navLinks.length) return;

  const onScroll = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('nav-link--active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('nav-link--active');
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---- Animated counters for hero stats ---------------------- */
(function initCounters() {
  /* Only the stat that makes sense to animate is the "24+" one.
     Others are non-numeric. This targets elements with a data-target. */
  const statNums = document.querySelectorAll('.stat-num');
  if (!statNums.length) return;

  const formatValue = (el) => {
    /* Read displayed text, keep trailing "+" if present */
    const raw = el.textContent.trim();
    const hasSuffix = el.querySelector('.stat-plus');
    const num = parseInt(raw.replace(/\D/g, ''), 10);
    return { num, hasSuffix: !!hasSuffix };
  };

  const animateCounter = (el, target, hasSuffix) => {
    const duration = 1800;
    const start    = performance.now();
    const from     = 0;

    const tick = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      /* Ease-out cubic */
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = Math.round(from + (target - from) * eased);
      el.childNodes[0].nodeValue = current;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const { num, hasSuffix } = formatValue(el);
        if (!isNaN(num) && num > 0) {
          animateCounter(el, num, hasSuffix);
        }
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach(el => observer.observe(el));
})();

/* ---- Smooth scroll polyfill for older browsers ------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href').slice(1);
    const target   = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
