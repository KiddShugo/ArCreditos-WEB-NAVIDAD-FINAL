/* AR Créditos · BANNERS DE DESTACADOS y bloque "Catálogo completo" de la página de inicio.
   Los banners son los productos con "destacado" y "banner" en assets/data/productos.js, en ese orden, y al final el
   saludo "Navidad AR" (bannerNavidad, abajo). Pasan solos cada 6 segundos y siguen pasando aunque la persona use
   las flechas, los puntos o el dedo (el conteo vuelve a empezar). Solo se frenan con el botón de pausa o mientras
   el teclado tiene el foco adentro. Con "reducir movimiento" cambian sin deslizarse. */
(function () {
  const AR = (window.AR = window.AR || {});
  const C = AR.cat;
  const seccion = document.getElementById('catalogo-completo');
  if (!C || !seccion) return;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  montarBanners(document.querySelector('[data-banners]'));

  function montarBanners(root) {
    if (!root) return;
    const lista = C.productos.filter((p) => p.destacado && p.banner).sort((a, b) => a.destacado - b.destacado);
    if (!lista.length) { root.hidden = true; return; }
    const DURACION = 6000, VERSION = '202612152300';
    const ICONO_PAUSA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"/></svg>';
    const ICONO_SEGUIR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 3v10l8-5Z"/></svg>';
    const pista = root.querySelector('[data-banners-pista]');
    const puntos = root.querySelector('[data-banners-puntos]');
    const pausa = root.querySelector('[data-banners-pausa]');
    const n = lista.length + 1;   // + el saludo de Navidad al final

    // escena por capas (assets/data/jengibre.js): fondo (la foto del banner), producto y muñecos de jengibre animados.
    // Hay una escena para escritorio y otra para celular; el CSS muestra la que corresponde.
    const escenas = AR.escenas || {};
    const pos = (o) => `left:${o.x}%;top:${o.y}%;width:${o.w}%;height:${o.h}%`;
    // guirnalda de luces sobre el producto (AR.guirnaldas): un SVG del tamaño del producto, con lamparitas que titilan.
    // El SVG usa un lienzo de 1000 de ancho con la misma proporción que el producto, así las lamparitas quedan redondas.
    const guirnalda = (clave, pr, v, ancho = 1000) => {
      const tiras = (AR.guirnaldas || {})[clave];
      if (!tiras) return '';
      const alto = ancho * (pr.h / pr.w) * (v === 'celular' ? 1350 / 1080 : 1000 / 2400);   // proporción alto/ancho del banner
      const r = 0.005 * 100 / pr.w * ancho;   // lamparita de 0,5 % del ancho del banner
      let cables = '', focos = '', k = 0;
      tiras.forEach(([x0, y0, x1, y1, caida]) => {
        const a = [x0 * ancho, y0 * alto], b = [x1 * ancho, y1 * alto];
        const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 2 * caida * alto];
        cables += `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}"/>`;
        const largo = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const cuantas = Math.max(3, Math.round(largo / (r * 7.5)));
        for (let i = 0; i <= cuantas; i++) {
          const t = i / cuantas, u = 1 - t;
          const x = u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], y = u * u * a[1] + 2 * u * t * c[1] + t * t * b[1];
          focos += `<g class="luz" style="--d:${((k++ * 0.37) % 1.9).toFixed(2)}s"><circle class="luz__halo" fill="url(#luz-${clave}-${v})" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 3).toFixed(1)}"/><circle class="luz__foco" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/></g>`;
        }
      });
      return `<svg class="escena__luces" viewBox="0 0 ${ancho} ${alto.toFixed(1)}" preserveAspectRatio="none" style="${pos(pr)}">
          <defs><radialGradient id="luz-${clave}-${v}"><stop offset="0" stop-color="#fff0c4" stop-opacity="1"/><stop offset=".3" stop-color="#ffc060" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a2e" stop-opacity="0"/></radialGradient></defs>
          <g class="luces__cable" style="stroke-width:${(r * 0.28).toFixed(2)}">${cables}</g>${focos}</svg>`;
    };
    const escena = (p) => ['escritorio', 'celular'].map((v) => {
      const e = (escenas[p.banner.imagen] || {})[v];
      if (!e) return '';
      const muñeco = (f, k) => `<img class="jengibre__m jengibre__m--${f.mov}${f.detras ? ' jengibre__m--detras' : ''}" src="assets/img/jengibre/${f.img}.webp?v=${VERSION}" alt="" decoding="async" loading="lazy" style="${pos(f)};--retraso:${(k * -0.45).toFixed(2)}s">`;
      const sombra = (f) => f.sombra ? `<span class="escena__sombra" style="left:${f.x + f.w * .08}%;top:${f.y + f.h * .955}%;width:${f.w * .84}%"></span>` : '';
      const pr = e.producto;
      const luces = guirnalda(p.banner.imagen, pr, v);
      return `<div class="escena escena--${v}">
          ${e.muñecos.map(sombra).join('')}<span class="escena__sombra escena__sombra--producto" style="left:${pr.x}%;top:${pr.y + pr.h * .975}%;width:${pr.w}%"></span>
          ${e.muñecos.map((f, k) => f.detras ? muñeco(f, k) : '').join('')}
          <img class="escena__producto" src="assets/img/banners/${p.banner.imagen}-producto.webp?v=${VERSION}" alt="" decoding="async" loading="lazy" style="${pos(pr)}">
          ${luces}
          ${e.muñecos.map((f, k) => f.detras ? '' : muñeco(f, k)).join('')}
        </div>`;
    }).join('');
    const banner = (p, i) => {
      const img = (v) => `assets/img/banners/${p.banner.imagen}-${v}.webp?v=${VERSION}`;
      return `<li class="banner" role="group" aria-roledescription="banner" aria-label="${i + 1} de ${n}">
        <picture><source media="(max-width: 767px)" srcset="${img('celular')}" width="1080" height="1350">
          <img class="banner__img" src="${img('escritorio')}" alt="${C.esc(p.nombre)} con galletitas de jengibre que se mueven" width="2400" height="1000" decoding="async" loading="lazy"></picture>
        <div class="escenas" aria-hidden="true">${escena(p)}</div>
        <div class="banner__txt">
          <h3 class="banner__titulo">${C.esc(p.banner.titulo)}</h3>
          <p class="banner__datos"><span>Plazo: ${C.esc(C.textoPlazo(p))}</span><span>Valor informado: ${C.esc(C.textoValor(p))}</span></p>
          <a class="banner__btn" href="producto.html?id=${p.id}" aria-label="Ver más: ${C.esc(p.nombre)}">Ver más</a>
        </div>
      </li>`;
    };
    // saludo de fin de año: fondo de azulejos y bastones dibujados en CSS/SVG (banners.css), sin producto ni botón
    const baston = (cls) => `<svg class="navidad-ar__baston ${cls}" viewBox="0 0 120 220" aria-hidden="true">
        <g class="navidad-ar__baston-g"><path class="navidad-ar__baston-base" d="M38 210V70a32 32 0 0 1 64 0v14"/>
        <path class="navidad-ar__baston-rayas" d="M38 210V70a32 32 0 0 1 64 0v14"/>
        <path class="navidad-ar__baston-brillo" d="M31 200V72a39 39 0 0 1 20-34"/></g></svg>`;
    const bannerNavidad = `<li class="banner navidad-ar" role="group" aria-roledescription="banner" aria-label="${n} de ${n}">
        ${baston('b1 rojo')}${baston('b2 negro')}${baston('b3 negro')}${baston('b4 negro')}${baston('b5 rojo')}
        <div class="navidad-ar__txt">
          <h3 class="navidad-ar__titulo">Navidad AR</h3>
          <p class="navidad-ar__sub">Sistema financiero de pago diario</p>
          <p class="navidad-ar__saludo">les desea <b>Felices Fiestas</b></p>
        </div>
      </li>`;
    pista.innerHTML = lista.map(banner).join('') + bannerNavidad;
    // copia del primero al final: del último se sigue hacia adelante sin rebobinar
    const copia = pista.firstElementChild.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true');
    copia.inert = true;
    pista.append(copia);
    puntos.innerHTML = [...lista.map((p) => p.banner.titulo), 'Navidad AR: Felices Fiestas']
      .map((t, i) => `<button type="button" class="banners__punto" data-i="${i}" aria-label="Ver el banner ${i + 1}: ${C.esc(t)}"></button>`).join('');

    let actual = 0, timer = 0, parado = false, encima = false, visible = true;
    const ancho = () => pista.clientWidth;
    const saltar = (i) => pista.scrollTo({ left: i * ancho(), behavior: 'instant' });
    const marcar = (i) => {
      actual = i;
      [...puntos.children].forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      [...pista.children].forEach((li, k) => { if (k < n) li.inert = k !== i; });
    };
    const ir = (i) => {
      if (i < 0) { saltar(n); i = n - 1; }
      else if (Math.round(pista.scrollLeft / ancho()) === n) { saltar(0); i = i > n ? 1 : i; }
      pista.scrollTo({ left: i * ancho(), behavior: reduce() ? 'instant' : 'smooth' });
      marcar(i % n);
      programar();
    };
    function programar() {
      clearTimeout(timer);
      if (!parado && !encima && visible && !document.hidden) timer = setTimeout(() => ir(actual + 1), DURACION);
    }
    const pintarPausa = () => {
      root.classList.toggle('banners--quietos', parado);
      pausa.innerHTML = parado ? ICONO_SEGUIR : ICONO_PAUSA;
      pausa.setAttribute('aria-label', parado ? 'Reanudar los banners' : 'Pausar los banners');
    };

    root.querySelectorAll('[data-banners-ir]').forEach((b) => b.addEventListener('click', () => ir(actual + Number(b.dataset.bannersIr))));
    puntos.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) ir(Number(b.dataset.i)); });
    pausa.addEventListener('click', () => { parado = !parado; pintarPausa(); programar(); });
    // deslizar con el dedo: al terminar se marca el que quedó (y la copia vuelve al primero)
    let fin = 0;
    pista.addEventListener('scroll', () => {
      clearTimeout(fin);
      fin = setTimeout(() => {
        const i = Math.round(pista.scrollLeft / ancho());
        if (i === n) saltar(0);
        if (i % n !== actual) marcar(i % n);
        programar();   // después de deslizar con el dedo, el conteo vuelve a empezar
      }, 140);
    }, { passive: true });
    const marco = root.querySelector('.banners__marco');
    // solo el foco del teclado lo frena (para poder leer y elegir); el mouse encima no
    marco.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) { encima = true; programar(); } });
    marco.addEventListener('focusout', () => { encima = false; programar(); });
    document.addEventListener('visibilitychange', programar);
    let w = ancho();
    addEventListener('resize', () => { if (ancho() !== w) { w = ancho(); saltar(actual); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; programar(); }, { threshold: 0.3 }).observe(marco);
    marcar(0);
    pintarPausa();
    programar();
  }

  /* ------------------------------------------------------------ cierre: el total del catálogo cuenta al aparecer */
  seccion.querySelectorAll('[data-total-productos]').forEach((el) => { el.textContent = C.productos.length; });
  seccion.querySelectorAll('[data-cat-ilu]').forEach((el) => {
    const cat = C.catPorId.get(el.dataset.catIlu);
    if (cat) el.innerHTML = AR.ilustracion(cat.ilustracion);
  });
  seccion.querySelectorAll('[data-cuenta-cat]').forEach((el) => {
    const n = C.cuenta((p) => p.categoria === el.dataset.cuentaCat);
    el.textContent = `${n} ${n === 1 ? 'producto' : 'productos'}`;
  });
  const contador = seccion.querySelector('[data-contar]');
  if (contador && !reduce() && 'IntersectionObserver' in window) {
    const fin = C.productos.length;
    contador.textContent = '0';
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let t0;
      const paso = (t) => {
        t0 ??= t;
        const k = Math.min(1, (t - t0) / 1300);
        contador.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
      setTimeout(() => { contador.textContent = fin; }, 2200);   // respaldo si la pestaña no anima
    }, { threshold: 0.6 });
    io.observe(contador);
  }

})();
