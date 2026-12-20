/* FAIB shared-partial include.
   Usage: <div data-include="testbox" id="test"></div>
   Loads /partials/<name>-<lang>.html (lang from <html lang>) and injects it.
   Works on the live site (same-origin fetch); not via local file:// preview. */
(function () {
  var lang = (document.documentElement.getAttribute('lang') || 'de').slice(0, 2).toLowerCase();
  if (lang !== 'de' && lang !== 'en') lang = 'de';
  document.querySelectorAll('[data-include]').forEach(function (el) {
    var name = el.getAttribute('data-include');
    fetch('/partials/' + name + '-' + lang + '.html')
      .then(function (r) { if (!r.ok) throw r.status; return r.text(); })
      .then(function (html) { el.innerHTML = html; })
      .catch(function (e) { console.warn('[include] ' + name + ' (' + lang + ') failed:', e); });
  });
})();
