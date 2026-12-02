// fx.js — Efectos visuales cortos: puntos que vuelan, confeti y carteles.
// Todos duran dos segundos o menos, se quitan solos y no corren si el dispositivo pide «reducir movimiento».
const Fx = {
  quieto: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  centro(el) { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; },
  // Puntos que salen de un elemento y vuelan hasta otro, que da un salto al recibirlos
  volar(de, a, n = 5, color = '#FFC857') {
    if (Fx.quieto || !de || !a || !de.animate) return Promise.resolve();
    const [x0, y0] = Fx.centro(de), [x1, y1] = Fx.centro(a), fin = [];
    for (let i = 0; i < n; i++) {
      const d = document.createElement('i'); d.className = 'fx-punto'; d.style.cssText = `left:${x0}px;top:${y0}px;background:${color}`;
      document.body.appendChild(d);
      const mx = (Math.random() - .5) * 110, my = -30 - Math.random() * 60;
      const an = d.animate([
        { transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 },
        { transform: `translate(calc(-50% + ${mx}px), calc(-50% + ${my}px)) scale(1.25)`, opacity: 1, offset: .3 },
        { transform: `translate(calc(-50% + ${x1 - x0}px), calc(-50% + ${y1 - y0}px)) scale(.5)`, opacity: .9 },
      ], { duration: 850, delay: i * 80, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' });
      fin.push(an.finished.catch(() => {}).then(() => d.remove()));
    }
    return Promise.all(fin).then(() => Fx.salto(a));
  },
  salto(el) { if (!el) return; el.classList.remove('fx-salto'); void el.offsetWidth; el.classList.add('fx-salto'); },
  confeti(caja, n = 40) {
    if (Fx.quieto || !caja) return;
    const colores = ['#FFC857', '#FF6B6B', '#4F8CFF', '#3DDC97', '#B28DFF'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'); p.className = 'cq-confeti';
      p.style.cssText = `left:${Math.random() * 100}%;background:${colores[i % 5]};animation-delay:${Math.random() * .5}s;animation-duration:${1.4 + Math.random()}s;transform:rotate(${Math.random() * 360}deg)`;
      caja.appendChild(p); setTimeout(() => p.remove(), 3200);
    }
  },
  // Cartel grande y breve en el centro de la pantalla. Se quita solo o con un toque.
  cartel(titulo, texto, cls = '', ms = 2400) {
    const c = document.createElement('div'); c.className = 'fx-cartel ' + cls; c.setAttribute('role', 'status');
    c.innerHTML = `<b>${titulo}</b>${texto ? `<span>${texto}</span>` : ''}`;
    document.body.appendChild(c);
    const fuera = () => { c.classList.add('sale'); setTimeout(() => c.remove(), 320); };
    c.onclick = fuera; setTimeout(fuera, ms);
    return c;
  },
};
