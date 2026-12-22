/* Téma dne: podle pražského data vybere svátek, událost nebo roční období, nakreslí za obsah řídký vzor z ikon
   a do úvodu napíše komentář (// advent · do Štědrého dne zbývá 21 dní). Pořadí: narozeniny → událost → advent → roční období.
   Náhled libovolného tématu: ?tema=<id> v adrese (třeba ?tema=halloween). Vypínač v paletě, uloženo v borik-day. */
(() => {
  'use strict';
  const root = document.documentElement;
  const storage = window.siteStorage;
  const config = window.SITE_CONFIG;
  const DAY = 86_400_000;
  const utc = (year, month, day) => Date.UTC(year, month - 1, day);
  const pad = number => String(number).padStart(2, '0');
  const weekday = time => new Date(time).getUTCDay();
  const dateParts = time => { const date = new Date(time); return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() }; };
  const pragueFormat = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Prague', year: 'numeric', month: 'numeric', day: 'numeric' });
  // Dnešek v Praze jako půlnoc UTC téhož kalendářního dne (pro počítání dní bez starostí s letním časem).
  function today() {
    const parts = Object.fromEntries(pragueFormat.formatToParts(new Date()).map(part => [part.type, part.value]));
    return utc(Number(parts.year), Number(parts.month), Number(parts.day));
  }
  const remaining = days => (days === 1 ? 'zbývá 1 den' : days >= 2 && days <= 4 ? `zbývají ${days} dny` : `zbývá ${days} dní`);

  // ===== Ikony 24 × 24 (obrysy) =====
  const icons = {
    snowflake: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.5 3.8L12 5.6l2.5-1.8M9.5 20.2l2.5-1.8 2.5 1.8"/>',
    star: '<path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.6l-5.3 2.9 1.1-5.9-4.4-4.1 6-.8z"/>',
    tree: '<path d="M12 2.5l4.5 6h-2.7l3.7 5.5h-3.2l3.2 5H6.5l3.2-5H6.5l3.7-5.5H7.5zM12 19v3"/>',
    gift: '<path d="M4.5 10.5h15V21h-15zM3 7.5h18v3H3zM12 7.5V21M12 7.5C10.5 4 7 3.5 7 5.6S12 7.5 12 7.5s5 .1 5-1.9-3.5-1.6-5 1.9"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.2-9.2C1.6 7.4 3.8 4.5 7 4.5c2.1 0 3.7 1.2 5 3 1.3-1.8 2.9-3 5-3 3.2 0 5.4 2.9 4.2 6.3C19.5 15.4 12 20 12 20z"/>',
    egg: '<path d="M12 2.5c-3.6 0-6.6 5.6-6.6 10.3a6.6 6.6 0 0 0 13.2 0C18.6 8.1 15.6 2.5 12 2.5z"/><path d="M5.8 11.5l2 1.6 2.1-1.6 2.1 1.6 2.1-1.6 2.1 1.6 2-1.6"/>',
    flower: '<circle cx="12" cy="8.5" r="1.8"/><circle cx="12" cy="4.6" r="2.1"/><circle cx="15.7" cy="7.3" r="2.1"/><circle cx="14.3" cy="11.6" r="2.1"/><circle cx="9.7" cy="11.6" r="2.1"/><circle cx="8.3" cy="7.3" r="2.1"/><path d="M12 13.7V22M12 19c1.8-2.4 4-2.6 5-2.2-.9 2.3-3.1 2.8-5 2.2z"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    leaf: '<path d="M4.5 19.5C4.5 10.5 10 4.5 20 4c-.5 10-6.5 15.5-15.5 15.5zM4.5 19.5L14 10"/>',
    linden: '<path d="M12 21.5v-4.2M12 17.3c-5 0-8.2-3.6-8.2-7.6 0-3.4 2.7-5.6 5.2-5.1 1.5.3 3 1.6 3 1.6s1.5-1.3 3-1.6c2.5-.5 5.2 1.7 5.2 5.1 0 4-3.2 7.6-8.2 7.6zM12 17.3V8.5M12 12.5l-3-2.2M12 14.8l3.3-2.4"/>',
    candle: '<path d="M9.5 10.5h5V21h-5zM12 10.5V8.2M12 2.8c1.6 2 1.7 3.6 0 5.4-1.7-1.8-1.6-3.4 0-5.4z"/>',
    note: '<path d="M9 17.5V5.2l11-2.2v12.3"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="15.3" r="2.5"/>',
    rocket: '<path d="M12 2.5c3 2.2 4.8 5.8 4.8 9.7L15 16H9l-1.8-3.8c0-3.9 1.8-7.5 4.8-9.7zM9 16l-2.8 3 .7-5.2M15 16l2.8 3-.7-5.2M10.8 19.5h2.4"/><circle cx="12" cy="9.5" r="1.6"/>',
    planet: '<circle cx="12" cy="12" r="5.2"/><ellipse cx="12" cy="12" rx="10.5" ry="3.4" transform="rotate(-24 12 12)"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M4.5 7.5h15M4.5 16.5h15"/>',
    flame: '<path d="M12 2.5c.8 3.8 5.8 5.6 5.8 11.3a5.8 5.8 0 0 1-11.6 0c0-3 1.7-4.9 2.8-6.7.2 1.9 1 3 2.1 3.2-.2-3.1-.4-5.3.9-7.8z"/>',
    pumpkin: '<path d="M12 7.2c-4.3 0-8.3 2.6-8.3 6.9s4 6.9 8.3 6.9 8.3-2.6 8.3-6.9-4-6.9-8.3-6.9z"/><path d="M12 7.2c-1.9 0-3 3.2-3 6.9s1.1 6.9 3 6.9 3-3.2 3-6.9-1.1-6.9-3-6.9zM12 7.2V4.5c1 0 2-.5 2.6-1.4"/>',
    crown: '<path d="M3.5 18h17l-1.4-10-4.6 4.2L12 5.5l-2.5 6.7-4.6-4.2zM3.5 21h17"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v14c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v14"/>',
    bell: '<path d="M6 16.5v-5.3a6 6 0 0 1 12 0v5.3l1.8 2H4.2zM10 20.5a2 2 0 0 0 4 0M12 3.2V5"/>',
    disk: '<path d="M4 4h12.5L20 7.5V20H4zM8 4v5h7V4M7 20v-6.5h10V20"/>',
    code: '<path d="M8 6.5L2.5 12 8 17.5M16 6.5l5.5 5.5-5.5 5.5M14 4l-4 16"/>',
    question: '<path d="M8.8 8.8a3.3 3.3 0 1 1 4.9 2.9c-1.1.6-1.7 1.4-1.7 2.6v.9M12 19v.2"/>',
    balloon: '<path d="M12 2.5c3.4 0 6 2.7 6 6.3C18 13 14.8 16 12 16s-6-3-6-7.2c0-3.6 2.6-6.3 6-6.3zM11 16l1 1.5 1-1.5M12 17.5c0 2-2 2.3-1.6 4"/>',
    sparkle: '<path d="M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5M5.3 5.3l3 3M15.7 15.7l3 3M18.7 5.3l-3 3M8.3 15.7l-3 3"/>',
    bolt: '<path d="M13.5 2.5L4.5 14h6.5l-1 7.5 9-11.5h-6.5z"/>',
  };

  // ===== Témata =====
  // kind 'event' = konkrétní den („dnes: …“), 'period' = advent a roční období. colors chybí = barva motivu.
  // drift: down (výchozí), up, diag, none. stripe = pruh trikolóry pod lištou (státní svátky).
  const czech = ['#ffffff', '#ff5a5f', '#5b8def'];
  const fixed = {
    '01-01': { id: 'novy-rok', name: 'Nový rok', note: 'a Den obnovy samostatného českého státu', icons: ['sparkle', 'star', 'linden'], colors: czech, stripe: true, drift: 'diag' },
    '01-06': { id: 'tri-kralove', name: 'Tři králové', note: 'K + M + B', icons: ['crown', 'star'], colors: ['#f2c14e', '#ffffff'] },
    '02-14': { id: 'valentyn', name: 'Valentýn', note: 'posílám ♥ každému, kdo sem zabloudí', icons: ['heart'], colors: ['#ff6b8b', '#ff9eb5'], drift: 'up' },
    '03-08': { id: 'mdz', name: 'Mezinárodní den žen', note: 'kytka nikdy nezklame', icons: ['flower', 'leaf'], colors: ['#ff8fab', '#7ee787'] },
    '03-14': { id: 'pi', name: 'Den čísla π', note: '3,14159 26535 89793…', icons: ['t:π', 't:3.14'] },
    '03-28': { id: 'ucitele', name: 'Den učitelů', note: 'díky všem, co to s námi vydrží', icons: ['book', 'star'] },
    '03-31': { id: 'zalohy', name: 'Světový den zálohování', note: 'máš zálohované fotky?', icons: ['disk', 'code'] },
    '04-01': { id: 'april', name: 'Apríl', note: 'dneska nevěř ničemu, co tu stojí', icons: ['question'], drift: 'diag' },
    '04-12': { id: 'vesmir', name: 'Mezinárodní den letů do vesmíru', note: 'na borik.space příznačné', icons: ['rocket', 'planet', 'star'], drift: 'up' },
    '04-22': { id: 'zeme', name: 'Den Země', note: 'jinou planetu s hudbou zatím nemáme', icons: ['globe', 'leaf'], colors: ['#7ee787', '#79c0ff'] },
    '04-30': { id: 'carodejnice', name: 'Pálení čarodějnic', note: 'Filipojakubská noc, buřty na oheň', icons: ['flame', 'star'], colors: ['#ff9e64', '#f2c14e'], drift: 'up' },
    '05-01': { id: 'maj', name: 'Svátek práce a první máj', note: 'lásky čas, pusa pod rozkvetlou třešní', icons: ['flower', 'heart'], colors: ['#ffb3c6', '#ffffff'] },
    '05-04': { id: 'may-the-4th', name: 'May the 4th', note: 'ať tě provází Síla', icons: ['star', 'planet'], drift: 'diag' },
    '05-08': { id: 'vitezstvi', name: 'Den vítězství', note: 'konec druhé světové války v Evropě', icons: ['linden'], colors: czech, stripe: true, drift: 'none' },
    '05-25': { id: 'rucnik', name: 'Ručníkový den', note: 'hlavně nepanikař a měj u sebe ručník', icons: ['t:42', 'star'], drift: 'diag' },
    '06-01': { id: 'deti', name: 'Mezinárodní den dětí', note: 'dneska je dovoleno blbnout', icons: ['balloon', 'star'], colors: ['#ff6b8b', '#79c0ff', '#f2c14e'], drift: 'up' },
    '06-21': { id: 'svatek-hudby', name: 'Svátek hudby', note: 'a nejdelší den v roce, pusť si něco nahlas', icons: ['note', 'sun'] },
    '07-05': { id: 'cyril-metodej', name: 'Den slovanských věrozvěstů Cyrila a Metoděje', note: 'hlaholice, první slovanské písmo', icons: ['book', 'linden'], colors: czech, stripe: true, drift: 'none' },
    '07-06': { id: 'hus', name: 'Den upálení mistra Jana Husa', note: '„hledej pravdu“', icons: ['book', 'candle'], colors: czech, stripe: true, drift: 'none' },
    '07-13': { id: 'rock', name: 'Světový den rocku', note: 'hlasitost na maximum', icons: ['bolt', 'note'] },
    '09-28': { id: 'statnost', name: 'Den české státnosti', note: 'svatý Václav, patron české země', icons: ['crown', 'linden'], colors: czech, stripe: true, drift: 'none' },
    '10-01': { id: 'den-hudby', name: 'Mezinárodní den hudby', note: 'bez hudby by tu bylo ticho', icons: ['note'] },
    '10-28': { id: 'cssr', name: 'Den vzniku samostatného československého státu', note: '1918', icons: ['linden'], colors: czech, stripe: true, drift: 'none' },
    '10-31': { id: 'halloween', name: 'Halloween', note: 'koleda, nebo vyvedu lumpárnu', icons: ['pumpkin', 'star'], colors: ['#ff9e64', '#bb9af7'] },
    '11-02': { id: 'dusicky', name: 'Památka zesnulých', note: 'dušičky, čas zapálit svíčku', icons: ['candle'], colors: ['#f2c14e'], drift: 'none' },
    '11-17': { id: 'svoboda', name: 'Den boje za svobodu a demokracii', note: 'a Mezinárodní den studentstva', icons: ['candle', 'linden'], colors: czech, stripe: true, drift: 'none' },
    '12-05': { id: 'mikulas', name: 'Mikuláš', note: 'čert, anděl a balíček s ovocem', icons: ['star', 'bell'], colors: ['#ffffff', '#f2c14e', '#ff6b6b'] },
    '12-24': { id: 'stedry-den', name: 'Štědrý den', note: 'veselé Vánoce!', icons: ['tree', 'gift', 'star'], colors: ['#7ee787', '#ff6b6b', '#f2c14e'] },
    '12-25': { id: 'vanoce', name: 'Vánoce', note: '1. svátek vánoční, cukroví ještě je', icons: ['tree', 'gift', 'star'], colors: ['#7ee787', '#ff6b6b', '#f2c14e'] },
    '12-26': { id: 'stepan', name: 'Vánoce', note: '2. svátek vánoční, svatý Štěpán', icons: ['tree', 'gift', 'star'], colors: ['#7ee787', '#ff6b6b', '#f2c14e'] },
    '12-31': { id: 'silvestr', name: 'Silvestr', note: 'o půlnoci se tu bude střílet', icons: ['sparkle', 'star'], colors: ['#f2c14e', '#bb9af7', '#79c0ff'], drift: 'diag' },
  };
  const easterTheme = { id: 'velikonoce', name: 'Velikonoce', note: 'pomlázka a malovaná vajíčka', icons: ['egg', 'flower'], colors: ['#ffb3c6', '#a5d6ff', '#c3e88d', '#f2c14e'] };
  const easterNames = ['Velký pátek', 'Bílá sobota', 'Velikonoční neděle', 'Velikonoční pondělí'];
  const programmers = { id: 'programatori', name: 'Den programátorů', note: '256. den v roce, tedy 0x100', icons: ['code', 't:0x100'] };
  const birthday = { id: 'narozeniny', name: 'Narozeniny', note: 'dneska mám narozeniny, level up!', icons: ['balloon', 'gift', 'sparkle'], colors: ['#ff6b8b', '#79c0ff', '#f2c14e'], drift: 'up' };
  const advent = { id: 'advent', kind: 'period', name: 'advent', icons: ['candle', 'star', 'snowflake'], colors: ['#f2c14e', '#ffffff', '#a5d6ff'] };
  const seasons = {
    zima: { id: 'zima', kind: 'period', name: 'zima', next: 'jara', icons: ['snowflake', 'star'], colors: ['#a5d6ff', '#ffffff'] },
    jaro: { id: 'jaro', kind: 'period', name: 'jaro', next: 'léta', icons: ['flower', 'leaf'], colors: ['#c3e88d', '#ffb3c6'], drift: 'diag' },
    leto: { id: 'leto', kind: 'period', name: 'léto', next: 'podzimu', icons: ['sun', 'leaf'], colors: ['#f2c14e', '#ffa657'], drift: 'diag' },
    podzim: { id: 'podzim', kind: 'period', name: 'podzim', next: 'zimy', icons: ['leaf'], colors: ['#ff9e64', '#f2c14e', '#e8735a'] },
  };

  // Velikonoční neděle (gregoriánský výpočet Meeus/Jones/Butcher).
  function easter(year) {
    const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return utc(year, Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1);
  }
  // Roční období astronomicky (zjednodušeně na pevná data): jaro 20. 3., léto 21. 6., podzim 22. 9., zima 21. 12.
  function season(time) {
    const { year } = dateParts(time);
    const points = [[utc(year, 3, 20), 'jaro'], [utc(year, 6, 21), 'leto'], [utc(year, 9, 22), 'podzim'], [utc(year, 12, 21), 'zima'], [utc(year + 1, 3, 20), 'jaro']];
    let index = points.findIndex(([start]) => time < start);
    const current = index === 0 ? 'zima' : points[index - 1][1];
    const theme = seasons[current];
    return { ...theme, note: `do ${theme.next} ${remaining(Math.round((points[index][0] - time) / DAY))}` };
  }
  const [birthYear, birthMonth, birthDay] = (config?.birthday || '').split('-').map(Number);
  function themeFor(time) {
    const { year, month, day } = dateParts(time);
    if (month === birthMonth && day === birthDay && birthYear) return birthday;
    const fromEaster = Math.round((time - easter(year)) / DAY);
    if (fromEaster >= -2 && fromEaster <= 1) return { ...easterTheme, name: easterNames[fromEaster + 2] };
    const key = `${pad(month)}-${pad(day)}`;
    if (fixed[key]) return fixed[key];
    if (Math.round((time - utc(year, 1, 1)) / DAY) + 1 === 256) return programmers;
    // Advent: od čtvrté neděle před Štědrým dnem do 23. 12.
    const christmasEve = utc(year, 12, 24);
    const firstSunday = christmasEve - weekday(christmasEve) * DAY - 21 * DAY;
    if (time >= firstSunday && time < christmasEve) {
      const week = Math.floor((time - firstSunday) / DAY / 7) + 1;
      return { ...advent, name: weekday(time) === 0 ? `${week}. adventní neděle` : 'advent', note: `do Štědrého dne ${remaining(Math.round((christmasEve - time) / DAY))}` };
    }
    return season(time);
  }
  // Všechna témata podle id (pro náhled ?tema=…).
  const byId = new Map([...Object.values(fixed), easterTheme, programmers, birthday, advent, ...Object.values(seasons)].map(theme => [theme.id, theme]));
  function previewTheme(id) {
    if (!byId.has(id)) return null;
    if (id === 'advent') return { ...advent, note: 'do Štědrého dne zbývá 21 dní' };
    if (seasons[id]) return { ...seasons[id], note: `do ${seasons[id].next} zbývá 42 dní` };
    return byId.get(id);
  }

  // ===== Vzor =====
  // Dlaždice 300 × 300 se šesti nepravidelně rozházenými ikonami (různá velikost a natočení), aby vzor
  // nepůsobil jako mřížka; tloušťka čáry je pro všechny stejná.
  const TILE = 300;
  const slots = [[24, 30, 26, -14], [168, 18, 20, 16], [96, 118, 30, 6], [236, 104, 22, -22], [40, 214, 22, 20], [178, 222, 28, -8]];
  const escapeXml = text => text.replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
  function pattern(theme) {
    const accent = getComputedStyle(root).getPropertyValue('--accent').trim() || '#c792ea';
    const colors = theme.colors?.length ? theme.colors : [accent];
    const shapes = slots.map(([x, y, size, rotate], index) => {
      const icon = theme.icons[index % theme.icons.length];
      const color = colors[index % colors.length];
      if (icon.startsWith('t:')) {
        const text = icon.slice(2), fontSize = Math.round(size * (text.length > 2 ? .62 : .9));
        return `<text x="${x}" y="${y + size * .8}" transform="rotate(${rotate} ${x + size / 2} ${y + size / 2})" font-family="ui-monospace,Consolas,monospace" font-size="${fontSize}" font-weight="700" fill="${escapeXml(color)}">${escapeXml(text)}</text>`;
      }
      return `<g transform="translate(${x} ${y}) scale(${(size / 24).toFixed(3)}) rotate(${rotate} 12 12)" stroke="${escapeXml(color)}" stroke-width="${(1.5 * 24 / size).toFixed(2)}">${icons[icon] || icons.star}</g>`;
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="${TILE}" viewBox="0 0 ${TILE} ${TILE}"><g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${theme.opacity ?? .14}">${shapes.join('')}</g></svg>`;
  }
  // Posun o celou dlaždici = plynulá smyčka (CSS animace day-drift).
  const drifts = { down: ['0px', `${TILE}px`], up: ['0px', `-${TILE}px`], diag: [`${TILE}px`, `${TILE}px`], none: ['0px', '0px'] };

  // ===== Vykreslení =====
  const layer = document.createElement('div');
  layer.className = 'day-theme';
  layer.setAttribute('aria-hidden', 'true');
  document.body.prepend(layer);
  const heroDay = document.getElementById('hero-day');
  const requested = new URLSearchParams(location.search).get('tema');
  let enabled = requested === 'off' ? false : storage?.get('borik-day') !== 'off';
  const preview = requested && requested !== 'off' ? previewTheme(requested) : null;
  let current = null, renderedKey = '';
  root.classList.toggle('day-preview', Boolean(preview)); // náhled ukáže vzor, i když zrovna sněží

  function render() {
    const theme = enabled ? (preview || themeFor(today())) : null;
    const key = theme ? `${theme.id}|${theme.name}|${theme.note}|${theme.colors ? '' : getComputedStyle(root).getPropertyValue('--accent').trim()}` : 'off';
    if (key === renderedKey) return;
    renderedKey = key; current = theme;
    root.classList.toggle('day-on', Boolean(theme));
    root.classList.toggle('day-stripe', Boolean(theme?.stripe));
    if (theme) {
      root.dataset.day = theme.id;
      layer.style.setProperty('--day-pattern', `url("data:image/svg+xml,${encodeURIComponent(pattern(theme))}")`);
      const [dx, dy] = drifts[theme.drift || 'down'];
      layer.style.setProperty('--day-dx', dx); layer.style.setProperty('--day-dy', dy);
      layer.classList.toggle('is-static', theme.drift === 'none');
    } else delete root.dataset.day;
    if (heroDay) {
      heroDay.replaceChildren();
      if (theme) {
        const mark = document.createElement('span');
        mark.className = 'c-mark'; mark.setAttribute('aria-hidden', 'true'); mark.textContent = '// ';
        const name = document.createElement('b');
        name.textContent = theme.name;
        heroDay.append(mark, theme.kind === 'period' ? '' : 'dnes: ', name, theme.note ? ` · ${theme.note}` : '');
      }
    }
  }
  function upcoming(count = 3) {
    const start = today(), found = [];
    let lastId = themeFor(start).id;
    for (let offset = 1; offset <= 400 && found.length < count; offset++) {
      const time = start + offset * DAY, theme = themeFor(time);
      if (theme.kind !== 'period' && theme.id !== lastId) found.push({ date: dateParts(time), theme });
      lastId = theme.id;
    }
    return found;
  }

  window.siteDay = {
    get enabled() { return enabled; },
    get current() { return current; },
    upcoming,
    themeToday: () => themeFor(today()),
    toggle() {
      enabled = !enabled;
      storage?.set('borik-day', enabled ? 'on' : 'off');
      render();
      window.siteActions?.toast(enabled ? `Téma dne zapnuté: ${current?.name || ''}.` : 'Téma dne vypnuté. Pozadí je zase čisté.');
    },
  };
  window.addEventListener('minutechange', render);
  window.addEventListener('themechange', render);
  render();
})();
