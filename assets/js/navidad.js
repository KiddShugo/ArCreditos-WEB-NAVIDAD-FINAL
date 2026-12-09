/* AR Créditos · TEMPORADA NAVIDEÑA (assets/css/navidad.css)
   Agrega la decoración de fiestas sin tocar el HTML de las páginas:
   gorro de Papá Noel en el sello y en el botón de WhatsApp, subrayado de bastón de caramelo en el menú
   y saludo en el pie.
   Para quitarla: borrar las dos líneas de navidad.css y navidad.js de cada página. */
(function () {
  'use strict';
  document.documentElement.classList.add('xmas');

  var ROJO = '#d42a2a', ROJO_OSC = '#a51c1c', ORO = '#f3c74e';

  /* ---------------------------------------------------------------- gorro de Papá Noel */
  var GORRO =
    '<svg viewBox="0 0 120 100" aria-hidden="true" focusable="false">' +
      '<path d="M18 74C22 44 38 18 62 10c18-6 38 2 46 26l-8 4c-6-12-14-16-20-14 8 16 14 32 18 48Z" fill="' + ROJO + '"/>' +
      '<path d="M62 10c18-6 38 2 46 26l-8 4c-6-12-14-16-20-14-10-4-14-10-18-16Z" fill="' + ROJO_OSC + '"/>' +
      '<path d="M32 70c4-22 12-38 26-48" stroke="#ff7a7a" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>' +
      '<rect x="10" y="66" width="98" height="24" rx="12" fill="#fff"/>' +
      '<path d="M18 82q9 4 18 0t18 0 18 0 18 0" stroke="#d9e0e8" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<g class="xm-pompon"><circle cx="104" cy="44" r="11" fill="#fff"/><circle cx="100" cy="40" r="4" fill="#eef2f6"/></g>' +
    '</svg>';

  function ponerGorro(el, clase) {
    if (!el || el.querySelector('.xm-hat')) return;
    var s = document.createElement('span');
    s.className = 'xm-hat ' + (clase || '');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = GORRO;
    el.appendChild(s);
  }
  ponerGorro(document.querySelector('.hdr__brand'), 'xm-hat--seal');
  ponerGorro(document.querySelector('.hdr__mini'), 'xm-hat--mini');
  ponerGorro(document.querySelector('.social-float__btn--wa'), 'xm-hat--wa');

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
})();
