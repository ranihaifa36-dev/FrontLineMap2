(function () {
  'use strict';

  const TIME_ZONE = 'Asia/Jerusalem';
  const ACTIVE_FROM = '2026-12-26';
  const ACTIVE_UNTIL = '2027-01-01'; // exclusive: active through Dec 31 in Israel
  const sourceData = window.EMPIRE_RECAP_2026;
  const app = document.getElementById('recap-app');
  const stage = document.getElementById('recap-stage');
  const progress = document.getElementById('recap-progress');
  const counter = document.getElementById('recap-counter');
  const previous = document.getElementById('recap-prev');
  const next = document.getElementById('recap-next');

  const UI = {
    en: {
      edition: 'YEAR IN REVIEW', exit: 'EXIT', loading: 'PREPARING THE YEAR IN REVIEW…',
      hint: 'USE ← → TO EXPLORE', coverScroll: 'SCROLL THROUGH THE YEAR',
      coverSide: 'THE OFFICIAL YEAR IN REVIEW', featureIndex: 'A MOMENT FROM THE YEAR',
      return: 'RETURN TO THE EMPIRE', expiredTitle: 'THE 2026 RECAP<br>HAS CLOSED.',
      expiredText: 'This special edition was available until December 31, 2026.',
      returnWebsite: 'RETURN TO WEBSITE', missingTitle: 'RECAP CONTENT NOT FOUND',
      missingText: 'Check that recap-data.js is uploaded beside recap.html.',
      previous: 'Previous slide', next: 'Next slide', restart: 'Restart recap'
    },
    ru: {
      edition: 'ИТОГИ ГОДА', exit: 'ВЫЙТИ', loading: 'ПОДГОТОВКА ИТОГОВ ГОДА…',
      hint: 'ИСПОЛЬЗУЙТЕ ← → ДЛЯ ПЕРЕХОДА', coverScroll: 'ПРОЛИСТАЙТЕ НАШ ГОД',
      coverSide: 'ОФИЦИАЛЬНЫЕ ИТОГИ ГОДА', featureIndex: 'МОМЕНТ ЭТОГО ГОДА',
      return: 'ВЕРНУТЬСЯ В ИМПЕРИЮ', expiredTitle: 'ИТОГИ 2026 ГОДА<br>ЗАВЕРШЕНЫ.',
      expiredText: 'Этот специальный выпуск был доступен до 31 декабря 2026 года.',
      returnWebsite: 'ВЕРНУТЬСЯ НА САЙТ', missingTitle: 'СОДЕРЖИМОЕ RECAP НЕ НАЙДЕНО',
      missingText: 'Проверьте, что recap-data.js загружен рядом с recap.html.',
      previous: 'Предыдущий слайд', next: 'Следующий слайд', restart: 'Начать сначала'
    },
    he: {
      edition: 'סיכום השנה', exit: 'יציאה', loading: 'מכינים את סיכום השנה…',
      hint: 'השתמשו בחצים ← → למעבר', coverScroll: 'עברו בין רגעי השנה',
      coverSide: 'סיכום השנה הרשמי', featureIndex: 'רגע אחד מהשנה',
      return: 'חזרה לאימפריה', expiredTitle: 'סיכום 2026<br>הסתיים.',
      expiredText: 'המהדורה המיוחדת הייתה זמינה עד 31 בדצמבר 2026.',
      returnWebsite: 'חזרה לאתר', missingTitle: 'תוכן הסיכום לא נמצא',
      missingText: 'בדקו שקובץ recap-data.js נמצא לצד recap.html.',
      previous: 'השקופית הקודמת', next: 'השקופית הבאה', restart: 'התחלה מחדש'
    }
  };

  let current = 0;
  let touchStartX = null;
  let slides = [];
  let currentLanguage = getLanguage();
  let expired = false;

  function getLanguage() {
    try {
      const settings = typeof window.getKiryatEmpireSettings === 'function'
        ? window.getKiryatEmpireSettings() : null;
      const value = settings && (settings.language || settings.lang);
      return ['en', 'ru', 'he'].includes(value) ? value : 'en';
    } catch (_) { return 'en'; }
  }

  function isRTL() { return currentLanguage === 'he'; }
  function t(key) { return UI[currentLanguage][key] || UI.en[key] || key; }

  function israelDate() {
    const p = new Intl.DateTimeFormat('en-CA', {
      timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const o = Object.fromEntries(p.map(x => [x.type, x.value]));
    return `${o.year}-${o.month}-${o.day}`;
  }

  function active() {
    const d = israelDate();
    return d >= ACTIVE_FROM && d < ACTIVE_UNTIL;
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function localizedContent() {
    const languages = sourceData && sourceData.languages;
    const selected = languages && languages[currentLanguage];
    return selected || (languages && languages.en) || sourceData || {};
  }

  function setDocumentLanguage() {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = isRTL() ? 'rtl' : 'ltr';
    app.dir = isRTL() ? 'rtl' : 'ltr';
    app.lang = currentLanguage;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key === 'edition') {
        el.innerHTML = `${t('edition')} <b>2026</b>`;
      } else {
        el.textContent = t(key);
      }
    });

    document.getElementById('recap-exit').setAttribute('aria-label', t('exit'));
    previous.setAttribute('aria-label', t('previous'));
    next.setAttribute('aria-label', current === slides.length - 1 ? t('restart') : t('next'));
    document.querySelector('.recap-progress').setAttribute('aria-label', t('hint'));
  }

  function coverSlide(data) {
    return `<article class="recap-slide recap-cover" style="--accent:#c2a7ff">
      <div class="cover-orb orb-one"></div><div class="cover-orb orb-two"></div>
      <div class="cover-content">
        <div class="recap-kicker">KIRYAT ELIEZER EMPIRE</div>
        <div class="cover-year">${escapeHTML(sourceData.year || '2026')}</div>
        <h1>${escapeHTML(data.introTitle || 'KIRYAT ELIEZER EMPIRE RECAP')}</h1>
        <p>${escapeHTML(data.introDescription || '')}</p>
        <div class="cover-bottom"><span>${escapeHTML(t('coverScroll'))}</span><span class="cover-down">↓</span></div>
      </div>
      <div class="cover-side-label">${escapeHTML(data.introSide || t('coverSide'))}</div>
    </article>`;
  }

  function featureSlide(s) {
    const hasImage = Boolean(s.image);
    return `<article class="recap-slide recap-feature" style="--accent:${escapeHTML(s.accent || '#b7a4ff')}">
      <div class="feature-copy">
        <div class="recap-kicker">${escapeHTML(s.chapter || '2026 / HIGHLIGHTS')}</div>
        <h2>${escapeHTML(s.title || '')}</h2><p>${escapeHTML(s.text || '')}</p>
        <div class="feature-index">${escapeHTML(t('featureIndex'))} <span>✳</span></div>
      </div>
      <figure class="feature-visual ${hasImage ? '' : 'is-placeholder'}">
        ${hasImage
          ? `<img src="${escapeHTML(s.image)}" alt="${escapeHTML(s.imageAlt || s.title || '')}"><div class="image-shade"></div>`
          : '<div class="image-placeholder-art"><span>2026</span><i></i></div>'}
        <figcaption>${escapeHTML(s.imageCaption || '')}</figcaption>
      </figure>
    </article>`;
  }

  function statsSlide(s) {
    const stats = Array.isArray(s.stats) ? s.stats : [];
    return `<article class="recap-slide recap-stats" style="--accent:${escapeHTML(s.accent || '#9be4d0')}">
      <div class="stats-heading">
        <div class="recap-kicker">${escapeHTML(s.chapter || '2026 / BY THE NUMBERS')}</div>
        <h2>${escapeHTML(s.title || '')}</h2><p>${escapeHTML(s.text || '')}</p>
      </div>
      <div class="stats-grid">${stats.map((item, i) => `
        <div class="stat-card" style="--delay:${i * 90}ms">
          <strong class="stat-value">${escapeHTML(item.value)}</strong><span>${escapeHTML(item.label)}</span><i>0${i + 1}</i>
        </div>`).join('')}</div>
    </article>`;
  }

  function closingSlide(data) {
    const c = data.closing || {};
    const hasImage = Boolean(c.image);
    return `<article class="recap-slide recap-closing ${hasImage ? 'has-closing-image' : ''}" style="--accent:#c2a7ff">
      ${hasImage ? `<img class="closing-background-image" src="${escapeHTML(c.image)}" alt="" aria-hidden="true"><div class="closing-image-overlay"></div>` : ''}
      <div class="closing-ring ring-a"></div><div class="closing-ring ring-b"></div>
      <div class="closing-content">
        <div class="recap-kicker">${escapeHTML(c.eyebrow || '2026')}</div>
        <h2>${escapeHTML(c.title || 'A YEAR TO REMEMBER.')}</h2>
        <p>${escapeHTML(c.text || '')}</p>
        <div class="closing-signature">${escapeHTML(c.signature || 'KIRYAT ELIEZER EMPIRE')}</div>
        <a class="closing-home" href="index.html">${escapeHTML(t('return'))} <span>↗</span></a>
      </div>
    </article>`;
  }

  function renderExpired() {
    expired = true;
    app.innerHTML = `<div class="recap-expired">
      <div class="recap-kicker">KIRYAT ELIEZER EMPIRE</div>
      <h1>${t('expiredTitle')}</h1>
      <p>${escapeHTML(t('expiredText'))}</p>
      <a href="index.html">${escapeHTML(t('returnWebsite'))} ↗</a>
    </div>`;
  }

  function renderMissing() {
    app.innerHTML = `<div class="recap-expired">
      <h1>${escapeHTML(t('missingTitle'))}</h1>
      <p>${escapeHTML(t('missingText'))}</p>
      <a href="index.html">${escapeHTML(t('returnWebsite'))}</a>
    </div>`;
  }

  function buildSlides() {
    const content = localizedContent();
    const contentSlides = Array.isArray(content.slides) ? content.slides : [];
    // Fixed structure: 1 intro, 2 founding, 3 expansion, 4 numbers, 5 alliances, 6 finale.
    if (contentSlides.length !== 4) {
      renderMissing();
      return;
    }
    slides = [
      { html: coverSlide(content) },
      ...contentSlides.slice(0, 4).map(s => ({ html: s.type === 'stats' ? statsSlide(s) : featureSlide(s) })),
      { html: closingSlide(content) }
    ];
  }

  function render() {
    if (!active()) {
      renderExpired();
      return;
    }

    const s = slides[current];
    if (!s) return;
    stage.innerHTML = s.html;
    if (stage.firstElementChild) stage.firstElementChild.classList.add('is-entering');

    counter.innerHTML = `${String(current + 1).padStart(2, '0')} <span>/</span> ${String(slides.length).padStart(2, '0')}`;
    progress.innerHTML = slides.map((_, i) =>
      `<span class="${i <= current ? 'is-filled' : ''}"><i></i></span>`
    ).join('');

    previous.disabled = current === 0;
    next.innerHTML = current === slides.length - 1 ? '↻' : (isRTL() ? '←' : '→');
    previous.innerHTML = isRTL() ? '→' : '←';
    previous.setAttribute('aria-label', t('previous'));
    next.setAttribute('aria-label', current === slides.length - 1 ? t('restart') : t('next'));
  }

  function go(delta) {
    if (!active()) {
      renderExpired();
      return;
    }
    if (delta > 0 && current === slides.length - 1) current = 0;
    else current = Math.max(0, Math.min(slides.length - 1, current + delta));
    render();
  }

  function refreshLanguage() {
    const newLanguage = getLanguage();
    if (newLanguage === currentLanguage) return;
    currentLanguage = newLanguage;
    setDocumentLanguage();
    if (expired) {
      renderExpired();
      return;
    }
    if (!sourceData || !sourceData.languages) return;
    buildSlides();
    render();
  }

  if (!sourceData || (!Array.isArray(sourceData.slides) && !sourceData.languages)) {
    setDocumentLanguage();
    renderMissing();
    return;
  }

  setDocumentLanguage();

  if (!active()) {
    renderExpired();
    window.setInterval(() => {
      if (active() && !expired) return;
      if (!active()) renderExpired();
    }, 15000);
    window.addEventListener('kiryatEmpireSettingsChanged', refreshLanguage);
    return;
  }

  buildSlides();
  previous.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  document.getElementById('recap-exit').addEventListener('click', () => {
    window.location.href = 'index.html';
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
      event.preventDefault();
      go(isRTL() && event.key === 'ArrowRight' ? -1 : 1);
    }
    if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      go(isRTL() && event.key === 'ArrowLeft' ? 1 : -1);
    }
    if (event.key === 'Escape') window.location.href = 'index.html';
  });

  stage.addEventListener('touchstart', event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  stage.addEventListener('touchend', event => {
    if (touchStartX === null) return;
    const diff = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 55) {
      const forward = isRTL() ? diff > 0 : diff < 0;
      go(forward ? 1 : -1);
    }
    touchStartX = null;
  }, { passive: true });

  render();
  window.addEventListener('kiryatEmpireSettingsChanged', refreshLanguage);

  // Keep an already-open recap from remaining usable past the Israel-time deadline.
  window.setInterval(() => {
    if (!active()) renderExpired();
  }, 15000);
})();
