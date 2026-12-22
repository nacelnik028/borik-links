# Kontext projektu pro další chaty

Poslední aktualizace: 22. 12. 2026. Tento soubor čti při zahájení práce v projektu. Po podstatných změnách aktualizuj příslušné části, zejména aktuální stav a rozpracované návrhy. Je to mapa projektu; před úpravou ověř skutečný stav dotčeného kódu a `git status`, protože soubory se mohou mezitím změnit.

## Desáté kolo: velké obaly a klidnější barvy — 22. 12. 2026

Návrh si uživatel nejdřív prohlédl na obrázcích a pak schválil.

- **Top 3:** `.favorite-group` už nemá `.panel` ani rámeček. Karta je `.favorite-cover` (poměr 2 : 3, obsahuje `.favorite-rank` a obrázek) a `.favorite-content` s názvem a `.favorite-meta`. První sloupec je 1,35× širší, spodní hrany obalů lícují přes subgrid. Do 960 px jsou skupiny pod sebou s nadpisem vlevo, do 660 px nadpis nad obaly. Náhradní ikona ze Steamu má `.is-icon`. Proužky `.favorite-meter` a odpočet pořadí jsou zrušené.
- **Barvy:** výrazný je jen `--accent` (i jméno v úvodu, takže se ladí podle hudby). `--key` je tlumená `--secondary` pro klíče a názvy; `--str`, `--num` a `--punc` jsou neutrální a společné všem motivům.
- **Stavový řádek:** tmavý (`--bg-3`), akcent mají jen ikony a `main`. Na 404 zůstává červený.
- **Odkazy:** `.si-id` je skryté na všech šířkách, poznámka je hned za cílem.

Ověření: headless Edge, šest šířek × tři motivy × běžný a klidný režim, geometrie obalů, stavy panelů, kontrast nejméně 5,4 : 1: 314/314, 18 Node testů, build, screenshoty s živými daty. Neověřeno: Firefox, Safari, skutečný telefon.

## Deváté kolo: Spotify panel a datum narození — 22. 12. 2026

- **Spotify panel:** jedna vlna `.sound-wave` (48 sloupků, zbytek výšky panelu) nahradila proužek průběhu i spodní vlnu. `updateProgress` dává sloupkům `.is-played` / `.is-now`, `shapeWave` počítá tvar z ID skladby (pořád jen dekorace). Pod ní `.sp-foot` (čas, odkaz, délka). Ekvalizér je u štítku „přehrávám“, název má až dva řádky. Stejné rozvržení má i ticho (nota místo obalu, z vlny čárkovaná linka). Velikost obalu řídí `--art` (80 px, 128 px vedle bia bez aktivity na Discordu).
- **Datum narození:** uživatel ho nechce veřejně. V `config.js` je jen `born: 'RRRR-MM'`; **den nikam nepsat** (ani do dokumentace, testů a commitů). Věk se mění prvního v měsíci, LEVEL odpočítává měsíce. Automatické oslavy narozenin (konfety, „LEVEL UP“, téma dne, `window.siteBirthday`) jsou zrušené; starší zmínky níže neplatí. Historie Gitu byla 22. 12. 2026 na žádost uživatele přepsaná (větve `main`, `observator` a tag `zaloha-observator-2026-12-01`), takže starší hashe commitů zmíněné níže už neplatí. Místní záloha původní historie je v `../borik-links-pred-prepisem-2026-12-22.bundle`; **nikam ji nepushovat**.

Ověření: headless Edge, stejná sada jako v osmém kole rozšířená o vlnu, patičku panelu a věk na přelomu měsíce: 264/264, 18 Node testů, build. Neověřeno: Firefox, Safari, skutečný telefon.

## Osmé kolo: úklid — 22. 12. 2026

Uživatel schválil „uklízecí kolo“ (ubírat, ne přidávat). Hotovo:

- **Pozadí:** `#fx-canvas` je za obsahem (`z-index: 0`), třída `.is-front` ho dá přes obsah jen po dobu deště kódu. Když sněží, má `<html>` třídu `is-snowing` (nastavuje `setSnow`) a CSS schová tečkovanou mřížku i vzor tématu dne; komentář `#hero-day` zůstává. Náhled `?tema=` má třídu `day-preview` a vzor ukáže i při sněžení. V klidném režimu nesněží, takže vzor i mřížka jsou vidět.
- **Nadpisy sekcí:** psaní znak po znaku je zrušené (`.tt`, `title-type`), píše se jen jméno v úvodu.
- **Bio:** tři zvýraznění (věk, hudba, hry), bez opakovaného pozdravu.
- **Prázdný Discord:** bez `.is-active` je `.activity-panel` jeden řádek (název souboru a stav). Od 851 px má pak Spotify větší obal (128 px, přes `:has()`) a prázdný stav uprostřed.
- **Stavový řádek:** smršťuje se jen `#sb-game` a `#sb-music`, obě s výpustkou; stav a čas se neořezávají. Do 660 px a na dotyku je místo „Ctrl K“ nápis „Menu“ (`.sb-key` / `.sb-menu`).
- **Odkazy do 660 px:** dva řádky (název s komentářem, pod nimi cíl), dlouhá ID u Steamu a Spotify jsou ve `.si-id` a na mobilu skrytá. Terminál a kopírování dál používají celý odkaz.
- **Obrázky:** nepoužívané `assets/favorites/` smazané; `build.mjs` složku `assets` bere jako volitelnou.

Čeká na rozhodnutí uživatele: doména `borik.space` v DNS neexistuje (web běží na `borik-links.netlify.app`). Odpočet pořadí TOP 3 (`08 08 09`) zůstal.

Ověření: headless Edge přes Python Playwright, simulovaný Lanyard a funkce TOP 3; šířky 1440, 1200, 850, 660, 390 a 360 px × tři motivy × běžný a klidný režim, stavy panelů, déšť přes sníh, červenec bez sněhu, náhled tématu, dotykový tablet, výpadek spojení, terminál a kopírování: 225/225. Prohlédnuty screenshoty, 18 Node testů, build. Neověřeno: Firefox, Safari a skutečný telefon.

## Sedmé kolo: hodnocení a dvě opravy — 3. 12. 2026

Uživatel se ptal, jestli je web perfektní. Odpověď: hodně dobrý (asi 8/10), ne perfektní. Uživatel nechal opravit jen dvě nalezené chyby; výhrady k designu zůstaly jako návrhy (většinu vyřešilo osmé kolo): v prosinci moc vrstev najednou (mřížka, vzor tématu dne, sníh přes text, psaní jména, psaní nadpisů, odpočty), v biu kolem deseti zvýraznění s viditelnými `**`, dva prázdné panely Spotify a Discord většinu času, psané nadpisy a odpočet pořadí TOP 3 na okamžik vypadají rozbitě (`# █`, `08 08 09`). Doporučení: další kolo spíš ubírat než přidávat.

- **Aktivní záložka:** IntersectionObserver s pásmem 45–50 % výšky okna nahradilo počítání při scrollu (rAF) v `interactions.js`: aktivní je poslední sekce, jejíž začátek přejel čáru ve 35 % výšky okna; při `scrollY < 8` vždy `hero`, na konci stránky (do 8 px) vždy poslední sekce. Skok na sekci (klik na jakoukoli kotvu `a[href^="#"]` s ID sekce záložky, tedy záložky, paleta a „Najdeš mě tady“, a `cd` v terminálu přes `window.siteTabs.hold(id)`) rovnou vybere cílovou záložku a podrží ji, dokud posun nedoběhne (150 ms bez scrollu, bez posunu 600 ms). Kolečko, dotyk, klávesa nebo stisk ukazatele podržení hned zruší. Dřív na vysokých a úzkých oknech (2560×1440, 1280×1400) svítil nahoře `about.md`, po kliknutí na `top3.json` `links.sh` (sekce se k čáře nedostane) a na mobilu na konci stránky `top3.json` (konec stránky tvoří nesledovaná sekce nastavení).
- **Oznámení nad patičkou:** `#notices` (toast i odemčená tajemství) mají `bottom: calc(var(--bar) + 14px + var(--notice-lift, 0px))`; `interactions.js` při scrollu a resize nastavuje `--notice-lift` na viditelnou výšku patičky nad stavovým řádkem, takže oznámení už nezakrývají Klidný režim a šipku nahoru (dřív při dosažení konce stránky s tajemstvím „Až na dno“).

