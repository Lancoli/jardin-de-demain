// Nature Go prototype: reads data/nature-go.json, shows 12 weeks of abundance, the species to gather now as watercolour
// tiles (use, transformation, storage), and photo proofs kept in localStorage as badges "to check" (no upload, no LLM yet).
const WEEKS = 12;
const KEY = 'nature-go.proofs';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ISO week: the week belongs to the month of its Thursday
function weekInfo(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  t.setUTCDate(t.getUTCDate() + 3 - ((t.getUTCDay() + 6) % 7));
  const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  return { n: 1 + Math.round(((t - y) / 864e5 - 3 + ((y.getUTCDay() + 6) % 7)) / 7), month: t.getUTCMonth() + 1 };
}
const weeks = Array.from({ length: WEEKS }, (_, k) => { const d = new Date(); d.setDate(d.getDate() + 7 * k); return weekInfo(d); });

const proofs = () => JSON.parse(localStorage.getItem(KEY) || '{}');
const saveProof = (id, img) => { const p = proofs(); p[id] = { img, le: new Date().toISOString(), etat: 'à vérifier' }; localStorage.setItem(KEY, JSON.stringify(p)); };

// shrink the photo so localStorage stays small
const thumb = (file) => new Promise((ok) => {
  const img = new Image();
  img.onload = () => { const c = document.createElement('canvas'), s = 240 / Math.max(img.width, img.height); c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .7)); };
  img.src = URL.createObjectURL(file);
});

function render(data) {
  const now = weeks[0], species = data.especes;
  $('week-title').textContent = `Semaine ${now.n} · les ${WEEKS} prochaines semaines`;
  let t = '<span></span>' + weeks.map((w, k) => `<span class="wk${k ? '' : ' now'}">S${w.n}</span>`).join('');
  for (const s of species) t += `<span class="name">${esc(s.nom)}</span>` + weeks.map((w, k) => `<span class="cell${s.mois.includes(w.month) ? ' on' : ''}${k ? '' : ' now'}" title="S${w.n}"></span>`).join('');
  $('timeline').innerHTML = t;

  const ripe = species.filter((s) => s.mois.includes(now.month));
  $('now-title').textContent = ripe.length ? `${ripe.length} récoltes en abondance cette semaine` : 'Rien en abondance cette semaine';
  $('now').innerHTML = ripe.map((s) => `
    <article class="tile watercolor paper ng-tile">
      <span class="wash" aria-hidden="true"></span>
      <div class="eyebrow">${esc(s.partie)}</div>
      <h3>${esc(s.nom)}</h3>
      <p class="latin">${esc(s.latin)}</p>
      <dl>
        <dt>À quoi ça sert</dt><dd>${esc(s.usage)}</dd>
        <dt>Transformation</dt><dd>${esc(s.transformation)}</dd>
        <dt>Stockage</dt><dd>${esc(s.stockage)}</dd>
      </dl>
      <p class="ng-alert">${esc(s.attention)}</p>
      <div class="row">
        <label class="ng-proof">Prouver ma récolte (photo)<input type="file" accept="image/*" capture="environment" data-id="${esc(s.id)}" /></label>
        <a class="ng-source" href="${esc(s.source)}" target="_blank" rel="noopener">Source</a>
      </div>
    </article>`).join('');

  const p = proofs();
  $('badges-title').textContent = `${Object.keys(p).length} / ${species.length} récoltes prouvées`;
  $('badges').innerHTML = species.map((s) => p[s.id]
    ? `<li><img src="${p[s.id].img}" alt="Photo : ${esc(s.nom)}" />${esc(s.nom)}<span class="state">${esc(p[s.id].etat)}</span></li>`
    : `<li><span class="empty" aria-hidden="true"></span>${esc(s.nom)}<span class="state">pas encore</span></li>`).join('');
}

fetch('data/nature-go.json').then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then((data) => {
  render(data);
  document.addEventListener('change', async (e) => {
    const input = e.target.closest('input[type=file][data-id]');
    if (!input || !input.files[0]) return;
    saveProof(input.dataset.id, await thumb(input.files[0]));
    render(data);
  });
}).catch(() => {
  // Network down or data file missing: say what to do instead of leaving empty blocks.
  const main = document.getElementById('contenu');
  const err = document.createElement('p');
  err.className = 'plants-empty';
  err.setAttribute('role', 'alert');
  err.textContent = 'Les récoltes de la semaine n’ont pas pu se charger. Vérifiez votre connexion et rechargez la page, ou consultez les guides depuis l’accueil.';
  main.appendChild(err);
});
