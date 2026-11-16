(function () {
  'use strict';
  var section = document.getElementById('section-126b');
  if (!section) return;
  var videos = section.querySelector('.body-section-126-videos');
  section.querySelectorAll('.body-section-126-arrows button').forEach(function (button, index) {
    button.addEventListener('click', function () {
      if (index === 0) videos.prepend(videos.lastElementChild);
      else videos.appendChild(videos.firstElementChild);
    });
  });
})();

(function () {
  'use strict';
  var section = document.getElementById('section-95');
  var viewport = section && section.querySelector('.body-section-95-viewport');
  var track = viewport && viewport.querySelector('.body-section-95-track');
  if (!track) return;

  var originalColumns = Array.from(track.children);
  var doctorCount = originalColumns.length;
  if (doctorCount < 3) return;
  // Repeated cycles keep both edges filled while advancing one doctor.
  for (var cycle = 0; cycle < 2; cycle++) {
    originalColumns.forEach(function (column) {
      track.appendChild(column.cloneNode(true));
    });
  }
  var columns = Array.from(track.children);
  var center = doctorCount + Math.floor(doctorCount / 2);
  var buttons = Array.from(section.querySelectorAll('[data-section-95-direction]'));
  var status = section.querySelector('.body-section-95-carousel-status');
  var offset = 0;
  var direction = 0;
  var timer;
  var pointer;
  var lastWidth = viewport.clientWidth;

  columns.forEach(function (column, index) {
    column.dataset.doctorIndex = String(index % doctorCount);
    column.setAttribute('role', 'group');
    column.setAttribute('aria-roledescription', 'slide');
    column.setAttribute('aria-label', (index % doctorCount + 1) + ' of ' + doctorCount);
    column.querySelector('img').draggable = false;
  });

  function highlight(index) {
    columns.forEach(function (column, position) {
      var selected = position === index;
      var article = column.querySelector('article');
      var profile = article.querySelector('.body-section-95-profile');
      article.classList.toggle('is-featured', selected);
      article.classList.toggle('p-0', selected);
      article.classList.toggle('p-4', !selected);
      profile.classList.toggle('p-0', !selected);
      profile.classList.toggle('pt-4', !selected);
      ['p-4', 'm-4', 'start-0', 'end-0', 'bottom-0'].forEach(function (name) {
        profile.classList.toggle(name, selected);
      });
    });
  }

  function expose(index) {
    var count = Math.round(viewport.clientWidth / columns[0].getBoundingClientRect().width);
    var half = Math.floor(count / 2);
    columns.forEach(function (column, position) {
      var visible = Math.abs(position - index) <= half;
      column.inert = !visible;
      if (visible) column.removeAttribute('aria-hidden');
      else column.setAttribute('aria-hidden', 'true');
    });
  }

  function position(index, animate) {
    if (!animate) track.style.transition = 'none';
    var bounds = viewport.getBoundingClientRect();
    var card = columns[index].querySelector('article').getBoundingClientRect();
    offset += bounds.left + bounds.width / 2 - card.left - card.width / 2;
    track.style.transform = 'translateX(' + offset + 'px)';
    if (!animate) {
      void track.offsetWidth;
      track.style.transition = '';
    }
  }

  function announce() {
    if (!status) return;
    var current = columns[center];
    status.textContent = (Number(current.dataset.doctorIndex) + 1) + ' of ' + doctorCount + ': ' + current.querySelector('h5').textContent;
  }

  function settle() {
    if (!direction) return;
    window.clearTimeout(timer);
    var step = direction;
    direction = 0;
    track.style.transition = 'none';
    if (step > 0) {
      var first = columns.shift();
      track.appendChild(first);
      columns.push(first);
    } else {
      var last = columns.pop();
      track.prepend(last);
      columns.unshift(last);
    }
    highlight(center);
    expose(center);
    position(center, false);
    buttons.forEach(function (button) { button.disabled = false; });
    announce();
  }

  function move(step) {
    if (direction) return;
    direction = step;
    buttons.forEach(function (button) { button.disabled = true; });
    highlight(center + step);
    expose(center + step);
    position(center + step, true);
    var duration = parseFloat(getComputedStyle(track).transitionDuration) * 1000;
    if (!duration) settle();
    else timer = window.setTimeout(settle, duration + 80);
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      move(button.getAttribute('data-section-95-direction') === 'next' ? 1 : -1);
    });
  });
  track.addEventListener('transitionend', function (event) {
    if (event.target === track && event.propertyName === 'transform') settle();
  });
  viewport.addEventListener('keydown', function (event) {
    if (event.target.closest('button, a, input, select, textarea')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  viewport.addEventListener('pointerdown', function (event) {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button, a')) return;
    pointer = { x: event.clientX, y: event.clientY, id: event.pointerId };
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener('pointerup', function (event) {
    if (!pointer || pointer.id !== event.pointerId) return;
    var dx = event.clientX - pointer.x;
    var dy = event.clientY - pointer.y;
    pointer = null;
    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  });
  viewport.addEventListener('pointercancel', function () { pointer = null; });
  viewport.addEventListener('dragstart', function (event) { event.preventDefault(); });

  function resize() {
    if (Math.abs(viewport.clientWidth - lastWidth) < .5) return;
    lastWidth = viewport.clientWidth;
    if (direction) settle();
    expose(center);
    position(center, false);
  }

  highlight(center);
  expose(center);
  position(center, false);
  announce();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () {
    if (direction) settle();
    position(center, false);
  });
  if (window.ResizeObserver) new ResizeObserver(resize).observe(viewport);
  else window.addEventListener('resize', resize);
})();
