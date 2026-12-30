(() => {
  'use strict';

  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const progressBar = document.getElementById('progressBar');
  const toastEl = document.getElementById('toast');

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2200);
  }

  // Theme toggle
  const savedTheme = localStorage.getItem('ms-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    themeToggle.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
    localStorage.setItem('ms-theme', theme);
  }

  themeToggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // Mobile nav
  menuToggle.addEventListener('click', () => {
    const isHidden = mobileNav.classList.toggle('hidden');
    menuToggle.setAttribute('aria-expanded', String(!isHidden));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.add('hidden');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll progress bar & active nav
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function handleScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressBar.style.width = `${pct}%`;

    const y = window.scrollY + 130;
    let current = '';
    sections.forEach((sec) => {
      if (y >= sec.offsetTop) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Project filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      projectCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Case study modal data
  const PROJECTS = {
    unifilm: {
      cat: 'Full-Stack Web App · 2026',
      title: 'UniFilm',
      summary:
        'A web application for a university film club built with Spring Boot 4, Thymeleaf, PostgreSQL, and TMDB movie metadata. Designed with a warm paper-and-ink ticket aesthetic and practical community workflows.',
      metrics: [
        { val: 'Spring Boot 4', label: 'Backend runtime' },
        { val: 'PostgreSQL + H2', label: 'Prod & test DBs' },
        { val: 'Docker', label: 'Containerized' },
      ],
      highlights: [
        'Live movie search with TMDB suggestions and trending film strip on the home page.',
        'Monthly club screening poll where every member gets one editable vote per month.',
        'Watchlist tracking with status, 1–10 score, verdict buckets, and member profiles with 12-week activity grids.',
        'Background importer supporting Letterboxd exports/diaries and MyAnimeList XML/usernames.',
        'BCrypt password authentication and Maven test suite running against in-memory H2.',
      ],
      stack: 'Java 17+ · Spring Boot 4 · Thymeleaf · PostgreSQL · H2 · TMDB API · Docker · HTML/CSS/JS',
      link: 'https://github.com/manojsharma-clg',
      linkLabel: 'View GitHub Profile',
    },
    spam: {
      cat: 'Machine Learning & NLP · 2026',
      title: 'SMS / Email Spam Detector',
      summary:
        'Trains and benchmarks three TF-IDF text classifiers on the UCI SMS Spam Collection after removing 414 exact duplicates (5,158 unique messages: 4,516 ham, 642 spam) using a stratified 80/20 split.',
      metrics: [
        { val: '98.35%', label: 'LogReg accuracy' },
        { val: '0.9344', label: 'Test F1 score' },
        { val: '0.9917', label: 'ROC-AUC' },
      ],
      highlights: [
        'Compares Logistic Regression, Calibrated Linear SVC (0.9262 CV F1), and Multinomial Naive Bayes (1.0000 precision).',
        'Saves the best scikit-learn Pipeline and evaluation metrics to disk with joblib & JSON.',
        'Provides batch CLI and interactive prediction modes via predict.py.',
        'Backed by unittest coverage for dataset loading, training, saving, and inference.',
      ],
      stack: 'Python · scikit-learn · TF-IDF · joblib · Jupyter Notebook · unittest',
      link: 'https://github.com/manojsharma-clg',
      linkLabel: 'View GitHub Profile',
    },
    eda: {
      cat: 'Data Science & EDA · 2026',
      title: 'Forest Fire EDA & ML Modeling',
      summary:
        'A collection of exploratory data analysis and supervised learning notebooks focused on cleaning real-world data, engineering features, and comparing linear and kernel-based models.',
      metrics: [
        { val: 'EDA + FE', label: 'Feature pipeline' },
        { val: '4 Models', label: 'Ridge / LR / SVR / SVC' },
        { val: 'Python', label: 'Notebook series' },
      ],
      highlights: [
        'Exploratory analysis and feature engineering on the Algerian Forest Fires dataset.',
        'Separate experiments comparing Ridge Regression, Support Vector Regression, Logistic Regression, and SVC.',
        'Visual diagnostics and correlation analysis built with Matplotlib and Seaborn.',
      ],
      stack: 'Python · pandas · NumPy · scikit-learn · Matplotlib · Seaborn · Jupyter',
      link: 'https://github.com/manojsharma-clg',
      linkLabel: 'View GitHub Profile',
    },
  };

  const modal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCat = document.getElementById('modalCat');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModal');

  function openProject(key) {
    const p = PROJECTS[key];
    if (!p) return;

    modalCat.textContent = p.cat;
    modalTitle.textContent = p.title;
    modalBody.replaceChildren();

    const summary = document.createElement('p');
    summary.textContent = p.summary;
    modalBody.appendChild(summary);

    const metricsGrid = document.createElement('div');
    metricsGrid.className = 'modal-metrics';
    p.metrics.forEach((m) => {
      const box = document.createElement('div');
      box.className = 'm-box';
      const val = document.createElement('strong');
      val.textContent = m.val;
      const lbl = document.createElement('span');
      lbl.textContent = m.label;
      box.append(val, lbl);
      metricsGrid.appendChild(box);
    });
    modalBody.appendChild(metricsGrid);

    const h4 = document.createElement('h4');
    h4.textContent = 'Key Highlights';
    modalBody.appendChild(h4);

    const ul = document.createElement('ul');
    p.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
    modalBody.appendChild(ul);

    const stackH = document.createElement('h4');
    stackH.textContent = 'Stack';
    const stackP = document.createElement('p');
    stackP.textContent = p.stack;
    modalBody.append(stackH, stackP);

    const cta = document.createElement('a');
    cta.href = p.link;
    cta.target = '_blank';
    cta.rel = 'noopener noreferrer';
    cta.className = 'btn btn-primary';
    cta.style.marginTop = '8px';
    cta.textContent = `${p.linkLabel} ↗`;
    modalBody.appendChild(cta);

    modal.classList.remove('hidden');
    modalBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.add('hidden');
    modalBackdrop.classList.add('hidden');
    document.body.style.overflow = '';
  }

  projectCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openProject(card.dataset.project);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProject(card.dataset.project);
      }
    });
  });

  document.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openProject(btn.dataset.open);
    });
  });

  closeModalBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Copy email
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailAddr = document.getElementById('emailAddress').textContent.trim();
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailAddr);
      copyBtn.textContent = 'Copied!';
      showToast('Email copied to clipboard');
      setTimeout(() => (copyBtn.textContent = 'Copy'), 1800);
    } catch {
      copyBtn.textContent = 'Select';
      setTimeout(() => (copyBtn.textContent = 'Copy'), 1800);
    }
  });

  // Direct contact form (sends straight to email via FormSubmit AJAX)
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  const sendMsgBtn = document.getElementById('sendMsgBtn');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim() || `Portfolio message from ${name}`;
    const message = contactForm.elements.message.value.trim();
    const honey = contactForm.elements._honey.value;

    if (honey) return;

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || message.length < 5) {
      contactStatus.className = 'form-note';
      contactStatus.textContent = 'Please enter your name, a valid email, and a message (at least 5 characters).';
      return;
    }

    if (window.location.protocol === 'file:') {
      contactStatus.className = 'form-note';
      contactStatus.textContent = `Direct send works once hosted (or via localhost). Until then, email ${emailAddr}.`;
      return;
    }

    sendMsgBtn.disabled = true;
    sendMsgBtn.textContent = 'Sending...';
    contactStatus.className = 'form-note';
    contactStatus.textContent = '';

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(emailAddr)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: subject,
          message,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Unable to send message right now.');
      }

      contactForm.reset();
      contactStatus.className = 'form-note ok';
      contactStatus.textContent = "Message sent! Thanks for reaching out — I'll reply soon.";
      showToast('Message sent successfully');
    } catch (err) {
      contactStatus.className = 'form-note';
      contactStatus.textContent = err.message
        ? `${err.message} You can also email ${emailAddr} directly.`
        : `Could not send right now. Please email ${emailAddr} directly.`;
    } finally {
      sendMsgBtn.disabled = false;
      sendMsgBtn.textContent = 'Send Message';
    }
  });

  // Back-to-top floating button visibility
  const backTop = document.getElementById('backTop');
  if (backTop) {
    window.addEventListener(
      'scroll',
      () => backTop.classList.toggle('show', window.scrollY > 460),
      { passive: true }
    );
  }

  // Animated hero stat counters
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      const suffix = el.dataset.suffix || '';
      const duration = 900;
      const start = performance.now();
      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  // Cursor-following soft spotlight on cards
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.project-card, .pillar, .stack-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    // Subtle portrait tilt/parallax
    const portrait = document.getElementById('portraitWrap');
    if (portrait) {
      portrait.addEventListener('pointermove', (e) => {
        const r = portrait.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        portrait.style.transform = `perspective(900px) rotateY(${px * 5}deg) rotateX(${py * -4}deg)`;
      });
      portrait.addEventListener('pointerleave', () => {
        portrait.style.transform = '';
      });
    }
  }
})();
