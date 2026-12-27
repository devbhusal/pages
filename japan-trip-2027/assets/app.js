'use strict';
document.querySelectorAll('[data-print]').forEach(button => button.addEventListener('click', () => window.print()));
document.querySelectorAll('.check input[type="checkbox"]').forEach(box => {
  const key = 'japan-trip-2027-booking-' + box.id;
  try { box.checked = localStorage.getItem(key) === 'true'; } catch (_) {}
  box.addEventListener('change', () => {
    try { localStorage.setItem(key, String(box.checked)); } catch (_) {}
  });
});