Ověření: headless Edge přes Python Playwright, osm velikostí okna (1440×900, 1920×1080, 2560×1440, 800×719, 1280×1400, 850×1000, 390×844, 360×640): záložka nahoře, klik na každou záložku, postupný scroll kolečkem dolů i nahoru (každá záložka jednou a ve správném pořadí), `cd top3` a `cd ~`, tlačítko „Najdeš mě tady“, konec stránky, oznámení i toast nad patičkou bez překryvu tlačítek a nahoře zpět 42 px nad spodním okrajem. 112/112 (před opravou 54/80). K tomu skutečné kliknutí myší, klepnutí prstem, Enter z klávesnice, kotva v paletě a klidný režim: 40/40. Prohlédnuty screenshoty patičky s toastem na 1440 a 390 px. Konzole bez chyb, 18 Node testů, build, `node --check`, `git diff --check`.

Neověřeno: Firefox a Safari, skutečný telefon (setrvačný scroll po klepnutí na záložku).

## Šesté kolo: drobnosti a téma dne — 3. 12. 2026

Uživatel chtěl drobnosti z návrhů a během práce doplnil „tematická pozadí podle českých i světových událostí a ročních období“. Vlastní hosting písma a testy ve Firefoxu, Safari a na telefonu zůstávají jako další možné kroky.

- **Ř/Sl ve stavovém řádku:** `#sb-pos` (aria-hidden, skryté do 660 px) plní `interactions.js`: řádek = (scrollY + výška myši) / výška řádku těla, sloupec = vodorovná poloha myši od levého okraje `main` / šířka znaku (měřeno na 20 nulách, znovu po načtení písma a při resize). Dotyk se nepočítá, bez myši je sloupec 1.
- **Změna skladby:** `setSong(text, animate)` v `presence.js` smaže původní název po znacích Unicode až ke společnému začátku a dopíše nový (18 ms mazání, psaní 14–40 ms podle délky), během toho `.sp-song.is-typing` s blikajícím kurzorem. `title` se mění hned, `data-full` drží cíl, aby opakované stejné aktualizace animaci nerestartovaly. Animuje se jen při změně za poslechu (`wasPlaying`), ne v klidném režimu ani ve skryté kartě.
- **Rozsypání názvů sítí:** `interactions.js` při `pointerenter` (ne dotyk, ne fokus z klávesnice, kvůli čtečce) přepisuje `.si-name` náhodnými znaky a zleva doprava je vrací (360 ms). Původní text je v `data-text`; `copyLink` v `app.js` hledá podle něj.
- **Psaní nadpisů (zrušeno v osmém kole):** `interactions.js` obalí text `.file-title` do `.tt`, nastaví `--chars` a třídu `title-type` na `<html>`; IntersectionObserver (0,6) přidá `.is-typing`, CSS animuje `max-width` po krocích `steps(--chars)` o šířku znaku `1ch - .02em` (kvůli letter-spacing), po `animationend` `.is-typed`. Skrytí platí jen pro `html.title-type:not(.calm)`, takže klidný režim zapnutý kdykoli ukáže celý text. Text je pořád v DOM (aria-labelledby funguje).
- **404:** `404.html` v kořeni (build ho kopíruje do `dist`, Netlify ho ukáže pro neexistující cesty se stavem 404). Absolutní cesty k CSS, motiv z `borik-theme`, hledaná cesta jen přes `textContent`, červený stavový řádek `.statusbar.is-error`, panel `.problems`. Bez app.js a dalších skriptů.
- **Téma dne (`js/calendar.js`, načítá se poslední):** pražské datum přes `Intl`, počítání po dnech v UTC půlnocích. Priorita: narozeniny z configu → Velikonoce (Velký pátek až pondělí, výpočet Meeus/Jones/Butcher) → pevné dny v `fixed` (`MM-DD`) → Den programátorů (256. den) → advent (od 4. neděle před 24. 12. do 23. 12., v neděli „N. adventní neděle“) → roční období (pevně 20. 3., 21. 6., 22. 9., 21. 12.) s odpočtem „do jara zbývá…“ (správné tvary den/dny/dní). Téma má `id`, `name`, `note`, `icons` (obrysové SVG ikony 24 × 24 z objektu `icons`, nebo text `t:…`), volitelně `colors` (jinak barva motivu, při `themechange` se překreslí), `drift` (down/up/diag/none; pietní dny `none`), `stripe` (státní svátky: pruh trikolóry pod lištou přes `html.day-stripe .topbar::after`), `kind: 'period'` (advent, období bez „dnes:“). Vzor: dlaždice 300 × 300 se šesti ikonami, SVG jako data URI v `--day-pattern` na vrstvě `.day-theme` (fixed, z-index 0 pod `.page-shell`, inset -300 px) posouvané `transform` o celou dlaždici za 120 s; v klidném režimu stojí. Komentář v úvodu: `#hero-day` (dřív prázdný šestý řádek). `html[data-day]`, třídy `day-on`, `day-stripe`. Náhled `?tema=<id>` (i `?tema=off`), vypínač v paletě „Téma dne“ (`borik-day`), terminál `tema` (dnešek a další 4 události). API `window.siteDay` (`enabled`, `current`, `upcoming(n)`, `themeToday()`, `toggle()`).

Ověření: headless Edge přes Python Playwright, `page.clock.set_system_time` pro 17 dat (advent, 1. adventní neděle, Mikuláš, 22. a 23. 12. kvůli tvarům dny/den, Štědrý den, zima po Vánocích, Nový rok s pruhem, Velký pátek a Velikonoční pondělí 2026, Den programátorů 2026 i přestupný 2028, narozeniny, léto, podzim, jaro, Den české státnosti s pruhem), náhledy `?tema=`, vypnutí v paletě a po reloadu, terminál `tema`; Ř/Sl podle myši a scrollu; nadpis skrytý před příjezdem a celý po něm, v klidném režimu hned celý; rozsypání a návrat názvu; změna skladby (částečný text během psaní, konečný text, okamžitě v klidném režimu); 404 na vnořené cestě se styly, bez přetékání na 1440 a 360 px. 45/45 nových kontrol, k tomu znovu 79/79 a 24/24 z předchozích kol (šířky × motivy × režimy bez přetékání, teď i s vrstvou tématu). Prohlédnuty screenshoty adventu, státnosti, Velikonoc (i 390 px), Halloweenu, léta, Valentýna, π, 404 a Spotify panelu.

Neověřeno: skutečné nasazení 404 na Netlify, plynulost posunu vzoru na slabém hardwaru, Firefox a Safari, čtečka obrazovky u komentáře tématu.

## Páté kolo: živý terminál a tajemství — 3. 12. 2026

Uživatel se ptal, co dál vylepšit. Z návrhů (terminál, nápověda jako v editoru, minimapa, achievementy, drobnosti jako Ř/Sl ve stavovém řádku, mazání názvu skladby backspacem, rozsypání odkazů, 404, vlastní hosting písma) vybral **terminál a achievementy**. Ostatní návrhy zůstávají jako možné další kolo.

