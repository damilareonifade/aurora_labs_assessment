// Ported from the original site. Settings come from the page's #ah-config block.
(function () {
  const cfg = JSON.parse(document.getElementById('ah-config').textContent);


  (function () {
    var T = cfg.data, root = document.querySelector('.aps');
    if (!root) return;
    var q = function (s) { return root.querySelector(s); };
    var NS = 'http://www.w3.org/2000/svg';
    var LABEL = { available: 'Available', reserved: 'Reserved', sold: 'Sold' };
    // A floor can have its own plan and homes (Signature II's penthouse floor): data.floorPlans["4"].
    var fp = function (f) { return (T.floorPlans && T.floorPlans[f]) || T; };
    var units = [];
    T.floors.forEach(function (f) { (fp(f).positions || T.positions).forEach(function (p) {
      var no = '' + f + p.pos;
      units.push({ no: no, floor: f, type: p.type, points: p.points, status: T.status[no] || 'available', price: T.price[no] });
    }); });
    var filter = { type: 'all', available: false }, shown = T.views[0];
    var typeLine = function (u) { return T.types[u.type].position; }; // "Front" or "Rear" (owner, 4 Dec 2026)
    var kindLine = function (u) { var t = T.types[u.type]; return (t.kind ? t.kind + ' · ' : '') + t.position; };
    var matches = function (u) { return (filter.type === 'all' || typeLine(u) === filter.type) && (!filter.available || u.status === 'available'); };
    // Sheet text is shown as plain text, never as page code.
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var status = function (s) { return '<span class="aps-st aps-' + s + '">' + LABEL[s] + '</span>'; };

    function route() {
      var m = location.hash.match(/^#(floor|apt)=(\d+)$/);
      if (m && m[1] === 'apt') { var u = units.find(function (x) { return x.no === m[2]; }); if (u) return { view: 'apt', floor: u.floor, unit: u }; }
      if (m && m[1] === 'floor' && T.floors.indexOf(+m[2]) > -1) return { view: 'floor', floor: +m[2] };
      return { view: 'building' };
    }
    function poly(svg, points, cls, href) {
      var p = document.createElementNS(NS, 'polygon');
      p.setAttribute('points', points); p.setAttribute('class', cls);
      p.addEventListener('click', function () { location.hash = href; });
      svg.append(p); return p;
    }
    function label(svg, points, text) {
      var xy = points.split(' ').map(function (pt) { return pt.split(',').map(Number); });
      var t = document.createElementNS(NS, 'text');
      t.setAttribute('x', xy.reduce(function (s, a) { return s + a[0]; }, 0) / xy.length);
      t.setAttribute('y', xy.reduce(function (s, a) { return s + a[1]; }, 0) / xy.length);
      t.textContent = text; svg.append(t);
    }

    function render() {
      var r = route();
      var crumbs = ['<a href="#">Building</a>'];
      if (r.view !== 'building') crumbs.push('<a href="#floor=' + r.floor + '">Floor ' + r.floor + '</a>');
      if (r.unit) crumbs.push('<span>Apartment ' + r.unit.no + '</span>');
      q('.aps-crumbs').innerHTML = crumbs.join('<span aria-hidden="true">·</span>');

      q('.aps-building').hidden = q('.aps-views').hidden = r.view !== 'building';
      q('.aps-plan').hidden = r.view === 'building';
      var hot = r.view === 'building' ? q('.aps-building .aps-hot') : q('.aps-plan .aps-hot');
      hot.innerHTML = '';
      var tip = q('.aps-tip'); tip.hidden = true;
      if (r.view === 'building') {
        var img = q('.aps-building img');
        if (img.src.indexOf(shown.img) < 0) { img.src = T.img + shown.img + '-1600.webp'; img.width = shown.w * 2; img.height = shown.h * 2; img.alt = shown.alt; }
        hot.setAttribute('viewBox', '0 0 ' + shown.w + ' ' + shown.h);
        q('.aps-views').innerHTML = T.views.map(function (v) { return '<button type="button" aria-pressed="' + (v === shown) + '">' + v.name + '</button>'; }).join('');
        q('.aps-views').querySelectorAll('button').forEach(function (b, i) { b.onclick = function () { shown = T.views[i]; render(); }; });
        units.filter(function (u) { return shown.areas[u.no]; }).forEach(function (u) {
          var p = poly(hot, shown.areas[u.no], ['aps-unit', 'aps-' + u.status, matches(u) ? '' : 'dim'].join(' '), '#apt=' + u.no);
          p.onmouseenter = function () { tip.hidden = false; tip.textContent = 'Apartment ' + u.no + ' · ' + kindLine(u) + ' · ' + LABEL[u.status]; };
          p.onmouseleave = function () { tip.hidden = true; };
        });
      } else {
        var pl = fp(r.floor), pimg = q('.aps-plan img');
        if (pimg.src.indexOf(pl.plan + '-') < 0) { pimg.src = T.img + pl.plan + '-1600.webp'; pimg.width = pl.planSize[0]; pimg.height = pl.planSize[1]; pimg.alt = pl.planAlt; }
        hot.setAttribute('viewBox', '0 0 ' + pl.planSize[0] + ' ' + pl.planSize[1]);
        q('.aps-plan').style.setProperty('--ar', pl.planSize[0] / pl.planSize[1]);
        units.filter(function (u) { return u.floor === r.floor; }).forEach(function (u) {
          poly(hot, u.points, ['aps-unit', 'aps-' + u.status, matches(u) ? '' : 'dim', r.unit && r.unit.no === u.no ? 'sel' : ''].join(' '), '#apt=' + u.no);
          label(hot, u.points, u.no);
        });
      }

      var draft = T.draft ? '<p class="aps-draft">' + T.draftNote + '</p>' : '';
      var filters = '<div class="aps-filters"><div class="aps-seg" role="group" aria-label="Apartment type">' +
        [['all', 'All'], ['Front', 'Front'], ['Rear', 'Rear']].map(function (x) { return '<button type="button" data-type="' + x[0] + '" aria-pressed="' + (filter.type === x[0]) + '">' + x[1] + '</button>'; }).join('') +
        '</div><label class="aps-check"><input type="checkbox" ' + (filter.available ? 'checked' : '') + '> Available only</label></div>';
      var html;
      if (r.view === 'building') {
        html = '<h3 class="display">Find your apartment</h3><p class="soft">' + T.intro + '</p>' + draft + filters +
          '<ul class="aps-rows">' + T.floors.map(function (f) {
            var on = units.filter(function (u) { return u.floor === f; }), m = on.filter(matches).length, free = on.filter(function (u) { return u.status === 'available'; }).length;
            return '<li><a href="#floor=' + f + '" class="' + (m ? '' : 'dim') + '"><span><strong>Floor ' + f + '</strong><small>' + (fp(f).label || 'Front and rear') + '</small></span><span class="aps-right">' + free + ' of ' + on.length + ' available</span></a></li>';
          }).join('') + '</ul>';
      } else if (r.view === 'floor') {
        html = '<a class="aps-back" href="#">← Building</a><h3 class="display">Floor ' + r.floor + '</h3><p class="soft">' + (fp(r.floor).note || 'Four apartments.') + ' Pick one on the plan or below.</p>' + draft + filters +
          '<ul class="aps-rows">' + units.filter(function (u) { return u.floor === r.floor; }).map(function (u) {
            return '<li><a href="#apt=' + u.no + '" class="' + (matches(u) ? '' : 'dim') + '"><span><strong>Apartment ' + u.no + '</strong><small>' + kindLine(u) + '</small></span><span class="aps-right">' + status(u.status) + '</span></a></li>';
          }).join('') + '</ul>';
      } else {
        var u = r.unit;
        var msg = 'Hello Aurora Hills, I am interested in ' + cfg.name + ', apartment ' + u.no + ' (floor ' + u.floor + ', ' + kindLine(u).toLowerCase().replace(' · ', ', ') + '). What is the price?';
        html = '<a class="aps-back" href="#floor=' + u.floor + '">← Floor ' + u.floor + '</a>' +
          '<div class="aps-title"><h3 class="display">Apartment ' + u.no + '</h3>' + status(u.status) + '</div>' +
          '<p class="soft">' + (T.types[u.type].beds || 3) + ' bedrooms · ' + kindLine(u) + '</p>' + draft +
          '<table class="aps-spec"><tbody><tr><th scope="row">Floor</th><td>' + u.floor + '</td></tr><tr><th scope="row">Layout</th><td>' + kindLine(u) + '</td></tr>' +
          T.types[u.type].rooms.map(function (x) { return '<tr><th scope="row">' + x[0] + '</th><td>' + x[1] + '</td></tr>'; }).join('') +
          (u.price ? '<tr><th scope="row">Price</th><td>' + esc(u.price) + '</td></tr>' : '') + '</tbody></table>' +
          '<div class="aps-actions"><a class="btn" href="#chat" data-chat="' + esc(msg) + '">Ask about apartment ' + u.no + '</a><button type="button" class="link aps-share">Share this home</button></div>';
      }
      var panel = q('.aps-panel');
      panel.innerHTML = html;
      panel.querySelectorAll('[data-type]').forEach(function (b) { b.onclick = function () { filter.type = b.dataset.type; render(); }; });
      var cb = panel.querySelector('.aps-check input');
      if (cb) cb.onchange = function () { filter.available = cb.checked; render(); };
      var share = panel.querySelector('.aps-share');
      if (share) share.onclick = function () {
        var url = location.href;
        if (navigator.share) { navigator.share({ title: cfg.name + ', apartment ' + r.unit.no, url: url }).catch(function () {}); }
        else if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { share.textContent = 'Link copied'; }); }
      };
    }
    addEventListener('hashchange', function () {
      if (!/^#(floor|apt)=|^#?$/.test(location.hash)) return;
      render();
      if (location.hash && innerWidth < 900) q('.aps-stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    render();
    console.assert(units.length === T.floors.reduce(function (n, f) { return n + (fp(f).positions || T.positions).length; }, 0), 'one unit per floor and position');
    // Same reader as src/lib/site.ts csv(). Google caches the sheet for about 5 minutes.
    if (cfg.live) fetch(cfg.live).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var rows = t.trim().split(/\r?\n/).map(function (l) { return Array.from(l.matchAll(/(?:^|,)("(?:[^"]|"")*"|[^,]*)/g)).map(function (m) { return m[1].replace(/^"|"$/g, '').replace(/""/g, '"').trim(); }); });
      var h = rows.shift() || [], ai = h.indexOf('Apartment'), si = h.indexOf('Status'), pi = h.indexOf('Price');
      if (ai < 0 || si < 0) return;
      rows.forEach(function (c) {
        var u = units.find(function (x) { return x.no === c[ai]; }), s = (c[si] || '').toLowerCase();
        if (!u) return;
        if (LABEL[s]) u.status = s;
        if (pi > -1 && c[pi]) u.price = c[pi].replace(/\.00$/, '');
      });
      render();
    }).catch(function () {});
  })();
})();
