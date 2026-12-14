/* ======================================================================
 * Data: high-frequency verb tables and the case declension table
 * File: data/verbs-and-cases.js
 * ====================================================================== */
const HIGH_FREQ_VERBS = [{
  id: 'biti',
  infinitive: 'biti',
  meaning: 'to be',
  meaningSr: 'biti',
  note: 'Clitic present forms (sam, si, je, smo, ste, su) sit in second position; stressed forms (jesam, jesi, jeste...) are used for emphasis or short answers.',
  noteSr: 'Enklitični oblici prezenta (sam, si, je, smo, ste, su) stoje na drugom mestu; naglašeni oblici (jesam, jesi, jeste...) koriste se za isticanje ili kratke odgovore.',
  present: [['ja', 'sam (jesam)'], ['ti', 'si (jesi)'], ['on / ona / ono', 'je (jeste)'], ['mi', 'smo (jesmo)'], ['vi', 'ste (jeste)'], ['oni / one / ona', 'su (jesu)']],
  past: [['ja (m / f)', 'bio sam / bila sam'], ['ti (m / f)', 'bio si / bila si'], ['on / ona / ono', 'bio je / bila je / bilo je'], ['mi (m / f)', 'bili smo / bile smo'], ['vi (m / f)', 'bili ste / bile ste'], ['oni / one / ona', 'bili su / bile su / bila su']],
  future: [['ja', 'biću / ću biti'], ['ti', 'bićeš / ćeš biti'], ['on / ona / ono', 'biće / će biti'], ['mi', 'bićemo / ćemo biti'], ['vi', 'bićete / ćete biti'], ['oni / one / ona', 'biće / će biti']]
}, {
  id: 'hteti',
  infinitive: 'hteti',
  meaning: 'to want / will',
  meaningSr: 'hteti / želeti',
  note: 'Short forms (ću, ćeš, će, ćemo, ćete, će) also form Futur I together with the infinitive or da + present.',
  noteSr: 'Kratki oblici (ću, ćeš, će, ćemo, ćete, će) grade i Futur I uz infinitiv ili da + prezent.',
  present: [['ja', 'hoću (ću)'], ['ti', 'hoćeš (ćeš)'], ['on / ona / ono', 'hoće (će)'], ['mi', 'hoćemo (ćemo)'], ['vi', 'hoćete (ćete)'], ['oni / one / ona', 'hoće (će)']],
  past: [['ja (m / f)', 'hteo sam / htela sam'], ['ti (m / f)', 'hteo si / htela si'], ['on / ona / ono', 'hteo je / htela je / htelo je'], ['mi (m / f)', 'hteli smo / htele smo'], ['vi (m / f)', 'hteli ste / htele ste'], ['oni / one / ona', 'hteli su / htele su / htela su']],
  future: [['ja', 'ću hteti'], ['ti', 'ćeš hteti'], ['on / ona / ono', 'će hteti'], ['mi', 'ćemo hteti'], ['vi', 'ćete hteti'], ['oni / one / ona', 'će hteti']]
}, {
  id: 'moci',
  infinitive: 'moći',
  meaning: 'to be able to / can',
  meaningSr: 'moći / umeti',
  note: 'First-person singular present shifts to mogu and third-person plural to mogu; past participle ends in -ao / -la.',
  noteSr: 'Prvo lice jednine prezenta je mogu, a treće lice množine takođe mogu; radni pridev se završava na -ao / -la.',
  present: [['ja', 'mogu'], ['ti', 'možeš'], ['on / ona / ono', 'može'], ['mi', 'možemo'], ['vi', 'možete'], ['oni / one / ona', 'mogu']],
  past: [['ja (m / f)', 'mogao sam / mogla sam'], ['ti (m / f)', 'mogao si / mogla si'], ['on / ona / ono', 'mogao je / mogla je / moglo je'], ['mi (m / f)', 'mogli smo / mogle smo'], ['vi (m / f)', 'mogli ste / mogle ste'], ['oni / one / ona', 'mogli su / mogle su / mogla su']],
  future: [['ja', 'moći ću'], ['ti', 'moći ćeš'], ['on / ona / ono', 'moći će'], ['mi', 'moći ćemo'], ['vi', 'moći ćete'], ['oni / one / ona', 'moći će']]
}, {
  id: 'ici',
  infinitive: 'ići',
  meaning: 'to go',
  meaningSr: 'ići',
  note: 'Present stem is id- (idem, ideš); the past participle uses the irregular stem iš- (išao, išla, išlo, išli).',
  noteSr: 'Osnova prezenta je id- (idem, ideš); radni pridev koristi nepravilnu osnovu iš- (išao, išla, išlo, išli).',
  present: [['ja', 'idem'], ['ti', 'ideš'], ['on / ona / ono', 'ide'], ['mi', 'idemo'], ['vi', 'idete'], ['oni / one / ona', 'idu']],
  past: [['ja (m / f)', 'išao sam / išla sam'], ['ti (m / f)', 'išao si / išla si'], ['on / ona / ono', 'išao je / išla je / išlo je'], ['mi (m / f)', 'išli smo / išle smo'], ['vi (m / f)', 'išli ste / išle ste'], ['oni / one / ona', 'išli su / išle su / išla su']],
  future: [['ja', 'ići ću'], ['ti', 'ići ćeš'], ['on / ona / ono', 'ići će'], ['mi', 'ići ćemo'], ['vi', 'ići ćete'], ['oni / one / ona', 'ići će']]
}, {
  id: 'raditi',
  infinitive: 'raditi',
  meaning: 'to work / to do',
  meaningSr: 'raditi / činiti',
  note: 'Regular -im / -iš conjugation; in Futur I before an infinitive, -ti drops when fused with ću (radiću).',
  noteSr: 'Pravilna promena -im / -iš; u Futuru I ispred infinitiva -ti otpada kada se spoji sa ću (radiću).',
  present: [['ja', 'radim'], ['ti', 'radiš'], ['on / ona / ono', 'radi'], ['mi', 'radimo'], ['vi', 'radite'], ['oni / one / ona', 'rade']],
  past: [['ja (m / f)', 'radio sam / radila sam'], ['ti (m / f)', 'radio si / radila si'], ['on / ona / ono', 'radio je / radila je / radilo je'], ['mi (m / f)', 'radili smo / radile smo'], ['vi (m / f)', 'radili ste / radile ste'], ['oni / one / ona', 'radili su / radile su / radila su']],
  future: [['ja', 'radiću / ću raditi'], ['ti', 'radićeš / ćeš raditi'], ['on / ona / ono', 'radiće / će raditi'], ['mi', 'radićemo / ćemo raditi'], ['vi', 'radićete / ćete raditi'], ['oni / one / ona', 'radiće / će raditi']]
}, {
  id: 'govoriti',
  infinitive: 'govoriti',
  meaning: 'to speak / to talk',
  meaningSr: 'govoriti / pričati',
  note: 'Imperfective verb used for speaking languages and talking in general; pairs with reći / kazati for a single speech act.',
  noteSr: 'Nesvršeni glagol za govor jezika i razgovor uopšte; uz reći / kazati označava jedan govorni čin.',
  present: [['ja', 'govorim'], ['ti', 'govoriš'], ['on / ona / ono', 'govori'], ['mi', 'govorimo'], ['vi', 'govorite'], ['oni / one / ona', 'govore']],
  past: [['ja (m / f)', 'govorio sam / govorila sam'], ['ti (m / f)', 'govorio si / govorila si'], ['on / ona / ono', 'govorio je / govorila je / govorilo je'], ['mi (m / f)', 'govorili smo / govorile smo'], ['vi (m / f)', 'govorili ste / govorile ste'], ['oni / one / ona', 'govorili su / govorile su / govorila su']],
  future: [['ja', 'govoriću / ću govoriti'], ['ti', 'govorićeš / ćeš govoriti'], ['on / ona / ono', 'govoriće / će govoriti'], ['mi', 'govorićemo / ćemo govoriti'], ['vi', 'govorićete / ćete govoriti'], ['oni / one / ona', 'govoriće / će govoriti']]
}, {
  id: 'imati',
  infinitive: 'imati',
  meaning: 'to have',
  meaningSr: 'imati',
  note: 'The negative fuses into nemam, nemaš, nema... ("I do not have").',
  noteSr: 'Negacija se stapa: nemam, nemaš, nema...',
  present: [['ja', 'imam'], ['ti', 'imaš'], ['on / ona / ono', 'ima'], ['mi', 'imamo'], ['vi', 'imate'], ['oni / one / ona', 'imaju']],
  past: [['ja (m / f)', 'imao sam / imala sam'], ['ti (m / f)', 'imao si / imala si'], ['on / ona / ono', 'imao je / imala je / imalo je'], ['mi (m / f)', 'imali smo / imale smo'], ['vi (m / f)', 'imali ste / imale ste'], ['oni / one / ona', 'imali su / imale su / imala su']],
  future: [['ja', 'imaću / ću imati'], ['ti', 'imaćeš / ćeš imati'], ['on / ona / ono', 'imaće / će imati'], ['mi', 'imaćemo / ćemo imati'], ['vi', 'imaćete / ćete imati'], ['oni / one / ona', 'imaće / će imati']]
}, {
  id: 'znati',
  infinitive: 'znati',
  meaning: 'to know',
  meaningSr: 'znati',
  note: 'Znam covers both "I know" and "I know how": Znam da plivam.',
  noteSr: 'Znam pokriva i „znam” i „umem”: Znam da plivam.',
  present: [['ja', 'znam'], ['ti', 'znaš'], ['on / ona / ono', 'zna'], ['mi', 'znamo'], ['vi', 'znate'], ['oni / one / ona', 'znaju']],
  past: [['ja (m / f)', 'znao sam / znala sam'], ['ti (m / f)', 'znao si / znala si'], ['on / ona / ono', 'znao je / znala je / znalo je'], ['mi (m / f)', 'znali smo / znale smo'], ['vi (m / f)', 'znali ste / znale ste'], ['oni / one / ona', 'znali su / znale su / znala su']],
  future: [['ja', 'znaću / ću znati'], ['ti', 'znaćeš / ćeš znati'], ['on / ona / ono', 'znaće / će znati'], ['mi', 'znaćemo / ćemo znati'], ['vi', 'znaćete / ćete znati'], ['oni / one / ona', 'znaće / će znati']]
}, {
  id: 'videti',
  infinitive: 'videti',
  meaning: 'to see',
  meaningSr: 'videti',
  note: 'After da the present is used: Idem da vidim ("I am going to see").',
  noteSr: 'Posle da koristi se prezent: Idem da vidim.',
  present: [['ja', 'vidim'], ['ti', 'vidiš'], ['on / ona / ono', 'vidi'], ['mi', 'vidimo'], ['vi', 'vidite'], ['oni / one / ona', 'vide']],
  past: [['ja (m / f)', 'video sam / videla sam'], ['ti (m / f)', 'video si / videla si'], ['on / ona / ono', 'video je / videla je / videlo je'], ['mi (m / f)', 'videli smo / videle smo'], ['vi (m / f)', 'videli ste / videle ste'], ['oni / one / ona', 'videli su / videle su / videla su']],
  future: [['ja', 'videću / ću videti'], ['ti', 'videćeš / ćeš videti'], ['on / ona / ono', 'videće / će videti'], ['mi', 'videćemo / ćemo videti'], ['vi', 'videćete / ćete videti'], ['oni / one / ona', 'videće / će videti']]
}, {
  id: 'jesti',
  infinitive: 'jesti',
  meaning: 'to eat',
  meaningSr: 'jesti',
  note: 'The past participle jeo / jela is the normal past: jeo sam = I ate / have eaten.',
  noteSr: 'Radni pridev je jeo / jela: „jeo sam” = „pojeo sam”.',
  present: [['ja', 'jedem'], ['ti', 'jedeš'], ['on / ona / ono', 'jede'], ['mi', 'jedemo'], ['vi', 'jedete'], ['oni / one / ona', 'jedu']],
  past: [['ja (m / f)', 'jeo sam / jela sam'], ['ti (m / f)', 'jeo si / jela si'], ['on / ona / ono', 'jeo je / jela je / jelo je'], ['mi (m / f)', 'jeli smo / jele smo'], ['vi (m / f)', 'jeli ste / jele ste'], ['oni / one / ona', 'jeli su / jele su / jela su']],
  future: [['ja', 'ću jesti'], ['ti', 'ćeš jesti'], ['on / ona / ono', 'će jesti'], ['mi', 'ćemo jesti'], ['vi', 'ćete jesti'], ['oni / one / ona', 'će jesti']]
}, {
  id: 'piti',
  infinitive: 'piti',
  meaning: 'to drink',
  meaningSr: 'piti',
  note: 'Pijem kafu means both "I drink coffee" and "I am drinking coffee".',
  noteSr: 'Pijem kafu znači i „pijem” i „upravo pijem”.',
  present: [['ja', 'pijem'], ['ti', 'piješ'], ['on / ona / ono', 'pije'], ['mi', 'pijemo'], ['vi', 'pijete'], ['oni / one / ona', 'piju']],
  past: [['ja (m / f)', 'pio sam / pila sam'], ['ti (m / f)', 'pio si / pila si'], ['on / ona / ono', 'pio je / pila je / pilo je'], ['mi (m / f)', 'pili smo / pile smo'], ['vi (m / f)', 'pili ste / pile ste'], ['oni / one / ona', 'pili su / pile su / pila su']],
  future: [['ja', 'piću / ću piti'], ['ti', 'pićeš / ćeš piti'], ['on / ona / ono', 'piće / će piti'], ['mi', 'pićemo / ćemo piti'], ['vi', 'pićete / ćete piti'], ['oni / one / ona', 'piće / će piti']]
}, {
  id: 'ziveti',
  infinitive: 'živeti',
  meaning: 'to live',
  meaningSr: 'živeti',
  note: 'Živim u Beogradu ("I live in Belgrade"); the same verb also means "to be alive".',
  noteSr: 'Živim u Beogradu; isti glagol znači i „biti živ”.',
  present: [['ja', 'živim'], ['ti', 'živiš'], ['on / ona / ono', 'živi'], ['mi', 'živimo'], ['vi', 'živite'], ['oni / one / ona', 'žive']],
  past: [['ja (m / f)', 'živeo sam / živela sam'], ['ti (m / f)', 'živeo si / živela si'], ['on / ona / ono', 'živeo je / živela je / živelo je'], ['mi (m / f)', 'živeli smo / živele smo'], ['vi (m / f)', 'živeli ste / živele ste'], ['oni / one / ona', 'živeli su / živele su / živela su']],
  future: [['ja', 'živeću / ću živeti'], ['ti', 'živećeš / ćeš živeti'], ['on / ona / ono', 'živeće / će živeti'], ['mi', 'živećemo / ćemo živeti'], ['vi', 'živećete / ćete živeti'], ['oni / one / ona', 'živeće / će živeti']]
}];
const CASE_DECLENSION_TABLE = [{
  caseLabel: 'Nominativ (Ko? Šta?)',
  mascSg: 'grad / student',
  femSg: 'kafa / knjiga',
  neutSg: 'jutro / more',
  mascPl: 'gradovi / studenti',
  femPl: 'kafe / knjige',
  neutPl: 'jutra / mora'
}, {
  caseLabel: 'Genitiv (Koga? Čega?)',
  mascSg: 'grada / studenta',
  femSg: 'kafe / knjige',
  neutSg: 'jutra / mora',
  mascPl: 'gradova / studenata',
  femPl: 'kafa / knjiga',
  neutPl: 'jutara / mora'
}, {
  caseLabel: 'Dativ (Kome? Čemu?)',
  mascSg: 'gradu / studentu',
  femSg: 'kafi / knjizi',
  neutSg: 'jutru / moru',
  mascPl: 'gradovima / studentima',
  femPl: 'kafama / knjigama',
  neutPl: 'jutrima / morima'
}, {
  caseLabel: 'Akuzativ (Koga? Šta?)',
  mascSg: 'grad / studenta',
  femSg: 'kafu / knjigu',
  neutSg: 'jutro / more',
  mascPl: 'gradove / studente',
  femPl: 'kafe / knjige',
  neutPl: 'jutra / mora'
}, {
  caseLabel: 'Vokativ (Obraćanje)',
  mascSg: 'grade / studente',
  femSg: 'kafo / knjigo',
  neutSg: 'jutro / more',
  mascPl: 'gradovi / studenti',
  femPl: 'kafe / knjige',
  neutPl: 'jutra / mora'
}, {
  caseLabel: 'Instrumental (S kim? Čim?)',
  mascSg: 'gradom / studentom',
  femSg: 'kafom / knjigom',
  neutSg: 'jutrom / morem',
  mascPl: 'gradovima / studentima',
  femPl: 'kafama / knjigama',
  neutPl: 'jutrima / morima'
}, {
  caseLabel: 'Lokativ (O kome? Gde?)',
  mascSg: 'gradu / studentu',
  femSg: 'kafi / knjizi',
  neutSg: 'jutru / moru',
  mascPl: 'gradovima / studentima',
  femPl: 'kafama / knjigama',
  neutPl: 'jutrima / morima'
}];