- **Terminál (`js/terminal.js`):** pod výpisem `ls -la` v `#links` je `#term-output` (`role="log"`) a `form#term-form` s `#term-prompt` a `#term-input`. Statický řádek `.cmd-idle` s kurzorem zůstává v HTML jako náhrada bez JS; skript ho odebere a formulář odkryje. Příkazy v nápovědě: `help`, `ls [-la]`, `cat <soubor>` (vit.ts, about.md, top3.json, links.sh, settings.json; `.tajemstvi` odmítne), `cd <sekce>` (`~`, vit, about, top3, links, settings; sekce nastavení dostala `id="settings"`), `open <síť>` (sítě se čtou z `.ls .si` v HTML), `whoami`, `status`, `theme <motiv>` (volá `siteActions.setTheme` s místem, takže jde o ruční volbu), `date`, `history`, `tajemstvi`, `clear`. České aliasy bez diakritiky (pomoc, motiv, datum, stav, historie…). Schované příkazy nejsou v nápovědě ani v doplňování: `sudo` (+ `sudo rm -rf /` s animovaným „mazáním“ odkazů `.ls li.is-wiped`), `rm`, `vim`/`vi`/`nvim` (režim s promptem `:` dokud nepadne `:q` apod.), `nano`, `emacs`, `42`, `kafe`, `ahoj`, `exit`, `ping`, `pwd`, `uname`, `echo`, `git status`, `build`/`make`/`npm`, `matrix`/`rain`, `klid`/`calm`, `neofetch`. Tab doplňuje příkazy a argumenty (prázdný řádek nebo nic k doplnění = Tab normálně posune fokus), šipky historie (50 položek, jen v paměti), Ctrl+L, Ctrl+C (bez výběru přeruší, s výběrem kopíruje), Esc vymaže řádek. Výstup jen přes `textContent`, nejvýš 120 prvků. Po `cd` se stránka nevrací k promptu (`navigated`). API `window.siteTerminal` (`focus()`, `run(text)`). Na dotykových zařízeních má políčko 16 px (iOS jinak přibližuje).
- **Tajemství (`js/achievements.js`):** 12 položek s `id`, `title`, `text`, `hint` (texty bez rodu): eof, terminal, avatar, konami, sudo, rmrf, vim, answer (42), teapot (kafe), neofetch, themes (všechny tři motivy; výchozí motiv při návštěvě se počítá, `borik-themes-seen`), night (pražský čas 0:00–3:59). Uložení `borik-secrets` (JSON pole), synchronizace mezi kartami přes událost `storage`. API `window.siteAchievements` (`unlock(id)` vrací true jen při prvním objevu, `open()`, `has()`, `count`, `total`, `list()`). Odemykají je terminal.js, paleta v app.js (sudo, 42, kafe, neofetch), interactions.js (avatar, Konami) a samotný modul (eof přes IntersectionObserver na `.footer-eof`, night, themes přes `themepick`). Po všech dvanácti oznámení „Všechno nalezeno“ a `siteSeason.party()` (konfety bez toastu, nová metoda v sky.js).
- **Zobrazení:** tlačítko `#sb-secrets` ve stavovém řádku (`★ n/12`, `popovertarget="secrets-panel"`, při objevu hvězdička poskočí, po dokončení `.is-complete`). Panel `#secrets-panel` je nativní popover nad stavovým řádkem (bez Popover API náhrada třídou `.is-open`, Esc a klik mimo). Oznámení `.unlock` vyjíždějí v kontejneru `#notices` (vpravo dole, na mobilu přes šířku), kam se přesunul i `#toast`; toast už není `position: fixed` sám o sobě. Víc objevů najednou se řadí s rozestupem 450 ms, nejvýš tři najednou, každé 4,8 s. Čtečce je hlásí skrytý `#unlock-live`. Ve stavovém řádku se smršťují jen `.sb-seg`, ostatní položky mají `flex-shrink: 0` (jinak se na 390 px ořezávalo Ctrl K).
- **Paleta:** nové položky „Otevřít terminál“ (`data-run="terminal"`) a „Nalezená tajemství“ (`data-run="secrets"`) před „Zpět nahoru“. Toast po pěti kliknutích na avatar už neříká „Našel jsi tajemství“ (to teď hlásí oznámení).
- **Konami** se nepočítá, když je fokus v `input` nebo `textarea` (šipky v terminálu slouží historii).

Ověření: headless Edge přes Python Playwright, simulovaný WebSocket se Spotify, simulované odpovědi obou funkcí TOP 3, `page.clock.set_system_time` (15:30 a 1:30 pražského času). Ověřeno: všechny příkazy z nápovědy, Tab (příkaz, argument, více možností, prázdný řádek pustí fokus dál), historie, Ctrl+L, echo s HTML jako text, neznámý příkaz, `open` (zachycené `window.open`), `cd about` doroluje na sekci, `sudo rm -rf /` (mazání a návrat odkazů, v klidném režimu hned), vim a útěk, odemčení všech 12 tajemství včetně noci a dokončení s konfetami, Konami v políčku ignorován, panel (otevření, 12 řádků, Esc, návrat fokusu na tlačítko), paleta otevře panel i terminál, uložení po reloadu. Šířky 1440, 850, 660, 390 a 360 px × tři motivy × běžný a klidný režim s výstupem terminálu a otevřeným panelem bez vodorovného přetékání a s panelem uvnitř okna. Konzole bez chyb. Celkem 79/79 kontrol. Prohlédnuty screenshoty desktopu (help, rm -rf, vim, neofetch, panel, dokončení) a 390 / 360 px. Prošlo 18 Node testů, build, `node --check` a `git diff --check`.

Neověřeno: Firefox a Safari (Popover API, `caret-shape`), skutečný telefon a softwarová klávesnice, čtečka obrazovky u výstupu terminálu a oznámení, `window.open` z `open` při blokování vyskakovacích oken.

**Doplněk téhož dne — kopírování odkazů:** v terminálu `copy <síť>` (aliasy `cp`, `kopirovat`, `zkopirovat`, `kopiruj`, `zkopiruj`) a samotný název sítě (`steam`, `discord`…) zkopíruje odkaz do schránky, u Discordu jméno z `config.discordUsername`. Tab nabízí názvy sítí i jako první slovo. V paletě jsou skryté položky „<Síť> · zkopírovat odkaz“ (`data-run="copy:<síť>"`, za „Kopírovat Discord“, aby po napsání „spotify“ vyhrálo kopírování nad „Barvy podle hudby“; text položek schválně neobsahuje slovo „na“). Sdílené funkce v `app.js`: `siteActions.copyText(text)` (Clipboard API, jinak dočasné textové pole a `execCommand`, fokus se vrací) a `siteActions.copyLink(name)` (odkaz z `.ls .si` bez `search` a `hash`, vrací `{ ok, value, label, discord }`). Kopírování Discordu v paletě používá stejnou cestu, `window.prompt` zůstává jako poslední náhrada. Ověřeno 24 kontrolami v headless Edge (obsah schránky pro všechny sítě, aliasy, velká písmena, neznámá síť, Tab, paleta pro steam, spotify, discord i nezměněný „build“, náhrada bez Clipboard API) a znovu celou sadou 79/79.

## Čtvrté kolo: web jako zdroják — 1. 12. 2026

Uživatel chtěl předělat vzhled do „programátorského stylu“ a z návrhů si vybral směr „web jako zdroják“ (editor kódu, z terminálu jen pár drobností). **Impeccable nepoužívat** (uživatel ho výslovně odmítl); hook Impeccable v projektu ale dál hlásí nálezy po úpravách. Záloha předchozí observatoře: git tag `zaloha-observator-2026-12-01` (pushnutý) a zip `../borik-links-zaloha-observator-2026-12-01.zip` vedle repozitáře.

