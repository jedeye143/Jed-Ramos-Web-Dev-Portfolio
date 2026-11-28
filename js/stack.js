/* ==========================================================================
   Stack Section Loader — Nutrition Label Scroll Tilt + Meter Fill Reveal
   ========================================================================== */

(() => {
  const mount = document.getElementById('stackMount');
  if (!mount) return;

  fetch('sections/stack.html')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load stack.html');
      return res.text();
    })
    .then((html) => {
      mount.innerHTML = html;
      initStackSection();
    })
    .catch((err) => console.error(err));

  function initStackSection() {
    const tabs = Array.from(document.querySelectorAll('.st-tab'));
    const items = Array.from(document.querySelectorAll('.stack-item'));
    const label = document.getElementById('nutritionLabel');
    const section = document.getElementById('stack');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.st;
        tabs.forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');

        items.forEach((item) => {
          const match = cat === 'all' || item.dataset.stcat === cat;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    items.forEach((item, i) => {
      item.style.setProperty('--stagger', `${(i % 2) * 90}ms`);
      obs.observe(item);
    });

    // Subtle scroll-scrubbed tilt on the Nutrition Facts Label
    function updateLabelTilt() {
      if (!label || !section || window.innerWidth <= 960) {
        if (label) label.style.transform = '';
        return;
      }
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      const tilt = (p - 0.5) * -3.2;
      label.style.transform = `rotate(${tilt.toFixed(2)}deg)`;
    }

    window.addEventListener('scroll', updateLabelTilt, { passive: true });
    window.addEventListener('resize', updateLabelTilt);
    updateLabelTilt();
  }
})();
