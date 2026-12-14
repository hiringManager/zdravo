/* ======================================================================
 * Data: branching Stories & Kafana roleplay scenarios
 * File: data/roleplay-scenarios.js
 * ====================================================================== */
const ROLEPLAY_SCENARIOS = [{
  id: 'cafe-belgrade',
  titleSr: "Jutarnja kafa na Vračaru",
  settingSr: "Beogradski kafić",
  summarySr: "Naručite domaću kafu, podesite šećer i mleko i uljudno zatražite račun.",
  title: 'Morning Coffee on Vračar',
  setting: 'Belgrade Café',
  badge: '☕ Café',
  xpReward: 15,
  summary: 'Order domestic coffee, adjust sugar and milk, and ask for the bill politely.',
  turns: [{
    speaker: 'Konobarica (Waitress)',
    lineLat: 'Dobar dan! Izvolite, šta želite da popijete?',
    lineEn: 'Good day! Here you are, what would you like to drink?',
    choices: [{
      id: 'c1',
      lat: 'Jednu domaću kafu, molim.',
      en: 'One domestic coffee, please.',
      feedback: 'Natural and polite — jednu domaću kafu uses the feminine accusative singular.',
      replyLat: 'Odlično! Hoćete li šećer i mleko?',
      replyEn: 'Great! Do you want sugar and milk?'
    }, {
      id: 'c2',
      lat: 'Dobar dan, gde je stanica?',
      en: 'Good day, where is the station?',
      feedback: 'Grammatically fine, though you are at a café ordering a drink!',
      replyLat: 'Stanica je blizu, ali prvo — šta pijete?',
      replyEn: 'The station is nearby, but first — what are you drinking?'
    }]
  }, {
    speaker: 'Konobarica (Waitress)',
    lineLat: 'Kako vam odgovara kafa?',
    lineEn: 'How do you like your coffee?',
    choices: [{
      id: 'c3',
      lat: 'Bez šećera, sa malo mleka, molim.',
      en: 'Without sugar, with a little milk, please.',
      feedback: 'Bez + genitive (šećera) and malo + partitive genitive (mleka) are spot-on.',
      replyLat: 'Važi, stiže odmah. Prijatno!',
      replyEn: 'Sure thing, coming right up. Enjoy!'
    }, {
      id: 'c4',
      lat: 'Jedna karta za autobus, molim.',
      en: 'One bus ticket, please.',
      feedback: 'That is for city transit rather than coffee.',
      replyLat: 'Haha, ovo je kafić, ali evo kafe. Prijatno!',
      replyEn: 'Haha, this is a café, but here is your coffee. Enjoy!'
    }]
  }, {
    speaker: 'Konobarica (Waitress)',
    lineLat: 'Je li sve u redu?',
    lineEn: 'Is everything okay?',
    choices: [{
      id: 'c5',
      lat: 'Hvala lepo, račun, molim.',
      en: 'Thank you kindly, the bill, please.',
      feedback: 'Polite and idiomatic way to wrap up at a Serbian café.',
      replyLat: 'Nema na čemu! Doviđenja.',
      replyEn: 'You are welcome! Goodbye.'
    }, {
      id: 'c6',
      lat: 'Laku noć, prijatelju.',
      en: 'Good night, friend.',
      feedback: 'Laku noć is for bedtime or late night.',
      replyLat: 'Prijatan dan i doviđenja!',
      replyEn: 'Have a nice day and goodbye!'
    }]
  }]
}, {
  id: 'directions-knez',
  titleSr: "Traženje tramvaja i tvrđave",
  settingSr: "Gradske ulice",
  summarySr: "Pitajte gde su stanica tramvaja i Kalemegdan i pratite uputstva za skretanja.",
  title: 'Finding the Tram & Fortress',
  setting: 'City Streets',
  badge: '🧭 Directions',
  xpReward: 15,
  summary: 'Ask where the tram stop and Kalemegdan are, and follow turn directions.',
  turns: [{
    speaker: 'Prolaznik (Passerby)',
    lineLat: 'Zdravo! Treba li vam pomoć?',
    lineEn: 'Hi! Do you need help?',
    choices: [{
      id: 'd1',
      lat: 'Izvinite, gde je tramvajska stanica?',
      en: 'Excuse me, where is the tram stop?',
      feedback: 'Clear, polite question using gde je ("where is").',
      replyLat: 'Idite pravo, pa skrenite levo.',
      replyEn: 'Go straight ahead, then turn left.'
    }, {
      id: 'd2',
      lat: 'Jednu kafu bez šećera.',
      en: 'One coffee without sugar.',
      feedback: 'You are asking for street directions rather than ordering coffee.',
      replyLat: 'Kafić je iza ugla, a stanica je pravo.',
      replyEn: 'The café is around the corner, and the stop is straight ahead.'
    }]
  }, {
    speaker: 'Prolaznik (Passerby)',
    lineLat: 'Da li razumete srpski ili da govorim polako?',
    lineEn: 'Do you understand Serbian or should I speak slowly?',
    choices: [{
      id: 'd3',
      lat: 'Polako, molim. Još učim srpski.',
      en: 'Slowly, please. I am still learning Serbian.',
      feedback: 'Super helpful phrase when catching fast speech.',
      replyLat: 'Naravno! Blizu je, pet minuta odavde.',
      replyEn: 'Of course! It is close, five minutes from here.'
    }, {
      id: 'd4',
      lat: 'Može li karticom?',
      en: 'Can we pay by card?',
      feedback: 'That asks about card payment rather than speaking speed.',
      replyLat: 'Kartica radi u tramvaju, a stanica je levo.',
      replyEn: 'Card payment works on the tram, and the stop is to the left.'
    }]
  }]
}, {
  id: 'hotel-checkin',
  titleSr: "Prijava u hotel",
  settingSr: "Recepcija hotela",
  summarySr: "Potvrdite rezervaciju, raspitajte se o sobi i spratu i zahvalite recepciji.",
  title: 'Checking Into a Hotel',
  setting: 'Hotel Reception',
  badge: '🏨 Hotel',
  xpReward: 15,
  summary: 'Confirm your reservation, ask about the room and floor, and thank reception.',
  turns: [{
    speaker: 'Recepcioner (Receptionist)',
    lineLat: 'Dobro veče! Dobro došli u naš hotel.',
    lineEn: 'Good evening! Welcome to our hotel.',
    choices: [{
      id: 'h1',
      lat: 'Dobro veče! Imam rezervaciju.',
      en: 'Good evening! I have a reservation.',
      feedback: 'Clean, natural check-in opener in Serbian.',
      replyLat: 'Odlično. Može li vaš pasoš, molim?',
      replyEn: 'Great. May I see your passport, please?'
    }, {
      id: 'h2',
      lat: 'Koliko košta jedno pivo?',
      en: 'How much does one beer cost?',
      feedback: 'Better saved for the lobby bar after checking in!',
      replyLat: 'U baru je povoljno, ali prvo da nađemo vašu sobu.',
      replyEn: 'It is reasonably priced at the bar, but first let us find your room.'
    }]
  }, {
    speaker: 'Recepcioner (Receptionist)',
    lineLat: 'Vaša soba je na trećem spratu. Lift je desno.',
    lineEn: 'Your room is on the third floor. The elevator is to the right.',
    choices: [{
      id: 'h3',
      lat: 'Hvala lepo! Laku noć.',
      en: 'Thank you kindly! Good night.',
      feedback: 'Warm, polite closing for an evening hotel check-in.',
      replyLat: 'Nema na čemu! Prijatan boravak i laku noć.',
      replyEn: 'You are welcome! Pleasant stay and good night.'
    }, {
      id: 'h4',
      lat: 'Stanite ovde, molim.',
      en: 'Stop here, please.',
      feedback: 'Stanite ovde is used with drivers or transit stops.',
      replyLat: 'Evo ključa od sobe — prijatno veče!',
      replyEn: 'Here is your room key — have a nice evening!'
    }]
  }]
}, {
  id: 'kafana-evening',
  titleSr: "Veče u beogradskoj kafani",
  settingSr: "Kafana u Skadarliji",
  summarySr: "Naručite tradicionalna jela i salatu, nazdravite i podelite račun.",
  title: 'Evening at a Belgrade Kafana',
  setting: 'Skadarlija Kafana',
  badge: '🎶 Kafana',
  xpReward: 20,
  summary: 'Order traditional dishes and salad, raise a toast, and split the bill.',
  turns: [{
    speaker: 'Konobar (Waiter)',
    lineLat: 'Dobro veče! Imamo sveže ćevape i šopsku salatu.',
    lineEn: 'Good evening! We have fresh ćevapi and Shopska salad.',
    choices: [{
      id: 'k1',
      lat: 'Jednu porciju ćevapa i šopsku salatu, molim.',
      en: 'One serving of ćevapi and Shopska salad, please.',
      feedback: 'Classic kafana combination — ćevapi paired with šopska salata.',
      replyLat: 'Sjajan izbor! Želite li domaće vino ili kiselu vodu?',
      replyEn: 'Great choice! Would you like house wine or sparkling water?'
    }, {
      id: 'k2',
      lat: 'Gde je železnička stanica?',
      en: 'Where is the railway station?',
      feedback: 'You are seated at the kafana table ready to order food.',
      replyLat: 'Stanica je dalje, ali večera ovde je odlična.',
      replyEn: 'The station is further away, but dinner here is great.'
    }]
  }, {
    speaker: 'Prijatelj (Friend)',
    lineLat: 'Sve je bilo super! Hoćemo li da podelimo račun?',
    lineEn: 'Everything was great! Shall we split the bill?',
    choices: [{
      id: 'k3',
      lat: 'Slažem se! Živeli i hvala na svemu.',
      en: 'I agree! Cheers and thanks for everything.',
      feedback: 'Slažem se ("I agree") + Živeli ("Cheers") fits a warm kafana evening.',
      replyLat: 'Živeli! Vidimo se opet uskoro.',
      replyEn: 'Cheers! See you again soon.'
    }, {
      id: 'k4',
      lat: 'Ne razumem, govorite polako.',
      en: 'I do not understand; please speak slowly.',
      feedback: 'Helpful phrase, though here you are agreeing with your friend.',
      replyLat: 'Naravno — podelićemo račun napola!',
      replyEn: 'Of course — we will split the bill in half!'
    }]
  }, {
    speaker: 'Konobar (Waiter)',
    lineLat: 'Evo računa. Je li sve bilo po vašoj želji?',
    lineEn: 'Here is the bill. Was everything to your liking?',
    choices: [{
      id: 'k5',
      lat: 'Sve pohvale kuvaru, atmosfera je odlična!',
      en: 'Compliments to the chef, the atmosphere is great!',
      feedback: 'Warm praise using sve pohvale kuvaru ("all praise to the chef").',
      replyLat: 'Mnogo vam hvala! Vidimo se opet na večeri.',
      replyEn: 'Thank you very much! We look forward to seeing you again for dinner.'
    }, {
      id: 'k6',
      lat: 'Mogu li dobiti račun za jedan hleb?',
      en: 'Can I get the bill for one bread?',
      feedback: 'You can simply say račun, molim when asking for the check.',
      replyLat: 'Naravno, evo ukupnog računa — prijatno veče!',
      replyEn: 'Of course, here is the total bill — have a nice evening!'
    }]
  }, {
    speaker: 'Prijatelj (Friend)',
    lineLat: 'Idemo li polako ka Kalemegdanu ili kući?',
    lineEn: 'Shall we head slowly toward Kalemegdan or home?',
    choices: [{
      id: 'k7',
      lat: 'Prvo kratka šetnja, pa idem kući.',
      en: 'First a short walk, then I am going home.',
      feedback: 'Idem kući ("I am going home") and šetnja ("walk") wrap up the night naturally.',
      replyLat: 'Dogovoreno! Sjajno veče u Beogradu.',
      replyEn: 'Agreed! A great evening in Belgrade.'
    }, {
      id: 'k8',
      lat: 'Dobar dan, koliko košta karta?',
      en: 'Good day, how much does the ticket cost?',
      feedback: 'It is evening at the kafana, so an evening plan fits better.',
      replyLat: 'Srećan put kući i vidimo se uskoro!',
      replyEn: 'Safe trip home and see you soon!'
    }]
  }, {
    speaker: 'Prijatelj (Friend)',
    lineLat: 'Pogledaj reku sa tvrđave — svetla su prelepa večeras.',
    lineEn: 'Look at the river from the fortress — the lights are gorgeous tonight.',
    choices: [{
      id: 'k9',
      lat: 'Stvarno je prelepo! Ušće izgleda čarobno.',
      en: 'It really is gorgeous! The confluence looks magical.',
      feedback: 'Prelepo ("gorgeous") and Ušće ("confluence") capture the view from Kalemegdan.',
      replyLat: 'Slažem se potpuno. Da li si umoran ili možemo još malo da prošetamo?',
      replyEn: 'I completely agree. Are you tired or can we walk a little more?'
    }, {
      id: 'k10',
      lat: 'Bez šećera, molim te.',
      en: 'Without sugar, please.',
      feedback: 'You are admiring the view above the river rather than ordering coffee.',
      replyLat: 'Haha, noćni vazduh je sladak! Hajde polako ka gradu.',
      replyEn: 'Haha, the night air is sweet! Let us head slowly toward town.'
    }]
  }, {
    speaker: 'Prijatelj (Friend)',
    lineLat: 'Odlično smo proveli veče. Vidimo se sutra popodne?',
    lineEn: 'We had a great evening. See you tomorrow afternoon?',
    choices: [{
      id: 'k11',
      lat: 'Dogovoreno! Laku noć i čuvaj se.',
      en: 'Agreed! Good night and take care.',
      feedback: 'Čuvaj se ("take care") + Laku noć ("good night") is warm and natural.',
      replyLat: 'Laku noć, prijatelju! Vidimo se sutra.',
      replyEn: 'Good night, friend! See you tomorrow.'
    }, {
      id: 'k12',
      lat: 'Jedan kroasan i čaj, molim.',
      en: 'One croissant and tea, please.',
      feedback: 'Save breakfast for tomorrow morning!',
      replyLat: 'Haha, spava ti se! Laku noć i vidimo se sutra!',
      replyEn: 'Haha, you are sleepy! Good night and see you tomorrow!'
    }]
  }]
}, {
  id: 'market-kalenic',
  titleSr: "Kupovina na Kalenić pijaci",
  settingSr: "Kalenić pijaca",
  summarySr: "Pitajte cene, kupite sveže voće, sir i hleb, proverite kesu i kusur i platite bez problema.",
  title: 'Shopping at Kalenić Market',
  setting: 'Kalenić Pijaca',
  badge: '🧺 Market',
  xpReward: 20,
  summary: 'Ask prices, buy fresh fruit, cheese, and bread, check bags and change, and pay smoothly.',
  turns: [{
    speaker: 'Prodavac (Vendor)',
    lineLat: 'Dobro jutro! Izvolite, sveže voće i domaći sir.',
    lineEn: 'Good morning! Here you are, fresh fruit and homemade cheese.',
    choices: [{
      id: 'm1',
      lat: 'Dobro jutro! Koliko košta domaći sir?',
      en: 'Good morning! How much does homemade cheese cost?',
      feedback: 'Koliko košta ("How much does it cost") is essential at any market.',
      replyLat: 'Domaći sir je odličan i nije skup.',
      replyEn: 'The homemade cheese is great and not expensive.'
    }, {
      id: 'm2',
      lat: 'Laku noć, gde je aerodrom?',
      en: 'Good night, where is the airport?',
      feedback: 'It is morning at the market asking about food prices.',
      replyLat: 'Dobro jutro! Pijaca je ovde, a sir je svež.',
      replyEn: 'Good morning! The market is here, and the cheese is fresh.'
    }]
  }, {
    speaker: 'Prodavac (Vendor)',
    lineLat: 'Hoćete li još nešto uz sir — jabuke ili paradajz?',
    lineEn: 'Do you want anything else with the cheese — apples or tomatoes?',
    choices: [{
      id: 'm3',
      lat: 'Dve jabuke i malo svežeg hleba, molim.',
      en: 'Two apples and a little fresh bread, please.',
      feedback: 'Malo + genitive (svežeg hleba) expresses "a little fresh bread".',
      replyLat: 'Evo, stavljam sve u kesu. Da li vam treba još nešto?',
      replyEn: 'Here you go, putting everything in a bag. Do you need anything else?'
    }, {
      id: 'm4',
      lat: 'Ne razumem, gde je tramvaj?',
      en: 'I do not understand, where is the tram?',
      feedback: 'You are ordering items from the vendor.',
      replyLat: 'Tramvaj je blizu, a evo i vašeg sira i voća.',
      replyEn: 'The tram is nearby, and here is your cheese and fruit.'
    }]
  }, {
    speaker: 'Prodavac (Vendor)',
    lineLat: 'Imamo i domaći ajvar i slatke jagode — da li da dodam?',
    lineEn: 'We also have homemade ajvar and sweet strawberries — should I add some?',
    choices: [{
      id: 'm7',
      lat: 'Da, molim vas, jednu teglu ajvara i jagode.',
      en: 'Yes, please, one jar of ajvar and strawberries.',
      feedback: 'Jednu teglu uses feminine accusative after "one".',
      replyLat: 'Odlično! Sve je lepo spakovano.',
      replyEn: 'Great! Everything is packed nicely.'
    }, {
      id: 'm8',
      lat: 'Ne, hvala, to je dovoljno za danas.',
      en: 'No, thanks, that is enough for today.',
      feedback: 'Dovoljno ("enough") is a clean, polite way to stop adding items.',
      replyLat: 'Važi, nema problema! Evo ukupne cene.',
      replyEn: 'Sure, no problem! Here is the total price.'
    }]
  }, {
    speaker: 'Prodavac (Vendor)',
    lineLat: 'Da li plaćate kešom ili karticom?',
    lineEn: 'Are you paying with cash or by card?',
    choices: [{
      id: 'm5',
      lat: 'Platiću kešom. Hvala lepo!',
      en: 'I will pay with cash. Thanks and have a nice day!',
      feedback: 'Perfective platiću ("I will pay") is the natural Serbian choice for a single payment.',
      replyLat: 'Hvala vama! Prijatan dan i svako dobro.',
      replyEn: 'Thank you! Have a nice day and all the best.'
    }, {
      id: 'm6',
      lat: 'Imam rezervaciju za sobu.',
      en: 'I have a reservation for a room.',
      feedback: 'Reservations are for hotels rather than market stalls.',
      replyLat: 'Nema problema, evo računa i prijatan dan!',
      replyEn: 'No problem — here is the receipt. Have a nice day!'
    }]
  }, {
    speaker: 'Prodavac (Vendor)',
    lineLat: 'Evo vašeg kusura i računa. Treba li vam pomoć do izlaza?',
    lineEn: 'Here is your change and receipt. Do you need help to the exit?',
    choices: [{
      id: 'm9',
      lat: 'Nema potrebe, hvala lepo! Prijatan dan.',
      en: 'No need, thank you kindly! Have a nice day.',
      feedback: 'Polite, concise, and natural when departing a market stall.',
      replyLat: 'Doviđenja i dođite nam opet!',
      replyEn: 'Goodbye and come visit us again!'
    }, {
      id: 'm10',
      lat: 'Skrenite levo pa pravo.',
      en: 'Turn left then straight ahead.',
      feedback: 'Those are street directions rather than thanking the vendor.',
      replyLat: 'Doviđenja i prijatan dan!',
      replyEn: 'Goodbye and have a nice day!'
    }]
  }]
}, {
  id: 'station-tickets',
  titleSr: "Železnička i autobuska stanica u Beogradu",
  settingSr: "Glavna stanica",
  summarySr: "Raspitajte se o peronu i vremenu polaska, kupite kartu, proverite kašnjenje i pronađite svoje mesto.",
  title: 'Train & Bus Station in Belgrade',
  setting: 'Glavna stanica',
  badge: '🚆 Travel',
  xpReward: 20,
  summary: 'Ask about platform and departure time, buy a ticket, check delays, and find your seat.',
  turns: [{
    speaker: 'Blagajnik (Ticket Agent)',
    lineLat: 'Dobar dan! Izvolite, dokle putujete danas?',
    lineEn: 'Good day! Here you are, how far / where are you traveling today?',
    choices: [{
      id: 't1',
      lat: 'Dobar dan! Jednu kartu za voz, molim.',
      en: 'Good day! One train ticket, please.',
      feedback: 'Karta is feminine, so jednu kartu is grammatically exact.',
      replyLat: 'Polazak je uskoro. Da li želite kartu u jednom smeru?',
      replyEn: 'Departure is soon. Do you want a one-way ticket?'
    }, {
      id: 't2',
      lat: 'Dobro jutro, kolač i kafu, molim.',
      en: 'Good morning, cake and coffee, please.',
      feedback: 'You are at the ticket window rather than a café.',
      replyLat: 'Kafić je preko puta, a ovde izdajemo karte.',
      replyEn: 'The café is across the way, and we issue tickets here.'
    }]
  }, {
    speaker: 'Blagajnik (Ticket Agent)',
    lineLat: 'U koliko sati želite da krenete i da li imate prtljag?',
    lineEn: 'At what time do you want to leave and do you have luggage?',
    choices: [{
      id: 't3',
      lat: 'Želim da krenem sada i imam jedan kofer.',
      en: 'I want to leave now and I have one suitcase.',
      feedback: 'Sada ("now") and jedan kofer ("one suitcase") clearly answer both parts.',
      replyLat: 'U redu, karta je spremna. Peron je broj dva.',
      replyEn: 'All right, the ticket is ready. The platform is number two.'
    }, {
      id: 't4',
      lat: 'Sunčano je i toplo danas.',
      en: 'It is sunny and warm today.',
      feedback: 'Weather chat is friendly, but the agent asked when you are leaving.',
      replyLat: 'Tačno, lep dan za put! Karta je na peronu dva.',
      replyEn: 'True, a nice day for a trip! The ticket is at platform two.'
    }]
  }, {
    speaker: 'Blagajnik (Ticket Agent)',
    lineLat: 'Da li vam treba još neka informacija pre polaska?',
    lineEn: 'Do you need any other information before departure?',
    choices: [{
      id: 't5',
      lat: 'Kada stiže voz i da li ima kašnjenja?',
      en: 'When does the train arrive and is there any delay?',
      feedback: 'Kada stiže ("when does it arrive") is super practical at stations.',
      replyLat: 'Voz stiže na vreme. Srećan put!',
      replyEn: 'The train arrives on time. Have a safe trip!'
    }, {
      id: 't6',
      lat: 'Odlično se osećam, hvala.',
      en: 'I feel great, thanks.',
      feedback: 'Good to hear, though asking about arrival or seats fits travel best.',
      replyLat: 'Super! Sve je spremno za vaš put.',
      replyEn: 'Great! Everything is ready for your trip.'
    }]
  }, {
    speaker: 'Blagajnik (Ticket Agent)',
    lineLat: 'Evo karte i računa. Želite li da platite karticom?',
    lineEn: 'Here is your ticket and receipt. Do you want to pay by card?',
    choices: [{
      id: 't7',
      lat: 'Da, može karticom. Hvala lepo i srećan put!',
      en: 'Yes, by card. Thank you kindly, and have a safe trip!',
      feedback: 'Može karticom + Srećan put wraps up station check-out smoothly.',
      replyLat: 'Nema na čemu! Srećan put i vidimo se opet.',
      replyEn: 'You are welcome! Have a safe trip, and see you again.'
    }, {
      id: 't8',
      lat: 'Ne volim gužvu u bioskopu.',
      en: 'I do not like crowds in the cinema.',
      feedback: 'You are paying for your train ticket at the station.',
      replyLat: 'Razumem! Evo karte i srećan put.',
      replyEn: 'Understood! Here is the ticket — have a safe trip!'
    }]
  }]
}, {
  id: 'pharmacy-wellness',
  titleSr: "U apoteci na Vračaru",
  settingSr: "Apoteka",
  summarySr: "Opišite blage simptome, pitajte za lek ili čaj, proverite dozu i zahvalite.",
  title: 'At the Pharmacy in Vračar',
  setting: 'Apoteka',
  badge: '🩺 Health',
  xpReward: 20,
  summary: 'Describe mild symptoms, ask for medicine or tea, check dosage, and say thanks.',
  turns: [{
    speaker: 'Farmaceut (Pharmacist)',
    lineLat: 'Dobar dan! Kako mogu da vam pomognem danas?',
    lineEn: 'Good day! How can I help you today?',
    choices: [{
      id: 'p1',
      lat: 'Dobar dan. Boli me glava i malo sam umoran.',
      en: 'Good day. My head hurts and I am a little tired.',
      feedback: 'Boli me glava ("my head hurts") is the standard way to express a headache.',
      replyLat: 'Razumem. Imate li temperaturu ili kašalj?',
      replyEn: 'I understand. Do you have a fever or a cough?'
    }, {
      id: 'p2',
      lat: 'Jedan sto za dvoje, molim.',
      en: 'One table for two, please.',
      feedback: 'That is for a restaurant rather than a pharmacy.',
      replyLat: 'Ovo je apoteka, ali ću vam rado pomoći oko zdravlja.',
      replyEn: 'This is a pharmacy, but I am glad to help with your health.'
    }]
  }, {
    speaker: 'Farmaceut (Pharmacist)',
    lineLat: 'Preporučujem biljni čaj, dovoljno vode i odmor.',
    lineEn: 'I recommend herbal tea, plenty of water, and rest.',
    choices: [{
      id: 'p3',
      lat: 'Hvala na savetu. Da li mi treba recept za ovo?',
      en: 'Thanks for the advice. Do I need a prescription for this?',
      feedback: 'Da li mi treba ("do I need") is clear and polite.',
      replyLat: 'Ne treba recept. Popijte čaj i odmorite se.',
      replyEn: 'No prescription needed. Drink tea and get some rest.'
    }, {
      id: 'p4',
      lat: 'Idemo u bioskop večeras.',
      en: 'Let us go to the cinema tonight.',
      feedback: 'Resting at home is better when you are tired and have a headache.',
      replyLat: 'Bolje se odmorite večeras, pa sutra u bioskop!',
      replyEn: 'Better rest tonight, then to the cinema tomorrow!'
    }]
  }, {
    speaker: 'Farmaceut (Pharmacist)',
    lineLat: 'Evo čaja i uputstva. Kako se sada osećate?',
    lineEn: 'Here is the tea and instructions. How do you feel now?',
    choices: [{
      id: 'p5',
      lat: 'Već mi je malo lakše. Hvala lepo i doviđenja!',
      en: 'I already feel a little better. Thank you kindly and goodbye!',
      feedback: 'Polite and natural closing when leaving a pharmacy.',
      replyLat: 'Brz oporavak i čuvajte se!',
      replyEn: 'Get well soon and take care!'
    }, {
      id: 'p6',
      lat: 'Koliko košta jedna karta za voz?',
      en: 'How much does one train ticket cost?',
      feedback: 'Train tickets are sold at the station rather than the pharmacy.',
      replyLat: 'Za voz pitajte na stanici, a vama želim brz oporavak!',
      replyEn: 'Ask at the station for the train, and I wish you a fast recovery!'
    }]
  }]
}, {
  id: 'novi-sad-arrival',
  titleSr: "Dolazak u Novi Sad",
  settingSr: "Autobuska stanica Novi Sad",
  summarySr: "Nađite put do Petrovaradinske tvrđave, izaberite autobus ili šetnju preko mosta i otključajte četiri različita završetka.",
  title: 'Arriving in Novi Sad',
  setting: 'Novi Sad Bus Station',
  badge: '🚌 Travel',
  xpReward: 20,
  summary: 'Find your way to Petrovaradin Fortress, choose the bus or a bridge walk, and unlock four different endings.',
  turns: [{
    id: 'ns0',
    speaker: 'Prodavac karata (Ticket seller)',
    lineLat: 'Dobar dan! Kako mogu da vam pomognem?',
    lineEn: 'Good day! How can I help you?',
    choices: [{
      id: 'ns-a',
      lat: 'Dobar dan! Kako da stignem do Petrovaradinske tvrđave?',
      en: 'Good day! How do I get to Petrovaradin Fortress?',
      feedback: 'Kako da stignem do + genitive is the natural pattern for asking directions.',
      next: 'ns1'
    }, {
      id: 'ns-b',
      lat: 'Izvinite, gde je najbliži kafić?',
      en: 'Excuse me, where is the nearest café?',
      feedback: 'Izvinite is the polite "excuse me"; gde je + nominative works for location.',
      next: 'ns-cafe'
    }, {
      id: 'ns-c',
      lat: 'Jednu kartu do Beograda, molim.',
      en: 'One ticket to Belgrade, please.',
      feedback: 'Kartu do + genitive names the destination — but you have only just arrived!',
      next: 'ns-beograd'
    }]
  }, {
    id: 'ns1',
    speaker: 'Prodavac karata (Ticket seller)',
    lineLat: 'Tvrđava je preko Dunava. Možete autobusom broj četiri ili peške preko mosta.',
    lineEn: 'The fortress is across the Danube. You can take bus number four or walk across the bridge.',
    choices: [{
      id: 'ns-d',
      lat: 'Koliko košta karta za autobus?',
      en: 'How much is the bus ticket?',
      feedback: 'Karta za + accusative is the standard ticket pattern.',
      next: 'ns2'
    }, {
      id: 'ns-e',
      lat: 'Hvala, radije ću peške. Koliko traje šetnja?',
      en: 'Thanks, I would rather walk. How long does the walk take?',
      feedback: 'Radije ću + infinitive expresses a preference; traje asks about duration.',
      next: 'ns3'
    }, {
      id: 'ns-f',
      lat: 'Da li je most daleko odavde?',
      en: 'Is the bridge far from here?',
      feedback: 'Daleko od + genitive (odavde) is correct.',
      next: 'ns3'
    }]
  }, {
    id: 'ns2',
    speaker: 'Prodavac karata (Ticket seller)',
    lineLat: 'Devedeset dinara. Stanica je ispred zgrade.',
    lineEn: 'Ninety dinars. The stop is in front of the building.',
    choices: [{
      id: 'ns-g',
      lat: 'Hvala! Gde mogu da kupim kartu?',
      en: 'Thanks! Where can I buy a ticket?',
      feedback: 'Gde mogu da + present tense is the everyday pattern for "where can I...".',
      next: 'ns2b'
    }, {
      id: 'ns-h',
      lat: 'U redu, idem peške. Hvala na pomoći!',
      en: 'All right, I will walk. Thanks for the help!',
      feedback: 'Hvala na + locative (pomoći) is the natural way to thank someone for help.',
      next: 'ns-walk'
    }, {
      id: 'ns-i',
      lat: 'Može li karta karticom?',
      en: 'Can the ticket be paid by card?',
      feedback: 'Karticom is instrumental of means — "by card".',
      next: 'ns2b'
    }]
  }, {
    id: 'ns2b',
    speaker: 'Prodavac karata (Ticket seller)',
    lineLat: 'Kartu kupujete kod vozača, a kartica radi u trafici preko puta.',
    lineEn: 'You buy the ticket from the driver, and cards work at the kiosk across the street.',
    choices: [{
      id: 'ns-j',
      lat: 'Odlično, hvala vam puno!',
      en: 'Great, thank you very much!',
      feedback: 'Hvala vam is the polite form; puno adds warmth.',
      next: 'ns4'
    }, {
      id: 'ns-k',
      lat: 'A da li autobus ide do tvrđave?',
      en: 'And does the bus go to the fortress?',
      feedback: 'Da li opens a yes/no question; ide do + genitive marks the destination.',
      next: 'ns4'
    }]
  }, {
    id: 'ns3',
    speaker: 'Prodavac karata (Ticket seller)',
    lineLat: 'Peške je oko dvadeset minuta. Idite pravo do mosta, pa skrenite levo.',
    lineEn: 'On foot it is about twenty minutes. Go straight to the bridge, then turn left.',
    choices: [{
      id: 'ns-l',
      lat: 'Hvala! A šta ima da se vidi na tvrđavi?',
      en: 'Thanks! And what is there to see at the fortress?',
      feedback: 'Šta ima da se vidi is a natural spoken way to ask what there is to see.',
      next: 'ns5'
    }, {
      id: 'ns-m',
      lat: 'Hvala, krećem odmah.',
      en: 'Thanks, I am leaving right away.',
      feedback: 'Krećem is the present tense used for a near-future action.',
      next: 'ns-walk'
    }]
  }, {
    id: 'ns4',
    speaker: 'Vozač autobusa (Bus driver)',
    lineLat: 'Karta, molim. Gde idete?',
    lineEn: 'Ticket, please. Where are you going?',
    choices: [{
      id: 'ns-n',
      lat: 'Do Petrovaradina, molim. Koliko košta?',
      en: 'To Petrovaradin, please. How much does it cost?',
      feedback: 'Do + genitive names the destination; koliko košta asks the price.',
      next: 'ns6'
    }, {
      id: 'ns-o',
      lat: 'Izvinite, da li ovaj autobus ide do tvrđave?',
      en: 'Excuse me, does this bus go to the fortress?',
      feedback: 'Ovaj autobus is masculine nominative; ide do + genitive is correct.',
      next: 'ns6'
    }]
  }, {
    id: 'ns5',
    speaker: 'Prodavac karata (Ticket seller)',
    lineLat: 'Sat-kula na tvrđavi, muzej i predivan pogled na Dunav. Obavezno probajte kolače u obližnjem kafiću!',
    lineEn: 'The clock tower on the fortress, the museum and a beautiful view of the Danube. Be sure to try the cakes in the nearby café!',
    choices: [{
      id: 'ns-p',
      lat: 'Zvuči savršeno. Hvala vam!',
      en: 'Sounds perfect. Thank you!',
      feedback: 'Zvuči savršeno is a natural reaction to a suggestion.',
      next: 'ns-fortress'
    }, {
      id: 'ns-q',
      lat: 'A gde je taj kafić?',
      en: 'And where is that café?',
      feedback: 'Taj kafić is masculine nominative singular; gde je asks for its location.',
      next: 'ns-cafe-end'
    }]
  }, {
    id: 'ns6',
    speaker: 'Vozač autobusa (Bus driver)',
    lineLat: 'Da, idemo do tvrđave. Karta je sto dinara.',
    lineEn: 'Yes, we are going to the fortress. The ticket is one hundred dinars.',
    choices: [{
      id: 'ns-r',
      lat: 'Izvolite. Mogu li da sednem ovde?',
      en: 'Here you are. May I sit here?',
      feedback: 'Mogu li da + present is the polite pattern for asking permission.',
      next: 'ns7'
    }, {
      id: 'ns-s',
      lat: 'Hvala, ali nemam sitno. Može li karticom?',
      en: 'Thanks, but I do not have change. Can I pay by card?',
      feedback: 'Nemam sitno is a common phrase; karticom is instrumental of means.',
      next: 'ns7'
    }]
  }, {
    id: 'ns7',
    speaker: 'Vozač autobusa (Bus driver)',
    lineLat: 'Naravno. Sedite slobodno. Sledeća stanica je tvrđava.',
    lineEn: 'Of course. Sit wherever you like. The next stop is the fortress.',
    choices: [{
      id: 'ns-t',
      lat: 'Hvala! Jedva čekam da vidim sat-kulu.',
      en: 'Thanks! I can hardly wait to see the clock tower.',
      feedback: 'Jedva čekam da + present is the natural way to say "I can hardly wait".',
      next: 'ns-fortress'
    }, {
      id: 'ns-u',
      lat: 'A da li ima kafić blizu stanice?',
      en: 'And is there a café near the stop?',
      feedback: 'Ima + noun is the everyday existential pattern: "Ima kafić blizu stanice" means "there is a café near the stop".',
      next: 'ns-cafe-end'
    }]
  }, {
    id: 'ns-cafe',
    speaker: 'Prodavac karata (Ticket seller)',
    lineLat: 'Najbliži kafić je odmah pored stanice. Tamo prave i najbolji burek u gradu!',
    lineEn: 'The nearest café is right next to the station. They also have the best burek in town!',
    choices: [{
      id: 'ns-v',
      lat: 'Hvala, prvo ću na kafu.',
      en: 'Thanks, I will have coffee first.',
      feedback: 'Prvo ću na kafu uses the future clitic with an accusative destination.',
      next: 'ns-cafe-end'
    }, {
      id: 'ns-w',
      lat: 'A ipak, hajde prvo do tvrđave.',
      en: 'Still, let us go to the fortress first.',
      feedback: 'Hajde + da/imperative is a friendly way to suggest a plan.',
      next: 'ns1'
    }]
  }, {
    id: 'ns-fortress',
    speaker: 'Ti (You)',
    lineLat: 'Stigao sam na tvrđavu baš na zalazak sunca. Pogled je bio neverovatan!',
    lineEn: 'I arrived at the fortress right at sunset. The view was incredible!',
    ending: {
      id: 'fortress',
      title: 'Savršen dan na tvrđavi (A perfect day at the fortress)',
      lat: 'Sunce je zalazilo iza Dunava, a ti si znao da je dan bio savršen.',
      en: 'The sun was setting behind the Danube, and you knew the day had been perfect.',
      tone: 'good'
    }
  }, {
    id: 'ns-walk',
    speaker: 'Ti (You)',
    lineLat: 'Šetnja preko mosta bila je lepa, ali sam se umorio. Sledeći put idem autobusom!',
    lineEn: 'The walk across the bridge was lovely, but I got tired. Next time I am taking the bus!',
    ending: {
      id: 'walk',
      title: 'Umoran, ali zadovoljan (Tired but happy)',
      lat: 'Šetnja je bila duga, ali pogled sa mosta je vredeo svakog koraka.',
      en: 'The walk was long, but the view from the bridge was worth every step.',
      tone: 'ok'
    }
  }, {
    id: 'ns-cafe-end',
    speaker: 'Ti (You)',
    lineLat: 'Na kraju sam ceo dan proveo u kafiću pored Dunava. Nije loše!',
    lineEn: 'In the end I spent the whole day in a café by the Danube. Not bad!',
    ending: {
      id: 'cafe',
      title: 'Kafa umesto tvrđave (Coffee instead of the fortress)',
      lat: 'Tvrđava može da čeka — kafa i kolač ne mogu.',
      en: 'The fortress can wait — coffee and cake cannot.',
      tone: 'ok'
    }
  }, {
    id: 'ns-beograd',
    speaker: 'Ti (You)',
    lineLat: 'Ipak sam se vratio u Beograd. Novi Sad može da sačeka do sledećeg vikenda.',
    lineEn: 'I went back to Belgrade after all. Novi Sad can wait until next weekend.',
    ending: {
      id: 'beograd',
      title: 'Povratak u Beograd (Back to Belgrade)',
      lat: 'Nekad je najbolja avantura ona koju odložiš za sledeći put.',
      en: 'Sometimes the best adventure is the one you postpone for next time.',
      tone: 'ok'
    }
  }]
}, {
  id: 'doctor-visit',
  titleSr: "Kod lekara",
  settingSr: "Dom zdravlja Vračar",
  summarySr: "Opišite simptome, raspitajte se o leku i odlučite koliko vam odmora treba. Čeka vas šest završetaka.",
  title: 'At the Doctor\'s Office',
  setting: 'Dom zdravlja Vračar',
  badge: '🩺 Health',
  xpReward: 20,
  summary: 'Describe your symptoms, ask about the medicine and decide how much rest you really need. Six endings await.',
  turns: [{
    id: 'ds0',
    speaker: 'Doktorka (Doctor)',
    lineLat: 'Dobar dan! Izvolite, sedite. Šta vas muči?',
    lineEn: 'Good day! Please, sit down. What is troubling you?',
    choices: [{
      id: 'ds-a',
      lat: 'Dobar dan, doktore. Boli me grlo i imam temperaturu.',
      en: 'Good day, doctor. My throat hurts and I have a fever.',
      feedback: 'Boli me + nominative names the body part; imam temperaturu uses the accusative.',
      next: 'ds1'
    }, {
      id: 'ds-b',
      lat: 'Dobar dan. Samo sam došao da vas pozdravim.',
      en: 'Good day. I just came to say hello.',
      feedback: 'Samo sam došao is natural, but a doctor\'s office is an unusual place for a social call.',
      next: 'ds-hello'
    }, {
      id: 'ds-c',
      lat: 'Imam zakazano u jedan. Da li sam dobro došao?',
      en: 'I have an appointment at one. Have I come to the right place?',
      feedback: 'Zakazano u + accusative time is correct; dobro došao is the standard welcome phrase.',
      next: 'ds6'
    }]
  }, {
    id: 'ds6',
    speaker: 'Medicinska sestra (Nurse)',
    lineLat: 'Da, vaše ime je na spisku. Recite mi ukratko šta vas muči.',
    lineEn: 'Yes, your name is on the list. Tell me briefly what is troubling you.',
    choices: [{
      id: 'ds-d',
      lat: 'Boli me grlo i imam temperaturu.',
      en: 'My throat hurts and I have a fever.',
      feedback: 'A clear, compact symptom description — exactly what the nurse needs.',
      next: 'ds1'
    }, {
      id: 'ds-e',
      lat: 'Samo sam došao na kontrolu.',
      en: 'I just came for a check-up.',
      feedback: 'Na kontrolu is the standard phrase for a follow-up or check-up visit.',
      next: 'ds-checkup'
    }]
  }, {
    id: 'ds1',
    speaker: 'Doktorka (Doctor)',
    lineLat: 'Koliko dugo imate temperaturu? Kašljete li?',
    lineEn: 'How long have you had a fever? Are you coughing?',
    choices: [{
      id: 'ds-f',
      lat: 'Imam je od juče uveče i malo kašljem.',
      en: 'I have had it since last night and I am coughing a little.',
      feedback: 'Od + genitive marks the starting point; kašljem is the first-person present.',
      next: 'ds2'
    }, {
      id: 'ds-g',
      lat: 'Ne kašljem, ali me boli glava.',
      en: 'I am not coughing, but my head hurts.',
      feedback: 'Ne negates the verb directly; boli me glava is the standard pain pattern.',
      next: 'ds2'
    }, {
      id: 'ds-h',
      lat: 'Ne znam tačno. Mislim da je od prekjuče.',
      en: 'I do not know exactly. I think it has been since the day before yesterday.',
      feedback: 'Mislim da + present is a natural way to express uncertainty.',
      next: 'ds2'
    }]
  }, {
    id: 'ds2',
    speaker: 'Doktorka (Doctor)',
    lineLat: 'Otvorite usta, molim. Da, grlo je crveno. Treba da uzmete sirup i da pijete puno tečnosti.',
    lineEn: 'Open your mouth, please. Yes, your throat is red. You should take syrup and drink plenty of fluids.',
    choices: [{
      id: 'ds-i',
      lat: 'Hvala. Koliko puta dnevno da uzimam sirup?',
      en: 'Thank you. How many times a day should I take the syrup?',
      feedback: 'Koliko puta dnevno asks frequency; da + present follows koliko puta.',
      next: 'ds3'
    }, {
      id: 'ds-j',
      lat: 'A mogu li da idem na posao sutra?',
      en: 'And can I go to work tomorrow?',
      feedback: 'Mogu li da + present asks permission or possibility.',
      next: 'ds4'
    }, {
      id: 'ds-k',
      lat: 'Razumem. Hvala vam, doktorko.',
      en: 'I understand. Thank you, doctor.',
      feedback: 'Doktorko is the feminine vocative — a nice detail when addressing a female doctor.',
      next: 'ds-home'
    }]
  }, {
    id: 'ds3',
    speaker: 'Doktorka (Doctor)',
    lineLat: 'Tri puta dnevno, posle jela. Ako temperatura poraste, javite se ponovo.',
    lineEn: 'Three times a day, after meals. If your fever goes up, come back.',
    choices: [{
      id: 'ds-l',
      lat: 'Jasno. A smem li da pijem kafu?',
      en: 'Clear. And may I drink coffee?',
      feedback: 'Smem li is the natural question for asking permission.',
      next: 'ds5'
    }, {
      id: 'ds-m',
      lat: 'Hvala! Idem odmah u apoteku.',
      en: 'Thanks! I am going to the pharmacy right away.',
      feedback: 'Idem u + accusative marks motion toward a place.',
      next: 'ds-pharmacy'
    }]
  }, {
    id: 'ds4',
    speaker: 'Doktorka (Doctor)',
    lineLat: 'Bolje ostanite kod kuće još dva dana. Odmor je najbolji lek.',
    lineEn: 'You had better stay home for two more days. Rest is the best medicine.',
    choices: [{
      id: 'ds-n',
      lat: 'U redu, poslušaću vas. Hvala.',
      en: 'All right, I will listen to you. Thanks.',
      feedback: 'Poslušaću vas is the future tense with the short dative pronoun vas.',
      next: 'ds-home'
    }, {
      id: 'ds-o',
      lat: 'A ako mi bude bolje sutra ujutru?',
      en: 'And if I feel better tomorrow morning?',
      feedback: 'Ako + present (bude) is the normal future-condition pattern.',
      next: 'ds5'
    }]
  }, {
    id: 'ds5',
    speaker: 'Doktorka (Doctor)',
    lineLat: 'Ako vam bude bolje, možete na kratko napolje, ali bez velikog napora.',
    lineEn: 'If you feel better, you can go out briefly, but without much exertion.',
    choices: [{
      id: 'ds-p',
      lat: 'Hvala na savetu. Doviđenja!',
      en: 'Thanks for the advice. Goodbye!',
      feedback: 'Hvala na + locative (savetu) is the correct thank-you pattern.',
      next: 'ds-recovered'
    }, {
      id: 'ds-q',
      lat: 'Hvala. A smem li kafu?',
      en: 'Thanks. And is coffee allowed?',
      feedback: 'Smem li kafu is a short, natural spoken question about permission.',
      next: 'ds-coffee'
    }]
  }, {
    id: 'ds-hello',
    speaker: 'Doktorka (Doctor)',
    lineLat: 'Pa... drago mi je da ste zdravi, ali ovo je ordinacija. Sledeći put zakažite.',
    lineEn: 'Well... I am glad you are healthy, but this is a clinic. Next time, make an appointment.',
    ending: {
      id: 'hello',
      title: 'Kratka poseta (A short visit)',
      lat: 'Poseta je bila kratka: jedno "zdravo" i vrata.',
      en: 'The visit was short: one hello and the door.',
      tone: 'ok'
    }
  }, {
    id: 'ds-checkup',
    speaker: 'Doktorka (Doctor)',
    lineLat: 'Kontrola je prošla bez problema i doktorka je bila zadovoljna.',
    lineEn: 'The check-up went smoothly and the doctor was satisfied.',
    ending: {
      id: 'checkup',
      title: 'Sve je u redu (Everything is fine)',
      lat: 'Kontrola je prošla bez problema — sve je bilo u najboljem redu.',
      en: 'The check-up went without a problem — everything was in the best order.',
      tone: 'good'
    }
  }, {
    id: 'ds-home',
    speaker: 'Ti (You)',
    lineLat: 'Dva dana odmora, sna i čaja — i temperatura je pala.',
    lineEn: 'Two days of rest, sleep and tea — and the fever went down.',
    ending: {
      id: 'home',
      title: 'Odmor pobeđuje (Rest wins)',
      lat: 'Dva dana odmora, sna i čaja — i temperatura je pala.',
      en: 'Two days of rest, sleep and tea — and the fever went down.',
      tone: 'good'
    }
  }, {
    id: 'ds-pharmacy',
    speaker: 'Ti (You)',
    lineLat: 'Sirup je radio svoje, a već uveče bilo ti je bolje.',
    lineEn: 'The syrup did its job, and by the evening you already felt better.',
    ending: {
      id: 'pharmacy',
      title: 'Brz oporavak (A quick recovery)',
      lat: 'Sirup je radio svoje, a već uveče bilo ti je bolje.',
      en: 'The syrup did its job, and by the evening you already felt better.',
      tone: 'good'
    }
  }, {
    id: 'ds-recovered',
    speaker: 'Ti (You)',
    lineLat: 'Dva dana kasnije, temperatura je nestala i snaga se vratila.',
    lineEn: 'Two days later, the fever was gone and your strength had returned.',
    ending: {
      id: 'recovered',
      title: 'Kao nov (As good as new)',
      lat: 'Savet, odmor i čaj — za dva dana sve je bilo kao novo.',
      en: 'Advice, rest and tea — in two days everything felt as good as new.',
      tone: 'good'
    }
  }, {
    id: 'ds-coffee',
    speaker: 'Doktorka (Doctor)',
    lineLat: 'Jedna kafa vam neće naškoditi, ali ne više od toga!',
    lineEn: 'One coffee will not harm you, but no more than that!',
    ending: {
      id: 'coffee',
      title: 'Jedna kafa, ništa više (One coffee, nothing more)',
      lat: 'Dogovoreno — jedna kafa posle ručka i ništa više.',
      en: 'Agreed — one coffee after lunch and nothing more.',
      tone: 'ok'
    }
  }]
}, {
  id: 'zlatibor-weekend',
  titleSr: "Vikend na Zlatiboru",
  settingSr: "Planina Zlatibor",
  summarySr: "Isplanirajte planinski vikend s prijateljem: izaberite prirodu, hranu ili bicikle i vidite kuda vas vodi koji put.",
  title: 'Weekend on Zlatibor',
  setting: 'Zlatibor Mountain',
  badge: '🏔 Nature',
  xpReward: 20,
  summary: 'Plan a mountain weekend with a friend: choose nature, food or bikes, then see where each path takes you.',
  turns: [{
    id: 'zl0',
    speaker: 'Prijateljica (Friend)',
    lineLat: 'Stigli smo na Zlatibor! Šta prvo hoćeš da radimo?',
    lineEn: 'We have arrived in Zlatibor! What do you want to do first?',
    choices: [{
      id: 'zl-a',
      lat: 'Hajde prvo da se prošetamo po prirodi.',
      en: 'Let us first take a walk in nature.',
      feedback: 'Hajde da + present is the friendly way to propose a shared plan.',
      next: 'zl-nature'
    }, {
      id: 'zl-b',
      lat: 'Idemo na kafu i da probamo domaće kolače.',
      en: 'Let us go for coffee and try homemade cakes.',
      feedback: 'Idemo na + accusative is a natural way to suggest an outing.',
      next: 'zl-food'
    }, {
      id: 'zl-c',
      lat: 'Hajde da iznajmimo bicikle i obiđemo jezero.',
      en: 'Let us rent bikes and go around the lake.',
      feedback: 'Iznajmimo and obiđemo are first-person plural present forms used after hajde da.',
      next: 'zl-bikes'
    }]
  }, {
    id: 'zl-nature',
    speaker: 'Prijateljica (Friend)',
    lineLat: 'Odlično! Staza vodi kroz borovu šumu do vidikovca. Treba nam oko sat vremena.',
    lineEn: 'Great! The trail leads through the pine forest to the viewpoint. It will take us about an hour.',
    choices: [{
      id: 'zl-d',
      lat: 'Zvuči lepo. Ponesi vodu, molim te.',
      en: 'Sounds nice. Bring some water, please.',
      feedback: 'Ponesi is the informal singular imperative; molim te softens it.',
      next: 'zl-nature2'
    }, {
      id: 'zl-e',
      lat: 'Sat vremena? Možda ipak uzmemo žičaru.',
      en: 'An hour? Maybe we should take the cable car instead.',
      feedback: 'Možda + present is a soft suggestion; ipak signals a change of plan.',
      next: 'zl-cablecar'
    }]
  }, {
    id: 'zl-nature2',
    speaker: 'Prijateljica (Friend)',
    lineLat: 'Staza je strma na kraju. Da se malo odmorimo?',
    lineEn: 'The trail is steep at the end. Shall we rest a little?',
    choices: [{
      id: 'zl-f',
      lat: 'Da, hajde da sednemo na klupu. Pogled je prelep.',
      en: 'Yes, let us sit on the bench. The view is beautiful.',
      feedback: 'Sednemo is the first-person plural present after hajde da; na klupu is accusative.',
      next: 'zl-nature-end'
    }, {
      id: 'zl-g',
      lat: 'Ne, hajde da nastavimo. Još malo do vrha!',
      en: 'No, let us keep going. Just a little more to the top!',
      feedback: 'Nastavimo is the first-person plural present used for a shared decision.',
      next: 'zl-summit'
    }]
  }, {
    id: 'zl-cablecar',
    speaker: 'Prijateljica (Friend)',
    lineLat: 'Žičara ide do vrha za deset minuta. Karta je petsto dinara.',
    lineEn: 'The cable car goes to the top in ten minutes. A ticket is five hundred dinars.',
    choices: [{
      id: 'zl-h',
      lat: 'Uzimam dve karte. Idemo gore!',
      en: 'I will take two tickets. Let us go up!',
      feedback: 'Uzimam is the present tense used for an immediate decision.',
      next: 'zl-summit'
    }, {
      id: 'zl-i',
      lat: 'Petsto dinara? Hajde ipak peške, imamo vremena.',
      en: 'Five hundred dinars? Let us walk after all, we have time.',
      feedback: 'Peške is an adverb of manner; imamo vremena uses the genitive after imati.',
      next: 'zl-nature2'
    }]
  }, {
    id: 'zl-food',
    speaker: 'Prijateljica (Friend)',
    lineLat: 'Znam jednu malu pekaru gde prave najbolju pitu sa sirom.',
    lineEn: 'I know a little bakery where they make the best cheese pie.',
    choices: [{
      id: 'zl-j',
      lat: 'Savršeno! Uz kafu, molim.',
      en: 'Perfect! With coffee, please.',
      feedback: 'Uz + accusative (kafu) is the natural pattern for "along with".',
      next: 'zl-food2'
    }, {
      id: 'zl-k',
      lat: 'A ima li nešto bez mesa? Ja ne jedem meso.',
      en: 'And is there anything without meat? I do not eat meat.',
      feedback: 'Bez + genitive (mesa) is correct; ne jedem directly negates the verb.',
      next: 'zl-food2'
    }, {
      id: 'zl-l',
      lat: 'Pita sa sirom? To sam čekao ceo dan!',
      en: 'Cheese pie? That is what I have been waiting for all day!',
      feedback: 'Čekati takes the accusative object (to); ceo dan is an accusative time span.',
      next: 'zl-food2'
    }]
  }, {
    id: 'zl-food2',
    speaker: 'Prijateljica (Friend)',
    lineLat: 'Evo pite i kafe. Uživaj! Posle možemo do jezera.',
    lineEn: 'Here is the pie and coffee. Enjoy! Afterwards we can go to the lake.',
    choices: [{
      id: 'zl-m',
      lat: 'Hvala! Ovo je najukusnija pita koju sam probao.',
      en: 'Thanks! This is the tastiest pie I have ever tried.',
      feedback: 'Koju agrees with pita (feminine accusative) in the relative clause.',
      next: 'zl-food-end'
    }, {
      id: 'zl-n',
      lat: 'Hajde posle da iznajmimo čamac.',
      en: 'Let us rent a boat afterwards.',
      feedback: 'Posle can stand alone as "afterwards"; iznajmimo follows hajde da.',
      next: 'zl-lake'
    }]
  }, {
    id: 'zl-bikes',
    speaker: 'Prijateljica (Friend)',
    lineLat: 'Bicikle su deset evra za ceo dan. Staza oko jezera je dugačka osam kilometara.',
    lineEn: 'The bikes are ten euros for the whole day. The trail around the lake is eight kilometres long.',
    choices: [{
      id: 'zl-o',
      lat: 'Odlično, krećemo! Ali prvo proverimo kočnice.',
      en: 'Great, we are off! But first let us check the brakes.',
      feedback: 'Krećemo is present used for a near-future action; proverimo follows ali prvo.',
      next: 'zl-bikes2'
    }, {
      id: 'zl-p',
      lat: 'Osam kilometara? Možda je bolje da idemo peške.',
      en: 'Eight kilometres? Maybe it is better to walk.',
      feedback: 'Bolje je da + present is the standard "it is better to..." pattern.',
      next: 'zl-nature'
    }]
  }, {
    id: 'zl-bikes2',
    speaker: 'Prijateljica (Friend)',
    lineLat: 'Kočnice rade. Gledaj, evo i mesta za piknik pored vode!',
    lineEn: 'The brakes work. Look, there is even a picnic spot by the water!',
    choices: [{
      id: 'zl-q',
      lat: 'Hajde da stanemo i napravimo pauzu.',
      en: 'Let us stop and take a break.',
      feedback: 'Stanemo and napravimo are first-person plural present forms after hajde da.',
      next: 'zl-lake'
    }, {
      id: 'zl-r',
      lat: 'Ne, hajde da obiđemo ceo krug pre mraka.',
      en: 'No, let us do the whole loop before dark.',
      feedback: 'Pre + genitive (mraka) marks "before" a point in time.',
      next: 'zl-bikes-end'
    }]
  }, {
    id: 'zl-nature-end',
    speaker: 'Prijateljica (Friend)',
    lineLat: 'Ovo je bio najmirniji dan ove godine. Hvala ti za ovaj dan.',
    lineEn: 'This was the calmest day this year. Thank you for this day.',
    ending: {
      id: 'nature',
      title: 'Miran dan u prirodi (A calm day in nature)',
      lat: 'Sedeli ste na klupi, gledali zelene brežuljke i ćutali — na najlepši način.',
      en: 'You sat on the bench, watched the green hills and said nothing — in the most beautiful way.',
      tone: 'good'
    }
  }, {
    id: 'zl-summit',
    speaker: 'Ti (You)',
    lineLat: 'Stigli smo na vrh baš kad se otvorio pogled na celu planinu. Vredelo je!',
    lineEn: 'We reached the top just as the view of the whole mountain opened up. It was worth it!',
    ending: {
      id: 'summit',
      title: 'Vrh osvojen (The summit is conquered)',
      lat: 'Na vrhu je vetar bio jak, a pogled je bio vredan svakog koraka.',
      en: 'At the top the wind was strong, and the view was worth every step.',
      tone: 'good'
    }
  }, {
    id: 'zl-food-end',
    speaker: 'Ti (You)',
    lineLat: 'Pita, kafa i razgovor — savršen plan za kišno popodne.',
    lineEn: 'Pie, coffee and conversation — a perfect plan for a rainy afternoon.',
    ending: {
      id: 'food',
      title: 'Ukus vikenda (The taste of the weekend)',
      lat: 'Topla pita i miris kafe učinili su da vikend miriše na dom.',
      en: 'Warm pie and the smell of coffee made the weekend smell like home.',
      tone: 'good'
    }
  }, {
    id: 'zl-lake',
    speaker: 'Ti (You)',
    lineLat: 'Iznajmili smo čamac i veslali dok sunce nije zašlo.',
    lineEn: 'We rented a boat and rowed until the sun went down.',
    ending: {
      id: 'lake',
      title: 'Na vodi (On the water)',
      lat: 'Čamac je tiho klizio po jezeru, a dan se polako završavao.',
      en: 'The boat glided quietly across the lake, and the day slowly came to an end.',
      tone: 'good'
    }
  }, {
    id: 'zl-bikes-end',
    speaker: 'Ti (You)',
    lineLat: 'Stigli smo do kraja staze u poslednjem trenutku. Sutradan su me bolele noge, ali vredelo je.',
    lineEn: 'We reached the end of the trail at the last moment. The next day my legs hurt, but it was worth it.',
    ending: {
      id: 'bikes',
      title: 'Biciklom do kraja (By bike to the end)',
      lat: 'Osam kilometara, dva umorna para nogu i jedan nezaboravan dan.',
      en: 'Eight kilometres, two tired pairs of legs and one unforgettable day.',
      tone: 'ok'
    }
  }]
}];
