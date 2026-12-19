'use strict';
(() => {
  const locales = [...document.querySelectorAll('#case-language [data-case-locale]')];
  const followLegacyLink = () => {
    const legacy = ['#ru', '#ru-h', '#en', '#en-h'].includes(location.hash);
    if (!legacy) return;
    const k = location.hash.slice(1, 3);
    const anchor = locales.find(a => a.dataset.caseLocale === k);
    if (anchor && !anchor.hasAttribute('aria-current')) location.replace(anchor.getAttribute('href') + location.hash);
  };
  followLegacyLink();
  addEventListener('hashchange', followLegacyLink);
})();
