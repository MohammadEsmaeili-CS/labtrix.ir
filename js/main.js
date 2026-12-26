document.addEventListener('DOMContentLoaded', () => {
  const statusEl = document.getElementById('a11y-status');
  const announce = (msg) => {
    if (!statusEl) return;
    statusEl.textContent = '';
    requestAnimationFrame(() => {
      statusEl.textContent = msg;
    });
  };

  // Preloader
  const preloader = document.getElementById('preloader');
  document.body.style.overflow = 'hidden';

  const hidePreloader = () => {
    if (!preloader || preloader.classList.contains('hidden')) return;
    preloader.classList.add('hidden');
    preloader.setAttribute('aria-busy', 'false');
    preloader.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    announce('محتوای صفحه بارگذاری شد');
  };

  window.addEventListener('load', () => setTimeout(hidePreloader, 1850));
  setTimeout(hidePreloader, 2600);

  // Language
  const langNames = { fa: 'فارسی', en: 'English', ar: 'العربية' };
  const savedLang = localStorage.getItem('labtrix-lang') || 'fa';
  if (window.LabTrixI18n) {
    window.LabTrixI18n.setLanguage(savedLang);
  }

  const syncLangButtons = (lang) => {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };
  syncLangButtons(savedLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (window.LabTrixI18n) {
        window.LabTrixI18n.setLanguage(lang);
      }
      syncLangButtons(lang);
      announce(langNames[lang] ? `زبان به ${langNames[lang]} تغییر کرد` : 'Language changed');
    });
  });

  // Header scroll
  const header = document.getElementById('header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav
  const toggle = document.getElementById('mobileToggle');
  const nav = document.getElementById('nav');

  const closeNav = () => {
    if (!nav || !toggle) return;
    nav.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        const first = nav.querySelector('.nav-link');
        if (first) first.focus();
      }
    });

    nav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        toggle.focus();
      }
    });
  }

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const navObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', isActive);
            if (isActive) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
          });
        }
      });
    },
    { rootMargin: '-42% 0px -48% 0px' }
  );
  sections.forEach(sec => navObserver.observe(sec));

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(el => revealObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('revealed'));
  }

  // Skip link focus main
  document.querySelectorAll('.skip-link').forEach(link => {
    link.addEventListener('click', () => {
      const main = document.getElementById('main-content');
      if (main) setTimeout(() => main.focus(), 0);
    });
  });
});