- **Celek:** stránka se normálně scrolluje, každá sekce je „soubor“: drobečková cesta `.file-path`, nadpis `.file-title` s prefixem z `data-prefix` (`#`, `//`). Jedno písmo JetBrains Mono (Google Fonts, 400/500/700/800 + italic). Pozadí je tečkovaná mřížka. Polární záře, hvězdy, orbity, vlastní kurzor, světlo karet, zrno, magnet, náklon avataru a souhvězdí jsou pryč; `js/aurora.js` je smazaný.
- **Lišta:** `.topbar` se záložkami `.tab[data-tab]` (`vit.ts` → `#hero`, `about.md` → `#about`, `top3.json` → `#top-three`, `links.sh` → `#links`). Aktivní záložku nastavuje `interactions.js` jako `aria-current="location"` (od sedmého kola počítáním při scrollu, viz výše). Do 660 px se lišta posouvá vodorovně a skryje text značky.
- **Stavový řádek:** `.statusbar` přilepený dole v barvě akcentu (`--bar` 28 px, body má odpovídající spodní odsazení). Nahradil `#ticker` / `#ticker-text`. `window.siteTicker.set(klíč, text)` plní políčka `#sb-status`, `#sb-game`, `#sb-music`, `#sb-time` (prázdné se skryje, `data-value` barví tečku stavu); `#sb-level` plní `app.js`.
- **Úvod `vit.ts`:** `.code` s čísly řádků přes CSS čítače (`.l`). Pozdrav je komentář, jméno velký řetězec v `.name-line` (zvýrazněný aktuální řádek), `#hero-now` a `#tagline` jako komentáře, tlačítka na sedmém řádku. Avatar je náhled `avatar.png` (`.hero-art` > `.preview-body` > `#avatar-core`), `#avatar-tilt` už neexistuje. Úvodní sekvence vypisuje řádky postupně podle `--n`.
- **O mně:** `about.md` s frontmatterem (zájmy jako pole), `##` nadpis a bio (`**` kolem zvýraznění jsou vidět). Spotify `spotify.log` a aktivita `discord.log` s řádkem `$ příkaz`; zvuková vlna a ekvalizér skáčou po krocích (`steps`). `#sp-backdrop` je zrušený. Stavový pás jako klíče JSONu (`"praha":`, `"level":`, `"discord":`), radar nahradila tečka.
- **Top 3:** `top3.json`, skupiny jako `"Hry": [ … ]`, tituly v uvozovkách, hodiny v barvě čísel, proužky z kostiček. JS beze změny.
- **Odkazy:** terminál `ls -la ~/odkazy`, řádky `.si` (oprávnění `.si-perm` od 1100 px, ikona v `--brand`, název, `->`, cíl, komentář `#`). Do 660 px dvouřádkově.
- **Motiv:** `settings.json` s tlačítky `data-theme-choice`. Motivy jsou barevná schémata editoru; proměnné `--accent` (klíčová slova), `--secondary` (funkce), `--str`, `--num`, `--punc`, `--dim`, `--faint`, `--bg`, `--bg-2`, `--bg-3`.
- **Efekty (`effects.js`):** plátno `#fx-canvas` nad obsahem (pointer-events none) kreslí jen sníh z hvězdiček a déšť kódu, jinak neběží. `window.siteEffects`: `rain()` (pět kliknutí na avatar, příkaz „Déšť kódu“), `build()` (Konami, příkaz „Spustit build“; dočasný panel `.build-log` nad stavovým řádkem), `snowing`, `setSnow(on)`. V klidném režimu vrací `false`.
- **CRT efekt:** příkaz „CRT efekt“ přepíná `borik-fx` / třídu `fx` (řádkování a vinětace přes `body::after`). Nahradil „Efekty navíc“.
- **Denní doba (`sky.js`):** logika beze změny, vzhled jen přes `html.sky-on[data-sky]` → `--sky-tint` na `body::before` (noc tmavší, svítání a soumrak teplý nádech, den o kousek světlejší). Příkaz se jmenuje „Barvy podle denní doby“. Proměnné `--aurora-*` a `--sky-*`, které `sky.js` dál nastavuje, nic nepoužívá.

Ověření: headless Edge přes Python Playwright se simulovaným WebSocketem a simulovanými odpověďmi obou funkcí TOP 3 a obrázků. Šířky 1440, 850, 660, 390 a 360 px × tři motivy × běžný a klidný režim bez vodorovného přetékání a bez chyb v konzoli. Prohlédnuty screenshoty desktopu, 850, 660, 390 a 360 px, všech tří motivů bez ladění, palety, buildu, deště kódu, úvodní sekvence a stavů nerušit, offline a nedostupné. Ověřeno: Ctrl+K a Enter na „build“, skrytý příkaz `neofetch`, pět kliknutí na avatar, jedno kliknutí otevře profil, Konami, aktivní záložka po kliknutí na každou záložku, klidný režim zastaví déšť. Prošlo 18 Node testů, build, `node --check` a `git diff --check`.

Neověřeno: skutečný Lanyard a obaly ze Spotify CDN, Firefox a Safari, reálný telefon, čtečka obrazovky.

## Třetí kolo observatoře — 16. 11. 2026

Zadání: web klidnější a přehlednější, pár chytrých detailů, nic nepředělávat od nuly. Sdílecí náhled (Open Graph / Twitter a obrázek og-image) uživatel v průběhu zrušil; nedělat ho bez nového zadání.

