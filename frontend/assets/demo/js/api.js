// api.js — llamadas a la API y sesión del alumno (localStorage)
const API = '/api';

// Escapa texto para insertarlo en HTML (todo lo que viene de usuarios o del modelo pasa por aquí)
function esc(v) { return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

async function api(ruta, metodo = 'GET', cuerpo = null, cabeceras = {}) {
  // el token de alumno (si hay sesión) viaja en todas las llamadas
  let tok = null; try { tok = (JSON.parse(localStorage.getItem('ss_alumno') || 'null') || {}).token; } catch {}
  const opciones = { method: metodo, headers: { 'Content-Type': 'application/json', ...(tok ? { 'X-Alumno': tok } : {}), ...cabeceras } };
  if (cuerpo) opciones.body = JSON.stringify(cuerpo);
  const r = await fetch(API + ruta, opciones);
  const datos = await r.json().catch(() => ({}));
  if (r.status === 401 && tok && !cabeceras['x-sesion'] && !cabeceras['x-admin']) { Sesion.borrar(); location.href = 'index.html'; }
  if (!r.ok) throw new Error(typeof datos.detail === 'string' ? datos.detail : `Error ${r.status}`);
  return datos;
}

const Sesion = {
  leer() {
    try { return JSON.parse(localStorage.getItem('ss_alumno') || 'null'); } catch { return null; }
  },
  guardar(alumno) {
    try { localStorage.setItem('ss_alumno', JSON.stringify(alumno)); } catch {}
  },
  borrar() {
    try { localStorage.removeItem('ss_alumno'); } catch {}
  },
  // Mapa (materia) en el que está trabajando el alumno dentro de su grupo
  mapa() { const a = Sesion.leer(); return a && a.mapa ? a.mapa : null; },
  elegirMapa(id) { const a = Sesion.leer(); if (!a) return; a.mapa = id; Sesion.guardar(a); },
  // Asegura que el alumno tenga la lista de mapas de su grupo y un mapa elegido
  async conMapas() {
    const a = Sesion.leer(); if (!a) return null;
    if (a.grupo && (!a.mapas || !a.mapas.length)) {
      try { const g = await api(`/grupo/${a.grupo}`); a.mapas = g.mapas || []; a.grupo_nombre = g.nombre; } catch {}
    }
    if (a.mapas && a.mapas.length && !a.mapas.some(m => m.id === a.mapa)) a.mapa = a.mapas[0].id;
    Sesion.guardar(a);
    return a;
  },
};

const ESCUDO = e => `assets/demo/equipos/${e}.png`;
const escudoHtml = (e, cls = 'escudo') => `<img class="${cls}" src="${ESCUDO(e)}" alt="Equipo ${e}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'ficha-equipo ${e}'}))">`;

function toast(msg, ms = 2500) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

function pintarCabecera(alumno, estrellas) {
  const el = document.getElementById('jugador');
  if (!el) return;
  if (!alumno) { el.innerHTML = ''; return; }
  el.innerHTML = `
    ${escudoHtml(esc(alumno.equipo))}
    <span>${esc(alumno.seudonimo)}</span>
    <span class="sentidos-pill">★ ${estrellas ?? 0}<small>estrellas</small></span>
    <button class="btn btn-enlace" id="salir">salir</button>`;
  document.getElementById('salir').onclick = () => { Sesion.borrar(); location.href = 'index.html'; };
}

// Barra de navegación del juego (Mapa, Equipo, Insignias). activo: 'mapa' | 'equipo' | 'insignias'
function navJuegoHtml(activo) {
  const a = Sesion.leer() || {};
  const equipo = a.grupo ? `tablero.html?grupo=${encodeURIComponent(a.grupo)}${a.mapa ? '&mapa=' + a.mapa : ''}` : 'tablero.html';
  const item = (clave, href, icono, texto) => `<a href="${href}" class="${activo === clave ? 'activo' : ''}"${activo === clave ? ' aria-current="page"' : ''}><span class="ico">${icono}</span>${texto}</a>`;
  return `<nav class="nav-juego" aria-label="Secciones">${item('mapa', 'index.html', ICONO.bandera, 'Mapa')}${item('equipo', equipo, ICONO.tablero, 'Equipo')}${item('insignias', 'insignias.html', ICONO.medalla, 'Insignias')}</nav>`;
}

// Convierte una página sencilla en pantalla de juego cuando hay un alumno con sesión:
// tema oscuro, sin cabecera ni pie de la portada, y con la barra de navegación abajo.
function modoJuego(activo) {
  const a = Sesion.leer();
  if (!a) return false;
  document.body.classList.add('juego', 'juego-pag');
  document.body.dataset.equipo = a.equipo;
  const c = document.querySelector('.contenedor');
  c.classList.add('app');
  const pie = document.createElement('div');
  pie.className = 'pie-juego';
  pie.innerHTML = navJuegoHtml(activo);
  c.appendChild(pie);
  return true;
}
