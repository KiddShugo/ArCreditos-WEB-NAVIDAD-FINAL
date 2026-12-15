/* AR Créditos · ESCENAS DE LOS BANNERS del inicio (assets/js/promos.js, assets/css/banners.css).
   Cada banner se arma por capas, así nada se borronea cuando algo se mueve:
     1. el fondo marrón con luces (assets/img/banners/<imagen>-escritorio.webp y -celular.webp), sin producto ni muñecos;
     2. el producto (assets/img/banners/<imagen>-producto.webp), sacado de la foto del catálogo;
     3. los muñecos de jengibre (assets/img/jengibre/), cada uno con su animación.
   Posición y tamaño en % del banner (x, y: esquina de arriba a la izquierda; w, h: ancho y alto).
   mov: saluda, salta, baila, gira, tambalea, esconde (se esconde detrás del producto), columpio, rebota o risa.
   detras: el muñeco va detrás del producto. sombra: lleva sombra en el piso. */
window.AR = window.AR || {};
window.AR.escenas = {
 "heladera": {
  "escritorio": {
   "producto": {
    "x": 62.882,
    "y": 3.5,
    "w": 12.319,
    "h": 86.0
   },
   "muñecos": [
    {
     "img": "heladera-escritorio-0",
     "x": 51.042,
     "y": 18.5,
     "w": 13.667,
     "h": 72.9,
     "mov": "tambalea",
     "detras": false,
     "sombra": true
    },
    {
     "img": "heladera-escritorio-1",
     "x": 75.708,
     "y": 51.2,
     "w": 12.25,
     "h": 40.6,
     "mov": "saluda",
     "detras": false,
     "sombra": true
    }
   ]
  },
  "celular": {
   "producto": {
    "x": 37.18,
    "y": 38.593,
    "w": 23.047,
    "h": 53.63
   },
   "muñecos": [
    {
     "img": "heladera-celular-0",
     "x": 14.907,
     "y": 47.926,
     "w": 25.648,
     "h": 45.63,
     "mov": "tambalea",
     "detras": false,
     "sombra": true
    },
    {
     "img": "heladera-celular-1",
     "x": 61.204,
     "y": 68.37,
     "w": 23.056,
     "h": 25.481,
     "mov": "saluda",
     "detras": false,
     "sombra": true
    }
   ]
  }
 },
 "freezer": {
  "escritorio": {
   "producto": {
    "x": 56.667,
    "y": 27.5,
    "w": 28.458,
    "h": 58.1
   },
   "muñecos": [
    {
     "img": "freezer-escritorio-0",
     "x": 72.375,
     "y": 6.1,
     "w": 11.542,
     "h": 21.9,
     "mov": "esconde",
     "detras": true,
     "sombra": false
    },
    {
     "img": "freezer-escritorio-1",
     "x": 49.292,
     "y": 46.4,
     "w": 14.833,
     "h": 45.3,
     "mov": "baila",
     "detras": false,
     "sombra": true
    },
    {
     "img": "freezer-escritorio-2",
     "x": 84.667,
     "y": 55.0,
     "w": 10.875,
     "h": 37.0,
     "mov": "salta",
     "detras": false,
     "sombra": true
    }
   ]
  },
  "celular": {
   "producto": {
    "x": 26.893,
    "y": 56.296,
    "w": 50.287,
    "h": 34.222
   },
   "muñecos": [
    {
     "img": "freezer-celular-0",
     "x": 54.537,
     "y": 43.778,
     "w": 20.463,
     "h": 12.963,
     "mov": "esconde",
     "detras": true,
     "sombra": false
    },
    {
     "img": "freezer-celular-1",
     "x": 13.796,
     "y": 67.481,
     "w": 26.111,
     "h": 26.667,
     "mov": "baila",
     "detras": false,
     "sombra": true
    },
    {
     "img": "freezer-celular-2",
     "x": 76.204,
     "y": 72.444,
     "w": 19.167,
     "h": 21.926,
     "mov": "salta",
     "detras": false,
     "sombra": true
    }
   ]
  }
 },
 "ps5": {
  "escritorio": {
   "producto": {
    "x": 55.213,
    "y": 13.0,
    "w": 29.033,
    "h": 76.8
   },
   "muñecos": [
    {
     "img": "ps5-escritorio-0",
     "x": 70.958,
     "y": 47.7,
     "w": 12.708,
     "h": 25.1,
     "mov": "esconde",
     "detras": true,
     "sombra": false
    },
    {
     "img": "ps5-escritorio-1",
     "x": 43.833,
     "y": 51.1,
     "w": 13.958,
     "h": 40.5,
     "mov": "gira",
     "detras": false,
     "sombra": true
    }
   ]
  },
  "celular": {
   "producto": {
    "x": 22.866,
    "y": 44.593,
    "w": 54.268,
    "h": 47.852
   },
   "muñecos": [
    {
     "img": "ps5-celular-0",
     "x": 52.315,
     "y": 66.222,
     "w": 23.981,
     "h": 15.63,
     "mov": "esconde",
     "detras": true,
     "sombra": false
    },
    {
     "img": "ps5-celular-1",
     "x": 1.389,
     "y": 68.296,
     "w": 26.296,
     "h": 25.407,
     "mov": "gira",
     "detras": false,
     "sombra": true
    }
   ]
  }
 },
 "iphone": {
  "escritorio": {
   "producto": {
    "x": 57.167,
    "y": 16.763,
    "w": 25.167,
    "h": 73.137
   },
   "muñecos": [
    {
     "img": "iphone-escritorio-0",
     "x": 79.75,
     "y": 51.1,
     "w": 14.708,
     "h": 40.5,
     "mov": "salta",
     "detras": false,
     "sombra": true
    },
    {
     "img": "iphone-escritorio-1",
     "x": 45.542,
     "y": 51.3,
     "w": 12.292,
     "h": 40.6,
     "mov": "saluda",
     "detras": false,
     "sombra": true
    }
   ]
  },
  "celular": {
   "producto": {
    "x": 26.574,
    "y": 47.027,
    "w": 47.037,
    "h": 45.565
   },
   "muñecos": [
    {
     "img": "iphone-celular-0",
     "x": 68.704,
     "y": 68.296,
     "w": 27.593,
     "h": 25.481,
     "mov": "salta",
     "detras": false,
     "sombra": true
    },
    {
     "img": "iphone-celular-1",
     "x": 4.537,
     "y": 68.444,
     "w": 24.907,
     "h": 25.407,
     "mov": "saluda",
     "detras": false,
     "sombra": true
    }
   ]
  }
 },
 "tv": {
  "escritorio": {
   "producto": {
    "x": 50.708,
    "y": 32.891,
    "w": 37.708,
    "h": 56.809
   },
   "muñecos": [
    {
     "img": "tv-escritorio-0",
     "x": 67.708,
     "y": 9.1,
     "w": 11.5,
     "h": 30.5,
     "mov": "columpio",
     "detras": false,
     "sombra": false
    },
    {
     "img": "tv-escritorio-1",
     "x": 39.083,
     "y": 53.7,
     "w": 13.125,
     "h": 38.4,
     "mov": "baila",
     "detras": false,
     "sombra": true
    },
    {
     "img": "tv-escritorio-2",
     "x": 88.333,
     "y": 55.1,
     "w": 11.792,
     "h": 37.1,
     "mov": "gira",
     "detras": false,
     "sombra": true
    }
   ]
  },
  "celular": {
   "producto": {
    "x": 19.352,
    "y": 62.839,
    "w": 61.019,
    "h": 30.642
   },
   "muñecos": [
    {
     "img": "tv-celular-0",
     "x": 46.852,
     "y": 50.296,
     "w": 18.426,
     "h": 17.481,
     "mov": "columpio",
     "detras": false,
     "sombra": false
    },
    {
     "img": "tv-celular-1",
     "x": 0.648,
     "y": 74.148,
     "w": 21.204,
     "h": 20.741,
     "mov": "baila",
     "detras": false,
     "sombra": true
    },
    {
     "img": "tv-celular-2",
     "x": 79.815,
     "y": 74.889,
     "w": 19.074,
     "h": 20.148,
     "mov": "gira",
     "detras": false,
     "sombra": true
    }
   ]
  }
 },
 "tablet": {
  "escritorio": {
   "producto": {
    "x": 52.647,
    "y": 32.0,
    "w": 34.205,
    "h": 57.9
   },
   "muñecos": [
    {
     "img": "tablet-escritorio-0",
     "x": 66.042,
     "y": 9.2,
     "w": 11.792,
     "h": 31.5,
     "mov": "rebota",
     "detras": false,
     "sombra": false
    },
    {
     "img": "tablet-escritorio-1",
     "x": 83.667,
     "y": 52.3,
     "w": 12.625,
     "h": 39.4,
     "mov": "tambalea",
     "detras": false,
     "sombra": true
    },
    {
     "img": "tablet-escritorio-2",
     "x": 44.167,
     "y": 53.9,
     "w": 11.083,
     "h": 38.1,
     "mov": "risa",
     "detras": false,
     "sombra": true
    }
   ]
  },
  "celular": {
   "producto": {
    "x": 20.659,
    "y": 60.074,
    "w": 58.683,
    "h": 33.111
   },
   "muñecos": [
    {
     "img": "tablet-celular-0",
     "x": 43.611,
     "y": 47.037,
     "w": 20.278,
     "h": 18.074,
     "mov": "rebota",
     "detras": false,
     "sombra": false
    },
    {
     "img": "tablet-celular-1",
     "x": 72.037,
     "y": 71.63,
     "w": 23.519,
     "h": 22.444,
     "mov": "tambalea",
     "detras": false,
     "sombra": true
    },
    {
     "img": "tablet-celular-2",
     "x": 6.019,
     "y": 72.519,
     "w": 19.167,
     "h": 22.0,
     "mov": "risa",
     "detras": false,
     "sombra": true
    }
   ]
  }
 }
};

