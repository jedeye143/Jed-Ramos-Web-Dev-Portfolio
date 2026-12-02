/* ==========================================================================
   Jed. — Honest Mode, Interactive Ledger & Receipt Stamp
   ========================================================================== */

(() => {
  const toggleBtn = document.getElementById('honestToggle');
  const toggleLabel = document.getElementById('toggleLabel');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isHonest = document.body.classList.toggle('is-honest');
      toggleBtn.setAttribute('aria-pressed', String(isHonest));
      if (toggleLabel) {
        toggleLabel.textContent = isHonest ? 'Filter: Honest' : 'Filter: Polite';
      }
    });
  }

  // Background theme switcher (White / Beige / Black)
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const bg = btn.getAttribute('data-set-bg');
      document.body.setAttribute('data-bg', bg);
      swatchBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // Allow tapping ledger rows on mobile/touch to toggle active state
  const rows = document.querySelectorAll('.ledger-row');
  rows.forEach((row) => {
    row.addEventListener('click', () => {
      const wasActive = row.classList.contains('is-active');
      rows.forEach((r) => r.classList.remove('is-active'));
      if (!wasActive) row.classList.add('is-active');
    });
  });

  // Witty Receipt Stamp & Tape Easter Eggs
  const tapeBtn = document.getElementById('receiptTapeBtn');
  if (tapeBtn) {
    const tapeLines = [
      'DO NOT FOLD · 3 BRAINS',
      'CHEAPER THAN AN AGENCY',
      'ZERO SLACK DRAMA INSIDE',
      '100% HUMAN + AI SPEED'
    ];
    let tIdx = 0;
    tapeBtn.addEventListener('click', () => {
      tIdx = (tIdx + 1) % tapeLines.length;
      tapeBtn.textContent = tapeLines[tIdx];
    });
  }

  const stampBtn = document.getElementById('receiptStampBtn');
  const stampEl = document.getElementById('receiptStamp');
  if (stampBtn && stampEl) {
    const stamps = ['BEST ROI', 'HIRED ✓', 'NO DRAMA', 'SHIP IT'];
    let idx = 0;
    stampBtn.addEventListener('click', () => {
      idx = (idx + 1) % stamps.length;
      stampEl.textContent = stamps[idx];
      stampBtn.classList.remove('is-stamped');
      void stampBtn.offsetWidth; // retrigger thump animation
      stampBtn.classList.toggle('is-stamped', idx !== 0);
    });
  }

  // Subtle magnetic pull on primary CTA (desktop hover only)
  const cta = document.querySelector('.btn-witty');
  if (cta && window.matchMedia('(hover: hover)').matches) {
    cta.addEventListener('mousemove', (e) => {
      const r = cta.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.14;
      const y = (e.clientY - r.top - r.height / 2) * 0.14;
      cta.style.transform = `translate(${x}px, ${y}px)`;
    });
    cta.addEventListener('mouseleave', () => {
      cta.style.transform = '';
    });
  }

  // Interactive 3D Desk-Tilt on Hero Receipt (desktop hover only)
  const receiptCard = document.getElementById('receiptCard');
  if (receiptCard && window.matchMedia('(hover: hover)').matches) {
    receiptCard.addEventListener('mousemove', (e) => {
      const r = receiptCard.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
      receiptCard.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotate(-0.6deg) translateY(-4px)`;
    });
    receiptCard.addEventListener('mouseleave', () => {
      receiptCard.style.transform = '';
    });
  }

  // Silky Eased Nav Scroll + Transit HUD + Mobile Dock Active Spy
  const transitHud = document.getElementById('navTransitHud');
  const dockLinks = Array.from(document.querySelectorAll('.md-link'));
  const navLinks = Array.from(document.querySelectorAll('.header .nav a'));
  let scrollRaf = null;
  let hudTimer = null;

  function easeInOutQuint(t) {
    return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
  }

  function smoothScrollToY(targetY, label) {
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    if (hudTimer) clearTimeout(hudTimer);

    const startY = window.scrollY;
    const diff = targetY - startY;
    if (Math.abs(diff) < 8) return;

    const duration = Math.min(980, Math.max(520, Math.abs(diff) * 0.22));
    const startTime = performance.now();

    if (transitHud && label) {
      transitHud.textContent = `JUMPING TO → ${label.toUpperCase()}`;
      transitHud.classList.add('is-visible');
    }

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeInOutQuint(progress);
      window.scrollTo(0, startY + diff * eased);

      if (progress < 1) {
        scrollRaf = requestAnimationFrame(step);
      } else {
        scrollRaf = null;
        if (transitHud) {
          hudTimer = setTimeout(() => transitHud.classList.remove('is-visible'), 220);
        }
      }
    }

    scrollRaf = requestAnimationFrame(step);
  }

  const SECTION_LABELS = {
    about: '02 / ABOUT',
    changelog: '02.2 / GIT LOG',
    stack: '02.5 / SPEC SHEET',
    process: '02.8 / PROCESS',
    work: '03 / WORK',
    certificates: '03.8 / CERTIFICATES',
    faq: '04.5 / INTERROGATION',
    estimator: '04.8 / ESTIMATOR',
    contact: '05 / CONTACT'
  };

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') {
      e.preventDefault();
      smoothScrollToY(0, 'TOP');
      return;
    }
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY;
    smoothScrollToY(y, SECTION_LABELS[id] || link.textContent.trim());
  });

  function updateActiveNav() {
    const ids = ['about', 'stack', 'work', 'certificates', 'faq', 'contact'];
    const marker = window.innerHeight * 0.35;
    let activeId = '';

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top <= marker && r.bottom > 80) {
        activeId = id;
      }
    });

    dockLinks.forEach((a) => {
      const isMatch = a.dataset.nav === activeId;
      a.classList.toggle('is-active', isMatch);
      if (isMatch) {
        a.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    navLinks.forEach((a) => {
      const targetId = a.getAttribute('href')?.slice(1);
      a.classList.toggle('is-active', targetId === activeId);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  setTimeout(updateActiveNav, 400);

  // Unique organic curved shapes + flowing fine-line contours per section
  const SECTION_SHAPES = {
    '.about-sticky': `
      <svg class="sb-piece sb-tr" viewBox="0 0 380 280" fill="none">
        <path class="sb-1" d="M60 0 H380 V250 C280 230, 220 165, 195 95 C175 40, 120 12, 60 0 Z" />
        <path class="sb-2" d="M180 0 H380 V150 C310 135, 250 85, 180 0 Z" />
        <path class="sb-line" d="M35 0 C125 45, 210 150, 380 235" />
      </svg>
      <svg class="sb-piece sb-bl" viewBox="0 0 460 170" fill="none">
        <path class="sb-2" d="M0 10 C130 10, 220 70, 290 170 H0 Z" />
        <path class="sb-1" d="M160 170 C215 95, 330 70, 460 170 Z" />
        <path class="sb-line" d="M0 32 C125 32, 235 90, 320 170" />
      </svg>`,

    '.changelog-section': `
      <svg class="sb-piece sb-tr" viewBox="0 0 380 260" fill="none">
        <path class="sb-1" d="M40 0 H380 V240 C260 205, 165 115, 40 0 Z" />
        <path class="sb-line" d="M20 0 C150 118, 255 210, 380 250" />
      </svg>
      <svg class="sb-piece sb-bl" viewBox="0 0 440 160" fill="none">
        <path class="sb-2" d="M0 20 C150 20, 290 70, 440 160 H0 Z" />
      </svg>`,

    '.process-section': `
      <svg class="sb-piece sb-tl" viewBox="0 0 340 200" fill="none">
        <path class="sb-1" d="M0 0 H320 C245 95, 130 155, 0 190 Z" />
        <path class="sb-line" d="M0 205 C140 165, 260 100, 335 0" />
      </svg>
      <svg class="sb-piece sb-br" viewBox="0 0 680 340" fill="none">
        <path class="sb-1" d="M680 80 C515 115, 345 210, 200 340 H680 Z" />
      </svg>`,

    '.estimator-section': `
      <svg class="sb-piece sb-tl" viewBox="0 0 340 220" fill="none">
        <path class="sb-1" d="M0 0 H300 C255 110, 145 180, 0 210 Z" />
      </svg>
      <svg class="sb-piece sb-br" viewBox="0 0 680 360" fill="none">
        <path class="sb-2" d="M680 60 C510 120, 355 230, 210 360 H680 Z" />
        <path class="sb-line" d="M180 360 C335 215, 495 105, 680 45" />
      </svg>`,

    '.stack-section': `
      <svg class="sb-piece sb-tl" viewBox="0 0 360 240" fill="none">
        <path class="sb-1" d="M0 0 H320 C295 135, 175 215, 0 220 Z" />
        <path class="sb-line" d="M345 0 C310 148, 185 228, 0 235" />
      </svg>
      <svg class="sb-piece sb-br" viewBox="0 0 760 440" fill="none">
        <path class="sb-2" d="M760 80 C590 120, 440 245, 240 440 H760 Z" />
        <path class="sb-1" d="M760 230 C645 255, 535 330, 440 440 H760 Z" />
        <path class="sb-line" d="M205 440 C405 245, 565 115, 760 65" />
        <path class="sb-line" d="M405 440 C515 325, 635 250, 760 218" />
      </svg>`,

    '.archive-section': `
      <svg class="sb-piece sb-tr" viewBox="0 0 420 300" fill="none">
        <path class="sb-1" d="M20 0 H420 V290 C310 245, 225 140, 20 0 Z" />
        <path class="sb-line" d="M0 15 C185 115, 290 220, 420 275" />
      </svg>
      <svg class="sb-piece sb-bl" viewBox="0 0 520 160" fill="none">
        <path class="sb-2" d="M0 20 C180 20, 340 65, 520 160 H0 Z" />
        <path class="sb-line" d="M0 5 C195 5, 365 55, 520 145" />
      </svg>`,

    '.certs-section': `
      <svg class="sb-piece sb-tl" viewBox="0 0 380 260" fill="none">
        <path class="sb-1" d="M0 0 H360 C270 110, 145 190, 0 245 Z" />
        <path class="sb-2" d="M0 0 H220 C170 75, 95 130, 0 165 Z" />
        <path class="sb-line" d="M0 258 C165 195, 295 105, 375 0" />
      </svg>
      <svg class="sb-piece sb-br" viewBox="0 0 700 420" fill="none">
        <path class="sb-1" d="M700 60 C535 140, 360 265, 210 420 H700 Z" />
        <path class="sb-line" d="M180 420 C340 255, 525 130, 700 45" />
      </svg>`,

    '.faq-section': `
      <svg class="sb-piece sb-tc" viewBox="0 0 640 150" fill="none">
        <path class="sb-1" d="M0 0 H640 C515 95, 390 125, 260 95 C155 70, 75 30, 0 0 Z" />
        <path class="sb-line" d="M15 0 C130 65, 340 140, 625 12" />
      </svg>
      <svg class="sb-piece sb-bl" viewBox="0 0 480 180" fill="none">
        <path class="sb-2" d="M0 0 C165 35, 325 90, 480 180 H0 Z" />
        <path class="sb-line" d="M0 22 C155 58, 305 110, 455 180" />
      </svg>`,

    '.contact-section': `
      <svg class="sb-piece sb-tr" viewBox="0 0 440 260" fill="none">
        <path class="sb-1" d="M60 0 H440 V250 C335 190, 215 110, 60 0 Z" />
        <path class="sb-line" d="M35 0 C195 110, 320 190, 440 242" />
      </svg>
      <svg class="sb-piece sb-br" viewBox="0 0 680 380" fill="none">
        <path class="sb-2" d="M680 120 C520 140, 370 230, 230 380 H680 Z" />
        <path class="sb-line" d="M200 380 C355 220, 515 125, 680 105" />
      </svg>
      <svg class="sb-piece sb-bl" viewBox="0 0 380 130" fill="none">
        <path class="sb-1" d="M0 20 C135 20, 260 60, 380 130 H0 Z" />
      </svg>`,

    '.site-footer': `
      <svg class="sb-piece sb-horizon" viewBox="0 0 1180 240" fill="none">
        <path class="sb-1" d="M0 240 C260 35, 920 35, 1180 240 Z" />
        <path class="sb-line" d="M25 240 C285 20, 895 20, 1155 240" />
      </svg>`
  };

  function injectSectionShapes() {
    Object.entries(SECTION_SHAPES).forEach(([selector, markup]) => {
      document.querySelectorAll(selector).forEach((sec) => {
        if (sec.querySelector('.shapes-bg')) return;
        const layer = document.createElement('div');
        layer.className = 'shapes-bg';
        layer.setAttribute('aria-hidden', 'true');
        layer.innerHTML = markup;
        sec.prepend(layer);
      });
    });
  }

  injectSectionShapes();
  const mountObserver = new MutationObserver(injectSectionShapes);
  document
    .querySelectorAll('#aboutMount, #changelogMount, #stackMount, #processMount, #workMount, #certsMount, #faqMount, #estimatorMount, #contactMount, #footerMount')
    .forEach((m) => mountObserver.observe(m, { childList: true }));

  // Interactive Fragile Tear-Strip Rip Feedback
  document.querySelectorAll('.section-seam').forEach((seam) => {
    const tag = seam.querySelector('.ss-tag');
    const origText = tag ? tag.textContent : '';
    seam.addEventListener('click', () => {
      seam.classList.remove('is-ripping');
      void seam.offsetWidth;
      seam.classList.add('is-ripping');
      if (tag) {
        tag.textContent = '✂ CAREFUL — STILL HOLDING!';
        setTimeout(() => {
          tag.textContent = origText;
        }, 1200);
      }
    });
  });
})();
