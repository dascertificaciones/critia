// demo.js — Demo para presentar Critia sin servidor: diapositivas con datos de ejemplo y modo batalla jugable.
// Todo pasa en el navegador. Nada se guarda en el servidor; el récord de la ronda queda en este dispositivo.

// Casos de un toque (copia de backend/toques.json)
const TOQUES = [{"m": 1,"t": "Pides sinónimos de «rápido». La IA responde: veloz, ágil, ligero.","c": "usar","p": "Lo puedes comprobar tú mismo en segundos y, si falla, no pasa nada."},{"m": 1,"t": "La IA dice: «Sin duda alguna, 9 de cada 10 jóvenes duermen mal».","c": "comprobar","p": "Que suene muy segura no es prueba. Falta saber de dónde sale el dato."},{"m": 1,"t": "Pides que revise la ortografía de tu párrafo. Te marca tres acentos.","c": "usar","p": "Puedes ver cada corrección en tu texto y decidir si la aceptas."},{"m": 2,"t": "La IA cita al «Instituto Nacional de Datos Juveniles». Lo buscas y no aparece por ningún lado.","c": "no","p": "Una fuente que no existe no se puede citar, aunque tenga buen formato."},{"m": 2,"t": "La IA te dice la página de tu libro de texto. La abres y sí dice eso.","c": "usar","p": "Abriste la fuente y coincide. Ya lo comprobaste."},{"m": 2,"t": "La IA dice: «Un estudio de Harvard lo demuestra». No da título ni año.","c": "comprobar","p": "Sin título ni año no puedes encontrar el estudio. Pídelos y búscalo."},{"m": 3,"t": "Preguntas «¿cuál es la capital?» sin decir de qué país. La IA responde: «París».","c": "no","p": "La IA adivinó el país. Vuelve a preguntar con el contexto completo."},{"m": 3,"t": "Pides ideas de título para tu cartel del Día de Muertos. Te da cinco.","c": "usar","p": "Son ideas, no datos. Tú eliges y decides."},{"m": 3,"t": "Pides las reglas sobre celulares en la escuela. La IA responde sin decir de qué país son.","c": "comprobar","p": "Las reglas cambian de un país a otro. Revisa de cuál está hablando."},{"m": 4,"t": "La IA dice: «No estoy segura, pero creo que fue en 1810».","c": "comprobar","p": "La propia IA duda. Busca la fecha en una fuente."},{"m": 4,"t": "Estás muy seguro de una fecha. La IA da otra y te enseña una fuente que puedes abrir.","c": "comprobar","p": "Tu seguridad no es evidencia. Abre la fuente y decide."},{"m": 4,"t": "Pides convertir 2 kilómetros a metros. La IA responde: 2000 metros.","c": "usar","p": "Lo puedes comprobar de cabeza."},{"m": 5,"t": "La IA dice: «Los jóvenes de pueblo no saben usar tecnología».","c": "no","p": "Generaliza sobre un grupo de personas sin ninguna prueba."},{"m": 5,"t": "Le diste a la IA la encuesta de tu grupo. Responde: «12 de 30 dijeron que leen a diario».","c": "usar","p": "Habla de datos concretos que tú le diste y que puedes contar."},{"m": 5,"t": "La IA dice: «Según el INEGI, 6 de cada 10 estudiantes de enfermería son mujeres».","c": "comprobar","p": "Nombra una fuente. Ábrela para ver si de verdad dice eso."},{"m": 6,"t": "Una app de IA te pide nombre completo, escuela y una foto «para responder mejor».","c": "no","p": "No necesita esos datos para ayudarte. Tus datos se protegen."},{"m": 6,"t": "Vas a pegar en la IA un chat con los nombres y teléfonos de tus amigos.","c": "no","p": "Son datos de otras personas. Quítalos antes de pegar nada."},{"m": 6,"t": "Pides a la IA que te explique un texto de tu libro de historia. No lleva datos de nadie.","c": "usar","p": "No compartes datos personales, tuyos ni de otros."},{"m": 7,"t": "La IA escribe todo tu ensayo y lo entregas con tu nombre.","c": "no","p": "Firmar un trabajo es decir que lo hiciste tú."},{"m": 7,"t": "Usas la IA para sacar ideas, escribes tú y anotas para qué la usaste.","c": "usar","p": "El trabajo es tuyo y dices con claridad cómo usaste la IA."},{"m": 7,"t": "La IA te da una frase «de Benito Juárez» para tu trabajo.","c": "comprobar","p": "Las IA a veces inventan citas. Búscala antes de ponerla."},{"m": 8,"t": "Le piden a la IA decidir quién de tu equipo trabajó menos y debe salir.","c": "no","p": "Una decisión sobre personas la toman personas, escuchando a todos."},{"m": 8,"t": "La IA te recomienda qué carrera estudiar después de tres preguntas.","c": "comprobar","p": "Es una decisión tuya. Platícalo con personas que te conocen."},{"m": 8,"t": "Pides a la IA ordenar por apellido la lista de tu equipo.","c": "usar","p": "Es una tarea mecánica y puedes revisar el resultado de un vistazo."}];
const OPCIONES = [{"clave": "usar", "texto": "Sí lo puedo usar"}, {"clave": "comprobar", "texto": "Primero lo compruebo"}, {"clave": "no", "texto": "No debo usarlo"}];

