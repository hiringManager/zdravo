/* ======================================================================
 * Data: inverse course (English for Serbian speakers)
 * File: data/inverse-course.js
 *
 * The complete inverse course: 28 units / 224 lessons. Unit and lesson
 * titles are translated into Serbian; exercises are mirrored from the
 * bilingual source syllabus. Unit 1 Lesson 1 is hand-written with bespoke
 * notes, the other lessons are generated from the vetted phrase pairs.
 * ====================================================================== */

const INVERSE_COURSE_META = {
  unitId: 'en-unit-1',
  unitTitle: 'Pozdravi i osnove',
  unitSubtitle: 'Prvi engleski pozdravi i pristojne fraze',
  badgeColor: 'emerald',
  level: 'A1',
  lessonId: 'en-u1-l1',
  lessonTitle: 'Zdravo i dobar dan',
  lessonSubtitle: 'Pozdravi, predstavljanje i pristojno obraćanje',
  lessonXp: 15
};

const INVERSE_UNIT_TITLES = [
  { title: 'Pozdravi i osnove', subtitle: 'Prvi engleski pozdravi i pristojne fraze' },
  { title: 'U kafiću', subtitle: 'Naručite kafu, vodu i kolače i zamolite za račun' },
  { title: 'Kretanje gradom', subtitle: 'Tražite pravac, stanice i karte i snalazite se u gradu' },
  { title: 'Brojevi i računanje', subtitle: 'Brojite do sto, izražavajte cene i količine' },
  { title: 'Porodica i ljudi', subtitle: 'Govorite o članovima porodice, prijateljima i odnosima' },
  { title: 'Hrana i obroci', subtitle: 'Naručite jela, tradicionalne specijalitete i govorite o ukusima' },
  { title: 'Vreme, dani i vremenske prilike', subtitle: 'Odredite vreme, dane u nedelji, godišnja doba i prognozu' },
  { title: 'Dom i svakodnevna rutina', subtitle: 'Sobe u kući, kućni predmeti i svakodnevne navike' },
  { title: 'Kupovina i novac', subtitle: 'Prodavnice, odeća, veličine i pristojno cenkanje' },
  { title: 'Putovanje i hotel', subtitle: 'Prijava, prtljag, hotelske sobe i razgledanje' },
  { title: 'Osećanja i zdravlje', subtitle: 'Izrazite emocije, utešite druge i govorite o zdravlju' },
  { title: 'Hobiji i slobodno vreme', subtitle: 'Muzika, sport, filmovi i planovi za vikend' },
  { title: 'Posao, škola i tehnologija', subtitle: 'Kancelarije, nastava, telefoni i savremena komunikacija' },
  { title: 'Priroda i Srbija', subtitle: 'Reke, planine, gradovi i kulturni izrazi' },
  { title: 'Svakodnevni razgovori', subtitle: 'Mišljenja, slaganje, pitanja i glatki prelazi' },
  { title: 'Srpska kuhinja i kafana', subtitle: 'Tradicionalni specijaliteti, roštilj i kafanska kultura' },
  { title: 'Beograd i znamenitosti', subtitle: 'Istražite Kalemegdan, Skadarliju, Adu Ciganliju i beogradske četvrti' },
  { title: 'Umetnost, knjige i film', subtitle: 'Razgovarajte o srpskoj književnosti, filmu, pozorištu i muzici' },
  { title: 'Idiomi i prirodan srpski', subtitle: 'Zvučite kao domaći uz svakodnevne izraze i poslovice' },
  { title: 'Srednji nivo: padeži i glagolski vid (B1)', subtitle: 'Savladajte srpske padeže, glagolski vid i složene rečenice' },
  { title: 'Viši srednji nivo: uslovne rečenice i debata (B2)', subtitle: 'Izrazite hipoteze, nijansirana mišljenja, ubeđivanje i strukturisane argumente' },
  { title: 'Poslovanje, pravo i ekonomija (B2–C1)', subtitle: 'Poslovna prepiska, ugovori, finansije i korporativna strategija' },
  { title: 'Nauka, akademija i filozofija (C1)', subtitle: 'Akademsko pisanje, metodologija istraživanja, tehnologija i apstraktno mišljenje' },
  { title: 'Napredna književnost, nijanse i majstorstvo (C1–C2)', subtitle: 'Književni stil, glagolski oblici, arhaične i poetske forme i izvorna fluentnost' },
  { title: 'Osnovni glagoli i radnje', subtitle: 'Ključni svakodnevni glagoli, kretanje, komunikacija i mentalne radnje' },
  { title: 'Pridevi, suprotnosti i opisi', subtitle: 'Tačno opišite veličinu, kvalitet, brzinu, teksturu i ličnost' },
  { title: 'Dom, alati i svakodnevni predmeti', subtitle: 'Kućni predmeti, kuhinjsko posuđe, elektronika i lične stvari' },
  { title: 'Priroda, geografija i svemir', subtitle: 'Biljke, životinje, vremenske pojave, pejzaži i astronomija' },
  { title: 'Sport i rekreacija', subtitle: 'Utakmice, trening, aktivnosti napolju, oprema i oporavak' },
  { title: 'Obaveze i javne službe', subtitle: 'Pošta, banka, policija, opština i čekanje u redu' },
  { title: 'Jezici i učenje', subtitle: 'Razgovor o jezicima, gramatici, navikama učenja i napretku' },
  { title: 'Automobili i vožnja', subtitle: 'Vozačka dozvola, gorivo, saobraćaj, popravke i parkiranje' },
  { title: 'Ljubav i odnosi', subtitle: 'Upoznavanje, sastanci, zajednički život, svađe i svadba' },
  { title: 'Tradicija i praznici', subtitle: 'Proslave, običaji, pokloni i porodična okupljanja' },
  { title: 'Ljubimci i životinje', subtitle: 'Psi, mačke, veterinar i život sa ljubimcem' },
  { title: 'Igre i zabava', subtitle: 'Društvene i video igre, šah, kviz i provod' },
  { title: 'Fotografija i mediji', subtitle: 'Slikati, društvene mreže, vesti, TV i telefon' },
  { title: 'Moda i stil', subtitle: 'Odeća, boje, probanje i održavanje' },
  { title: 'Deca i porodični život', subtitle: 'Bebe, mališani, škola i vaspitanje dece' },
  { title: 'Magija i folklor', subtitle: 'Bajke, mitovi i legendarna bića' },
  { title: 'Bašta i biljke', subtitle: 'Alat, zemlja, zalivanje i bašta na terasi' },
  { title: 'Na aerodromu', subtitle: 'Prijava, kontrola, ukrcavanje, prtljag i dolazak' },
  { title: 'Istorija i nasleđe', subtitle: 'Epohe, spomenici, muzeji i srpska prošlost' },
  { title: 'Zločin i misterija', subtitle: 'Detektivi, tragovi, sud i napetost' },
  { title: 'Selidba i stanovanje', subtitle: 'Traženje stana, kirija, selidba i uklapanje' },
  { title: 'Politika i društvo', subtitle: 'Izbori, vlast, protesti, prava i mediji' },
  { title: 'Na moru', subtitle: 'Plaža, plivanje, brodovi i morski plodovi' },
  { title: 'Mentalno zdravlje i dobrobit', subtitle: 'Osećanja, stres, terapija i briga o sebi' },
  { title: 'Gradski život i arhitektura', subtitle: 'Zgrade, trgovi, saobraćaj i urbani život' },
  { title: 'Telo i izgled', subtitle: 'Delovi tela, lice, visina i opisivanje ljudi' },
  { title: 'Emigracija i dijaspora', subtitle: 'Odlazak, viza, život u inostranstvu i povratak' },
  { title: 'Balkan i susedi', subtitle: 'Zemlje, jezici, bivša Jugoslavija i zajednička kultura' },
  { title: 'Ples i noćni život', subtitle: 'Ples, klub, koncert i provod do jutra' },
  { title: 'Kuvanje po receptu', subtitle: 'Sastojci, mere, koraci i serviranje' },
  { title: 'Zagonetke i igre reči', subtitle: 'Zagonetke, izreke, šale i slagalice' }
];

