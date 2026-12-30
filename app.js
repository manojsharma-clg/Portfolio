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

    // 3D Hot Air Balloon with a Man Inside — sculpted gore envelope, burner glow, woven basket & orbit-to-land
    const balloonCanvas = document.getElementById('balloonCanvas');
    if (balloonCanvas) {
      const ctx = balloonCanvas.getContext('2d');
      let dpr = 1;
      let viewW = window.innerWidth;
      let viewH = window.innerHeight;

      function resizeCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        viewW = window.innerWidth;
        viewH = window.innerHeight;
        balloonCanvas.width = Math.floor(viewW * dpr);
        balloonCanvas.height = Math.floor(viewH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas, { passive: true });

      const OPTION_SELECTOR = 'a, button, [role="tab"], .project-card';

      // ---------- Math & Color Helpers ----------
      function vSub(a, b) {
        return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
      }
      function vCross(a, b) {
        return [
          a[1] * b[2] - a[2] * b[1],
          a[2] * b[0] - a[0] * b[2],
          a[0] * b[1] - a[1] * b[0],
        ];
      }
      function vDot(a, b) {
        return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      }
      function vNorm(a) {
        const len = Math.hypot(a[0], a[1], a[2]) || 1;
        return [a[0] / len, a[1] / len, a[2] / len];
      }
      function clamp(v, lo, hi) {
        return v < lo ? lo : v > hi ? hi : v;
      }
      function lerp(a, b, t) {
        return a + (b - a) * t;
      }
      function mixColor(c1, c2, t) {
        const k = clamp(t, 0, 1);
        return [
          Math.round(c1[0] + (c2[0] - c1[0]) * k),
          Math.round(c1[1] + (c2[1] - c1[1]) * k),
          Math.round(c1[2] + (c2[2] - c1[2]) * k),
        ];
      }
      function rgbStr(c, alpha = 1) {
        return alpha >= 1
          ? `rgb(${c[0]},${c[1]},${c[2]})`
          : `rgba(${c[0]},${c[1]},${c[2]},${alpha.toFixed(3)})`;
      }

      // 3D rotation around local pivot: X = right, Y = down (screen), Z = toward viewer
      function rotate3D(p, rollZ, pitchX, yawY) {
        const cy = Math.cos(yawY);
        const sy = Math.sin(yawY);
        const x1 = p[0] * cy + p[2] * sy;
        const y1 = p[1];
        const z1 = -p[0] * sy + p[2] * cy;

        const cx = Math.cos(pitchX);
        const sx = Math.sin(pitchX);
        const x2 = x1;
        const y2 = y1 * cx - z1 * sx;
        const z2 = y1 * sx + z1 * cx;

        const cz = Math.cos(rollZ);
        const sz = Math.sin(rollZ);
        return [
          x2 * cz - y2 * sz,
          x2 * sz + y2 * cz,
          z2,
        ];
      }

      const LIGHT_DIR = vNorm([-0.46, -0.5, 0.73]);
      const VIEW_DIR = [0, 0, 1];
      const HALF_VEC = vNorm([
        LIGHT_DIR[0] + VIEW_DIR[0],
        LIGHT_DIR[1] + VIEW_DIR[1],
        LIGHT_DIR[2] + VIEW_DIR[2],
      ]);
      const CAM_DIST = 340;

      function project3D(p, pivotX, pivotY, scale) {
        const rx = p[0] * scale;
        const ry = p[1] * scale;
        const rz = p[2] * scale;
        const persp = CAM_DIST / (CAM_DIST - clamp(rz, -150, 220));
        return {
          x: pivotX + rx * persp,
          y: pivotY + ry * persp,
          z: rz,
        };
      }

      // ---------- Theme Palettes ----------
      function getPalette() {
        const isDark = html.getAttribute('data-theme') === 'dark';
        if (isDark) {
          return {
            creamDark: [152, 160, 150],
            creamLit: [252, 247, 236],
            accentDark: [142, 54, 28],
            accentLit: [242, 124, 86],
            forestDark: [26, 76, 58],
            forestLit: [110, 194, 158],
            goldDark: [156, 114, 44],
            goldLit: [246, 206, 112],
            insideDark: [44, 34, 26],
            insideGlow: [246, 164, 72],
            seam: 'rgba(12, 22, 18, 0.42)',
            cable: 'rgba(220, 214, 198, 0.78)',
            basketBase: '#9b6b3e',
            basketShade: '#6e4724',
            basketInside: '#472c15',
            basketWeave: '#c69362',
            basketRim: '#4a2e16',
            sandbag: '#d8c5a0',
            jacket: '#e47350',
            jacketShade: '#ad492b',
            collar: '#f4efe2',
            helmet: '#2e634f',
            goggles: '#ebc266',
            goggleGlass: '#9cdad2',
            skin: '#f0c4a0',
            skinShade: '#d1976e',
            scarf: '#f4efe2',
            scarfStripe: '#e47350',
            shadow: 'rgba(0, 0, 0, ',
            trailRgb: '124,201,166',
            accentRgb: '228,115,80',
            sparkColors: ['#e47350', '#f6ce70', '#7cc9a6'],
          };
        }
        return {
          creamDark: [184, 182, 168],
          creamLit: [255, 253, 246],
          accentDark: [128, 44, 22],
          accentLit: [222, 94, 52],
          forestDark: [16, 58, 44],
          forestLit: [56, 136, 102],
          goldDark: [148, 106, 36],
          goldLit: [236, 192, 92],
          insideDark: [56, 38, 24],
          insideGlow: [248, 166, 68],
          seam: 'rgba(20, 44, 34, 0.34)',
          cable: 'rgba(54, 42, 30, 0.72)',
          basketBase: '#b07b48',
          basketShade: '#7d522a',
          basketInside: '#4f3116',
          basketWeave: '#d4a370',
          basketRim: '#57361a',
          sandbag: '#dfd0b0',
          jacket: '#c4512d',
          jacketShade: '#913419',
          collar: '#f8f3e6',
          helmet: '#174938',
          goggles: '#d9a441',
          goggleGlass: '#a8dce0',
          skin: '#efc098',
          skinShade: '#cd9369',
          scarf: '#c4512d',
          scarfStripe: '#f8f3e6',
          shadow: 'rgba(17, 34, 27, ',
          trailRgb: '23,73,56',
          accentRgb: '196,81,45',
          sparkColors: ['#c4512d', '#d9a441', '#174938'],
        };
      }

      // ---------- Visual FX ----------
      function spawnRipple(x, y, doubleRing = false) {
        const ring = document.createElement('span');
        ring.className = 'drop-ripple';
        ring.style.left = `${x}px`;
        ring.style.top = `${y}px`;
        document.body.appendChild(ring);
        ring.addEventListener('animationend', () => ring.remove());

        if (doubleRing) {
          const outer = document.createElement('span');
          outer.className = 'drop-ripple secondary';
          outer.style.left = `${x}px`;
          outer.style.top = `${y}px`;
          document.body.appendChild(outer);
          outer.addEventListener('animationend', () => outer.remove());
        }
      }

      const sparks = [];
      function spawnSparks(x, y, count, pal) {
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
          const spd = 34 + Math.random() * 52;
          sparks.push({
            x,
            y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            life: 1,
            len: 4 + Math.random() * 4.5,
            color: pal.sparkColors[i % pal.sparkColors.length],
          });
        }
      }

      function pulseElement(el) {
        if (!el || !el.classList) return;
        el.classList.remove('option-pulse');
        void el.offsetWidth;
        el.classList.add('option-pulse');
        setTimeout(() => el.classList.remove('option-pulse'), 700);
      }

      // ---------- State Machine ----------
      let started = false;
      let visible = false;
      let mode = 'follow'; // 'follow' | 'orbit' | 'landing' | 'landed'
      let time = 0;
      let lastTime = performance.now();

      let mouseX = 0;
      let mouseY = 0;
      let posX = 0; // ground anchor X (bottom center of basket)
      let posY = 0; // ground anchor Y (bottom center of basket)
      let vx = 0;
      let vy = 0;
      let altitude = 28;
      let roll = 0;
      let pitch = 0.14;
      let yaw = 0;
      let facing = 1;
      let burner = 0.35; // 0..1 burner flame intensity
      let opacity = 0;
      let wavePhase = 0;
      let settleBounce = 0;

      // Orbit / Landing state
      let targetEl = null;
      let targetLocal = { fx: 0.5, fy: 0.5 };
      let fallbackPoint = { x: 0, y: 0 };
      let landedAt = 0;
      let landingStartedAt = 0;
      let landedMouse = { x: 0, y: 0 };

      let orbit = {
        elapsed: 0,
        duration: 1.32,
        startX: 0,
        startY: 0,
        startAlt: 28,
        startAngle: 0,
        dir: 1,
        radius: 66,
        cx: 0,
        cy: 0,
        trailArc: [],
        haloFade: 0,
      };

      // Wind ribbon trails & ember puffs
      const trailL = [];
      const trailR = [];
      const basketTrail = [];
      let lastTrailX = 0;
      let lastTrailY = 0;

      // Flowing aviator scarf (5 linked nodes)
      const SCARF_NODES = 5;
      const scarf = Array.from({ length: SCARF_NODES }, () => ({ x: 0, y: 0 }));
      function initScarf(nx, ny) {
        for (let i = 0; i < SCARF_NODES; i++) {
          scarf[i].x = nx - i * 3.5;
          scarf[i].y = ny + i * 0.9;
        }
      }

      function getTargetAnchor() {
        if (targetEl && document.body.contains(targetEl)) {
          const r = targetEl.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            return {
              x: r.left + r.width * targetLocal.fx,
              y: r.top + r.height * targetLocal.fy,
              w: r.width,
              h: r.height,
            };
          }
        }
        return { x: fallbackPoint.x, y: fallbackPoint.y, w: 60, h: 36 };
      }

      function computeLandingAnchor(el, clickX, clickY) {
        const r = el.getBoundingClientRect();
        if (r.width <= 240 && r.height <= 90) {
          return { fx: 0.5, fy: 0.5, w: r.width, h: r.height };
        }
        return {
          fx: clamp((clickX - r.left) / r.width, 0.14, 0.86),
          fy: clamp((clickY - r.top) / r.height, 0.18, 0.86),
          w: r.width,
          h: r.height,
        };
      }

      function beginOrbitOnOption(el, clickX, clickY) {
        if (!started) {
          started = true;
          posX = clickX - 80;
          posY = clickY - 40;
          lastTrailX = posX;
          lastTrailY = posY;
          initScarf(posX, posY - 40);
        }
        visible = true;
        targetEl = el;
        const anchor = computeLandingAnchor(el, clickX, clickY);
        targetLocal = { fx: anchor.fx, fy: anchor.fy };
        fallbackPoint = { x: clickX, y: clickY };

        const live = getTargetAnchor();
        const radius = clamp(Math.max(anchor.w, anchor.h) * 0.28 + 44, 54, 86);
        const dx = posX - live.x;
        const dy = posY - live.y;
        const dist = Math.hypot(dx, dy);
        const startAngle = dist > 8 ? Math.atan2(dy, dx) : -Math.PI * 0.65;

        const tangentCW = [-Math.sin(startAngle), Math.cos(startAngle)];
        const spd = Math.hypot(vx, vy);
        const dir = spd > 15 ? (vx * tangentCW[0] + vy * tangentCW[1] >= 0 ? 1 : -1) : 1;

        mode = 'orbit';
        orbit = {
          elapsed: 0,
          duration: 1.32,
          startX: posX,
          startY: posY,
          startAlt: Math.max(altitude, 24),
          startAngle,
          dir,
          radius,
          cx: live.x,
          cy: live.y,
          trailArc: [],
          haloFade: 1,
        };
      }

      function beginDirectLand(clickX, clickY) {
        if (!started) {
          started = true;
          posX = clickX;
          posY = clickY;
          lastTrailX = posX;
          lastTrailY = posY;
          initScarf(posX, posY - 40);
        }
        visible = true;
        targetEl = null;
        fallbackPoint = { x: clickX, y: clickY };
        landedMouse = { x: clickX, y: clickY };
        landingStartedAt = performance.now();
        mode = 'landing';
      }

      document.addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType !== 'mouse') return;
          mouseX = e.clientX;
          mouseY = e.clientY;

          if (!started) {
            started = true;
            visible = true;
            posX = e.clientX;
            posY = e.clientY;
            lastTrailX = posX;
            lastTrailY = posY;
            initScarf(posX, posY - 40);
            return;
          }

          visible = true;
          const sinceLand = performance.now() - (mode === 'landing' ? landingStartedAt : landedAt);
          if (
            (mode === 'landed' || mode === 'landing') &&
            sinceLand > 280 &&
            Math.hypot(e.clientX - landedMouse.x, e.clientY - landedMouse.y) > 24
          ) {
            mode = 'follow';
            targetEl = null;
          }
        },
        { passive: true }
      );

      document.addEventListener(
        'click',
        (e) => {
          const opt = e.target && e.target.closest ? e.target.closest(OPTION_SELECTOR) : null;
          if (opt && !opt.disabled) {
            const r = opt.getBoundingClientRect();
            const cx = e.clientX || r.left + r.width / 2;
            const cy = e.clientY || r.top + r.height / 2;
            beginOrbitOnOption(opt, cx, cy);
            return;
          }
          if (e.clientX || e.clientY) {
            beginDirectLand(e.clientX, e.clientY);
          }
        },
        { capture: true, passive: true }
      );

      document.addEventListener('mouseleave', () => {
        if (mode === 'follow') visible = false;
      });
      document.addEventListener('mouseenter', () => {
        if (started) visible = true;
      });

      // ---------- 3D Hot Air Balloon Envelope Profile ----------
      const GORES = 10;
      // Classic sculpted teardrop profile: [radius, y_relative_to_basket_base] (y goes negative upward!)
      const PROFILE = [
        [2.6, -94],  // apex crown patch
        [15.0, -91], // upper shoulder
        [24.5, -82], // wide upper dome
        [26.8, -70], // widest equator (decorative band!)
        [22.4, -57], // graceful taper
        [13.8, -46], // lower funnel
        [8.6, -38],  // burner mouth skirt (open clear gap for flame!)
      ];

      function getGoreColor(g, r, shade, isBack, burnerAmt, pal) {
        // Interior lower mouth catches warm flickering burner glow
        if (isBack) {
          const glowBoost = clamp((r - 3) / 3, 0, 1) * burnerAmt;
          return mixColor(pal.insideDark, pal.insideGlow, 0.22 + glowBoost * 0.72);
        }
        // Decorative brass-gold horizontal band right around the equator
        if (r === 3) {
          return mixColor(pal.goldDark, pal.goldLit, shade);
        }
        // Classic repeating vintage pattern: Terracotta / Cream / Forest
        const pattern = g % 3;
        if (pattern === 0) return mixColor(pal.accentDark, pal.accentLit, shade);
        if (pattern === 1) return mixColor(pal.creamDark, pal.creamLit, shade);
        return mixColor(pal.forestDark, pal.forestLit, shade);
      }

      function computeEnvelope(pivotX, pivotY, curRoll, curPitch, curYaw, breathe) {
        const ringVerts = [];
        for (let r = 0; r < PROFILE.length; r++) {
          const [baseR, baseY] = PROFILE[r];
          // Gentle living inflation puff
          const rad = baseR * (1 + Math.sin((r / 6) * Math.PI) * breathe * 0.035);
          const row = [];
          for (let g = 0; g < GORES; g++) {
            const phi = (g / GORES) * Math.PI * 2;
            const x = Math.cos(phi) * rad;
            const z = Math.sin(phi) * rad;
            const rot = rotate3D([x, baseY, z], curRoll, curPitch, curYaw);
            row.push({ rot, scr: project3D(rot, pivotX, pivotY, 1) });
          }
          ringVerts.push(row);
        }

        const quads = [];
        for (let r = 0; r < PROFILE.length - 1; r++) {
          for (let g = 0; g < GORES; g++) {
            const gNext = (g + 1) % GORES;
            const a = ringVerts[r][g];
            const b = ringVerts[r][gNext];
            const c = ringVerts[r + 1][gNext];
            const d = ringVerts[r + 1][g];
            const avgZ = (a.rot[2] + b.rot[2] + c.rot[2] + d.rot[2]) * 0.25;

            const e1 = vSub(b.rot, a.rot);
            const e2 = vSub(d.rot, a.rot);
            const rawN = vCross(e1, e2);
            const nLen = Math.hypot(rawN[0], rawN[1], rawN[2]) || 1;
            const n = [rawN[0] / nLen, rawN[1] / nLen, rawN[2] / nLen];
            const isBack = n[2] < 0;
            const litN = isBack ? [-n[0], -n[1], -n[2]] : n;
            const diff = clamp(vDot(litN, LIGHT_DIR), 0, 1);
            const spec = !isBack ? Math.pow(clamp(vDot(litN, HALF_VEC), 0, 1), 14) * 0.18 : 0;
            const shade = clamp(0.18 + diff * 0.8 + spec, 0, 1);

            quads.push({
              pts: [a.scr, b.scr, c.scr, d.scr],
              avgZ,
              r,
              g,
              isBack,
              shade,
            });
          }
        }
        quads.sort((p, q) => p.avgZ - q.avgZ);

        // 4 fixed non-twisting mouth attachment points matching basket corners (so cables never cross when envelope spins!)
        const [mouthR, mouthY] = PROFILE[PROFILE.length - 1];
        const cableTops = [
          project3D(rotate3D([-mouthR * 0.92, mouthY, -mouthR * 0.25], curRoll, curPitch, 0), pivotX, pivotY, 1),
          project3D(rotate3D([mouthR * 0.92, mouthY, -mouthR * 0.25], curRoll, curPitch, 0), pivotX, pivotY, 1),
          project3D(rotate3D([-mouthR * 0.72, mouthY, mouthR * 0.6], curRoll, curPitch, 0), pivotX, pivotY, 1),
          project3D(rotate3D([mouthR * 0.72, mouthY, mouthR * 0.6], curRoll, curPitch, 0), pivotX, pivotY, 1),
        ];
        // Left & right silhouette widest ring edges for wind ribbons
        const widest = ringVerts[3];
        const edgeL = widest.reduce((m, v) => (v.scr.x < m.x ? v.scr : m), widest[0].scr);
        const edgeR = widest.reduce((m, v) => (v.scr.x > m.x ? v.scr : m), widest[0].scr);
        const mouthCenter = project3D(rotate3D([0, mouthY, 0], curRoll, curPitch, curYaw), pivotX, pivotY, 1);
        const crownRing = ringVerts[0].map((v) => v.scr);

        return { quads, cableTops, edgeL, edgeR, mouthCenter, crownRing };
      }

      // ---------- Draw Man Inside the Basket + Woven Basket ----------
      function drawBasketAndMan(pivotX, pivotY, curRoll, curAlt, curFacing, curBurner, curWave, pal) {
        const tilt = curRoll * 0.65;
        const cos = Math.cos(tilt);
        const sin = Math.sin(tilt);
        function toWorld(lx, ly) {
          return {
            x: pivotX + lx * cos - ly * sin,
            y: pivotY + lx * sin + ly * cos,
          };
        }

        const isLanded = curAlt < 2.2;
        const f = curFacing;

        ctx.save();
        ctx.translate(pivotX, pivotY);
        ctx.rotate(tilt);

        // 1. Back rim & dark interior wall of woven wicker basket (behind the man!)
        ctx.fillStyle = pal.basketInside;
        ctx.beginPath();
        ctx.roundRect(-10.5, -14.5, 21, 14.5, [2, 2, 4, 4]);
        ctx.fill();

        // Steel burner struts rising cleanly to the brass burner ring
        ctx.strokeStyle = pal.cable;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(-9, -14);
        ctx.lineTo(-3.2, -28.5);
        ctx.moveTo(9, -14);
        ctx.lineTo(3.2, -28.5);
        ctx.stroke();

        // 2. Charming little explorer man standing INSIDE the basket!
        const bob = isLanded ? Math.sin(time * 2.8) * 0.5 : Math.sin(time * 3.8) * 0.7;
        const manBaseY = -13 + bob;
        const headY = manBaseY - 7.8;

        // Torso / cozy flight jacket peeking above basket rim
        ctx.fillStyle = pal.jacket;
        ctx.beginPath();
        ctx.roundRect(-5.6, manBaseY - 4.4, 11.2, 8.2, 4);
        ctx.fill();
        ctx.fillStyle = pal.jacketShade;
        ctx.beginPath();
        ctx.roundRect(1.0, manBaseY - 4.2, 4.6, 7.8, [0, 4, 4, 0]);
        ctx.fill();

        // Cream shearling collar
        ctx.fillStyle = pal.collar;
        ctx.beginPath();
        ctx.ellipse(0, manBaseY - 3.6, 4.6, 1.9, 0, 0, Math.PI * 2);
        ctx.fill();

        // Arms: resting cheerfully on basket rim, OR waving when landed!
        ctx.strokeStyle = pal.jacket;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        // Left hand gripping basket edge
        ctx.beginPath();
        ctx.moveTo(-4.8, manBaseY - 2.6);
        ctx.lineTo(-7.2, -13.6);
        ctx.stroke();

        // Right arm waves happily on touchdown!
        if (isLanded) {
          const wave = Math.sin(curWave * 6.5) * 3.2;
          ctx.strokeStyle = pal.jacketShade;
          ctx.beginPath();
          ctx.moveTo(4.8, manBaseY - 2.6);
          ctx.lineTo(9.4 + wave * 0.45, headY - 3.2 + Math.abs(wave) * 0.35);
          ctx.stroke();
          ctx.fillStyle = pal.skin;
          ctx.beginPath();
          ctx.arc(9.4 + wave * 0.45, headY - 3.2 + Math.abs(wave) * 0.35, 1.75, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = pal.jacketShade;
          ctx.beginPath();
          ctx.moveTo(4.8, manBaseY - 2.6);
          ctx.lineTo(7.2, -13.6);
          ctx.stroke();
        }

        // Little hands resting on rim
        ctx.fillStyle = pal.skin;
        ctx.beginPath();
        ctx.arc(-7.2, -13.6, 1.65, 0, Math.PI * 2);
        if (!isLanded) ctx.arc(7.2, -13.6, 1.65, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.fillStyle = pal.skin;
        ctx.beginPath();
        ctx.arc(0, headY, 5.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.skinShade;
        ctx.beginPath();
        ctx.arc(-f * 1.1, headY + 0.3, 4.6, Math.PI * 0.65, Math.PI * 1.45);
        ctx.fill();

        // Eyes & friendly smile
        ctx.fillStyle = '#1b1d1b';
        ctx.beginPath();
        ctx.arc(f * 1.5 - 1.2, headY + 0.1, 0.7, 0, Math.PI * 2);
        ctx.arc(f * 1.5 + 1.4, headY + 0.1, 0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#8b4e38';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.arc(f * 1.2, headY + 1.4, 1.35, 0.15, Math.PI - 0.15);
        ctx.stroke();

        // Vintage explorer/aviator cap + brass goggles
        ctx.fillStyle = pal.helmet;
        ctx.beginPath();
        ctx.arc(0, headY - 0.9, 5.4, Math.PI * 0.96, Math.PI * 2.04);
        ctx.quadraticCurveTo(5.7, headY + 1.4, 4.4, headY + 2.5);
        ctx.lineTo(3.8, headY + 0.2);
        ctx.arc(0, headY - 0.6, 4.5, 0, Math.PI, true);
        ctx.lineTo(-3.8, headY + 0.2);
        ctx.lineTo(-4.4, headY + 2.5);
        ctx.quadraticCurveTo(-5.7, headY + 1.4, -5.4, headY - 0.9);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.goggles;
        ctx.beginPath();
        ctx.roundRect(-4.3, headY - 4.1, 8.6, 3.0, 1.4);
        ctx.fill();
        ctx.fillStyle = pal.goggleGlass;
        ctx.beginPath();
        ctx.arc(-1.9, headY - 2.6, 1.35, 0, Math.PI * 2);
        ctx.arc(1.9, headY - 2.6, 1.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.beginPath();
        ctx.arc(-2.3, headY - 3.0, 0.4, 0, Math.PI * 2);
        ctx.arc(1.5, headY - 3.0, 0.4, 0, Math.PI * 2);
        ctx.fill();

        // 3. Woven wicker basket FRONT wall (covers man's lower torso so he sits INSIDE!)
        ctx.fillStyle = pal.basketBase;
        ctx.beginPath();
        ctx.moveTo(-10.8, -13.2);
        ctx.lineTo(10.8, -13.2);
        ctx.lineTo(8.8, 0);
        ctx.lineTo(-8.8, 0);
        ctx.closePath();
        ctx.fill();

        // Right-side shading for 3D cylindrical volume
        ctx.fillStyle = pal.basketShade;
        ctx.beginPath();
        ctx.moveTo(2.4, -13.2);
        ctx.lineTo(10.8, -13.2);
        ctx.lineTo(8.8, 0);
        ctx.lineTo(2.0, 0);
        ctx.closePath();
        ctx.fill();

        // Wicker horizontal & vertical weave pattern
        ctx.strokeStyle = pal.basketWeave;
        ctx.lineWidth = 0.85;
        ctx.globalAlpha *= 0.72;
        for (let wy = -10.5; wy <= -2.5; wy += 3.2) {
          ctx.beginPath();
          ctx.moveTo(-9.9 + Math.abs(wy + 13) * 0.14, wy);
          ctx.lineTo(9.9 - Math.abs(wy + 13) * 0.14, wy);
          ctx.stroke();
        }
        for (let wx = -6; wx <= 6; wx += 4) {
          ctx.beginPath();
          ctx.moveTo(wx, -12.6);
          ctx.lineTo(wx * 0.82, -0.6);
          ctx.stroke();
        }
        ctx.globalAlpha = opacity;

        // Leather top rim binding
        ctx.fillStyle = pal.basketRim;
        ctx.beginPath();
        ctx.roundRect(-11.4, -14.8, 22.8, 2.8, 1.4);
        ctx.fill();

        // Tiny dangling sandbags on basket sides that sway in wind!
        const bagSway = clamp(-vx * 0.008, -2.5, 2.5);
        ctx.fillStyle = pal.sandbag;
        ctx.beginPath();
        ctx.ellipse(-11.2 + bagSway * 0.5, -8.5, 2.0, 2.7, 0.15, 0, Math.PI * 2);
        ctx.ellipse(11.2 + bagSway * 0.5, -8.5, 2.0, 2.7, -0.15, 0, Math.PI * 2);
        ctx.fill();

        // 4. Burner struts rise cleanly to nozzle above the man's head (flame drawn cleanly in foreground layer!)
        ctx.restore();

        return {
          neck: toWorld(0, manBaseY - 3.6),
          corners: [
            toWorld(-9.5, -14.0),
            toWorld(9.5, -14.0),
            toWorld(-7.8, -14.0),
            toWorld(7.8, -14.0),
          ],
          burnerPos: toWorld(0, -29.0),
          tilt,
        };
      }

      // Dedicated unobstructed multi-layered burner flame + brass nozzle
      function drawBurnerFlame(pos, tilt, curBurner) {
        if (curBurner <= 0.04) return;
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(tilt * 0.85);

        // Brass burner ring/nozzle
        ctx.fillStyle = '#5f4628';
        ctx.beginPath();
        ctx.roundRect(-4.0, -1.0, 8.0, 3.0, 1.2);
        ctx.fill();
        ctx.fillStyle = '#d9a441';
        ctx.beginPath();
        ctx.roundRect(-2.6, -1.5, 5.2, 2.0, 0.8);
        ctx.fill();

        const flicker = Math.sin(time * 28) * 1.9 + Math.cos(time * 41) * 0.9;
        const flH = (8.8 + flicker) * clamp(curBurner, 0.45, 1.3);
        const flW = (4.4 + Math.cos(time * 23) * 0.7) * clamp(curBurner, 0.5, 1.2);
        const lean = clamp(-vx * 0.008, -2.4, 2.4);

        // Warm radial light halo shining outward into the envelope mouth
        const glowR = 17 * clamp(curBurner, 0.6, 1.25);
        const glow = ctx.createRadialGradient(lean * 0.3, -flH * 0.55, 1, lean * 0.3, -flH * 0.55, glowR);
        glow.addColorStop(0, `rgba(255, 224, 110, ${(0.82 * clamp(curBurner, 0.55, 1)).toFixed(3)})`);
        glow.addColorStop(0.45, `rgba(255, 140, 36, ${(0.38 * clamp(curBurner, 0.55, 1)).toFixed(3)})`);
        glow.addColorStop(1, 'rgba(255, 110, 20, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(lean * 0.3, -flH * 0.55, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Outer vivid orange-red flame tongue
        ctx.fillStyle = '#ff6d1f';
        ctx.beginPath();
        ctx.moveTo(-flW, -0.8);
        ctx.quadraticCurveTo(-flW * 0.9 + lean * 0.3, -flH * 0.55, lean, -flH * 1.35);
        ctx.quadraticCurveTo(flW * 0.9 + lean * 0.3, -flH * 0.55, flW, -0.8);
        ctx.closePath();
        ctx.fill();

        // Middle sunny amber-gold tongue
        ctx.fillStyle = '#ffbe33';
        ctx.beginPath();
        ctx.moveTo(-flW * 0.68, -0.8);
        ctx.quadraticCurveTo(-flW * 0.5 + lean * 0.25, -flH * 0.45, lean * 0.7, -flH * 0.98);
        ctx.quadraticCurveTo(flW * 0.5 + lean * 0.25, -flH * 0.45, flW * 0.68, -0.8);
        ctx.closePath();
        ctx.fill();

        // White-hot core right above the nozzle
        ctx.fillStyle = '#fff9d6';
        ctx.beginPath();
        ctx.moveTo(-flW * 0.38, -0.8);
        ctx.quadraticCurveTo(lean * 0.35, -flH * 0.58, flW * 0.38, -0.8);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      // ---------- Complete Hot Air Balloon Render ----------
      function drawBalloon(gx, gy, curAlt, curRoll, curPitch, curYaw, curBurner, curFacing, pal) {
        const bx = gx;
        const by = gy - curAlt;

        // 1. Soft altitude-aware elliptical ground shadow anchored right at landing spot (gx, gy)
        const shadowScale = clamp(1.0 - curAlt * 0.0085, 0.42, 1.0);
        const shadowAlpha = clamp(0.25 - curAlt * 0.0022, 0.09, 0.25) * opacity;
        const shOffX = 2 + curAlt * 0.2;
        const shOffY = 2 + curAlt * 0.08;

        ctx.save();
        ctx.fillStyle = `${pal.shadow}${(shadowAlpha * 0.52).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(gx + shOffX, gy + shOffY, 24 * shadowScale, 8 * shadowScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `${pal.shadow}${(shadowAlpha * 0.9).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(gx + 1.5, gy + 1.5, 11 * shadowScale, 4.2 * shadowScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const breathe = Math.sin(time * 2.9) * (0.4 + curBurner * 0.6);
        const env = computeEnvelope(bx, by, curRoll, curPitch, curYaw, breathe);

        ctx.save();
        ctx.globalAlpha = opacity;

        // 2. Interior back gores of envelope (warm lit by burner!)
        for (const q of env.quads) {
          if (!q.isBack) continue;
          ctx.beginPath();
          ctx.moveTo(q.pts[0].x, q.pts[0].y);
          for (let i = 1; i < q.pts.length; i++) ctx.lineTo(q.pts[i].x, q.pts[i].y);
          ctx.closePath();
          ctx.fillStyle = rgbStr(getGoreColor(q.g, q.r, q.shade, true, curBurner, pal));
          ctx.fill();
          ctx.strokeStyle = pal.seam;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }

        // 3. Fluttering scarf behind/beside explorer
        if (scarf.length > 1) {
          ctx.save();
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(scarf[0].x, scarf[0].y);
          for (let i = 1; i < scarf.length; i++) ctx.lineTo(scarf[i].x, scarf[i].y);
          ctx.strokeStyle = pal.scarf;
          ctx.lineWidth = 2.9;
          ctx.stroke();
          ctx.setLineDash([2.8, 2.8]);
          ctx.strokeStyle = pal.scarfStripe;
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();
        }

        // 4. Basket, man inside, and flickering burner flame
        const bOut = drawBasketAndMan(bx, by, curRoll, curAlt, curFacing, curBurner, wavePhase, pal);

        // 5. Steel suspension cables from envelope mouth down to basket corners
        ctx.strokeStyle = pal.cable;
        ctx.lineWidth = 1.05;
        for (let i = 0; i < 4; i++) {
          const top = env.cableTops[i];
          const bot = bOut.corners[i];
          ctx.beginPath();
          ctx.moveTo(top.x, top.y);
          ctx.lineTo(bot.x, bot.y);
          ctx.stroke();
        }

        // 6. Outer front 3D sculpted gores of balloon envelope!
        for (const q of env.quads) {
          if (q.isBack) continue;
          ctx.beginPath();
          ctx.moveTo(q.pts[0].x, q.pts[0].y);
          for (let i = 1; i < q.pts.length; i++) ctx.lineTo(q.pts[i].x, q.pts[i].y);
          ctx.closePath();
          ctx.fillStyle = rgbStr(getGoreColor(q.g, q.r, q.shade, false, curBurner, pal));
          ctx.fill();
          ctx.strokeStyle = pal.seam;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }

        // Decorative brass top crown patch
        if (env.crownRing.length > 2) {
          ctx.beginPath();
          ctx.moveTo(env.crownRing[0].x, env.crownRing[0].y);
          for (let i = 1; i < env.crownRing.length; i++) ctx.lineTo(env.crownRing[i].x, env.crownRing[i].y);
          ctx.closePath();
          ctx.fillStyle = rgbStr(pal.goldLit, 0.92);
          ctx.fill();
          ctx.strokeStyle = pal.seam;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        // 7. Unobstructed glowing burner flame right in the open gap under the mouth!
        drawBurnerFlame(bOut.burnerPos, bOut.tilt, curBurner);

        ctx.restore();

        return {
          neck: bOut.neck,
          edgeL: env.edgeL,
          edgeR: env.edgeR,
        };
      }

      // ---------- Trails & Orbit Ring ----------
      function drawWindRibbon(points, rgb, maxAlpha, width) {
        if (points.length < 2) return;
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const a = Math.min(p0.life, p1.life) * maxAlpha;
          if (a <= 0.01) continue;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(${rgb},${a.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, width * p1.life);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      function drawOrbitRing(pal) {
        if (orbit.trailArc.length < 2 && orbit.haloFade <= 0.01) return;

        if (orbit.haloFade > 0.01) {
          const grad = ctx.createRadialGradient(orbit.cx, orbit.cy, 2, orbit.cx, orbit.cy, orbit.radius * 0.72);
          grad.addColorStop(0, `rgba(${pal.accentRgb},${(0.2 * orbit.haloFade).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${pal.accentRgb},0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(orbit.cx, orbit.cy, orbit.radius * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }

        if (orbit.trailArc.length > 1) {
          const avgLife = orbit.trailArc.reduce((s, p) => s + p.life, 0) / orbit.trailArc.length;
          const a = clamp(avgLife * 0.56, 0, 0.56);
          if (a > 0.01) {
            ctx.save();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 6]);
            ctx.beginPath();
            ctx.moveTo(orbit.trailArc[0].x, orbit.trailArc[0].y);
            for (let i = 1; i < orbit.trailArc.length; i++) ctx.lineTo(orbit.trailArc[i].x, orbit.trailArc[i].y);
            ctx.strokeStyle = `rgba(${pal.accentRgb},${a.toFixed(3)})`;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // ---------- Animation Loop ----------
      function tick(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        time += dt;

        const targetOp = visible && started ? 1 : 0;
        opacity += (targetOp - opacity) * (1 - Math.exp(-14 * dt));

        let targetAlt = 28;
        let targetRoll = 0;
        let targetPitch = 0.14;
        let targetBurner = 0.32;

        if (started) {
          if (mode === 'orbit') {
            orbit.elapsed += dt;
            const live = getTargetAnchor();
            orbit.cx = live.x;
            orbit.cy = live.y;

            const t = clamp(orbit.elapsed / orbit.duration, 0, 1);
            const angleSweep = orbit.dir * Math.PI * 2 * (1 - Math.pow(1 - t, 1.5));
            const curAngle = orbit.startAngle + angleSweep;

            let rFactor;
            if (t < 0.72) {
              rFactor = 1.0 + Math.sin((t / 0.72) * Math.PI) * 0.08;
            } else {
              const lt = (t - 0.72) / 0.28;
              rFactor = 1 - lt * lt * (3 - 2 * lt);
            }
            const curR = orbit.radius * rFactor;
            const circleX = orbit.cx + Math.cos(curAngle) * curR;
            const circleY = orbit.cy + Math.sin(curAngle) * curR;

            const entryT = clamp(t / 0.22, 0, 1);
            const entryEase = entryT * entryT * (3 - 2 * entryT);
            const nextX = lerp(orbit.startX, circleX, entryEase);
            const nextY = lerp(orbit.startY, circleY, entryEase);

            vx = lerp(vx, (nextX - posX) / dt, 0.35);
            vy = lerp(vy, (nextY - posY) / dt, 0.35);
            posX = nextX;
            posY = nextY;

            if (Math.abs(vx) > 6) facing = vx >= 0 ? 1 : -1;

            // Gentle majestic 3D tilt & continuous gore rotation during the circle!
            targetRoll = clamp(vx * 0.0009, -0.26, 0.26);
            targetPitch = 0.22;
            yaw += dt * orbit.dir * 2.1;

            targetAlt =
              t < 0.62
                ? lerp(orbit.startAlt, 42, Math.sin((t / 0.62) * Math.PI * 0.5))
                : lerp(42, 0, Math.pow((t - 0.62) / 0.38, 1.38));
            targetBurner = t < 0.65 ? 1.15 : lerp(1.15, 0.72, (t - 0.65) / 0.35);

            orbit.trailArc.push({ x: posX, y: posY, life: 1 });
            if (orbit.trailArc.length > 82) orbit.trailArc.shift();
            orbit.haloFade = t < 0.8 ? 1 : 1 - (t - 0.8) / 0.2;

            if (t >= 1) {
              mode = 'landed';
              posX = orbit.cx;
              posY = orbit.cy;
              altitude = 0;
              settleBounce = 0.38;
              wavePhase = 0;
              landedAt = performance.now();
              landedMouse = { x: mouseX, y: mouseY };
              const pal = getPalette();
              spawnRipple(orbit.cx, orbit.cy, true);
              spawnSparks(orbit.cx, orbit.cy, 8, pal);
              pulseElement(targetEl);
            }
          } else if (mode === 'landing') {
            const dx = fallbackPoint.x - posX;
            const dy = fallbackPoint.y - posY;
            const dist = Math.hypot(dx, dy);
            const f = 1 - Math.exp(-13 * dt);
            vx = (dx * f) / dt;
            vy = (dy * f) / dt;
            posX += dx * f;
            posY += dy * f;
            if (Math.abs(vx) > 6) facing = vx >= 0 ? 1 : -1;

            targetRoll = clamp(vx * 0.001, -0.24, 0.24);
            targetPitch = 0.16;
            targetAlt = clamp(dist * 0.28, 0, 24);
            targetBurner = dist > 16 ? 1.05 : 0.72;
            yaw += dt * 0.5;

            if (dist < 2.2) {
              mode = 'landed';
              posX = fallbackPoint.x;
              posY = fallbackPoint.y;
              altitude = 0;
              settleBounce = 0.28;
              wavePhase = 0;
              landedAt = performance.now();
              landedMouse = { x: mouseX, y: mouseY };
              spawnRipple(posX, posY, false);
            }
          } else if (mode === 'landed') {
            const live = getTargetAnchor();
            posX += (live.x - posX) * (1 - Math.exp(-20 * dt));
            posY += (live.y - posY) * (1 - Math.exp(-20 * dt));
            vx *= 0.78;
            vy *= 0.78;
            targetAlt = 0;
            targetRoll = Math.sin(time * 1.4) * 0.03;
            targetPitch = 0.12;
            // Periodic gentle pilot-light pulse keeping the balloon upright
            targetBurner = 0.62 + Math.max(0, Math.sin(time * 2.2)) * 0.36;
            yaw += dt * 0.28;
            wavePhase += dt;
          } else {
            // 'follow' mode — buoyant peaceful floating toward cursor
            const aimX = mouseX + 20;
            const aimY = mouseY + 28;
            const dx = aimX - posX;
            const dy = aimY - posY;

            const posFactor = 1 - Math.exp(-10 * dt);
            vx = lerp(vx, (dx * posFactor) / dt, 0.32);
            vy = lerp(vy, (dy * posFactor) / dt, 0.32);
            posX += dx * posFactor;
            posY += dy * posFactor;

            if (Math.abs(vx) > 10) facing = vx >= 0 ? 1 : -1;

            const spd = Math.hypot(vx, vy);
            targetRoll = clamp(-vx * 0.00055, -0.22, 0.22) + Math.sin(time * 1.8) * 0.045;
            targetPitch = 0.15 + clamp(vy * 0.00025, -0.08, 0.1);
            targetAlt = 26 + Math.sin(time * 2.1) * 5.5 + clamp(spd * 0.016, 0, 14);
            targetBurner = clamp(0.76 + spd * 0.001 + Math.sin(time * 3.4) * 0.16, 0.62, 1.18);
            yaw += dt * (0.38 + clamp(vx * 0.003, -0.9, 0.9));
          }

          let drawAlt = altitude;
          if (settleBounce > 0) {
            settleBounce = Math.max(0, settleBounce - dt);
            const bt = 1 - settleBounce / 0.38;
            drawAlt += Math.sin(bt * Math.PI) * (1 - bt * 0.45) * 6;
          }

          roll += (targetRoll - roll) * (1 - Math.exp(-8 * dt));
          pitch += (targetPitch - pitch) * (1 - Math.exp(-8 * dt));
          altitude += (targetAlt - altitude) * (1 - Math.exp(-9 * dt));
          burner += (targetBurner - burner) * (1 - Math.exp(-10 * dt));

          // Decay trails & sparks
          const orbitDecay = dt * (mode === 'orbit' ? 0.68 : 2.1);
          for (let i = orbit.trailArc.length - 1; i >= 0; i--) {
            orbit.trailArc[i].life -= orbitDecay;
            if (orbit.trailArc[i].life <= 0) orbit.trailArc.splice(i, 1);
          }
          if (mode !== 'orbit') orbit.haloFade = Math.max(0, orbit.haloFade - dt * 2.5);

          const decay = dt * (mode === 'orbit' ? 1.45 : 2.6);
          for (let i = trailL.length - 1; i >= 0; i--) {
            trailL[i].life -= decay;
            if (trailL[i].life <= 0) trailL.splice(i, 1);
          }
          for (let i = trailR.length - 1; i >= 0; i--) {
            trailR[i].life -= decay;
            if (trailR[i].life <= 0) trailR.splice(i, 1);
          }
          for (let i = basketTrail.length - 1; i >= 0; i--) {
            basketTrail[i].life -= dt * 2.0;
            if (basketTrail[i].life <= 0) basketTrail.splice(i, 1);
          }
          for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            s.vx *= 0.92;
            s.vy *= 0.92;
            s.life -= dt * 2.4;
            if (s.life <= 0) sparks.splice(i, 1);
          }

          // Render frame
          ctx.clearRect(0, 0, viewW, viewH);
          const pal = getPalette();

          drawOrbitRing(pal);

          if (basketTrail.length > 1) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(basketTrail[0].x, basketTrail[0].y);
            for (let i = 1; i < basketTrail.length; i++) ctx.lineTo(basketTrail[i].x, basketTrail[i].y);
            ctx.strokeStyle = `rgba(${pal.trailRgb},${(0.18 * opacity).toFixed(3)})`;
            ctx.lineWidth = 1.4;
            ctx.lineCap = 'round';
            ctx.setLineDash([3, 7]);
            ctx.stroke();
            ctx.restore();
          }

          const ribColor = mode === 'orbit' ? pal.accentRgb : pal.trailRgb;
          drawWindRibbon(trailL, ribColor, (mode === 'orbit' ? 0.34 : 0.18) * opacity, 1.8);
          drawWindRibbon(trailR, ribColor, (mode === 'orbit' ? 0.34 : 0.18) * opacity, 1.8);

          const out = drawBalloon(posX, posY, drawAlt, roll, pitch, yaw, burner, facing, pal);

          // Physics scarf update
          scarf[0].x = out.neck.x;
          scarf[0].y = out.neck.y;
          const windX = clamp(-vx * 0.015, -6.5, 6.5) - facing * 2.4;
          const windY = mode === 'landed' ? 1.8 : clamp(-vy * 0.01, -3, 3) - 0.5;
          for (let i = 1; i < SCARF_NODES; i++) {
            const prev = scarf[i - 1];
            const cur = scarf[i];
            cur.x += (windX + Math.sin(time * 8 + i * 1.1) * (mode === 'landed' ? 0.5 : 1.5)) * dt * 9;
            cur.y += (windY + Math.cos(time * 7 + i * 1.3) * (mode === 'landed' ? 0.3 : 1.1)) * dt * 9;
            const ddx = cur.x - prev.x;
            const ddy = cur.y - prev.y;
            const d = Math.hypot(ddx, ddy) || 0.001;
            const seg = 3.2;
            cur.x = prev.x + (ddx / d) * seg;
            cur.y = prev.y + (ddy / d) * seg;
          }

          const moving = mode === 'orbit' || Math.hypot(vx, vy) > 26;
          if (moving && mode !== 'landed') {
            trailL.push({ x: out.edgeL.x, y: out.edgeL.y, life: 1 });
            trailR.push({ x: out.edgeR.x, y: out.edgeR.y, life: 1 });
            const maxT = mode === 'orbit' ? 36 : 16;
            if (trailL.length > maxT) trailL.shift();
            if (trailR.length > maxT) trailR.shift();
          }

          if (Math.hypot(posX - lastTrailX, posY - lastTrailY) > 14 && mode !== 'landed') {
            basketTrail.push({ x: posX, y: posY, life: 1 });
            lastTrailX = posX;
            lastTrailY = posY;
            if (basketTrail.length > 20) basketTrail.shift();
          }

          if (sparks.length > 0) {
            ctx.save();
            ctx.lineCap = 'round';
            for (const s of sparks) {
              const ang = Math.atan2(s.vy, s.vx);
              ctx.globalAlpha = clamp(s.life, 0, 1);
              ctx.strokeStyle = s.color;
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(s.x, s.y);
              ctx.lineTo(s.x - Math.cos(ang) * s.len * s.life, s.y - Math.sin(ang) * s.len * s.life);
              ctx.stroke();
            }
            ctx.restore();
          }
        }

        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  }
})();
