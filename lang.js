// Russian or English: ?lang= in the link, then the visitor's own pick, then the device language
// (the same languages the game shows in Russian).
(function () {
  var RU = ['ru', 'be', 'kk', 'ky', 'tg', 'uz'];
  function pick() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ru' || q === 'en') return q;
    try { var s = localStorage.getItem('lang'); if (s === 'ru' || s === 'en') return s; } catch (e) {}
    var first = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return RU.indexOf(first.slice(0, 2).toLowerCase()) >= 0 ? 'ru' : 'en';
  }
  function apply(l) {
    var h = document.documentElement;
    h.lang = l;
    h.setAttribute('data-lang', l);
    var t = h.getAttribute('data-title-' + l);
    if (t) document.title = t;
  }
  apply(pick());
  window.setLang = function (l) {
    try { localStorage.setItem('lang', l); } catch (e) {}
    apply(l);
  };
})();
