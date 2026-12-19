'use strict';
(() => {
  const study = document.querySelector('[data-study-material]');
  if (!study) return;
  const editable = 'input,textarea,select,[contenteditable]:not([contenteditable="false"])';
  function insideEditable(node) { return !!(node?.nodeType === 1 ? node : node?.parentElement)?.closest(editable); }
  document.addEventListener('copy', e => {
    const selection = window.getSelection();
    const active = document.activeElement;
    if (insideEditable(active) && (!selection || selection.isCollapsed || insideEditable(selection.anchorNode))) return;
    let touchesStudy = study.contains(e.target instanceof Node ? e.target : null);
    if (selection && !selection.isCollapsed) {
      for (let i = 0; i < selection.rangeCount; i++) {
        if (selection.getRangeAt(i).intersectsNode(study)) { touchesStudy = true; break; }
      }
    }
    if (touchesStudy) e.preventDefault();
  });
})();

;(() => {
  if (window.__cimaAnalyticsLoader) return;
  const current = document.currentScript;
  if (!current || !current.src) return;
  window.__cimaAnalyticsLoader = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = new URL('analytics.js', current.src).href;
  document.head.append(script);
})();

;(() => {
  const current = document.currentScript;
  if (window.__cimaLearningNavigation || !current?.src) return;
  window.__cimaLearningNavigation = true;
  const script = document.createElement('script');
  script.src = new URL('cima-learning-navigation.js', current.src).href;
  script.defer = true;
  document.head.append(script);
})();
