/* ======================================================================
 * Data: cases, verb aspect pairs, clitics, tenses, gender and quiz questions
 * File: data/grammar-reference.js
 *
 * Every English display string has a `...Sr` counterpart used when the
 * interface language is Serbian (the English course). The English fields are
 * kept for the Serbian course.
 * ====================================================================== */
const SERBIAN_CASES = [{
  caseName: '1. Nominativ (Nominative)',
  caseNameSr: '1. Nominativ',
  questions: 'Ko? Šta? (Who? What?)',
  questionsSr: 'Ko? Šta?',
  role: 'Subject of the sentence and dictionary base form of nouns.',
  roleSr: 'Subjekat rečenice i osnovni oblik imenica u rečniku.',
  exampleLat: 'Kafa je dobra.',
  exampleEn: 'Coffee is good.',
  exampleEnSr: 'Kafa je dobra.',
  note: 'Nouns appear in their base form: kafa (fem.), čaj (masc.), jutro (neut.).',
  noteSr: 'Imenice se javljaju u osnovnom obliku: kafa (ž.), čaj (m.), jutro (s.).'
}, {
  caseName: '2. Genitiv (Genitive)',
  caseNameSr: '2. Genitiv',
  questions: 'Koga? Čega? (Whom? Of what?)',
  questionsSr: 'Koga? Čega?',
  role: 'Possession, quantities, negation (nema), and prepositions bez, od, do, iz, kod, pored.',
  roleSr: 'Posedovanje, količine, negacija (nema) i predlozi bez, od, do, iz, kod, pored.',
  exampleLat: 'Kafa bez šećera i čaša vode.',
  exampleEn: 'Coffee without sugar and a glass of water.',
  exampleEnSr: 'Kafa bez šećera i čaša vode.',
  note: 'Masculine/neuter singular often adds -a (šećer → šećera); feminine -a often becomes -e (voda → vode).',
  noteSr: 'Muški/srednji rod jednine često dobija -a (šećer → šećera); ženski -a često prelazi u -e (voda → vode).'
}, {
  caseName: '3. Dativ (Dative)',
  caseNameSr: '3. Dativ',
  questions: 'Kome? Čemu? (To whom? To what?)',
  questionsSr: 'Kome? Čemu?',
  role: 'Indirect object / recipient, feelings (drago mi je, treba mi), and prepositions ka, prema, uprkos.',
  roleSr: 'Indirektni objekat / primalac, osećanja (drago mi je, treba mi) i predlozi ka, prema, uprkos.',
  exampleLat: 'Drago mi je i idem ka centru.',
  exampleEn: 'I am glad and I am heading toward the center.',
  exampleEnSr: 'Drago mi je i idem ka centru.',
  note: 'Short dative pronouns like mi ("to me") and ti ("to you") are very common in everyday speech.',
  noteSr: 'Kratke dativske zamenice poput mi („meni”) i ti („tebi”) veoma su česte u svakodnevnom govoru.'
}, {
  caseName: '4. Akuzativ (Accusative)',
  caseNameSr: '4. Akuzativ',
  questions: 'Koga? Šta? (Whom? What?)',
  questionsSr: 'Koga? Šta?',
  role: 'Direct object of transitive verbs and motion toward a destination with u / na / za.',
  roleSr: 'Direktni objekat prelaznih glagola i kretanje ka odredištu uz u / na / za.',
  exampleLat: 'Pijem jednu kafu i idem u hotel.',
  exampleEn: 'I am drinking one coffee and going to the hotel.',
  exampleEnSr: 'Pijem jednu kafu i idem u hotel.',
  note: 'Feminine -a changes to -u (kafa → kafu, jedna → jednu); masculine inanimate nouns stay unchanged.',
  noteSr: 'Ženski -a prelazi u -u (kafa → kafu, jedna → jednu); muške nežive imenice ostaju nepromenjene.'
}, {
  caseName: '5. Vokativ (Vocative)',
  caseNameSr: '5. Vokativ',
  questions: 'Hej! Oj! (Direct address)',
  questionsSr: 'Hej! Oj!',
  role: 'Calling or addressing someone directly by name, title, or relationship.',
  roleSr: 'Obraćanje nekome direktno imenom, titulom ili odnosom.',
  exampleLat: 'Zdravo, Marko! Kako si, prijatelju?',
  exampleEn: 'Hi, Marko! How are you, friend?',
  exampleEnSr: 'Zdravo, Marko! Kako si, prijatelju?',
  note: 'Masculine nouns often take -e or -u (grad → grade, prijatelj → prijatelju); feminine -a becomes -o (Ana → Ano); many names stay unchanged (Marko → Marko).',
  noteSr: 'Muške imenice često dobijaju -e ili -u (grad → grade, prijatelj → prijatelju); ženski -a prelazi u -o (Ana → Ano); mnoga imena ostaju nepromenjena (Marko → Marko).'
}, {
  caseName: '6. Instrumental (Instrumental)',
  caseNameSr: '6. Instrumental',
  questions: 'S kim? Čim? (With whom? By what means?)',
  questionsSr: 'S kim? Čim?',
  role: 'Companionship with sa/s ("with") and tools/transport/payment methods.',
  roleSr: 'Društvo uz sa/s („sa”) i alat, prevoz ili način plaćanja.',
  exampleLat: 'Kafa sa mlekom i plaćam karticom.',
  exampleEn: 'Coffee with milk and I am paying by card.',
  exampleEnSr: 'Kafa sa mlekom i plaćam karticom.',
  note: 'Common singular endings are -om / -em (mleko → mlekom, kartica → karticom).',
  noteSr: 'Česti nastavci jednine su -om / -em (mleko → mlekom, kartica → karticom).'
}, {
  caseName: '7. Lokativ (Locative)',
  caseNameSr: '7. Lokativ',
  questions: 'O kome? O čemu? / Gde? (About whom/what? Where?)',
  questionsSr: 'O kome? O čemu? / Gde?',
  role: 'Static location ("in/on/at") with u/na and topics of conversation with o ("about").',
  roleSr: 'Statična lokacija („u/na”) uz u/na i teme razgovora uz o („o”).',
  exampleLat: 'Pričamo o novom projektu u gradu.',
  exampleEn: 'We are talking about the new project in the city.',
  exampleEnSr: 'Pričamo o novom projektu u gradu.',
  note: 'Unlike accusative (motion into), locative with u/na describes staying or being located somewhere.',
  noteSr: 'Za razliku od akuzativa (kretanje u), lokativ uz u/na opisuje boravak ili nalaz na nekom mestu.'
}];
const VERBAL_ASPECT_PAIRS = [{
  impLat: 'pisati (pišem)',
  impEn: 'to write / be writing (ongoing, repeated)',
  impEnSr: 'pisati / biti u pisanju (radnja u toku, ponavljana)',
  perfLat: 'napisati (napišem)',
  perfEn: 'to write completely / finish writing (single whole event)',
  perfEnSr: 'napisati / završiti pisanje (jedna celina)'
}, {
  impLat: 'čitati (čitam)',
  impEn: 'to read / be reading (process, habit)',
  impEnSr: 'čitati / biti u čitanju (proces, navika)',
  perfLat: 'pročitati (pročitam)',
  perfEn: 'to read through / finish reading (completed action)',
  perfEnSr: 'pročitati / završiti čitanje (završena radnja)'
}, {
  impLat: 'učiti (učim)',
  impEn: 'to study / learn (ongoing process)',
  impEnSr: 'učiti (proces u toku)',
  perfLat: 'naučiti (naučim)',
  perfEn: 'to learn / master (achieved result)',
  perfEnSr: 'naučiti (postignut rezultat)'
}, {
  impLat: 'pomagati (pomažem)',
  impEn: 'to help / be helping (ongoing, repeated)',
  impEnSr: 'pomagati (u toku, ponavljano)',
  perfLat: 'pomoći (pomognem)',
  perfEn: 'to help (completed / single act)',
  perfEnSr: 'pomoći (završeno / jedan akt)'
}];
const CLITIC_RULES = [{
  rule: 'Second-Position Clitics',
  ruleSr: 'Enklitike na drugom mestu',
  detail: 'Unstressed short words (question particle li, auxiliaries sam/si/je/smo/ste/su, dative mi/ti/mu/joj, accusative me/te/ga/je, reflexive se) normally sit right after the first stressed word or phrase.',
  detailSr: 'Nenaglašene kratke reči (upitna rečca li, pomoćni glagoli sam/si/je/smo/ste/su, dativ mi/ti/mu/joj, akuzativ me/te/ga/je, povratna se) obično stoje odmah posle prve naglašene reči ili fraze.',
  exampleLat: 'Zovem se Ana. / Kako se zoveš?',
  exampleEn: 'My name is Ana. / What is your name?',
  exampleEnSr: 'Moje ime je Ana. / Kako se zoveš?'
}, {
  rule: 'Clitic Order Within a Cluster',
  ruleSr: 'Red enklitika u nizu',
  detail: 'When multiple clitics appear together, they follow a standard order: li → verb clitics (except je) → dative → accusative → se → je.',
  detailSr: 'Kada se više enklitika nađe zajedno, red je: li → glagolske enklitike (osim je) → dativ → akuzativ → se → je.',
  exampleLat: 'Odmah ću ti odgovoriti.',
  exampleEn: 'I will reply to you right away.',
  exampleEnSr: 'Odmah ću ti odgovoriti.'
}, {
  rule: 'Negation Before Verbs',
  ruleSr: 'Negacija ispred glagola',
  detail: 'Place ne directly before the conjugated verb (ne razumem, ne volim). With je ("is"), ne and je fuse into nije.',
  detailSr: 'Postavite ne neposredno ispred glagola (ne razumem, ne volim). Uz je, ne i je se stapaju u nije.',
  exampleLat: 'Ne razumem, ali to nije problem.',
  exampleEn: 'I do not understand, but that is not a problem.',
  exampleEnSr: 'Ne razumem, ali to nije problem.'
}];
const TENSE_CONJUGATION_CARDS = [{
  title: 'Prezent (Present Tense)',
  titleSr: 'Prezent',
  formula: 'Verb stem + personal endings (e.g. -am/-aš/-a, -im/-iš/-i, -em/-eš/-e); no auxiliary needed',
  formulaSr: 'Osnova glagola + lični nastavci (npr. -am/-aš/-a, -im/-iš/-i, -em/-eš/-e); nije potreban pomoćni glagol',
  summary: 'Describes habits, current actions, and general truths (and often scheduled near future).',
  summarySr: 'Opisuje navike, radnje koje su sada u toku i opšte istine (često i planiranu blisku budućnost).',
  exampleLat: 'Svaki dan učim srpski i pijem kafu.',
  exampleEn: 'Every day I study Serbian and drink coffee.',
  exampleEnSr: 'Svaki dan učim srpski i pijem kafu.',
  tip: 'Stressed pronouns (ja, ti, on...) are optional unless adding contrast or emphasis.',
  tipSr: 'Naglašene zamenice (ja, ti, on...) su opcione osim kada se nešto ističe ili suprotstavlja.'
}, {
  title: 'Perfekat (Past Tense)',
  titleSr: 'Perfekat',
  formula: 'Present of biti (sam, si, je, smo, ste, su) + L-participle (-o/-la/-lo, -li/-le/-la)',
  formulaSr: 'Prezent glagola biti (sam, si, je, smo, ste, su) + radni glagolski pridev (-o/-la/-lo, -li/-le/-la)',
  summary: 'The main past tense in spoken and written Serbian; the participle agrees in gender and number.',
  summarySr: 'Glavno prošlo vreme u govoru i pisanju; pridev se slaže u rodu i broju.',
  exampleLat: 'Juče sam bio u gradu, a Ana je došla kasnije.',
  exampleEn: 'Yesterday I was in town, and Ana arrived later.',
  exampleEnSr: 'Juče sam bio u gradu, a Ana je došla kasnije.',
  tip: 'In a clitic cluster "je" comes last (Ona mu ga je dala); in yes/no questions with "li", "je" precedes "li" ("Je li bilo?").',
  tipSr: 'U nizu enklitika „je” dolazi poslednje (Ona mu ga je dala); u pitanjima sa „li”, „je” ide pre „li” („Je li bilo?”).'
}, {
  title: 'Futur I (Future Tense)',
  titleSr: 'Futur I',
  formula: 'Clitic ću/ćeš/će/ćemo/ćete/će + infinitive (or da + present)',
  formulaSr: 'Enklitika ću/ćeš/će/ćemo/ćete/će + infinitiv (ili da + prezent)',
  summary: 'Expresses future plans, promises, and predictions.',
  summarySr: 'Izražava buduće planove, obećanja i predviđanja.',
  exampleLat: 'Sutra ćemo ići na Kalemegdan i popiti čaj.',
  exampleEn: 'Tomorrow we will go to Kalemegdan and have tea.',
  exampleEnSr: 'Sutra ćemo ići na Kalemegdan i popiti čaj.',
  tip: 'When "ću/ćeš/će..." follows a -ti infinitive directly, -ti drops and fuses: radiću.',
  tipSr: 'Kada ću/ćeš/će... stoji neposredno uz infinitiv na -ti, -ti otpada i spaja se: radiću.'
}, {
  title: 'Imperativ (Commands & Requests)',
  titleSr: 'Imperativ',
  formula: 'Imperative stem + -i/-ite or -j/-jte (polite/plural uses -te)',
  formulaSr: 'Osnova imperativa + -i/-ite ili -j/-jte (uljudno/množina koristi -te)',
  summary: 'Used for polite directions, invitations, and everyday requests.',
  summarySr: 'Koristi se za uljudne upute, pozive i svakodnevne zamolbe.',
  exampleLat: 'Izvolite, uđite i sedite, molim vas.',
  exampleEn: 'Please come in and have a seat.',
  exampleEnSr: 'Izvolite, uđite i sedite, molim vas.',
  tip: 'Use the plural/polite -ite/-jte form with strangers, elders, or groups; drop -te with close friends.',
  tipSr: 'Koristite oblik množine/uljudnosti -ite/-jte sa nepoznatima, starijima ili grupom; uz bliske prijatelje ispustite -te.'
}];
const GENDER_AGREEMENT_CARDS = [{
  category: 'Masculine (Muški rod)',
  categorySr: 'Muški rod',
  pattern: 'Usually ends in a consonant in nominative singular (grad, čaj, prijatelj); a few end in -o (sto)',
  patternSr: 'Obično se završava na suglasnik u nominativu jednine (grad, čaj, prijatelj); nekoliko na -o (sto)',
  exampleLat: 'Dobar čaj i novi grad.',
  exampleEn: 'Good tea and a new city.',
  exampleEnSr: 'Dobar čaj i novi grad.',
  tip: 'Animate masculine nouns take genitive/accusative -a (prijatelja), whereas inanimate ones match nominative in accusative.',
  tipSr: 'Žive muške imenice dobijaju genitiv/akuzativ -a (prijatelja), dok nežive u akuzativu ostaju kao nominativ.'
}, {
  category: 'Feminine (Ženski rod)',
  categorySr: 'Ženski rod',
  pattern: 'Mostly ends in -a in nominative singular (kafa, ulica, voda, knjiga)',
  patternSr: 'Uglavnom se završava na -a u nominativu jednine (kafa, ulica, voda, knjiga)',
  exampleLat: 'Dobra kafa i lepa ulica.',
  exampleEn: 'Good coffee and a pretty street.',
  exampleEnSr: 'Dobra kafa i lepa ulica.',
  tip: 'Feminine -a shifts to -u in accusative (kafu), -e in genitive (kafe), and -i in dative/locative (kafi).',
  tipSr: 'Žensko -a prelazi u -u u akuzativu (kafu), -e u genitivu (kafe) i -i u dativu/lokativu (kafi).'
}, {
  category: 'Neuter (Srednji rod)',
  categorySr: 'Srednji rod',
  pattern: 'Ends in -o or -e in nominative singular (jutro, more, mleko, sunce)',
  patternSr: 'Završava se na -o ili -e u nominativu jednine (jutro, more, mleko, sunce)',
  exampleLat: 'Hladno mleko i sunčano jutro.',
  exampleEn: 'Cold milk and a sunny morning.',
  exampleEnSr: 'Hladno mleko i sunčano jutro.',
  tip: 'Neuter singular adjectives end in -o (after hard consonants) or -e (after soft/palatal consonants).',
  tipSr: 'Srednji rod jednine pridjeva ima -o (posle tvrdih suglasnika) ili -e (posle mekih/palatalnih).'
}];
const GRAMMAR_CHECK_QUESTIONS = [{
  id: 'gq-1',
  prompt: 'Which case follows "bez" ("without") in "kafa bez šećera"?',
  promptSr: 'Koji padež sledi posle „bez” u „kafa bez šećera”?',
  options: ['Genitiv (Koga? Čega?)', 'Instrumental (S kim? Čim?)', 'Lokativ (O kome? Gde?)'],
  optionsSr: ['Genitiv (Koga? Čega?)', 'Instrumental (S kim? Čim?)', 'Lokativ (O kome? Gde?)'],
  answer: 'Genitiv (Koga? Čega?)',
  explanation: 'Prepositions like bez, od, do, iz, and kod take the genitive case.',
  explanationSr: 'Predlozi poput bez, od, do, iz i kod traže genitiv.'
}, {
  id: 'gq-2',
  prompt: 'How do you say "with milk" in Serbian?',
  promptSr: 'Kako se na srpskom kaže „with milk” (sa mlekom)?',
  options: ['sa mlekom', 'bez mleka', 'u mleku'],
  optionsSr: ['sa mlekom', 'bez mleka', 'u mleku'],
  answer: 'sa mlekom',
  explanation: 'Sa ("with") + instrumental gives mlekom (neuter singular instrumental in -om).',
  explanationSr: 'Sa + instrumental daje mlekom (srednji rod jednine na -om).'
}, {
  id: 'gq-3',
  prompt: 'Which verb pair shows Imperfective vs. Perfective aspect?',
  promptSr: 'Koji par glagola pokazuje nesvršeni i svršeni vid?',
  options: ['čitati → pročitati', 'kafa → kafu', 'dan → dani'],
  optionsSr: ['čitati → pročitati', 'kafa → kafu', 'dan → dani'],
  answer: 'čitati → pročitati',
  explanation: 'Čitati is ongoing reading, while pročitati means reading through / finishing reading.',
  explanationSr: 'Čitati je čitanje u toku, a pročitati znači pročitati do kraja.'
}, {
  id: 'gq-4',
  prompt: 'Which form is polite/plural imperative ("Turn left")?',
  promptSr: 'Koji je oblik uljudnog/množinskog imperativa („skreni levo”)?',
  options: ['Skrenite levo', 'Skrenula levo', 'Skrenuće levo'],
  optionsSr: ['Skrenite levo', 'Skrenula levo', 'Skrenuće levo'],
  answer: 'Skrenite levo',
  explanation: 'The -ite ending marks the polite/plural imperative form.',
  explanationSr: 'Nastavak -ite označava uljudni/množinski imperativ.'
}];
