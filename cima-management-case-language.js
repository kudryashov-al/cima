'use strict';
(() => {
  const links = [...document.querySelectorAll('#case-language [data-case-locale]')];
  const urls = new Map(links.map(a => [a, new URL(a.href)]));
  const sync = () => {
    const hash = location.hash;
    const oldLocale = /^#(ru|en|zh|vi)(?:-h)?$/.exec(hash)?.[1];
    const other = links.find(a => a.dataset.caseLocale === oldLocale && !a.hasAttribute('aria-current'));
    if (other) {
      const dest = new URL(urls.get(other));
      dest.search = location.search;
      dest.hash = hash;
      location.replace(dest.href);
      return;
    }
    for (const a of links) {
      const dest = new URL(urls.get(a));
      if (hash === '#case-sources') dest.hash = hash;
      a.href = dest.href;
    }
  };
  sync();
  addEventListener('hashchange', sync);
})();
