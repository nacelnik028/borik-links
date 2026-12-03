/* Tajemství (achievementy): seznam, uložení v prohlížeči, oznámení při objevení a panel ve stavovém řádku. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const storage = window.siteStorage;
  const root = document.documentElement;
  // Texty jsou bez rodu (návštěvník může být kdokoli). Nápovědy se ukážou u ještě nenalezených tajemství.
  const secrets = [
    { id: 'eof', title: 'Až na dno', text: 'Web dočtený až k // EOF.', hint: 'Dočti soubor až do konce.' },
    { id: 'terminal', title: 'Ahoj, terminále', text: 'První příkaz v terminálu.', hint: 'Terminál u odkazů není jen obrázek.' },
    { id: 'avatar', title: 'Klikací horečka', text: 'Pět rychlých kliknutí na avatar.', hint: 'Avatar snese víc než jedno kliknutí.' },
    { id: 'konami', title: 'Starý mazák', text: 'Konami kód pořád funguje.', hint: '↑ ↑ ↓ ↓ ← → ← → …' },
    { id: 'sudo', title: 'Kdo tady velí', text: 'Pokus o práva správce.', hint: 'Zkus si vynutit práva správce.' },
    { id: 'rmrf', title: 'Odvážlivec', text: 'Celý web smazaný. Skoro.', hint: 'Ten nejnebezpečnější příkaz v Linuxu.' },
    { id: 'vim', title: 'Uvězněný ve Vimu', text: 'Vim otevřený. S cestou ven je to horší.', hint: 'Otevři editor, ze kterého se nedá odejít.' },
    { id: 'answer', title: 'Stopař', text: 'Odpověď na otázku života, vesmíru a vůbec.', hint: 'Znáš odpověď na otázku života, vesmíru a vůbec?' },
    { id: 'teapot', title: 'Konvice', text: 'Chyba 418: tady se kafe nevaří.', hint: 'Objednej si něco k pití.' },
    { id: 'neofetch', title: 'Zvědavec', text: 'Výpis informací o systému.', hint: 'Co každý linuxák v terminálu ukazuje jako první?' },
    { id: 'themes', title: 'Malíř', text: 'Všechny tři barevné motivy vyzkoušené.', hint: 'Vyzkoušej každý barevný motiv.' },
    { id: 'night', title: 'Noční sova', text: 'Návštěva mezi půlnocí a čtvrtou ráno.', hint: 'Přijď, až všichni spí.' },
  ];
  const total = secrets.length;
  const known = new Set(secrets.map(secret => secret.id));
  const readSet = key => {
    try {
      const saved = JSON.parse(storage?.get(key) || '[]');
      return new Set(Array.isArray(saved) ? saved.filter(value => typeof value === 'string') : []);
    } catch { return new Set(); }
  };
  let found = new Set([...readSet('borik-secrets')].filter(id => known.has(id)));
  const save = () => storage?.set('borik-secrets', JSON.stringify([...found]));

  const button = $('sb-secrets');
  const panel = $('secrets-panel');
  const list = $('secrets-list');
  const notices = $('notices');
  const popover = Boolean(panel && typeof panel.showPopover === 'function');

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function render() {
    const count = found.size;
    $('sb-secrets-count').textContent = `${count}/${total}`;
    button.setAttribute('aria-label', `Tajemství: nalezeno ${count} z ${total}`);
    button.classList.toggle('is-complete', count === total);
    $('secrets-progress').textContent = `${count}/${total}`;
    panel.style.setProperty('--segments', String(total));
    panel.style.setProperty('--progress', (count / total).toFixed(3));
    list.replaceChildren(...secrets.map(secret => {
      const done = found.has(secret.id);
      const row = element('li', `secret${done ? ' is-found' : ''}`);
      row.append(element('span', 'secret-mark', done ? '✓' : '?'));
      const body = element('div');
      body.append(element('b', '', done ? secret.title : '???'), element('small', '', done ? secret.text : secret.hint));
      row.append(body);
      if (!done) row.setAttribute('aria-label', `Zatím nenalezeno. Nápověda: ${secret.hint}`);
      return row;
    }));
  }

  // Oznámení se při více objevech najednou řadí za sebe s krátkým rozestupem.
  let nextAt = 0;
  function notify(head, title, text) {
    const now = performance.now();
    const delay = Math.max(0, nextAt - now);
    nextAt = now + delay + 450;
    setTimeout(() => {
      const notice = element('div', 'unlock');
      notice.setAttribute('aria-hidden', 'true');
      const body = element('div', 'unlock-body');
      body.append(element('span', 'unlock-head', head), element('strong', 'unlock-title', title), element('span', 'unlock-text', text));
      notice.append(element('span', 'unlock-icon', '★'), body);
      notices.append(notice);
      const shown = notices.querySelectorAll('.unlock:not(.is-leaving)');
      if (shown.length > 3) shown[0].remove();
      $('unlock-live').textContent = `${head}: ${title}. ${text}`;
      button.classList.remove('is-new'); void button.offsetWidth; button.classList.add('is-new');
      setTimeout(() => {
        notice.classList.add('is-leaving');
        setTimeout(() => notice.remove(), window.siteCalm ? 0 : 320);
      }, 4800);
    }, delay);
  }

  function unlock(id) {
    if (!known.has(id) || found.has(id)) return false;
    found.add(id); save(); render();
    const secret = secrets.find(item => item.id === id);
    notify(`Tajemství odemčeno · ${found.size}/${total}`, secret.title, secret.text);
    if (found.size === total) {
      notify('Všechno nalezeno', 'Tenhle web už nemá co skrývat', `Všech ${total} tajemství. Klobouk dolů.`);
      setTimeout(() => window.siteSeason?.party?.(), 600);
    }
    return true;
  }

  function open() {
    if (popover) { if (!panel.matches(':popover-open')) panel.showPopover(); }
    else { panel.classList.add('is-open'); button.setAttribute('aria-expanded', 'true'); }
    panel.querySelector('.secrets-close')?.focus({ preventScroll: true });
  }
  // Prohlížeč bez Popover API: tlačítka panel přepínají třídou, Esc a klik mimo ho zavřou.
  if (!popover) {
    const close = () => { panel.classList.remove('is-open'); button.setAttribute('aria-expanded', 'false'); };
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => (panel.classList.contains('is-open') ? close() : open()));
    panel.querySelector('.secrets-close')?.addEventListener('click', () => { close(); button.focus(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && panel.classList.contains('is-open')) { close(); button.focus(); } });
    document.addEventListener('click', event => { if (!panel.contains(event.target) && !button.contains(event.target)) close(); });
  }

  // Malíř: výchozí motiv při návštěvě se počítá, ostatní je potřeba vybrat ručně.
  const seen = readSet('borik-themes-seen');
  function markTheme(delay) {
    seen.add(root.dataset.theme);
    storage?.set('borik-themes-seen', JSON.stringify([...seen]));
    if (['violet', 'aurora', 'sunset'].every(theme => seen.has(theme))) setTimeout(() => unlock('themes'), delay);
  }
  markTheme(1600);
  window.addEventListener('themepick', () => markTheme(700));

  // Až na dno: patička s // EOF je celá vidět.
  const eof = document.querySelector('.footer-eof');
  if (eof && !found.has('eof') && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); unlock('eof'); }
    }, { threshold: 1 });
    observer.observe(eof);
  }

  // Noční sova: pražský čas mezi 0:00 a 3:59 (i když návštěva přes půlnoc teprve přejde).
  const hourFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Prague', hour: 'numeric', hourCycle: 'h23' });
  const checkNight = () => { if (Number(hourFormat.format(new Date())) < 4) unlock('night'); };
  setTimeout(checkNight, root.classList.contains('intro') ? 1700 : 600);
  window.addEventListener('minutechange', checkNight);

  // Objev v jiné kartě se promítne i sem.
  window.addEventListener('storage', event => {
    if (event.key !== 'borik-secrets') return;
    found = new Set([...readSet('borik-secrets')].filter(id => known.has(id)));
    render();
  });

  window.siteAchievements = {
    unlock,
    open,
    has: id => found.has(id),
    get count() { return found.size; },
    total,
    list: () => secrets.map(secret => ({ ...secret, found: found.has(secret.id) })),
  };
  render();
})();
