/* FAIB Abo – erweiterbare Zeitraum-Auswahl.
   Zeiträume kommen aus dem DOM: .seg button[data-period] + .per[data-period].
   Kauf-Key = <button.pbuy data-buy="<prod>">  +  "_" + aktiver Zeitraum  -> faibBuy().
   NEUER ZEITRAUM (z. B. 3 Monate, Lifetime) später:
     1) Preis-IDs in checkout.js ergänzen (z. B. state_3month, bundle_lifetime …)
     2) je Karte ein <span class="per" data-period="<neu>"> … </span> + ein .seg-Button
   -> Diese Datei bleibt unverändert. */
(function () {
  function initAbo(root) {
    var seg = root.querySelector('.seg');
    if (!seg) return;
    function apply(period) {
      root.querySelectorAll('.seg button[data-period]').forEach(function (b) {
        b.classList.toggle('on', b.dataset.period === period);
      });
      root.querySelectorAll('.per').forEach(function (el) {
        el.hidden = el.dataset.period !== period;
      });
      root.querySelectorAll('.pbuy').forEach(function (b) {
        b.onclick = function () { if (window.faibBuy) window.faibBuy(b.dataset.buy + '_' + period); };
      });
    }
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-period]');
      if (b) apply(b.dataset.period);
    });
    var on = seg.querySelector('button.on[data-period]') || seg.querySelector('button[data-period]');
    apply(on ? on.dataset.period : 'month');
  }
  function run() { document.querySelectorAll('.abo').forEach(initAbo); }
  if (document.readyState !== 'loading') run();
  else document.addEventListener('DOMContentLoaded', run);
})();
