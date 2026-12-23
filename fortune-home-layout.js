/* Keep the existing common holiday widget in the normal CIMA home layout. */
(() => {
  'use strict';
  const widget = document.getElementById('ak-fortune-widget');
  const actions = document.querySelector('body.cima-course-home .hero .home-route-actions');
  if (widget && actions) actions.append(widget);
})();
