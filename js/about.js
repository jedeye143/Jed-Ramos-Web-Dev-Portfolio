/* ==========================================================================
   About Section Loader & 3D Scroll-Peel Deck Physics
   ========================================================================== */

(() => {
  const mount = document.getElementById('aboutMount');
  if (!mount) return;

  fetch('sections/about.html')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load about.html');
      return res.text();
    })
    .then((html) => {
      mount.innerHTML = html;
      initAboutPeel();
    })
    .catch((err) => {
      console.error(err);
    });

  function initAboutPeel() {
    const runway = document.getElementById('about');
    const cards = Array.from(document.querySelectorAll('.peel-card'));
    const progressFill = document.getElementById('aboutProgressFill');
    const stepLabel = document.getElementById('aboutStepLabel');
    const bgNum = document.getElementById('aboutBgNum');
    const roleTag = document.getElementById('aboutRoleTag');
    const dots = Array.from(document.querySelectorAll('.c-dot'));

    if (!runway || cards.length === 0) return;

    const chapterTitles = [
      'CHAPTER 01 — GRAPHIC EYE',
      'CHAPTER 02 — UI / UX BRAIN',
      'CHAPTER 03 — FULL-STACK + AI',
      'CHAPTER 04 — THE VERDICT',
    ];

    let targetP = 0;
    let curP = 0;

    function onScroll() {
      const rect = runway.getBoundingClientRect();
      const scrollable = runway.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      targetP = Math.max(0, Math.min(1, -rect.top / scrollable));
    }

    function render() {
      curP += (targetP - curP) * 0.14;

      if (progressFill) {
        progressFill.style.width = `${(curP * 100).toFixed(1)}%`;
      }

      // 3 transitions across 4 cards (0->1, 1->2, 2->3)
      const totalSteps = cards.length - 1;
      const scaled = curP * totalSteps;
      const activeIdx = Math.min(cards.length - 1, Math.round(scaled));

      if (stepLabel) stepLabel.textContent = `CHAPTER 0${activeIdx + 1} / 04`;
      if (bgNum) {
        bgNum.textContent = `0${activeIdx + 1}`;
        bgNum.style.transform = `translate3d(0, ${-curP * 60}px, 0)`;
      }
      if (roleTag) roleTag.textContent = chapterTitles[activeIdx];
      dots.forEach((d, i) => d.classList.toggle('is-active', i === activeIdx));

      const isMobile = window.innerWidth <= 900;
      cards.forEach((card, i) => {
        card.style.zIndex = String(cards.length - i);

        // How far this card has been peeled away (0 = on top, 1 = peeled off)
        const peel = Math.max(0, Math.min(1, scaled - i));

        if (i < cards.length - 1 && peel > 0) {
          // Peel up, rotate, and fly off the top-left
          const tx = -peel * (isMobile ? 95 : 110);
          const ty = -peel * (isMobile ? 115 : 135);
          const rot = -peel * (isMobile ? 10 : 14);
          const sc = 1 - peel * 0.08;
          card.style.transform = `translate3d(${tx}%, ${ty}%, 0) rotate(${rot}deg) scale(${sc})`;
          card.style.opacity = String(Math.max(0, 1 - peel * 1.15));
        } else {
          // Waiting neatly in the stacked deck behind the active card
          const depth = Math.max(0, i - scaled);
          const offset = depth * (isMobile ? 8 : 12);
          const rot = depth * (isMobile ? 1.5 : 2.2);
          const sc = 1 - depth * 0.035;
          card.style.transform = `translate3d(${offset}px, ${offset}px, 0) rotate(${rot}deg) scale(${sc})`;
          card.style.opacity = '1';
        }
      });

      requestAnimationFrame(render);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    render();
  }
})();
