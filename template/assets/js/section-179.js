(function ($) {
  'use strict';
  $(function () {
    var section = document.getElementById('section-179');
    if (!section) return;
    var controls = section.querySelector('.reference-controls');
    var cropped = controls && controls.querySelector('[data-source-kind="cropped"]');
    if (!cropped) return;
    cropped.setAttribute('data-button-href', section.getAttribute('data-reference-cropped'));
    if (controls.querySelector('[data-source-kind="original"]')) return;
    var original = cropped.cloneNode(true);
    original.textContent = 'O';
    original.setAttribute('data-source-kind', 'original');
    original.setAttribute('data-button-href', section.getAttribute('data-reference-original'));
    original.setAttribute('aria-label', 'Open original source for section 179');
    cropped.after(original);
  });
})(jQuery);
