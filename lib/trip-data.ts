export type ItineraryBlock = {
  time: string;
  activity: string;
};

export type ItineraryDay = {
  day: number;
  title: string;
  summary: string;
  blocks: ItineraryBlock[];
  tip: string;
};

export type PackingItem = {
  id: string;
  name: string;
  note?: string;
  essential?: boolean;
};

export type PackingCategory = {
  id: string;
  emoji: string;
  title: string;
  items: PackingItem[];
};

export const itinerary: ItineraryDay[] = [
  {
    day: 1,
    title: "Behatolás a vadonba",
    summary: "Délutáni indulás, táborverés még világosban és egy rövid esti peca.",
    blocks: [
      { time: "14:00", activity: "Indulás — utolsó bevásárlás útközben (jég, friss csali)" },
      { time: "17:30", activity: "Érkezés, cuccok bepakolása a táborhelyre" },
      { time: "18:00", activity: "Táborverés naplemente előtt: sátor, ponyva, tűzrakóhely" },
      { time: "19:00", activity: "Bogrács felrakása a tűzre + etetés a reggeli helyekre" },
      { time: "19:45", activity: "Esti horgászat a táborhoz közeli parton, amíg a bogrács rotyog" },
      { time: "21:00", activity: "Bográcsvacsora és sörözés a tűznél, másnapi terv, takarodó" },
    ],
    tip: "Sötétedés előtt állj készen a táborral — fejlámpánál sátrat verni kétszer olyan lassú. A part alaposabb felderítése ráér másnap.",
  },
  {
    day: 2,
    title: "A nagy fogás napja",
    summary: "Hajnali kapásidő, napközben pihenő és felderítés, este tábortűz.",
    blocks: [
      { time: "04:30", activity: "Ébresztő fejlámpával, csendes készülődés" },
      { time: "05:00", activity: "Hajnali horgászat — a legjobb kapásidő, ezt ne aludd el" },
      { time: "09:00", activity: "Reggeli a tegnapi bográcsosból (jól forrald át!)" },
      { time: "12:00", activity: "A bográcsos maradéka ebédre, utána pihenő az árnyékban" },
      { time: "14:00", activity: "Túra a felsőbb szakaszra: új helyek, csalihalfogás" },
      { time: "18:00", activity: "Esti pecázás a bevált helyen" },
      {
        time: "20:00",
        activity: "Vacsora a hozott készletből, sörözés és sztorizás a tábortűznél",
      },
    ],
    tip: "Fogd és engedd: vizes kézzel nyúlj a halhoz, és csak egy gyors fotó erejéig vedd ki a vízből — így úszik el a legnagyobb eséllyel.",
  },
  {
    day: 3,
    title: "Utolsó pecák és kivonulás",
    summary: "Még egy hajnali kör, aztán nyom nélküli táborbontás és hazaút.",
    blocks: [
      { time: "05:00", activity: "Utolsó hajnali horgászat — most jöhet a rekordhal" },
      { time: "08:30", activity: "Reggeli, a maradék étel elfogyasztása" },
      { time: "09:30", activity: "Táborbontás: sátor, felszerelés száraz állapotban elpakolva" },
      { time: "11:00", activity: "Terep átvizsgálása: szemét össze, tűzhely eloltva, elföldelve" },
      { time: "12:00", activity: "Hazaindulás, útközben egy megérdemelt meleg ebéd" },
    ],
    tip: "Leave no trace: úgy hagyd ott a partot, mintha ott sem lettél volna — a parazsat vízzel öntsd le, ne csak betemesd.",
  },
];

