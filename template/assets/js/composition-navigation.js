(function () {
  'use strict';

  var configuration = document.getElementById('hospmed-composition-targets');
  if (!configuration) return;

  var composition = JSON.parse(configuration.textContent);
  var targets = composition.anchors;
  Object.keys(targets).forEach(function (name) {
    if (document.getElementById(name)) return;
    var section = document.getElementById(targets[name]);
    if (!section) return;

    var anchor = document.createElement('span');
    anchor.id = name;
    anchor.setAttribute('aria-hidden', 'true');
    anchor.style.cssText = 'position:absolute;inset:0 auto auto 0;display:block;width:0;height:0;margin:0;padding:0;border:0;overflow:hidden;pointer-events:none;scroll-margin-top:76px';
    section.append(anchor);
  });

  document.querySelectorAll('a[href^="#"], button[data-button-href^="#"]').forEach(function (action) {
    var attribute = action.hasAttribute('href') ? 'href' : 'data-button-href';
    var fragment = action.getAttribute(attribute).slice(1);
    var replacement = composition.redirects[fragment];
    if (!document.getElementById(fragment) && replacement && document.getElementById(replacement)) {
      action.setAttribute(attribute, '#' + replacement);
    }
  });
}());