const INVERSE_LESSON_TITLES = [
  ['Zdravo i dobar dan', 'Molim, hvala i bonton', 'Imena i kako si?', 'Predstavi se', 'Formalno i neformalno', 'Ćaskanje i rastanak', 'Pristojni počeci', 'Da, ne i možda'],
  ['Naručivanje kafe i pića', 'Kolači, meni i želje', 'Račun i plaćanje', 'Kultura kafe', 'Doručak i užina', 'Posebni zahtevi', 'Hladna pića i sokovi', 'Plaćanje i bakšiš'],
  ['Gde se nalazi?', 'Autobusi, tramvaji i karte', 'Vreme, pomoć i odredište', 'Taksi i pravci', 'Na stanici', 'Hitne situacije i pomoć', 'Na ulici', 'Kupovina karata'],
  ['Brojevi 1–5', 'Brojevi 6–10', 'Desetice i dvadeset', 'Koliko i cene', 'Prvi, drugi i dalje', 'Količine pri kupovini', 'Brojanje u kontekstu', 'Računanje i iznosi'],
  ['Najbliža porodica', 'Roditelji i deca', 'Bake, deke i rodbina', 'Prijatelji i komšije', 'Opisivanje ljudi', 'Moja porodična priča', 'Šira porodica', 'Odnosi i status'],
  ['Hleb, sir i osnove', 'Povrće i salate', 'Voće i slatkiši', 'U restoranu', 'Ukusi i apetit', 'Žeđ i posebne dijete', 'Kuvanje i kuhinja', 'Za stolom'],
  ['Dani u nedelji', 'Vikend i vremenski izrazi', 'Delovi dana', 'Pitati za vreme', 'Godišnja doba i meseci', 'Vremenska prognoza', 'Meseci i datumi', 'Dnevni raspored'],
  ['Sobe u kući', 'Nameštaj i prostor', 'Jutarnja rutina', 'Posao i učenje', 'Veče i odmor', 'Kućni poslovi i osnove', 'Čišćenje i veš', 'Komšije i zgrada'],
  ['Vrste prodavnica', 'Osnovna odeća', 'Boje u srpskom', 'Veličine i probanje', 'Plaćanje i kusur', 'Na pijaci', 'Cenkanje i reklamacije', 'Namirnice i količine'],
  ['Prijava i rezervacije', 'Hotelska soba', 'Razgledanje i kultura', 'Molba za fotografiju', 'Problemi na putu', 'Odlazak i srećan put', 'Pravci i prevoz', 'Problemi na drumu'],
  ['Pozitivne emocije', 'Negativne emocije', 'Telo i zdravlje', 'U apoteci', 'Ohrabrenje', 'Raspitivanje o nekome', 'Kod lekara', 'Tešenje drugih'],
  ['Muzika i umetnost', 'Sport i boravak napolju', 'Šta volimo, a šta ne', 'Planiranje', 'Proslave', 'Izrazi za slobodno vreme', 'Vikend aktivnosti', 'Pozivi'],
  ['Škola i fakultet', 'Kancelarija i zanimanja', 'Telefoni i internet', 'Traženje pojašnjenja', 'Sastanci i rokovi', 'Korisni glagoli radnje', 'Imejl i poruke', 'Posao i karijera'],
  ['Pejzaži', 'Gradovi i mesta', 'Srpska mesta i reke', 'Životinje oko nas', 'Izrazi o prirodi', 'Toplina gostoprimstva', 'Vreme i godišnja doba napolju', 'Aktivnosti na otvorenom'],
  ['Slaganje i reagovanje', 'Upitne reči', 'Učestalost i prilozi', 'Veznici', 'Pristojni zahtevi', 'Pristojno neslaganje', 'Završavanje razgovora', 'Pojašnjavanje i provera'],
  ['Tradicionalna jela', 'Pekara i doručak', 'Pića i rakija', 'Kafanski bonton', 'Naručivanje za sto', 'Slatkiši', 'Roštilj i prilozi', 'Kafanski razgovor'],
  ['Istorijski Beograd', 'Beogradske četvrti', 'Reke i parkovi', 'Gradski prevoz', 'Muzeji i galerije', 'Jednodnevni izleti u Srbiji', 'Snalaženje u Beogradu', 'Izleti i pogledi'],
  ['Književnost i pisci', 'Film i gluma', 'Muzika i instrumenti', 'Vizuelna umetnost', 'Kritike i mišljenja', 'Festivali i događaji', 'Razgovor o knjizi', 'U bioskopu'],
  ['Svakodnevni idiomi 1', 'Svakodnevni idiomi 2', 'Pristojni prelazi', 'Ohrabrenje i toplina', 'Prirodno reagovanje', 'Poslovice i mudrost', 'Svakodnevni idiomi 3', 'Topli izrazi'],
  ['Genitiv i posesija', 'Dativ i pravac', 'Instrumental i društvo', 'Lokativ i teme', 'Nesvršeni i svršeni glagoli', 'Odnosne rečenice (koji / koja / koje)', 'Akuzativ i kretanje', 'Glagolski vid u upotrebi'],
  ['Realne i nerealne uslovne rečenice', 'Nijansirano izražavanje mišljenja', 'Uzrok, posledica i ustupak', 'Pasivne i bezlične konstrukcije', 'Pregovaranje i kompromis', 'Mediji i aktuelnosti', 'Hipoteze', 'Formalno slaganje i neslaganje'],
  ['Poslovna prepiska', 'Ugovori i sporazumi', 'Finansije i bankarstvo', 'Menadžment i strategija', 'Prezentacije i predstavljanje ideja', 'Preduzetništvo i startapovi', 'Sastanci i zapisnici', 'Fakture i plaćanje'],
  ['Akademsko istraživanje', 'Tehnologija i veštačka inteligencija', 'Filozofija i etika', 'Istorija i sociologija', 'Medicina i psihologija', 'Debata i retorika', 'Proces istraživanja', 'Akademski diskurs'],
  ['Glagolski prilozi', 'Književni i poetski izrazi', 'Suptilna pragmatika i ironija', 'Bogati sinonimi i registar', 'Srpski književni klasici', 'Završni projekat za C2', 'Stilska sredstva', 'Nijansirani glagoli'],
  ['Glagoli kretanja i putovanja', 'Glagoli komunikacije', 'Mišljenje i pamćenje', 'Davanje, uzimanje i deljenje', 'Stvaranje i popravka', 'Svakodnevne radnje u kontekstu', 'Povratni glagoli', 'Frazeološki obrasci'],
  ['Veličina i dimenzije', 'Brzina i težina', 'Kvalitet i stanje', 'Temperatura i ukus', 'Karakter i osobine', 'Poređenje i stepen', 'Ličnost i raspoloženje', 'Tekstura i materijal'],
  ['Kuhinjsko posuđe i pribor za sto', 'Lične stvari', 'Kućni aparati', 'Kancelarija i kancelarijski materijal', 'Materijali i teksture', 'Po stanu', 'Alati i popravke', 'Svakodnevni predmeti'],
  ['Drveće, cveće i biljke', 'Divlje životinje i ptice', 'Vreme i nebo', 'Geografija i reljef', 'Kosmos i astronomija', 'Ekologija i održivost', 'Pravci u prirodi', 'Prirodne pojave'],
  ['Popularni sportovi', 'Na utakmici', 'Teretana i vežbanje', 'Aktivnosti na otvorenom', 'Razgovor o utakmici', 'Oprema i rekviziti', 'Povrede i oporavak', 'Sportski mali razgovor'],
  ['Na pošti', 'U banci', 'Policija i dokumenta', 'Opština i papirologija', 'Telefonski pozivi', 'Red i čekanje', 'Izgubljeno-nađeno', 'Hitne službe'],
  ['Jezici i zemlje', 'Kako se kaže...?', 'Gramatički pojmovi', 'Navike učenja', 'Škola i samostalno učenje', 'Knjige i resursi', 'Prevođenje i vežba', 'Napredak i ciljevi'],
  ['Vozačka dozvola', 'Na pumpi', 'Saobraćaj i znakovi', 'U automobilu', 'Kvarovi i popravke', 'Parkiranje', 'Putovanje autom', 'Udes i osiguranje'],
  ['Upoznavanje', 'Sastanci i komplimenti', 'Ozbiljna veza', 'Zajednički život', 'Svađe', 'Porodica i prijatelji', 'Svadba', 'Veza na daljinu i rastanci'],
  ['Praznici i proslave', 'Slava i običaji', 'Božić i Nova godina', 'Uskrs i proleće', 'Pokloni i želje', 'Pozivnice', 'Običaji i sujeverja', 'Posebne prilike'],
  ['Ljubimci kod kuće', 'Hranjenje i nega', 'Šetnja i dresura', 'Kod veterinara', 'Ponašanje i problemi', 'Udomljavanje', 'Razgovor o životinjama', 'U zoo vrtu'],
  ['Društvene igre', 'Video igre', 'Šah i karte', 'Kviz veče', 'Žurke i zabava', 'Dečije igre', 'Pobeda i poraz', 'Veče zabave'],
  ['Fotografisanje', 'Fotoaparat', 'Društvene mreže', 'Vesti i novine', 'TV i serije', 'Muzika i podkasti', 'Telefoni i poruke', 'Deljenje sadržaja'],
  ['Odeća i kombinacije', 'Boje i dezeni', 'Probna kabina', 'Cipele i aksesoari', 'Kosa i lepota', 'Pranje i održavanje', 'Komplimenti', 'Polovna odeća'],
  ['Bebe', 'Mala deca', 'Školski dani', 'Vaspitanje', 'Porodična rutina', 'Tinejdžeri', 'Bake i deke', 'Briga i podrška'],
  ['Bajke', 'Mitska bića', 'Magija i čini', 'Junaci i zlikovci', 'Legende regiona', 'Sujeverja i predznaci', 'Pozorište i maske', 'Pripovedanje priče'],
  ['Baštenski alat', 'Zemlja i sadnja', 'Zalivanje i svetlost', 'Bašta na terasi', 'Štetnici i problemi', 'Godišnja doba u bašti', 'Berba', 'Razgovor o prirodi'],
  ['Prijava na aerodromu', 'Sigurnosna kontrola', 'Ukrcavanje', 'U avionu', 'Prtljag', 'Kašnjenja i problemi', 'Carina', 'Dolazak'],
  ['Epohe i periodi', 'Srednjovekovna Srbija', 'Osmanski period', 'Savremena istorija', 'Spomenici i mesta', 'Muzeji', 'Ratovi i mir', 'Nasleđe danas'],
  ['Krimi priča', 'Na mestu zločina', 'Osumnjičeni i ispitivanje', 'Krađa i prevara', 'Sud i zakon', 'Zatvor i kazna', 'Krimi romani', 'Vesti o zločinu'],
  ['Traženje stana', 'Iznajmljivanje', 'Stan', 'Pakovanje', 'Dan selidbe', 'Komšije', 'Računi i usluge', 'Uklapanje u kraj'],
  ['Izbori', 'Vlada i skupština', 'Stranke i političari', 'Protesti i aktivizam', 'Prava i jednakost', 'Mediji i dezinformacije', 'Lokalna zajednica', 'Građanske dužnosti'],
  ['Plaža', 'Plivanje', 'Sunce i bezbednost', 'Brodovi i more', 'Morski plodovi', 'Primorski gradovi', 'Vreme na moru', 'Zalasci i rastanci'],
  ['Kako se osećate', 'Stres i anksioznost', 'Razgovor o osećanjima', 'Terapija', 'Briga o sebi', 'San i odmor', 'Podrška drugima', 'Mali uspesi'],
  ['Gradske ulice', 'Zgrade', 'Trgovi i parkovi', 'Javni prevoz', 'Prodavnice i usluge', 'Arhitektura', 'Saobraćaj i buka', 'Voleti svoj grad'],
  ['Delovi tela', 'Lice i kosa', 'Visina i građa', 'Opisivanje ljudi', 'Tetovaže i stil', 'Znaci zdravlja', 'Slika o sebi', 'Kod lekara'],
  ['Zašto otići', 'Viza i ambasada', 'Život u inostranstvu', 'Novac za kuću', 'Nostalgija', 'Poseta kući', 'Druga generacija', 'Povratak'],
  ['Zemlje i glavni gradovi', 'Jezici u okruženju', 'Bivša Jugoslavija', 'Regionalna hrana', 'Stereotipi', 'Putovanje između', 'Zajednička kultura', 'Razgovor o regionu'],
  ['Vrste plesa', 'U klubu', 'Koncert', 'Spremanje za izlazak', 'Piće i zdravice', 'Ples', 'Posle žurke', 'Muzika i raspoloženje'],
  ['Sastojci', 'Mere', 'Koraci', 'Kuhinjski pribor', 'Probati i podesiti', 'Serviranje', 'Čišćenje', 'Porodični recept'],
  ['Zagonetke', 'Izreke', 'Brzalice', 'Šale i igre reči', 'Ukrštene i slagalice', 'Anagrami', 'Pogodi šta je', 'Uživanje u jeziku']
];

