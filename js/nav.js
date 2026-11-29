// Menus: one group open at a time, closed by Escape or a click elsewhere. Without script, <details> still opens.
(function () {
  const wire = () => {
    const groups = [...document.querySelectorAll('.menu-group')];
    const closeAll = (except) => groups.forEach((g) => { if (g !== except) g.open = false; });
    groups.forEach((g) => g.addEventListener('toggle', () => { if (g.open) closeAll(g); }));
    document.addEventListener('click', (e) => { if (!e.target.closest('.menu-group')) closeAll(); });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const open = groups.find((g) => g.open);
      if (open) { open.open = false; open.querySelector('summary').focus(); }
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire, { once: true }); else wire();
})();