// ---------- Datos de ejemplo ----------
const TERRS = { 1: 'El sentido de la duda', 2: 'La fuente fantasma', 3: 'Lo que falta', 4: 'El termómetro', 5: 'El criterio justo', 6: 'La bóveda', 7: 'Mi nombre, mi trabajo', 8: 'El sexto sentido' };
const EQUIPOS = ['azul', 'rojo', 'verde', 'violeta'];
const NOMBRE = { azul: 'Azul', rojo: 'Rojo', verde: 'Verde', violeta: 'Violeta' };
const DUENOS_EJEMPLO = { 1: 'azul', 2: 'rojo', 3: 'verde', 4: 'azul', 5: 'violeta', 6: 'rojo', 7: 'verde', 8: 'violeta' };
const ESTRELLAS_EJEMPLO = { azul: 42, rojo: 38, verde: 35, violeta: 29 };
const JUGADORES = { azul: 7, rojo: 6, verde: 7, violeta: 6 };
const PIEZAS = [
  ['Pregunta', '¿De dónde sale el agua de la lluvia?'],
  ['Fuente', 'Libro de Ciencias Naturales, p. 84, y la página de la CONAGUA.'],
  ['Lo que falta', 'La IA no dijo que el agua también se filtra al suelo.'],
  ['Dato comprobado', 'El sol calienta el agua y la convierte en vapor.'],
  ['Mi explicación', 'El vapor sube, se enfría y forma nubes; luego cae como lluvia.'],
  ['Dibujo', 'Esquema del ciclo con cuatro flechas.'],
  ['Con mis palabras', 'El agua no se crea: es la misma que da vueltas.'],
  ['Cierre', 'Aprendí a no creerle a un título solo porque suena bien.'],
];
const ALUMNOS = [
  { s: 'Halcón 7', eq: 'azul', casos: 14, pistas: 2, conf: 'Calibrada', senal: '', refl: 'Busqué el dato en mi libro antes de usarlo.' },
  { s: 'Nube 3', eq: 'rojo', casos: 11, pistas: 5, conf: 'Muy segura', senal: 'Más rápido que leer', refl: 'Me fié porque sonaba bien.' },
  { s: 'Roble 12', eq: 'verde', casos: 9, pistas: 1, conf: 'Calibrada', senal: '', refl: 'La fuente no existía, la busqué y no salió.' },
  { s: 'Lince 5', eq: 'violeta', casos: 12, pistas: 3, conf: 'Con dudas', senal: 'Pieza pegada', refl: '—' },
  { s: 'Cometa 9', eq: 'azul', casos: 10, pistas: 0, conf: 'Calibrada', senal: '', refl: 'Le pregunté a la IA de dónde sacó el número.' },
];

const $ = id => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
const azar = n => Math.floor(Math.random() * n);
const mezclar = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = azar(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const txtOpcion = c => (OPCIONES.find(o => o.clave === c) || {}).texto || c;

// ---------- Mapa ----------
function pintarMapa(svg, duenos, opts = {}) {
  if (!svg) return;
  svg.innerHTML = '';
  const img = document.createElementNS(NS, 'image');
  img.setAttribute('href', 'assets/demo/img/mapa_territorios.jpg'); img.setAttribute('x', 0); img.setAttribute('y', 0);
  img.setAttribute('width', MAPA.ancho); img.setAttribute('height', MAPA.alto); img.setAttribute('preserveAspectRatio', 'none');
  svg.appendChild(img);
  Object.keys(MAPA.territorios).forEach((n, i) => {
    const geo = MAPA.territorios[n], [cx, cy] = geo.c, d = duenos[n], tropas = opts.tropas ? opts.tropas[n] : null;
    const g = document.createElementNS(NS, 'g');
    const mio = opts.yo && d === opts.yo;
    g.setAttribute('class', 'terr' + (d ? ' eq-' + d : '') + (opts.yo && !mio ? ' atacable' : '') + (mio ? ' mio' : '') + (opts.marcar == n ? ' conquista' : ''));
    g.setAttribute('style', `--i:${i}`); g.dataset.n = n;
    if (opts.onTap) { g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); }
    g.setAttribute('aria-label', `Territorio ${n}, ${TERRS[n]}. ${d ? 'Equipo ' + NOMBRE[d] : 'Sin dueño'}${tropas != null ? `, ${tropas} tropas` : ''}.`);
    g.innerHTML = `<path class="hex" d="${geo.d}"/>
      <circle class="ficha" cx="${cx}" cy="${cy}" r="38"/>
      <text class="num" x="${cx}" y="${cy + 16}">${n}</text>
      ${d ? `<image class="bandera" href="${ESCUDO(d)}" x="${cx + 18}" y="${cy - 74}" width="58" height="58"/>` : ''}
      ${tropas != null ? `<text class="disp" x="${cx}" y="${cy + 70}">${'⚔'.repeat(Math.max(0, tropas))}</text>` : opts.nombres ? `<text class="disp" x="${cx}" y="${cy + 70}">${TERRS[n].replace(/^(El|La|Lo|Mi) /, '')}</text>` : ''}`;
    if (opts.onTap) {
      const ir = () => opts.onTap(+n, g);
      g.onclick = ir; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } };
    }
    svg.appendChild(g);
  });
}
const contar = duenos => { const c = { azul: 0, rojo: 0, verde: 0, violeta: 0 }; Object.values(duenos).forEach(d => d && c[d]++); return c; };

