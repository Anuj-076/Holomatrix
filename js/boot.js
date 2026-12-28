/* Holomatrix boot: runs before first paint */
(function () {
  var d = document.documentElement;
  d.classList.add('js');

  /* Never let the page be zoomed out or pushed sideways on phones.
     Quick page curtain (about 0.5 s to cover, 0.5 s to open). Hero title fades in without any blur. Scroll-reveal text a bit brighter.
     Highlight colours: --hl (cyan, text) and --ul (royal blue, underlines/arrows/lines).
     Thin, quiet scrollbars everywhere. */
  try {
    var vp = document.querySelector('meta[name="viewport"]');
    if (vp) vp.setAttribute('content', 'width=device-width, initial-scale=1, minimum-scale=1, viewport-fit=cover');
    var fx = document.createElement('style');
    fx.textContent = 'html,body{max-width:100%;overflow-x:hidden}html,body{overflow-x:clip}' +
      ':root{--hl:#4de1ff;--ul:#4169e1}:root[data-theme="light"]{--hl:#0891b2;--ul:#3157d1}' +
      'html{scrollbar-width:thin;scrollbar-color:rgba(130,150,190,.5) transparent}' +
      '::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}' +
      '::-webkit-scrollbar-thumb{background:rgba(130,150,190,.5);border-radius:6px}::-webkit-scrollbar-thumb:hover{background:rgba(130,150,190,.85)}' +
      '#vt{overflow:hidden}' +
      '#vt .vt-col{flex:0 0 calc(100% / 6 + 2px)!important;margin-right:-2px!important;box-shadow:none!important;border:0!important;backface-visibility:hidden;-webkit-backface-visibility:hidden}' +
      'html.vt-cover:not(.vt-out) #vt .vt-col,html.vt-in:not(.vt-out) #vt .vt-col{transform:scaleY(1.03)!important}' +
      '#vt .vt-col{transition:transform .32s cubic-bezier(.76,0,.24,1)!important;transition-delay:calc(var(--i)*35ms)!important}' +
      'html.vt-in:not(.vt-out) #vt .vt-col{transition:none!important}' +
      '#vt .vt-logo{transition:opacity .25s .1s,transform .35s .1s cubic-bezier(.2,.8,.2,1)!important}' +
      'html.vt-out #vt .vt-logo{transition:opacity .2s,transform .35s!important}' +
      '.js .hero-title{filter:none!important;letter-spacing:-.045em!important;transform:translateY(16px)!important}' +
      '.js .is-ready .hero-title{opacity:1;transform:none!important;transition:opacity .5s ease,transform .5s ease!important}' +
      '.js .is-ready .hero-copy>*{transition:opacity .5s ease,transform .5s ease!important}' +
      '.js .is-ready .hero-copy>:nth-child(n){transition-delay:.05s!important}' +
      '.scrub .w:not(.on){opacity:.34!important}' +
      /* a visitor who is already logged in never sees the Sign up / Log in buttons, not even for a moment */
      'html.au-in [data-guest]{display:none!important}';
    document.head.appendChild(fx);
  } catch (e) {}

  /* ---- Was this browser already logged in? Read the saved session (no waiting for the server) so the page starts in the right state ---- */
  try {
    var hint = null;
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (/^sb-.+-auth-token$/.test(k)) {
        var v = JSON.parse(localStorage.getItem(k) || 'null');
        var u = v && (v.user || (v.currentSession && v.currentSession.user));
        if (u && u.id) { hint = { id: u.id, email: u.email || '', user_metadata: u.user_metadata || {} }; break; }
      }
    }
    window.HoloAuthHint = hint;
    d.classList.add(hint ? 'au-in' : 'au-out');
  } catch (e) { window.HoloAuthHint = null; }

  /* ---- Theme (system by default, user can override) ---- */
  var KEY = 'holo-theme';
  var mq = window.matchMedia('(prefers-color-scheme: light)');
  function pref() { try { return localStorage.getItem(KEY) || 'system'; } catch (e) { return 'system'; } }
  function resolve(p) { p = p || pref(); return p === 'system' ? (mq.matches ? 'light' : 'dark') : p; }
  d.setAttribute('data-theme', resolve());
  function onChange() { if (pref() === 'system') d.setAttribute('data-theme', resolve()); }
  if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);

  window.HoloTheme = {
    pref: pref,
    resolve: resolve,
    set: function (p) {
      try { localStorage.setItem(KEY, p); } catch (e) {}
      d.setAttribute('data-theme', resolve(p));
    }
  };

  /* ---- Cached admin theme overrides (colours + fonts) ---- */
  try {
    var css = localStorage.getItem('holo-theme-css');
    if (css) {
      var s = document.createElement('style');
      s.id = 'holo-theme';
      s.textContent = css;
      document.head.appendChild(s);
    }
    var fonts = JSON.parse(localStorage.getItem('holo-theme-fonts') || '[]');
    fonts.forEach(function (h) {
      var l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = h; l.setAttribute('data-holo-font', '');
      document.head.appendChild(l);
    });
  } catch (e) {}

  /* ---- Page curtain (first visit and page changes). The long brain intro is switched off here; its files stay in the repo for the future. ---- */
  try {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var coming = sessionStorage.getItem('holo-vt');
    var seen = sessionStorage.getItem('holo-seen');
    if (!reduce && (coming || !seen)) {
      d.classList.add('vt-in');
      setTimeout(function () { d.classList.remove('vt-in'); }, 4500);
    }
    sessionStorage.removeItem('holo-vt');
  } catch (e) {}
})();
