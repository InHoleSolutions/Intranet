/* ═══════════ 🎄 NAVIDAD · JS v2 (borrar al terminar la temporada) ═══════════ */
(function () {
  function init() {
    var host = document.getElementById('xmas-decor');
    if (!host || host.dataset.ready) return;
    host.dataset.ready = '1';
    var garland = host.querySelector('.xmas-garland');
    var fx      = host.querySelector('.xmas-fx');
    var rnd = function (a, b) { return a + Math.random() * (b - a); };

    // Halos de luz (dorado y rojo)
    var DEFS =
      '<defs>' +
      '<radialGradient id="xg-gold"><stop offset="0" stop-color="#fff6d0" stop-opacity=".9"/><stop offset=".35" stop-color="#ffd76a" stop-opacity=".4"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="xg-red"><stop offset="0" stop-color="#ff9a9a" stop-opacity=".9"/><stop offset=".35" stop-color="#ff2d2d" stop-opacity=".45"/><stop offset="1" stop-color="#e31e24" stop-opacity="0"/></radialGradient>' +
      '</defs>';

    // Guirnaldas en grupos (izquierda / centro / derecha) que esquivan el logo y el saludo.
    // Cada grupo es [inicio, fin] como fracción del ancho del header.
    function buildGarland() {
      var w = Math.round(garland.clientWidth);
      if (!w) return;
      var small = w < 640, mid = w < 1024;
      var groups = small ? [[.30, .70]]
                 : mid   ? [[.32, .60], [.84, 1.02]]
                         : [[-.02, .14], [.42, .58], [.88, 1.02]];
      var sag = small ? 7 : mid ? 11 : 16;      // caída de la curva
      var y0 = -3, depth = sag + 3;              // el cable nace por encima del borde
      var h = sag + 22, k = 0;
      var out = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + DEFS;

      groups.forEach(function (g) {
        var x0 = g[0] * w, x1 = g[1] * w, xm = (x0 + x1) / 2;
        var per = Math.max(3, Math.round((x1 - x0) / (small ? 36 : 50)));
        // Cable dorado
        out += '<path d="M' + x0.toFixed(1) + ' ' + y0 + 'Q' + xm.toFixed(1) + ' ' + (y0 + 2 * depth) + ' ' + x1.toFixed(1) + ' ' + y0 + '" fill="none" stroke="rgba(201,163,90,.9)" stroke-width="1.3"/>';

        for (var i = 1; i <= per; i++, k++) {
          var t = i / (per + 1), u = 1 - t;
          var x = u * u * x0 + 2 * u * t * xm + t * t * x1;
          var y = u * u * y0 + 2 * u * t * (y0 + 2 * depth) + t * t * y0;
          var gold = k % 2 === 0;                    // alterna dorado / rojo
          var col  = gold ? '#ffe3a0' : '#ff3b3b';
          var dur  = [2.6, 3.2, 3.8][k % 3];         // duración variada
          var del  = -((k * 0.47) % 3.2);            // delay escalonado por foco
          out += '<g class="xmas-bulb" style="animation-duration:' + dur + 's;animation-delay:' + del.toFixed(2) + 's">' +
                   '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 7).toFixed(1) + '" r="11" fill="url(#xg-' + (gold ? 'gold' : 'red') + ')"/>' +
                   '<rect x="' + (x - 1.7).toFixed(1) + '" y="' + y.toFixed(1) + '" width="3.4" height="3.4" rx=".7" fill="#b8934a"/>' +
                   '<ellipse cx="' + x.toFixed(1) + '" cy="' + (y + 7).toFixed(1) + '" rx="3.4" ry="4.2" fill="' + col + '"/>' +
                   '<ellipse cx="' + (x - 1).toFixed(1) + '" cy="' + (y + 5.6).toFixed(1) + '" rx=".9" ry="1.3" fill="#fff" opacity=".55"/>' +
                 '</g>';
        }
      });
      garland.innerHTML = out + '<' + '/svg>';
    }

    // Copos (cristales + puntitos) y destellos dorados; menos cantidad en pantallas pequeñas
    function buildFx() {
      var w = window.innerWidth;
      var nStar = w < 640 ? 5 : w < 1024 ? 9 : 14;
      var nDot  = w < 640 ? 5 : w < 1024 ? 8 : 12;
      var nSpk  = w < 640 ? 6 : w < 1024 ? 10 : 16;
      var html = '', i, s;

      for (i = 0; i < nStar; i++) {
        s = rnd(11, 22).toFixed(0);
        html += '<span class="xmas-flake" style="left:' + rnd(0, 98).toFixed(1) + '%;width:' + s + 'px;height:' + s + 'px;' +
                '--o:' + rnd(.3, .55).toFixed(2) + ';--dx:' + rnd(-20, 20).toFixed(0) + 'px;--rot:' + rnd(-160, 160).toFixed(0) + 'deg;' +
                'animation-duration:' + rnd(10, 18).toFixed(1) + 's;animation-delay:-' + rnd(0, 18).toFixed(1) + 's"></span>';
      }
      for (i = 0; i < nDot; i++) {
        s = rnd(2, 3.4).toFixed(1);
        html += '<span class="xmas-flake dot" style="left:' + rnd(0, 100).toFixed(1) + '%;width:' + s + 'px;height:' + s + 'px;' +
                '--o:' + rnd(.3, .6).toFixed(2) + ';--dx:' + rnd(-14, 14).toFixed(0) + 'px;' +
                'animation-duration:' + rnd(8, 14).toFixed(1) + 's;animation-delay:-' + rnd(0, 14).toFixed(1) + 's"></span>';
      }
      for (i = 0; i < nSpk; i++) {
        s = rnd(2, 3.2).toFixed(1);
        html += '<span class="xmas-spark" style="left:' + rnd(2, 98).toFixed(1) + '%;top:' + rnd(10, 88).toFixed(1) + '%;' +
                'width:' + s + 'px;height:' + s + 'px;' +
                'animation-duration:' + rnd(3, 6).toFixed(1) + 's;animation-delay:-' + rnd(0, 6).toFixed(1) + 's"></span>';
      }
      fx.innerHTML = html;
    }

    buildGarland();
    buildFx();

    var timer;
    window.addEventListener('resize', function () {
      clearTimeout(timer);
      timer = setTimeout(buildGarland, 200);
    });
  }

  // Se ejecuta aunque el script cargue antes o después del DOM
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();