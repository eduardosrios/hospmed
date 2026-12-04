(function ($) {
  'use strict';
  $(function () {
    document.querySelectorAll('#section-206 article > i').forEach(function (icon) {
      var image = document.createElement('img');
      image.src = 'assets/images/flaticon-844341.png';
      image.alt = '';
      image.width = 32;
      image.height = 32;
      icon.replaceWith(image);
    });

    var appointmentsAction = document.querySelector('#section-208 .body-section-208-info [data-button-href="#appointment"]');
    var timetableAction = document.querySelector('#section-208 .body-section-208-info [data-button-href="#medical-team"]');
    if (appointmentsAction && timetableAction) {
      var appointments = appointmentsAction.closest('article');
      var timetable = timetableAction.closest('article');

      if (timetable.compareDocumentPosition(appointments) & Node.DOCUMENT_POSITION_FOLLOWING) {
        var appointmentColumn = appointments.parentElement;
        timetable.replaceWith(appointments);
        appointmentColumn.append(timetable);
      }
      appointmentsAction.classList.remove('hospmed-btn--outline');
    }

    var primaryArrowLinks = [
      '#section-31 header a[href="#medical-team"]:not(.hospmed-btn)',
      '#section-126b .body-section-126-copy > a[href="#services"]:not(.hospmed-btn)'
    ];
    document.querySelectorAll(primaryArrowLinks.join(',')).forEach(function (link) {
      var label = document.createElement('span');
      label.className = 'hospmed-btn__label';
      label.textContent = link.textContent.trim();
      var arrow = document.createElement('i');
      arrow.className = 'fa-solid fa-arrow-right hospmed-btn__icon';
      arrow.setAttribute('aria-hidden', 'true');
      link.classList.add('hospmed-btn', 'hospmed-btn--primary');
      link.replaceChildren(label, arrow);
    });

    // Complete the express laboratory options using the existing action grid.
    var expressTests = document.querySelector('#section-87 .body-section-87-tags');
    if (expressTests) {
      var existingTests = Array.from(expressTests.querySelectorAll('button')).map(function (button) {
        return button.textContent.trim();
      });
      ['Glucose', 'Lipids', 'Kidney panel', 'Thyroid panel'].forEach(function (label) {
        if (existingTests.indexOf(label) !== -1) return;
        var cell = document.createElement('div');
        cell.className = 'bootstrap-cell col-auto';
        cell.innerHTML = '<div class="column-inner"><button type="button" data-button-href="#services" class="w-100 template-action"><i class="fa-solid fa-plus" aria-hidden="true"></i> ' + label + '</button></div>';
        expressTests.appendChild(cell);
      });
    }

    // Use the same medical mark throughout the partner logo sequences.
    var partnerLogoSelectors = [
      '#section-154 .bootstrap-row-1904 > .bootstrap-cell > .column-inner > a',
      '#section-76 .body-section-76-logos > .bootstrap-cell > .column-inner > span',
      '#section-102 .bootstrap-row-1953 > .bootstrap-cell > .column-inner > span',
      '#section-118 .bootstrap-row-1973 > .bootstrap-cell > .column-inner > a'
    ];
    document.querySelectorAll(partnerLogoSelectors.join(',')).forEach(function (mark) {
      Array.from(mark.classList).forEach(function (name) {
        if (name.indexOf('body-section-76-logo-') === 0) mark.classList.remove(name);
      });
      mark.classList.add('partner-logo');
      mark.removeAttribute('aria-label');
      var image = document.createElement('img');
      image.className = 'partner-logo-icon';
      image.src = 'assets/images/flaticon-844341.png';
      image.alt = 'Medical partner';
      image.width = 64;
      image.height = 64;
      mark.replaceChildren(image);
    });

    // Give department details a separate centered call to action.
    var departmentDetails = document.querySelector('#section-138 .body-section-138-details');
    if (departmentDetails) {
      departmentDetails.querySelectorAll('article > span').forEach(function (prefix) {
        if (/^\d+$/.test(prefix.textContent.trim())) prefix.remove();
      });
      var departmentButton = departmentDetails.querySelector('button[data-button-href]');
      if (departmentButton) {
        var departmentCta = document.createElement('div');
        departmentCta.className = 'body-section-138-cta row g-4';
        var departmentCtaColumn = document.createElement('div');
        departmentCtaColumn.className = 'col-12 d-flex justify-content-center';
        departmentCtaColumn.appendChild(departmentButton);
        departmentCta.appendChild(departmentCtaColumn);
        departmentDetails.after(departmentCta);
      }
    }

    var careStatement = document.querySelector('#section-203 .body-section-203-statement');
    if (careStatement && !careStatement.querySelector('.body-section-203-line')) {
      var careImages = Array.from(careStatement.querySelectorAll('img'));
      if (careImages.length === 3) {
        var careLines = [
          ['<em>Hospmed Hospital</em> ', ' connects care teams'],
          ['to <em>support</em> ', ' patients, build <em>patient trust</em>'],
          ['and deliver <em>coordinated</em> ', ' specialist care.']
        ];
        var careFragment = document.createDocumentFragment();
        careLines.forEach(function (parts, index) {
          var line = document.createElement('span');
          line.className = 'body-section-203-line';
          line.innerHTML = parts[0];
          line.appendChild(careImages[index]);
          line.insertAdjacentHTML('beforeend', parts[1]);
          careFragment.appendChild(line);
          careFragment.appendChild(document.createTextNode(' '));
        });
        careStatement.replaceChildren(careFragment);
      }
    }

    // Use native gutters and intrinsic action widths in appointment callouts.
    [80, 84, 108].forEach(function (number) {
      var banner = document.querySelector('#section-' + number);
      if (!banner) return;
      if (number === 80) banner.classList.add('container');
      var container = banner.querySelector('.section-container');
      container.classList.remove('p-lg-4');
      container.classList.add('p-4');
      var row = banner.querySelector('.bootstrap-row');
      row.classList.add('appointment-callout-row');
      Array.from(row.children).forEach(function (column, index) {
        Array.from(column.classList).forEach(function (name) {
          if (/^col-/.test(name) || name === 'pe-lg-5') column.classList.remove(name);
        });
        column.classList.add('col-12', index === 0 ? 'col-lg' : 'col-lg-auto');
        if (index === 1) column.classList.add('appointment-callout-action');
      });
    });

    // Paint panels inside the full-width column; keep native gutters on inner rows.
    function containPanel(selector, spacing) {
      var panel = document.querySelector(selector);
      if (!panel || panel.classList.contains('bootstrap-panel')) return;
      var row = document.createElement('div');
      Array.from(panel.classList).forEach(function (name) {
        if (/^(row|g-4|bootstrap-row(?:-\d+)?|bootstrap-flex-row|align-items-\S+|justify-content-\S+|flex-\S+|row-cols-\S+)$/.test(name)) {
          row.classList.add(name);
          panel.classList.remove(name);
        }
      });
      row.classList.add('bootstrap-panel-row');
      panel.classList.add('bootstrap-panel');
      if (spacing) panel.classList.add(spacing);
      while (panel.firstChild) row.appendChild(panel.firstChild);
      panel.appendChild(row);
    }
    containPanel('#section-178 .body-section-178-stats', 'px-lg-4');
    containPanel('#section-130 .bootstrap-row-1321', 'px-lg-4');
    containPanel('#section-187 .bootstrap-row-1449', 'pt-lg-4');
    containPanel('#section-186 .bootstrap-row-2862', 'px-lg-4');
    containPanel('.footer-section-2-meta');

    document.querySelectorAll('#section-187 label').forEach(function (label) {
      if (label.querySelector('.hospital-search-label')) return;
      var input = label.querySelector('input');
      var hint = label.querySelector('small');
      if (!input || !hint) return;
      var title = document.createElement('span');
      title.className = 'hospital-search-label';
      Array.from(label.childNodes).forEach(function (node) {
        if (node !== input && node !== hint) title.appendChild(node);
      });
      input.placeholder = hint.textContent.trim();
      hint.remove();
      label.prepend(title);
    });

    var appointmentDate = document.querySelector('#section-130 input[type="date"]');
    if (appointmentDate) {
      appointmentDate.classList.remove('form-date-enhanced');
      appointmentDate.removeAttribute('data-date-icon');
      var dateIcon = appointmentDate.parentElement.querySelector('.form-date-icon');
      if (dateIcon) dateIcon.remove();
    }

    var footer = document.querySelector('.footer-section-2');
    if (!footer) return;
    var newsletter = footer.querySelector('.footer-section-2-shell > .bootstrap-cell:last-child');
    if (newsletter) {
      newsletter.classList.replace('col-lg-3', 'col-lg-4');
    }
    var legal = footer.querySelector('.bootstrap-row-2984 > .bootstrap-cell:last-child');
    if (legal) {
      legal.classList.remove('col-lg-3', 'col-xxl-2');
      legal.classList.add('col-lg-auto');
    }
    var email = footer.querySelector('.bootstrap-row-2979 > .bootstrap-cell:first-child');
    if (email) {
      email.classList.remove('col-lg-10', 'col-xxl-11');
      email.classList.add('col-lg');
    }
  });
})(jQuery);

