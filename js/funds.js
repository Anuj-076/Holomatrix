/* Contribute: the Donate page and the payment page (/contribute/checkout).
   Card and UPI = Razorpay (rupees). PayPal = international (US dollars). The donor always chooses the amount; the minimum is always shown. */
(function () {
  'use strict';
  const C = HoloCommon, esc = UI.esc, tabs = document.getElementById('tabs'), donate = document.getElementById('donate'), chk = document.getElementById('checkout');
  const SYM = { INR: '₹', USD: '$' }, CHIPS = { INR: [100, 250, 500, 1000, 2500], USD: [5, 10, 25, 50, 100] };
  const CARD = '<svg viewBox="0 0 48 32" aria-hidden="true"><rect x="1.5" y="1.5" width="45" height="29" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><rect x="1.5" y="8" width="45" height="6" fill="currentColor"/><rect x="7" y="21" width="12" height="4" rx="2" fill="currentColor"/></svg>';
  const TILES = [
    ['card', 'Card', '<span class="pay-ti">' + CARD + '</span>'],
    ['upi', 'UPI', '<span class="pay-ti"><img src="/css/pay/upi.jpg" alt="UPI"></span>'],
    ['paypal', 'PayPal', '<span class="pay-ti"><img src="/css/pay/paypal.jpg" data-fb="/css/paypal.jpg" alt="PayPal"></span>']
  ];
  let cfg = null, started = false, rzP = null, ppP = null;

  const load = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('load')); document.head.appendChild(s); });
  const needRz = () => window.Razorpay ? Promise.resolve() : (rzP = rzP || load('https://checkout.razorpay.com/v1/checkout.js'));
  const needPp = () => window.paypal ? Promise.resolve() : (ppP = ppP || load('https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(cfg.paypalClientId) + '&currency=USD&intent=capture&components=buttons&disable-funding=venmo,paylater'));
  async function post(url, body) {
    try { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const j = await r.json().catch(() => ({})); return { ok: r.ok, j }; }
    catch (e) { return { ok: false, j: { error: 'Network problem. Please check your connection and try again.' } }; }
  }

  async function start() {
    if (started) return; started = true;
    chk.innerHTML = '<div class="pay-wrap"><p class="pay-sub">Loading…</p></div>';
    try { const r = await fetch('/api/pay/config'); cfg = await r.json(); if (!r.ok) throw new Error('config'); }
    catch (e) { started = false; chk.innerHTML = '<div class="pay-wrap"><div class="pay-card"><p class="pay-sub" style="margin:0">Donations are not available right now. Please try again in a moment, or contact us from the Contact us page.</p></div></div>'; return; }
    build();
  }

  function build() {
    let method = 'card', amount = '', ppDone = false, busy = false;
    const cur = () => method === 'paypal' ? 'USD' : 'INR';
    const minTxt = () => cur() === 'USD' ? '$' + cfg.min.usd : '₹' + cfg.min.inr;
    chk.innerHTML = '<div class="pay-wrap"><a class="pay-back" href="/contribute/donate">← Back</a><h2 class="pay-h">Make a donation</h2><p class="pay-sub">Choose how you would like to pay, then enter any amount you wish.</p>' +
      '<div class="pay-card"><div class="pay-lab">Payment method</div><div class="pay-tiles" role="radiogroup" aria-label="Payment method">' +
      TILES.map(t => '<button type="button" class="pay-tile" role="radio" aria-checked="false" data-m="' + t[0] + '">' + t[2] + '<span>' + t[1] + '</span></button>').join('') + '</div>' +
      '<div class="pay-lab">Amount you would like to donate</div><div class="pay-amt"><span class="pay-sym" id="pay-sym"></span><input class="pay-in" id="pay-in" autocomplete="off" placeholder="Enter amount" aria-label="Amount"></div><div class="pay-chips" id="pay-chips"></div>' +
      '<p class="pay-note" id="pay-note"></p><p class="pay-err" id="pay-err" role="alert" hidden></p>' +
      '<button type="button" class="btn btn-primary pay-go" id="pay-go">Donate</button><div class="pay-pp" id="pay-pp" hidden></div>' +
      '<p class="pay-secure" id="pay-secure"></p></div>' +
      '<p class="pay-links"><a href="/refund">Refund policy</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a></p></div>';
    const $ = s => chk.querySelector(s), inp = $('#pay-in'), err = $('#pay-err'), go = $('#pay-go'), pp = $('#pay-pp');
    /* a missing logo file falls back to its second location, then to the plain word */
    chk.querySelectorAll('.pay-ti img').forEach(i => i.addEventListener('error', () => {
      if (i.dataset.fb && i.getAttribute('src') !== i.dataset.fb) i.src = i.dataset.fb; else i.replaceWith(document.createTextNode(i.alt));
    }));
    const showErr = m => { err.textContent = m || ''; err.hidden = !m; };
    const ready = () => method === 'paypal' ? cfg.paypal : cfg.razorpay;
    const label = () => 'Donate' + (amount ? ' ' + SYM[cur()] + amount : '');
    const light = () => { go.textContent = label(); chk.querySelectorAll('.pay-chip').forEach(c => c.classList.toggle('on', c.dataset.v === amount)); };

    function sync() {
      chk.querySelectorAll('.pay-tile').forEach(t => t.setAttribute('aria-checked', String(t.dataset.m === method)));
      $('#pay-sym').textContent = SYM[cur()]; inp.value = amount; inp.inputMode = cur() === 'USD' ? 'decimal' : 'numeric';
      $('#pay-chips').innerHTML = CHIPS[cur()].map(v => '<button type="button" class="pay-chip" data-v="' + v + '">' + SYM[cur()] + v.toLocaleString(cur() === 'INR' ? 'en-IN' : 'en-US') + '</button>').join('');
      const ok = ready();
      $('#pay-note').textContent = (method === 'paypal' ? 'PayPal donations are in US dollars ($).' : 'Card and UPI donations are in Indian rupees (₹).') + ' Minimum donation: ' + minTxt() + '.' +
        (ok ? '' : ' This way of donating is being set up. Please check back soon.');
      go.hidden = method === 'paypal' || !ok; pp.hidden = !(method === 'paypal' && ok);
      $('#pay-secure').textContent = method === 'paypal' ? '🔒 Secure payment by PayPal. Your PayPal or card details go straight to PayPal and are never seen or stored by Holomatrix.'
        : '🔒 Secure payment by Razorpay. Your card or UPI details go straight to Razorpay and are never seen or stored by Holomatrix.';
      light(); if (method === 'paypal' && ok) mountPaypal();
    }

    function thanks(text, ref) {
      chk.innerHTML = '<div class="pay-wrap"><div class="pay-card pay-ok"><div class="pay-tick">✓</div><h2 class="pay-h">Thank you for your donation!</h2><p class="pay-big">' + esc(text) + '</p>' +
        '<p class="pay-sub">Your support helps Holomatrix explore more and share what we discover.</p><p class="pay-ref">Payment reference: <code>' + esc(ref) + '</code></p><p class="pay-ref">Your payment provider may also email you a receipt.</p>' +
        '<div class="pay-act"><a class="btn btn-primary" href="/">Back to home</a><button type="button" class="btn btn-ghost" id="pay-again">Donate again</button></div></div></div>';
      chk.querySelector('#pay-again').onclick = build; scrollTo({ top: 0, behavior: 'smooth' });
    }

    /* ---- PayPal (the official PayPal button; the minimum is checked when it is pressed) ---- */
    async function mountPaypal() {
      if (ppDone) return; ppDone = true;
      try { await needPp(); } catch (e) { ppDone = false; return showErr('PayPal could not load. Please check your connection and try again.'); }
      window.paypal.Buttons({
        style: { layout: 'vertical', shape: 'pill', color: 'blue', label: 'pay', height: 48, tagline: false },
        onClick: (d, actions) => {
          showErr(''); const a = parseFloat(amount);
          if (!amount || !(a > 0)) { showErr('Please enter an amount.'); return actions.reject(); }
          if (a < cfg.min.usd) { showErr('The minimum donation is $' + cfg.min.usd + '.'); return actions.reject(); }
          return actions.resolve();
        },
        createOrder: async () => { const r = await post('/api/pay/paypal/order', { amount }); if (!r.ok || !r.j.id) { showErr(r.j.error || 'Could not start the payment. Please try again.'); throw new Error('order'); } return r.j.id; },
        onApprove: async d => {
          const r = await post('/api/pay/paypal/capture', { order_id: d.orderID });
          if (r.ok && r.j.ok) thanks('$' + r.j.amount, r.j.ref); else showErr((r.j.error || 'We could not confirm this payment.') + ' If money was taken, please do not pay again: contact us with this PayPal order: ' + d.orderID);
        },
        onError: () => showErr('PayPal had a problem. You have not been charged. Please try again.')
      }).render('#pay-pp');
    }

    /* ---- Razorpay (Card and UPI) ---- */
    go.addEventListener('click', async () => {
      if (busy) return; showErr('');
      const a = parseInt(amount, 10);
      if (!amount || !(a > 0)) return showErr('Please enter an amount.');
      if (a < cfg.min.inr) return showErr('The minimum donation is ₹' + cfg.min.inr + '.');
      busy = true; go.classList.add('loading');
      const end = () => { busy = false; go.classList.remove('loading'); };
      const r = await post('/api/pay/razorpay/order', { amount: a });
      if (!r.ok || !r.j.id) { end(); return showErr(r.j.error || 'Could not start the payment. Please try again.'); }
      try { await needRz(); } catch (e) { end(); return showErr('The payment window could not load. Please check your connection and try again.'); }
      const o = r.j;
      const rz = new window.Razorpay({
        key: cfg.razorpayKey, amount: o.amount, currency: o.currency, order_id: o.id, name: cfg.name, description: 'Donation', image: location.origin + '/logo.jpg',
        prefill: { method }, remember_customer: false, theme: { color: '#4169e1' }, modal: { ondismiss: end },
        handler: async resp => {
          const v = await post('/api/pay/razorpay/verify', { order_id: resp.razorpay_order_id, payment_id: resp.razorpay_payment_id, signature: resp.razorpay_signature });
          end();
          if (v.ok && v.j.ok) thanks('₹' + Number(v.j.amount).toLocaleString('en-IN'), v.j.ref);
          else showErr((v.j.error || 'We could not confirm this payment.') + ' If money was taken, please do not pay again: contact us with this reference: ' + resp.razorpay_payment_id);
        }
      });
      rz.on('payment.failed', e => { end(); showErr('The payment did not go through' + (e && e.error && e.error.description ? ' (' + e.error.description + ')' : '') + '. You can try again.'); });
      rz.open();
    });

    chk.querySelectorAll('.pay-tile').forEach(t => t.addEventListener('click', () => {
      const old = cur(); method = t.dataset.m; if (cur() !== old) amount = '';
      showErr(''); sync();
    }));
    chk.querySelector('#pay-chips').addEventListener('click', e => { const c = e.target.closest('.pay-chip'); if (!c) return; amount = c.dataset.v; inp.value = amount; showErr(''); light(); });
    inp.addEventListener('input', () => {
      let v = inp.value;
      if (cur() === 'INR') v = v.replace(/\D/g, '').slice(0, 10);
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
