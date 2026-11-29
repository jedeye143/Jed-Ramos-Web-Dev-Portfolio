/* ==========================================================================
   Work Section Loader, Curtain-Wipe Theater & Complete Archive Filter
   ========================================================================== */

(() => {
  const mount = document.getElementById('workMount');
  if (!mount) return;

  fetch('sections/work.html')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load work.html');
      return res.text();
    })
    .then((html) => {
      mount.innerHTML = html;
      initCurtainTheater();
    })
    .catch((err) => {
      console.error(err);
    });

  function initCurtainTheater() {
    const runway = document.getElementById('work');
    const slides = Array.from(document.querySelectorAll('.curtain-slide'));
    const jumps = Array.from(document.querySelectorAll('.wt-jump'));
    const counter = document.getElementById('wtCounter');

    if (runway && slides.length > 0) {
      let targetP = 0;
      let curP = 0;

      const onScroll = () => {
        const rect = runway.getBoundingClientRect();
        const scrollable = runway.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        targetP = Math.max(0, Math.min(1, -rect.top / scrollable));
      };

      const render = () => {
        curP += (targetP - curP) * 0.14;
        const totalTransitions = slides.length - 1;
        const scaled = curP * totalTransitions;
        const activeIdx = Math.min(slides.length - 1, Math.round(scaled));

        if (counter) counter.textContent = `0${activeIdx + 1} / 0${slides.length}`;
        jumps.forEach((btn, i) => btn.classList.toggle('is-active', i === activeIdx));

        slides.forEach((slide, i) => {
          slide.style.zIndex = String(i + 1);
          if (i === 0) {
            slide.style.clipPath = 'inset(0% 0% 0% 0%)';
            return;
          }
          const wipe = Math.max(0, Math.min(1, scaled - (i - 1)));
          const topInset = (1 - wipe) * 100;
          slide.style.clipPath = `inset(${topInset.toFixed(2)}% 0% 0% 0%)`;
        });

        requestAnimationFrame(render);
      };

      jumps.forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.target);
          const scrollable = runway.offsetHeight - window.innerHeight;
          const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
          const targetY = runwayTop + (idx / (slides.length - 1)) * scrollable;
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        });
      });

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
      render();
    }

    // Complete Archive Filtering (All 27 entries)
    const afBtns = Array.from(document.querySelectorAll('.af-btn'));
    const archRows = Array.from(document.querySelectorAll('.arch-row'));
    const archDividers = Array.from(document.querySelectorAll('.arch-divider'));

    afBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.af;
        afBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        archDividers.forEach((div) => {
          div.classList.toggle('is-hidden', filter !== 'all');
        });

        archRows.forEach((row) => {
          const cats = row.dataset.afcat || '';
          const match = filter === 'all' || cats.includes(filter);
          row.classList.toggle('is-hidden', !match);
        });
      });
    });

    // Floating Screenshot Hover Preview + Click-to-Open Lightbox
    const floatBox = document.getElementById('archFloatPreview');
    const floatImg = document.getElementById('archFloatImg');
    const lightbox = document.getElementById('shotLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxClose = document.getElementById('lightboxClose');

    function openLightbox(src, title) {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      if (lightboxTitle) lightboxTitle.textContent = title;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }

    // Scale live website iframes cleanly to fit .live-frame-box + reveal on load
    const liveBoxes = Array.from(document.querySelectorAll('.live-frame-box'));

    function scaleLiveIframes() {
      liveBoxes.forEach((box) => {
        const iframe = box.querySelector('.live-iframe');
        if (!iframe) return;
        const scale = box.clientWidth / 1366;
        iframe.style.transform = `scale(${scale.toFixed(4)})`;
      });
    }

    liveBoxes.forEach((box) => {
      const iframe = box.querySelector('.live-iframe');
      if (!iframe) return;
      iframe.addEventListener('load', () => {
        iframe.classList.add('is-loaded');
      });
      iframe.addEventListener('error', () => {
        iframe.style.display = 'none';
      });
    });

    scaleLiveIframes();
    window.addEventListener('resize', scaleLiveIframes);

    // Allow clicking Curtain Theater screenshots to open fullscreen lightbox (when no live iframe or fallback)
    document.querySelectorAll('.cs-shot-frame[data-zoom]').forEach((frame) => {
      frame.addEventListener('click', (e) => {
        if (e.target.closest('.live-iframe.is-loaded')) return;
        openLightbox(frame.dataset.zoom, frame.dataset.zoomTitle || 'Project Preview');
      });
    });

    archRows.forEach((row, idx) => {
      const imgPath = row.dataset.img;
      const yearEl = row.querySelector('.ar-year');
      const mainEl = row.querySelector('.ar-main');
      const stackEl = row.querySelector('.ar-stack');
      const actionEl = row.querySelector('.ar-multi-links, .ar-link, .ar-tag');
      const title = row.querySelector('h3')?.childNodes[0]?.textContent?.trim() || 'Project';
      const fullTitle = row.querySelector('h3')?.textContent || title;

      // Build clean, frameless editorial Archive item with hover Director's Note
      const witQuote = row.querySelector('.honest-copy.wit')?.textContent?.trim() || '';

      const thumb = document.createElement('div');
      thumb.className = imgPath ? 'ar-thumb' : 'ar-thumb is-typo';

      if (imgPath) {
        const img = document.createElement('img');
        img.src = imgPath;
        img.alt = `${title} preview`;
        img.loading = 'lazy';
        thumb.appendChild(img);
        thumb.addEventListener('click', () => openLightbox(imgPath, fullTitle));
      } else {
        const strong = document.createElement('strong');
        strong.textContent = title;
        const sub = document.createElement('span');
        sub.textContent = 'LIVE WEB EXPERIENCE';
        thumb.appendChild(strong);
        thumb.appendChild(sub);
      }

      if (witQuote) {
        const hoverWit = document.createElement('div');
        hoverWit.className = 'ar-hover-wit';
        hoverWit.textContent = witQuote;
        thumb.appendChild(hoverWit);
      }

      if (imgPath) {
        const inspectCue = document.createElement('span');
        inspectCue.className = 'ar-inspect-cue';
        inspectCue.textContent = 'INSPECT ↗';
        thumb.appendChild(inspectCue);
      }

      const cats = row.dataset.afcat || '';
      const wittyStatus = cats.includes('live')
        ? 'LIVE IN PROD ✓'
        : cats.includes('figma')
          ? 'AUTO-LAYOUTED ✓'
          : cats.includes('graphic')
            ? '47 LAYERS DEEP'
            : 'ACTUALLY COMPILES ✓';

      const metaTop = document.createElement('div');
      metaTop.className = 'ar-meta-top';
      const numSpan = document.createElement('span');
      numSpan.textContent = `NO. ${String(idx + 1).padStart(2, '0')} · ${yearEl ? yearEl.textContent : '2026'}`;
      const statusSpan = document.createElement('span');
      statusSpan.className = 'ar-status-wit';
      statusSpan.textContent = wittyStatus;
      metaTop.appendChild(numSpan);
      metaTop.appendChild(statusSpan);

      const foot = document.createElement('div');
      foot.className = 'ar-card-foot';
      if (stackEl) foot.appendChild(stackEl);
      if (actionEl) foot.appendChild(actionEl);

      row.innerHTML = '';
      row.appendChild(thumb);
      row.appendChild(metaTop);
      if (mainEl) row.appendChild(mainEl);
      row.appendChild(foot);

      const previewBtn = row.querySelector('.ar-preview-btn');
      if (previewBtn && imgPath) {
        previewBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openLightbox(imgPath, fullTitle);
        });
      }
    });
    // Staggered Clip-Path Reveal + Subtle Thumbnail Scroll Parallax
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    archRows.forEach((row, i) => {
      row.style.setProperty('--stagger', `${(i % 3) * 85}ms`);
      observer.observe(row);
    });

    function updateThumbParallax() {
      if (window.innerWidth <= 760) return;
      const vh = window.innerHeight;
      archRows.forEach((row) => {
        if (row.classList.contains('is-hidden')) return;
        const img = row.querySelector('.ar-thumb img');
        if (!img) return;
        const r = row.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const norm = (r.top + r.height / 2) / vh - 0.5;
        img.style.setProperty('--py', `${(norm * -14).toFixed(1)}px`);
      });
    }

    window.addEventListener('scroll', updateThumbParallax, { passive: true });
    window.addEventListener('resize', updateThumbParallax);
    updateThumbParallax();
  }
})();
