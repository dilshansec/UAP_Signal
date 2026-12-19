/* CRT map reveal animation. */
(function () {
  'use strict';

  function playMapReveal() {
    const mapArea = document.getElementById('map-area');
    if (!mapArea) return;

    const overlay = document.createElement('div');
    overlay.className = 'crt-spawn-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '<div class="crt-screen-flash"></div><div class="crt-scanlines"></div><div class="crt-center-spark"></div><div class="crt-shutter-top"><div class="crt-beam-top"></div></div><div class="crt-shutter-bottom"><div class="crt-beam-bottom"></div></div>';
    mapArea.appendChild(overlay);
    mapArea.classList.add('map-spawning');

    window.setTimeout(() => {
      overlay.remove();
      mapArea.classList.remove('map-spawning');
    }, 740);
  }

  window.addEventListener('uap-map-ready', playMapReveal, { once: true });
})();
