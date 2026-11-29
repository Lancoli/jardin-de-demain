// Landing as a stepper: one section visible at a time, moved by click (step menu, previous / next,
// arrow keys) rather than by scrolling. The open step is in the URL (#services).
// Without script, all sections stay displayed one after the other.
(function () {
  const wire = () => {
    const main = document.getElementById('contenu');
    const steps = [...document.querySelectorAll('[data-step]')];
    const bar = document.getElementById('stepper');
    const pager = document.getElementById('stepper-pager');
    if (!main || steps.length < 2 || !bar || !pager) return;
    const links = [...bar.querySelectorAll('a')];
    const prev = pager.querySelector('[data-step-prev]');
    const next = pager.querySelector('[data-step-next]');
    main.classList.add('stepper-on');
    bar.hidden = false;
    pager.hidden = false;

    const indexFromHash = () => {
      const i = steps.findIndex((s) => '#' + s.id === location.hash);
      return i < 0 ? 0 : i;
    };
    const show = (i, push) => {
      i = Math.max(0, Math.min(steps.length - 1, i));
      steps.forEach((s, n) => { s.hidden = n !== i; });
      links.forEach((a, n) => {
        if (n === i) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
      });
      prev.disabled = i === 0;
      next.disabled = i === steps.length - 1;
      if (push && location.hash !== '#' + steps[i].id) history.pushState(null, '', '#' + steps[i].id);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    let current = indexFromHash();
    const go = (i, push) => { current = Math.max(0, Math.min(steps.length - 1, i)); show(current, push); };

    // Any internal link to a step (menu, "Discover" button) goes through the stepper.
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const i = steps.findIndex((s) => '#' + s.id === a.getAttribute('href'));
      if (i < 0) return;
      e.preventDefault();
      go(i, true);
    });
    prev.addEventListener('click', () => go(current - 1, true));
    next.addEventListener('click', () => go(current + 1, true));
    window.addEventListener('popstate', () => go(indexFromHash(), false));
    document.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, textarea, select, summary, [contenteditable]')) return;
      if (e.key === 'ArrowRight') go(current + 1, true);
      else if (e.key === 'ArrowLeft') go(current - 1, true);
    });
    go(current, false);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire, { once: true }); else wire();
})();
