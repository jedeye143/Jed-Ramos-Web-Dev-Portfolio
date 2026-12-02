/* ══════════════════════════════════════════════
   ESTIMATOR — Editorial Mad-Libs Scope Builder
   ══════════════════════════════════════════════ */
(function () {
  const mount = document.getElementById('estimatorMount');
  if (!mount) return;

  fetch('sections/estimator.html')
    .then((r) => r.text())
    .then((html) => {
      mount.innerHTML = html;
      initEstimator();
    })
    .catch((err) => console.warn('Estimator load failed:', err));

  function initEstimator() {
    const state = { type: 'landing', scope: 'mvp', speed: 'chill' };

    const OPTIONS = {
      type: ['landing', 'webapp', 'mobile', 'design'],
      scope: ['mvp', 'pro', 'beast'],
      speed: ['chill', 'fast', 'rush']
    };

    const PRESETS = {
      weekend: { type: 'landing', scope: 'mvp', speed: 'chill' },
      saas: { type: 'webapp', scope: 'pro', speed: 'fast' },
      android: { type: 'mobile', scope: 'pro', speed: 'chill' },
      impossible: { type: 'webapp', scope: 'beast', speed: 'rush' }
    };

    const TYPE_INFO = {
      landing: {
        label: 'Landing / Portfolio',
        stack: 'HTML5 · CSS3 · JS · Tailwind',
        deliverables: [
          'Custom Figma layout & editorial typography',
          'Smooth scroll & 60fps mobile optimization',
          'Live deploy + clean source repository'
        ]
      },
      webapp: {
        label: 'Full-Stack Web App',
        stack: 'ASP.NET Core · React · SQL Server',
        deliverables: [
          'Normalized SQL schema + REST API endpoints',
          'Responsive dashboard UI & role-based auth',
          'Production deployment + handoff docs'
        ]
      },
      mobile: {
        label: 'Android App (Kotlin)',
        stack: 'Kotlin · Jetpack Compose · SQLite',
        deliverables: [
          'Native Material 3 screens & smooth navigation',
          'Local persistence + API sync architecture',
          'Signed APK / Play-ready release build'
        ]
      },
      design: {
        label: 'UI/UX + Brand Pack',
        stack: 'Figma · Photoshop · Illustrator',
        deliverables: [
          'Logo, color system & typography guide',
          'Figma auto-layout screens & clickable prototype',
          'Exported print/social assets + dev specs'
        ]
      }
    };

    const SCOPE_LABELS = {
      mvp: 'Essential MVP',
      pro: 'Auth + Database + API',
      beast: 'Multi-Platform / Realtime'
    };

    const SPEED_LABELS = {
      chill: 'Flexible Pace',
      fast: 'Fast Sprint',
      rush: '"Needed It Yesterday"'
    };

    const ETA_MAP = {
      landing: {
        mvp: ['4–6 Days', '2–3 Days', '3–5 Days (Tight)'],
        pro: ['1–2 Weeks', '5–8 Days', '7–10 Days (Min)'],
        beast: ['2–3 Weeks', '10–14 Days', 'Not Overnight']
      },
      webapp: {
        mvp: ['1–2 Weeks', '5–7 Days', '7–10 Days (Min)'],
        pro: ['2–4 Weeks', '2–3 Weeks', '2 Weeks (Floor)'],
        beast: ['4–6 Weeks', '3–4 Weeks', 'Depends on Scope']
      },
      mobile: {
        mvp: ['1–2 Weeks', '6–9 Days', '7–10 Days (Min)'],
        pro: ['3–4 Weeks', '2–3 Weeks', '2–3 Weeks (Floor)'],
        beast: ['5–8 Weeks', '4–5 Weeks', 'Not Realistic']
      },
      design: {
        mvp: ['3–5 Days', '2–3 Days', '48–72 Hours'],
        pro: ['1–2 Weeks', '5–8 Days', '4–6 Days (Tight)'],
        beast: ['2–3 Weeks', '10–14 Days', '10 Days (Min)']
      }
    };

    function getVerdictQuote(type, scope, speed) {
      if (scope === 'beast' && speed === 'rush') {
        return 'Even 1× Jed + AI refuses to microwave complex architecture overnight. Let’s scope Phase 1 first.';
      }
      if (type === 'webapp' && scope === 'pro' && speed === 'fast') {
        return 'Auth, database, API, and zero “waiting on backend” excuses—because I am the backend.';
      }
      if (type === 'design' && speed === 'rush') {
        return 'Pure Figma, Photoshop & typography tunnel vision. Coffee is already brewing.';
      }
      if (type === 'mobile' && speed === 'chill') {
        return 'Native Kotlin, clean state management, and zero lag on actual mid-range Android phones.';
      }
      if (speed === 'rush') {
        return 'Tight, caffeinated, and doable—provided nobody adds “just one tiny dashboard” mid-sprint.';
      }
      if (speed === 'fast') {
        return 'Focused sprint mode. You get live staging links as each piece lands—no mystery weeks.';
      }
      return 'Clean, intentional, and shipped without a single 45-minute “alignment” call.';
    }

    const $ = (id) => document.getElementById(id);

    const els = {
      tokType: $('tokType'),
      tokScope: $('tokScope'),
      tokSpeed: $('tokSpeed'),
      tokTypeText: $('tokTypeText'),
      tokScopeText: $('tokScopeText'),
      tokSpeedText: $('tokSpeedText'),
      tokTypeMeta: $('tokTypeMeta'),
      tokScopeMeta: $('tokScopeMeta'),
      tokSpeedMeta: $('tokSpeedMeta'),
      eta: $('etEta'),
      stack: $('etStack'),
      headcount: $('etHeadcount'),
      badge: $('etBadge'),
      quote: $('etQuote'),
      deliverables: $('etDeliverables'),
      sendBtn: $('etSendBtn'),
      shuffleBtn: $('estShuffleBtn'),
      stmtWrap: $('estStatementWrap'),
      verdict: $('estVerdict')
    };

    function pulseVerdict() {
      [els.eta, els.stack, els.quote].forEach((el) => {
        if (!el) return;
        el.classList.add('is-swapping');
        setTimeout(() => el.classList.remove('is-swapping'), 140);
      });
    }

    function syncPresetHighlight() {
      document.querySelectorAll('.est-preset-btn').forEach((btn) => {
        const p = PRESETS[btn.dataset.preset];
        const match = p && p.type === state.type && p.scope === state.scope && p.speed === state.speed;
        btn.classList.toggle('active', Boolean(match));
      });
    }

    function render() {
      const tInfo = TYPE_INFO[state.type];
      const speedIdx = state.speed === 'chill' ? 0 : state.speed === 'fast' ? 1 : 2;
      const eta = ETA_MAP[state.type][state.scope][speedIdx];
      const isImpossible = state.scope === 'beast' && state.speed === 'rush';

      els.tokTypeText.textContent = tInfo.label;
      els.tokScopeText.textContent = SCOPE_LABELS[state.scope];
      els.tokSpeedText.textContent = SPEED_LABELS[state.speed];

      els.tokTypeMeta.textContent = `↻ ${OPTIONS.type.indexOf(state.type) + 1}/${OPTIONS.type.length}`;
      els.tokScopeMeta.textContent = `↻ ${OPTIONS.scope.indexOf(state.scope) + 1}/${OPTIONS.scope.length}`;
      els.tokSpeedMeta.textContent = `↻ ${OPTIONS.speed.indexOf(state.speed) + 1}/${OPTIONS.speed.length}`;

      els.eta.textContent = eta;
      els.stack.textContent = tInfo.stack;
      els.headcount.textContent = isImpossible ? '1× Jed + Reality Check' : '1× Jed (Not 4 Hires)';

      if (isImpossible) {
        els.badge.textContent = 'REALITY CHECK';
        els.badge.classList.add('is-warning');
      } else {
        els.badge.textContent =
          state.speed === 'rush' ? 'TURBO SPRINT' : state.speed === 'fast' ? 'FAST SPRINT' : 'READY TO BUILD';
        els.badge.classList.remove('is-warning');
      }

      els.quote.textContent = `“${getVerdictQuote(state.type, state.scope, state.speed)}”`;
      els.deliverables.innerHTML = tInfo.deliverables.map((d) => `<li>${d}</li>`).join('');
      syncPresetHighlight();
    }

    function popToken(btn) {
      btn.classList.add('is-popping');
      setTimeout(() => btn.classList.remove('is-popping'), 160);
    }

    [els.tokType, els.tokScope, els.tokSpeed].forEach((btn) => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        const key = btn.dataset.cycle;
        const list = OPTIONS[key];
        const nextIdx = (list.indexOf(state[key]) + 1) % list.length;
        state[key] = list[nextIdx];
        popToken(btn);
        pulseVerdict();
        render();
      });
    });

    document.querySelectorAll('.est-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRESETS[btn.dataset.preset];
        if (!p) return;
        state.type = p.type;
        state.scope = p.scope;
        state.speed = p.speed;
        [els.tokType, els.tokScope, els.tokSpeed].forEach(popToken);
        pulseVerdict();
        render();
      });
    });

    if (els.shuffleBtn) {
      els.shuffleBtn.addEventListener('click', () => {
        const pick = (arr, cur) => {
          const others = arr.filter((v) => v !== cur);
          return others[Math.floor(Math.random() * others.length)];
        };
        state.type = pick(OPTIONS.type, state.type);
        state.scope = pick(OPTIONS.scope, state.scope);
        state.speed = pick(OPTIONS.speed, state.speed);
        [els.tokType, els.tokScope, els.tokSpeed].forEach(popToken);
        pulseVerdict();
        render();
      });
    }

    if (els.sendBtn) {
      els.sendBtn.addEventListener('click', () => {
        const msg =
          `Hi Jed! I configured this brief on your site:\n` +
          `• Deliverable: ${TYPE_INFO[state.type].label}\n` +
          `• Feature Depth: ${SCOPE_LABELS[state.scope]}\n` +
          `• Target Pace: ${SPEED_LABELS[state.speed]} (${els.eta.textContent})\n` +
          `• Stack: ${TYPE_INFO[state.type].stack}\n\n` +
          `Here is what I'm looking to build: `;

        const contactMsg = document.querySelector('#contactForm textarea');
        if (contactMsg) {
          contactMsg.value = msg;
          contactMsg.focus();
        }
        const contactSec = document.getElementById('contact');
        if (contactSec) {
          contactSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    const revealTargets = [els.stmtWrap, els.verdict].filter(Boolean);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealTargets.forEach((el) => io.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    render();
  }
})();
