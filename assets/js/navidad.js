/* AR Créditos · TEMPORADA NAVIDEÑA (assets/css/navidad.css)
   Agrega la decoración de fiestas sin tocar el HTML de las páginas:
   luces debajo del nombre, luces amarillas que caen, subrayado de bastón de caramelo y saludo en el pie.
   Para quitarla: borrar las dos líneas de navidad.css y navidad.js de cada página. */
(function () {
  'use strict';
  var html = document.documentElement;
  html.classList.add('xmas');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ORO = '#f3c74e';

  /* ---------------------------------------------------------------- luces debajo del nombre */
  var COLORES = ['#ff3b3b', '#ffc93c', '#2ecc71', '#3aa0ff'];
  function luces(n) {
    var paso = 100 / n, d = 'M0 2';
    var focos = '';
    for (var i = 0; i < n; i++) {
      var x0 = i * paso, mid = x0 + paso / 2, x1 = x0 + paso;
      d += 'Q' + mid.toFixed(2) + ' 14 ' + x1.toFixed(2) + ' 2';
      focos += '<i class="xm-bulb' + (i % 2 ? ' xm-bulb--b' : '') + '" style="left:' + mid.toFixed(2) + '%;--c:' + COLORES[i % 4] +
        ';--r:' + (i % 2 ? 8 : -8) + 'deg"></i>';
    }
    return '<span class="xm-lights" aria-hidden="true">' +
      '<svg viewBox="0 0 100 14" preserveAspectRatio="none" focusable="false"><path d="' + d + '" fill="none" stroke="#3d5a40" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>' +
      focos + '</span>';
  }

  var nombre = document.querySelector('.hdr__name');
  if (nombre && !nombre.querySelector('.xm-title')) {
    var texto = nombre.textContent.trim();
    nombre.innerHTML = '<span class="xm-title"><span class="xm-title__txt">' + texto + '</span>' + luces(9) + '</span>';
  }

  /* ---------------------------------------------------------------- saludo en el pie */
  var legal = document.querySelector('.footer__legal');
  if (legal && !document.querySelector('.xm-greet')) {
    var p = document.createElement('p');
    p.className = 'xm-greet';
    p.innerHTML =
      '<svg viewBox="0 0 24 28" width="22" height="26" aria-hidden="true" focusable="false">' +
        '<path d="M12 1l1.2 2.6 2.8.3-2.1 1.9.6 2.8L12 7.2 9.5 8.6l.6-2.8L8 3.9l2.8-.3Z" fill="' + ORO + '"/>' +
        '<path d="M12 7 5 15h3.5L4 21h16l-4.5-6H19Z" fill="#2f8f4e"/>' +
        '<rect x="10.5" y="21" width="3" height="4" fill="#7a5230"/>' +
        '<circle cx="9" cy="17" r="1.2" fill="#ff3b3b"/><circle cx="14.5" cy="12.5" r="1.1" fill="' + ORO + '"/><circle cx="15" cy="18.5" r="1.2" fill="#3aa0ff"/>' +
      '</svg>' +
      '<span><strong>¡Felices fiestas!</strong> Gracias a los comercios que confiaron en nosotros este año. Que el 2027 venga con muchas ventas.</span>';
    legal.parentNode.insertBefore(p, legal);
  }

  /* ---------------------------------------------------------------- luces amarillas que caen (en lugar de nieve) */
  if (quieto) return;
  var lienzo = document.createElement('canvas');
  lienzo.className = 'xm-snow';
  lienzo.setAttribute('aria-hidden', 'true');
  document.body.appendChild(lienzo);
  var ctx = lienzo.getContext('2d');
  var luzLista = [], W = 0, H = 0, dpr = 1, corriendo = false, ultimo = 0;

  function medir() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cuantas = Math.round(Math.min(70, Math.max(24, W / 22)));
    while (luzLista.length < cuantas) luzLista.push(nueva(true));
    luzLista.length = cuantas;
  }
  function nueva(enCualquierAltura) {
    var r = Math.random() * 1.8 + 1.2;
    return {
      x: Math.random() * W, y: enCualquierAltura ? Math.random() * H : -14,
      r: r, v: r * 9 + 10, fase: Math.random() * 6.28, amp: Math.random() * 14 + 4,
      brillo: Math.random() * 6.28, ritmo: Math.random() * 1.6 + 1.2
    };
  }
  function cuadro(t) {
    if (!corriendo) return;
    var dt = Math.min((t - (ultimo || t)) / 1000, .05); ultimo = t;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < luzLista.length; i++) {
      var l = luzLista[i];
      l.y += l.v * dt; l.fase += dt * .7; l.brillo += dt * l.ritmo;
      if (l.y > H + 14) { luzLista[i] = l = nueva(false); }
      var x = l.x + Math.sin(l.fase) * l.amp;
      var a = .55 + .45 * Math.sin(l.brillo);          // titila
      var halo = l.r * 5;
      var g = ctx.createRadialGradient(x, l.y, 0, x, l.y, halo);
      g.addColorStop(0, 'rgba(255,214,90,' + (.55 * a) + ')');
      g.addColorStop(1, 'rgba(255,190,40,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, l.y, halo, 0, 6.2832); ctx.fill();
      ctx.fillStyle = 'rgba(255,240,170,' + (.6 + .4 * a) + ')';
      ctx.beginPath(); ctx.arc(x, l.y, l.r, 0, 6.2832); ctx.fill();
    }
    requestAnimationFrame(cuadro);
  }
  function arrancar() { if (corriendo) return; corriendo = true; ultimo = 0; requestAnimationFrame(cuadro); }
  function frenar() { corriendo = false; }
  medir();
  window.addEventListener('resize', medir, { passive: true });
  document.addEventListener('visibilitychange', function () { document.hidden ? frenar() : arrancar(); });
  arrancar();
})();
