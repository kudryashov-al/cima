'use strict';
(() => {
  const links = [...document.querySelectorAll('#case-language [data-case-locale]')];
  const base = new Map(links.map(a => [a, a.getAttribute('href')]));
  const sync = () => {
    const hash = location.hash;
    const old = links.find(a => '#' + a.dataset.caseLocale === hash && !a.hasAttribute('aria-current'));
    if (old) { location.replace(base.get(old)); return; }
    const anchor = hash === '#p2-short' ? hash : '';
    for (const a of links) a.setAttribute('href', base.get(a) + anchor);
  };
  sync();
  addEventListener('hashchange', sync);
  const video = document.querySelector('#p2-short');
  const play = video?.querySelector('button.cima-short-cover');
  if (play && video.dataset.playLabel) play.setAttribute('aria-label', video.dataset.playLabel);
})();
