/* Dropdowns for the main navigation: hover on desktop, click or tap everywhere, Esc to close */
(function () {
  var groups = Array.prototype.slice.call(document.querySelectorAll('.nav-dd'));
  function set(group, open) {
    group.classList.toggle('is-open', open);
    group.querySelector('.nav-dd-toggle').setAttribute('aria-expanded', String(open));
  }
  function closeOthers(keep) {
    groups.forEach(function (g) { if (g !== keep) set(g, false); });
  }
  var canHover = window.matchMedia('(hover: hover)');
  groups.forEach(function (g) {
    var toggle = g.querySelector('.nav-dd-toggle');
    g.addEventListener('mouseenter', function () { if (canHover.matches) { closeOthers(g); set(g, true); } });
    g.addEventListener('mouseleave', function () { if (canHover.matches) set(g, false); });
    toggle.addEventListener('click', function (e) {
      // a mouse click on an already hovered menu keeps it open
      var open = canHover.matches && e.detail > 0 ? true : !g.classList.contains('is-open');
      closeOthers(g);
      set(g, open);
    });
    g.addEventListener('focusout', function (e) { if (!g.contains(e.relatedTarget)) set(g, false); });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-dd')) closeOthers(null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    groups.forEach(function (g) {
      if (g.classList.contains('is-open')) { set(g, false); g.querySelector('.nav-dd-toggle').focus(); }
    });
  });
})();