export const packingCategories: PackingCategory[] = [
  {
    id: "horgaszat",
    emoji: "🎣",
    title: "Horgászfelszerelés",
    items: [
      { id: "bot-orso", name: "Bot + orsó (lehetőleg tartalék bot is)", essential: true },
      { id: "zsinor", name: "Tartalék zsinór és előkék" },
      {
        id: "szereles-doboz",
        name: "Szerelékes doboz: horgok, ólmok, úszók, forgók",
        essential: true,
      },
      { id: "mucsalik", name: "Műcsalik (villantó, gumihal, wobbler)" },
      { id: "csali", name: "Csali: giliszta, kukorica, pellet — hűtve szállítva" },
      { id: "merito", name: "Merítőháló" },
      {
        id: "pontymatrac",
        name: "Pontymatrac vagy puha alátét",
        note: "Fogd és engedd: a matracon nem sérül a hal, amíg kiszeded a horgot.",
      },
      { id: "fogo", name: "Peán fogó / horogszabadító", essential: true },
      {
        id: "engedely",
        name: "Állami horgászjegy + területi engedély",
        note: "Ellenőr a vadonban is felbukkanhat — enélkül ne indulj el.",
        essential: true,
      },
    ],
  },
  {
    id: "energia-vilagitas",
    emoji: "⚡",
    title: "Energia és világítás",
    items: [
      {
        id: "powerbank",
        name: "Powerbank, min. 20 000 mAh",
        note: "Éjjel tartsd a hálózsákban — hidegben gyorsabban merül.",
        essential: true,
      },
      {
        id: "fejlampa",
        name: "Fejlámpa + tartalék elem/akku",
        note: "Hajnali pecánál a két szabad kéz aranyat ér.",
        essential: true,
      },
      { id: "kempinglampa", name: "Kempinglámpa a táborba" },
      {
        id: "tuzgyujto",
        name: "Öngyújtó + gyufa vízhatlan dobozban + tűzcsiholó",
        note: "Három különböző tűzgyújtó eszköz = nyugalom.",
        essential: true,
      },
      { id: "napelemes-tolto", name: "Napelemes töltő (opcionális, hosszabb túrára)" },
      { id: "kabelek", name: "Töltőkábelek a telefonhoz és a fejlámpához" },
    ],
  },
  {
    id: "tabor",
    emoji: "🏕️",
    title: "Tábor és alvás",
    items: [
      { id: "sator", name: "Sátor vagy ponyva (tarp) + cölöpök", essential: true },
      { id: "halozsak", name: "Hálózsák a várható éjszakai hőmérséklethez", essential: true },
      {
        id: "matrac",
        name: "Derékalj vagy felfújható matrac",
        note: "A talaj éjjel sokat hűt — enélkül a legjobb hálózsák is kevés.",
      },
      {
        id: "paracord",
        name: "Paracord / kötél (min. 10 m)",
        note: "Szárítókötél, ponyvafeszítés, ezer dologra jó.",
      },
      { id: "multitool", name: "Multitool vagy bicska", essential: true },
      { id: "fejsze", name: "Kézi fejsze vagy összecsukható fűrész a tűzifához" },
      {
        id: "szemeteszsak",
        name: "Szemeteszsákok",
        note: "Amit beviszel, kihozod. Plusz rögtönzött esővédőnek is jó.",
      },
    ],
  },
  {
    id: "ruhazat",
    emoji: "👕",
    title: "Ruházat",
    items: [
      { id: "retegek", name: "Gyorsan száradó rétegek (póló, hosszú ujjú, polár)" },
      { id: "esokabat", name: "Esőkabát vagy poncsó", essential: true },
      {
        id: "zokni",
        name: "Tartalék zokni — kétszer annyi, mint gondolnád",
        note: "Vizes lábbal minden rosszabb. A száraz zokni luxus, ami olcsó.",
      },
      { id: "bakancs", name: "Vízálló bakancs + szandál/vízicipő a parthoz" },
      { id: "kalap", name: "Kalap vagy sapka a nap ellen" },
      {
        id: "melegpulcsi",
        name: "Meleg pulóver estére",
        note: "A víz mellett éjjel nyáron is lehűl a levegő.",
      },
    ],
  },
  {
    id: "konyha-viz",
    emoji: "🍲",
    title: "Konyha és víz",
    items: [
      {
        id: "viztisztito",
        name: "Víztisztító szűrő vagy tabletta",
        note: "A folyóvíz forralva + szűrve/fertőtlenítve iható csak.",
        essential: true,
      },
      { id: "kulacs", name: "Kulacsok, min. 2–3 liter kapacitás", essential: true },
      {
        id: "bogracs",
        name: "Bogrács + állvány vagy lánc a tűz fölé",
        essential: true,
      },
      {
        id: "bogracs-alapanyag",
        name: "Bográcsos alapanyagai (hús, hagyma, krumpli, fűszerpaprika) hűtve",
        note: "Az első vacsora és a másnap déli menü egyben — úgy méretezd az adagot.",
      },
      { id: "fuszer", name: "Só, fűszerek, olaj a bográcsoshoz" },
      { id: "kave", name: "Kávé / tea + fém bögre" },
      {
        id: "sor",
        name: "Sör az első és a második estére",
        note: "Dobozosat vigyél, ne üvegeset — és hálóban a vízbe lógatva jobban hűl, mint a táskában.",
      },
      {
        id: "veszkaja",
        name: "Étel a 2. nap estéjére + vésztartalék (konzerv, tészta, müzliszelet)",
        note: "A halak visszamennek a vízbe — a vacsora a zsákodból jön.",
        essential: true,
      },
      { id: "evoeszkoz", name: "Evőeszköz, tányér, mosogatószivacs" },
    ],
  },
  {
    id: "egeszseg",
    emoji: "🩹",
    title: "Elsősegély és higiénia",
    items: [
      {
        id: "elsosegely",
        name: "Elsősegélycsomag (sebtapasz, kötszer, fertőtlenítő)",
        essential: true,
      },
      {
        id: "kullancs",
        name: "Kullancscsipesz",
        note: "Esténként kötelező kullancs-ellenőrzés — a dzsungel tele van velük.",
        essential: true,
      },
      { id: "szunyogriaszto", name: "Szúnyog- és kullancsriasztó spray", essential: true },
      { id: "naptej", name: "Naptej — a vízparton duplán ver a nap" },
      { id: "gyogyszer", name: "Fájdalomcsillapító, hasfogó, saját gyógyszerek" },
      { id: "kezfertotlenito", name: "Kézfertőtlenítő + szappan" },
      {
        id: "wc-papir",
        name: "WC-papír + kis ásó",
        note: "A táborhelytől és a víztől legalább 60 méterre áss.",
      },
    ],
  },
  {
    id: "egyeb",
    emoji: "🧭",
    title: "Navigáció és egyéb hasznos",
    items: [
      {
        id: "offline-terkep",
        name: "Offline térkép letöltve a telefonra",
        note: "A vadonban a térerő az első, ami elfogy.",
        essential: true,
      },
      { id: "drybag", name: "Vízhatlan zsák (dry bag) a telefonnak, iratoknak", essential: true },
      {
        id: "napszemuveg",
        name: "Polarizált napszemüveg",
        note: "A vízfelszín csillogása alatt a halakat is jobban látod.",
      },
      {
        id: "terkep-ertesites",
        name: "Útiterv elküldve valakinek otthon",
        note: "Mondd el, hova mész és mikor érsz vissza — ez a legolcsóbb életbiztosítás.",
        essential: true,
      },
      { id: "keszpenz", name: "Kis készpénz + iratok" },
      {
        id: "ragaszto",
        name: "Szigetelőszalag / ragasztószalag",
        note: "Sátorjavítástól a bottörésig mindenre megoldás.",
      },
    ],
  },
];

export const tips: string[] = [
  "A halak hajnalban és szürkületkor kapnak a legjobban — a napot ehhez igazítsd, napközben pihenj.",
  "Indulás előtt nézd meg az időjárás-előrejelzést és a vízállást — árhullám idején a partközeli táborhely veszélyes.",
  "Az elektronikát (telefon, powerbank) éjjel tartsd a hálózsákban: a hideg akkumulátorgyilkos.",
  "Etesd be a helyet előző este — másnap hajnalban már terített asztalhoz érkeznek a halak.",
  "Mindent, ami átázhat, pakolj külön zacskókba a hátizsákon belül — az eső nem kérdez.",
  "A tábortűzhöz álló, száraz fát gyűjts, ne a földről — a nedves fa csak füstöl.",
  "Tanulj meg két-három alap csomót (palstek, szorítónyolcas) — kötözésnél sok bosszúságot spórolsz.",
  "Este készítsd ki a hajnali felszerelést — fél álomban, fejlámpafénynél már nem akarsz szerelékkel bíbelődni.",
];
