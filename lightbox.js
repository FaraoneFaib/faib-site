/* FAIB – einfache Lightbox: Klick auf ein Inhaltsbild zeigt es groß, Text darunter. Klick/Esc schließt. */
(function () {
  var ov = document.createElement('div');
  ov.className = 'lb';
  ov.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>';
  ov.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  function open(src, cap) {
    var img = ov.querySelector('img'), fc = ov.querySelector('figcaption');
    img.src = src; fc.textContent = cap || ''; fc.style.display = cap ? 'block' : 'none';
    ov.classList.add('on'); document.body.style.overflow = 'hidden';
  }
  function close() { ov.classList.remove('on'); document.body.style.overflow = ''; }
  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(ov);
    var imgs = document.querySelectorAll('main img');
    imgs.forEach(function (im) {
      if (im.naturalWidth && im.naturalWidth < 80) return;         // Mini-Icons auslassen
      im.style.cursor = 'zoom-in';
      im.addEventListener('click', function () {
        var cap = '';
        var fig = im.closest('figure');
        if (fig) { var c = fig.querySelector('figcaption'); if (c) cap = c.textContent; }
        if (!cap) cap = im.getAttribute('alt') || '';
        open(im.currentSrc || im.src, cap);
      });
    });
  });
})();
