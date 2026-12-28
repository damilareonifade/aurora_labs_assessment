// Behaviour shared by the public pages. Every block is a no-op when its element is absent.

  // Phone menu.
  (function () {
    var b = document.querySelector('.menu-btn'), n = document.getElementById('nav');
    if (!b || !n) return;
    b.addEventListener('click', function () {
      var open = n.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    });
  })();

  // Cookie choice. Defaults are set in <head>; this records the answer.
  (function () {
    var cc = document.getElementById('cc');
    if (!cc) return;
    function apply(v) {
      var g = v === 'granted' ? 'granted' : 'denied';
      if (typeof gtag === 'function') gtag('consent', 'update', { ad_storage: g, ad_user_data: g, ad_personalization: g, analytics_storage: g });
      if (typeof fbq === 'function') fbq('consent', v === 'granted' ? 'grant' : 'revoke');
      window.ahConsent = v;
      try { localStorage.setItem('ah_consent', JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
      cc.hidden = true;
    }
    cc.addEventListener('click', function (e) { var b = e.target.closest('[data-cc]'); if (b) apply(b.getAttribute('data-cc')); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-cc-open]')) return;
      cc.hidden = false; cc.querySelector('[data-cc]').focus();
    });
    // The privacy page loads no tracking tags, so read the saved choice here too.
    if (window.ahConsent === undefined) {
      try { var c = JSON.parse(localStorage.getItem('ah_consent')); window.ahConsent = c && Date.now() - c.t < 365 * 864e5 ? c.v : null; } catch (e) { window.ahConsent = null; }
    }
    if (!window.ahConsent) cc.hidden = false;
  })();

  // Slow crossfade for the hero renders.
  // Off under reduced motion and while the tab is hidden.
  (function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('[data-fade]').forEach(function (box) {
      var imgs = box.querySelectorAll('img'), i = 0;
      if (imgs.length < 2) return;
      setInterval(function () {
        if (document.hidden) return;
        imgs[i].classList.remove('on'); i = (i + 1) % imgs.length; imgs[i].classList.add('on');
      }, 6000);
    });
  })();

  (function () {
    var root = document.querySelector('.smap'); if (!root) return;
    function pick(id) {
      root.querySelectorAll('[data-pin]').forEach(function (p) { p.classList.toggle('on', p.dataset.pin === id); });
      root.querySelectorAll('[data-card]').forEach(function (c) { c.hidden = c.dataset.card !== id; });
    }
    root.querySelectorAll('[data-pin]').forEach(function (p) {
      p.addEventListener('click', function () { pick(p.dataset.pin); });
      p.addEventListener('mouseenter', function () { pick(p.dataset.pin); });
      p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(p.dataset.pin); } });
    });
  })();

  // Share this home: the phone's share sheet, or copy the link.
  document.querySelectorAll('[data-share]').forEach(function (b) {
    b.addEventListener('click', function () {
      var url = location.href.split('#')[0];
      if (navigator.share) navigator.share({ title: b.dataset.share, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { b.textContent = 'Link copied'; });
    });
  });
