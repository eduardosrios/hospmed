'use strict';

(() => {
  const orbs = [...document.querySelectorAll('#section-98 .specialty-orb')];
  if (!orbs.length) return;
  const orientations = {
    southwest: [-135, 45, 0, -135, 45, 1],
    northwest: [-45, 135, 0, 135, -45, 0],
    northeast: [-135, 45, 1, -135, 45, 0],
    southeast: [-45, 135, 1, 135, -45, 1]
  };
  function update() {
    if (!matchMedia('(min-width: 992px)').matches) return;
    const diameter = orbs[0].getBoundingClientRect().width;
    if (!diameter) return;
    const center = diameter / 2;
    const scale = diameter / 232;
    const stroke = 5 * scale;
    const insetRadius = center - 24;
    const labelOuterRadius = center - 12;
    const point = (radius, angle) => {
      const radians = angle * Math.PI / 180;
      return `${center + radius * Math.cos(radians)} ${center + radius * Math.sin(radians)}`;
    };
    const arcPath = (radius, start, end, sweep) => `M ${point(radius, start)} A ${radius} ${radius} 0 0 ${sweep} ${point(radius, end)}`;
    orbs.forEach(orb => {
      const [start, end, sweep, labelStart, labelEnd, labelSweep] = orientations[orb.dataset.arcPosition];
      const svg = orb.querySelector('svg');
      const labelPath = orb.querySelector('defs path');
      const label = orb.querySelector('.specialty-orb__name');
      svg.setAttribute('viewBox', `0 0 ${diameter} ${diameter}`);
      orb.style.setProperty('--specialty-arc-stroke', `${stroke}px`);
      orb.style.setProperty('--specialty-initial-size', `${70 * scale}px`);
      orb.querySelector('.specialty-orb__arc').setAttribute('d', arcPath(insetRadius - stroke / 2, start, end, sweep));
      const initials = orb.querySelector('.specialty-orb__initials');
      initials.setAttribute('x', center);
      initials.setAttribute('y', 125 * scale);
      initials.querySelectorAll('tspan').forEach((span, index) => {
        span.setAttribute('x', center);
        span.setAttribute('y', (index ? 160 : 125) * scale);
      });
      let radius = labelOuterRadius - (labelSweep ? 16 : 4);
      for (let pass = 0; pass < 4; pass++) {
        const direction = labelSweep ? 1 : -1;
        const middle = labelStart + direction * 90;
        const angle = Math.max(180, (label.getComputedTextLength() + 16) / radius * 180 / Math.PI);
        const startPoint = point(radius, middle - direction * angle / 2);
        const endPoint = point(radius, middle + direction * angle / 2);
        labelPath.setAttribute('d', `M ${startPoint} A ${radius} ${radius} 0 ${angle > 180 ? 1 : 0} ${labelSweep} ${endPoint}`);
        let outerRadius = 0;
        for (let index = 0; index < label.getNumberOfChars(); index++) {
          const box = label.getExtentOfChar(index);
          for (const x of [box.x, box.x + box.width]) {
            for (const y of [box.y, box.y + box.height]) {
              outerRadius = Math.max(outerRadius, Math.hypot(x - center, y - center));
            }
          }
        }
        const overflow = outerRadius - labelOuterRadius;
        if (Math.abs(overflow) < .05) break;
        radius -= overflow;
      }
    });
  }
  update();
  if (document.fonts) document.fonts.ready.then(update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(orbs[0]);
  else window.addEventListener('resize', update, { passive: true });
})();
