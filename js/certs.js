/* ==========================================================================
   Certificates Section Loader, Gallery Switcher & Lightbox Integration
   ========================================================================== */

(() => {
  const mount = document.getElementById('certsMount');
  if (!mount) return;

  fetch('sections/certs.html')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load certs.html');
      return res.text();
    })
    .then((html) => {
      mount.innerHTML = html;
      initCertsGallery();
    })
    .catch((err) => {
      console.error(err);
    });

  function initCertsGallery() {
    const thumbs = Array.from(document.querySelectorAll('.cert-thumb'));
    const mainImg = document.getElementById('certMainImg');
    const imgWrap = mainImg?.parentElement;
    const frame = document.getElementById('certFeaturedFrame');
    const stage = document.getElementById('certsStage');
    const indexLabel = document.getElementById('certIndexLabel');
    const titleLabel = document.getElementById('certTitleLabel');
    const witNote = document.getElementById('certWitNote');
    const prevBtn = document.getElementById('certPrev');
    const nextBtn = document.getElementById('certNext');
    const zoomBtn = document.getElementById('certZoomBtn');
    const strip = document.getElementById('certsStrip');
    const section = document.getElementById('certificates');

    if (!thumbs.length || !mainImg) return;

    let currentIdx = 0;

    function selectCert(idx) {
      currentIdx = (idx + thumbs.length) % thumbs.length;
      const target = thumbs[currentIdx];
      const src = target.dataset.src;
      const title = target.dataset.title || 'CERTIFICATE';
      const wit = target.dataset.wit || '“Verified proof that the late nights paid off.”';

      thumbs.forEach((t) => t.classList.remove('is-active'));
      target.classList.add('is-active');
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

      if (imgWrap) imgWrap.classList.add('is-swapping');
      setTimeout(() => {
        mainImg.src = src;
        if (indexLabel) {
          indexLabel.textContent = `CERTIFICATE // ${String(currentIdx + 1).padStart(2, '0')} OF ${thumbs.length}`;
        }
        if (titleLabel) titleLabel.textContent = title;
        if (witNote) witNote.textContent = wit;
        if (imgWrap) imgWrap.classList.remove('is-swapping');
      }, 140);
    }

    thumbs.forEach((t, i) => {
      t.addEventListener('click', () => selectCert(i));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => selectCert(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => selectCert(currentIdx + 1));

    function openCertLightbox() {
      const lb = document.getElementById('shotLightbox');
      const lbImg = document.getElementById('lightboxImg');
      const lbTitle = document.getElementById('lightboxTitle');
      if (lb && lbImg) {
        lbImg.src = mainImg.src;
        if (lbTitle && titleLabel) lbTitle.textContent = titleLabel.textContent;
        lb.classList.add('is-open');
        lb.setAttribute('aria-hidden', 'false');
      }
    }

    if (imgWrap) imgWrap.addEventListener('click', openCertLightbox);
    if (zoomBtn) zoomBtn.addEventListener('click', openCertLightbox);

    // Stamp slam reveal when Certificates stage enters viewport
    if (stage) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              stage.classList.add('is-in');
              obs.unobserve(stage);
            }
          });
        },
        { threshold: 0.25 }
      );
      obs.observe(stage);
    }

    const viewport = strip?.parentElement;

    // Scroll-scrubbed un-tilt on the Featured Frame + Full Filmstrip Glide
    function updateCertsScroll() {
      const vh = window.innerHeight;

      if (frame) {
        const fr = frame.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (vh - fr.top) / (vh * 0.65)));
        const rot = (1 - p) * -4;
        const ty = (1 - p) * 38;
        const sc = 0.96 + p * 0.04;
        frame.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      }

      if (!viewport || !strip || !section || window.innerWidth <= 860) return;
      const r = section.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const maxScroll = Math.max(0, strip.scrollWidth - viewport.clientWidth);
      if (maxScroll <= 0) return;
      const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      viewport.scrollLeft = p * maxScroll;
    }

    window.addEventListener('scroll', updateCertsScroll, { passive: true });
    window.addEventListener('resize', updateCertsScroll);
    updateCertsScroll();
  }
})();
