/* FAIB – Live-Preise aus Paddle.
   data-faib-price="<key>"      -> effektiver Preis (Gründer-aware über FAIB_EFF_KEY)
   data-faib-price-raw="<key>"  -> IMMER Normalpreis (für den durchgestrichenen "statt"-Preis)
   Preis ändern = NUR in Paddle. Fällt Paddle aus, bleibt der HTML-Fallback stehen. */
(function () {
  function resolve(el, ids, eff) {
    var raw = el.getAttribute('data-faib-price-raw');
    if (raw != null) return ids[raw];
    var k = el.getAttribute('data-faib-price');
    return ids[eff ? eff(k) : k];
  }
  function run() {
    var els = document.querySelectorAll('[data-faib-price],[data-faib-price-raw]');
    if (!els.length) return;
    if (typeof Paddle === 'undefined' || !window.FAIB_PRICE_IDS) return false;
    var ids = window.FAIB_PRICE_IDS, eff = window.FAIB_EFF_KEY;
    var items = [], seen = {};
    els.forEach(function (el) {
      var pid = resolve(el, ids, eff);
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
        var pid = resolve(el, ids, eff);
        if (pid && map[pid]) el.textContent = map[pid];
      });
    }).catch(function (e) { console.warn('FAIB PricePreview:', e); });
    return true;
  }
  var tries = 0;
  function tryRun(){ if (run() !== false) return; if (tries++ < 40) setTimeout(tryRun, 250); }
  window.addEventListener('faib:paddle-ready', tryRun);
  if (document.readyState !== 'loading') tryRun();
  else document.addEventListener('DOMContentLoaded', tryRun);
})();
