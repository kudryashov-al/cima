'use strict';
(() => {
  const src = document.currentScript?.src;
  if (!src || document.querySelector('[data-cima-back-to-top]')) return;
  const main = document.querySelector('main');
  const file = location.pathname.split('/').pop() || 'index.html';
  if (!main ||
      /^(?:trainer|preview-management|cima-dec23-practice|cima-mock-.+|.+-pismennaya-(?:trenirovka|razbor)|.+-written-(?:practice|review(?:-b)?)|mcs-loopline-[ab](?:-review)?|scs-northline-b(?:-review)?)\.html$/.test(file) ||
      main.querySelector('[data-trainer],[data-mock]')) return;

  const label = {ru:'Наверх', en:'Back to top', zh:'返回顶部', vi:'Về đầu trang'}[
    document.documentElement.lang.split('-')[0]
  ] || 'Наверх';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'cima-back-to-top';
  button.dataset.cimaBackToTop = '';
  button.setAttribute('aria-label', label);
  button.title = label;
  button.hidden = true;

  const arrow = document.createElementNS('http://www.w3.org/2000/svg','svg');
  arrow.setAttribute('viewBox','0 0 24 24');
  arrow.setAttribute('aria-hidden','true');
  arrow.setAttribute('focusable','false');
  const path = document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d','M12 19V5m-6 6 6-6 6 6');
  arrow.append(path);
  button.append(arrow);
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('cima-back-to-top.css', src).href;
  document.head.append(css);
  document.querySelectorAll('[data-to-top], a.cima-reader-up[href="#top"]').forEach(link => link.remove());
  document.body.append(button);

  function update() {
    button.hidden = window.scrollY <= 1 || !!document.fullscreenElement ||
      document.body.classList.contains('presentation-mode');
  }
  button.addEventListener('click', () => {
    const start = main.querySelector('h1') || document.querySelector('header') || main;
    if (!start.hasAttribute('tabindex')) start.setAttribute('tabindex','-1');
    start.focus({preventScroll:true});
    window.scrollTo({top:0,left:0,behavior:'instant'});
    update();
  });
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('pageshow',update);
  document.addEventListener('fullscreenchange',update);
  new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['class']});
  css.addEventListener('load',update,{once:true});
})();
