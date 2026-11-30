// Home carousel: harvests of the current month, read from js/recoltes-data.js (same source as the calendar).
(function () {
  const wire = () => {
    const box = document.getElementById('month-carousel');
    const track = document.getElementById('month-carousel-track');
    if (!box || !track || typeof calendar === 'undefined') return;
    const mois = calendar[new Date().getMonth() + 1];
    if (!mois || !mois.recoltes.length) return;
    document.getElementById('month-carousel-month').textContent = mois.nom;
    mois.recoltes.forEach((r) => {
      const li = document.createElement('li');
      li.className = 'month-carousel-item';
      const ico = document.createElement('span');
      ico.className = 'month-carousel-icon';
      ico.setAttribute('aria-hidden', 'true');
      ico.textContent = icons[r.nom] || '🌱';
      const nom = document.createElement('strong');
      nom.textContent = r.nom;
      li.append(ico, nom);
      if (r.note) {
        const note = document.createElement('small');
        note.textContent = r.note;
        li.appendChild(note);
      }
      track.appendChild(li);
    });
    const pas = () => Math.max(track.clientWidth * 0.8, 160);
    box.querySelector('[data-carousel-prev]').addEventListener('click', () => track.scrollBy({ left: -pas(), behavior: 'smooth' }));
    box.querySelector('[data-carousel-next]').addEventListener('click', () => track.scrollBy({ left: pas(), behavior: 'smooth' }));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { track.scrollBy({ left: pas(), behavior: 'smooth' }); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { track.scrollBy({ left: -pas(), behavior: 'smooth' }); e.preventDefault(); }
    });
    box.hidden = false;
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
})();
