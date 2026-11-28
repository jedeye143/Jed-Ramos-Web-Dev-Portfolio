/* ==========================================================================
   Witty 3-Brain Rolodex Preloader Controller
   ========================================================================== */

(() => {
  const loader = document.getElementById('siteLoader');
  const wordEl = document.getElementById('loaderWord');
  const subEl = document.getElementById('loaderSub');
  const steps = Array.from(document.querySelectorAll('.ls-step'));
  const skipBtn = document.getElementById('loaderSkip');

  if (!loader || !wordEl || !subEl) return;

  const frames = [
    { word: 'GRAPHIC.', sub: 'Makes it look expensive.', final: false },
    { word: 'UI / UX.', sub: 'Makes it make sense.', final: false },
    { word: 'FULL-STACK + AI.', sub: 'Makes it actually ship.', final: false },
    { word: '1× JED.', sub: 'Zero handoff drama.', final: true },
  ];

  let idx = 0;
  let finished = false;
  let timer = null;

  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    loader.classList.add('is-done');
    loader.setAttribute('aria-hidden', 'true');
    // Trigger synchronized Hero settle & headline cascade right as the beige curtain sweeps past
    setTimeout(() => {
      document.body.classList.remove('is-loading');
    }, 150);
    setTimeout(() => {
      loader.remove();
    }, 1100);
  }

  function showNext() {
    if (finished) return;
    idx++;
    if (idx >= frames.length) {
      finish();
      return;
    }

    const f = frames[idx];
    wordEl.textContent = f.word;
    wordEl.classList.toggle('is-final', f.final);
    // Retrigger crisp rolodex snap animation
    wordEl.style.animation = 'none';
    void wordEl.offsetWidth;
    wordEl.style.animation = '';

    subEl.textContent = f.sub;
    steps.forEach((s, i) => s.classList.toggle('is-lit', i <= idx));

    const delay = f.final ? 520 : 420;
    timer = setTimeout(showNext, delay);
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', finish);
  }

  timer = setTimeout(showNext, 420);
})();
