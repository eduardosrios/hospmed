(() => {
  'use strict';

  document.querySelectorAll('.footer-care-accordion').forEach(accordion => {
    const buttons = [...accordion.querySelectorAll('.footer-care-panel__button')];

    function open(button) {
      buttons.forEach(item => {
        const expanded = item === button;
        item.setAttribute('aria-expanded', String(expanded));
        accordion.querySelector('#' + item.getAttribute('aria-controls')).setAttribute('aria-hidden', String(!expanded));
      });
    }

    buttons.forEach((button, index) => {
      button.parentElement.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' || event.pointerType === 'pen') open(button);
      });
      button.addEventListener('focus', () => open(button));
      button.addEventListener('click', () => open(button));
      button.addEventListener('keydown', event => {
        let target;
        if (event.key === 'ArrowDown') target = (index + 1) % buttons.length;
        if (event.key === 'ArrowUp') target = (index + buttons.length - 1) % buttons.length;
        if (event.key === 'Home') target = 0;
        if (event.key === 'End') target = buttons.length - 1;
        if (target === undefined) return;
        event.preventDefault();
        buttons[target].focus({ preventScroll: true });
      });
    });
  });
})();
