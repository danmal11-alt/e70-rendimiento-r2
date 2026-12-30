// Carga datos/datos.json y ofrece las funciones dash.* que usa index.html.
(() => {
  window.JUGADOR_INICIAL = 'ATHENA';
  let datos = null, estado = 'loading';
  const calcs = {}, cache = {}, dibujos = {};
  const pintar = (n) => document.querySelectorAll(`[data-draw="${n}"]`).forEach(dibujos[n]);
  const todo = () => Object.keys(dibujos).forEach(pintar);
  window.dash = {
    data(id) {
      if (estado !== 'ok') return {status: estado, data: []};
      if (id === 'datos') return {status: 'ok', data: datos};
      cache[id] ??= calcs[id].fn(datos);
      return {status: 'ok', data: cache[id]};
    },
    calc(id, c) { calcs[id] = c; },
    redibujar: todo,
    draw(n, f) { if (f) dibujos[n] = f; else pintar(n); },
  };
  addEventListener('DOMContentLoaded', () => fetch('datos/datos.json')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((j) => { datos = j.rows; estado = 'ok'; })
    .catch(() => { estado = 'error'; })
    .finally(todo));
  let ancho = innerWidth, t;
  addEventListener('resize', () => { if (innerWidth === ancho) return; ancho = innerWidth; clearTimeout(t); t = setTimeout(todo, 150); });
})();
