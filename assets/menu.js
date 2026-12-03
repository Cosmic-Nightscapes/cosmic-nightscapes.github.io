// Site menu: the logo in the header opens it. It closes on a tap outside, on Escape, or once a link is chosen.
(() => {
  const menus = [...document.querySelectorAll('details.site-menu')];
  if (!menus.length) return;
  document.addEventListener('click', e => {
    const inside = e.target.closest('details.site-menu');
    menus.forEach(m => { if (m !== inside) m.open = false; });
    if (inside && e.target.closest('.sm-pop a')) inside.open = false;
  });
  document.addEventListener('keydown', e => {
    const open = e.key === 'Escape' && menus.find(m => m.open);
    if (!open) return;
    open.open = false;
    open.querySelector('summary').focus();
  });
})();
