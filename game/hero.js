/* Hero banner: each time the pointer enters it, the key art plays its motion again. The art is an <img>, whose animation runs once per
   load, so a fresh copy is loaded off screen and swapped in. */
(function () {
  'use strict';
  var media = document.querySelector('.hero__media');
  var img = media && media.querySelector('img');
  if (!img) return;
  var base = (img.getAttribute('src') || '').split('?')[0], last = 0, pending = false;
  function replay() {
    var now = Date.now();
    if (pending || now - last < 500) return;
    pending = true; last = now;
    var next = new Image();
    var done = function () { img.src = next.src; pending = false; };
    next.onload = done;
    next.onerror = function () { pending = false; };
    next.src = base + '?r=' + now;
  }
  media.addEventListener('pointerenter', replay);
  media.addEventListener('click', replay);
})();