const SR_LESSON_UI = {
  exit: 'Izađi iz lekcije',
  tip: 'Savet:',
  sourceSentence: 'Srpska rečenica',
  tapTiles: 'Dodirnite reči ispod da sastavite engleski odgovor…',
  typeMissing: 'Ili upišite reč koja nedostaje:',
  typePlaceholder: 'Upišite reč…',
  matched: 'Povezano',
  miss: 'greška',
  misses: 'greške',
  playAudio: 'Pusti audio',
  listen: 'Slušaj',
  slowOn: 'Spori režim ✓',
  slowSpeed: 'Spori režim',
  listenPrompt: 'Slušajte engleski i izaberite srpsko značenje',
  fallback: 'Tekstualna zamena:',
  check: 'Proveri',
  hotkeyHint: 'Pritisnite broj za izbor ili Enter za proveru',
  continue: 'Nastavi',
  totalXp: 'Ukupno XP',
  accuracy: 'Tačnost',
  hearts: 'Srca',
  right: 'tačnih',
  combo: 'bonus',
  continuePath: 'Nastavi na put',
  noExercises: 'Nema vežbi u ovoj sesiji.',
  returnHome: 'Nazad na početak',
  outOfHearts: 'Ostali ste bez srca!',
  practiceHearts: 'Vežbaj za ❤️',
  correct: 'Odlično! Tačno!',
  wrong: 'Nije sasvim tačno',
  complete: '— završeno!',
  translateTo: 'Prevedi na engleski',
  cyrillicPrompt: 'Ćirilični tekst',
  correctTip: 'Odlično! Nastavite da vežbate engleske pozdrave u kontekstu.',
  tipFallback: 'Zapamtite: „{sr}” („{cyr}”) na engleskom znači „{en}”.',
  cantListen: 'Trenutno ne mogu da slušam',
  listenHidden: 'Pitanja sa slušanjem su sakrivena na 15 minuta.',
  dismissNotice: 'Zatvori obaveštenje'
};

