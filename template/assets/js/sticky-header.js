(function () {
  'use strict';

  var header = document.querySelector('[data-site-header]');
  if (!header) return;

  var space = header.parentElement;
  var hero = header.closest('.hero-zero');
  var desktop = window.matchMedia('(min-width: 992px)');
  var normalHeight = 0;
  var lastScroll = window.scrollY;
  var frame = 0;
  var fixed = false;
  var visible = false;

  function closePanels() {
    header.querySelectorAll('details[open]').forEach(function (panel) {
      panel.open = false;
    });
  }

  function render() {
    header.classList.toggle('is-fixed', fixed);
    header.classList.toggle('is-visible', fixed && visible);
    hero.classList.toggle('has-sticky-header', fixed);
    space.style.height = fixed ? normalHeight + 'px' : '';
    header.inert = fixed && !visible;
    if (fixed && !visible) {
      header.setAttribute('aria-hidden', 'true');
      closePanels();
    } else {
      header.removeAttribute('aria-hidden');
    }
  }

  function update() {
    frame = 0;
    var current = Math.max(0, window.scrollY);
    var difference = current - lastScroll;
    var bottom = space.getBoundingClientRect().top + current + normalHeight;
    fixed = desktop.matches && current >= bottom;
    if (!fixed) visible = false;
    else if (Math.abs(difference) >= 4) visible = difference < 0;
    lastScroll = current;
    render();
  }

  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }

  function measure() {
    header.classList.remove('is-fixed', 'is-visible');
    space.style.height = '';
    normalHeight = header.getBoundingClientRect().height;
    render();
    schedule();
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', measure);
  desktop.addEventListener('change', measure);
  window.addEventListener('pageshow', measure);
  new ResizeObserver(function () {
    if (!fixed) {
      var height = header.getBoundingClientRect().height;
      if (height !== normalHeight) {
        normalHeight = height;
        schedule();
      }
    }
  }).observe(header);
  document.fonts.ready.then(measure);
  measure();
})();