- **Zklidnění:** ve výchozím stavu zůstává polární záře, hvězdy a ladění barev podle Spotify. Warp při scrollu, náhodné meteory, magnet a zrno jsou za třídou `fx` na `<html>`, kterou zapíná příkaz palety „Efekty navíc“ (`borik-fx` = `on`; v klidném režimu se třída nenastaví). Jednorázové příkazy Warp a Meteorický roj, Konami kód a pět kliknutí na avatar fungují vždy (mimo klidný režim). Nadpisy sekcí, obrysové číslice, bio, čísla TOP 3, světlo okrajů karet a podsvícení Spotify jsou tlumenější; nejvýraznější zůstává jméno a živý stav. `.hero-meta`, štítek stavu u avataru (`#presence-status`, `#lseen`) a jiskřičky kolem avataru jsou odstraněné.
- **Řádka „právě teď“:** `#hero-now` pod jménem (`#now-dot`, `#hero-now-text`), plní ji `renderNow()` v `presence.js` ze stejného spojení. Priorita: hra → hudba („poslouchám Song – Interpret“) → jiná aktivita („používám …“, „běží …“) → online / nečinný na Discordu / nerušit / „offline · naposledy online před …“; dále „načítám živý stav…“ a „živý stav je teď nedostupný“. Bez live regionu, aby čtečka neohlašovala každou minutu.
- **Stavový pás:** tři dlaždice nahradila `.status-strip` přes celou šířku bento mřížky se třemi buňkami `.strip-cell` (Praha, LEVEL, Discord). Zachovaná ID: `clock-value`, `clock-seconds`, `clock-date`, `day-dot`, `age-years`, `age-next`, `age-fill`, `online-dot`, `online-value`, `online-note`, `online-user`; nové `sun-times`. Zrušená ID: `clock-note`, `age-note`, `local-time`. Denní osa je menší a její barvy sedí na skutečný východ a západ slunce (`--sunrise`, `--sunset` z `sky.js`). Do 660 px se buňky skládají pod sebe.
- **Vráceno z 59461c3 a sloučeno s novým kódem:** avatar `#avatar-core` je teď `<a>` na Discord profil (href z `discordId`). Obal (`#sp-art-link`) a název (`#sp-song` je `<a>`) vedou na skladbu jen s platným 22znakovým base62 track ID, jinak se `href` odebere. Hry a aplikace se rozlišují přesným názvem v `config.js` → `activityKinds` (`game` = „Právě hraju“, `app` = „Právě používám“, jinak „Právě běží“). Vrácené jsou střízlivé texty stavů a prázdných panelů, opravené `setImage` (umí vynulovat obrázek) a zapamatování posledního online při přechodu do offline. Ladění barev, ticker, `.is-playing` a `.is-active` zůstávají.
- **Avatar a easter egg:** běžné kliknutí myší nebo prstem počká 360 ms. Jedno nebo dvě kliknutí otevřou profil přes `window.open(..., 'noopener')`, pět rychlých kliknutí spustí meteory. Klávesnice (Enter, `event.detail === 0`), Ctrl/Shift/Alt a prostřední tlačítko fungují jako obyčejný odkaz.
- **Nebe podle denní doby (`js/sky.js`):** pražský čas přes `Intl` (nezávisle na pásmu návštěvníka), východ a západ slunce zjednodušeným výpočtem NOAA pro 50,08° N, 14,43° E (přesnost na pár minut). Fáze noc / svítání / den / soumrak se plynule prolínají a nastavují `html[data-sky]`, třídu `sky-on`, vrstvu `.sky` (nádech u horního okraje a záře u obzoru) a `--aurora-a-rgb` / `--aurora-b-rgb` / `--sky-aurora`. `aurora.js` teď čte `--aurora-a-rgb` a `--aurora-b-rgb` (ve výchozím stavu `var(--accent-rgb)` / `var(--secondary-rgb)`) a reaguje na událost `skychange`. Přednost má ladění ze Spotify (`is-tuned`) a ruční volba motivu. Ruční volba se ukládá (`borik-theme` + `borik-theme-pick` = `1`, událost `themepick`); automatické použití výchozího motivu už nic neukládá. Příkaz „Nebe podle denní doby“ přepíná `borik-sky` a zapnutím maže `borik-theme-pick`. `app.js` vysílá každou minutu `minutechange`.
- **Sezóny (`js/sky.js`, sníh v `effects.js`):** v prosinci sníh v canvasu hvězd (`siteEffects.setSnow`, `.snowing`). V první čtvrthodině 1. 1. ohňostroj (40 s, jednou za návštěvu) a toast. Na narozeniny z `config.js` konfety po načtení, u LEVEL „LEVEL UP · DNES SLAVÍM“ a třída `is-birthday` (text zůstává i v klidném režimu, `window.siteBirthday`). Ohňostroj a konfety kreslí dočasný canvas `.fx-overlay` (z-index 60, vzniká a mizí podle potřeby). Vypínač „Sezónní efekty“ (`borik-season`), skryté příkazy sníh / ohňostroj / konfety. Klidný režim a reduced motion vše zastaví. API: `window.siteSky` (`active`, `phase`, `toggle()`), `window.siteSeason` (`enabled`, `toggle()`, `snow()`, `fireworks()`, `confetti()`).
- **Paleta:** nové příkazy jsou až pod Warp a Meteory. Kdyby byly výš, Enter po napsání „warp“ by spustil „Efekty navíc“, protože i ty mají slovo warp v klíčových slovech. Klíčová slova sezón záměrně neobsahují sníh / ohňostroj / konfety, aby se našly skryté příkazy.
- **Kurzor při změně barev (oprava podle videa uživatele):** během View Transition (změna motivu, naladění ze Spotify) překrývá stránku pseudoelement `::view-transition` s výchozím kurzorem, takže se vedle vlastní tečky a kroužku ukázala systémová šipka a kroužek zamrzl ve staré „fotce“ stránky. Teď mají `html` i `::view-transition` při viditelném vlastním kurzoru `cursor: none`. `#cur-dot` a `#cur-ring` mají vlastní `view-transition-name` (`cursor-dot`, `cursor-ring`) bez animace a bez starého snímku, takže během přechodu dál živě sledují myš. Ověřeno zpomaleným přechodem v headless Edge (computed `cursor: none`, kroužek na pozici myši). Systémový kurzor se do screenshotu nekreslí, takže skutečný vzhled na Windows je ověřený jen nepřímo.
- **Úzké telefony:** do 400 px se v řádce „právě teď“ skrývá štítek PRÁVĚ TEĎ i časy slunce v pásu. Hlavní tlačítko zůstane na jednom řádku a „Kopírovat Discord“ se zalomí pod něj.

Ověření: headless Edge přes Python Playwright, simulovaný WebSocket (jediné spojení, poslech, hra, aplikace, neznámá aktivita, nečinnost, nerušit, offline, neplatné track ID, šedý obal, odpojení a opětovné spojení), simulované odpovědi obou funkcí TOP 3 a obrázků. Šířky 1440, 850, 660, 390 a 360 px × tři motivy × běžný a klidný režim bez vodorovného přetékání a ořezu karet, i s dlouhým názvem skladby. Falešné hodiny (`page.clock`) pro noc, svítání, den a soumrak, prosinec, 1. 1. 00:03 a narozeniny. Ověřeno také: ruční motiv vypne nebe i po reloadu, zapnutí a vypnutí nebe v paletě, efekty navíc (zrno, magnet), Warp, meteory, Konami, pět kliknutí, jedno kliknutí i Enter na avatar, reduced motion a klidný režim bez sezónních efektů. Celkem 109/109 kontrol, konzole bez chyb. Prohlédnuty screenshoty desktopu, 850, 660, 390 a 360 px, všech čtyř fází nebe, narozenin, ohňostroje a sněhu. Prošlo 18 Node testů, build, `node --check` a `git diff --check`.

Neověřeno: skutečný Lanyard a obaly ze Spotify CDN, skutečné časy východu a západu proti tabulkám (výpočet dává pro 16. 11. 7:16 / 16:19), přechod přes letní čas, `window.open` po prodlevě v Safari a Firefoxu (blokování vyskakovacích oken), plynulost sněhu a ohňostroje na reálném hardwaru, čtečka obrazovky.

## Druhé kolo observatoře — 15. 11. 2026

Pravidlo od uživatele: hotové změny vždy commitnout a hned pushnout přímo na `main` (produkce na Netlify), bez samostatné větve.

Stav po sloučení: uživatel sloučil větev `observator` do `main` (2b2e773). `index.html`, `css/style.css`, `js/app.js` a `js/presence.js` jsou z observatoře, `js/top-three.js` a `config.js` z produkční verze. Sloučením vypadly úpravy `presence.js` z 21.–23. 10. (odkaz avataru na Discord profil, klikatelný obal a název skladby s kontrolou track ID, rozlišení her a aplikací, střízlivější texty stavů). Vráceno a sloučeno 16. 11. 2026 (třetí kolo).

Úpravy tohoto kola na žádost uživatele:

