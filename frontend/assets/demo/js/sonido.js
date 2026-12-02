// sonido.js — Respuesta inmediata a cada toque: sonidos cortos y vibración.
// Los sonidos se generan en el navegador (sin archivos). El alumno puede apagarlos con el botón de bocina;
// la preferencia queda en su dispositivo. La vibración solo funciona en teléfonos que la permiten.
const Sonido = {
  ctx: null,
  CLAVE: 'critia_sonido',
  activo() { try { return localStorage.getItem(Sonido.CLAVE) !== '0'; } catch { return true; } },
  fijar(on) { try { localStorage.setItem(Sonido.CLAVE, on ? '1' : '0'); } catch {} },
  audio() {
    if (!Sonido.activo()) return null;
    try {
      if (!Sonido.ctx) Sonido.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (Sonido.ctx.state === 'suspended') Sonido.ctx.resume();
      return Sonido.ctx;
    } catch { return null; }
  },
  // Una nota: frecuencia, inicio (s), duración (s), volumen y forma de onda
  nota(f, t = 0, d = 0.12, v = 0.18, tipo = 'sine') {
    const c = Sonido.audio(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + t;
    o.type = tipo; o.frequency.setValueAtTime(f, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g).connect(c.destination); o.start(t0); o.stop(t0 + d + 0.02);
  },
  vibrar(p) { if (Sonido.activo() && navigator.vibrate) try { navigator.vibrate(p); } catch {} },
  toque() { Sonido.nota(660, 0, 0.06, 0.08, 'triangle'); Sonido.vibrar(8); },
  bien() { Sonido.nota(660, 0, 0.12); Sonido.nota(990, 0.09, 0.2); Sonido.vibrar([18, 40, 18]); },
  mal() { Sonido.nota(220, 0, 0.18, 0.16, 'triangle'); Sonido.nota(175, 0.12, 0.24, 0.14, 'triangle'); Sonido.vibrar(90); },
  estrella(i = 0) { Sonido.nota(1180 + i * 90, 0, 0.09, 0.09, 'triangle'); },
  gano() { [523, 659, 784, 1047].forEach((f, i) => Sonido.nota(f, i * 0.09, 0.22, 0.16)); Sonido.vibrar([20, 50, 20, 50, 40]); },
  tic() { Sonido.nota(1400, 0, 0.03, 0.05, 'square'); },
  // Botón de bocina para encender o apagar los sonidos
  boton() {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn-sonido';
    const pinta = () => {
      const on = Sonido.activo();
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', on ? 'Sonido encendido. Tocar para apagar' : 'Sonido apagado. Tocar para encender');
      b.innerHTML = on
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
    };
    b.onclick = () => { Sonido.fijar(!Sonido.activo()); pinta(); if (Sonido.activo()) Sonido.bien(); };
    pinta();
    return b;
  },
};
