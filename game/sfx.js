/* Sound effects, made live with the Web Audio API (no audio files, so nothing to download or license).
   One click sound for every button, its own sound for the bag and its compartments,
   and a hammer-on-anvil sound for building and crafting. */
(function () {
  'use strict';
  var KEY = 'embyss.sfx.v1', ctx = null, master = null;
  var saved = (function () { try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return { vol: typeof o.vol === 'number' ? Math.max(0, Math.min(1, o.vol)) : 0.7, on: o.on !== false }; } catch (e) { return { vol: 0.7, on: true }; } })();
  var vol = saved.vol, enabled = saved.on;
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ vol: vol, on: enabled })); } catch (e) {} }
  function level() { return vol * vol * 0.9 * 1.75; }   /* squared, so the slider feels even to the ear */
  function ac() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      try { ctx = new C(); master = ctx.createGain(); master.gain.value = level(); var lim = ctx.createDynamicsCompressor(); lim.threshold.value = -8; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = 0.002; lim.release.value = 0.12; master.connect(lim); lim.connect(ctx.destination); } catch (e) { ctx = null; return null; }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  var noiseBuf = null;
  function noise(c) {
    if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(); s.buffer = noiseBuf; return s;
  }
  function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
  function tone(c, t, f0, f1, type, peak, dec) {
    var o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dec);
    env(g, t, 0.003, peak, dec); o.connect(g); g.connect(master); o.start(t); o.stop(t + dec + 0.05);
  }
  function burst(c, t, type, freq, q, peak, dec, sweepTo) {
    var s = noise(c), f = c.createBiquadFilter(), g = c.createGain(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dec);
    env(g, t, 0.004, peak, dec); s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * 0.5); s.stop(t + dec + 0.05);
  }
  var last = {};
  function gate(k, ms) { var n = Date.now(); if (last[k] && n - last[k] < ms) return false; last[k] = n; return true; }

  var SFX = {
    /* any button: a short, soft wooden tick */
    click: function (force) { var c = (enabled || force) && ac(); if (!c || !gate('click', 40)) return; var t = c.currentTime; tone(c, t, 520, 300, 'triangle', 0.22, 0.07); burst(c, t, 'bandpass', 2200, 1.2, 0.12, 0.03); },
    /* the bag: cloth and leather, a rustle that rises, then a buckle click */
    bag: function () { var c = enabled && ac(); if (!c || !gate('bag', 120)) return; var t = c.currentTime; burst(c, t, 'bandpass', 500, 0.8, 0.5, 0.28, 2400); burst(c, t + 0.14, 'highpass', 3500, 0.7, 0.14, 0.05); tone(c, t + 0.2, 180, 110, 'sine', 0.22, 0.1); },
    /* a compartment of the bag: a small zip / flap */
    compartment: function () { var c = enabled && ac(); if (!c || !gate('comp', 80)) return; var t = c.currentTime; burst(c, t, 'bandpass', 1400, 2, 0.32, 0.12, 3600); tone(c, t + 0.07, 260, 200, 'square', 0.05, 0.05); },
    /* building: hammer on an anvil, three strikes with a ring of inharmonic metal partials */
    build: function () {
      var c = enabled && ac(); if (!c || !gate('build', 400)) return; var t0 = c.currentTime + 0.01;
      [0, 0.26, 0.5].forEach(function (dt, i) {
        var t = t0 + dt, v = i === 2 ? 1 : 0.8;
        tone(c, t, 150, 70, 'sine', 0.55 * v, 0.14);                       /* the thud of the blow */
        burst(c, t, 'highpass', 2500, 0.8, 0.35 * v, 0.04);                 /* the hard click of contact */
        [1, 2.76, 5.4, 8.93].forEach(function (m, k) { tone(c, t, 880 * m * (1 + i * 0.012), 0, 'sine', (0.2 / (k + 1)) * v, 0.5 - k * 0.08); });   /* the ring */
      });
    }
  };
  SFX.vol = function () { return vol; };
  var prev = null;
  SFX.setVol = function (v) {
    vol = Math.max(0, Math.min(1, v)); save();
    if (master) master.gain.value = level();
    clearTimeout(prev); prev = setTimeout(function () { if (vol > 0 && enabled) SFX.click(); }, 120);   /* a click to hear the new level */
  };
  SFX.on = function () { return enabled; };
  SFX.setOn = function (v) { enabled = !!v; save(); if (enabled) { var c = ac(); if (c) SFX.click(true); } };
  window.EmbyssSfx = SFX;

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('button, a, [role=button]'); if (!t || t.disabled || t.getAttribute('aria-disabled') === 'true') return;
    var d = t.dataset || {};
    if (d.build !== undefined || d.craft !== undefined) SFX.build();
    else if (d.bagsec !== undefined) SFX.compartment();
    else if (d['do'] === 'bagtoggle') SFX.bag();
    else SFX.click();
  }, true);
})();
