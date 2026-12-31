(function ($) {
  'use strict';

  // Build department variants before carousel and section controls initialize.
  function addDepartmentVariant(sourceId, variantId) {
    var original = document.getElementById(sourceId);
    if (!original || document.getElementById(variantId)) return;

    var variant = original.cloneNode(true);
    var sourceIdPattern = new RegExp('\\b' + sourceId + '\\b', 'g');
    var elements = [variant].concat(Array.from(variant.querySelectorAll('[id], [aria-labelledby], [aria-controls]')));
    elements.forEach(function (element) {
      ['id', 'aria-labelledby', 'aria-controls'].forEach(function (attribute) {
        var value = element.getAttribute(attribute);
        if (value) element.setAttribute(attribute, value.replace(sourceIdPattern, variantId));
      });
    });
    original.after(variant);
    return variant;
  }

  var departmentPanelVariant = addDepartmentVariant('section-62c', 'section-62e');
  if (departmentPanelVariant) departmentPanelVariant.classList.replace('body-section-62c', 'body-section-62e');
  var departmentCarouselVariant = addDepartmentVariant('section-153', 'section-153b');
  if (departmentCarouselVariant) departmentCarouselVariant.setAttribute('data-reference-section', 'section-153');

  $(function () {
    $('#section-155 .body-section-155-feedback > span').remove();
    $('#section-155-title').text('Patient Testimonials');
    $('#section-158 .body-section-158-read-more').text('Profile');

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
    var clinicians = [
      { name: 'Dr. Mason Reid', specialty: 'Clinical medicine', role: 'Chief of clinical medicine and patient safety', years: '28 years' },
      { name: 'Dr. Olivia Grant', specialty: 'Family medicine', role: 'Family medicine specialist and care coordinator', years: '16 years' },
      { name: 'Dr. Ethan Brooks', specialty: 'Internal medicine', role: 'Internal medicine physician and diagnostician', years: '21 years' }
    ];
    var clinicianIndex = 0;
    var clinicianStage = document.querySelector('#section-3 .body-section-03-stage');
    var clinicianCards = clinicianStage ? Array.from(clinicianStage.querySelectorAll(':scope > article')) : [];
    var clinicianReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var clinicianMoving = false;
    var clinicianQueuedDirection = 0;

    function updateClinicianPreviews() {
      [
        { selector: '.body-section-03-side-left', offset: -1 },
        { selector: '.body-section-03-side-right', offset: 1 }
      ].forEach(function (preview) {
        var clinician = clinicians[(clinicianIndex + preview.offset + clinicians.length) % clinicians.length];
        var $wrapper = $('#section-3 ' + preview.selector + ' > .column-inner');
        var $caption = $wrapper.children('.body-section-03-side-caption');
        if (!$caption.length) {
          $caption = $('<p class="body-section-03-side-caption"><span class="body-section-03-preview-name"></span><span class="body-section-03-preview-specialty"></span></p>').prependTo($wrapper);
        }
        $caption.find('.body-section-03-preview-name').text(clinician.name);
        $caption.find('.body-section-03-preview-specialty').text(clinician.specialty);
      });
    }

    updateClinicianPreviews();

    function moveClinician(direction) {
      if (!clinicianStage) return;
      if (clinicianMoving) {
        clinicianQueuedDirection = direction;
        return;
      }
      clinicianMoving = true;
      var outgoing = clinicianCards.map(function (card) {
        var content = card.querySelector(':scope > .column-inner');
        var clone = content.cloneNode(true);
        clone.querySelectorAll('[id]').forEach(function (element) { element.removeAttribute('id'); });
        clone.classList.add('body-section-03-outgoing');
        clone.setAttribute('aria-hidden', 'true');
        clone.inert = true;
        card.classList.add('is-sliding');
        card.appendChild(clone);
        return { card: card, content: content, clone: clone };
      });
      clinicianIndex = (clinicianIndex + direction + clinicians.length) % clinicians.length;
      $('#section-3-title').text(clinicians[clinicianIndex].name);
      $('#section-3-role').text(clinicians[clinicianIndex].role);
      $('#section-3-years').text(clinicians[clinicianIndex].years);
      updateClinicianPreviews();
      clinicianStage.setAttribute('aria-busy', 'true');
      var timing = {
        duration: clinicianReducedMotion.matches ? 850 : 1100,
        easing: 'cubic-bezier(.65, 0, .35, 1)',
        fill: 'both'
      };
      var animations = [];
      outgoing.forEach(function (slide) {
        animations.push(slide.clone.animate([
          { transform: 'translateX(0)' },
          { transform: 'translateX(' + (-direction * 100) + '%)' }
        ], timing));
        animations.push(slide.content.animate([
          { transform: 'translateX(' + (direction * 100) + '%)' },
          { transform: 'translateX(0)' }
        ], timing));
      });
      Promise.all(animations.map(function (animation) {
        return animation.finished.catch(function () {});
      })).then(function () {
        outgoing.forEach(function (slide) {
          slide.clone.remove();
          slide.card.classList.remove('is-sliding');
        });
        animations.forEach(function (animation) { animation.cancel(); });
        clinicianStage.removeAttribute('aria-busy');
        clinicianMoving = false;
        if (clinicianQueuedDirection) {
          var nextDirection = clinicianQueuedDirection;
          clinicianQueuedDirection = 0;
          moveClinician(nextDirection);
        }
      });
    }

    $('#section-3 .body-section-03-side-card').each(function () {
      var previous = this.classList.contains('body-section-03-side-left');
      this.setAttribute('data-section-03-direction', previous ? 'previous' : 'next');
      this.setAttribute('role', 'button');
      this.tabIndex = 0;
      this.setAttribute('aria-label', previous ? 'Show previous clinician' : 'Show next clinician');
      this.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          this.click();
        }
      });
    });

    $('#section-3 [data-section-03-direction]').on('click', function () {
      moveClinician(this.getAttribute('data-section-03-direction') === 'next' ? 1 : -1);
    });

  });
})(jQuery);

// Follow the outside edge of each medical video circle without changing its link.
(function () {
  'use strict';
  var section = document.getElementById('section-126b');
  if (!section) return;
  var namespace = 'http://www.w3.org/2000/svg';
  section.querySelectorAll('.body-section-126-videos a').forEach(function (link, index) {
    var label = link.querySelector('span');
    if (!label) return;
    var id = 'section-126b-label-arc-' + (index + 1);
    var svg = document.createElementNS(namespace, 'svg');
    svg.setAttribute('class', 'video-circle-label');
    svg.setAttribute('viewBox', '-30 -30 274 274');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var path = document.createElementNS(namespace, 'path');
    path.id = id;
    path.setAttribute('d', index % 2 === 1
      ? 'M 47.5 3.943 A 119 119 0 0 1 166.5 210.057'
      : 'M -26 107 A 133 133 0 0 0 222.181 173.5');
    path.setAttribute('fill', 'none');
    var definitions = document.createElementNS(namespace, 'defs');
    definitions.appendChild(path);
    svg.appendChild(definitions);
    var text = document.createElementNS(namespace, 'text');
    var textPath = document.createElementNS(namespace, 'textPath');
    textPath.setAttribute('href', '#' + id);
    textPath.setAttribute('startOffset', '50%');
    textPath.setAttribute('text-anchor', 'middle');
    textPath.textContent = label.textContent;
    text.appendChild(textPath);
    svg.appendChild(text);
    link.setAttribute('aria-label', label.textContent);
    label.classList.add('video-circle-straight-label');
    link.appendChild(svg);
  });
})();
