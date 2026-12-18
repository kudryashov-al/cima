'use strict';
(() => {
  if (!document.body?.hasAttribute('data-cima-deck')) return;
  const deck = 'main :is(.mat-slide,.lesson-frame)';
  const interactive = 'a,button,input,select,textarea,summary,[contenteditable]:not([contenteditable="false"])';
  function nearestInteractive(node) {
    const element = node?.nodeType === 1 ? node : node?.parentElement;
    return element?.closest(interactive);
  }
  document.addEventListener('copy', event => {
    if (nearestInteractive(document.activeElement)?.matches('input,select,textarea,[contenteditable]:not([contenteditable="false"])')) return;
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;
    const from = nearestInteractive(selection.anchorNode);
    if (from && from === nearestInteractive(selection.focusNode)) return;
    const slides = document.querySelectorAll(deck);
    for (let i = 0; i < selection.rangeCount; i++) {
      const range = selection.getRangeAt(i);
      for (const slide of slides) {
        if (range.intersectsNode(slide)) { event.preventDefault(); return; }
      }
    }
  });
})();
