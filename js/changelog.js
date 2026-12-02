/* ==========================================================================
   Journey / Timeline Loader — Interactive Year Stage + Scroll Parallax
   ========================================================================== */

(() => {
  const mount = document.getElementById('changelogMount');
  if (!mount) return;

  fetch('sections/changelog.html')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load changelog.html');
      return res.text();
    })
    .then((html) => {
      mount.innerHTML = html;
      initJourney();
    })
    .catch((err) => console.error(err));

  function initJourney() {
    const btns = Array.from(document.querySelectorAll('.cl-year-btn'));
    const stage = document.getElementById('clStage');
    const eraEl = document.getElementById('clEra');
    const yearEl = document.getElementById('clBigYear');
    const countEl = document.getElementById('clCount');
    const titleEl = document.getElementById('clTitle');
    const bodyEl = document.getElementById('clBody');
    const tagsEl = document.getElementById('clHighlights');
    const witEl = document.getElementById('clWit');
    const prevBtn = document.getElementById('clPrev');
    const nextBtn = document.getElementById('clNext');

    if (!stage || !btns.length) return;

    const ERAS = [
      {
        era: 'ERA 01 // PIXEL BEGINNINGS',
        year: '2021',
        title: 'Started in Photoshop, Caught the Kerning Bug',
        body: 'Started learning Adobe Photoshop—creating posters, banners, logos, and social graphics while mastering typography, color theory, layout, and brand storytelling.',
        tags: ['Adobe Photoshop', 'Typography & Branding', 'Visual Hierarchy'],
        wit: '“Came for the cool posters; accidentally developed an obsession with 1px spacing.”'
      },
      {
        era: 'ERA 02 // INTERFACE THINKING',
        year: '2022',
        title: 'Figma: Where Buttons Stopped Being Ugly',
        body: 'Moved beyond static graphics into Figma—designing user-friendly interfaces, wireframes, and interactive prototypes, and realizing I wanted to build what I designed.',
        tags: ['Figma', 'Wireframes & Prototypes', 'Usability & Flows'],
        wit: '“Got tired of designing pretty buttons nobody coded properly—so I decided to learn code next.”'
      },
      {
        era: 'ERA 03 // FULL-STACK FOUNDATION',
        year: '2023',
        title: 'Learned Code Out of Pure Spite',
        body: 'Paired design with engineering: HTML5, CSS3, and JavaScript on the frontend, followed by C#, ASP.NET Core MVC, Java, JSP/Servlets, SQL Server, MySQL, and Git.',
        tags: ['HTML5 · CSS3 · JS', 'C# · ASP.NET Core MVC', 'Java · JSP/Servlets', 'SQL Server · MySQL · Git'],
        wit: '“Turned ‘that animation is impossible’ into ‘give me 20 minutes and a SQL query.’”'
      },
      {
        era: 'ERA 04 // 5-AWARD SWEEP',
        year: '2024',
        title: 'BSIS Hackathon Champion',
        body: 'Competed in the BSIS Hackathon and swept 5 awards with my team: Champion, Most Innovative, Best Design, Best Use of Technology, and Best Documentation.',
        tags: ['🏆 Champion', '🏅 Most Innovative', '🎨 Best Design', '💡 Best Use of Tech', '📄 Best Docs'],
        wit: '“Named our team ‘Crammers’ and walked out with 5 trophies on 3 hours of sleep.”'
      },
      {
        era: 'ERA 05 // BSIS GRADUATE & SMARTGATE',
        year: '2025',
        title: 'BSIS Graduate (UI/UX & Programmer of the Year) + SMARTGATE',
        body: 'Graduated with a Bachelor of Science in Information Systems—honored to receive both the UI/UX and Programmer of the Year awards in 2025—and built SMARTGATE, our RFID campus entry, QR visitor, and parent SMS capstone.',
        tags: ['BSIS Graduate 2025', 'UI/UX Awardee', 'Programmer of the Year', 'SMARTGATE RFID + SMS'],
        wit: '“Walked off the graduation stage with both UI/UX & Programmer of the Year—official proof my left brain and right brain finally signed a peace treaty.”'
      },
      {
        era: 'ERA 06 // SDTP & CERTICORE',
        year: '2026',
        title: 'SDTP (5-Month OJT), CertiCore Winner & Programmer of the Year',
        body: 'Completed a 5-month OJT in the Software Development Training Program (ASP.NET Core MVC, SQL Server, Agile, Git), won the Project Creation Competition with CertiCore, and was honored with SDTP Programmer of the Year.',
        tags: ['SDTP 5-Month OJT', 'CertiCore Winner', 'SDTP Programmer of the Year', 'ASP.NET Core MVC · SQL'],
        wit: '“Walked into a 5-month OJT, shipped CertiCore to 1st place, and left with Programmer of the Year.”'
      },
      {
        era: 'ERA 07 // 2025 — MAY 2026',
        year: '2025–26',
        title: 'Building RecoverPH — AI-Assisted Gambling Blocker',
        body: 'Built RecoverPH from 2025 through May 2026—an AI-assisted online gambling blocker and recovery ecosystem featuring OS-level website blocking, cross-device protection, and recovery tools across ASP.NET Core, .NET MAUI, WPF, Windows Services, Chrome Extensions, SQL Server, and Azure DevOps.',
        tags: ['RecoverPH (2025–May 2026)', 'Gambling Blocker', 'ASP.NET Core · .NET MAUI · WPF', 'Windows Services · Chrome Ext'],
        wit: '“Built a gambling blocker so strict at the OS, browser, and service level that willpower never even gets tested.”'
      }
    ];

    let idx = 0;

    function selectEra(nextIdx) {
      idx = (nextIdx + ERAS.length) % ERAS.length;
      const item = ERAS[idx];
      btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
      stage.classList.add('is-swapping');

      setTimeout(() => {
        if (eraEl) eraEl.textContent = item.era;
        if (yearEl) yearEl.textContent = item.year;
        if (countEl) countEl.textContent = `0${idx + 1} / 0${ERAS.length}`;
        if (titleEl) titleEl.textContent = item.title;
        if (bodyEl) bodyEl.textContent = item.body;
        if (witEl) witEl.textContent = item.wit;
        if (tagsEl) {
          tagsEl.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join('');
        }
        stage.classList.remove('is-swapping');
      }, 170);
    }

    btns.forEach((b, i) => b.addEventListener('click', () => selectEra(i)));
    if (prevBtn) prevBtn.addEventListener('click', () => selectEra(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => selectEra(idx + 1));

    function updateYearParallax() {
      if (!yearEl || window.innerWidth <= 860) {
        if (yearEl) yearEl.style.transform = '';
        return;
      }
      const r = stage.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const norm = (r.top + r.height / 2) / vh - 0.5;
      yearEl.style.transform = `translate3d(0, ${(norm * -24).toFixed(1)}px, 0)`;
    }

    window.addEventListener('scroll', updateYearParallax, { passive: true });
    window.addEventListener('resize', updateYearParallax);
  }
})();
