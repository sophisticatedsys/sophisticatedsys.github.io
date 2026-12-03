// Contact form: sends the fields to a Google Apps Script, which emails them to us.
// This script sends nothing before the visitor submits the form, and it sends no cookies.
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbw1Sas2pvi13nBgUmFTqn0sR6In13KGjlqfXgWAMrA8Mo69BuzhciUD_3CgWzOOQbhthQ/exec';
  var form = document.getElementById('contact-form');
  // Without an endpoint, or in a browser too old for it, the form stays hidden and the email link remains.
  if (!form || !ENDPOINT || !window.fetch || !window.AbortController || !window.URLSearchParams) return;
  var status = form.querySelector('[role="status"]');
  var opened = performance.now();
  var sending = false;

  form.hidden = false;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (sending) return;
    sending = true;
    status.textContent = status.dataset.sending;

    var body = new URLSearchParams(new FormData(form));
    body.set('elapsed', Math.round(performance.now() - opened));
    body.set('lang', document.documentElement.lang);
    var abort = new AbortController();
    var timer = setTimeout(function () { abort.abort(); }, 30000);

    fetch(ENDPOINT, {
      method: 'POST', body: body, credentials: 'omit', referrerPolicy: 'no-referrer', signal: abort.signal
    })
      .then(function (response) { return response.json(); })
      .then(function (result) {
        if (!result.ok) throw new Error();
        form.reset();
        status.textContent = status.dataset.ok;
      })
      .catch(function () { status.textContent = status.dataset.error; })
      .then(function () { clearTimeout(timer); sending = false; });
  });
})();