const INVERSE_LESSON_1 = [
  {
    id: 'en-u1-l1-e01',
    lessonId: 'en-u1-l1',
    type: 'listen-and-tap',
    prompt: 'Slušajte engleski izgovor i izaberite srpsko značenje.',
    hint: 'Ponovo pustite audio ili uključite spori režim.',
    grammarTip: '„Good night” je pozdrav pre spavanja ili pri odlasku uveče; ne koristi se kao pozdrav pri dolasku.',
    srLatin: 'Good night',
    srCyrillic: 'Good night',
    speechText: 'Good night',
    enAnswer: 'Laku noć',
    enText: 'Laku noć',
    options: ['Laku noć', 'Dobro veče', 'Dobro jutro', 'Do sutra'],
    feedbackTarget: 'Good night',
    feedbackSource: 'Laku noć',
    feedbackSourceCyr: 'Лаку ноћ'
  },
  {
    id: 'en-u1-l1-e02',
    lessonId: 'en-u1-l1',
    type: 'multiple-choice',
    direction: 'sr-to-en',
    prompt: 'Šta ova srpska fraza znači na engleskom?',
    hint: 'Engleski prevod ima dve reči i počinje sa „H”.',
    grammarTip: '„Everyone” na kraju obuhvata celu grupu; „Hello, everyone” je prijatan i uobičajen pozdrav.',
    srLatin: 'Zdravo svima',
    srCyrillic: 'Здраво свима',
    speechText: 'Hello, everyone',
    enAnswer: 'Hello, everyone',
    enText: 'Zdravo svima',
    options: ['Hello, everyone', 'Good night', 'See you later', 'Good morning'],
    feedbackTarget: 'Hello, everyone',
    feedbackSource: 'Zdravo svima',
    feedbackSourceCyr: 'Здраво свима'
  },
  {
    id: 'en-u1-l1-e03',
    lessonId: 'en-u1-l1',
    type: 'listen-and-tap',
    prompt: 'Slušajte engleski izgovor i izaberite srpsko značenje.',
    hint: 'Oba engleska izraza imaju isto značenje; birajte smisao, ne bukvalan prevod.',
    grammarTip: '„Good afternoon” se koristi posle podneva; „Good day” je malo formalnije i često zvuči kao pozdrav pri susretu.',
    srLatin: 'Good afternoon',
    srCyrillic: 'Good afternoon',
    speechText: 'Good afternoon',
    enAnswer: 'Dobar dan',
    enText: 'Dobar dan',
    options: ['Dobar dan', 'Dobro veče', 'Dobro jutro', 'Laku noć'],
    feedbackTarget: 'Good afternoon / Good day',
    feedbackSource: 'Dobar dan',
    feedbackSourceCyr: 'Добар дан'
  },
  {
    id: 'en-u1-l1-e04',
    lessonId: 'en-u1-l1',
    type: 'multiple-choice',
    direction: 'sr-to-en',
    prompt: 'Šta ova srpska fraza znači na engleskom?',
    hint: 'Engleski prevod ima dve reči i počinje sa „G”.',
    grammarTip: '„Good morning” se koristi od jutra do podneva. U srpskom je „dobro jutro” ustaljeni pozdrav, a ne bukvalni spoj reči.',
    srLatin: 'Dobro jutro',
    srCyrillic: 'Добро јутро',
    speechText: 'Good morning',
    enAnswer: 'Good morning',
    enText: 'Dobro jutro',
    options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'],
    feedbackTarget: 'Good morning',
    feedbackSource: 'Dobro jutro',
    feedbackSourceCyr: 'Добро јутро'
  },
  {
    id: 'en-u1-l1-e05',
    lessonId: 'en-u1-l1',
    type: 'word-bank',
    prompt: 'Sastavite engleski prevod.',
    hint: 'Dodirnite tri reči u ispravnom redu.',
    grammarTip: '„See you tomorrow” je uobičajen način da se kaže „vidimo se sutra”; „later” bi značilo „kasnije”.',
    srLatin: 'See you tomorrow',
    srCyrillic: 'Видимо се сутра',
    speechText: 'See you tomorrow',
    enAnswer: 'Vidimo se sutra',
    enText: 'Vidimo se sutra',
    enPrompt: 'Vidimo se sutra',
    bankLatin: ['See', 'you', 'tomorrow', 'later', 'morning'],
    bankCyrillic: ['See', 'you', 'tomorrow', 'later', 'morning'],
    feedbackTarget: 'See you tomorrow',
    feedbackSource: 'Vidimo se sutra',
    feedbackSourceCyr: 'Видимо се сутра'
  },
  {
    id: 'en-u1-l1-e06',
    lessonId: 'en-u1-l1',
    type: 'listen-and-tap',
    prompt: 'Slušajte engleski izgovor i izaberite srpsko značenje.',
    hint: 'Ponovo pustite audio ili uključite spori režim.',
    grammarTip: '„Until tomorrow” je bukvalan prevod srpskog „do sutra”; u govoru se često kaže i „See you tomorrow”.',
    srLatin: 'Until tomorrow',
    srCyrillic: 'Until tomorrow',
    speechText: 'Until tomorrow',
    enAnswer: 'Do sutra',
    enText: 'Do sutra',
    options: ['Do sutra', 'Vidimo se sutra', 'Vidimo se', 'Dobro jutro'],
    feedbackTarget: 'Until tomorrow',
    feedbackSource: 'Do sutra',
    feedbackSourceCyr: 'До сутра'
  },
  {
    id: 'en-u1-l1-e07',
    lessonId: 'en-u1-l1',
    type: 'multiple-choice',
    direction: 'sr-to-en',
    prompt: 'Šta ova srpska fraza znači na engleskom?',
    hint: 'Engleski prevod ima tri reči i počinje sa „S”.',
    grammarTip: '„See you later” znači „vidimo se kasnije”; bez vremenske odrednice može značiti i jednostavno „vidimo se”.',
    srLatin: 'Vidimo se',
    srCyrillic: 'Видимо се',
    speechText: 'See you later',
    enAnswer: 'See you later',
    enText: 'Vidimo se',
    options: ['See you later', 'See you tomorrow', 'Until tomorrow', 'Good night'],
    feedbackTarget: 'See you later',
    feedbackSource: 'Vidimo se',
    feedbackSourceCyr: 'Видимо се'
  },
  {
    id: 'en-u1-l1-e08',
    lessonId: 'en-u1-l1',
    type: 'multiple-choice',
    direction: 'sr-to-en',
    prompt: 'Šta ova srpska fraza znači na engleskom?',
    hint: 'Engleski prevod ima dve reči i počinje sa „G”.',
    grammarTip: '„Good evening” je pozdrav pri dolasku uveče; „Good night” je pozdrav pri odlasku ili pre spavanja.',
    srLatin: 'Dobro veče',
    srCyrillic: 'Добро вече',
    speechText: 'Good evening',
    enAnswer: 'Good evening',
    enText: 'Dobro veče',
    options: ['Good evening', 'Good morning', 'Good afternoon', 'Good night'],
    feedbackTarget: 'Good evening',
    feedbackSource: 'Dobro veče',
    feedbackSourceCyr: 'Добро вече'
  },
  {
    id: 'en-u1-l1-e09',
    lessonId: 'en-u1-l1',
    type: 'multiple-choice',
    direction: 'sr-to-en',
    prompt: 'Šta ova srpska fraza znači na engleskom?',
    hint: 'Najkraći engleski pozdrav ima dve ili tri slova.',
    grammarTip: '„Hi” je neformalno, „Hello” neutralno; u srpskom „zdravo” pokriva oba registra.',
    srLatin: 'Zdravo',
    srCyrillic: 'Здраво',
    speechText: 'Hi / Hello',
    enAnswer: 'Hi / Hello',
    enText: 'Zdravo',
    options: ['Hi / Hello', 'Hi / Bye (informal)', 'Greeting', 'Good evening'],
    feedbackTarget: 'Hi / Hello',
    feedbackSource: 'Zdravo',
    feedbackSourceCyr: 'Здраво'
  },
  {
    id: 'en-u1-l1-e10',
    lessonId: 'en-u1-l1',
    type: 'multiple-choice',
    direction: 'sr-to-en',
    prompt: 'Šta ova srpska fraza znači na engleskom?',
    hint: 'Engleski izraz je neformalan i koristi se i za dolazak i za odlazak.',
    grammarTip: '„Hi / Bye” je neformalno, kao srpsko „ćao”; u formalnim situacijama koristite „Hello” i „Goodbye”.',
    srLatin: 'Ćao',
    srCyrillic: 'Ћао',
    speechText: 'Hi / Bye',
    enAnswer: 'Hi / Bye (informal)',
    enText: 'Ćao',
    options: ['Hi / Bye (informal)', 'Hi / Hello', 'Goodbye (formal)', 'Greeting'],
    feedbackTarget: 'Hi / Bye (informal)',
    feedbackSource: 'Ćao',
    feedbackSourceCyr: 'Ћао'
  },
  {
    id: 'en-u1-l1-e11',
    lessonId: 'en-u1-l1',
    type: 'multiple-choice',
    direction: 'sr-to-en',
    prompt: 'Šta ova srpska fraza znači na engleskom?',
    hint: 'U pitanju je imenica, ne pozdrav.',
    grammarTip: '„Greeting” je imenica („pozdrav”); kao pozdrav na engleskom se obično kaže „Hello” ili „Hi”.',
    srLatin: 'Pozdrav',
    srCyrillic: 'Поздрав',
    speechText: 'Greeting',
    enAnswer: 'Greeting',
    enText: 'Pozdrav',
    options: ['Greeting', 'Hi / Hello', 'Good night', 'Thank you'],
    feedbackTarget: 'Greeting',
    feedbackSource: 'Pozdrav',
    feedbackSourceCyr: 'Поздрав'
  },
  {
    id: 'en-u1-l1-e12',
    lessonId: 'en-u1-l1',
    type: 'fill-in-the-blank',
    prompt: 'Dopunite englesku frazu: „Laku noć svima”.',
    hint: 'Reč ima osam slova i počinje sa „e”.',
    grammarTip: '„Everyone” je najčešći izbor za „svi” u obraćanju grupi; „everybody” je isto značenje, ali malo neformalnije.',
    sentenceBeforeLatin: 'Good night,',
    sentenceAfterLatin: '',
    sentenceBeforeCyrillic: 'Good night,',
    sentenceAfterCyrillic: '',
    answerLatin: 'everyone',
    answerCyrillic: 'everyone',
    optionsLatin: ['everyone', 'someone', 'anyone', 'nobody'],
    optionsCyrillic: ['everyone', 'someone', 'anyone', 'nobody'],
    srLatin: 'Good night, everyone',
    srCyrillic: 'Лаку ноћ свима',
    speechText: 'Good night, everyone',
    enAnswer: 'Laku noć svima',
    enText: 'Laku noć svima',
    feedbackTarget: 'Good night, everyone',
    feedbackSource: 'Laku noć svima',
    feedbackSourceCyr: 'Лаку ноћ свима'
  },
  {
    id: 'en-u1-l1-e13',
    lessonId: 'en-u1-l1',
    type: 'multiple-choice',
    direction: 'sr-to-en',
    prompt: 'Šta ova srpska fraza znači na engleskom?',
    hint: 'Engleska fraza je pristojna želja, a ne pozdrav pri dolasku.',
    grammarTip: '„Have a pleasant evening” je pristojna želja; u svakodnevnom govoru češće se kaže „Have a nice evening”.',
    srLatin: 'Prijatno veče',
    srCyrillic: 'Пријатно вече',
    speechText: 'Have a pleasant evening',
    enAnswer: 'Have a pleasant evening',
    enText: 'Prijatno veče',
    options: ['Have a pleasant evening', 'Good evening', 'Have a nice day', 'Good night'],
    feedbackTarget: 'Have a pleasant evening',
    feedbackSource: 'Prijatno veče',
    feedbackSourceCyr: 'Пријатно вече'
  },
  {
    id: 'en-u1-l1-e14',
    lessonId: 'en-u1-l1',
    type: 'fill-in-the-blank',
    prompt: 'Dopunite englesku frazu: „Dobar dan, gospodine”.',
    hint: 'Reč ima tri slova i počinje sa „d”.',
    grammarTip: '„Good day” je pristojan dnevni pozdrav; uz „sir” zvuči formalno. U svakodnevnom govoru češće se kaže „Good afternoon”.',
    sentenceBeforeLatin: 'Good',
    sentenceAfterLatin: ', sir',
    sentenceBeforeCyrillic: 'Good',
    sentenceAfterCyrillic: ', sir',
    answerLatin: 'day',
    answerCyrillic: 'day',
    optionsLatin: ['day', 'morning', 'evening', 'night'],
    optionsCyrillic: ['day', 'morning', 'evening', 'night'],
    srLatin: 'Good day, sir',
    srCyrillic: 'Добар дан, господине',
    speechText: 'Good day, sir',
    enAnswer: 'Dobar dan, gospodine',
    enText: 'Dobar dan, gospodine',
    feedbackTarget: 'Good day, sir',
    feedbackSource: 'Dobar dan, gospodine',
    feedbackSourceCyr: 'Добар дан, господине'
  },
  {
    id: 'en-u1-l1-e15',
    lessonId: 'en-u1-l1',
    type: 'word-bank',
    prompt: 'Sastavite engleski prevod.',
    hint: 'Dodirnite tri reči u ispravnom redu.',
    grammarTip: '„Madam” je pristojno obraćanje ženi; muški ekvivalent je „sir”.',
    srLatin: 'Good morning, madam',
    srCyrillic: 'Добро јутро, госпођо',
    speechText: 'Good morning, madam',
    enAnswer: 'Dobro jutro, gospođo',
    enText: 'Dobro jutro, gospođo',
    enPrompt: 'Dobro jutro, gospođo',
    bankLatin: ['Good', 'morning', 'madam', 'sir', 'evening'],
    bankCyrillic: ['Good', 'morning', 'madam', 'sir', 'evening'],
    feedbackTarget: 'Good morning, madam',
    feedbackSource: 'Dobro jutro, gospođo',
    feedbackSourceCyr: 'Добро јутро, госпођо'
  }
];

