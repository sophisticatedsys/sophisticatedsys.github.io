// Plays the example workflow one step at a time while it is on screen.
// Without JS, or with reduced motion, every step stays lit.
(function () {
  var flow = document.querySelector('[data-flow]');
  if (!flow || !window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var parts = flow.querySelectorAll('[data-step]');
  var caption = flow.querySelector('.flow-caption');
  var button = flow.querySelector('.flow-toggle');
  var last = 6, step = 0, timer = null, visible = false, paused = false;

  function show(n) {
    parts.forEach(function (part) {
      var s = +part.getAttribute('data-step');
      part.classList.toggle('on', s <= n);
      if (s === n && part.hasAttribute('data-caption')) caption.textContent = part.getAttribute('data-caption');
    });
    if (n === 0) caption.textContent = '';
  }
  function tick() {
    step = step >= last ? 0 : step + 1;
    show(step);
    // Hold the finished document on screen before starting over.
    timer = setTimeout(tick, step === last ? 6000 : step === 0 ? 600 : 2600);
  }
  function update() {
    clearTimeout(timer);
    timer = null;
    if (visible && !paused) timer = setTimeout(tick, 400);
  }

  flow.classList.add('is-animated');
  show(0);
  button.hidden = false;
  button.addEventListener('click', function () {
    paused = !paused;
    button.textContent = button.getAttribute(paused ? 'data-play' : 'data-pause');
    flow.classList.toggle('is-paused', paused);
    update();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
      update();
    }, { threshold: 0.15 }).observe(flow);
  } else {
    visible = true;
    update();
  }
})();
