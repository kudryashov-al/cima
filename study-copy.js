'use strict';
(() => {
  const study = document.querySelector('[data-study-material]');
  if (!study) return;
  const editable = 'input,textarea,select,[contenteditable]:not([contenteditable="false"])';
  function insideEditable(node) { return !!(node?.nodeType === 1 ? node : node?.parentElement)?.closest(editable); }
  function wholeSelectionInHeading(selection, allowed) {
    if (!selection || selection.isCollapsed || !selection.rangeCount) return false;
    let heading = null;
    for (let i = 0; i < selection.rangeCount; i++) {
      const range = selection.getRangeAt(i);
      const element = node => node?.nodeType === 1 ? node : node?.parentElement;
      const start = element(range.startContainer)?.closest('h1,h2,h3,h4,h5,h6');
      const end = element(range.endContainer)?.closest('h1,h2,h3,h4,h5,h6');
      if (!start || start !== end || !allowed(start) || (heading && heading !== start)) return false;
      heading = start;
    }
    return !!heading;
  }
  document.addEventListener('copy', e => {
    const selection = window.getSelection();
    const active = document.activeElement;
    if (wholeSelectionInHeading(selection, heading => study.contains(heading))) return;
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
