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
