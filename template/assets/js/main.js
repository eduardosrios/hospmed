(function ($) {
  'use strict';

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

    $('[data-section-03-direction]').on('click', function () {
      clinicianIndex = $(this).data('section-03-direction') === 'next'
        ? (clinicianIndex + 1) % clinicians.length
        : (clinicianIndex + clinicians.length - 1) % clinicians.length;
      $('#section-3-title').text(clinicians[clinicianIndex].name);
      $('#section-3-role').text(clinicians[clinicianIndex].role);
      $('#section-3-years').text(clinicians[clinicianIndex].years);
      updateClinicianPreviews();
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
