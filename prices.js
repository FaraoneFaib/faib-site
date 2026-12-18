/* FAIB – Live-Preise aus Paddle.
   Jede Preis-Stelle im HTML bekommt  data-faib-price="<key>"  (z. B. "delta_month").
   Dieses Skript holt die echten, lokalisierten Preise per Paddle.PricePreview und
   trägt sie überall ein. Preis ändern = NUR in Paddle. Keine HTML-Pflege mehr.
   Fällt Paddle aus, bleibt der im HTML hinterlegte Fallback-Text stehen. */
(function () {
  function run() {
    var els = document.querySelectorAll('[data-faib-price]');
    if (!els.length) return;
    if (typeof Paddle === 'undefined' || !window.FAIB_PRICE_IDS) return false;
    var ids = window.FAIB_PRICE_IDS;
    var items = [], seen = {};
    els.forEach(function (el) {
      var pid = ids[el.getAttribute('data-faib-price')];
      if (pid && !seen[pid]) { seen[pid] = 1; items.push({ priceId: pid, quantity: 1 }); }
    });
    if (!items.length) return true;
    Paddle.PricePreview({ items: items }).then(function (res) {
      var map = {};
      ((res && res.data && res.data.details && res.data.details.lineItems) || []).forEach(function (li) {
        var ft = li.formattedTotals || {};
        map[li.price.id] = ft.total || ft.subtotal;
      });
      els.forEach(function (el) {
        var pid = ids[el.getAttribute('data-faib-price')];
        if (pid && map[pid]) el.textContent = map[pid];
      });
    }).catch(function (e) { console.warn('FAIB PricePreview:', e); });
    return true;
  }
  // auf Paddle warten (checkout.js initialisiert und feuert faib:paddle-ready)
  var tries = 0;
  function tryRun() {
    if (run() !== false) return;
    if (tries++ < 40) setTimeout(tryRun, 250);
  }
  window.addEventListener('faib:paddle-ready', tryRun);
  if (document.readyState !== 'loading') tryRun();
  else document.addEventListener('DOMContentLoaded', tryRun);
})();
