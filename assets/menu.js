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

// Click a screenshot to see it full size; click again, or press Escape, to close it.
(() => {
  const sel = '.shot img, .wide img, .frames img, .strip img';
  const box = document.createElement('div');
  box.className = 'zoom';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Picture, full size');
  box.innerHTML = '<img alt="">';
  document.body.appendChild(box);
  const big = box.querySelector('img');
  const close = () => { box.hidden = true; document.body.classList.remove('zoomed'); };
  document.addEventListener('click', e => {
    const img = e.target.closest(sel);
    if (img && box.hidden) { big.src = img.currentSrc || img.src; big.alt = img.alt; box.hidden = false; document.body.classList.add('zoomed'); return; }
    if (!box.hidden) close();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
  document.querySelectorAll(sel).forEach(i => i.classList.add('zoomable'));
})();
