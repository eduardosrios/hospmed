'use strict';

(() => {
  const orbs = [...document.querySelectorAll('#section-98 .specialty-orb')];
  if (!orbs.length) return;
  function update() {
    if (!matchMedia('(min-width: 992px)').matches) return;
    const diameter = orbs[0].getBoundingClientRect().width;
    if (!diameter) return;
    const center = diameter / 2;
    const scale = diameter / 232;
    const labelOuterRadius = center - 8;
    const point = (radius, angle) => {
      const radians = angle * Math.PI / 180;
      return `${center + radius * Math.cos(radians)} ${center + radius * Math.sin(radians)}`;
    };
    orbs.forEach(orb => {
      const svg = orb.querySelector('svg');
      const labelPath = orb.querySelector('defs path');
      const label = orb.querySelector('.specialty-orb__name');
      svg.setAttribute('viewBox', `0 0 ${diameter} ${diameter}`);
      orb.style.setProperty('--specialty-initial-size', `${70 * scale}px`);
      const initials = orb.querySelector('.specialty-orb__initials');
      initials.setAttribute('x', center);
      initials.setAttribute('y', 125 * scale);
      initials.querySelectorAll('tspan').forEach((span, index) => {
        span.setAttribute('x', center);
        span.setAttribute('y', (index ? 160 : 125) * scale);
      });
      let radius = labelOuterRadius - 4;
      for (let pass = 0; pass < 4; pass++) {
        const angle = Math.max(180, (label.getComputedTextLength() + 16) / radius * 180 / Math.PI);
        const startPoint = point(radius, 90 + angle / 2);
        const endPoint = point(radius, 90 - angle / 2);
        labelPath.setAttribute('d', `M ${startPoint} A ${radius} ${radius} 0 ${angle > 180 ? 1 : 0} 0 ${endPoint}`);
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
