/* Drobné interakce: lišta se záložkami, příjezd sekcí, odpočet čísel a easter eggy. */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = id => document.getElementById(id);

  // Lišta dostane stín, jakmile úvod odjede nahoru.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => $('topbar').classList.toggle('is-scrolled', !entry.isIntersecting)).observe($('topbar-sentinel'));
  }

  // Aktivní záložka podle sekce, která je zrovna uprostřed obrazovky.
  const tabs = [...document.querySelectorAll('.tab[data-tab]')];
  const sections = tabs.map(tab => $(tab.dataset.tab)).filter(Boolean);
  function setTab(id) {
    tabs.forEach(tab => {
      if (tab.dataset.tab === id) {
        tab.setAttribute('aria-current', 'location');
        // Na úzkém displeji se aktivní záložka posune do viditelné části lišty.
        const strip = tab.parentElement;
        if (tab.offsetLeft < strip.scrollLeft || tab.offsetLeft + tab.offsetWidth > strip.scrollLeft + strip.clientWidth) {
          strip.scrollTo({ left: tab.offsetLeft - 8, behavior: window.siteCalm ? 'auto' : 'smooth' });
        }
      } else tab.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window && sections.length) {
    const visible = new Map();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => visible.set(entry.target.id, entry.isIntersecting));
      const current = sections.find(section => visible.get(section.id));
      if (current) setTab(current.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(section => observer.observe(section));
  }
  setTab('hero');

  // Ř/Sl ve stavovém řádku jako pozice kurzoru v editoru: řádek podle scrollu (a výšky myši),
  // sloupec podle vodorovné polohy myši vůči začátku obsahu. Bez myši zůstává sloupec 1.
  const position = $('sb-pos');
  if (position) {
    let pointerX = null, pointerY = 0, queued = false, lineHeight = 26, charWidth = 9, contentLeft = 0;
    const measure = () => {
      const body = getComputedStyle(document.body);
      lineHeight = parseFloat(body.lineHeight) || parseFloat(body.fontSize) * 1.75 || 26;
      const probe = document.createElement('span');
      probe.textContent = '0'.repeat(20);
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre';
      document.body.append(probe);
      charWidth = probe.getBoundingClientRect().width / 20 || 9;
      probe.remove();
      contentLeft = document.querySelector('main')?.getBoundingClientRect().left || 0;
    };
    const update = () => {
      queued = false;
      const line = Math.max(1, Math.floor((scrollY + pointerY) / lineHeight) + 1);
      const column = pointerX === null ? 1 : Math.max(1, Math.floor((pointerX - contentLeft) / charWidth) + 1);
      position.textContent = `Ř ${line}, Sl ${column}`;
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    document.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      pointerX = event.clientX; pointerY = event.clientY; queue();
    }, { passive: true });
    root.addEventListener('pointerleave', () => { pointerX = null; pointerY = 0; queue(); });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', () => { measure(); queue(); });
    document.fonts?.ready.then(() => { measure(); queue(); });
    measure(); update();
  }

  // Jednorázové spuštění při příjezdu prvku do okna.
  function onceVisible(elements, callback, threshold = .25) {
    if (!('IntersectionObserver' in window)) { elements.forEach(callback); return; }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { observer.unobserve(entry.target); callback(entry.target); }
    }, { threshold });
    elements.forEach(element => observer.observe(element));
  }

  // Příjezd sekcí řeší CSS (animation-timeline); starší prohlížeče dostanou třídu přes IntersectionObserver.
  if (!CSS.supports('animation-timeline: view()') && 'IntersectionObserver' in window) {
    root.classList.add('io-reveal');
    onceVisible([...document.querySelectorAll('[data-reveal]')], element => element.classList.add('is-inview'), .12);
  }

  // Nadpisy sekcí se při příjezdu dopíšou znak po znaku. Šířka roste v krocích po jednom znaku (CSS steps),
  // text je celou dobu v DOM, takže ho čtečka i odkazy přes aria-labelledby mají kompletní.
  const titles = [...document.querySelectorAll('.file-title')];
  if (titles.length && !window.siteCalm && 'IntersectionObserver' in window) {
    titles.forEach(title => {
      const text = title.textContent.trim();
      const inner = document.createElement('span');
      inner.className = 'tt'; inner.textContent = text;
      title.replaceChildren(inner);
      title.style.setProperty('--chars', String([...text].length));
    });
    root.classList.add('title-type');
    onceVisible(titles, title => {
      title.classList.add('is-typing');
      title.querySelector('.tt').addEventListener('animationend', () => {
        title.classList.remove('is-typing'); title.classList.add('is-typed');
      }, { once: true });
    }, .6);
  }

  // Čísla: pořadí favoritů se odpočítá, věk se dopočítá nahoru.
  function countTo(element, from, to, duration, format) {
    if (window.siteCalm) { element.textContent = format(to); return; }
    const start = performance.now();
    const step = time => {
      const progress = Math.min(1, (time - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      element.textContent = format(Math.round(from + (to - from) * eased));
      if (progress < 1 && !window.siteCalm) requestAnimationFrame(step); else element.textContent = format(to);
    };
    requestAnimationFrame(step);
  }
  onceVisible([...document.querySelectorAll('.favorite-group')], group => {
    group.querySelectorAll('.favorite-rank').forEach((rank, index) => {
      const target = Number(rank.textContent);
      if (Number.isFinite(target)) countTo(rank, 9, target, 700 + index * 180, value => String(value).padStart(2, '0'));
    });
  }, .4);
  const ageYears = $('age-years');
  onceVisible([ageYears], () => countTo(ageYears, 0, Number(ageYears.dataset.count) || 0, 1100, String), .6);

  // Názvy sítí v ls -la se při najetí myší na chvilku rozsypou na náhodné znaky a složí zpátky zleva doprava.
  // Jen myš a pero (ne fokus z klávesnice), aby čtečka obrazovky nikdy nepřečetla rozsypaný text.
  const scrambleGlyphs = '01{}[]<>/\\|=+*#$%&!?;:'.split('');
  document.querySelectorAll('.ls .si').forEach(link => {
    const name = link.querySelector('.si-name');
    if (!name) return;
    const text = name.textContent;
    name.dataset.text = text;
    let frame = 0;
    link.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch' || window.siteCalm) return;
      cancelAnimationFrame(frame);
      const start = performance.now(), duration = 360, letters = [...text];
      const tick = now => {
        const progress = Math.min(1, (now - start) / duration);
        const fixed = Math.floor(progress * letters.length);
        name.textContent = letters.map((letter, index) => (index < fixed ? letter : scrambleGlyphs[Math.floor(Math.random() * scrambleGlyphs.length)])).join('');
        if (progress < 1 && !window.siteCalm) frame = requestAnimationFrame(tick);
        else name.textContent = text;
      };
      frame = requestAnimationFrame(tick);
    });
  });

  // Easter eggy: pět rychlých kliknutí na avatar (déšť kódu) a Konami kód (build).
  // Avatar je odkaz na Discord profil. Běžné kliknutí myší nebo prstem počká chvilku, jestli nepřijde další:
  // samostatné (nebo dvojité) kliknutí otevře profil, rychlá série počítá do pěti. Klávesnice
  // a otevření do nové karty (Ctrl, Shift, prostřední tlačítko) fungují jako obyčejný odkaz.
  const avatar = $('avatar-core');
  let clicks = 0, clickTimer;
  avatar.addEventListener('click', event => {
    if (event.detail === 0 || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    clearTimeout(clickTimer);
    clicks++;
    if (!window.siteCalm) {
      avatar.classList.remove('is-bumped'); void avatar.offsetWidth; avatar.classList.add('is-bumped');
    }
    if (clicks >= 5) {
      clicks = 0;
      if (window.siteEffects?.rain()) window.siteActions?.toast('Padá kód. Neboj, nic se nerozbilo.');
      else window.siteActions?.toast('V klidném režimu kód neprší.');
      window.siteAchievements?.unlock('avatar');
      return;
    }
    clickTimer = setTimeout(() => {
      if (clicks <= 2) window.open(avatar.href, '_blank', 'noopener');
      clicks = 0;
    }, 360);
  });
  const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;
  document.addEventListener('keydown', event => {
    // V paletě a v terminálu slouží šipky k výběru a historii, takže se Konami kód nepočítá.
    if ($('command-dialog').open || event.target.closest?.('input, textarea')) { konamiIndex = 0; return; }
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    konamiIndex = key === konami[konamiIndex] ? konamiIndex + 1 : key === konami[0] ? 1 : 0;
    if (konamiIndex === konami.length) {
      konamiIndex = 0;
      if (!window.siteEffects?.build()) window.siteActions?.toast('Konami kód přijat. V klidném režimu se ale nic nekompiluje.');
      window.siteAchievements?.unlock('konami');
    }
  });
})();