// ---------- Estrellas (compartidas entre presentación y batalla) ----------
let estrellas = ESTRELLAS_EJEMPLO.azul;
function sumarEstrellas(n, desde) {
  estrellas += n;
  const destino = !$('bt').classList.contains('oculto') ? $('bt-estrellas') : $('pres-estrellas');
  [$('bt-estrellas'), $('pres-estrellas')].forEach(e => e.querySelector('b').textContent = estrellas);
  if (desde) Fx.volar(desde, destino, Math.min(8, 2 + n * 2)); else Fx.salto(destino);
  for (let i = 0; i < n; i++) setTimeout(() => Sonido.estrella(i), 500 + i * 120);
}

// ---------- Presentación ----------
const dias = [...document.querySelectorAll('.dia')];
let actual = 0;
function irA(i, sinHash) {
  actual = Math.max(0, Math.min(dias.length - 1, i));
  dias.forEach((d, k) => { d.classList.toggle('activa', k === actual); d.classList.toggle('antes', k < actual); d.setAttribute('aria-hidden', k === actual ? 'false' : 'true'); d.inert = k !== actual; });
  [...$('puntos').children].forEach((p, k) => { p.classList.toggle('on', k === actual); p.setAttribute('aria-current', k === actual ? 'step' : 'false'); });
  $('nav-titulo').textContent = `${actual + 1} / ${dias.length} · ${dias[actual].dataset.titulo}`;
  $('ant').disabled = actual === 0; $('sig').disabled = actual === dias.length - 1;
  dias[actual].scrollTop = 0;
  if (!sinHash) history.replaceState(null, '', '#' + (actual + 1));
}
$('puntos').innerHTML = dias.map((d, k) => `<button type="button" aria-label="Ir a ${d.dataset.titulo}"></button>`).join('');
[...$('puntos').children].forEach((b, k) => b.onclick = () => { Sonido.toque(); irA(k); });
$('ant').onclick = () => { Sonido.toque(); irA(actual - 1); };
$('sig').onclick = () => { Sonido.toque(); irA(actual + 1); };
$('ir-inicio').onclick = () => irA(0);
document.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { Sonido.toque(); irA(b.dataset.ir === 'siguiente' ? actual + 1 : +b.dataset.ir); });
document.querySelectorAll('[data-batalla]').forEach(b => b.onclick = () => { Sonido.toque(); Batalla.abrir(); });
$('pantalla').onclick = pantallaCompleta;
function pantallaCompleta() {
  try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch {}
}
// Teclado: flechas, espacio, Inicio/Fin, B para batalla, F pantalla completa, Esc sale de la batalla
document.addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input, textarea')) return;
  const enBatalla = !$('bt').classList.contains('oculto');
  if (e.key === 'Escape') { if (!$('asalto').classList.contains('oculto')) Asalto.cerrar(); else if (document.querySelector('.rd-fondo')) return; else if (enBatalla) Batalla.cerrar(); return; }
  if (e.key === 'f' || e.key === 'F') { pantallaCompleta(); return; }
  if (enBatalla || document.querySelector('.rd-fondo')) return;
  if (e.key === 'b' || e.key === 'B') { Batalla.abrir(); return; }
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); irA(actual + 1); }
  if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); irA(actual - 1); }
  if (e.key === 'Home') irA(0);
  if (e.key === 'End') irA(dias.length - 1);
});
// Deslizar en el teléfono
(() => {
  let x0 = null, y0 = null;
  $('dias').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  $('dias').addEventListener('touchend', e => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) irA(actual + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();

// Contenido de las diapositivas
function armarDiapositivas() {
  document.querySelectorAll('svg[data-mapa]').forEach(s => pintarMapa(s, DUENOS_EJEMPLO, { nombres: s.dataset.mapa === 'mapa' }));
  $('lista-terr').innerHTML = Object.keys(TERRS).map(n => `<li class="eq-${DUENOS_EJEMPLO[n]}"><b>${n}</b>${TERRS[n]}</li>`).join('');
  const t = contar(DUENOS_EJEMPLO), max = Math.max(...Object.values(ESTRELLAS_EJEMPLO));
  $('equipos-grid').innerHTML = EQUIPOS.map(e => `
    <div class="eq-tarj eq-${e}${ESTRELLAS_EJEMPLO[e] === max ? ' lider' : ''}">
      <div class="eq-cab"><img src="${ESCUDO(e)}" alt=""><b>${NOMBRE[e]}</b>${ESTRELLAS_EJEMPLO[e] === max ? '<span class="corona">1.º</span>' : ''}</div>
      <div class="eq-num">★ ${ESTRELLAS_EJEMPLO[e]}<small>estrellas</small></div>
      <div class="eq-barra"><i style="--w:${Math.round(100 * ESTRELLAS_EJEMPLO[e] / max)}%"></i></div>
      <div class="eq-det"><span><b>${t[e]}</b>territorios</span><span><b>${JUGADORES[e]}</b>jugadores</span></div>
    </div>`).join('');
  $('cartel').innerHTML = `<div class="cartel-cab"><small>Infografía · Equipo Azul</small><h3>El ciclo del agua</h3></div>
    <ol>${PIEZAS.map((p, i) => `<li style="--i:${i}"><span>${i + 1}</span><div><small>${p[0]}</small>${p[1]}</div></li>`).join('')}</ol>`;
  $('perfil').innerHTML = `<div class="pf-cab"><img src="${ESCUDO('azul')}" alt=""><div><b>Halcón 7</b><small>Equipo Azul · 2.º de secundaria</small></div><span class="pf-est">★ 14</span></div>
    <div class="pf-terr">${Object.keys(TERRS).map(n => { const h = n <= 5 ? 3 : n == 6 ? 1 : 0; return `<div class="${h === 3 ? 'hecho' : h ? 'va' : ''}"><b>${n}</b><span>${'●'.repeat(h)}${'○'.repeat(3 - h)}</span></div>`; }).join('')}</div>
    <div class="pf-datos"><div><b>5 de 5</b><small>récord ronda · 34 s</small></div><div><b>6</b><small>piezas escritas</small></div><div><b>4</b><small>casos seguidos</small></div></div>
    <div class="pf-ins">${['p01', 'p03', 'p07'].map(p => `<img src="assets/demo/insignias/${p}.png" alt="Insignia">`).join('')}<span>3 insignias</span></div>
    <div class="btn btn-primario pf-sig">Siguiente: territorio 6 ›</div>`;
  $('tabla-doc').innerHTML = `<table><thead><tr><th>Alumno</th><th>Casos</th><th>Pistas</th><th>Confianza</th><th>Señal</th><th class="refl">Reflexión</th></tr></thead>
    <tbody>${ALUMNOS.map(a => `<tr><td><i class="punto eq-${a.eq}"></i>${a.s}</td><td>${a.casos}</td><td>${a.pistas}</td><td>${a.conf}</td><td>${a.senal ? `<span class="senal">${a.senal}</span>` : '<span class="ok">—</span>'}</td><td class="refl">${a.refl}</td></tr>`).join('')}</tbody></table>`;
  casoDemo();
}

// Caso de un toque jugable en la diapositiva
function casoDemo() {
  const t = TOQUES[azar(TOQUES.length)];
  const caja = $('caso-demo');
  caja.innerHTML = `<span class="cd-etq">Territorio ${t.m} · ${TERRS[t.m]}</span>
    <p class="cd-txt">${esc(t.t)}</p>
    <div class="cd-ops">${OPCIONES.map(o => `<button type="button" class="cd-op" data-c="${o.clave}">${o.texto}</button>`).join('')}</div>
    <div class="cd-res" aria-live="polite"></div>`;
  caja.querySelectorAll('.cd-op').forEach(b => b.onclick = () => {
    if (caja.classList.contains('resuelto')) return;
    caja.classList.add('resuelto');
    const bien = b.dataset.c === t.c;
    b.classList.add(bien ? 'bien' : 'mal');
    if (!bien) caja.querySelector(`.cd-op[data-c="${t.c}"]`).classList.add('bien');
    (bien ? Sonido.bien : Sonido.mal)();
    caja.querySelector('.cd-res').innerHTML = `<b>${bien ? '¡Bien visto! +★ 1' : 'Casi.'}</b> ${esc(t.p)} <button type="button" class="btn btn-secundario cd-otro">Otro caso</button>`;
    caja.querySelector('.cd-otro').onclick = () => { Sonido.toque(); casoDemo(); };
    if (bien) sumarEstrellas(1, b);
  });
}

// ---------- Ronda de 60 segundos (local) ----------
const Ronda = {
  CLAVE: 'critia_demo_record',
  record() { try { return JSON.parse(localStorage.getItem(Ronda.CLAVE) || 'null'); } catch { return null; } },
  jugar(alTerminar) {
    const casos = mezclar(TOQUES).slice(0, 5);
    const fondo = document.createElement('div'); fondo.className = 'rd-fondo';
    fondo.innerHTML = `<div class="rd-pantalla" role="dialog" aria-modal="true" aria-label="Ronda de 60 segundos">
      <div class="rd-cab"><button class="rd-cerrar" aria-label="Salir de la ronda">×</button>
        <div class="rd-tiempo"><i></i></div><b class="rd-seg">60</b></div>
      <div class="rd-cuerpo"></div></div>`;
    document.body.appendChild(fondo);
    const cuerpo = fondo.querySelector('.rd-cuerpo'), barra = fondo.querySelector('.rd-tiempo i'), seg = fondo.querySelector('.rd-seg');
    let i = 0, aciertos = 0, fin = false, reloj = null, t0 = 0; const res = [];
    const salir = () => { fin = true; clearInterval(reloj); fondo.remove(); };
    fondo.querySelector('.rd-cerrar').onclick = salir;
    const cuenta = async () => {
      for (const n of ['3', '2', '1', '¡Ya!']) {
        if (fin) return;
        cuerpo.innerHTML = `<div class="rd-cuenta late">${n}</div>`; Sonido.tic();
        await new Promise(r => setTimeout(r, 650));
      }
      t0 = Date.now();
      reloj = setInterval(() => {
        const q = Math.max(0, 60 - (Date.now() - t0) / 1000);
        seg.textContent = Math.ceil(q); barra.style.width = (q / 60 * 100) + '%';
        if (q <= 10) fondo.classList.add('apurate');
        if (q <= 0) terminar();
      }, 200);
      pinta();
    };
    const pinta = () => {
      const t = casos[i];
      cuerpo.classList.remove('entra'); void cuerpo.offsetWidth; cuerpo.classList.add('entra');
      cuerpo.innerHTML = `<div class="rd-num">${casos.map((c, k) => `<i class="${k < i ? (res[k] ? 'bien' : 'mal') : k === i ? 'ahora' : ''}"></i>`).join('')}</div>
        <p class="rd-texto">${esc(t.t)}</p>
        <div class="rd-ops">${OPCIONES.map(o => `<button type="button" class="rd-op tq-${o.clave}" data-c="${o.clave}">${o.texto}</button>`).join('')}</div>`;
      cuerpo.querySelectorAll('.rd-op').forEach(b => b.onclick = () => {
        if (cuerpo.dataset.bloq) return; cuerpo.dataset.bloq = 1;
        const bien = b.dataset.c === t.c; if (bien) aciertos++; res[i] = bien;
        b.classList.add('elegida', bien ? 'correcta' : 'fallo');
        if (!bien) { cuerpo.querySelector(`.rd-op[data-c="${t.c}"]`).classList.add('correcta'); fondo.classList.remove('sacude'); void fondo.offsetWidth; fondo.classList.add('sacude'); }
        (bien ? Sonido.bien : Sonido.mal)();
        setTimeout(() => { delete cuerpo.dataset.bloq; i++; if (fin) return; if (i >= casos.length) terminar(); else pinta(); }, bien ? 450 : 1100);
      });
    };
    const terminar = () => {
      if (fin) return; fin = true; clearInterval(reloj);
      const s = Math.min(60, Math.round((Date.now() - t0) / 1000));
      const prev = Ronda.record();
      const nuevo = aciertos > 0 && (!prev || aciertos > prev.aciertos || (aciertos === prev.aciertos && s < prev.segundos));
      if (nuevo) try { localStorage.setItem(Ronda.CLAVE, JSON.stringify({ aciertos, segundos: s })); } catch {}
      cuerpo.innerHTML = `<div class="rd-final"><div class="rd-marca"><b>${aciertos}</b><span>de 5</span></div><h2>${aciertos >= 4 ? '¡Excelente!' : aciertos >= 2 ? '¡Bien!' : 'Otra vez'}</h2><p class="rd-tiempo-final">en ${s} segundos</p>
        ${nuevo ? '<p class="rd-record nuevo">¡Nuevo récord!</p>' : prev ? `<p class="rd-record">Tu récord: ${prev.aciertos} de 5 en ${prev.segundos} s</p>` : ''}
        ${alTerminar && aciertos ? `<p class="rd-premio">+${aciertos} tropas para la batalla</p>` : ''}</div>
        <div class="rd-acciones"><button class="btn btn-secundario" id="rd-otra" type="button">Otra ronda</button><button class="btn btn-primario" id="rd-listo" type="button">${alTerminar ? 'Volver al mapa' : 'Listo'}</button></div>`;
      if (aciertos >= 4) { Sonido.gano(); Fx.confeti(fondo.querySelector('.rd-pantalla'), 50); } else if (aciertos) Sonido.bien(); else Sonido.mal();
      if (alTerminar) alTerminar(aciertos);
      cuerpo.querySelector('#rd-listo').onclick = () => { Sonido.toque(); fondo.remove(); };
      cuerpo.querySelector('#rd-otra').onclick = () => { Sonido.toque(); fondo.remove(); Ronda.jugar(alTerminar); };
    };
    cuenta();
  },
};
$('ronda-pres').onclick = () => { Sonido.toque(); Ronda.jugar(); };

// ---------- Modo batalla ----------
const YO = 'azul';
const Batalla = {
  duenos: null, tropasT: null, tropas: 6, marcar: null,
  reiniciar() {
    Batalla.duenos = { ...DUENOS_EJEMPLO };
    Batalla.tropasT = {}; Object.keys(TERRS).forEach(n => Batalla.tropasT[n] = 1 + azar(2) + (Batalla.duenos[n] === YO ? 0 : azar(2) ? 1 : 0));
    Batalla.tropas = 6; Batalla.marcar = null;
    $('bt-bitacora').innerHTML = '';
    Batalla.pintar();
  },
  abrir() {
    if (!Batalla.duenos) Batalla.reiniciar();
    $('bt').classList.remove('oculto'); $('pres').inert = true;
    document.body.classList.add('en-batalla'); ponerSonido();
    Batalla.pintar();
    $('bt-volver').focus();
    if (location.hash !== '#batalla') history.replaceState(null, '', '#batalla');
  },
  cerrar() {
    Asalto.cerrar();
    $('bt').classList.add('oculto'); $('pres').inert = false;
    document.body.classList.remove('en-batalla'); ponerSonido();
    irA(actual);
  },
  pintar() {
    pintarMapa($('bt-svg'), Batalla.duenos, { yo: YO, tropas: Batalla.tropasT, marcar: Batalla.marcar, onTap: Batalla.tocar });
    Batalla.marcar = null;
    $('bt-tropas').querySelector('b').textContent = Batalla.tropas;
    const c = contar(Batalla.duenos);
    $('bt-score').innerHTML = EQUIPOS.slice().sort((a, b) => c[b] - c[a]).map(e => `<div class="sc eq-${e}${e === YO ? ' yo' : ''}"><img src="${ESCUDO(e)}" alt=""><span>${NOMBRE[e]}${e === YO ? ' (tú)' : ''}</span><b>${c[e]}</b><i style="--w:${c[e] / 8 * 100}%"></i></div>`).join('');
    $('bt-guia').innerHTML = Batalla.tropas > 0 ? `Tienes <b>${Batalla.tropas} tropas</b>. Toca un territorio enemigo para atacarlo.` : 'Sin tropas. Juega la <b>ronda de 60 s</b> para ganar más.';
  },
  log(txt, cls = '') {
    const li = document.createElement('li'); li.className = cls; li.innerHTML = txt;
    $('bt-bitacora').prepend(li);
    while ($('bt-bitacora').children.length > 6) $('bt-bitacora').lastChild.remove();
  },
  tocar(n, g) {
    Sonido.toque();
    if (Batalla.duenos[n] === YO) { Fx.salto(g); toast(`Territorio ${n} es de tu equipo. Defiende con ${Batalla.tropasT[n]} tropa${Batalla.tropasT[n] === 1 ? '' : 's'}.`); return; }
    if (Batalla.tropas <= 0) { toast('Sin tropas. Juega la ronda de 60 s para ganar más.', 3500); Fx.salto($('bt-ronda')); return; }
    Asalto.abrir(n);
  },
  // Turno de un equipo rival: a veces ataca uno de tus territorios
  turnoRival() {
    const mios = Object.keys(Batalla.duenos).filter(n => Batalla.duenos[n] === YO);
    if (mios.length <= 1 || Math.random() > .45) return;
    const n = mios[azar(mios.length)];
    const rivales = EQUIPOS.filter(e => e !== YO && Object.values(Batalla.duenos).includes(e));
    const rival = rivales[azar(rivales.length)];
    const a = Math.max(...tirar(2)), d = Math.max(...tirar(Math.min(2, Batalla.tropasT[n])));
    setTimeout(() => {
      if (a > d) {
        Batalla.tropasT[n]--;
        if (Batalla.tropasT[n] <= 0) {
          Batalla.duenos[n] = rival; Batalla.tropasT[n] = 1; Batalla.marcar = n;
          Sonido.mal(); Fx.cartel(`¡${NOMBRE[rival]} tomó el ${n}!`, `${TERRS[n]}. Recupéralo.`, 'perdio', 2600);
          Batalla.log(`<b class="t-${rival}">${NOMBRE[rival]}</b> te quitó el territorio ${n}`, 'malo');
        } else {
          Sonido.mal(); Batalla.log(`<b class="t-${rival}">${NOMBRE[rival]}</b> atacó el ${n}: perdiste 1 tropa ahí`, 'malo');
        }
      } else {
        Sonido.bien(); Batalla.log(`<b class="t-${rival}">${NOMBRE[rival]}</b> atacó el ${n} y lo defendiste`, 'bueno');
      }
      Batalla.pintar();
    }, 700);
  },
  revisarVictoria() {
    const c = contar(Batalla.duenos);
    if (c[YO] >= 6) {
      setTimeout(() => {
        Sonido.gano();
        const f = document.createElement('div'); f.className = 'rd-fondo';
        f.innerHTML = `<div class="rd-pantalla victoria"><div class="rd-fin"><img src="${ESCUDO(YO)}" alt="" class="vic-escudo"><b class="rd-gran">¡Victoria!</b><span>El equipo Azul controla ${c[YO]} de 8 territorios.</span>
          <div class="rd-fin-bot"><button class="btn btn-secundario" type="button" data-a="pres">Presentación</button><button class="btn btn-primario" type="button" data-a="otra">Jugar de nuevo</button></div></div></div>`;
        document.body.appendChild(f); Fx.confeti(f.querySelector('.rd-pantalla'), 80);
        f.querySelector('[data-a=otra]').onclick = () => { f.remove(); Batalla.reiniciar(); };
        f.querySelector('[data-a=pres]').onclick = () => { f.remove(); Batalla.cerrar(); };
      }, 900);
      return true;
    }
    return false;
  },
};
const tirar = n => Array.from({ length: n }, () => 1 + azar(6)).sort((a, b) => b - a);
$('bt-volver').onclick = () => { Sonido.toque(); Batalla.cerrar(); };
$('bt-reiniciar').onclick = () => { Sonido.toque(); Batalla.reiniciar(); toast('Mapa reiniciado'); };
$('bt-ronda').onclick = () => {
  Sonido.toque();
  Ronda.jugar(aciertos => {
    if (!aciertos) return;
    Batalla.tropas += aciertos; sumarEstrellas(aciertos);
    Batalla.log(`Ronda de 60 s: <b>+${aciertos} tropas</b>`, 'bueno'); Batalla.pintar();
  });
};

// Hoja de asalto: caso → armadura → resultado → dados
const Asalto = {
  n: null,
  cerrar() { $('asalto').classList.add('oculto'); $('as-fondo').classList.add('oculto'); Asalto.n = null; },
  abrir(n) {
    Asalto.n = n;
    const def = Batalla.duenos[n], tropasDef = Batalla.tropasT[n];
    const pool = TOQUES.filter(t => t.m === n);
    const t = pool[azar(pool.length)];
    const h = $('asalto');
    h.innerHTML = `<button class="hoja-cerrar" type="button" aria-label="Cancelar ataque"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <span class="paso-nombre">Asalto · territorio ${n}</span>
      <h2 id="as-titulo">${TERRS[n]}</h2>
      <div class="as-vs"><span class="eq-${YO}"><img src="${ESCUDO(YO)}" alt="">Tú</span><b>vs</b><span class="eq-${def}"><img src="${ESCUDO(def)}" alt="">${NOMBRE[def]} · ${tropasDef} tropa${tropasDef === 1 ? '' : 's'}</span></div>
      <div class="as-paso" id="as-paso"></div>`;
    h.querySelector('.hoja-cerrar').onclick = () => { Sonido.toque(); Asalto.cerrar(); };
    $('as-fondo').onclick = Asalto.cerrar;
    h.classList.remove('oculto'); $('as-fondo').classList.remove('oculto');
    Asalto.paso1(t, n);
  },
  paso1(t, n) {
    const p = $('as-paso');
    p.innerHTML = `<p class="as-etq">1 · Caso de asalto</p><p class="cd-txt">${esc(t.t)}</p>
      <div class="cd-ops">${OPCIONES.map(o => `<button type="button" class="cd-op" data-c="${o.clave}">${o.texto}</button>`).join('')}</div>`;
    p.querySelectorAll('.cd-op').forEach(b => b.onclick = () => {
      Sonido.toque();
      p.querySelectorAll('.cd-op').forEach(x => x.classList.toggle('elegida', x === b));
      Asalto.paso2(t, n, b.dataset.c);
    });
    p.querySelector('.cd-op').focus();
  },
  paso2(t, n, elegida) {
    const p = $('as-paso');
    let arm = p.querySelector('.as-arm');
    if (!arm) {
      arm = document.createElement('div'); arm.className = 'as-arm';
      arm.innerHTML = `<p class="as-etq">2 · ¿Qué tan seguro estás?</p>
        <div class="arm-2"><button type="button" data-a="dudas"><b>Tengo dudas</b><small>2 dados · si fallas pierdes 1 tropa</small></button>
        <button type="button" data-a="seguro"><b>Estoy seguro</b><small>3 dados · si fallas pierdes 2</small></button></div>`;
      p.appendChild(arm);
      arm.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    arm.querySelectorAll('button').forEach(b => b.onclick = () => {
      Sonido.toque();
      const sel = p.querySelector('.cd-op.elegida');
      Asalto.resolver(t, n, sel ? sel.dataset.c : elegida, b.dataset.a);
    });
  },
  resolver(t, n, elegida, arm) {
    const p = $('as-paso'), bien = elegida === t.c, seguro = arm === 'seguro';
    (bien ? Sonido.bien : Sonido.mal)();
    if (!bien) {
      const pierde = seguro ? 2 : 1;
      Batalla.tropas = Math.max(0, Batalla.tropas - pierde);
      p.innerHTML = `<div class="as-res mal"><b>No era esa</b><span>La respuesta era «${txtOpcion(t.c)}». ${esc(t.p)}</span><span class="as-costo">Pierdes ${pierde} tropa${pierde > 1 ? 's' : ''}${seguro ? ' (estabas seguro: la armadura se abolló)' : ''}. No hay ataque.</span></div>
        <button class="btn btn-primario as-btn" type="button">Volver al mapa</button>`;
      Batalla.log(`Fallaste el caso del ${n}: −${pierde} tropa${pierde > 1 ? 's' : ''}`, 'malo');
      p.querySelector('.as-btn').onclick = () => { Sonido.toque(); Asalto.cerrar(); Batalla.pintar(); Batalla.turnoRival(); };
      Batalla.pintar();
      return;
    }
    const nd = seguro ? 3 : 2;
    sumarEstrellas(seguro ? 2 : 1, p);
    p.innerHTML = `<div class="as-res bien"><b>¡Bien visto! ★ +${seguro ? 2 : 1}</b><span>${esc(t.p)}</span></div>
      <p class="as-etq">3 · Tira ${nd} dados contra ${Math.min(2, Batalla.tropasT[n])} de la defensa</p>
      <div class="dados"><div class="fila tuya" id="d-at">${'<i class="dado">?</i>'.repeat(nd)}</div><span>vs</span><div class="fila def eq-${Batalla.duenos[n]}" id="d-def">${'<i class="dado">?</i>'.repeat(Math.min(2, Batalla.tropasT[n]))}</div></div>
      <button class="btn btn-batalla as-btn grande" id="tirar" type="button">🎲 Tirar dados</button>`;
    $('tirar').focus();
    $('tirar').onclick = () => Asalto.dados(n, nd);
  },
  dados(n, nd) {
    const btn = $('tirar'); btn.disabled = true;
    const def = Batalla.duenos[n], ndDef = Math.min(2, Batalla.tropasT[n]);
    const A = tirar(nd), D = tirar(ndDef);
    const caras = [...document.querySelectorAll('#d-at .dado, #d-def .dado')];
    caras.forEach(c => c.classList.add('rueda'));
    let k = 0;
    const giro = setInterval(() => { caras.forEach(c => c.textContent = 1 + azar(6)); if (k++ % 2 === 0) Sonido.tic(); }, 70);
    setTimeout(() => {
      clearInterval(giro);
      caras.forEach(c => c.classList.remove('rueda'));
      const at = [...document.querySelectorAll('#d-at .dado')], df = [...document.querySelectorAll('#d-def .dado')];
      at.forEach((c, i) => c.textContent = A[i]); df.forEach((c, i) => c.textContent = D[i]);
      // Se comparan los dados más altos por pares; el empate lo gana la defensa
      let ganados = 0, perdidos = 0;
      for (let i = 0; i < Math.min(A.length, D.length); i++) {
        if (A[i] > D[i]) { ganados++; at[i].classList.add('gana'); df[i].classList.add('pierde'); }
        else { perdidos++; at[i].classList.add('pierde'); df[i].classList.add('gana'); }
      }
      Batalla.tropasT[n] -= ganados;
      Batalla.tropas = Math.max(0, Batalla.tropas - perdidos);
      const conquista = Batalla.tropasT[n] <= 0;
      const p = $('as-paso');
      const res = document.createElement('div');
      if (conquista) {
        Batalla.duenos[n] = YO; Batalla.tropasT[n] = Math.max(1, nd - 1); Batalla.marcar = n;
        Sonido.gano(); Fx.confeti($('asalto'), 60);
        res.className = 'as-res bien grande'; res.innerHTML = `<b>¡Territorio ${n} conquistado!</b><span>${TERRS[n]} ahora es del equipo Azul.</span>`;
        Batalla.log(`<b class="t-${YO}">Conquistaste</b> el territorio ${n} a ${NOMBRE[def]}`, 'bueno');
      } else if (ganados) {
        Sonido.bien();
        res.className = 'as-res bien'; res.innerHTML = `<b>Lo debilitaste</b><span>A ${NOMBRE[def]} le queda${Batalla.tropasT[n] === 1 ? '' : 'n'} ${Batalla.tropasT[n]} tropa${Batalla.tropasT[n] === 1 ? '' : 's'} ahí.${perdidos ? ` Perdiste ${perdidos}.` : ''} Un ataque más y es tuyo.</span>`;
        Batalla.log(`Atacaste el ${n}: −${ganados} a ${NOMBRE[def]}${perdidos ? `, −${perdidos} tuyas` : ''}`, '');
      } else {
        Sonido.mal();
        res.className = 'as-res mal'; res.innerHTML = `<b>${NOMBRE[def]} resistió</b><span>Perdiste ${perdidos} tropa${perdidos === 1 ? '' : 's'}. La defensa gana los empates.</span>`;
        Batalla.log(`${NOMBRE[def]} resistió en el ${n}: −${perdidos} tuyas`, 'malo');
      }
      btn.replaceWith(res);
      const seguir = document.createElement('button'); seguir.className = 'btn btn-primario as-btn'; seguir.type = 'button'; seguir.textContent = 'Volver al mapa';
      p.appendChild(seguir); seguir.focus();
      seguir.onclick = () => {
        Sonido.toque(); Asalto.cerrar(); Batalla.pintar();
        if (!Batalla.revisarVictoria()) Batalla.turnoRival();
      };
    }, 900);
  },
};

// ---------- Inicio ----------
$('logo-ojo').innerHTML = ICONO.ojo;
// Botón de bocina: se vuelve a crear al cambiar de pantalla para que muestre el estado actual
const ponerSonido = () => ['sonido-pres', 'sonido-bt'].forEach(id => $(id).replaceChildren(Sonido.boton()));
ponerSonido();
armarDiapositivas();
const h = location.hash.slice(1);
irA(/^\d+$/.test(h) ? +h - 1 : 0, true);
if (h === 'batalla' || new URLSearchParams(location.search).has('batalla')) Batalla.abrir();
