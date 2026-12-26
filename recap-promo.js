/* 2026 Recap invitation for the main website. */
(function () {
  'use strict';

  const STORAGE_KEY = 'kee_recap_2026_invitation_seen';
  const RECAP_URL = 'recap.html';
  const TIME_ZONE = 'Asia/Jerusalem';

  const TEXT = {
    en: {
      link: '2026 RECAP', linkTitle: '2026 Year Recap',
      close: 'Close invitation', kicker: 'KIRYAT ELIEZER EMPIRE · SPECIAL EDITION',
      headline: 'ONE YEAR.<br><em>ONE EMPIRE.</em>',
      description: 'Revisit the moments, milestones and stories that shaped 2026.',
      cta: 'EXPLORE THE RECAP', later: 'MAYBE LATER'
    },
    ru: {
      link: 'ИТОГИ 2026', linkTitle: 'Итоги 2026 года',
      close: 'Закрыть приглашение', kicker: 'КИРЬЯТ-ЭЛИЕЗЕРСКАЯ ИМПЕРИЯ · СПЕЦВЫПУСК',
      headline: 'ОДИН ГОД.<br><em>ОДНА ИМПЕРИЯ.</em>',
      description: 'Вспомните моменты, достижения и события, определившие 2026 год.',
      cta: 'СМОТРЕТЬ ИТОГИ', later: 'МОЖЕТ БЫТЬ ПОЗЖЕ'
    },
    he: {
      link: 'סיכום 2026', linkTitle: 'סיכום שנת 2026',
      close: 'סגירת ההזמנה', kicker: 'אימפריית קריית אליעזר · מהדורה מיוחדת',
      headline: 'שנה אחת.<br><em>אימפריה אחת.</em>',
      description: 'חזרו לרגעים, להישגים ולסיפורים שעיצבו את שנת 2026.',
      cta: 'לצפייה בסיכום', later: 'אולי מאוחר יותר'
    }
  };

  function language() {
    try {
      const settings = typeof window.getKiryatEmpireSettings === 'function'
        ? window.getKiryatEmpireSettings() : null;
      const value = settings && (settings.language || settings.lang);
      return ['en', 'ru', 'he'].includes(value) ? value : 'en';
    } catch (_) { return 'en'; }
  }

  function israelDate() {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
    return `${values.year}-${values.month}-${values.day}`;
  }

  function isRecapActive() {
    const date = israelDate();
    return date >= '2026-12-26' && date < '2027-01-01';
  }

  function addNavigationLink() {
    const header = document.getElementById('header');
    if (!header) return;

    let link = document.getElementById('recap-link');
    if (!link) {
      link = document.createElement('a');
      link.id = 'recap-link';
      link.href = RECAP_URL;
      link.className = 'recap-header-link';
      header.insertBefore(link, document.getElementById('about-link'));
    }

    const t = TEXT[language()];
    link.title = t.linkTitle;
    link.textContent = t.link;
    link.lang = language();
    link.dir = language() === 'he' ? 'rtl' : 'ltr';
  }

  function showInvitation() {
    if (!isRecapActive()) return;
    addNavigationLink();

    let seen = false;
    try { seen = localStorage.getItem(STORAGE_KEY) === '1'; } catch (_) {}
    if (seen) return;

    const overlay = document.createElement('div');
    overlay.className = 'recap-invite-overlay';
    document.body.appendChild(overlay);

    function renderInvitation() {
      const lang = language();
      const t = TEXT[lang];
      overlay.lang = lang;
      overlay.dir = lang === 'he' ? 'rtl' : 'ltr';
      overlay.innerHTML = `
        <section class="recap-invite" role="dialog" aria-modal="true" aria-labelledby="recap-invite-title">
          <button class="recap-invite-close" type="button" aria-label="${t.close}">×</button>
          <div class="recap-invite-art" aria-hidden="true"><span>2026</span><img class="recap-invite-crest" src="recap-images/empire-coat-of-arms.png" alt=""><i></i><b></b></div>
          <div class="recap-invite-copy">
            <div class="recap-invite-kicker">${t.kicker}</div>
            <h2 id="recap-invite-title">${t.headline}</h2>
            <p>${t.description}</p>
            <a class="recap-invite-cta" href="${RECAP_URL}">${t.cta} <span>↗</span></a>
            <button class="recap-invite-later" type="button">${t.later}</button>
          </div>
        </section>`;
      overlay.querySelector('.recap-invite-close').addEventListener('click', close);
      overlay.querySelector('.recap-invite-later').addEventListener('click', close);
      overlay.querySelector('.recap-invite-cta').addEventListener('click', markSeen);
    }

    function markSeen() {
      try { localStorage.setItem(STORAGE_KEY, '1'); } catch (_) {}
    }

    function close() {
      markSeen();
      overlay.classList.add('is-closing');
      window.setTimeout(() => overlay.remove(), 260);
    }

    overlay.addEventListener('click', event => {
      if (event.target === overlay) close();
    });
    document.addEventListener('keydown', function escapeHandler(event) {
      if (event.key === 'Escape' && document.body.contains(overlay)) {
        close();
        document.removeEventListener('keydown', escapeHandler);
      }
    });

    renderInvitation();

    window.addEventListener('kiryatEmpireSettingsChanged', () => {
      if (!document.body.contains(overlay)) return;
      addNavigationLink();
      renderInvitation();
    });
  }

  function start() {
    if (!isRecapActive()) return;
    addNavigationLink();
    showInvitation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }

  window.addEventListener('kiryatEmpireSettingsChanged', addNavigationLink);
})();