- **TOP 3:** vrácené styly ztracené při sloučení (`.favorite-status`, `.favorite-group-note`, `.has-statistics`) a subgrid nad 660 px, takže řádky obou panelů mají stejnou výšku. Velká čísla pořadí (první plné v barvě akcentu, další obrysová), odkaz „Steam ↗“ / „Spotify ↗“ jako pilulka vpravo, u her proužek `.favorite-meter` s odehraným časem v poměru k první hře (`createCard(..., share)`). Obrázky zůstávají 48 × 48 s `cover`.
- **Bio:** nadpis „Hry, hudba / a trocha lenosti.“ (v `index.html`).
- **Dlaždice (16. 11. nahrazeny stavovým pásem):** hodiny mají denní osu `.day-track` s tečkou podle pražského času a datum v záhlaví; věk je „LEVEL“ s dvanáctidílným proužkem do narozenin; Discord má radar `.radar`, který pulzuje jen při stavu online, nečinný a nerušit. Ručička `.clock-face` zrušena.
- **Barvy podle hudby:** šedý nebo nečitelný obal už web nepřebarvuje na zelenou, zůstává vybraný motiv. Vzorkovací obrázek má vlastní adresu (`?tune=1`), protože stejný obal načtený bez CORS se vracel z cache a nešel přečíst. Ruční volba motivu při naladění ladění vypne jen do konce návštěvy (neukládá se) a ukáže toast. Tlačítko „Podle hudby“ uživatel nechtěl a bylo odstraněno; nevracet. Trvalé vypnutí a zapnutí zůstává jen v paletě příkazů („Barvy podle hudby zap/vyp“), stav je v localStorage `borik-tune` (`off` = vypnuto, výchozí zapnuto). API: `window.siteTune.enabled`, `.set(on, instant, persist)`, `.toggle()`. Tečka v radaru je vycentrovaná a popisky v záhlaví dlaždic mají neutrální `--dim` místo zelené.
- **Logo:** planeta s prstencem jako inline SVG `.logo-mark` v liště a patičce, stejný motiv ve favikoně. Barvy bere z motivu.
- **Další efekty:** úvodní sekvence skládá jméno po písmenech (`#typed span`, jen se třídou `intro`), Spotify panel má rozmazaný obal jako podsvícení (`#sp-backdrop`), na mobilu po odjetí úvodu nahradí odkazy v liště stavový pásek.

Ověření: headless Edge přes Python Playwright se simulovaným WebSocketem a simulovanými odpověďmi obou funkcí TOP 3. Šířky 1440, 850, 661, 660, 390 a 360 px × tři motivy × běžný a klidný režim bez přetékání. Ověřeno naladění z barevného obalu, vypnutí ruční volbou motivu, zapnutí a vypnutí přepínačem, šedý i chybějící obal, návrat po dohrání, příkaz v paletě, shodná výška řádků a panelů TOP 3, proužky, mobilní pásek, reduced motion. Konzole bez chyb kromě záměrně chybějícího obalu. Prohlédnuty screenshoty. Prošlo 18 Node testů, build a `node --check`.

Neověřeno: skutečné obaly ze Spotify CDN (oprava cache vychází z rozboru, ne z živého testu), skutečný Lanyard, produkční odpovědi funkcí po nasazení, plynulost na reálném hardwaru.

## Účel a styl

Osobní český web Víta (Boříka), značka `borik.space`: představení, hudba, hry, živý Discord/Spotify stav a odkazy na sociální sítě. Od 1. 12. 2026 vzhled editoru kódu („web jako zdroják“): tmavé barevné schéma, záložky souborů, čísla řádků, zvýraznění syntaxe a stavový řádek. Texty jsou neformální a osobní. S uživatelem komunikuj česky.

## Technologie a spuštění

- Statický HTML/CSS/vanilla JavaScript. Bez frameworku, balíčků, backendu a build kroku; v projektu není nastavený automatický testovací runner.
- Pro základní náhled otevři `index.html` v prohlížeči. Pro schránku je vhodné HTTPS nebo localhost; při selhání kopírování existuje ruční fallback.
- Hosting může být libovolný statický server. Konkrétní nasazení ani vlastnictví domény nebyly při tomto průchodu ověřeny; `borik.space` je značka v HTML.
- Externí služby: Google Fonts (JetBrains Mono), Lanyard WebSocket a obrázky z Discord CDN / služby pro ikony aplikací, obaly Spotify.
- Soubory čti a zapisuj jako UTF-8. Ve Windows PowerShell použij u `Get-Content` explicitně `-Encoding UTF8`, jinak může být český text v terminálu zkomolený.

## Mapa souborů a vazby

| Soubor | Odpovědnost |
| --- | --- |
| `PRODUCT.md` | Dlouhodobý účel webu, cíloví návštěvníci, produktové zásady a omezení živých dat. |
| `README.md` | Návod pro vlastníka: úpravy konfigurace, ovládání a omezení živých údajů. |
| `index.html` | Struktura, výchozí texty, inline SVG, sociální odkazy, dialog rychlého menu a prvky pro JS. |
| `config.js` | `window.SITE_CONFIG`: osobní texty, rok a měsíc narození, přezdívky, zájmy, top 3, Discord a výchozí motiv. |
| `css/style.css` | Kompletní vzhled, tři motivy, animace a responzivita. |
| `js/app.js` | Vykreslení bia a zájmů, věk, psaní jmen, motivy, schránka, dialog, čas a klidný režim. |
| `js/top-three.js` | Generování dvou žebříčků a karet z `SITE_CONFIG.topThree`. |
| `js/presence.js` | Discord avatar/stav, poslední online, herní aktivita a Spotify přes Lanyard. |
| `js/effects.js` | Plátno `#fx-canvas` pro sníh z hvězdiček a déšť kódu, panel buildu `.build-log`. |
| `js/sky.js` | Nebe podle denní doby v Praze (východ a západ slunce, fáze, barvy záře a pozadí) a sezónní efekty (sníh, ohňostroj, konfety). |
| `js/interactions.js` | Stín lišty, aktivní záložka, příjezd sekcí, odpočet čísel, easter eggy (avatar, Konami). |
| `js/achievements.js` | Tajemství (achievementy): seznam, `borik-secrets`, oznámení `.unlock` v `#notices`, panel `#secrets-panel` a tlačítko `#sb-secrets`. |
| `js/terminal.js` | Živý terminál pod odkazy: příkazy, schované příkazy, historie, doplňování Tabem. |
| `js/calendar.js` | Téma dne: svátky, události, advent a roční období; vzor ikon `.day-theme`, komentář `#hero-day`, `window.siteDay`. |
| `404.html` | Samostatná stránka pro neexistující adresy (absolutní cesty, bez app.js). |

Skripty se načítají přes `defer` v pořadí config → app → top-three → presence → effects → achievements → terminal → interactions → sky → calendar. `app.js` poskytuje ostatním `window.siteStorage`, `window.siteCalm`, `window.siteBirthday`, `window.siteTicker.set(klíč, text)`, `window.siteActions` (toast, setTheme, toggleCalm, toggleEffects, openMenu) a události `motionchange`, `themechange`, `themepick` a `minutechange`; `sky.js` vysílá `skychange`. `effects.js` poskytuje `window.siteEffects` (`rain()`, `build()`, `setSnow()`, `snowing`; v klidném režimu `rain` a `build` vrací `false`). Zachovej potřebné ID elementů při změně HTML, nebo současně uprav jejich použití v JS.

## Obsah a rozložení

1. Horní lišta: značka, záložky souborů, rychlé menu. Dole přilepený stavový řádek.
2. `#hero` (`vit.ts`): kód s psaným jménem, řádka „právě teď“, slogan, tlačítka a náhled Discord avataru.
3. `#about` (`about.md`): bio vlevo, Spotify a aktuální aktivita v pravém sloupci, pod nimi stavový pás.
4. `#top-three`: „Moje top 3“, panely Hry a Interpreti / kapely vedle sebe, na mobilu pod sebou.
5. `#links`: Instagram, GitHub, Steam, Discord, Spotify, TikTok; pod výpisem živý terminál.
6. Volba motivu (`settings.json`) a patička s klidným režimem.

Aktuální hry v pořadí: Kingdom Come: Deliverance II, Cyberpunk 2077, RimWorld. Interpreti: Connor Kauffman, Bohnes, Autumn Kings. Všech šest položek má lokální obrázek a prázdný popis a URL. Zdroj pravdy je `config.js`; sociální URL jsou přímo v `index.html` a nejsou automaticky odvozené z konfigurace.

