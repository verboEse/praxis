/**
 * OpenStreetMap is third-party content: nothing is requested from it until
 * the visitor clicks "Karte laden". The choice is not stored.
 */
(function () {
  'use strict';

  document.querySelectorAll('[data-map-src]').forEach((placeholder) => {
    const button = placeholder.querySelector('button');
    if (!button) return;

    button.hidden = false;
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.className = 'map-frame';
      frame.src = placeholder.dataset.mapSrc;
      frame.title = placeholder.dataset.mapTitle;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      placeholder.replaceWith(frame);
      frame.focus();
    });
  });
})();
