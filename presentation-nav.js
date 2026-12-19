// Site navigation for presentation pages that don't use course.js.
(() => {
  const nav = document.querySelector('.head .nav');
  const menus = [...(nav?.querySelectorAll('details.cima-menugroup[name="cima-menu"]') || [])];
  for (const menu of menus) menu.addEventListener('toggle', () => {
    if (menu.open) for (const other of menus) {
      if (other !== menu && other.open) other.open = false;
    }
  });
  const top = document.querySelector('[data-to-top]');
  if (top) {
    const update = () => top.classList.toggle('shown', window.scrollY > 420);
    window.addEventListener('scroll', update, {passive:true});
    update();
  }
})();
