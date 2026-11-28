/* ==========================================================================
   FAQ Section Loader — Interactive Interrogation Dossier + Scroll Un-Tilt
   ========================================================================== */

(() => {
  const mount = document.getElementById('faqMount');
  if (!mount) return;

  fetch('sections/faq.html')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load faq.html');
      return res.text();
    })
    .then((html) => {
      mount.innerHTML = html;
      initFaqDesk();
    })
    .catch((err) => console.error(err));

  function initFaqDesk() {
    const desk = document.getElementById('faqDesk');
    const tabs = Array.from(document.querySelectorAll('.fq-tab'));
    const dossier = document.getElementById('faqDossier');
    const fdFile = document.getElementById('fdFile');
    const fdStamp = document.getElementById('fdStamp');
    const fdQuestion = document.getElementById('fdQuestion');
    const fdOfficial = document.getElementById('fdOfficial');
    const fdTruth = document.getElementById('fdTruth');
    const fdCounter = document.getElementById('fdCounter');
    const fdNext = document.getElementById('fdNext');

    if (!tabs.length || !dossier) return;

    const DATA = [
      {
        file: 'DOSSIER // Q.01',
        stamp: 'VERDICT: NO CAP ✓',
        q: '“Wait—Graphic, UI/UX, AND Full-Stack? Are you actually good at all three?”',
        official:
          'Started in Photoshop (posters, sports editorials, brand identity), leveled up into Figma systems, and engineered full-stack apps in ASP.NET Core, Spring Boot, and JS. One brain owns the pixels and the database.',
        truth:
          '“Yes—which means the developer never tells the designer ‘that layout is impossible,’ because they’re the exact same person.”'
      },
      {
        file: 'DOSSIER // Q.02',
        stamp: 'VERDICT: 2× VELOCITY ✓',
        q: '“Be honest: do you just let AI write all your code?”',
        official:
          'I use Cursor, GitHub Copilot, Gemini, and ChatGPT to accelerate boilerplate, refactoring, and edge-case testing—while I personally own the architecture, SQL schemas, security, and UI taste.',
        truth:
          '“AI does the typing; I bring the architecture, taste, and the ability to fix things when AI hallucinates.”'
      },
      {
        file: 'DOSSIER // Q.03',
        stamp: 'VERDICT: SHIP-READY ✓',
        q: '“How fast can you ship before my Friday deadline?”',
        official:
          'Custom editorial landing pages typically ship in 4–7 days. Full-stack web apps, APIs, and dashboards take 2–5 weeks depending on auth and database complexity.',
        truth:
          '“Landing pages in days, systems in weeks—unless someone asks to ‘just add a tiny social network’ on Thursday night.”'
      },
      {
        file: 'DOSSIER // Q.04',
        stamp: 'VERDICT: GMT+8 ADVANTAGE ✓',
        q: '“You’re in Negros Occidental (GMT+8). Will timezone lag kill our sprint?”',
        official:
          'Not at all. I work smoothly with async US, EU, and APAC teams using GitHub, Azure DevOps, Loom walkthroughs, and live preview links.',
        truth:
          '“While you sleep, your features get built and deployed. You wake up to a working staging link.”'
      },
      {
        file: 'DOSSIER // Q.05',
        stamp: 'VERDICT: OPEN FOR HIRE ✓',
        q: '“Full-time, contract, or just fixing our ugly UI?”',
        official:
          'Open to full-time Junior/Mid Full-Stack & Product Engineer roles as well as select freelance builds, UI/UX overhauls, and brand design sprints.',
        truth:
          '“Yes to all three—just fill out the Mad-Libs contract below and let’s build something worth bragging about.”'
      }
    ];

    let current = 0;
    let swapTimer = null;

    function selectQuestion(idx) {
      const nextIdx = (idx + DATA.length) % DATA.length;
      if (nextIdx === current && !dossier.classList.contains('is-leaving')) return;
      current = nextIdx;
      const item = DATA[current];

      tabs.forEach((t, i) => t.classList.toggle('is-active', i === current));
      if (swapTimer) clearTimeout(swapTimer);

      dossier.classList.remove('is-entering');
      dossier.classList.add('is-leaving');

      swapTimer = setTimeout(() => {
        if (fdFile) fdFile.textContent = item.file;
        if (fdStamp) fdStamp.textContent = item.stamp;
        if (fdQuestion) fdQuestion.textContent = item.q;
        if (fdOfficial) fdOfficial.textContent = item.official;
        if (fdTruth) fdTruth.textContent = item.truth;
        if (fdCounter) fdCounter.textContent = `${String(current + 1).padStart(2, '0')} / 0${DATA.length}`;

        dossier.classList.remove('is-leaving');
        void dossier.offsetWidth;
        dossier.classList.add('is-entering');
      }, 210);
    }

    tabs.forEach((tab, i) => {
      tab.style.setProperty('--stagger', `${i * 75}ms`);
      tab.addEventListener('click', () => selectQuestion(i));
    });

    if (fdNext) {
      fdNext.addEventListener('click', () => selectQuestion(current + 1));
    }

    if (desk) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              desk.classList.add('is-in');
              obs.unobserve(desk);
            }
          });
        },
        { threshold: 0.2 }
      );
      obs.observe(desk);
    }

    // Scroll-scrubbed un-tilt on the Dossier Sheet
    function updateDossierScroll() {
      if (!dossier || window.innerWidth <= 860) {
        if (dossier) dossier.style.transform = '';
        return;
      }
      const r = dossier.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.65)));
      const rot = (1 - p) * 3.2;
      const ty = (1 - p) * 30;
      dossier.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
    }

    window.addEventListener('scroll', updateDossierScroll, { passive: true });
    window.addEventListener('resize', updateDossierScroll);
    updateDossierScroll();
  }
})();
