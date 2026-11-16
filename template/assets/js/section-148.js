(function () {
  'use strict';

  var section = document.getElementById('section-148');
  if (!section) return;
  var viewport = section.querySelector('.location-carousel-viewport');
  var track = section.querySelector('.location-carousel-track');
  if (!viewport || !track) return;

  var originals = Array.from(track.children);
  var current = originals.find(function (slide) { return slide.tagName === 'ARTICLE'; }) || originals[0];
  if (!current || originals.length < 2) return;
  var wideWidth = current.offsetWidth;
  var narrowWidth = originals.find(function (slide) { return slide !== current; }).offsetWidth;
  var gap = parseFloat(getComputedStyle(track).gap) || 0;
  var captionTemplate = current.querySelector('aside');
  originals = originals.map(function (slide, index) {
    if (slide.tagName === 'IMG') {
      var wrapper = document.createElement('article');
      slide.replaceWith(wrapper);
      wrapper.appendChild(slide);
      slide = wrapper;
    }
    slide.classList.add('location-carousel-slide', 'location-carousel-card');
    if (!slide.querySelector('aside') && captionTemplate) {
      var caption = captionTemplate.cloneNode(true);
      var title = slide.querySelector('img').alt;
      caption.querySelector('strong').textContent = title;
      caption.querySelector('button').setAttribute('aria-label', 'View ' + title);
      slide.appendChild(caption);
    }
    slide.classList.toggle('is-current', slide === current);
    slide.dataset.locationIndex = String(index);
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', (index + 1) + ' of ' + originals.length);
    slide.querySelector('img').draggable = false;
    return slide;
  });

  // Keep complete neighboring cycles available on both sides of the active card.
  var cycles = Math.ceil(viewport.clientWidth / (originals.length * (narrowWidth + gap))) + 1;
  var before = document.createDocumentFragment();
  var after = document.createDocumentFragment();
  for (var cycle = 0; cycle < cycles; cycle++) {
    originals.forEach(function (slide) {
      [before, after].forEach(function (fragment) {
        var copy = slide.cloneNode(true);
        copy.classList.remove('is-current');
        fragment.appendChild(copy);
      });
    });
  }
  track.prepend(before);
  track.append(after);
  var pending = 0;
  var timer;

  function position() {
    var slides = Array.from(track.children);
    var index = slides.indexOf(current);
    var offset = viewport.clientWidth / 2 - index * (narrowWidth + gap) - wideWidth / 2;
    track.style.transform = 'translateX(' + offset + 'px)';
    slides.forEach(function (slide, position) {
      var left = offset + position * (narrowWidth + gap) + (position > index ? wideWidth - narrowWidth : 0);
      var visible = left < viewport.clientWidth && left + (slide === current ? wideWidth : narrowWidth) > 0;
      slide.toggleAttribute('inert', !visible);
      if (visible) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
      if (slide === current) slide.setAttribute('aria-current', 'true');
      else slide.removeAttribute('aria-current');
    });
  }

  function settle() {
    if (!pending) return;
    window.clearTimeout(timer);
    track.classList.add('is-resetting');
    if (pending > 0) track.appendChild(track.firstElementChild);
    else track.prepend(track.lastElementChild);
    pending = 0;
    position();
    void track.offsetWidth;
    track.classList.remove('is-resetting');
  }

  function move(direction) {
    if (pending) return;
    var next = direction > 0 ? current.nextElementSibling : current.previousElementSibling;
    pending = direction;
    current.classList.remove('is-current');
    next.classList.add('is-current');
    current = next;
    position();
    // Manual navigation always completes the visible slide and width transitions.
    timer = window.setTimeout(settle, 700);
  }

  track.addEventListener('transitionend', function (event) {
    if (event.target === track && event.propertyName === 'transform') settle();
  });
  section.querySelectorAll('.location-carousel-nav button').forEach(function (button, index) {
    button.addEventListener('click', function () { move(index === 0 ? -1 : 1); });
  });
  var width = 0;
  new ResizeObserver(function () {
    if (viewport.clientWidth === width) return;
    width = viewport.clientWidth;
    settle();
    track.classList.add('is-resetting');
    position();
    void track.offsetWidth;
    track.classList.remove('is-resetting');
  }).observe(viewport);
  track.classList.add('is-resetting');
  position();
  void track.offsetWidth;
  track.classList.remove('is-resetting');
})();
