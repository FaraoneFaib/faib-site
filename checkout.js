/* FAIB Checkout – Paddle.
   >>> GO-LIVE: NUR DIESE EINE ZEILE auf 'production' stellen, sobald die Paddle-
       Konto-Verifizierung freigegeben ist UND die Domain in Paddle freigegeben wurde. <<< */
(function () {
  var PADDLE_ENV = 'production';          // 'sandbox'  oder  'production'

  var CFG = {
    sandbox: {
      token: 'test_b5b5554d33260363bf6089d1ff5',
      prices: {
        state_month:       'pri_01m9x39cww2cdxs3r3hqyd0x57',
        state_year:        'pri_01m9x3a0t6beatf2j4epsdgt2w',
        memory_month:      'pri_01m9x34gz2ne89tdk2xwf3w7fr',
        memory_year:       'pri_01m9x32yq6eeq87cc32na5b27g',
        delta_month:       'pri_01m9x36hxagz246wveht10e7ct',
        delta_year:        'pri_01m9x37nncm8g4cthk5z57kkwz',
        correlation_month: 'pri_01ma5chvv7c0k3jy3wndz51mrw',
        correlation_year:  'pri_01ma5chvxdcck8sqsjrfmds9h1',
        bundle_month:      'pri_01m9x2wpbeypkd6wvh5ez578xs',
        bundle_year:       'pri_01m9x2z5r2199dhm8zx7vdjhgd'
      }
    },
    production: {
      token: 'live_5cfe17087e896b10134ce81f661',
      prices: {
        state_month:       'pri_01ma5d9t1pdcwcyf5nj1vcfkpf',
        state_year:        'pri_01ma5d9t52s1wnw6g6c0f4q4nh',
        memory_month:      'pri_01ma5d9tcqf3m4tk53p2yh01ed',
        memory_year:       'pri_01ma5d9tfp21e4181gyrnsc9yf',
        delta_month:       'pri_01ma5d9tqnxvqm9tvebfwmkhas',
        delta_year:        'pri_01ma5d9ttf885d38w12zqv3n79',
        correlation_month: 'pri_01ma5d9v2170kbzj1z6zkwyedb',
        correlation_year:  'pri_01ma5d9v4t5tf2pwtj2g3hkq1x',
        bundle_month:      'pri_01ma5d9vdghx5g02w787p23nev',
        bundle_year:       'pri_01ma5d9vgvsbadhd28brx39zsc'
      }
    }
  };

  var active = CFG[PADDLE_ENV] || CFG.sandbox;
  window.FAIB_ENV = PADDLE_ENV;
  window.FAIB_PRICE_IDS = active.prices;   // key -> priceId, von prices.js genutzt
  if (typeof Paddle === 'undefined') { console.error('Paddle.js nicht geladen'); return; }
  if (PADDLE_ENV === 'sandbox') Paddle.Environment.set('sandbox');
  Paddle.Initialize({ token: active.token });
  window.faibBuy = function (key) {
    var id = active.prices[key];
    if (id) Paddle.Checkout.open({ items: [{ priceId: id, quantity: 1 }] });
  };
  window.dispatchEvent(new Event('faib:paddle-ready'));
})();
