/* ==========================================================================
   Process Section Loader — Guaranteed Reveal + Scroll Line & Counter
   ========================================================================== */

(() => {
  const mount = document.getElementById('processMount');
  if (!mount) return;

  fetch('sections/process.html')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load process.html');
      return res.text();
    })
    .then((html) => {
      mount.innerHTML = html;
      initProcess();
    })
    .catch((err) => console.error(err));

  function initProcess() {
    const section = document.getElementById('process');
    const header = section?.querySelector('.pr-header');
    const skipNum = document.getElementById('prSkipNum');
    const steps = Array.from(document.querySelectorAll('.pr-step'));

    steps.forEach((step, i) => {
      step.style.setProperty('--stagger', `${i * 80}ms`);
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
      { threshold: 0.02 }
    );
    steps.forEach((step) => obs.observe(step));

    let counted = false;
    function updateProcessScroll() {
      if (!section) return;
      const vh = window.innerHeight;
      const r = section.getBoundingClientRect();

      // Fallback reveal check so steps are never stuck hidden
      steps.forEach((step) => {
        if (!step.classList.contains('is-in') && step.getBoundingClientRect().top < vh * 0.95) {
          step.classList.add('is-in');
        }
      });

      if (r.bottom < 0 || r.top > vh) return;
      const p = Math.max(0, Math.min(1, (vh * 0.8 - r.top) / Math.max(1, r.height * 0.75)));
      if (header) {
        header.style.setProperty('--pr-progress', `${(p * 100).toFixed(1)}%`);
      }

      if (!counted && p > 0.12 && skipNum) {
        counted = true;
        let cur = 0;
        const tick = setInterval(() => {
          cur++;
          skipNum.textContent = cur >= 12 ? '12+' : String(cur);
          if (cur >= 12) clearInterval(tick);
        }, 45);
      }
    }

    window.addEventListener('scroll', updateProcessScroll, { passive: true });
    window.addEventListener('resize', updateProcessScroll);
    updateProcessScroll();
  }
})();
