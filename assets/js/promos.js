/* AR Créditos · DESTACADOS: la grilla de la página de inicio (sección #destacados).
   Muestra los productos que tienen el campo "destacado" en assets/data/productos.js, en ese orden,
   con las mismas tarjetas del catálogo (assets/js/catalogo.js). Los valores y plazos son los del catálogo.
   Cada tarjeta se agrega al carrito, se consulta por WhatsApp o lleva a la página del producto. */
(function () {
  const AR = (window.AR = window.AR || {});
  const C = AR.cat, UI = AR.ui;
  const root = document.querySelector('[data-vitrina]');
  if (!root || !C || !UI) return;
  const seccion = root.closest('section');
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lista = C.productos.filter((p) => p.destacado).sort((a, b) => a.destacado - b.destacado);
  if (!lista.length) { seccion.hidden = true; return; }
  AR.detalle?.usarLista(() => lista);

  /* ------------------------------------------------------------ grilla: las mismas tarjetas del catálogo */
  root.innerHTML = lista.map((p, i) => UI.tarjeta(p, i)).join('');
  const porId = (id) => lista.find((p) => p.id === id);
  root.addEventListener('click', (e) => {
    const li = e.target.closest('.pc');
    if (!li) return;
    const id = li.dataset.id;
    if (e.target.closest('[data-add]')) { AR.consulta.agregar(id); return; }
    const q = e.target.closest('[data-q]');
    if (q) { AR.consulta.fijar(id, AR.consulta.cantidad(id) + Number(q.dataset.q)); return; }
  });
  // si la lista cambia (desde acá, el detalle o el panel), se actualizan los botones de la tarjeta
  AR.consulta.on((d) => {
    root.querySelectorAll('.pc').forEach((li) => {
      const id = li.dataset.id;
      if (d.id && d.id !== id) return;
      const p = porId(id);
      if (!p) return;
      const f = document.activeElement;
      const foco = li.contains(f) ? (f.dataset.q || (f.matches('[data-add]') ? 'add' : null)) : null;
      li.classList.toggle('is-in', AR.consulta.cantidad(id) > 0);
      li.querySelector('.pc__actions').innerHTML = UI.acciones(p);
      if (foco) (li.querySelector(foco === 'add' ? '[data-q="1"]' : `[data-q="${foco}"]`) || li.querySelector('[data-add]') || li.querySelector('.pc__link'))?.focus();
    });
  });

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
