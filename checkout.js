/* FAIB Checkout – Paddle.
   >>> ZUM GO-LIVE NUR DIESEN BLOCK UMSTELLEN: PADDLE_ENV, PADDLE_TOKEN, Price-IDs. <<< */
(function () {
  var PADDLE_ENV   = 'sandbox';                            // Go-Live: 'production'
  var PADDLE_TOKEN = 'test_b5b5554d33260363bf6089d1ff5';   // Go-Live: live_...
  var FAIB_PRICES = {
    state_month:  'pri_01m9x39cww2cdxs3r3hqyd0x57',
    state_year:   'pri_01m9x3a0t6beatf2j4epsdgt2w',
    delta_month:  'pri_01m9x36hxagz246wveht10e7ct',
    delta_year:   'pri_01m9x37nncm8g4cthk5z57kkwz',
    memory_month: 'pri_01m9x34gz2ne89tdk2xwf3w7fr',
    memory_year:  'pri_01m9x32yq6eeq87cc32na5b27g',
    correlation_month: 'pri_REPLACE_correlation_month',   // TODO: in Paddle anlegen + echte Price-ID eintragen
    correlation_year:  'pri_REPLACE_correlation_year',    // TODO: in Paddle anlegen + echte Price-ID eintragen
    bundle_month: 'pri_01m9x2wpbeypkd6wvh5ez578xs',
    bundle_year:  'pri_01m9x2z5r2199dhm8zx7vdjhgd'
  };
  if (typeof Paddle === 'undefined') { console.error('Paddle.js nicht geladen'); return; }
  if (PADDLE_ENV === 'sandbox') Paddle.Environment.set('sandbox');
  Paddle.Initialize({ token: PADDLE_TOKEN });
  window.faibBuy = function (key) {
    var id = FAIB_PRICES[key];
    if (id) Paddle.Checkout.open({ items: [{ priceId: id, quantity: 1 }] });
  };
})();
