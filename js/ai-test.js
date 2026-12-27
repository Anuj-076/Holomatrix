/* Admin-only tools on /contact/ai-support: "Test AI providers", "Test every model" and "AI knowledge" (read it; edit it with the "Edit website" permission) */
(function () {
  'use strict';
  const btn = document.getElementById('aitest'), btnAll = document.getElementById('aitestall'), out = document.getElementById('aitest-out');
  const kb = document.getElementById('aiknow'), ko = document.getElementById('aiknow-out');
  if (!btn) return;
  const head = async () => { const s = await Auth.session(); return { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (s ? s.access_token : '') }; };
  const call = async body => { const r = await fetch('/api/ai-test', { method: 'POST', headers: await head(), body: JSON.stringify(body || {}) }); const j = await r.json().catch(() => ({})); return { ok: r.ok, status: r.status, j }; };
  const row = x => '<div class="rowitem"><div class="grow"><b>' + (x.ok ? '✅' : '❌') + ' ' + UI.esc(x.provider) + ' · ' + UI.esc(x.model) + '</b><small>' + (x.ok ? x.ms + ' ms · replied “' + UI.esc(x.sample) + '”' : UI.esc(x.error || 'no reply')) + '</small></div></div>';
  const foot = j => '<p class="hint">Cloudflare AI: ' + (j.cloudflare ? 'connected ✅' : 'not connected (check the "ai" part of wrangler.jsonc)') + '</p>' + ((j.missing || []).length ? '<p class="hint">Keys not added: ' + j.missing.map(UI.esc).join(', ') + '</p>' : '');
  const busy = on => { btn.disabled = on; if (btnAll) btnAll.disabled = on; };

  /* the quick test: the first models of each provider */
  btn.onclick = async () => {
    busy(true); out.innerHTML = '<p class="hint">Testing the first models of each provider… this can take up to 2 minutes.</p>';
    try {
      const { ok, status, j } = await call({});
      out.innerHTML = !ok ? '<p class="hint">' + UI.esc(j.error || 'Test failed (' + status + '). Is the Worker deployed?') + '</p>' : ((j.results || []).map(row).join('') || '<p class="hint">No providers are active. Add at least one API key as a Secret.</p>') + foot(j);
    } catch (e) { out.innerHTML = '<p class="hint">Could not reach the server.</p>'; }
    busy(false);
  };

  /* the full test: every model, sent to the Worker in small batches (Cloudflare's free plan allows only 50 outside requests per visit) */
  if (btnAll) btnAll.onclick = async () => {
    busy(true); out.innerHTML = '<p class="hint">Getting the list of models…</p>';
    try {
      const first = await call({ list: true });
      if (!first.ok) { out.innerHTML = '<p class="hint">' + UI.esc(first.j.error || 'Test failed (' + first.status + ').') + '</p>'; return busy(false); }
      const byP = {}; (first.j.list || []).forEach(x => { (byP[x.prov] = byP[x.prov] || []).push(x); });
      const keys = Object.keys(byP), order = [];
      for (let i = 0; order.length < (first.j.list || []).length; i++) keys.forEach(k => { if (byP[k][i]) order.push(byP[k][i]); });   // mix the providers so no provider gets hit too fast
      const total = order.length; let rows = [], last = {};
      const draw = msg => { out.innerHTML = '<p class="hint">' + msg + '</p>' + rows.map(row).join('') + (last.cloudflare !== undefined ? foot(last) : ''); };
      for (let i = 0; i < total; i += 14) {
        draw('Tested ' + rows.length + ' of ' + total + ' models… keep this page open.');
        const { ok, status, j } = await call({ items: order.slice(i, i + 14) });
        if (!ok) { rows.push({ ok: false, provider: 'Test', model: 'stopped', error: j.error || 'Test failed (' + status + ').' }); break; }
        rows = rows.concat(j.results || []); last = j;
      }
      const good = rows.filter(x => x.ok).length;
      draw('Done. ✅ ' + good + ' working, ❌ ' + (rows.length - good) + ' not working (out of ' + rows.length + ').');
    } catch (e) { out.innerHTML = '<p class="hint">Could not reach the server.</p>'; }
    busy(false);
  };

  /* ---- AI knowledge: a button that opens the whole text ---- */
  async function loadKnow() {
    ko.innerHTML = '<p class="hint">Loading…</p>';
    let j = {};
    try { const r = await fetch('/api/ai-knowledge', { headers: await head() }); j = await r.json().catch(() => ({})); if (!r.ok) { ko.innerHTML = '<p class="hint">' + UI.esc(j.error || 'Could not load (' + r.status + ').') + '</p>'; return; } }
    catch (e) { ko.innerHTML = '<p class="hint">Could not reach the server.</p>'; return; }
    ko.innerHTML = '<p class="hint">' + (j.source === 'site' ? 'This text was saved from the website.' : 'This is the default text from the code (worker/ai-knowledge.js).') + ' ' +
      (j.canEdit ? 'You can edit it here. Changes reach the AI within a minute.' : 'You can read it but not change it.') + ' The AI can say anything written here, so never add passwords or private details.</p>' +
      '<textarea class="input" id="aik" style="width:100%;min-height:380px;font-size:.9rem;line-height:1.6"' + (j.canEdit ? '' : ' readonly') + '></textarea>' +
      (j.canEdit ? '<div class="row" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn btn-primary btn-sm" id="aiksave" type="button">Save</button><button class="btn btn-ghost btn-sm" id="aikreset" type="button">Go back to the default text</button></div>' : '');
    document.getElementById('aik').value = j.text || '';
    if (!j.canEdit) return;
    const post = async text => {
      const r = await fetch('/api/ai-knowledge', { method: 'POST', headers: await head(), body: JSON.stringify({ text }) });
      const x = await r.json().catch(() => ({}));
      if (!r.ok) { UI.toast(x.error || 'Could not save.', 'error'); return false; } return true;
    };
    document.getElementById('aiksave').onclick = async () => { const t = document.getElementById('aik').value.trim(); if (!t) return UI.toast('The text is empty. Use “Go back to the default text” instead.', 'warn'); if (await post(t)) UI.toast('Saved. The AI will use it within a minute.', 'success'); };
    document.getElementById('aikreset').onclick = async () => {
      if (!(await UI.confirm('Go back to the default text?', 'The text saved on the website is removed. The AI then uses the default text from the code.', { confirmText: 'Go back' }))) return;
      if (await post('')) { UI.toast('Default text restored.', 'success'); loadKnow(); }
    };
  }
  kb.onclick = () => { if (ko.innerHTML) { ko.innerHTML = ''; return; } loadKnow(); };
})();
