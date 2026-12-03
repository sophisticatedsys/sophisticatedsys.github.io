// Remembers the language the visitor picked, so the redirect in <head> of the
// English page stops sending Portuguese-language browsers to /pt-br/.
document.addEventListener('click', function (event) {
  var link = event.target.closest('[data-lang]');
  if (!link) return;
  try { localStorage.setItem('lang', link.getAttribute('data-lang')); } catch (e) {}
});