(function () {
  'use strict';
  document.querySelectorAll('#section-164 .body-section-164-journey > li > i').forEach(function (icon) {
    var image = document.createElement('img');
    image.className = 'body-section-164-icon';
    image.src = 'assets/images/flaticon-844341.png';
    image.alt = '';
    image.width = 50;
    image.height = 50;
    icon.replaceWith(image);
  });
})();

(function () {
  'use strict';
  var section = document.getElementById('section-147');
  if (section) section.remove();
})();

(function () {
  'use strict';
  var section = document.getElementById('section-27');
  var app = section && section.querySelector('.body-section-27-app');
  if (!app) return;
  app.remove();
  section.removeAttribute('aria-labelledby');
  section.setAttribute('aria-label', 'How to access hospital care');
})();

(function () {
  'use strict';
  var section = document.getElementById('section-126b');
  if (!section) return;
  var videos = section.querySelector('.body-section-126-videos');
  videos.querySelectorAll('a > img').forEach(function (image) {
    var frame = document.createElement('div');
    frame.className = 'video-circle-media';
    image.before(frame);
    frame.appendChild(image);
  });
  videos.querySelectorAll('textPath').forEach(function (label, index) {
    if (index !== 2) label.setAttribute('startOffset', '35%');
  });
  section.querySelectorAll('.body-section-126-arrows').forEach(function (navigation) {
    navigation.remove();
  });
})();

