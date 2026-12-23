/* Research: two tabs. /research/areas = Areas of Research (picture boxes), /research/publications = all published researches (free for everyone).
   Old addresses (/research/all, /research/physics, /research/astronomy) open Publications. */
(function () {
  'use strict';
  const C = HoloCommon, esc = UI.esc, grid = document.getElementById('list'), areas = document.getElementById('areas');
  const IDS = ['areas', 'publications'];
  let all = [], loaded = false, cur = 'areas';

  const seg = location.pathname.split('/').filter(Boolean)[1];
  if (seg && IDS.indexOf(seg) < 0) { try { history.replaceState(null, '', '/research/publications' + location.hash); } catch (e) {} }

  function draw() {
    if (!loaded) { grid.innerHTML = '<div class="empty">Loading…</div>'; return; }
    grid.innerHTML = all.map(a =>
      '<a class="nc reveal" href="/research/' + a.category + '/' + (a.slug || a.id) + '"><div class="nc-img">' + (a.cover_url ? '<img src="' + esc(a.cover_url) + '" alt="" loading="lazy">' : '🔬') + '</div>' +
      '<div class="nc-b"><span class="badge">' + esc(C.catLabel(C.RES_CATS, a.category)) + '</span><h3>' + esc(a.title) + '</h3>' + (a.summary ? '<p>' + esc(a.summary) + '</p>' : '') +
      '<small>' + C.date(a.created_at) + (a.authors ? ' · ' + esc(a.authors) : '') + '</small></div></a>').join('') || '<div class="empty">No publications here yet.</div>';
    UI.observe(grid);
  }
  function show(id) {
    cur = id;
    areas.hidden = id !== 'areas';
    grid.hidden = id !== 'publications';
    if (id === 'publications') draw(); else UI.observe(areas);
  }

  C.tabs({ el: document.getElementById('tabs'), items: [['areas', 'Areas of Research'], ['publications', 'Publications']], onChange: show });

  (async function () {
    const { data } = await sb.from('researches').select('id,slug,title,category,summary,authors,cover_url,created_at').eq('published', true).order('created_at', { ascending: false });
    all = data || []; loaded = true;
    if (cur === 'publications') draw();
  })();
})();
