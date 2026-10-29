(function () {
  'use strict';

  var section = document.getElementById('section-148');
  if (!section) return;
  var viewport = section.querySelector('.location-carousel-viewport');
  var track = section.querySelector('.location-carousel-track');
  if (!viewport || !track) return;

  var slides = Array.from(track.children);
  var current = slides.findIndex(function (slide) { return slide.tagName === 'ARTICLE'; });
  if (current < 0) current = 0;
  var copies = [];
  var cycleWidth = 0;
  var pending = false;

  function position(animate) {
    var slide = slides[current];
    var center = slide.offsetLeft + slide.offsetWidth / 2;
    if (!animate) track.style.transition = 'none';
    track.style.transform = 'translateX(' + (viewport.clientWidth / 2 - center) + 'px)';
    if (!animate) {
      void track.offsetWidth;
      track.style.transition = '';
    }
  }

  function fillEdges() {
    copies.forEach(function (copy) { copy.remove(); });
    copies = [];
    var gap = parseFloat(getComputedStyle(track).gap) || 0;
    cycleWidth = slides.reduce(function (width, slide) { return width + slide.offsetWidth + gap; }, 0);
    var count = Math.ceil(viewport.clientWidth / cycleWidth) + 1;
    var before = document.createDocumentFragment();
    var after = document.createDocumentFragment();
    for (var cycle = 0; cycle < count; cycle++) {
      slides.forEach(function (slide) {
        [before, after].forEach(function (fragment) {
          var copy = slide.cloneNode(true);
          copy.setAttribute('aria-hidden', 'true');
          copy.setAttribute('inert', '');
          fragment.appendChild(copy);
          copies.push(copy);
        });
      });
    }
    track.prepend(before);
    track.append(after);
    position(false);
  }

  section.querySelectorAll('.location-carousel-nav button').forEach(function (button, index) {
    button.addEventListener('click', function () {
      if (pending) return;
      var previous = current;
      var direction = index === 0 ? -1 : 1;
      current = (current + direction + slides.length) % slides.length;
      var center = slides[current].offsetLeft + slides[current].offsetWidth / 2;
      var wrapped = direction > 0 && current < previous ? cycleWidth : direction < 0 && current > previous ? -cycleWidth : 0;
      track.style.transform = 'translateX(' + (viewport.clientWidth / 2 - center - wrapped) + 'px)';
      if (wrapped) {
        pending = true;
        function settle() {
          pending = false;
          position(false);
        }
        var transitionMs = parseFloat(getComputedStyle(track).transitionDuration) * 1000;
        window.setTimeout(settle, transitionMs || 0);
      }
    });
  });

  var width = 0;
  new ResizeObserver(function () {
    if (viewport.clientWidth === width) return;
    width = viewport.clientWidth;
    fillEdges();
  }).observe(viewport);
  fillEdges();
})();
