// Cookie consent. Nothing from Google loads until the visitor accepts (LGPD).
// Visitors can change their choice at any time through the [data-consent-open] buttons.
(function () {
  var GTM = 'GTM-NT2C9924';
  var banner = document.getElementById('consent');
  var loaded = false;

  function read() { try { return localStorage.getItem('consent'); } catch (e) { return null; } }
  function write(value) { try { localStorage.setItem('consent', value); } catch (e) {} }

  // ad_personalization and analytics_storage stay denied even after Accept: the banner covers only ad measurement.
  function state(value) {
    return { ad_storage: value, ad_user_data: value, ad_personalization: 'denied', analytics_storage: 'denied' };
  }

  function loadTags() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', state('denied'));
    gtag('consent', 'update', state('granted'));
    dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
    document.head.appendChild(script);
  }

  // Google's first-party cookies (_ga, _gcl_au, ...) sit on this domain or its parent.
  function clearCookies() {
    var host = location.hostname;
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (!/^_g(a|cl|id|at)/.test(name)) return;
      ['', '; domain=' + host, '; domain=.' + host.replace(/^www\./, '')].forEach(function (domain) {
        document.cookie = name + '=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT' + domain;
      });
    });
  }

  function open(focus) {
    banner.hidden = false;
    document.body.style.paddingBottom = banner.offsetHeight + 32 + 'px';
    if (focus) banner.querySelector('button').focus();
  }
  function close() {
    banner.hidden = true;
    document.body.style.paddingBottom = '';
  }

  var saved = read();
  if (saved === 'granted') loadTags();
  else if (saved !== 'denied') open(false);

  banner.addEventListener('click', function (event) {
    var button = event.target.closest('[data-consent]');
    if (!button) return;
    var choice = button.getAttribute('data-consent');
    write(choice);
    close();
    if (choice === 'granted') return loadTags();
    clearCookies();
    // A loaded tag can't be unloaded: start the page again without it.
    if (loaded) location.reload();
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('[data-consent-open]')) return;
    event.preventDefault();
    open(true);
  });
})();
