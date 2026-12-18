'use strict';
document.querySelectorAll('.avatar img').forEach(img => {
  const show = () => { img.hidden = false; img.previousElementSibling.hidden = true; };
  img.addEventListener('load', show);
  img.addEventListener('error', () => { img.hidden = true; });
  // Optional local team photos; missing images fall back to initials.
  if (img.dataset.optionalSrc) img.src = img.dataset.optionalSrc;
  if (img.complete && img.naturalWidth) show();
});
