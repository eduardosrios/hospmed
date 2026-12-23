(function () {
  'use strict';

  var section = document.getElementById('section-158');
  var list = section && section.querySelector('.body-section-158-list');
  if (!list || list.querySelector('.body-section-158-more')) return;

  var rows = Array.from(list.children).filter(function (row) {
    return row.querySelector('article');
  });
  var extraRows = rows.slice(3);
  if (!extraRows.length) return;

  extraRows.forEach(function (row, index) {
    row.id = row.id || 'doctor-158-' + (index + 4);
    row.classList.add('body-section-158-extra');
    row.hidden = true;
  });

  var revealRow = document.createElement('div');
  revealRow.className = 'bootstrap-cell col-12 body-section-158-reveal-row';
  revealRow.innerHTML = '<div class="column-inner"><div class="row g-4 bootstrap-row bootstrap-flex-row align-items-center flex-lg-nowrap pt-0 pb-4 body-section-158-reveal"><div class="bootstrap-cell col-12 col-lg-3"><div class="column-inner d-flex align-items-center gap-4"><button type="button" class="body-section-158-prefix body-section-158-more flex-shrink-0" aria-label="Show more doctors" aria-expanded="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="butt" aria-hidden="true"><path d="M12 3v18M3 12h18"/></svg></button></div></div></div></div>';
  list.insertBefore(revealRow, extraRows[0]);

  var button = revealRow.querySelector('button');
  button.setAttribute('aria-controls', extraRows.map(function (row) {
    return row.id;
  }).join(' '));

  button.addEventListener('click', function () {
    extraRows.forEach(function (row) { row.hidden = false; });
    button.setAttribute('aria-expanded', 'true');
    var restoreFocus = document.activeElement === button;
    revealRow.hidden = true;
    if (restoreFocus) {
      var firstLink = extraRows[0].querySelector('.body-section-158-read-more');
      if (firstLink) firstLink.focus({ preventScroll: true });
    }
  });
})();
