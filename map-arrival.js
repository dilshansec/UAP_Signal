/* CRT map reveal animation and its matching sound effect. */
(function () {
  'use strict';

  let audioContext = null;
  let soundPending = false;

  function getAudioContext() {
    if (!audioContext) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) audioContext = new AudioContextClass();
    }
    return audioContext;
  }

  function synthesizeGlitchSound(ctx) {
    const master = ctx.createGain();
    const compressor = ctx.createDynamicsCompressor();
    master.gain.setValueAtTime(0.72, ctx.currentTime);
    compressor.threshold.setValueAtTime(-5, ctx.currentTime);
    compressor.knee.setValueAtTime(4, ctx.currentTime);
    compressor.ratio.setValueAtTime(10, ctx.currentTime);
    compressor.attack.setValueAtTime(0.002, ctx.currentTime);
    compressor.release.setValueAtTime(0.12, ctx.currentTime);
    master.connect(compressor);
    compressor.connect(ctx.destination);

    const t = ctx.currentTime;
    const layers = [
      { type: 'sawtooth', from: 1400, to: 4200, start: 0.02, duration: 0.12, volume: 0.18 },
      { type: 'triangle', from: 480, to: 95, start: 0.11, duration: 0.16, volume: 0.27 },
      { type: 'sine', from: 70, to: 28, start: 0, duration: 0.22, volume: 0.3 },
      { type: 'sine', from: 880, to: 220, start: 0.48, duration: 0.05, volume: 0.18 }
    ];

    for (const layer of layers) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = t + layer.start;
      osc.type = layer.type;
      osc.frequency.setValueAtTime(layer.from, start);
      osc.frequency.exponentialRampToValueAtTime(layer.to, start + layer.duration);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.setValueAtTime(layer.volume, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + layer.duration + 0.02);
      osc.connect(gain);
      gain.connect(master);
      osc.start(start);
      osc.stop(start + layer.duration + 0.03);
    }
  }

  function playGlitchSound() {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state !== 'running') {
      soundPending = true;
      ctx.resume().then(() => {
        if (soundPending && ctx.state === 'running') {
          soundPending = false;
          synthesizeGlitchSound(ctx);
        }
      }).catch(() => {});
      return;
    }
    soundPending = false;
    synthesizeGlitchSound(ctx);
  }

  function addSoundUnlock() {
    if (!soundPending) return;
    const ctx = getAudioContext();
    if (ctx) {
      ctx.resume().then(() => {
        if (soundPending && ctx.state === 'running') {
          soundPending = false;
          synthesizeGlitchSound(ctx);
        }
      }).catch(() => {});
    }
  }

  ['pointerdown', 'keydown', 'touchstart'].forEach(eventName => {
    window.addEventListener(eventName, addSoundUnlock, { passive: true });
  });

  function playMapReveal() {
    const mapArea = document.getElementById('map-area');
    if (!mapArea) return;

    const overlay = document.createElement('div');
    overlay.className = 'crt-spawn-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '<div class="crt-screen-flash"></div><div class="crt-scanlines"></div><div class="crt-center-spark"></div><div class="crt-shutter-top"><div class="crt-beam-top"></div></div><div class="crt-shutter-bottom"><div class="crt-beam-bottom"></div></div>';
    mapArea.appendChild(overlay);
    mapArea.classList.add('map-spawning');
    playGlitchSound();

    window.setTimeout(() => {
      overlay.remove();
      mapArea.classList.remove('map-spawning');
    }, 740);
  }

  window.addEventListener('uap-map-ready', playMapReveal, { once: true });
})();
