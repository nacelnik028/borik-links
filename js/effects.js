/* Sníh z hvězdiček, déšť kódu a výpis buildu. Plátno kreslí jen tehdy, když něco padá; klidný režim vše zastaví. */
(() => {
  'use strict';
  const canvas = document.getElementById('fx-canvas');
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, frame = 0, last = 0;
  // Sníh: hvězdičky v neproporcionálním písmu, zapíná ho sky.js (prosinec nebo příkaz v paletě).
  let snowing = false, flakes = [];
  // Déšť kódu: sloupce znaků padají několik sekund a pak dojedou.
  let rainUntil = 0, columns = [];
  const rainGlyphs = '01{}[]()<>=;:$#*+-/\\|&!?vitborik'.split('');
  const flakeGlyphs = ['*', '*', '+', '·'];

  const textColor = () => getComputedStyle(document.documentElement).getPropertyValue('--text-rgb').trim() || '215, 218, 228';
  const accentColor = () => getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '199, 146, 234';
  function makeFlake(top) {
    const near = Math.random();
    return { x: Math.random() * width, y: top ? -12 - Math.random() * height * .3 : Math.random() * height, size: 10 + near * 8,
      speed: .014 + near * .03, sway: Math.random() * Math.PI * 2, drift: .3 + Math.random() * .7, alpha: .12 + near * .24,
      glyph: flakeGlyphs[Math.floor(Math.random() * flakeGlyphs.length)] };
  }
  function seedSnow() { flakes = snowing ? Array.from({ length: Math.min(60, Math.max(18, Math.floor(width * height / 30000))) }, () => makeFlake(false)) : []; }
  function resize() {
    width = innerWidth; height = innerHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * ratio; canvas.height = height * ratio;
    canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
    ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
    seedSnow();
  }
  const busy = () => (snowing || performance.now() < rainUntil || columns.some(column => column.y < height + 400));
  function start() {
    if (!ctx || frame || document.hidden || window.siteCalm || !busy()) return;
    last = performance.now(); frame = requestAnimationFrame(step);
  }
  // Sníh padá za obsahem, déšť kódu přes něj: plátno je vepředu jen po dobu deště.
  const setFront = on => canvas.classList.toggle('is-front', on);
  function stop() {
    cancelAnimationFrame(frame); frame = 0; setFront(false);
    ctx?.clearRect(0, 0, width, height);
  }
  function step(time) {
    const delta = Math.min(time - last, 50); last = time;
    ctx.clearRect(0, 0, width, height);
    if (snowing) {
      const rgb = textColor();
      for (const flake of flakes) {
        flake.y += flake.speed * delta; flake.sway += delta * .0011;
        flake.x += Math.sin(flake.sway) * flake.drift * delta * .01;
        if (flake.y > height + 14) Object.assign(flake, makeFlake(true));
        if (flake.x < -12) flake.x += width + 24; else if (flake.x > width + 12) flake.x -= width + 24;
        ctx.font = `${flake.size.toFixed(0)}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `rgba(${rgb}, ${flake.alpha})`;
        ctx.fillText(flake.glyph, flake.x, flake.y);
      }
    }
    if (columns.length) {
      const raining = time < rainUntil, rgb = accentColor(), size = 16;
      ctx.font = `700 ${size}px "JetBrains Mono", monospace`;
      for (const column of columns) {
        column.y += column.speed * delta;
        if (column.y > height + column.length * size) {
          if (raining) { column.y = -Math.random() * height * .5; column.speed = .12 + Math.random() * .22; }
          else continue;
        }
        if (Math.random() < .05) column.glyphs[Math.floor(Math.random() * column.length)] = rainGlyphs[Math.floor(Math.random() * rainGlyphs.length)];
        for (let index = 0; index < column.length; index++) {
          const y = column.y - index * size;
          if (y < -size || y > height + size) continue;
          const fade = 1 - index / column.length;
          ctx.fillStyle = index === 0 ? `rgba(255, 255, 255, .85)` : `rgba(${rgb}, ${(fade * .7).toFixed(3)})`;
          ctx.fillText(column.glyphs[index], column.x, y);
        }
      }
      if (!raining && columns.every(column => column.y > height + column.length * size)) { columns = []; setFront(false); }
    }
    if (busy()) frame = requestAnimationFrame(step);
    else stop();
  }

  // Výpis buildu: krátký „terminál“ nad stavovým řádkem (Konami kód a příkaz v paletě).
  let buildTimers = [];
  function build() {
    if (window.siteCalm) return false;
    buildTimers.forEach(clearTimeout); buildTimers = [];
    document.querySelector('.build-log')?.remove();
    const panel = document.createElement('div');
    panel.className = 'build-log';
    panel.setAttribute('role', 'status');
    const head = document.createElement('div');
    head.className = 'build-log-head';
    head.setAttribute('aria-hidden', 'true');
    ['Problémy', 'Výstup', 'Terminál'].forEach((label, index) => {
      const tab = document.createElement(index === 2 ? 'b' : 'span'); tab.textContent = label; head.append(tab);
    });
    panel.append(head);
    document.body.append(panel);
    const name = (window.SITE_CONFIG?.name || 'vit').toLocaleLowerCase('cs');
    const lines = [
      ['dim', `${name}@borik:~$ npm run build`],
      ['dim', '> borik.space@1.0.0 build'],
      ['', 'kompiluju hudba.ts (rock, metal, alt-rock)…'],
      ['ok', '✓ hudba.ts'],
      ['ok', '✓ hry.ts · 3 oblíbené'],
      ['warn', '⚠ lenost.ts: 42 varování (ignoruju)'],
      ['ok', '✓ hotovo za 1,37 s'],
      ['done', 'BUILD SUCCESSFUL'],
    ];
    requestAnimationFrame(() => panel.classList.add('open'));
    lines.forEach(([kind, text], index) => {
      buildTimers.push(setTimeout(() => {
        const line = document.createElement('p');
        const span = document.createElement('span');
        span.className = kind; span.textContent = text;
        line.append(span); panel.append(line);
      }, 260 + index * 230));
    });
    buildTimers.push(setTimeout(() => panel.classList.remove('open'), 260 + lines.length * 230 + 1800));
    buildTimers.push(setTimeout(() => panel.remove(), 260 + lines.length * 230 + 2200));
    return true;
  }

  window.siteEffects = {
    rain(duration = 6000) {
      if (window.siteCalm || !ctx) return false;
      const spacing = 22;
      columns = Array.from({ length: Math.ceil(width / spacing) }, (_, index) => {
        const length = 8 + Math.floor(Math.random() * 14);
        return { x: index * spacing + 3, y: -Math.random() * height * .6, speed: .12 + Math.random() * .22, length,
          glyphs: Array.from({ length }, () => rainGlyphs[Math.floor(Math.random() * rainGlyphs.length)]) };
      });
      rainUntil = performance.now() + duration;
      setFront(true); start();
      return true;
    },
    build,
    get snowing() { return snowing; },
    setSnow(on) {
      if (snowing === Boolean(on)) return;
      snowing = Boolean(on); seedSnow();
      document.documentElement.classList.toggle('is-snowing', snowing); // CSS při sněžení schová mřížku i vzor tématu dne
      if (snowing) start(); else if (!busy()) stop();
    },
  };
  function onMotion() {
    if (window.siteCalm) {
      columns = []; rainUntil = 0; stop();
      buildTimers.forEach(clearTimeout); buildTimers = []; document.querySelector('.build-log')?.remove();
    } else start();
  }
  window.addEventListener('resize', resize);
  window.addEventListener('motionchange', onMotion);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else start(); });
  resize();
})();
