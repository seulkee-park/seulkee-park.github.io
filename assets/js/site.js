(function () {
  // ----- Publication filters + search -----
  var list = document.getElementById('journal-list');
  if (list) {
    var pubs = Array.prototype.slice.call(list.querySelectorAll('.pub'));
    var groups = Array.prototype.slice.call(list.querySelectorAll('.year-group'));
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.filter'));
    var search = document.getElementById('pub-search');
    var count = document.getElementById('pub-count');
    var none = document.querySelector('#publications .no-results');
    var topic = 'all';

    function apply() {
      var q = (search && search.value || '').trim().toLowerCase();
      var shown = 0;
      pubs.forEach(function (p) {
        var topics = ' ' + (p.getAttribute('data-topics') || '') + ' ';
        var okTopic = topic === 'all' || topics.indexOf(' ' + topic + ' ') > -1;
        var okText = !q || p.textContent.toLowerCase().indexOf(q) > -1;
        var show = okTopic && okText;
        p.style.display = show ? '' : 'none';
        if (show) shown++;
      });
      groups.forEach(function (g) {
        var any = Array.prototype.some.call(g.querySelectorAll('.pub'), function (p) { return p.style.display !== 'none'; });
        g.style.display = any ? '' : 'none';
      });
      if (count) count.textContent = shown + ' of ' + pubs.length + ' articles';
      if (none) none.hidden = shown !== 0;
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
        topic = b.getAttribute('data-filter');
        apply();
      });
    });
    if (search) search.addEventListener('input', apply);
    apply();
  }

  // ----- Presentations: show first N, then "Show all" -----
  var talks = document.querySelector('.talks');
  var btn = document.querySelector('.show-all');
  if (talks && btn) {
    var n = parseInt(talks.getAttribute('data-show-first'), 10);
    var items = talks.querySelectorAll('.talk');
    if (n && items.length > n) {
      for (var i = n; i < items.length; i++) items[i].classList.add('is-hidden');
      Array.prototype.forEach.call(talks.querySelectorAll('.year-group'), function (g) {
        if (!g.querySelector('.talk:not(.is-hidden)')) g.classList.add('is-hidden');
      });
      talks.classList.add('is-collapsed');
      btn.hidden = false;
      btn.addEventListener('click', function () {
        var collapsed = talks.classList.toggle('is-collapsed');
        btn.classList.toggle('is-open', !collapsed);
        btn.firstChild.nodeValue = collapsed ? 'Show all presentations ' : 'Show fewer ';
      });
    }
  }

  // ----- Highlight current section in the side navigation -----
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
  if ('IntersectionObserver' in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (a) { a.classList.remove('is-current'); });
          map[e.target.id].classList.add('is-current');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }
})();