(function () {
  'use strict';
  function initializeDepartments(section) {
    var viewport = section.querySelector('.body-section-153-viewport');
    var track = viewport && viewport.querySelector('.body-section-153-track');
    if (!track || track.classList.contains('is-carousel-ready')) return;
    var originals = Array.from(track.children);
    if (originals.length < 2) return;
    var container = section.querySelector('.section-container');
    var containerRatio = 1 / originals.length;
    var initialStep = container.clientWidth * containerRatio;
    var columnStyle = getComputedStyle(originals[0]);
    var gutter = parseFloat(columnStyle.paddingLeft) + parseFloat(columnStyle.paddingRight);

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
    var descriptions = {
      'Emergency Care': 'Around-the-clock hospital support for urgent medical needs, with prompt assessment and coordinated treatment.',
      'Cardiology': 'Personalized heart care, from preventive screening and diagnosis to treatment and ongoing specialist support.',
      'Orthopedic': 'Specialist care for bones, joints, and muscles to help restore movement, relieve pain, and support recovery.',
      'Ophthalmology': 'Comprehensive eye examinations and specialist treatments to protect your vision and support lifelong eye health.',
      'Neurology': 'Expert assessment and personalized treatment for conditions affecting the brain, spine, and nervous system.',
      'Pediatric': 'Compassionate medical care for children, from routine checkups and vaccinations to specialist consultations.',
      'Diagnostic Imaging': 'Advanced medical imaging and clear diagnostic reports to help your hospital team plan the right care.'
    };
    originals.forEach(function (column, index) {
      var description = column.querySelector('small');
      description.classList.add('department-card-description');
      description.textContent = descriptions[column.querySelector('strong').textContent];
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
    track.querySelectorAll('a').forEach(function (card) {
      var description = card.querySelector('.department-card-description');
      var collapseTimer;
      function finishCollapse() {
        if (card.matches(':hover, :focus-visible')) return;
        window.clearTimeout(collapseTimer);
        card.classList.remove('is-description-collapsing');
      }
      function collapseDescription() {
        if (card.matches(':hover, :focus-visible')) return;
        // Keep the text's natural height until the CSS height transition finishes.
        card.classList.add('is-description-collapsing');
        window.clearTimeout(collapseTimer);
        collapseTimer = window.setTimeout(finishCollapse, 350);
      }
      function expandDescription() {
        window.clearTimeout(collapseTimer);
        card.classList.remove('is-description-collapsing');
      }
      card.addEventListener('pointerleave', collapseDescription);
      card.addEventListener('blur', collapseDescription);
      card.addEventListener('pointerenter', expandDescription);
      card.addEventListener('focus', expandDescription);
      description.addEventListener('transitionend', function (event) {
        if (event.target === description && event.propertyName === 'max-height') finishCollapse();
      });
    });
    var count = 0;
    var step = 0;
    var first = 0;
    var direction = 0;
    var timer;
    var lastWidth = 0;
    viewport.setAttribute('role', 'region');
    viewport.setAttribute('aria-roledescription', 'carousel');
    viewport.setAttribute('aria-label', 'Healthcare departments');
    viewport.tabIndex = 0;
    track.classList.add('is-carousel-ready');

    function position() {
      var offset = (viewport.clientWidth - count * step) / 2;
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
      // Keep requested manual prev/next navigation visibly animated.
      timer = window.setTimeout(settle, 700);
    }
    function resize() {
      if (viewport.clientWidth === lastWidth) return;
      lastWidth = viewport.clientWidth;
      settle();
      var columns = Array.from(track.children);
      var selected = count ? columns[first + Math.floor(count / 2)] : null;
      var baseWidth = container.clientWidth * containerRatio;
      count = Math.max(1, Math.ceil(viewport.clientWidth / baseWidth));
      // Fit complete columns across the viewport; only Bootstrap supplies the gutter.
      step = viewport.clientWidth / count;
      var cardWidth = step - gutter;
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
  function initializeDepartmentCarousels() {
    document.querySelectorAll('#section-153, #section-153b').forEach(initializeDepartments);
  }

  if (window.jQuery) window.jQuery(initializeDepartmentCarousels);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeDepartmentCarousels, { once: true });
  else initializeDepartmentCarousels();
})();

(function () {
  'use strict';
  var section = document.getElementById('section-95');
  var label = section && section.querySelector('header > span');
  if (label) label.remove();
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

document.querySelectorAll('#section-62c, #section-62e').forEach(function (section) {
  'use strict';
  var viewport = section.querySelector('.department-vertical-carousel');
  var track = section.querySelector('.department-vertical-track');
  var tabs = Array.from(section.querySelectorAll('[role="tab"]'));
  var slides = Array.from(track.children);
  var panel = section.querySelector('[role="tabpanel"]');
  if (!tabs.length || slides.length !== tabs.length) return;
  var descriptions = [
    'Our medical center coordinates consultations, diagnostic services, and ongoing care. Meet our hospital team to discuss your needs and plan your next appointment.',
    'Our pediatric team supports children and their families through checkups, preventive care, and follow-up appointments. Discuss your child\u2019s care needs with our specialists.',
    'Meet our therapists for an individual assessment and a care plan built around your daily needs. Arrange a consultation to discuss treatment and ongoing support.',
    'Our physicians provide consultations, routine assessments, and coordinated follow-up. Speak with the team about your symptoms and next steps.',
    'Our speech specialists help assess communication needs and plan individual support. Arrange an appointment to discuss assessment and follow-up care.'
  ];
  var selected = 0;
  var movement;
  var previous = slides[slides.length - 1].cloneNode(true);
  var following = slides[0].cloneNode(true);
  previous.setAttribute('aria-hidden', 'true');
  following.setAttribute('aria-hidden', 'true');
  track.prepend(previous);
  track.append(following);
  track.querySelectorAll('img').forEach(function (image) {
    image.loading = 'eager';
    image.draggable = false;
  });
  section.querySelector('[role="tablist"]').setAttribute('aria-orientation', 'vertical');

  function position(animate) {
    var image = slides[selected].querySelector('img');
    var imageBounds = image.getBoundingClientRect();
    var viewportBounds = viewport.getBoundingClientRect();
    var translation = new DOMMatrixReadOnly(getComputedStyle(track).transform).m42;
    var offset = translation + viewportBounds.top + viewportBounds.height / 2 - imageBounds.top - imageBounds.height / 2;
    // Retarget from the visible position; rapid inputs never queue behind a move.
    if (movement) movement.cancel();
    track.style.transform = 'translateY(' + offset + 'px)';
    if (animate) {
      var frames = [
        { transform: 'translateY(' + translation + 'px)' },
        { transform: 'translateY(' + offset + 'px)' }
      ];
      // Re-entering the active department also gives visible vertical feedback.
      if (Math.abs(offset - translation) < 1) {
        frames.splice(1, 0, { transform: 'translateY(' + (offset + 24) + 'px)' });
      }
      movement = track.animate(frames, { duration: 600, easing: 'ease-in-out' });
    }
  }

  function select(index, focus) {
    selected = index;
    tabs.forEach(function (tab, i) {
      tab.setAttribute('aria-selected', String(i === selected));
      tab.tabIndex = i === selected ? 0 : -1;
      slides[i].setAttribute('aria-hidden', String(i !== selected));
      if (i === selected) slides[i].setAttribute('aria-current', 'true');
      else slides[i].removeAttribute('aria-current');
    });
    panel.setAttribute('aria-labelledby', tabs[selected].id);
    panel.querySelector('h2').textContent = tabs[selected].dataset.department;
    panel.querySelector('p').textContent = descriptions[selected];
    position(true);
    if (focus) tabs[selected].focus();
  }

  tabs.forEach(function (tab, index) {
    tab.tabIndex = index === selected ? 0 : -1;
    slides[index].setAttribute('aria-hidden', String(index !== selected));
    if (index === selected) slides[index].setAttribute('aria-current', 'true');
    tab.addEventListener('mouseenter', function () {
      select(index, false);
    });
    tab.addEventListener('click', function () { select(index, false); });
    tab.addEventListener('keydown', function (event) {
      var next;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(next, true);
    });
  });
  position(false);
  new ResizeObserver(function () { position(false); }).observe(viewport);
  Promise.all(Array.from(track.querySelectorAll('img')).map(function (image) {
    return image.decode().catch(function () {});
  })).then(function () { position(false); });
});

(() => {
  const viewport = document.querySelector('#section-119 .bootstrap-row-209');
  if (!viewport) return;

  const speed = 42;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const group = document.createElement('div');
  const track = document.createElement('div');
  group.className = 'topic-marquee__group';
  track.className = 'topic-marquee__track';
  group.append(...viewport.children);
  track.append(group);
  viewport.append(track);

  let animation;
  let sequenceWidth = 0;
  let viewportWidth = 0;
  let visible = false;

  function syncPlayback() {
    if (!animation) return;
    animation.updatePlaybackRate(reducedMotion.matches ? 0.6 : 1);
    if (visible && !document.hidden && !viewport.matches(':focus-within')) animation.play();
    else animation.pause();
  }

  function keepFocusedLinkVisible(link) {
    if (!animation || !group.contains(link)) return;
    const bounds = link.getBoundingClientRect();
    const clip = viewport.getBoundingClientRect();
    if (bounds.left >= clip.left && bounds.right <= clip.right) return;
    const offset = bounds.left - group.getBoundingClientRect().left;
    animation.currentTime = offset / speed * 1000;
  }

  function measure() {
    const width = group.getBoundingClientRect().width;
    const available = viewport.clientWidth;
    if (!width || !available || (width === sequenceWidth && available === viewportWidth)) return;

    const oldDuration = sequenceWidth / speed * 1000;
    const phase = animation ? (animation.currentTime % oldDuration) / oldDuration : 0;
    animation?.cancel();
    while (track.children.length > 1) track.lastElementChild.remove();

    const copies = Math.ceil(available / width) + 1;
    for (let index = 1; index < copies; index++) {
      const clone = group.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.inert = true;
      track.append(clone);
    }

    sequenceWidth = width;
    viewportWidth = available;
    const duration = width / speed * 1000;
    animation = track.animate([
      { transform: 'translate3d(0, 0, 0)' },
      { transform: 'translate3d(' + (-width) + 'px, 0, 0)' }
    ], { duration, iterations: Infinity, easing: 'linear' });
    animation.currentTime = phase * duration;
    syncPlayback();
    if (viewport.matches(':focus-within')) keepFocusedLinkVisible(document.activeElement);
  }

  const resize = new ResizeObserver(measure);
  resize.observe(viewport);
  resize.observe(group);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(viewport);
  viewport.addEventListener('focusin', event => {
    syncPlayback();
    keepFocusedLinkVisible(event.target);
  });
  viewport.addEventListener('focusout', () => queueMicrotask(syncPlayback));
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', syncPlayback);
  measure();
  document.fonts.ready.then(measure);
})();
