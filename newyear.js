(() => {
  const css = document.createElement('style');
  css.textContent = '.ny{background:#000;text-align:center;padding:12px 10px;border-bottom:2px solid #eca83c;font:900 italic clamp(22px,4.5vw,40px)/1.15 Montserrat,sans-serif;color:#eca83c;text-transform:uppercase}.ny small{display:block;font:600 13px "Hanken Grotesk",sans-serif;color:#f7efe4;text-transform:none;margin-top:3px}.deco.d1,.deco.d2,.deco.d3,.deco.hat{display:none!important}#fw{position:fixed;inset:0;pointer-events:none;z-index:25;width:100%;height:100%}.lights{position:absolute;left:0;right:0;top:100%;height:14px;display:flex;justify-content:space-around}.lights i{width:8px;height:8px;border-radius:50%;background:#ffd27a;box-shadow:0 0 10px 3px #eca83c}';
  document.head.append(css);
  const hd = document.querySelector('header');
  const l = document.createElement('div'); l.className = 'lights'; l.innerHTML = '<i></i>'.repeat(innerWidth < 700 ? 14 : 34); hd.style.position='relative'; hd.append(l);
  const b = document.createElement('div'); b.className = 'ny'; b.innerHTML = 'Happy New Year 2027<small>New year, new tee. Order yours on WhatsApp.</small>';
  document.querySelector('main').prepend(b);
  const c = document.createElement('canvas'); c.id = 'fw'; document.body.append(c);
  const x = c.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, bursts = [], bits = [], next = 0, last = 0;
  const size = () => { w = innerWidth; h = innerHeight; c.width = w; c.height = h };
  addEventListener('resize', size); size();
  const add = (t, px, py) => bursts.push({ t, x: px ?? w * (Math.random() < .5 ? .04 + Math.random() * .22 : .74 + Math.random() * .22), y: py ?? h * (.18 + Math.random() * .45), r: (w < 700 ? 45 : 90) * (.7 + Math.random() * .5) });
  const paint = now => {
    x.clearRect(0, 0, w, h);
    if (now > next) { add(now); next = now + 650 }
    bursts = bursts.filter(b => now - b.t < 1400);
    for (const b of bursts) {
      const p = Math.max(0, (now - b.t) / 1400), e = 1 - Math.pow(1 - p, 3);
      x.globalAlpha = 1 - p * p; x.lineWidth = 2; x.lineCap = 'round';
      for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, o = b.r * e, n = o * .55, g = p * p * 22;
        x.strokeStyle = i % 3 ? '#ffc44d' : '#fff1cf';
        x.beginPath(); x.moveTo(b.x + Math.cos(a) * n, b.y + Math.sin(a) * n + g); x.lineTo(b.x + Math.cos(a) * o, b.y + Math.sin(a) * o + g); x.stroke(); }
    }
    const d = Math.min(.04, (now - last) / 1000 || 0); last = now;
    bits = bits.filter(q => now - q.t < 1900);
    for (const q of bits) {
      q.vy += 900 * d; q.vx *= 1 - 1.6 * d; q.vy *= 1 - 1.2 * d; q.x += q.vx * d; q.y += q.vy * d; q.a += q.s * d;
      x.save(); x.globalAlpha = Math.min(1, (1900 - (now - q.t)) / 500); x.translate(q.x, q.y); x.rotate(q.a);
      x.fillStyle = q.c; x.fillRect(-4, -2.5 * Math.abs(Math.cos(q.a * 2)), 8, 5 * Math.abs(Math.cos(q.a * 2)) + 1); x.restore();
    }
    x.globalAlpha = 1;
    if (!calm) requestAnimationFrame(paint);
  };
  // tap an empty spot: fireworks and party-popper confetti
  addEventListener('click', e => {
    if (calm || e.target.closest('a,button,input,select,textarea,label,summary,dialog,[role=button],#studio svg')) return;
    const t = performance.now(); add(t, e.clientX, e.clientY);
    for (let i = 0; i < 70; i++) { const a = -1.571 + (Math.random() - .5) * 2.6, v = 220 + Math.random() * 520;
      bits.push({ t, x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: Math.random() * 6, s: (Math.random() - .5) * 14, c: ['#ffc44d', '#b01030', '#f8efe4', '#ff7aa8', '#3fbf7f', '#5aa9ff'][i % 6] }); }
  });
  const t0 = performance.now(); add(t0 - 500, w * .1, h * .3); add(t0 - 300, w * .88, h * .36); next = t0 + 400; paint(t0);
})();