`topThree` je pole skupin `{ title, category, items }`. Položky mají `title`, volitelné `description`, `url` a podporují vlastní `category`. Renderer z každé skupiny zobrazí přesně tři položky; chybějící titul má placeholder „Výběr už brzy.“. Platné HTTP(S) URL vytvoří odkaz, jinak je karta článkem. Obsah se vkládá přes textové DOM API. Bio podporuje `**zvýraznění**`, `{age}` a odstavce oddělené prázdným řádkem, nikoli vlastní HTML.

## Ovládání a živá data

- Motivy: `violet`, `aurora`, `sunset`; uložená volba přebíjí `defaultTheme`.
- LocalStorage klíče: `borik-theme` (jen ruční volba), `borik-theme-pick`, `borik-calm`, `borik-intro` (úvodní sekvence už proběhla), `borik-tune`, `borik-fx`, `borik-sky`, `borik-season`, `borik-secrets` (nalezená tajemství), `borik-themes-seen` (vyzkoušené motivy), `borik-day` (`off` = téma dne vypnuté), `_lo` (čas posledního online stavu zaznamenaného tímto prohlížečem), `borik-top-three-v2-*`. Přístup k úložišti je ošetřen pro případ blokování.
- Ctrl+K / Cmd+K přepíná nativní dialog, Esc jej zavře. Dialog nabízí kotvy, kopírování Discordu, motivy, barvy podle hudby, klidný režim, build, déšť kódu, CRT efekt, barvy podle denní doby, sezónní efekty, téma dne, terminál a nalezená tajemství; skryté kopírování odkazů podle názvu sítě.
- Čas se zobrazuje pro `Europe/Prague`; věk se počítá z roku a měsíce narození (`born`) podle data prohlížeče.
- Klidný režim i `prefers-reduced-motion` omezují pohyb. Systémové omezení pohybu nelze tlačítkem přebít. Animace reagují na skrytí karty, vlastní kurzor na jemný ukazatel.
- Lanyard: `wss://api.lanyard.rest/socket`, odběr podle `discordId`, heartbeat, timeout 12 s a opakování spojení s prodlevou rostoucí od 3 do 30 s.
- Rozlišují se načítání, neaktivita a nedostupnost služby. „Naposledy online“ není úplná historie Discordu. Spotify progress běží po sekundě; živá data vyžadují internet a profil dostupný přes Lanyard.

## Aktuální stav: směr „Kosmická observatoř“ (15. 11. 2026)

Uživatel si ze tří návrhů vybral směr Kosmická observatoř. Realizováno v jednom průchodu, commitnuto ve větvi `observator` (do `main` zatím nesloučeno). Nová pravidla jsou v `css/style.css` v bloku za komentářem „Observatoř“ na konci souboru; pozdější pravidla tam záměrně přebíjejí starší včetně starších media queries.

