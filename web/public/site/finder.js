// Ported from the original site. Settings come from the page's #ah-config block.
(function () {
  const { options } = JSON.parse(document.getElementById('ah-config').textContent);


  (function () {
    var f = document.getElementById('finder'), m = document.getElementById('matches');
    var send = document.getElementById('fd-send'), out = document.getElementById('fd-msg'), img = document.getElementById('fd-img');
    var label = { apartment: 'an apartment', penthouse: 'a penthouse', terrace: 'a terrace' };
    var chosen = null;
    function money(p) { return p >= 1000 ? '₦' + (p / 1000) + 'bn' : '₦' + p + 'm'; }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function run() {
      var type = f.type.value, budget = +f.budget.value, ready = +f.ready.value;
      var hits = options.filter(function (o) { return o.type === type && o.price && o.price <= budget && o.year <= ready; });
      if (!hits.some(function (h) { return chosen && h.id === chosen.id && h.type === chosen.type; })) chosen = hits[0] || null;
      m.innerHTML = hits.length ? hits.map(function (o, i) {
        return '<button type="button" class="match" data-i="' + i + '" aria-pressed="' + (o === chosen) + '"><img src="' + esc(o.img) + '" alt="" width="96" height="72"><span><b>' + esc(o.name) + '</b><small>' + esc(o.street) + ' · ' + o.year + ' · <span>from ' + money(o.price) + '</span></small></span><span class="status few">' + esc(o.available) + '</span></button>';
      }).join('') : '<p class="none">Nothing matches all three yet. Send the message anyway and our team will tell you what is coming.</p>';
      m.querySelectorAll('.match').forEach(function (b) {
        b.addEventListener('click', function () { chosen = hits[+b.dataset.i]; run(); });
      });
      write(type, budget, ready);
    }
    function write(type, budget, ready) {
      var when = f.querySelector('input[name=ready]:checked').dataset.label;
      var bud = f.querySelector('input[name=budget]:checked').dataset.label;
      var text = "Hello Aurora Hills, I'm looking for " + label[type] + ', budget ' + bud + ', ready ' + when + '.' +
        (chosen ? " I'd like details on " + chosen.name + '.' : '');
      out.textContent = text;
      send.dataset.chat = text;
      send.closest('form').setAttribute('data-development', chosen ? chosen.name : 'General enquiry');
      if (chosen) img.src = chosen.img;
    }
    f.addEventListener('change', run);
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    run();
  })();
})();
