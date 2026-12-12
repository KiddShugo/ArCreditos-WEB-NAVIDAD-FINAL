/* AR Créditos · BANNERS DE DESTACADOS y bloque "Catálogo completo" de la página de inicio.
   Los banners son los productos con "destacado" y "banner" en assets/data/productos.js, en ese orden. Pasan solos
   cada 6 segundos; se frenan con el botón de pausa, con el mouse encima, con el foco adentro o si la persona
   usa las flechas, los puntos o el dedo. Con "reducir movimiento" no pasan solos. */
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
    const DURACION = 6000, VERSION = '202612112300';
    const ICONO_PAUSA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"/></svg>';
    const ICONO_SEGUIR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 3v10l8-5Z"/></svg>';
    const pista = root.querySelector('[data-banners-pista]');
    const puntos = root.querySelector('[data-banners-puntos]');
    const pausa = root.querySelector('[data-banners-pausa]');
    const n = lista.length;

    const banner = (p, i) => {
      const img = (v) => `assets/img/banners/${p.banner.imagen}-${v}.webp?v=${VERSION}`;
      return `<li class="banner" role="group" aria-roledescription="banner" aria-label="${i + 1} de ${n}">
        <picture><source media="(max-width: 767px)" srcset="${img('celular')}" width="1080" height="1350">
          <img class="banner__img" src="${img('escritorio')}" alt="${C.esc(p.nombre)} con galletitas de jengibre y luces cálidas" width="2400" height="1000" decoding="async" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></picture>
        <div class="banner__txt">
          <h3 class="banner__titulo">${C.esc(p.banner.titulo)}</h3>
          <p class="banner__datos"><span>Plazo: ${C.esc(C.textoPlazo(p))}</span><span>Valor informado: ${C.esc(C.textoValor(p))}</span></p>
          <a class="banner__btn" href="producto.html?id=${p.id}" aria-label="Ver más: ${C.esc(p.nombre)}">Ver más</a>
        </div>
      </li>`;
    };
    pista.innerHTML = lista.map(banner).join('');
    // copia del primero al final: del último se sigue hacia adelante sin rebobinar
    const copia = pista.firstElementChild.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true');
    copia.inert = true;
    pista.append(copia);
    puntos.innerHTML = lista.map((p, i) => `<button type="button" class="banners__punto" data-i="${i}" aria-label="Ver el banner ${i + 1}: ${C.esc(p.banner.titulo)}"></button>`).join('');

    let actual = 0, timer = 0, parado = reduce(), encima = false, visible = true;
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
      pausa.innerHTML = parado ? ICONO_SEGUIR : ICONO_PAUSA;
      pausa.setAttribute('aria-label', parado ? 'Reanudar los banners' : 'Pausar los banners');
    };
    const parar = () => { parado = true; pintarPausa(); programar(); };

    root.querySelectorAll('[data-banners-ir]').forEach((b) => b.addEventListener('click', () => { parar(); ir(actual + Number(b.dataset.bannersIr)); }));
    puntos.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { parar(); ir(Number(b.dataset.i)); } });
    pausa.addEventListener('click', () => { parado = !parado; pintarPausa(); programar(); });
    // deslizar con el dedo: al terminar se marca el que quedó (y la copia vuelve al primero)
    let fin = 0;
    pista.addEventListener('scroll', () => {
      clearTimeout(fin);
      fin = setTimeout(() => {
        const i = Math.round(pista.scrollLeft / ancho());
        if (i === n) saltar(0);
        if (i % n !== actual) marcar(i % n);
      }, 140);
    }, { passive: true });
    pista.addEventListener('touchstart', parar, { passive: true });
    const marco = root.querySelector('.banners__marco');
    marco.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { encima = true; programar(); } });
    marco.addEventListener('pointerleave', () => { encima = marco.contains(document.activeElement) && document.activeElement.matches(':focus-visible'); programar(); });
    marco.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) { encima = true; programar(); } });
    marco.addEventListener('focusout', () => { encima = marco.matches(':hover'); programar(); });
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