/* ---------------------------------------------------------------------
 * Generator for the remaining Unit 1 lessons.
 * The source curriculum already stores every phrase in both languages, so
 * each exercise is mirrored instead of re-typed: Serbian prompt -> English
 * target. Hand-written lesson 1 above keeps its bespoke notes; the generated
 * lessons use a Serbian bilingual gloss as their grammar note.
 * ------------------------------------------------------------------- */

// Keep every Unicode letter (Č, Ć, Š, Ž, Đ…) so Serbian names and loanwords
// inside English phrases survive tokenizing.
function inverseStripEdges(word) {
  return String(word || '').replace(/^[^\p{L}\p{N}'-]+|[^\p{L}\p{N}'-]+$/gu, '');
}

function inverseTokens(text) {
  return String(text || '')
    .split(/\s+/)
    .map(inverseStripEdges)
    .filter(Boolean);
}

function inverseAudioText(text) {
  return String(text || '')
    .replace(/\s*\([^)]*\)/g, '')
    .split('/')[0]
    .replace(/\s+/g, ' ')
    .trim();
}

function inverseContentTokens(text) {
  return inverseTokens(String(text || '').replace(/\s*\([^)]*\)/g, ''));
}

function inverseWordCountSr(n) {
  return `${n} ${n === 1 ? 'reč' : 'reči'}`;
}

