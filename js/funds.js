/* Contribute: the Donate page and the payment page (/contribute/checkout).
   Card and UPI = Razorpay (UPI is always rupees; Card can use other currencies). PayPal = international, in the currency the donor picks.
   The donor always chooses the amount; the minimum is always shown. Currencies and minimums live in worker/pay-config.js. */
(function () {
  'use strict';
  const C = HoloCommon, esc = UI.esc, tabs = document.getElementById('tabs'), donate = document.getElementById('donate'), chk = document.getElementById('checkout');
  const CARD = '<svg viewBox="0 0 48 32" aria-hidden="true"><rect x="1.5" y="1.5" width="45" height="29" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><rect x="1.5" y="8" width="45" height="6" fill="currentColor"/><rect x="7" y="21" width="12" height="4" rx="2" fill="currentColor"/></svg>';
  const LOCK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 1 1 6 0v3H9z"/></svg>';
  const TILES = [
    ['card', 'Card', '<span class="pay-ti">' + CARD + '</span>'],
    ['upi', 'UPI', '<span class="pay-ti"><img src="/css/pay/upi.jpg" alt="UPI"></span>'],
    ['paypal', 'PayPal', '<span class="pay-ti"><img src="/css/pay/paypal.jpg" data-fb="/css/paypal.jpg" alt="PayPal"></span>']
  ];
  let cfg = null, started = false, rzP = null;

  const load = (src, attr) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; if (attr) s.setAttribute(attr, ''); s.onload = res; s.onerror = () => rej(new Error('load')); document.head.appendChild(s); });
  const needRz = () => window.Razorpay ? Promise.resolve() : (rzP = rzP || load('https://checkout.razorpay.com/v1/checkout.js'));
  let ppCur = null;   // the PayPal button script is loaded for one currency at a time
  async function needPp(code) {
    if (window.paypal && ppCur === code) return;
    document.querySelectorAll('script[data-pp]').forEach(s => s.remove());
    try { delete window.paypal; } catch (e) { window.paypal = undefined; }
    await load('https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(cfg.paypalClientId) + '&currency=' + encodeURIComponent(code) + '&intent=capture&components=buttons&disable-funding=venmo,paylater', 'data-pp');
    ppCur = code;
  }
  async function post(url, body) {
    try { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const j = await r.json().catch(() => ({})); return { ok: r.ok, j }; }
    catch (e) { return { ok: false, j: { error: 'Network problem. Please check your connection and try again.' } }; }
  }
  const listFor = m => m === 'upi' ? cfg.currencies.card.filter(c => c.code === 'INR') : m === 'card' ? cfg.currencies.card : cfg.currencies.paypal;
  const nf = (c, v) => c.symbol + Number(v).toLocaleString(c.code === 'INR' ? 'en-IN' : 'en-US', { maximumFractionDigits: c.dec });

  async function start() {
    if (started) return; started = true;
    chk.innerHTML = '<div class="pay-wrap"><p class="pay-sub">Loading…</p></div>';
    try { const r = await fetch('/api/pay/config'); cfg = await r.json(); if (!r.ok || !cfg.currencies) throw new Error('config'); }
    catch (e) { started = false; chk.innerHTML = '<div class="pay-wrap"><div class="pay-card"><p class="pay-sub" style="margin:0">Donations are not available right now. Please try again in a moment, or contact us from the Contact us page.</p></div></div>'; return; }
    build();
  }

  function build() {
    let method = 'card', cur = 'INR', amount = '', busy = false, mountedCur = null;
    const list = () => listFor(method), curObj = () => list().find(c => c.code === cur) || list()[0];
    chk.innerHTML = '<div class="pay-wrap"><a class="pay-back" href="/contribute/donate">← Back</a><h2 class="pay-h">Make a donation</h2><p class="pay-sub">Choose how you would like to pay, then enter any amount you wish.</p>' +
      '<div class="pay-card">' +
      '<div class="pay-step"><span class="pay-n">1</span><span class="pay-lab">Payment method</span></div>' +
      '<div class="pay-tiles" role="radiogroup" aria-label="Payment method">' + TILES.map(t => '<button type="button" class="pay-tile" role="radio" aria-checked="false" data-m="' + t[0] + '">' + t[2] + '<span>' + t[1] + '</span></button>').join('') + '</div>' +
      '<div class="pay-step"><span class="pay-n">2</span><span class="pay-lab">Amount</span></div>' +
      '<div class="pay-amt"><span class="pay-sym" id="pay-sym"></span><input class="pay-in" id="pay-in" autocomplete="off" placeholder="Enter amount" aria-label="Amount"><label class="pay-cur"><span class="sr">Currency</span><select id="pay-cur" aria-label="Currency"></select></label></div>' +
      '<div class="pay-chips" id="pay-chips"></div><p class="pay-min" id="pay-min"></p>' +
      '<div class="pay-warn" id="pay-warn" hidden>This way of donating is being set up. Please check back soon.</div>' +
      '<p class="pay-err" id="pay-err" role="alert" hidden></p>' +
      '<button type="button" class="btn btn-primary pay-go" id="pay-go">Donate</button><div class="pay-pp" id="pay-pp" hidden></div>' +
      '<p class="pay-secure" id="pay-secure"></p></div>' +
      '<nav class="pay-links" aria-label="Policies"><a href="/refund">Refund policy</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a></nav></div>';
    const $ = s => chk.querySelector(s), inp = $('#pay-in'), err = $('#pay-err'), go = $('#pay-go'), pp = $('#pay-pp'), sel = $('#pay-cur');
    chk.querySelectorAll('.pay-ti img').forEach(i => i.addEventListener('error', () => {
      if (i.dataset.fb && i.getAttribute('src') !== i.dataset.fb) i.src = i.dataset.fb; else i.replaceWith(document.createTextNode(i.alt));
    }));
    const showErr = m => { err.textContent = m || ''; err.hidden = !m; };
    const ready = () => method === 'paypal' ? cfg.paypal : cfg.razorpay;
    const num = () => { const a = parseFloat(amount); return a > 0 ? a : 0; };
    const light = () => { const c = curObj(); go.textContent = amount ? 'Donate ' + nf(c, num()) : 'Donate'; chk.querySelectorAll('.pay-chip').forEach(b => b.classList.toggle('on', b.dataset.v === amount)); };

    function sync() {
      const L = list(); if (!L.some(c => c.code === cur)) { cur = method === 'paypal' ? 'USD' : 'INR'; amount = ''; }
      const c = curObj();
      chk.querySelectorAll('.pay-tile').forEach(t => t.setAttribute('aria-checked', String(t.dataset.m === method)));
      sel.innerHTML = L.map(x => '<option value="' + x.code + '"' + (x.code === cur ? ' selected' : '') + '>' + x.code + ' · ' + esc(x.name) + '</option>').join('');
      sel.disabled = L.length < 2;
      $('#pay-sym').textContent = c.symbol.trim(); inp.value = amount; inp.inputMode = c.dec ? 'decimal' : 'numeric';
      $('#pay-chips').innerHTML = c.chips.map(v => '<button type="button" class="pay-chip" data-v="' + v + '">' + c.symbol + v.toLocaleString(c.code === 'INR' ? 'en-IN' : 'en-US') + '</button>').join('');
      $('#pay-min').innerHTML = (method === 'upi' ? 'UPI works in Indian rupees (₹). ' : method === 'card' ? 'Pay by card in rupees or another currency. ' : 'PayPal lets you pay in the currency you choose. ') + 'Minimum donation: <b>' + nf(c, c.min) + '</b>.';
      const ok = ready(); $('#pay-warn').hidden = !!ok;
      go.hidden = method === 'paypal' && !!ok; go.disabled = !ok; pp.hidden = !(method === 'paypal' && ok);
      $('#pay-secure').innerHTML = LOCK + '<span>' + (method === 'paypal' ? 'Secure payment by PayPal. Your PayPal or card details go straight to PayPal and are never seen or stored by Holomatrix.' : 'Secure payment by Razorpay. Your card or UPI details go straight to Razorpay and are never seen or stored by Holomatrix.') + '</span>';
      light(); if (method === 'paypal' && ok) mountPaypal();
    }

    function thanks(value, code, ref) {
      const all = cfg.currencies.card.concat(cfg.currencies.paypal), c = all.find(x => x.code === code) || { code, symbol: code + ' ', dec: 2 };
      chk.innerHTML = '<div class="pay-wrap"><div class="pay-card pay-ok"><div class="pay-tick">✓</div><h2 class="pay-h">Thank you for your donation!</h2><p class="pay-big">' + esc(nf(c, value)) + '</p>' +
        '<p class="pay-sub">Your support helps Holomatrix explore more and share what we discover.</p><p class="pay-ref">Payment reference: <code>' + esc(ref) + '</code></p><p class="pay-ref">Your payment provider may also email you a receipt.</p>' +
        '<div class="pay-act"><a class="btn btn-primary" href="/">Back to home</a><button type="button" class="btn btn-ghost" id="pay-again">Donate again</button></div></div></div>';
      chk.querySelector('#pay-again').onclick = build; scrollTo({ top: 0, behavior: 'smooth' });
    }

    /* ---- PayPal (the official PayPal button; the minimum is checked when it is pressed) ---- */
    async function mountPaypal() {
      if (mountedCur === cur) return; mountedCur = cur; const code = cur; pp.innerHTML = '';
      try { await needPp(code); } catch (e) { mountedCur = null; return showErr('PayPal could not load. Please check your connection and try again.'); }
      if (cur !== code) return;
      window.paypal.Buttons({
        style: { layout: 'vertical', shape: 'pill', color: 'blue', label: 'pay', height: 48, tagline: false },
        onClick: (d, actions) => {
          showErr(''); const a = num(), c = curObj();
          if (!a) { showErr('Please enter an amount.'); return actions.reject(); }
          if (a < c.min) { showErr('The minimum donation is ' + nf(c, c.min) + '.'); return actions.reject(); }
          return actions.resolve();
        },
        createOrder: async () => { const r = await post('/api/pay/paypal/order', { amount, currency: cur }); if (!r.ok || !r.j.id) { showErr(r.j.error || 'Could not start the payment. Please try again.'); throw new Error('order'); } return r.j.id; },
        onApprove: async d => {
          const r = await post('/api/pay/paypal/capture', { order_id: d.orderID });
          if (r.ok && r.j.ok) thanks(r.j.amount, r.j.currency, r.j.ref); else showErr((r.j.error || 'We could not confirm this payment.') + ' If money was taken, please do not pay again: contact us with this PayPal order: ' + d.orderID);
        },
        onError: () => showErr('PayPal had a problem. You have not been charged. Please try again.')
      }).render('#pay-pp');
    }

    /* ---- Razorpay (Card and UPI) ---- */
    go.addEventListener('click', async () => {
      if (busy || go.disabled) return; showErr('');
      const a = num(), c = curObj();
      if (!a) return showErr('Please enter an amount.');
      if (a < c.min) return showErr('The minimum donation is ' + nf(c, c.min) + '.');
      busy = true; go.classList.add('loading');
      const end = () => { busy = false; go.classList.remove('loading'); };
      const r = await post('/api/pay/razorpay/order', { amount, currency: cur });
      if (!r.ok || !r.j.id) { end(); return showErr(r.j.error || 'Could not start the payment. Please try again.'); }
      try { await needRz(); } catch (e) { end(); return showErr('The payment window could not load. Please check your connection and try again.'); }
      const o = r.j;
      const rz = new window.Razorpay({
        key: cfg.razorpayKey, amount: o.amount, currency: o.currency, order_id: o.id, name: cfg.name, description: 'Donation', image: location.origin + '/logo.jpg',
        prefill: { method }, remember_customer: false, theme: { color: '#4169e1' }, modal: { ondismiss: end },
        handler: async resp => {
          const v = await post('/api/pay/razorpay/verify', { order_id: resp.razorpay_order_id, payment_id: resp.razorpay_payment_id, signature: resp.razorpay_signature });
          end();
          if (v.ok && v.j.ok) thanks(v.j.amount, v.j.currency, v.j.ref);
          else showErr((v.j.error || 'We could not confirm this payment.') + ' If money was taken, please do not pay again: contact us with this reference: ' + resp.razorpay_payment_id);
        }
      });
      rz.on('payment.failed', e => { end(); showErr('The payment did not go through' + (e && e.error && e.error.description ? ' (' + e.error.description + ')' : '') + '. You can try again.'); });
      rz.open();
    });

    chk.querySelectorAll('.pay-tile').forEach(t => t.addEventListener('click', () => { method = t.dataset.m; showErr(''); sync(); }));
    sel.addEventListener('change', () => { cur = sel.value; amount = ''; showErr(''); sync(); });
    chk.querySelector('#pay-chips').addEventListener('click', e => { const b = e.target.closest('.pay-chip'); if (!b) return; amount = b.dataset.v; inp.value = amount; showErr(''); light(); });
    inp.addEventListener('input', () => {
      const c = curObj(); let v = inp.value;
      if (!c.dec) v = v.replace(/\D/g, '').slice(0, 10);
      else { v = v.replace(/[^\d.]/g, ''); const parts = v.split('.'); v = parts.length > 1 ? parts[0].slice(0, 10) + '.' + parts.slice(1).join('').slice(0, 2) : parts[0].slice(0, 10); }
      inp.value = amount = v; showErr(''); light();
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !go.hidden) go.click(); });
    sync();
  }

  /* /contribute/donate = the note and the Donate button.  /contribute/checkout = the payment page.  Anything else opens Donate. */
  C.tabs({ el: tabs, items: [['donate', 'Donate'], ['checkout', 'Pay']], onChange: id => { donate.hidden = id !== 'donate'; chk.hidden = id !== 'checkout'; if (id === 'checkout') start(); } });
  tabs.hidden = true;
})();
