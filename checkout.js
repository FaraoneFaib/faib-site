/* FAIB Checkout – Paddle.
   >>> GO-LIVE: NUR DIESE EINE ZEILE auf 'production' stellen. <<<
   Gründer-Aktion: bis FOUNDER_UNTIL gelten automatisch die *_founder-Preise,
   danach automatisch die Normalpreise. Lifetime hat keinen Gründerpreis
   (ist selbst das Gründer-Angebot, Stückzahl in Paddle manuell deckeln). */
(function () {
  var PADDLE_ENV = 'production';                 // 'sandbox' oder 'production'
  var FOUNDER_UNTIL = '2027-02-15T23:59:59+01:00'; // Ende Gründer-Fenster (8 Wochen)

  var CFG = {
    sandbox: {
      token: 'test_b5b5554d33260363bf6089d1ff5',
      prices: {
        state_month:'pri_01m9x39cww2cdxs3r3hqyd0x57', state_year:'pri_01m9x3a0t6beatf2j4epsdgt2w',
        memory_month:'pri_01m9x34gz2ne89tdk2xwf3w7fr', memory_year:'pri_01m9x32yq6eeq87cc32na5b27g',
        delta_month:'pri_01m9x36hxagz246wveht10e7ct', delta_year:'pri_01m9x37nncm8g4cthk5z57kkwz',
        correlation_month:'pri_01ma5chvv7c0k3jy3wndz51mrw', correlation_year:'pri_01ma5chvxdcck8sqsjrfmds9h1',
        bundle_month:'pri_01m9x2wpbeypkd6wvh5ez578xs', bundle_year:'pri_01m9x2z5r2199dhm8zx7vdjhgd'
      }
    },
    production: {
      token: 'live_5cfe17087e896b10134ce81f661',
      prices: {
        /* ---- FAIB Fractal State ---- */
        state_month:          'pri_01ma5d9t1pdcwcyf5nj1vcfkpf',
        state_3month:         'pri_01mac3tx8wptzqcv3kgzmtjr6y',
        state_year:           'pri_01mac3txc9pk3p1p1xgt2hbewg',
        state_lifetime:       'pri_01mac3txfqemk6swy36arhx9jw',
        state_month_founder:  'pri_01mac3txjwa7st3a2gwtdyd320',
        state_3month_founder: 'pri_01mac3txnwr47fszj7wkpez7tp',
        state_year_founder:   'pri_01mac3txs1vpcwrwfeep5j6dyt',
        /* ---- FAIB Memory Lines & Zones ---- */
        memory_month:          'pri_01mac3txw5bnvffc915wysjxpk',
        memory_3month:         'pri_01mac3txyxzwpb1fk3c62vqaev',
        memory_year:           'pri_01mac3ty1tdp72j81qjkcm63kg',
        memory_lifetime:       'pri_01mac3ty4mjdsb51mm7mt9pvyb',
        memory_month_founder:  'pri_01mac3ty7rv0p1f9mxgfw5msry',
        memory_3month_founder: 'pri_01mac3tyb5yw7817mbwk4jaz3m',
        memory_year_founder:   'pri_01mac3tye7b34xyxzb1kacjg13',
        /* ---- FAIB Delta Fractal ---- */
        delta_month:          'pri_01ma5d9tqnxvqm9tvebfwmkhas',
        delta_3month:         'pri_01mac3tyh2tefvyvvq0m8z6gse',
        delta_year:           'pri_01mac3tynqe54tew4xm4qwrxsm',
        delta_lifetime:       'pri_01mac3tys5gzksr976nwnwhndj',
        delta_month_founder:  'pri_01mac3tyw0rqaakrwfcmt9nqra',
        delta_3month_founder: 'pri_01mac3tyyg09t17gbknwejz6hw',
        delta_year_founder:   'pri_01mac3tz1b2bj3j10tnq8c0ch7',
        /* ---- FAIB Correlation ---- */
        correlation_month:          'pri_01ma5d9v2170kbzj1z6zkwyedb',
        correlation_3month:         'pri_01mac3tz498hpah5qkahb77hjz',
        correlation_year:           'pri_01mac3tz7fpq0d5a92nv55pmqg',
        correlation_lifetime:       'pri_01mac3tza45g74paz0j48mqtvc',
        correlation_month_founder:  'pri_01mac3tzctqdtahqptyv5aha61',
        correlation_3month_founder: 'pri_01mac3tzfnb9tqcytt55qzjp5b',
        correlation_year_founder:   'pri_01mac3tzjhf34ta8n3ff2k4dj7',
        /* ---- FAIB Series Bundle ---- */
        bundle_month:          'pri_01mac3vqgmy792he8f7g585tak',
        bundle_3month:         'pri_01mac3vqm2tejgy0nbabzme0j6',
        bundle_year:           'pri_01mac3vqptghtd743g7gydv8qb',
        bundle_lifetime:       'pri_01mac3vqsqg5gqy8mv9j61qmj0',
        bundle_month_founder:  'pri_01mac3vqwsaw5c7fs9mjt5jrdp',
        bundle_3month_founder: 'pri_01mac3vqztbf6t8p8vvapdb92q',
        bundle_year_founder:   'pri_01mac3vr2rxgyrj74zxg8j7nnt'
      }
    }
  };

  var active = CFG[PADDLE_ENV] || CFG.sandbox;
  var founderActive = Date.now() < Date.parse(FOUNDER_UNTIL);

  window.FAIB_ENV            = PADDLE_ENV;
  window.FAIB_PRICE_IDS      = active.prices;      // key -> priceId (prices.js)
  window.FAIB_FOUNDER_ACTIVE = founderActive;
  window.FAIB_FOUNDER_UNTIL  = FOUNDER_UNTIL;

  // Gründer-Weiche: solange aktiv und ein *_founder existiert -> dieser Preis
  function effKey(key){
    if (founderActive && active.prices[key + '_founder']) return key + '_founder';
    return key;
  }
  window.FAIB_EFF_KEY = effKey;

  // Body-Klasse für die Gründer-Darstellung (Strikethrough etc.)
  if (founderActive) {
    var mark = function(){ (document.body || document.documentElement).classList.add('founder-on'); };
    if (document.readyState !== 'loading') mark();
    else document.addEventListener('DOMContentLoaded', mark);
  }

  if (typeof Paddle === 'undefined') { console.error('Paddle.js nicht geladen'); return; }
  if (PADDLE_ENV === 'sandbox') Paddle.Environment.set('sandbox');
  Paddle.Initialize({ token: active.token });

  window.faibBuy = function (key) {
    var id = active.prices[effKey(key)];
    if (id) Paddle.Checkout.open({ items: [{ priceId: id, quantity: 1 }] });
  };
  window.dispatchEvent(new Event('faib:paddle-ready'));
})();
