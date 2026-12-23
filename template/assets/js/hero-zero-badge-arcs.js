(() => {
  'use strict';

  const desktop = matchMedia('(min-width: 992px)');
  const svgNamespace = 'http://www.w3.org/2000/svg';

  document.querySelectorAll('#hero-0 .hero-zero-forward').forEach(badge => {
    if (badge.querySelector('.hero-zero-badge-arc')) return;

    const arc = document.createElementNS(svgNamespace, 'svg');
    arc.classList.add('hero-zero-badge-arc');
    arc.setAttribute('viewBox', '0 0 208 208');
    arc.setAttribute('aria-hidden', 'true');
    arc.setAttribute('focusable', 'false');

    const path = document.createElementNS(svgNamespace, 'path');
    path.setAttribute('d', 'M 0.143 98.557 A 104 104 0 1 0 207.857 98.557');
    path.setAttribute('vector-effect', 'non-scaling-stroke');
    arc.appendChild(path);
    // Keep the overlapping count circle above the arc.
    badge.prepend(arc);

    function moveArc(event) {
      if (!desktop.matches || event.pointerType === 'touch') return;

      const angle = Number.parseFloat(getComputedStyle(arc).rotate);
      const stop = event.type === 'pointerenter' ? -180 : 0;
      // Continue counterclockwise on both entry and exit, including interruptions.
      const turns = Math.floor((angle - stop) / 360);
      arc.style.rotate = `${stop + turns * 360}deg`;
    }

    badge.addEventListener('pointerenter', moveArc);
    badge.addEventListener('pointerleave', moveArc);
  });
})();
