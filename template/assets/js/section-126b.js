'use strict';

document.querySelectorAll('#section-126b, #section-126c').forEach(section => {
  const videos = section && section.querySelector('.body-section-126-videos');
  if (!videos) return;
  const links = [...videos.querySelectorAll(':scope > .bootstrap-cell a')];
  if (links.length !== 4) return;

  // Reading order: top left, top right, bottom left, bottom right.
  const cards = [links[1], links[3], links[0], links[2]];
  const badge = document.createElement('div');
  badge.className = 'section-126b-asterisk';
  badge.setAttribute('aria-hidden', 'true');
  videos.appendChild(badge);

  const desktop = matchMedia('(min-width: 992px)');
  let hovered = null;
  let focused = null;

  function positionBadge() {
    if (!desktop.matches) return;
    const active = hovered ?? focused;
    const card = cards[active ?? 3].getBoundingClientRect();
    const grid = videos.getBoundingClientRect();
    const size = badge.getBoundingClientRect().width;
    let centerX = card.right + card.width * .58;
    let centerY = card.top + card.height / 2;

    if (active !== null) {
      centerX = card.left + card.width / 2;
      if (section.id === 'section-126c' && (active === 0 || active === 3)) {
        // Shift these hover positions 15 degrees around the photo's perimeter.
        const angle = (active === 0 ? 210 : 30) * Math.PI / 180;
        const radius = card.width * .4484;
        centerX += Math.cos(angle) * radius;
        centerY += Math.sin(angle) * radius;
      } else if (active === 3) {
        // Half the existing asterisk mask remains outside the round photo.
        centerX += card.width * .43698;
      } else {
        const diagonal = card.width * .4484 / Math.SQRT2;
        const direction = active === 1 ? 1 : -1;
        centerX += direction * diagonal;
        centerY += direction * diagonal;
      }
    }

    const x = centerX - grid.left - size / 2;
    const y = centerY - grid.top - size / 2;
    badge.style.transform = `translate(${x.toFixed(3)}px, ${y.toFixed(3)}px)`;
    badge.dataset.activeCard = active === null ? 'default' : String(active + 1);
  }

  cards.forEach((card, index) => {
    card.addEventListener('pointerenter', () => {
      hovered = index;
      positionBadge();
    });
    card.addEventListener('pointerleave', () => {
      hovered = null;
      positionBadge();
    });
    card.addEventListener('focus', () => {
      focused = index;
      positionBadge();
    });
    card.addEventListener('blur', () => {
      focused = null;
      positionBadge();
    });
  });

  positionBadge();
  requestAnimationFrame(() => badge.classList.add('is-ready'));
  window.addEventListener('resize', positionBadge, {passive: true});
  if (document.fonts) document.fonts.ready.then(positionBadge);
  if ('ResizeObserver' in window) new ResizeObserver(positionBadge).observe(videos);
});
