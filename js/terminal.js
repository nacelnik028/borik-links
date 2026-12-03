/* Terminál pod odkazy (links.sh): pár příkazů, historie, doplňování Tabem a schovaná tajemství.
   Výstup se skládá přes textContent, takže ani vlastní text návštěvníka (echo) se nevykládá jako HTML. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const config = window.SITE_CONFIG;
  const root = document.documentElement;
  const form = $('term-form'), input = $('term-input'), output = $('term-output'), promptLabel = $('term-prompt');
  if (!form || !input || !output) return;
  document.querySelector('.cmd-idle')?.remove();
  form.hidden = false;

  const PROMPT = 'vit@borik:~$';
  const MAX_LINES = 120;
  const secret = id => window.siteAchievements?.unlock(id);
  const normalize = text => text.toLocaleLowerCase('cs').normalize('NFD').replace(/[̀-ͯ]/g, '');
  const themes = ['violet', 'aurora', 'sunset'];
  const label = theme => theme.charAt(0).toUpperCase() + theme.slice(1);
  const smooth = () => (window.siteCalm ? 'auto' : 'smooth');

  // ===== Výstup =====
  // Kousek řádku je text, nebo dvojice [text, třída].
  function fill(node, parts) {
    for (const part of parts) {
      if (Array.isArray(part)) {
        const span = document.createElement('span');
        span.className = part[1]; span.textContent = part[0];
        node.append(span);
      } else node.append(part);
    }
    return node;
  }
  function add(node) {
    output.append(node);
    while (output.childElementCount > MAX_LINES) output.firstElementChild.remove();
    return node;
  }
  const print = (...parts) => add(fill(document.createElement('p'), parts));
  // Dva sloupce (příkaz a popis); na úzkém displeji se popis zalomí ve svém sloupci.
  function table(rows, className = '') {
    const grid = document.createElement('div');
    grid.className = `t-table ${className}`.trim();
    for (const row of rows) for (const cell of row) grid.append(fill(document.createElement('span'), Array.isArray(cell) && Array.isArray(cell[0]) ? cell : [cell]));
    return add(grid);
  }
  const echo = text => print([`${promptLabel.textContent} `, 't-prompt'], text);

  // ===== Data ze stránky =====
  const links = [...document.querySelectorAll('.ls .si')].map(link => ({
    name: link.querySelector('.si-name')?.textContent.trim() || '',
    url: link.href,
    target: link.querySelector('.si-target')?.textContent.trim() || link.href,
    note: link.querySelector('.si-note')?.textContent.trim() || '',
  })).filter(link => link.name);
  const places = { '~': 'hero', vit: 'hero', about: 'about', top3: 'top-three', links: 'links', settings: 'settings' };
  const files = ['vit.ts', 'about.md', 'top3.json', 'links.sh', 'settings.json'];
  const fileClass = { ts: 't-fn', md: 't-punc', json: 't-warn', sh: 't-ok' };
  const fileName = name => [name, fileClass[name.split('.').pop()] || 't-dim'];
  const text = id => $(id)?.textContent.trim() || '';

  // ===== Příkazy z nápovědy =====
  function help() {
    print('Dostupné příkazy:');
    table(Object.entries(commands).map(([name, command]) => [[command.usage || name, 't-acc'], command.info]), 't-help');
    print(['Stačí napsat i jen název sítě (třeba steam) a odkaz je ve schránce.', 't-dim']);
    print(['Tab doplní příkaz, ↑ ↓ listují historií, Ctrl+L vyčistí. Pár příkazů tu schválně chybí.', 't-dim']);
  }
  function ls(args) {
    const all = args.some(arg => /^-\w*a/.test(arg));
    if (!all) { print(...files.flatMap((name, index) => [index ? '  ' : '', fileName(name)])); return; }
    table([
      [['drwxr-xr-x vít', 't-faint'], ['.', 't-dim']],
      ...files.map(name => [['-rw-r--r-- vít', 't-faint'], [fileName(name)]]),
      [['-r-------- vít', 't-faint'], ['.tajemstvi', 't-err']],
    ], 't-ls');
  }
  function cat(args) {
    const name = normalize(args[0] || '');
    if (!name) { print(['cat: ', 't-err'], 'chybí název souboru. Zkus ', ['cat about.md', 't-acc'], '.'); return; }
    if (name === '.tajemstvi') {
      print(['cat: .tajemstvi: ', 't-err'], 'Přístup odepřen. Tajemství se nečtou, hledají se.');
      print(['Kolik už máš, ukáže příkaz tajemstvi.', 't-dim']);
      return;
    }
    if (name === 'vit.ts') {
      print([`// ${config.greeting}`, 't-com']);
      print(['export const ', 't-acc'], ['vit', 't-fn'], [' = ', 't-punc'], [`"${config.name}"`, 't-str'], [';', 't-punc']);
      print([`// právě teď: ${text('hero-now-text')}`, 't-com']);
      print([`// ${config.tagline}`, 't-com']);
    } else if (name === 'about.md') {
      print(['---', 't-faint']);
      print(['odkud: ', 't-fn'], 'Česko');
      print(['zájmy: ', 't-fn'], ['[', 't-punc'], [config.interests.map(interest => `"${interest}"`).join(', '), 't-str'], [']', 't-punc']);
      print(['---', 't-faint']);
      print([`## ${document.querySelector('.md-h')?.textContent.replace(/^##\s*/, '').trim() || ''}`, 't-acc']);
      const age = $('age-years')?.dataset.count || '';
      for (const paragraph of config.bio.replaceAll('{age}', age).split(/\n\s*\n/).map(part => part.trim()).filter(Boolean)) { print(''); print(paragraph); }
    } else if (name === 'top3.json') {
      const groups = [...document.querySelectorAll('.favorite-group')].map(group => ({
        title: group.querySelector('.favorite-group-heading')?.textContent.trim() || '',
        items: [...group.querySelectorAll('.favorite-card:not(.favorite-pending) .favorite-title')].map(title => title.textContent.trim()),
      }));
      if (!groups.some(group => group.items.length)) { print(['// žebříčky se ještě načítají nebo jsou teď nedostupné', 't-com']); return; }
      print(['{', 't-punc']);
      groups.forEach((group, index) => {
        print('  ', [`"${group.title}"`, 't-fn'], [': [', 't-punc']);
        group.items.forEach((item, itemIndex) => print('    ', [`"${item}"`, 't-str'], [itemIndex < group.items.length - 1 ? ',' : '', 't-punc']));
        print('  ', [index < groups.length - 1 ? '],' : ']', 't-punc']);
      });
      print(['}', 't-punc']);
    } else if (name === 'links.sh') {
      print(['#!/bin/sh', 't-com']);
      for (const link of links) print(['open ', 't-acc'], [link.url, 't-str'], [`  # ${link.note}`, 't-com']);
    } else if (name === 'settings.json') {
      print(['{ ', 't-punc'], ['"vzhled.motiv"', 't-fn'], [': ', 't-punc'], [`"${root.dataset.theme}"`, 't-str'], [' }', 't-punc']);
    } else print(['cat: ', 't-err'], `${args[0]}: Soubor nebo adresář neexistuje`);
  }
  function cd(args) {
    const name = normalize(args[0] || '~').replace(/\/$/, '');
    const id = places[name] || (name === '..' || name === '/' ? 'hero' : null);
    if (!id) { print(['cd: ', 't-err'], `${args[0]}: Adresář neexistuje. Zkus `, [Object.keys(places).join(', '), 't-acc'], '.'); return; }
    print(['→ ', 't-dim'], [id === 'hero' ? '~' : `~/${name}`, 't-fn']);
    // Po příkazu se stránka nemá vracet k promptu, jinak by skok na sekci hned zrušila.
    navigated = true;
    window.siteTabs?.hold(id);
    $(id)?.scrollIntoView({ behavior: smooth(), block: 'start' });
  }
  function open(args) {
    if (!args[0]) { print(['open: ', 't-err'], 'kam? Zkus ', [links.map(link => link.name).join(', '), 't-acc'], '.'); return; }
    const link = links.find(item => item.name === normalize(args[0]));
    if (!link) { print(['open: ', 't-err'], `${args[0]} neznám. Mám `, [links.map(item => item.name).join(', '), 't-acc'], '.'); return; }
    window.open(link.url, '_blank', 'noopener');
    print(['otevírám ', 't-dim'], [link.target, 't-str'], ['…', 't-dim']);
  }
  // copy <síť> nebo jen název sítě: odkaz do schránky, u Discordu jméno.
  async function copy(args) {
    const names = links.map(link => link.name).join(', ');
    if (!args[0]) { print(['copy: ', 't-err'], 'co? Zkus ', [names, 't-acc'], '.'); return; }
    const name = normalize(args[0]);
    if (!links.some(link => link.name === name)) { print(['copy: ', 't-err'], `${args[0]} neznám. Mám `, [names, 't-acc'], '.'); return; }
    const line = print(['kopíruju…', 't-dim']);
    const result = await window.siteActions?.copyLink(name);
    line.replaceChildren();
    if (!result) fill(line, [['copy: ', 't-err'], 'kopírování teď nejde.']);
    else if (result.ok) fill(line, [['✓ ', 't-ok'], result.discord ? 'Discord jméno je ve schránce: ' : `Odkaz na ${result.label} je ve schránce: `, [result.value, 't-str']]);
    else fill(line, [['Schránka není dostupná. ', 't-err'], 'Zkopíruj si to ručně: ', [result.value, 't-str']]);
  }
  function whoami() {
    const [first, ...aliases] = config.rotatingNames.length ? config.rotatingNames : [config.name];
    print([first.toLocaleLowerCase('cs'), 't-str']);
    print(['aka ', 't-dim'], aliases.map(alias => alias.toLocaleLowerCase('cs')).join(', '), [` · level ${$('age-years')?.dataset.count || '?'} · Praha, Česko`, 't-dim']);
  }
  function status() {
    print(['discord: ', 't-fn'], text('online-value') || '?');
    print(['právě teď: ', 't-fn'], text('hero-now-text') || '?');
    if ($('sp-card')?.style.display !== 'none' && text('sp-song')) print(['spotify: ', 't-fn'], [`${text('sp-song')}${text('sp-artist') ? ` – ${text('sp-artist')}` : ''}`, 't-str']);
  }
  function theme(args) {
    const name = normalize(args[0] || '');
    if (!name) { print('motiv: ', [label(root.dataset.theme), 't-str']); print(['změníš ho třeba přes theme aurora (violet, aurora, sunset)', 't-dim']); return; }
    if (!themes.includes(name)) { print(['theme: ', 't-err'], `motiv „${args[0]}“ neznám. Zkus violet, aurora nebo sunset.`); return; }
    const rect = input.getBoundingClientRect();
    window.siteActions?.setTheme(name, { x: rect.left + 16, y: rect.top + rect.height / 2 });
    print(['motiv → ', 't-dim'], [label(name), 't-str']);
  }
  const dateFormat = new Intl.DateTimeFormat('cs-CZ', { timeZone: 'Europe/Prague', weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const date = () => print(dateFormat.format(new Date()), [' · Praha', 't-dim']);
  function historyCommand() {
    if (!history.length) { print(['historie je zatím prázdná', 't-dim']); return; }
    table(history.map((entry, index) => [[String(index + 1).padStart(3, ' '), 't-faint'], entry]), 't-history');
  }
  function secretsCommand() {
    const all = window.siteAchievements?.list() || [];
    if (!all.length) { print(['tajemství se nenačetla', 't-err']); return; }
    print(['tajemství: ', 't-fn'], [`${all.filter(item => item.found).length}/${all.length}`, 't-num'], ' nalezeno');
    table(all.map(item => item.found
      ? [['✓', 't-ok'], [[item.title, 't-str'], [` · ${item.text}`, 't-dim']]]
      : [['?', 't-faint'], [['???', 't-faint'], [` · ${item.hint}`, 't-com']]]), 't-secrets');
    print(['Stejný seznam je pod hvězdičkou ve stavovém řádku dole.', 't-dim']);
  }
  function dayTheme() {
    const day = window.siteDay;
    if (!day) { print(['tema: ', 't-err'], 'kalendář se nenačetl.'); return; }
    const theme = day.current || day.themeToday();
    print(['téma dne: ', 't-fn'], [theme.name, 't-num'], theme.note ? ` · ${theme.note}` : '', day.enabled ? '' : ['  (pozadí je vypnuté)', 't-dim']);
    const next = day.upcoming(4);
    if (next.length) {
      print(['příště:', 't-fn']);
      table(next.map(({ date, theme: item }) => [[`  ${date.day}. ${date.month}.`, 't-num'], item.name]), 't-history');
    }
  }
  const clear = () => output.replaceChildren();

  const commands = {
    help: { info: 'tenhle seznam', run: help },
    ls: { usage: 'ls [-la]', info: 'co je v adresáři', run: ls },
    cat: { usage: 'cat <soubor>', info: 'vypíše soubor (zkus about.md)', args: () => files, run: cat },
    cd: { usage: 'cd <sekce>', info: 'skočí na sekci webu', args: () => Object.keys(places), run: cd },
    open: { usage: 'open <síť>', info: 'otevře odkaz v nové kartě', args: () => links.map(link => link.name), run: open },
    copy: { usage: 'copy <síť>', info: 'zkopíruje odkaz (u discordu jméno)', args: () => links.map(link => link.name), run: copy },
    whoami: { info: 'kdo jsem', run: whoami },
    status: { info: 'co zrovna dělám', run: status },
    theme: { usage: 'theme <motiv>', info: 'violet, aurora nebo sunset', args: () => themes, run: theme },
    date: { info: 'čas v Praze', run: date },
    tema: { info: 'téma dne a co bude dál', run: dayTheme },
    history: { info: 'předchozí příkazy', run: historyCommand },
    tajemstvi: { info: 'nalezená tajemství', run: secretsCommand },
    clear: { info: 'vyčistí terminál', run: clear },
  };
  const aliases = {
    pomoc: 'help', napoveda: 'help', '?': 'help', dir: 'ls', type: 'cat', otevri: 'open', stav: 'status',
    cp: 'copy', kopirovat: 'copy', zkopirovat: 'copy', kopiruj: 'copy', zkopiruj: 'copy',
    motiv: 'theme', datum: 'date', cas: 'date', historie: 'history', secrets: 'tajemstvi', achievements: 'tajemstvi', cls: 'clear',
  };

  // ===== Schované příkazy (nejsou v nápovědě ani v doplňování) =====
  let busy = false, timers = [];
  function later(callback, delay) { timers.push(setTimeout(callback, delay)); }
  const wiped = () => [...document.querySelectorAll('.ls li')];
  function cancelSequence() {
    timers.forEach(clearTimeout); timers = []; busy = false;
    wiped().forEach(item => item.classList.remove('is-wiped'));
  }
  function rmrf() {
    const steps = [
      [['mažu /home/vit/hudba…', 't-dim']],
      [['mažu /home/vit/hry…', 't-dim']],
      [['mažu /home/vit/lenost… ', 't-dim'], ['selhalo: soubor je moc velký', 't-warn']],
      [['mažu borik.space…', 't-dim']],
      [['Klid, dělám si legraci. Nic se nesmazalo.', 't-ok']],
    ];
    if (window.siteCalm) { steps.forEach(parts => print(...parts)); secret('rmrf'); return; }
    busy = true;
    const items = wiped();
    steps.forEach((parts, index) => later(() => {
      print(...parts);
      form.scrollIntoView({ block: 'nearest' });
      if (index === steps.length - 1) { busy = false; secret('rmrf'); }
    }, 380 + index * 420));
    items.forEach((item, index) => later(() => item.classList.add('is-wiped'), 300 + index * 140));
    items.forEach((item, index) => later(() => item.classList.remove('is-wiped'), 380 + (steps.length - 1) * 420 + index * 70));
  }
  const rmPattern = /^rm\s+(-rf|-fr|-r\s+-f|-f\s+-r|--recursive\s+--force)\s+(\/|\/\*|~|\*|\.)$/i;
  function sudo(args) {
    const rest = args.join(' ');
    secret('sudo');
    if (rmPattern.test(rest)) { rmrf(); return; }
    print(['[sudo] heslo pro vít: ', 't-dim'], ['********', 't-faint']);
    print('Hezký pokus. Tady velím já. ', ['Tenhle incident bude nahlášen.', 't-dim']);
  }
  function rm(args) {
    if (rmPattern.test(`rm ${args.join(' ')}`)) print(['rm: ', 't-err'], 'nelze odstranit „/“: Přístup odepřen ', ['(a to je dobře)', 't-dim']);
    else print(['rm: ', 't-err'], 'tady se nic mazat nebude.');
  }
  // Vim: dokud návštěvník nenapíše :q (nebo něco podobného), všechno ostatní je chyba editoru.
  let vimMode = false, vimTries = 0;
  const vimQuit = new Set([':q', ':q!', ':wq', ':wq!', ':x', ':qa', ':qa!', 'zz']);
  function vim(args) {
    vimMode = true; vimTries = 0;
    promptLabel.textContent = ':';
    form.classList.add('is-vim');
    for (let line = 0; line < 3; line++) print(['~', 't-fn']);
    print([`"${args[0] || '[Bez názvu]'}" [Nový soubor]`, 't-dim']);
    secret('vim');
  }
  function vimInput(value) {
    if (vimQuit.has(normalize(value))) {
      vimMode = false;
      promptLabel.textContent = PROMPT;
      form.classList.remove('is-vim');
      print(['Útěk z Vimu se povedl. To se nevidí každý den.', 't-ok']);
      return;
    }
    vimTries++;
    print(['E492: ', 't-err'], `Není příkaz editoru: ${value}`);
    if (vimTries >= 3) print(['Napiš  :q  a stiskni Enter pro opuštění Vimu', 't-dim']);
  }
  function neofetch() {
    const age = $('age-years')?.dataset.count || '?';
    const block = document.createElement('div');
    block.className = 't-neo';
    const art = document.createElement('pre');
    art.className = 't-art';
    art.setAttribute('aria-hidden', 'true');
    art.textContent = '    _____\n .-\'     \'-.\n/   .---.   \\\n====|   |====\n\\   \'---\'   /\n \'-._____.-\'';
    const info = document.createElement('div');
    const rows = [
      ['OS', 'borik.space (web jako zdroják)'], ['Shell', 'links.sh'], ['Motiv', label(root.dataset.theme)], ['Level', age],
      ['Písmo', 'JetBrains Mono'], ['Zájmy', config.interests.join(', ')], ['Uptime', `od ${config.birthday.slice(0, 4)}`],
    ];
    info.append(fill(document.createElement('p'), [[`${config.name.toLocaleLowerCase('cs')}`, 't-acc'], '@', ['borik.space', 't-acc']]));
    info.append(fill(document.createElement('p'), [['-'.repeat(15), 't-faint']]));
    for (const [key, value] of rows) info.append(fill(document.createElement('p'), [[`${key}: `, 't-fn'], value]));
    block.append(art, info);
    add(block);
    secret('neofetch');
  }
  const hidden = {
    sudo, rm, neofetch,
    vim, vi: vim, nvim: vim,
    nano: () => print('nano? Tady se používá ', ['vim', 't-acc'], '. Jestli máš odvahu.'),
    emacs: () => print('emacs? Tady se používá ', ['vim', 't-acc'], '. Jestli máš odvahu.'),
    ':q': () => print('Tady nejsi ve Vimu. Ale ten reflex chápu.'),
    42: () => { print('Odpověď sedí. Otázku pořád hledám.'); secret('answer'); },
    kafe: () => { print(['Chyba 418: ', 't-warn'], 'jsem konvice na čaj.'); secret('teapot'); },
    ahoj: () => print('Ahojkyy! Díky za návštěvu.'),
    exit: () => { print(['logout', 't-dim']); print('Tady se neodchází. Kartu ale zavřít můžeš.'); },
    ping: () => print(['64 bajtů z borik.space: ', 't-dim'], 'čas=0,42 ms ', ['(rychlejší už to nebude)', 't-dim']),
    pwd: () => print('/home/vit/odkazy'),
    uname: () => print('borik.space 1.0 · web jako zdroják'),
    echo: (args, raw) => print(raw.replace(/^\S+\s?/, '')),
    git: args => {
      if (normalize(args[0] || '') !== 'status') { print(['git: ', 't-err'], 'tady funguje jen git status.'); return; }
      print('Na větvi main.'); print(['Není co commitovat, pracovní strom je čistý.', 't-dim']);
    },
    build: () => { if (window.siteEffects?.build()) print(['spouštím build…', 't-dim']); else print(['V klidném režimu se nic nekompiluje.', 't-dim']); },
    matrix: () => { if (window.siteEffects?.rain()) print(['Padá kód. Neboj, nic se nerozbilo.', 't-dim']); else print(['V klidném režimu kód neprší.', 't-dim']); },
    klid: () => { window.siteActions?.toggleCalm(); print(['klidný režim: ', 't-fn'], window.siteCalm ? 'zapnutý' : 'vypnutý'); },
  };
  Object.assign(hidden, {
    ':q!': hidden[':q'], ':wq': hidden[':q'], ':x': hidden[':q'], kava: hidden.kafe, coffee: hidden.kafe, caj: hidden.kafe,
    hello: hidden.ahoj, hi: hidden.ahoj, cau: hidden.ahoj, cus: hidden.ahoj, logout: hidden.exit, make: hidden.build,
    npm: hidden.build, rain: hidden.matrix, calm: hidden.klid,
  });

  // ===== Spuštění, historie a doplňování =====
  const history = [];
  let historyIndex = 0, draft = '';
  function run(raw) {
    const value = raw.trim();
    echo(raw);
    if (!value) return;
    if (history[history.length - 1] !== value) history.push(value);
    if (history.length > 50) history.shift();
    historyIndex = history.length; draft = '';
    secret('terminal');
    if (vimMode) { vimInput(value); return; }
    const [word, ...args] = value.split(/\s+/);
    const name = normalize(word);
    const command = commands[name] || commands[aliases[name]];
    if (command) command.run(args, value);
    else if (links.some(link => link.name === name)) copy([name]);
    else if (Object.hasOwn(hidden, name)) hidden[name](args, value);
    else print(['bash: ', 't-err'], `${word}: příkaz nenalezen. `, ['Zkus help.', 't-dim']);
  }
  const commonPrefix = words => words.reduce((prefix, word) => {
    let index = 0;
    while (index < prefix.length && prefix[index] === word[index]) index++;
    return prefix.slice(0, index);
  });
  // Vrací true, když bylo co doplnit nebo vypsat (jinak Tab normálně posune fokus dál).
  function complete() {
    if (vimMode) return false;
    const value = input.value;
    const parts = value.split(/\s+/);
    const current = parts[parts.length - 1];
    let candidates, prefix;
    if (parts.length === 1) {
      candidates = [...Object.keys(commands), ...links.map(link => link.name)].filter(name => name.startsWith(normalize(current)));
      prefix = '';
    } else {
      const word = normalize(parts[0]);
      const command = commands[word] || commands[aliases[word]];
      if (!command?.args) return false;
      candidates = command.args().filter(option => option.startsWith(normalize(current)));
      prefix = value.slice(0, value.length - current.length);
    }
    if (!current && parts.length === 1) return false;
    if (!candidates.length) return false;
    if (candidates.length === 1) { input.value = `${prefix}${candidates[0]} `; return true; }
    const common = commonPrefix(candidates);
    if (common.length > normalize(current).length) input.value = `${prefix}${common}`;
    else { echo(value); print([candidates.join('  '), 't-dim']); form.scrollIntoView({ block: 'nearest' }); }
    return true;
  }

  let navigated = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (busy) return;
    const value = input.value;
    input.value = '';
    navigated = false;
    run(value);
    if (!navigated) form.scrollIntoView({ block: 'nearest', behavior: smooth() });
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Tab' && !event.shiftKey && !event.altKey && !event.ctrlKey) {
      if (complete()) event.preventDefault();
    } else if (event.key === 'ArrowUp' && history.length) {
      event.preventDefault();
      if (historyIndex === history.length) draft = input.value;
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex];
    } else if (event.key === 'ArrowDown' && historyIndex < history.length) {
      event.preventDefault();
      historyIndex++;
      input.value = historyIndex === history.length ? draft : history[historyIndex];
    } else if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault(); clear();
    } else if (event.ctrlKey && event.key.toLowerCase() === 'c' && input.selectionStart === input.selectionEnd) {
      // Bez označeného textu Ctrl+C přeruší jako v opravdovém terminálu; s výběrem normálně kopíruje.
      event.preventDefault();
      if (vimMode) { print(['Napiš  :q  a stiskni Enter pro opuštění Vimu', 't-dim']); return; }
      if (busy) cancelSequence();
      echo(`${input.value}^C`); input.value = ''; historyIndex = history.length;
    } else if (event.key === 'Escape' && !vimMode) {
      input.value = '';
    }
  });
  // Klik kamkoli do terminálu (mimo odkaz a bez označeného textu) vrátí kurzor do řádku.
  form.closest('.terminal')?.addEventListener('click', event => {
    if (event.target.closest('a, button, input') || String(window.getSelection?.() || '')) return;
    input.focus({ preventScroll: true });
  });
  window.addEventListener('motionchange', () => { if (window.siteCalm && busy) { cancelSequence(); print(['Klid, dělám si legraci. Nic se nesmazalo.', 't-ok']); secret('rmrf'); } });

  window.siteTerminal = {
    focus() {
      form.scrollIntoView({ behavior: smooth(), block: 'center' });
      input.focus({ preventScroll: true });
    },
    run,
  };
})();
