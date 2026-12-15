/* AR Créditos · MUÑECOS DE JENGIBRE ANIMADOS de los banners del inicio (assets/js/promos.js, assets/css/banners.css).
   Cada muñeco es una imagen aparte en assets/img/jengibre/ que va encima de la foto del banner, en el lugar donde se borró su silueta.
   Posición y tamaño en % de la imagen del banner (x, y: esquina de arriba a la izquierda; w, h: ancho y alto).
   mov: balanceo (se mece), saltito (se estira hacia arriba), sentado, asoma (detrás del joystick) o pila (los dos apilados).
   Generado a partir de las imágenes originales de los banners. */
window.AR = window.AR || {};
window.AR.jengibre = {
 "heladera": {
  "escritorio": [
   {
    "img": "heladera-escritorio-0",
    "x": 51.042,
    "y": 18.5,
    "w": 13.667,
    "h": 72.9,
    "mov": "pila"
   },
   {
    "img": "heladera-escritorio-1",
    "x": 75.708,
    "y": 51.2,
    "w": 12.25,
    "h": 40.6,
    "mov": "saltito"
   }
  ],
  "celular": [
   {
    "img": "heladera-celular-0",
    "x": 14.907,
    "y": 47.926,
    "w": 25.648,
    "h": 45.63,
    "mov": "pila"
   },
   {
    "img": "heladera-celular-1",
    "x": 61.204,
    "y": 68.37,
    "w": 23.056,
    "h": 25.481,
    "mov": "saltito"
   }
  ]
 },
 "freezer": {
  "escritorio": [
   {
    "img": "freezer-escritorio-0",
    "x": 72.375,
    "y": 6.1,
    "w": 11.542,
    "h": 21.9,
    "mov": "sentado"
   },
   {
    "img": "freezer-escritorio-1",
    "x": 49.292,
    "y": 46.4,
    "w": 14.833,
    "h": 45.3,
    "mov": "saltito"
   },
   {
    "img": "freezer-escritorio-2",
    "x": 84.667,
    "y": 55.0,
    "w": 10.875,
    "h": 37.0,
    "mov": "balanceo"
   }
  ],
  "celular": [
   {
    "img": "freezer-celular-0",
    "x": 54.537,
    "y": 43.778,
    "w": 20.463,
    "h": 12.963,
    "mov": "sentado"
   },
   {
    "img": "freezer-celular-1",
    "x": 13.796,
    "y": 67.481,
    "w": 26.111,
    "h": 26.667,
    "mov": "saltito"
   },
   {
    "img": "freezer-celular-2",
    "x": 76.204,
    "y": 72.444,
    "w": 19.167,
    "h": 21.926,
    "mov": "balanceo"
   }
  ]
 },
 "ps5": {
  "escritorio": [
   {
    "img": "ps5-escritorio-0",
    "x": 70.958,
    "y": 47.7,
    "w": 12.708,
    "h": 25.1,
    "mov": "asoma"
   },
   {
    "img": "ps5-escritorio-1",
    "x": 43.833,
    "y": 51.1,
    "w": 13.958,
    "h": 40.5,
    "mov": "saltito"
   }
  ],
  "celular": [
   {
    "img": "ps5-celular-0",
    "x": 52.315,
    "y": 66.222,
    "w": 23.981,
    "h": 15.63,
    "mov": "asoma"
   },
   {
    "img": "ps5-celular-1",
    "x": 1.389,
    "y": 68.296,
    "w": 26.296,
    "h": 25.407,
    "mov": "saltito"
   }
  ]
 },
 "iphone": {
  "escritorio": [
   {
    "img": "iphone-escritorio-0",
    "x": 79.75,
    "y": 51.1,
    "w": 14.708,
    "h": 40.5,
    "mov": "balanceo"
   },
   {
    "img": "iphone-escritorio-1",
    "x": 45.542,
    "y": 51.3,
    "w": 12.292,
    "h": 40.6,
    "mov": "saltito"
   }
  ],
  "celular": [
   {
    "img": "iphone-celular-0",
    "x": 68.704,
    "y": 68.296,
    "w": 27.593,
    "h": 25.481,
    "mov": "balanceo"
   },
   {
    "img": "iphone-celular-1",
    "x": 4.537,
    "y": 68.444,
    "w": 24.907,
    "h": 25.407,
    "mov": "saltito"
   }
  ]
 },
 "tv": {
  "escritorio": [
   {
    "img": "tv-escritorio-0",
    "x": 67.708,
    "y": 9.1,
    "w": 11.5,
    "h": 30.5,
    "mov": "sentado"
   },
   {
    "img": "tv-escritorio-1",
    "x": 39.083,
    "y": 53.7,
    "w": 13.125,
    "h": 38.4,
    "mov": "saltito"
   },
   {
    "img": "tv-escritorio-2",
    "x": 88.333,
    "y": 55.1,
    "w": 11.792,
    "h": 37.1,
    "mov": "balanceo"
   }
  ],
  "celular": [
   {
    "img": "tv-celular-0",
    "x": 46.852,
    "y": 50.296,
    "w": 18.426,
    "h": 17.481,
    "mov": "sentado"
   },
   {
    "img": "tv-celular-1",
    "x": 0.648,
    "y": 74.148,
    "w": 21.204,
    "h": 20.741,
    "mov": "saltito"
   },
   {
    "img": "tv-celular-2",
    "x": 79.815,
    "y": 74.889,
    "w": 19.074,
    "h": 20.148,
    "mov": "balanceo"
   }
  ]
 },
 "tablet": {
  "escritorio": [
   {
    "img": "tablet-escritorio-0",
    "x": 66.042,
    "y": 9.2,
    "w": 11.792,
    "h": 31.5,
    "mov": "sentado"
   },
   {
    "img": "tablet-escritorio-1",
    "x": 83.667,
    "y": 52.3,
    "w": 12.625,
    "h": 39.4,
    "mov": "saltito"
   },
   {
    "img": "tablet-escritorio-2",
    "x": 44.167,
    "y": 53.9,
    "w": 11.083,
    "h": 38.1,
    "mov": "balanceo"
   }
  ],
  "celular": [
   {
    "img": "tablet-celular-0",
    "x": 43.611,
    "y": 47.037,
    "w": 20.278,
    "h": 18.074,
    "mov": "sentado"
   },
   {
    "img": "tablet-celular-1",
    "x": 72.037,
    "y": 71.63,
    "w": 23.519,
    "h": 22.444,
    "mov": "saltito"
   },
   {
    "img": "tablet-celular-2",
    "x": 6.019,
    "y": 72.519,
    "w": 19.167,
    "h": 22.0,
    "mov": "balanceo"
   }
  ]
 }
};