- **Typografie:** základ 16 px, bio 15 px, drobné popisky v systémovém monospace (`--mono`, žádný nový font). Jméno v hero má `--name-size` (až 148 px), dlouhá jména 54 %. Písmo jména má gradient motivu s pomalým posunem (`background-clip: text`, bez podpory zůstává barva akcentu). Šedé texty pod AA byly sjednoceny na `--dim` (#9495a3, nejméně 5,7:1).
- **Záře:** `#aurora-gl` kreslí tři závoje v různé hloubce, reaguje na myš a scroll, pod úvodem zeslábne. Kreslí v 50 % rozlišení (33 % a zhruba 30 fps na dotykových zařízeních), při skryté kartě stojí, v klidném režimu vykreslí jeden statický snímek. Barvy čte z `--accent-rgb` a `--secondary-rgb` (každý motiv je musí mít) při `themechange`. Když WebGL není (nebo `?nogl` v URL pro test), chybí třída `has-gl` a zůstává původní SVG záře.
- **Hero:** avatar je `<button id="avatar-core">` v `#avatar-tilt` (3D náklon přes `--tilt-x/y`, odlesk `--shine-x/y`), orbity jsou ve vrstvách `.orbit-layer[data-depth]` posouvaných podle kurzoru, tři planetky s odlesky. Při odjezdu se hero zavírá přes `animation-timeline: view()`.
- **Úvodní sekvence:** třída `intro` na `<html>` jen při první návštěvě, nejdéle 1,5 s, přeskočí ji klik, klávesa, kolečko i dotyk. V klidném režimu se nespouští.
- **Lišta:** sticky; po odjetí `#topbar-sentinel` dostane `.is-scrolled` (plovoucí panel) a ukáže `#ticker-text` („Praha 21:37 · online · hraju … · poslouchám …“). Do 660 px je ticker i odkaz Top 3 skrytý.
- **Bento:** šestisloupcová mřížka: bio, Spotify, aktivita a tři dlaždice (`.clock-tile` s vteřinami a ručičkou, `.age-tile` s roky, dny a postupem k narozeninám, `.online-tile` se stavem a „naposledy online“). Do 660 px dva sloupce, hodiny přes celou šířku. `.live-column` už neexistuje.
- **Naladění podle Spotify:** `presence.js` vzorkuje obal alba přes canvas (samostatný `Image` s `crossOrigin`), vybere nejsytější odstín a nastaví inline `--accent`, `--accent-rgb`, `--secondary`, `--secondary-rgb` a třídu `is-tuned`. Světlost akcentu je pevná kvůli kontrastu. Šedý obal nebo selhání CORS dá zelenou. Při neaktivitě a odpojení se vrací barvy motivu. Přechod jde přes View Transitions, pokud není klidný režim.
- **Odkazy:** `.constellation` s SVG spojnicí mezi hvězdami `.si-star` (hadovitě po řádcích, přepočet při resize), karty mají barvu sítě v `--brand` (RGB složky v inline stylu). Karty nejsou vertikálně posunuté, jinak by spojnice vedla přes text.
- **Interakce:** okraj a světlo karet sledují kurzor (`--card-x/y` na `.panel` i `.si`), `[data-magnetic]` se přitahuje přes `--mx/--my`, sekce s `[data-reveal]` přijíždějí přes scroll timeline (fallback třída `io-reveal` + IntersectionObserver), pořadí favoritů a věk se odpočítají, hvězdy mají parallax a při rychlém scrollu se protáhnou, přes stránku je jemné zrno (`.grain`).
- **Motivy:** změna z kliknutí se rozlije kruhem z místa kliknutí (`vt-circle`, View Transitions API); bez podpory se přepne hned.
- **Paleta příkazů:** dialog má `#command-input`, filtrování bez diakritiky, šipky a Enter. Položky s `data-run` spouští příkazy z `app.js` (motivy, klidný režim, warp, meteory, nahoru), položky s `data-hidden` (sudo, 42, kafe, ahoj, neofetch) se ukážou až po napsání aspoň dvou znaků. ID `cycle-theme` a `close-menu` zůstávají; skript nesmí přepisovat existující ID položek.
- **Easter eggy:** pět rychlých kliknutí na avatar spustí meteorický roj, Konami kód hyperprostor.
- Klidný režim a `prefers-reduced-motion` vypínají intro, warp, hyperprostor, meteory, magnet, náklon, animaci záře i odpočty.

Ověření (headless Edge přes Python Playwright, softwarové WebGL): šířky 1440, 850, 660, 390 a 360 px × tři motivy × běžný a klidný režim bez vodorovného přetékání; konzole bez chyb; simulovaný WebSocket pro poslech, neaktivitu a odpojení včetně naladění barvy a návratu; paleta klávesnicí včetně skrytého příkazu a prázdného výsledku; Konami kód; pět kliknutí na avatar; náklon a magnet; focus; emulace dotyku; reduced motion; `?nogl`; stránka bez JavaScriptu. Při scrollu medián snímku 16,7 ms, 95. percentil 33 ms, žádná dlouhá úloha. Prohlédnuty screenshoty desktopu i mobilu. Prošel `node --check` všech JS a `git diff --check`.

Neověřeno: plynulost na skutečné grafické kartě a na reálném telefonu, skutečné spojení s Lanyardem, CORS skutečných obalů ze Spotify CDN, čtečka obrazovky, Firefox a Safari.

## Starší stav: kompaktní favorité

Na žádost uživatele bylo 19. 10. 2026 realizováno zhutnění sekce Moje top 3:

- Hry a Interpreti / kapely jsou dva panely vedle sebe; do 660 px se skládají pod sebe.
- Každý panel obsahuje tři řádky s drobným číslem a názvem, oddělené linkami. První místo má číslo v barvě motivu.
- Velké dekorativní plochy byly odstraněny. Řádky mají minimální výšku 64 px a rostou podle obsahu; s obrázky 48 px a svislým odsazením mají nejméně 72 px.
- Opakovaný štítek kategorie se nezobrazuje u každé položky; vlastní kategorie odlišná od skupiny se zobrazí. Volitelné popisy, odkazy a placeholdery zůstávají podporované.
- Odstup před favority a odkazy je 32 px místo 42 px.
- Změny jsou v `css/style.css` a `js/top-three.js`. Třídu `.panel` má celá skupina, jednotlivé řádky používají `.favorite-card`. Grid dvou panelů řídí `#top-three-groups`.

## Vizuální doladění

Kurzor (19. 10. 2026): tečka 4 px, tenký kroužek 22 px, při hoveru odkazu nebo aktivního tlačítka 32 px s průhlednou výplní motivu. Levé tlačítko kroužek stáhne na 72 %. Sledování myši je rychlejší (časová konstanta 35 ms); částice i jejich CSS byly odstraněny. Vlastní kurzor se zobrazí až po pohybu jemného ukazatele (`cursor-visible`), při návratu hned skočí na správné místo. Odchod, blur, pointercancel, skrytí karty a klidný režim resetují stav. Dotyk ho neaktivuje. Otevřený dialog používá nativní kurzor a vlastní tečku/kroužek skrývá. Ověřeno v Edge: pohyb, hover, stisk/uvolnění/zrušení, odchod/návrat, blur, dialog, oba režimy omezeného pohybu, tři motivy a emulované dotykové zařízení; bez chyb JS. Screenshot vizuálně zkontrolován.

Aktuální preference uživatele: všechny obrázky favoritů mají vyplňovat celý rámeček bez pruhů. Z položek v `config.js` byly odstraněny výjimky `imageFit: 'contain'`, takže všechny používají `object-fit: cover` s ořezem okrajů. Podpora volitelného `contain` v rendereru zůstává, ale aktuálně se nepoužívá.

Další úprava 19. 10. 2026 na základě uživatelova zadání „udělej to, co uznáš za vhodné“:

- Favorité mají skutečné obaly her a fotografie interpretů v rámečku 48 × 48 px. Původní automatické iniciály uživatel odmítl; nevracet je ani jako fallback. `js/top-three.js` čte volitelné `image` a `imageFit` z konfigurace. `imageFit: 'contain'` zachovává celý obal nebo skupinovou fotku; výchozí `cover` ořezává portréty do čtverce. Bez obrázku nebo při chybě načtení zůstává jen číslo a obsah. Obrázky se načítají líně, mají pevné rozměry a prázdný alt, protože jméno je hned vedle.
- Mobilní hero do 660 px má avatar 120 px, orbitální část 220 px a menší odstupy. Dekorativní popisky kolem avataru se na mobilu skrývají. Na šířce 390 px se úvod v klidném režimu zkrátil přibližně o 83 px.
- Doplňkové popisky sekcí a avataru v HTML jsou česky: Za obrazovkou, Moji favorité, Ozvi se, Můj malý vesmír, Od roku 2010 / CZ a Česko. Osobní obsah konfigurace zůstává zachovaný.
- Spotify panel při poslechu dostává `.is-playing`: jemné zelené pozadí, rámeček, záři u obalu a výraznější spodní zvukovou vlnu. `js/presence.js` třídu přepíná podle dat Spotify a odstraňuje při nedostupnosti spojení. Obal má pevnou šířku i při dlouhém názvu.

Ověření doladění: headless Edge/Playwright na šířkách 1440, 850, 660, 390 a 360 px ve všech motivech bez přetékání; vizuálně prohlédnuty screenshoty mobilní stránky, favoritů a aktivního Spotify. Ověřeny dlouhé texty, placeholdery, focus, rychlé menu, omezený i běžný pohyb. Pomocí simulovaného WebSocketu ověřeny přechody Spotify poslech → neaktivita a poslech → odpojení. Skutečné spojení s Lanyardem se tímto netestovalo. Bez chyb JavaScriptu; syntaktická kontrola obou změněných JS souborů prošla.

## Ověřování změn

Animace živých panelů (19. 10. 2026): spodní `.sound-wave` obsahuje 48 dekorativních sloupků vytvořených jednou v `js/presence.js`; CSS mění jejich výšku přes `scaleY` s různými délkami a posuny animace jen při `.music-panel.is-playing`. Jde o dekoraci, nikoli analýzu skutečného zvuku (Lanyard zvuk neposkytuje). Malý `.equalizer` Spotify je zelený a animuje sloupky od spodní hrany. Herní aktivita má samostatný `.activity-pulse`: tři postupně pulzující tečky v barvě motivu. V klidném režimu a při systémovém omezení pohybu jsou statické. `presence.js` přepíná na HTML `.presence-paused` podle `document.hidden`; pauzovací CSS musí mít vyšší specificitu než pravidla `.is-playing` s animation shorthand. Ověřeno přes simulovaný WebSocket: skutečná změna transformace v čase, odlišná barva a animace indikátorů, neaktivita/odpojení, skrytí a obnovení karty, ruční i systémové omezení pohybu a pět šířek ve třech motivech. Bez chyb JS a přetékání; prohlédnut screenshot obou aktivních panelů.

Obrázky favoritů (soubory smazány v osmém kole, web bere obrázky ze Steamu a Spotify) byly doplněny 19. 10. 2026: šest lokálních JPEG v `assets/favorites/`, zdroje v `assets/favorites/SOURCES.md` (Steam, Spotify, oficiální SoundCloud Bohnes a Hopeless Records). Opravena původní chybná podoba jména na Connor Kauffman podle jeho Spotify profilu. Ověřeno načtení všech šesti souborů v Edge, screenshot desktopu a mobilu, šířky 1440/850/660/390/360 px ve všech motivech, dlouhý text, klávesnicový focus, placeholdery a chybějící soubor. Bez vodorovného přetékání a chyb JavaScriptu. Prošla syntaktická kontrola `config.js` a `js/top-three.js`.

Před změnami zkontroluj pracovní strom a zachovej cizí úpravy. Pro úpravy layoutu ověř desktop i šířky přibližně 850, 660, 390 a 360 px, dlouhé názvy, přetékání, všechny motivy a klidný režim. Při zásahu do JS ověř konzoli, ovládání klávesnicí a dotčené funkce. U živých karet ověř dostupný i nedostupný stav, pokud to prostředí umožňuje. Nevydávej kontrolu zdrojů za test v prohlížeči.

Ověření realizace: headless Microsoft Edge přes Python Playwright, šířky 1440, 850, 660, 390 a 360 px, všechny tři motivy bez vodorovného přetékání. Zkontrolovány screenshoty desktopu a mobilu, reduced motion, otevření/zavření menu klávesnicí, dlouhé názvy a popisy, vlastní kategorie, platný i zakázaný protokol odkazu, focus odkazu a prázdná položka. Bez chyb JavaScriptu. Prošel `node --check js/top-three.js` a `git diff --check`. Dostupný živý stav Lanyardu nebyl tímto testem ověřován.
