/* Road Test Bootcamp — interactions
   - Lucide icon init
   - FAQ accordion (single-open)
   - Announcement bar dismiss (persisted)
   - Footer year
*/
(function () {
  'use strict';

  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // Lucide may load after this script (both are `defer`, order not guaranteed
  // across cache states), so try now and again on full load.
  initIcons();
  window.addEventListener('load', initIcons);

  // ---- FAQ accordion: single item open at a time ----
  var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  items.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      items.forEach(function (other) {
        other.classList.remove('open');
        var b = other.querySelector('.faq-q');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ---- Announcement bar dismiss ----
  var announce = document.getElementById('announce');
  var closeBtn = document.getElementById('announce-close');
  if (announce && closeBtn) {
    try {
      if (localStorage.getItem('rtbc_announce_dismissed') === '1') {
        announce.hidden = true;
      }
    } catch (e) { /* storage blocked — show bar */ }
    closeBtn.addEventListener('click', function () {
      announce.hidden = true;
      try { localStorage.setItem('rtbc_announce_dismissed', '1'); } catch (e) {}
    });
  }

  // ---- Footer year ----
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
