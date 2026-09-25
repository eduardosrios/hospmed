(function ($) {
  'use strict';

  $(function () {
    $('.site-drawer-nav a').on('click', function () {
      var drawer = bootstrap.Offcanvas.getInstance(document.getElementById('site-menu'));
      if (drawer) drawer.hide();
    });

    var $track = $('.body-section-02-track');
    var section02Index = 0;

    $('[data-section-02-direction]').on('click', function () {
      var direction = $(this).data('section-02-direction');
      var cardWidth = ($track.children().first().outerWidth() || 0) + (parseFloat($track.css('gap')) || 0);
      var visibleCards = Math.max(1, Math.floor($('.body-section-02-viewport').width() / cardWidth));
      var section02Max = Math.max(0, $track.children().length - visibleCards);
      section02Index = direction === 'next' ? Math.min(section02Max, section02Index + 1) : Math.max(0, section02Index - 1);
      $track.css('transform', 'translateX(' + (-section02Index * cardWidth) + 'px)');
    });
  });
})(jQuery);