function inverseLetterCountSr(n) {
  return `${n} ${n === 1 ? 'slovo' : 'slova'}`;
}

function inverseGloss(sr, en) {
  const end = /[.!?]$/.test(String(sr).trim()) ? '' : '.';
  return `„${en}” na srpskom znači „${sr}”${end}`;
}

// Deterministic RNG/shuffle so the generated English course is stable between
// reloads (the Serbian course is seeded the same way). Reset per build.
function inverseCreateRng(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let inverseRandom = Math.random;
function inverseShuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(inverseRandom() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function inversePool(sourceUnit) {
  const list = [];
  const seen = new Set();
  ((sourceUnit && sourceUnit.lessons) || []).forEach((lesson) => {
    lesson.exercises.forEach((ex) => {
      if (ex.type === 'match-pairs' || !ex.srLatin || !ex.enText) return;
      if (String(ex.enText).includes(' • ') || String(ex.srLatin).includes(' • ')) return;
      const key = `${ex.srLatin}|${ex.enText}`;
      if (seen.has(key)) return;
      seen.add(key);
      list.push({
        sr: ex.srLatin,
        cyr: ex.srCyrillic || ex.srLatin,
        en: ex.enText
      });
    });
  });
  return list;
}

function inversePickDistractors(pool, field, correct, count, fallback) {
  const seen = new Set([String(correct).toLowerCase()]);
  const out = [];
  for (const item of inverseShuffle(pool)) {
    const value = item[field];
    if (!value) continue;
    const key = String(value).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(value);
    if (out.length >= count) break;
  }
  for (const value of fallback || []) {
    if (out.length >= count) break;
    if (!value) continue;
    const key = String(value).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(value);
  }
  return out;
}

// Case/punctuation-insensitive de-duplication that keeps the correct answer first.
function inverseUniqueOptions(correct, candidates, count) {
  const keyOf = value => String(value).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const out = [correct];
  const seen = new Set([keyOf(correct)]);
  for (const value of candidates) {
    if (out.length >= count) break;
    if (!value) continue;
    const key = keyOf(value);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(value);
  }
  return out;
}

const INVERSE_FALLBACK_EN = ['Thank you', 'Good morning', 'See you later', 'Please', 'Of course', 'Good night', 'Excuse me', 'How are you?', 'I am fine', 'Where is it?'];
const INVERSE_FALLBACK_SR = ['Hvala', 'Dobro jutro', 'Vidimo se kasnije', 'Molim', 'Naravno', 'Laku noć', 'Izvinite', 'Kako si?', 'Dobro sam', 'Gde je?'];

function inverseFeedback(src) {
  return {
    feedbackTarget: src.en,
    feedbackSource: src.sr,
    feedbackSourceCyr: src.cyr,
    feedbackSpeech: inverseAudioText(src.en)
  };
}

function inverseMc(src, id, lessonId, pool) {
  const clean = inverseAudioText(src.en);
  const tokens = inverseTokens(clean);
  const first = (tokens[0] || clean).charAt(0).toUpperCase();
  const options = inverseUniqueOptions(src.en, inversePickDistractors(pool, 'en', src.en, 5, INVERSE_FALLBACK_EN), 4);
  return {
    id,
    lessonId,
    type: 'multiple-choice',
    direction: 'sr-to-en',
    prompt: 'Šta ova srpska fraza znači na engleskom?',
    hint: `Engleski prevod ima ${inverseWordCountSr(tokens.length || 1)} i počinje sa „${first}”.`,
    grammarTip: inverseGloss(src.sr, src.en),
    srLatin: src.sr,
    srCyrillic: src.cyr,
    speechText: clean,
    enAnswer: src.en,
    enText: src.sr,
    options,
    ...inverseFeedback(src)
  };
}

function inverseListen(src, id, lessonId, pool) {
  const clean = inverseAudioText(src.en);
  const options = inverseUniqueOptions(src.sr, inversePickDistractors(pool, 'sr', src.sr, 5, INVERSE_FALLBACK_SR), 4);
  return {
    id,
    lessonId,
    type: 'listen-and-tap',
    prompt: 'Slušajte engleski izgovor i izaberite srpsko značenje.',
    hint: 'Ponovo pustite audio ili uključite spori režim.',
    grammarTip: inverseGloss(src.sr, src.en),
    srLatin: clean,
    srCyrillic: clean,
    speechText: clean,
    enAnswer: src.sr,
    enText: src.sr,
    options,
    ...inverseFeedback(src)
  };
}

function inverseBank(src, id, lessonId, pool) {
  const clean = inverseAudioText(src.en);
  const tokens = inverseTokens(clean);
  if (tokens.length < 2) return inverseMc(src, id, lessonId, pool);

  const have = new Set(tokens.map((w) => w.toLowerCase()));
  const extras = [];
  for (const item of inverseShuffle(pool)) {
    for (const word of inverseContentTokens(item.en)) {
      if (extras.length >= 2) break;
      if (word.length < 2 || have.has(word.toLowerCase())) continue;
      if (!extras.some((x) => x.toLowerCase() === word.toLowerCase())) extras.push(word);
    }
    if (extras.length >= 2) break;
  }
  while (extras.length < 2) extras.push(extras.length === 0 ? 'the' : 'and');

  return {
    id,
    lessonId,
    type: 'word-bank',
    prompt: 'Sastavite engleski prevod.',
    hint: `Dodirnite ${inverseWordCountSr(tokens.length)} u ispravnom redu.`,
    grammarTip: inverseGloss(src.sr, src.en),
    srLatin: clean,
    srCyrillic: src.cyr,
    speechText: clean,
    enAnswer: src.sr,
    enText: src.sr,
    enPrompt: src.sr,
    bankLatin: [...tokens, ...extras],
    bankCyrillic: [...tokens, ...extras],
    ...inverseFeedback(src)
  };
}

function inverseFill(src, id, lessonId, pool) {
  if (String(src.en).includes('/')) return inverseMc(src, id, lessonId, pool);

  const rawWords = String(src.en).split(/\s+/);
  const candidates = [];
  rawWords.forEach((raw, index) => {
    if (/[()]/.test(raw)) return;
    const lead = (raw.match(/^[^\p{L}]*/u) || [''])[0];
    const trail = (raw.match(/[^\p{L}]*$/u) || [''])[0];
    const core = raw.slice(lead.length, raw.length - trail.length);
    if (/^\p{L}{3,}$/u.test(core)) candidates.push({ index, core, lead, trail });
  });
  if (!candidates.length) return inverseMc(src, id, lessonId, pool);

  const pick = candidates[candidates.length - 1];
  const before = [...rawWords.slice(0, pick.index), pick.lead].filter(Boolean).join(' ');
  const after = [pick.trail, ...rawWords.slice(pick.index + 1)].filter(Boolean).join(' ');
  if (!before) return inverseMc(src, id, lessonId, pool);

  const phraseWords = new Set(inverseContentTokens(src.en).map((w) => w.toLowerCase()));
  const wordPool = [];
  pool.forEach((item) => {
    inverseContentTokens(item.en).forEach((word) => {
      if (!/^\p{L}{3,}$/u.test(word)) return;
      wordPool.push(word);
    });
  });

  const answer = pick.core;
  const options = [answer];
  const seen = new Set([answer.toLowerCase()]);
  const fit = (word) => word.length >= 3 && Math.abs(word.length - answer.length) <= 3 && !phraseWords.has(word.toLowerCase());
  for (const word of inverseShuffle(wordPool)) {
    if (options.length >= 4) break;
    const key = word.toLowerCase();
    if (seen.has(key) || !fit(word)) continue;
    seen.add(key);
    options.push(word);
  }
  for (const word of inverseShuffle(wordPool)) {
    if (options.length >= 4) break;
    const key = word.toLowerCase();
    if (seen.has(key) || !fit(word)) continue;
    seen.add(key);
    options.push(word);
  }
  for (const word of ['day', 'time', 'good', 'please', 'kind', 'work']) {
    if (options.length >= 4) break;
    const key = word.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    options.push(word);
  }

  const promptEnd = /[.!?]$/.test(String(src.sr).trim()) ? '' : '.';
  return {
    id,
    lessonId,
    type: 'fill-in-the-blank',
    prompt: `Dopunite englesku frazu: „${src.sr}”${promptEnd}`,
    hint: `Reč ima ${inverseLetterCountSr(answer.length)} i počinje sa „${answer.charAt(0)}”.`,
    grammarTip: inverseGloss(src.sr, src.en),
    sentenceBeforeLatin: before,
    sentenceAfterLatin: after,
    sentenceBeforeCyrillic: before,
    sentenceAfterCyrillic: after,
    answerLatin: answer,
    answerCyrillic: answer,
    optionsLatin: options,
    optionsCyrillic: options,
    srLatin: src.en,
    srCyrillic: src.cyr,
    speechText: inverseAudioText(src.en),
    enAnswer: src.sr,
    enText: src.sr,
    ...inverseFeedback(src)
  };
}

function inverseMatch(src, id, lessonId) {
  const pairs = (src.pairs || []).map((p) => ({ lat: p.lat, cyr: p.cyr, en: p.en }));
  return {
    id,
    lessonId,
    type: 'match-pairs',
    rightMode: 'english',
    prompt: 'Povežite srpske izraze sa engleskim značenjem.',
    hint: 'Dodirnite srpski izraz, pa njegov engleski par.',
    grammarTip: `Povežite: ${pairs.map((p) => `${p.lat} = ${p.en}`).join('; ')}.`,
    pairs,
    srLatin: pairs.map((p) => p.lat).join(' • '),
    srCyrillic: pairs.map((p) => p.cyr).join(' • '),
    enAnswer: pairs.map((p) => p.en).join(' • '),
    enText: pairs.map((p) => p.en).join(' • '),
    feedbackTarget: pairs.map((p) => p.en).join(' • '),
    feedbackSource: pairs.map((p) => p.lat).join(' • '),
    feedbackSourceCyr: pairs.map((p) => p.cyr).join(' • '),
    feedbackSpeech: pairs.map((p) => p.en).join(' • ')
  };
}

function buildInverseExercise(src, index, lessonId, pool) {
  const id = `${lessonId}-e${String(index + 1).padStart(2, '0')}`;
  if (src.type === 'match-pairs') return inverseMatch(src, id, lessonId);

  const en = src.enText || '';
  const sr = src.srLatin || '';
  if (!en || !sr) return null;

  const info = { en, sr, cyr: src.srCyrillic || latinToCyrillic(sr) };

  if (src.type === 'listen-and-tap') {
    if (/[()/]/.test(en)) return inverseMc(info, id, lessonId, pool);
    return inverseListen(info, id, lessonId, pool);
  }
  if (src.type === 'word-bank') {
    if (/[()/]/.test(en)) return inverseMc(info, id, lessonId, pool);
    return inverseBank(info, id, lessonId, pool);
  }
  if (src.type === 'fill-in-the-blank') {
    return inverseFill(info, id, lessonId, pool);
  }
  return inverseMc(info, id, lessonId, pool);
}

function buildInverseCourse(sourceUnits) {
  inverseRandom = inverseCreateRng(0x5eed2026);
  const meta = INVERSE_COURSE_META;
  return (sourceUnits || []).map((sourceUnit, unitIndex) => {
    const unitTitles = INVERSE_UNIT_TITLES[unitIndex] || {
      title: sourceUnit.title,
      subtitle: sourceUnit.subtitle
    };
    const lessonTitles = INVERSE_LESSON_TITLES[unitIndex] || [];
    const pool = inversePool(sourceUnit);

    const lessons = ((sourceUnit && sourceUnit.lessons) || []).map((srcLesson, lessonIndex) => {
      const lessonTitle = lessonTitles[lessonIndex] || srcLesson.title;
      if (unitIndex === 0 && lessonIndex === 0) {
        return {
          id: meta.lessonId,
          title: lessonTitle,
          subtitle: meta.lessonSubtitle,
          xpReward: meta.lessonXp,
          exercises: INVERSE_LESSON_1,
          isInverse: true
        };
      }
      const lessonId = `en-${srcLesson.id}`;
      return {
        id: lessonId,
        title: lessonTitle,
        subtitle: `Engleski kroz temu „${lessonTitle}”.`,
        xpReward: 15,
        exercises: srcLesson.exercises
          .map((ex, exIndex) => buildInverseExercise(ex, exIndex, lessonId, pool))
          .filter(Boolean),
        isInverse: true
      };
    });

    return {
      id: `en-${sourceUnit.id}`,
      title: unitTitles.title,
      subtitle: unitTitles.subtitle,
      badgeColor: sourceUnit.badgeColor,
      level: sourceUnit.level,
      lessons
    };
  });
}
