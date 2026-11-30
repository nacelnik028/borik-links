# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primárně lidé, kteří na borik.space přicházejí poprvé a chtějí zjistit, kdo je Vít (Bořík), co ho baví a kde ho najdou online.

## Product Purpose

borik.space je Vítův osobní web v češtině. Návštěva má dát rychlou představu o tom, kdo Vít je, ukázat jeho práci i zájmy a umožnit otevřít jeho profil na zvolené službě nebo si zkopírovat jeho jméno na Discordu.

## Positioning

Vedle osobního představení a odkazů web ukazuje, co Vít zrovna hraje, poslouchá nebo používá, když jsou dostupná data z jeho Discordu. Dlouhodobější obrázek doplňují žebříčky z jeho účtů na Steamu a Spotify.

## Operating Context

- Návštěvníci používají veřejný web na počítači i na telefonu, bez přihlášení. Odkazy vedou na Vítovy profily na Instagramu, GitHubu, Steamu, Discordu, Spotify a TikToku.
- Vít mění osobní texty v `config.js` a profilové odkazy v `index.html`. Produkce běží na Netlify z větve `main`.
- Pražský čas odkazuje na Vítovo prostředí a používá pásmo `Europe/Prague` bez ohledu na pásmo návštěvníka.

## Capabilities and Constraints

- Projektové ukázky představují Procvičovnu (veřejnou webovou aplikaci) a IT Support (3D tréninkový simulátor IT podpory s neveřejným repozitářem). Zájemce o IT Support může kontaktovat Víta na Discordu.
- Živý stav závisí na Lanyardu a dostupnosti Vítova profilu. Web rozlišuje neaktivitu, offline a výpadek spojení. Čas „naposledy online“ vychází z posledního stavu zaznamenaného v daném prohlížeči.
- „Moje top 3“ vychází z odehraného času na Steamu a z pořadí interpretů za zvolené období na Spotify. Při výpadku web označí dříve uložené výsledky, pokud je má k dispozici. Jinak zobrazí nedostupnost.
- Představení a profilové odkazy jsou dostupné i při výpadku živých služeb. Kopírování jména na Discordu má zálohu pro ruční zkopírování.
- Klient je statický HTML, CSS a JavaScript. Žebříčky zajišťují funkce na Netlify a přístupové údaje zůstávají na serveru.
- Původní observatoř je dostupná z patičky portfolia. V observatoři lze ovládat výraznější a sezónní efekty i ladění barev podle Spotify.

## Brand Commitments

- Značka je `borik.space`. Vít mluví česky, neformálně a v první osobě. Osobní obsah vychází zejména z jeho vztahu k hudbě a hrám.
- „Právě teď“, „Moje top 3“ a „Klidný režim“ jsou zavedené názvy pro živou aktivitu, žebříčky a omezení pohybu.

## Evidence on Hand

- Představení, přezdívky a zájmy jsou v `config.js`, ověřitelné cíle profilových odkazů v `index.html`.
- Zdroje živých údajů a žebříčků lze dohledat v `js/presence.js`, `netlify/functions/top-games.mjs` a `netlify/functions/top-artists.mjs`. Jejich provozní omezení popisuje `README.md`.

## Product Principles

1. Dej novému návštěvníkovi rychle poznat, čí web otevřel a co Víta baví.
2. Udrž cestu k Vítovým profilům a kontaktu srozumitelnou i při výpadku externích služeb.
3. Ukazuj živou aktivitu a žebříčky podle dostupných dat a dej poznat, kdy jsou údaje uložené nebo nedostupné.
4. Nech návštěvníka ovládat množství pohybu a výraznějších efektů.

## Accessibility & Inclusion

Web respektuje systémové omezení pohybu a nabízí vlastní klidný režim. Rychlé menu v observatoři jde otevřít tlačítkem i klávesovou zkratkou a ovládat klávesnicí. Časté aktualizace řádky „právě teď“ se čtečce obrazovky automaticky neoznamují.
