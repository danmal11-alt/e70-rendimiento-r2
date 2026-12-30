// Carga datos/compacto.json y ofrece las funciones dash.* que usa index.html.
// Las gráficas se dibujan solo cuando están por aparecer en pantalla.
(() => {
  window.JUGADOR_INICIAL = 'ATHENA';
  let datos = null, estado = 'loading';
  const calcs = {}, cache = {}, dibujos = {}, cerca = new Set(), pendientes = new Set();
  const pintar = (el) => { pendientes.delete(el); dibujos[el.dataset.draw]?.(el); };
  // Una gráfica por cuadro, para que la página siga respondiendo mientras dibuja.
  const cola = new Set();
  let turno = 0;
  const avanzar = () => {
    const el = cola.values().next().value;
    if (el) { cola.delete(el); pintar(el); }
    turno = cola.size ? requestAnimationFrame(() => setTimeout(avanzar)) : 0;
  };
  const encolar = (el) => { cola.add(el); if (!turno) turno = requestAnimationFrame(() => setTimeout(avanzar)); };
  const pedir = (el) => {
    if (el.matches('select')) encolar(el);
    else if (!el.classList.contains('ch')) pintar(el);
    else if (cerca.has(el)) encolar(el);
    else pendientes.add(el);
  };
  const todo = () => document.querySelectorAll('[data-draw]').forEach(pedir);
  const ojo = new IntersectionObserver((es) => es.forEach(({target: el, isIntersecting: si}) => {
    if (!si) { cerca.delete(el); return; }
    cerca.add(el);
    if (pendientes.has(el)) encolar(el);
  }), {rootMargin: '500px 0px'});
  window.dash = {
    data(id) {
      if (estado !== 'ok') return {status: estado, data: []};
      if (id === 'datos') return {status: 'ok', data: datos};
      cache[id] ??= calcs[id].fn(datos);
      return {status: 'ok', data: cache[id]};
    },
    calc(id, c) { calcs[id] = c; },
    redibujar: todo,
    draw(n, f) { if (f) dibujos[n] = f; else document.querySelectorAll(`[data-draw="${n}"]`).forEach(pedir); },
  };
  const carga = fetch('datos/compacto.json?v=4')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(({columnas, filas}) => { datos = filas.map((f) => Object.fromEntries(columnas.map((c, i) => [c, f[i]]))); estado = 'ok'; })
    .catch(() => { estado = 'error'; });
  addEventListener('DOMContentLoaded', () => carga.then(() => {
    todo();
    document.querySelectorAll('.ch[data-draw]').forEach((el) => ojo.observe(el));
  }));
  addEventListener('beforeprint', () => { document.querySelectorAll('.er details').forEach((e) => { e.open = true; }); [...pendientes, ...cola].forEach(pintar); });
  let ancho = innerWidth, t;
  addEventListener('resize', () => { if (innerWidth === ancho) return; ancho = innerWidth; clearTimeout(t); t = setTimeout(todo, 150); });
})();
