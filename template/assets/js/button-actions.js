(function () {
  'use strict';

  document.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-button-href]');
    if (!button || button.disabled || event.defaultPrevented) return;

    var destination = button.getAttribute('data-button-href');
    if (!destination) return;

    var target = button.getAttribute('data-button-target');
    if (target && target !== '_self') {
      window.open(destination, target, 'noopener,noreferrer');
    } else {
      window.location.assign(destination);
    }
  });
}());