/* GUIRNALDAS DE LUCES sobre cada producto: cada tira es [x inicial, y inicial, x final, y final, caída], en fracciones
   del producto (0 a 1). La caída es cuánto cuelga la tira en el medio. Las lamparitas titilan (banners.css). */
window.AR.guirnaldas = {
  heladera: [[0.06, 0.2, 0.94, 0.17, 0.07], [0.06, 0.44, 0.94, 0.41, 0.07], [0.06, 0.68, 0.94, 0.65, 0.07]],
  freezer: [[0.1, 0.5, 0.98, 0.38, 0.1], [0.1, 0.8, 0.98, 0.64, 0.08]],
  ps5: [[0.1, 0.3, 0.33, 0.26, 0.06], [0.1, 0.6, 0.33, 0.56, 0.06]],
  iphone: [[0.01, 0.45, 0.99, 0.37, 0.08], [0.01, 0.71, 0.99, 0.58, 0.08]],
  tv: [[0.0, 0.01, 0.2, 0.01, 0.05], [0.2, 0.01, 0.4, 0.01, 0.05], [0.4, 0.01, 0.6, 0.01, 0.05], [0.6, 0.01, 0.8, 0.01, 0.05], [0.8, 0.01, 1.0, 0.01, 0.05]],
  tablet: [[0.0, 0.6, 0.9, 0.55, 0.24]]
};
