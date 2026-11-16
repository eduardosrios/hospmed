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
  function initializeDepartments() {
    var section = document.getElementById('section-153');
    var viewport = section && section.querySelector('.body-section-153-viewport');
    var track = viewport && viewport.querySelector('.body-section-153-track');
    if (!track || track.classList.contains('is-carousel-ready')) return;
    var originals = Array.from(track.children);
    if (originals.length < 2) return;
    var container = section.querySelector('.section-container');
    var containerRatio = 1 / originals.length;
    var initialStep = container.clientWidth * containerRatio;
    var columnStyle = getComputedStyle(originals[0]);
    var gutter = parseFloat(columnStyle.paddingLeft) + parseFloat(columnStyle.paddingRight);
    originals[3].classList.add('department-card--muted');

    function department(name, image) {
      var column = originals[0].cloneNode(true);
      var photo = column.querySelector('a > img');
      photo.src = 'assets/images/' + image;
      photo.alt = name;
      column.querySelector('strong').textContent = name;
      return column;
    }
    var emergency = department('Emergency Care', 'clinic-exterior-unsplash.jpg');
    var diagnostics = department('Diagnostic Imaging', 'blood-test-unsplash.jpg');
    track.prepend(emergency);
    track.appendChild(diagnostics);
    originals = Array.from(track.children);
    originals.forEach(function (column, index) {
      column.dataset.departmentIndex = String(index);
      column.setAttribute('role', 'group');
      column.setAttribute('aria-roledescription', 'slide');
      column.setAttribute('aria-label', (index + 1) + ' of ' + originals.length);
      column.querySelector('a > img').draggable = false;
    });
    var cycles = Math.ceil(viewport.clientWidth / (initialStep * originals.length)) + 1;
    var before = document.createDocumentFragment();
    var after = document.createDocumentFragment();
    for (var cycle = 0; cycle < cycles; cycle++) {
      originals.forEach(function (column) {
        before.appendChild(column.cloneNode(true));
        after.appendChild(column.cloneNode(true));
      });
    }
    track.prepend(before);
    track.append(after);
    var count = 0;
    var step = 0;
    var first = 0;
    var direction = 0;
    var timer;
    var lastWidth = 0;
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    viewport.setAttribute('role', 'region');
    viewport.setAttribute('aria-roledescription', 'carousel');
    viewport.setAttribute('aria-label', 'Healthcare departments');
    viewport.tabIndex = 0;
    track.classList.add('is-carousel-ready');

    function position() {
      var offset = (viewport.clientWidth - count * step) / 2;
      // Clip at complete Bootstrap column boundaries, leaving their native gutters intact.
      viewport.style.clipPath = 'inset(0 ' + offset + 'px)';
      track.style.transform = 'translateX(' + (offset - first * step) + 'px)';
      Array.from(track.children).forEach(function (column, index) {
        var visible = index >= first && index < first + count;
        column.toggleAttribute('inert', !visible);
        if (visible) column.removeAttribute('aria-hidden');
        else column.setAttribute('aria-hidden', 'true');
      });
    }
    function settle() {
      if (!direction) return;
      window.clearTimeout(timer);
      track.classList.add('is-resetting');
      if (direction > 0) {
        track.appendChild(track.firstElementChild);
        first--;
      } else {
        track.prepend(track.lastElementChild);
        first++;
      }
      direction = 0;
      position();
      void track.offsetWidth;
      track.classList.remove('is-resetting');
    }
    function move(nextDirection) {
      if (direction) return;
      direction = nextDirection;
      first += direction;
      position();
      if (reducedMotion.matches) settle();
      else timer = window.setTimeout(settle, 700);
    }
    function resize() {
      if (viewport.clientWidth === lastWidth) return;
      lastWidth = viewport.clientWidth;
      settle();
      var columns = Array.from(track.children);
      var selected = count ? columns[first + Math.floor(count / 2)] : null;
      var baseWidth = container.clientWidth * containerRatio;
      var cardWidth = baseWidth - gutter;
      count = Math.max(1, Math.floor(viewport.clientWidth / baseWidth));
      // Each slide advances by one Bootstrap column, without distributing extra space.
      step = baseWidth;
      track.style.setProperty('--department-card-width', cardWidth + 'px');
      track.style.setProperty('--department-slot-width', step + 'px');
      first = selected ? columns.indexOf(selected) - Math.floor(count / 2) : cycles * originals.length + 3 - Math.floor(count / 2);
      track.classList.add('is-resetting');
      position();
      void track.offsetWidth;
      track.classList.remove('is-resetting');
    }
    track.addEventListener('transitionend', function (event) {
      if (event.target === track && event.propertyName === 'transform') settle();
    });
    var buttons = Array.from(section.querySelectorAll('nav button'));
    // Replace the earlier jQuery navigation before assigning the animated carousel owner.
    if (window.jQuery) window.jQuery(buttons).off('click');
    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () { move(index === 0 ? -1 : 1); });
    });
    viewport.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    });
    new ResizeObserver(resize).observe(viewport);
    resize();
  }
  if (window.jQuery) window.jQuery(initializeDepartments);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeDepartments, { once: true });
  else initializeDepartments();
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
