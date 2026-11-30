---
name: "borik.space"
description: "Vítovo portfolio v podobě ilustrované ročenky."
colors:
  primary: "#142c24"
  olive: "#606e35"
  clay: "#974422"
  paper: "#f6e7d6"
  cover: "#24362c"
  muted-ink: "#46523d"
  paper-rule: "#a08961"
  live-wash: "#d4d9a6"
typography:
  display:
    fontFamily: "Fraunces, Source Serif 4, Georgia, serif"
    fontSize: "3.6rem"
    fontWeight: 750
    lineHeight: 1.03
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.45rem"
    fontWeight: 800
    lineHeight: 1.03
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  annotation:
    fontFamily: "Caveat, cursive"
    fontSize: "1.7rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  thumbnail: "0.25rem"
  control: "0.37rem"
  paper-corner: "1.1rem"
spacing:
  page-inset-min: "1.15rem"
  pair-gap-min: "1.1rem"
  section-gap-min: "2.35rem"
  touch-target: "2.75rem"
components:
  copy-button:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 0.76rem"
  calm-button:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 0.76rem"
  live-link:
    backgroundColor: "{colors.live-wash}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    padding: "0.3em 0.72em 0.34em"
  masthead-nav:
    textColor: "{colors.primary}"
    typography: "{typography.label}"
  project-link:
    textColor: "{colors.clay}"
    typography: "{typography.label}"
  profile-link:
    textColor: "{colors.primary}"
    typography: "{typography.label}"
  ranked-entry:
    textColor: "{colors.primary}"
    typography: "{typography.body}"
    padding: "0.46rem 0"
---

# Vizuální styl borik.space

## Overview

**Creative North Star: "Ilustrovaná ročenka"**

Kresby se zeleným šrafováním, nepravidelné tahy a zvlněný okraj papíru připomínají osobní zápisník. Výrazná patková sazba drží hierarchii. Běžný text a ovládání mají klidnou bezpatkovou sazbu.

Úvod působí jako rozevřená kniha se světlou, jemně odbarvenou kresbou papíru. Další obsah pokračuje na teplém papíře s tenkými dělítky. Terakotová a olivová se objevují v drobných tazích, odkazech a ukazatelích.

**Key Characteristics:**

- Teplý papír zasazený do tmavě zelené obálky.
- Výrazné patky, nepravidelná podtržení a samostatné ilustrace.
- Jemný pohyb při navigaci, který respektuje klidný režim i systémové nastavení.

## Colors

### Primary

- **Zelený inkoust** (`primary`) nese nadpisy a hlavní text.

### Secondary

- **Olivová tužka** (`olive`) kreslí podtržení, pořadí a výplně ukazatelů. **Světlá oliva** (`live-wash`) tvoří základ texturovaného tahu pod odkazem na živý stav.

### Tertiary

- **Terakota** (`clay`) označuje projektové odkazy, rukopisnou poznámku a zaměření klávesnicí.

### Neutral

- **Teplý papír** (`paper`) tvoří podklad obsahu. **Zelená obálka** (`cover`) rámuje list a tvoří podklad patičky.
- **Tlumený inkoust** (`muted-ink`) patří doprovodným údajům. **Papírové dělítko** (`paper-rule`) odděluje sekce.

**The Ink Rule.** Obsah drží pohromadě tmavý inkoust na teplém papíře. Stavový údaj doprovází kromě barevné tečky také text.

## Typography

- **Jméno a nadpisy „Projekty“ a „Hudba a hry“** mají měkké, oblé patky písma Fraunces (750). Jméno se na dvojstraně odvíjí od její šířky (`9.24cqw`). Na mobilu roste od `3.6rem` do `6rem`.
- **Ostatní nadpisy a názvy** mají Source Serif 4 (800). Nadpisy navazujícího obsahu rostou od `2rem` do `3.85rem`.
- **Popisy a ovládání** mají Source Sans 3. Běžný text používá řádkování `1.5`, odkazy a ovládání polotučnou sazbu (600). Delší osobní text se vejde do `64ch`.
- **Osobní poznámka** využívá kurzívu Source Serif 4. Caveat (600) dodává přezdívce charakter ručního přípisu. Všechna písma se načítají lokálně včetně české diakritiky.

**The Handwriting Rule.** Rukopis patří krátkému osobnímu přípisu. Navigace a popisy používají čitelnou sazbu Source Sans 3.

## Layout

Široký list má poměr `1586 / 992` a šířku nejvýš `105rem`. Od `821px` tvoří dvojstranu se středovým přehybem. Do `820px` se úvod skládá do toku jedné stránky se samostatnou texturou. Ilustrace zůstávají u svého textu.

Navazující list má pružné vnitřní odsazení (`1.15–5.25rem`). Dvojice živých panelů, žebříčků a kontaktu přecházejí do jednoho sloupce při `620px`. Mřížka profilových odkazů si drží dva sloupce.

## Elevation & Depth

Úvod získává hloubku ze středového přehybu, kresby okrajů a tmavé obálky. Podkladová kresba je na dvojstraně i na mobilu mírně zesvětlená a má nižší sytost (`saturate(.73) brightness(1.016)`). Navazující list používá jemné vnitřní lemování (`inset 0 0 0 0.22rem #d7ba974d`). Textové bloky oddělují tenká dělítka.

**The Paper Rule.** Hloubku nese podklad a jeho hrany. Živé údaje, žebříčky a kontakt zůstávají na společném listu.

## Shapes

List má nepravidelně zaoblené rohy. Ovládání má malé měkké rohy a tenký obrys, náhledy jsou čtvercové s mírným zaoblením. Stavové tečky jsou kruhové. Podtržení se nepravidelně zužují a pod mottem je tah výraznější (`.28em`). Delší dělicí čáry mají mělké vlny. Kolem vybraných nadpisů se skládají krátké různě natočené tahy s oblými konci.

## Components

### Buttons

Kopírování a klidný režim používají průhledné pozadí a tenký obrys v barvě textu. Kopírování při najetí získá teplý podklad. Zapnutý klidný režim má světlou výplň. Oba ovladače mají minimální výšku `2.75rem`.

### Chips

„Právě teď“ je odkaz na světle olivovém tahu s nepravidelnými oblinami a zelenou tečkou. Kresba z mobilního listu se s olivovým podkladem prolíná v režimu měkkého světla (`soft-light`). Aktuální stav má vlastní textový popis v navazující sekci.

### Cards / Containers

Projektová položka řadí vedle kresby název, popis a terakotový odkaz. Živý panel nebo žebříček začíná linkou a patkovým nadpisem. Položka žebříčku přidává olivové pořadí, volitelný náhled a text. U her doplňuje relativní herní čas tenký ukazatel.

### Navigation

Značku a odkaz na projekty doprovází olivový tah. Odkazy se při najetí barví do terakoty, projektové odkazy se mění na zelený inkoust. Klávesnicový fokus má terakotový obrys (`2px`, odsazení `4px`), v patičce je světlý. Odkaz na sekci zvýrazní její nadpis tahem tužky. Klidný režim a systémové omezení pohybu stáhnou tento efekt na statické zvýraznění.

## Do's and Don'ts

- **Do** Používej patkové nadpisy a obrazy na společném papírovém podkladu.
- **Do** Nech odkazy na služby pojmenované textem, i když mají šipku nebo značku.
- **Don't** Neměň pevnou paletu ročenky podle stavu Discordu nebo obalu Spotify.
