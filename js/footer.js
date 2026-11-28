/* ==========================================================================
   Architectural Footer Loader — Live PH Clock + Scroll Wordmark Reveal
   ========================================================================== */

(() => {
  const mount = document.getElementById('footerMount');
  if (!mount) return;

  fetch('sections/footer.html')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load footer.html');
      return res.text();
    })
    .then((html) => {
      mount.innerHTML = html;
      initFooter();
    })
    .catch((err) => console.error(err));

  function initFooter() {
    const clockEl = document.getElementById('sfClock');
    const noteEl = document.getElementById('sfClockNote');
    const topBtn = document.getElementById('sfTopBtn');
    const wordmark = document.getElementById('sfWordmark');
    const footer = document.getElementById('siteFooter');

    function updateClock() {
      if (!clockEl) return;
      const now = new Date();
      const phTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }).format(now);
      const hour24 = Number(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Manila',
          hour: 'numeric',
          hour12: false
        }).format(now)
      );

      clockEl.textContent = `${phTime} · GMT+8`;
      if (noteEl) {
        if (hour24 >= 0 && hour24 < 6) {
          noteEl.textContent = 'Late-night hours in Moises Padilla — probably debugging or asleep.';
        } else if (hour24 >= 6 && hour24 < 12) {
          noteEl.textContent = 'Morning in Moises Padilla — coffee active, inbox open.';
        } else if (hour24 >= 12 && hour24 < 19) {
          noteEl.textContent = 'Afternoon in Moises Padilla — shipping code & pixels.';
        } else {
          noteEl.textContent = 'Evening in Moises Padilla — still replying faster than agencies.';
        }
      }
    }

    updateClock();
    setInterval(updateClock, 1000);

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    function updateWordmark() {
      if (!wordmark || !footer) return;
      const r = footer.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.top > vh) return;
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.75)));
      const ty = (1 - p) * 56;
      const sc = 0.92 + p * 0.08;
      wordmark.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
    }

    window.addEventListener('scroll', updateWordmark, { passive: true });
    window.addEventListener('resize', updateWordmark);
    updateWordmark();
  }
})();
