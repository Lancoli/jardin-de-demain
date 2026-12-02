/* Read-only client for the Plantae API (GET /api/plants, GET /api/plants/{id}).
   Base URL: ?plantae=<url>, else window.PLANTAE_API_URL, else http://localhost:8000/api.
   Offline fallback: if the API does not answer, { hors_ligne: true } is returned and the calculator
   keeps its local data. A missing yield stays "donnée non sourcée": nothing is invented. */
(function () {
  var NON_SOURCE = 'donnée non sourcée';

  function base() {
    var q = new URLSearchParams(location.search).get('plantae');
    return (q || window.PLANTAE_API_URL || 'http://localhost:8000/api').replace(/\/+$/, '');
  }

  function get(chemin) {
    var ctl = new AbortController();
    var t = setTimeout(function () { ctl.abort(); }, 4000);
    return fetch(base() + chemin, { headers: { Accept: 'application/json' }, signal: ctl.signal })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .finally(function () { clearTimeout(t); });
  }

  // Yield of a detailed sheet: production.yield + production.economics.
  function rendement(fiche) {
    var p = (fiche && (fiche.data || fiche).production) || {};
    var q = p.yield && p.yield.quantity;
    var kcal = p.economics && p.economics.calories_per_100g;
    return {
      quantite_kg: q == null ? null : q,
      type: (p.yield && p.yield.type) || null,
      kcal_100g: kcal == null ? null : kcal,
      source: (q == null && kcal == null) ? NON_SOURCE : 'Plantae'
    };
  }

  window.PlantaeAPI = {
    NON_SOURCE: NON_SOURCE,
    base: base,
    liste: function () {
      return get('/plants').then(function (j) { return { hors_ligne: false, plantes: j.data || j }; })
        .catch(function () { return { hors_ligne: true, plantes: [] }; });
    },
    fiche: function (id) {
      return get('/plants/' + encodeURIComponent(id))
        .then(function (j) { return { hors_ligne: false, fiche: j.data || j, rendement: rendement(j) }; })
        .catch(function () { return { hors_ligne: true, fiche: null, rendement: rendement(null) }; });
    }
  };
})();
