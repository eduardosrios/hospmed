(function ($) {
  'use strict';

  $(function () {
    $('.site-drawer-nav a').on('click', function () {
      var drawer = bootstrap.Offcanvas.getInstance(document.getElementById('site-menu'));
      if (drawer) drawer.hide();
    });
  });
})(jQuery);
