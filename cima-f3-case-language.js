'use strict';
(() => {
  const links = [...document.querySelectorAll('#case-language [data-case-locale]')];
  const sync = () => {
    const old = links.find(a => '#' + a.dataset.caseLocale === location.hash && !a.hasAttribute('aria-current'));
    if (old) location.replace(old.href);
  };
  sync();
  addEventListener('hashchange', sync);
})();
