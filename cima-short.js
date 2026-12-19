'use strict';
(() => {
  for (const card of document.querySelectorAll('.cima-inline-short[data-rutube-id]')) {
    const id = card.dataset.rutubeId;
    const cover = card.querySelector('.cima-short-cover');
    const title = card.querySelector('.cima-short-title');
    if (!/^[a-f0-9]{32}$/.test(id) || !cover || !title) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = cover.className;
    button.setAttribute('aria-label', `Воспроизвести «${title.textContent.trim()}» на этой странице`);
    while (cover.firstChild) button.appendChild(cover.firstChild);
    cover.replaceWith(button);
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.className = 'cima-short-frame';
      frame.title = `${title.textContent.trim()} (RuTube)`;
      frame.tabIndex = 0;
      frame.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      frame.allowFullscreen = true;
      frame.src = `https://rutube.ru/play/embed/${id}/?autoplay=1`;
      card.classList.add('is-playing');
      button.replaceWith(frame);
      frame.focus();
    }, {once: true});
  }
})();
