/* Preserve the old /case.html#en (and #zh/#vi) URLs after splitting locales. */
(() => {
  const route = () => {
    const language = location.hash.slice(1);
    if (!['en','zh','vi'].includes(language)) return;
    const filename = location.pathname.split('/').at(-1);
    location.replace(new URL(language + '/' + filename + location.search + location.hash, location.href));
  };
  window.addEventListener('hashchange', route);
  route();
})();
