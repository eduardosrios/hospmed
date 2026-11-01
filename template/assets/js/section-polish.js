(function () {
  'use strict';
  var viewport = document.querySelector('#section-95 .body-section-95-viewport');
  var featured = viewport && viewport.querySelector('.is-featured');
  if (!featured) return;

  function centerFeatured() {
    var bounds = viewport.getBoundingClientRect();
    var card = featured.getBoundingClientRect();
    viewport.scrollLeft += card.left - bounds.left - (bounds.width - card.width) / 2;
  }

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(centerFeatured);
  else centerFeatured();
  if (window.ResizeObserver) new ResizeObserver(centerFeatured).observe(viewport);
  else window.addEventListener('resize', centerFeatured);
})();
