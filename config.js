// TADY SI UPRAVÍŠ WEB. Stačí změnit text mezi uvozovkami a uložit soubor.
// V biu: **text** = zvýraznění, {age} = automaticky vypočítaný věk.
// Více odstavců odděl prázdným řádkem uvnitř zpětných uvozovek `…`.
window.SITE_CONFIG = {
  name: 'Vít',
  greeting: 'Ahojkyy, já jsem',
  rotatingNames: ['Vít', 'Bořík', 'nacelnik028'],
  tagline: 'Hudba, hry a něco o mně.',
  bio: `Je mi **{age} let** a momentálně studuji střední školu.

  Miluji poslouchání **hudby** a rád hraju **hry**. Nejraději poslouchám hudební žánry rock, rock-pop, metal a alternativní rock, ale někdy si pustím i white girl music nebo lofi.

  Jsem přátelský a společenský člověk, rád se učím nové věci. Ale taky jsem docela líný.`,
  born: '2010-02', // RRRR-MM, schválně bez dne: tenhle soubor je veřejný. Věk se mění sám prvního v měsíci.
  interests: ['rock & metal', 'gaming', 'late night vibes'],
  // MOJE TOP 3 – každá skupina má vlastní žebříček od 1. do 3. místa.
  // Pořadí, obrázky a odkazy pocházejí výhradně ze skutečných statistik.
  // Přístupové údaje sem nikdy nepatří; nastavují se pouze na serveru.
  topThree: [
    {
      title: 'Hry',
      category: 'Hra',
      source: 'steam',
    },
    {
      title: 'Interpreti / kapely',
      category: 'Hudba',
      source: 'spotify',
    },
  ],
  // Discord hlásí hry i aplikace stejně. Tady jim přiřaď druh podle přesného názvu:
  // 'game' = „hraju“, 'app' = „používám“. Neuvedené aktivity se zobrazí jako „běží“.
  activityKinds: {
    'Visual Studio Code': 'app',
    'Kingdom Come: Deliverance II': 'game',
    'Cyberpunk 2077': 'game',
    'RimWorld': 'game',
  },
  discordId: '794089788289712130',
  discordUsername: 'nacelnik028',
  defaultTheme: 'violet', // violet, aurora, sunset
};
