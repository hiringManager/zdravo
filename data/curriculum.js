/* ======================================================================
 * Curriculum builder: full A1-C2 units, lessons and exercises
 * File: data/curriculum.js
 * ====================================================================== */
function buildCurriculum() {
  const coreTopics = [{
    unitTitle: 'Greetings & Basics',
    subtitle: 'Say hello, introduce yourself, and master polite everyday phrases',
    badgeColor: 'emerald',
    lessons: [{
      title: 'Hello & Good Day',
      pairs: [['Dobar dan', 'Good afternoon / Good day', 'Dobar matches masculine singular nouns like dan ("day").'], ['Dobro jutro', 'Good morning', 'Jutro ("morning") is neuter, taking the -o ending: dobro jutro.'], ['Zdravo', 'Hi / Hello', 'Zdravo is a friendly everyday Serbian greeting and the name of this app.'], ['Dobro veče', 'Good evening', 'Dobro veče is the natural evening greeting in Serbian.'], ['Laku noć', 'Good night', 'Noć is feminine, taking feminine accusative laku noć.'], ['Ćao', 'Hi / Bye (informal)', 'Ćao is casual and friendly for saying hi or bye.']]
    }, {
      title: 'Please, Thanks & Manners',
      pairs: [['Hvala lepo', 'Thank you very much', 'Lepo adds warmth and politeness to hvala ("thank you").'], ['Nema na čemu', 'You are welcome / Don’t mention it', 'Uses locative čemu after na.'], ['Molim', 'Please / You’re welcome', 'Used both for polite requests ("please") and responses ("you’re welcome").'], ['Izvinite, gde je izlaz?', 'Excuse me, where is the exit?', 'Izvinite is polite/plural; izvini is informal singular.'], ['Doviđenja', 'Goodbye', 'Standard polite goodbye in everyday and formal settings.'], ['Izvini', 'Excuse me / Sorry (informal)', 'Informal singular imperative for saying sorry or excuse me.']]
    }, {
      title: 'Names & How Are You?',
      pairs: [['Kako si?', 'How are you? (informal)', 'Uses informal singular si ("you are").'], ['Dobro sam, hvala', 'I am fine, thank you', 'Clitic sam ("I am") sits in second position.'], ['Kako se zoveš?', 'What is your name? (informal)', 'Literally "How do you call yourself?" with reflexive se.'], ['Zovem se Marko.', 'My name is Marko.', 'Zovem se ("I call myself") introduces your name naturally.'], ['Drago mi je', 'Nice to meet you', 'Uses dative pronoun mi ("to me") with neuter drago.'], ['Da / Ne', 'Yes / No', 'Essential affirmative and negative answers.']]
    }]
  }, {
    unitTitle: 'At the Café',
    subtitle: 'Order coffee, water, pastries, and ask for the bill',
    badgeColor: 'amber',
    lessons: [{
      title: 'Ordering Coffee & Drinks',
      pairs: [['Jednu kafu, molim', 'One coffee, please', 'Feminine accusative: jednu kafu.'], ['Domaća kafa sa mlekom', 'Traditional Serbian coffee with milk', 'Sa + instrumental gives mlekom ("with milk").'], ['Voda i čaj', 'Water and tea', 'Conjunction i means "and".'], ['Bez šećera, molim.', 'Without sugar, please.', 'Preposition bez ("without") governs the genitive case: šećera.'], ['Kisela voda', 'Sparkling water', 'Common Serbian term for sparkling mineral water.'], ['Prijatno!', 'Enjoy your meal!', 'Standard wish before eating or drinking.']]
    }, {
      title: 'Pastries, Menu & Preferences',
      pairs: [['Mogu li dobiti meni?', 'Can I get the menu?', 'Mogu li + infinitive forms a polite question.'], ['Želim jedan kroasan', 'I want one croissant', 'Masculine inanimate nouns keep their base form in accusative.'], ['Kolač', 'Cake / Pastry', 'Sweet pastry or cake often paired with coffee.'], ['Ova kafa je veoma dobra.', 'This coffee is very good.', 'Veoma ("very") intensifies adjectives.'], ['Još jednu kafu', 'One more coffee', 'Još ("more / another") before a quantity.'], ['Izvolite', 'Here you are / Please go ahead', 'Polite offer when serving or inviting someone to order.']]
    }, {
      title: 'The Bill & Paying',
      pairs: [['Račun, molim', 'The bill / check, please', 'Račun means bill or receipt.'], ['Može li karticom?', 'Can we pay by card?', 'Instrumental karticom means "by card".'], ['Keš', 'Cash', 'Everyday word for cash payment.'], ['U redu je.', 'It is okay / All right.', 'Literally "it is in order".'], ['Koliko košta?', 'How much does it cost?', 'Koliko asks about price or amount.'], ['Hvala na svemu', 'Thank you for everything', 'Na + locative svemu ("for everything").']]
    }]
  }, {
    unitTitle: 'Getting Around',
    subtitle: 'Ask for directions, stations, tickets, and navigate city streets',
    badgeColor: 'sky',
    lessons: [{
      title: 'Where Is It?',
      pairs: [['Gde je stanica?', 'Where is the station?', 'Gde je + noun asks where something is.'], ['Gde je centar?', 'Where is the center?', 'Centar refers to the city center.'], ['Ulica', 'Street', 'Pronounced with "ts" for c in centar and ulica.'], ['Skrenite levo.', 'Turn left.', 'Skrenite is the polite/plural imperative to turn.'], ['Idite pravo', 'Go straight ahead', 'Idite is the polite/plural imperative of ići ("to go").'], ['Blizu odavde', 'Near here', 'Blizu means near or close by.']]
    }, {
      title: 'Buses, Trams & Tickets',
      pairs: [['Jedna karta za autobus', 'One ticket for the bus', 'Karta is feminine, so "one" is jedna.'], ['Tramvaj uskoro stiže', 'The tram arrives soon', 'Stiže means "arrives".'], ['Voz', 'Train', 'Masculine noun for train.'], ['Idem u hotel.', 'I am going to the hotel.', 'U + accusative marks movement toward a place.'], ['Koja je ovo linija?', 'Which line is this?', 'Feminine koja matches linija ("line").'], ['Stanite ovde, molim', 'Stop here, please', 'Ovde means "here" (static location).']]
    }, {
      title: 'Time, Help & Destination',
      pairs: [['Treba mi pomoć', 'I need help', 'Dative mi ("to me") with treba ("is needed").'], ['Kada počinje?', 'When does it start?', 'Kada means "when".'], ['Aerodrom', 'Airport', 'Masculine noun meaning "airport".'], ['Ne razumem.', 'I do not understand.', 'Ne precedes the conjugated verb razumem.'], ['Polako, molim', 'Slowly, please', 'Helpful phrase when asking someone to speak slower.'], ['Da li govorite engleski?', 'Do you speak English?', 'Da li introduces a yes/no question.']]
    }]
  }];
  const expansionTopics = [{
    unitTitle: 'Numbers & Counting',
    subtitle: 'Count from one to a hundred, prices, and quantities',
    lessons: [{
      title: 'Numbers 1–5',
      pairs: [['Jedan', 'One'], ['Dva', 'Two'], ['Tri', 'Three'], ['Četiri', 'Four'], ['Pet', 'Five']]
    }, {
      title: 'Numbers 6–10',
      pairs: [['Šest', 'Six'], ['Sedam', 'Seven'], ['Osam', 'Eight'], ['Devet', 'Nine'], ['Deset', 'Ten']]
    }, {
      title: 'Tens & Twenty',
      pairs: [['Dvadeset', 'Twenty'], ['Trideset', 'Thirty'], ['Četrdeset', 'Forty'], ['Pedeset', 'Fifty'], ['Sto', 'One hundred']]
    }, {
      title: 'How Many & Prices',
      pairs: [['Koliko košta ovo?', 'How much does this cost?'], ['Jedan evro', 'One euro'], ['Pet dinara', 'Five dinars'], ['Dva piva', 'Two beers'], ['Tri karte', 'Three tickets']]
    }, {
      title: 'First, Second & More',
      pairs: [['Prvi', 'First'], ['Drugi', 'Second'], ['Treći', 'Third'], ['Mnogo', 'A lot / Many'], ['Malo', 'A little / Few']]
    }, {
      title: 'Shopping Quantities',
      pairs: [['Jedan hleb', 'One loaf of bread'], ['Dve jabuke', 'Two apples'], ['Pet jaja', 'Five eggs'], ['Deset minuta', 'Ten minutes'], ['Dovoljno je', 'It is enough']]
    }]
  }, {
    unitTitle: 'Family & People',
    subtitle: 'Talk about family members, friends, and relationships',
    lessons: [{
      title: 'Immediate Family',
      pairs: [['Majka', 'Mother'], ['Otac', 'Father'], ['Brat', 'Brother'], ['Sestra', 'Sister'], ['Porodica', 'Family']]
    }, {
      title: 'Parents & Children',
      pairs: [['Roditelji', 'Parents'], ['Sin', 'Son'], ['Ćerka', 'Daughter'], ['Dete', 'Child'], ['Deca', 'Children']]
    }, {
      title: 'Grandparents & Relatives',
      pairs: [['Baka', 'Grandmother'], ['Deda', 'Grandfather'], ['Tetka', 'Aunt'], ['Ujak', 'Uncle (mother’s brother)'], ['Rođak', 'Cousin (male)']]
    }, {
      title: 'Friends & Neighbors',
      pairs: [['Prijatelj', 'Friend (male)'], ['Prijateljica', 'Friend (female)'], ['Komšija', 'Neighbor'], ['Kolega', 'Colleague'], ['Poznanik', 'Acquaintance']]
    }, {
      title: 'Describing People',
      pairs: [['Mlad', 'Young'], ['Star', 'Old'], ['Visok', 'Tall'], ['Ljubazan', 'Kind / Polite'], ['Pametan', 'Smart']]
    }, {
      title: 'My Family Story',
      pairs: [['Ovo je moj brat', 'This is my brother'], ['Moja sestra živi ovde', 'My sister lives here'], ['Imam veliku porodicu', 'I have a big family'], ['Volim svoju porodicu', 'I love my family'], ['On je moj prijatelj', 'He is my friend']]
    }]
  }, {
    unitTitle: 'Food & Dining',
    subtitle: 'Order meals, traditional dishes, and talk about tastes',
    lessons: [{
      title: 'Bread, Cheese & Basics',
      pairs: [['Hleb', 'Bread'], ['Sir', 'Cheese'], ['Meso', 'Meat'], ['Riba', 'Fish'], ['Supa', 'Soup']]
    }, {
      title: 'Vegetables & Salads',
      pairs: [['Salata', 'Salad'], ['Paradajz', 'Tomato'], ['Krastavac', 'Cucumber'], ['Krompir', 'Potato'], ['Povrće', 'Vegetables']]
    }, {
      title: 'Fruits & Sweets',
      pairs: [['Jabuka', 'Apple'], ['Banana', 'Banana'], ['Jagoda', 'Strawberry'], ['Voće', 'Fruit'], ['Sladoled', 'Ice cream']]
    }, {
      title: 'At the Restaurant',
      pairs: [['Sto za dvoje', 'A table for two'], ['Predjelo', 'Appetizer'], ['Glavno jelo', 'Main course'], ['Desert', 'Dessert'], ['Konobar', 'Waiter']]
    }, {
      title: 'Flavors & Appetite',
      pairs: [['Ukusno', 'Tasty / Delicious'], ['Slano', 'Salty'], ['Slatko', 'Sweet'], ['Ljuto', 'Spicy'], ['Gladan sam', 'I am hungry (male)']]
    }, {
      title: 'Thirst & Dietary Needs',
      pairs: [['Žedan sam', 'I am thirsty (male)'], ['Bez mesa', 'Without meat'], ['Vegetarijansko jelo', 'Vegetarian dish'], ['Još malo hleba', 'A little more bread'], ['Sve je bilo super', 'Everything was great']]
    }]
  }, {
    unitTitle: 'Time, Days & Weather',
    subtitle: 'Tell time, days of the week, seasons, and weather',
    lessons: [{
      title: 'Days of the Week',
      pairs: [['Ponedeljak', 'Monday'], ['Utorak', 'Tuesday'], ['Sreda', 'Wednesday'], ['Četvrtak', 'Thursday'], ['Petak', 'Friday']]
    }, {
      title: 'Weekend & Time Words',
      pairs: [['Subota', 'Saturday'], ['Nedelja', 'Sunday'], ['Danas', 'Today'], ['Sutra', 'Tomorrow'], ['Juče', 'Yesterday']]
    }, {
      title: 'Parts of the Day',
      pairs: [['Jutro', 'Morning'], ['Podne', 'Noon'], ['Popodne', 'Afternoon'], ['Veče', 'Evening'], ['Noć', 'Night']]
    }, {
      title: 'Asking for Time',
      pairs: [['Koliko je sati?', 'What time is it?'], ['Sat', 'Hour / Clock'], ['Minut', 'Minute'], ['Sada', 'Now'], ['Kasnije', 'Later']]
    }, {
      title: 'Seasons & Months',
      pairs: [['Proleće', 'Spring'], ['Leto', 'Summer'], ['Jesen', 'Autumn'], ['Zima', 'Winter'], ['Mesec', 'Month']]
    }, {
      title: 'Weather Forecast',
      pairs: [['Sunčano je', 'It is sunny'], ['Kiša pada', 'It is raining'], ['Hladno je', 'It is cold'], ['Toplo je', 'It is warm'], ['Vetrovito je', 'It is windy']]
    }]
  }, {
    unitTitle: 'Home & Daily Routine',
    subtitle: 'Rooms at home, household items, and everyday habits',
    lessons: [{
      title: 'Rooms in the House',
      pairs: [['Stan', 'Apartment'], ['Kuća', 'House'], ['Soba', 'Room'], ['Kuhinja', 'Kitchen'], ['Kupatilo', 'Bathroom']]
    }, {
      title: 'Furniture & Space',
      pairs: [['Sto', 'Table'], ['Stolica', 'Chair'], ['Krevet', 'Bed'], ['Prozor', 'Window'], ['Vrata', 'Door']]
    }, {
      title: 'Morning Routine',
      pairs: [['Budim se', 'I wake up'], ['Ustajem', 'I get up'], ['Tuširam se', 'I take a shower'], ['Doručkujem', 'I eat breakfast'], ['Pijem kafu', 'I drink coffee']]
    }, {
      title: 'Work & Study',
      pairs: [['Radim', 'I work'], ['Učim', 'I study / learn'], ['Čitam', 'I read'], ['Pišem', 'I write'], ['Knjiga', 'Book']]
    }, {
      title: 'Evening & Rest',
      pairs: [['Ručam', 'I eat lunch'], ['Večeram', 'I eat dinner'], ['Odmor', 'Rest'], ['Spavam', 'I sleep'], ['Idem kući', 'I am going home']]
    }, {
      title: 'Chores & Essentials',
      pairs: [['Ključ', 'Key'], ['Telefon', 'Phone'], ['Čistim sobu', 'I clean the room'], ['Perem ruke', 'I wash my hands'], ['Vreme je za spavanje', 'It is time to sleep']]
    }]
  }, {
    unitTitle: 'Shopping & Money',
    subtitle: 'Shops, clothes, sizes, and polite bargaining',
    lessons: [{
      title: 'Types of Shops',
      pairs: [['Prodavnica', 'Shop / Store'], ['Pekara', 'Bakery'], ['Apoteka', 'Pharmacy'], ['Pijaca', 'Open market'], ['Banka', 'Bank']]
    }, {
      title: 'Clothing Basics',
      pairs: [['Majica', 'T-shirt'], ['Jakna', 'Jacket'], ['Pantalone', 'Trousers / Pants'], ['Cipele', 'Shoes'], ['Kaput', 'Coat']]
    }, {
      title: 'Colors in Serbian',
      pairs: [['Crvena', 'Red'], ['Plava', 'Blue'], ['Zelena', 'Green'], ['Crna', 'Black'], ['Bela', 'White']]
    }, {
      title: 'Sizes & Trying On',
      pairs: [['Veliko', 'Large / Big'], ['Malo', 'Small'], ['Odgovara mi', 'It fits me'], ['Mogu li da probam?', 'Can I try it on?'], ['Popust', 'Discount']]
    }, {
      title: 'Paying & Change',
      pairs: [['Novac', 'Money'], ['Račun', 'Receipt / Bill'], ['Kusur', 'Change'], ['Previše skupo', 'Too expensive'], ['Povoljno', 'Affordable / Good deal']]
    }, {
      title: 'At the Market',
      pairs: [['Sveže voće', 'Fresh fruit'], ['Domaći sir', 'Homemade cheese'], ['Kesa', 'Bag'], ['Hvala na kupovini', 'Thanks for shopping'], ['Prijatan dan', 'Have a nice day']]
    }]
  }, {
    unitTitle: 'Travel & Hotel',
    subtitle: 'Check in, luggage, hotel rooms, and sightseeing',
    lessons: [{
      title: 'Check-In & Reservations',
      pairs: [['Rezervacija', 'Reservation'], ['Imam rezervaciju', 'I have a reservation'], ['Pasoš', 'Passport'], ['Recepcija', 'Reception'], ['Kofer', 'Suitcase']]
    }, {
      title: 'Hotel Room',
      pairs: [['Jednokrevetna soba', 'Single room'], ['Dvokrevetna soba', 'Double room'], ['Peškir', 'Towel'], ['Lift', 'Elevator'], ['Sprat', 'Floor']]
    }, {
      title: 'Sightseeing & Culture',
      pairs: [['Muzej', 'Museum'], ['Crkva', 'Church'], ['Tvrđava', 'Fortress'], ['Spomenik', 'Monument'], ['Pogled', 'View']]
    }, {
      title: 'Asking for Photos',
      pairs: [['Fotografija', 'Photo'], ['Mogu li da slikam?', 'Can I take a photo?'], ['Slika', 'Picture'], ['Prelepo je', 'It is gorgeous'], ['Uspomena', 'Souvenir / Memory']]
    }, {
      title: 'Travel Problems',
      pairs: [['Izgubio sam torbu', 'I lost my bag'], ['Kasni voz', 'The train is delayed'], ['Nema vode', 'There is no water'], ['Gde je izlaz?', 'Where is the exit?'], ['Hitno je', 'It is urgent']]
    }, {
      title: 'Departure & Safe Trip',
      pairs: [['Polazak', 'Departure'], ['Dolazak', 'Arrival'], ['Srećan put!', 'Have a safe trip!'], ['Vidimo se opet', 'See you again'], ['Bilo je lepo', 'It was nice']]
    }]
  }, {
    unitTitle: 'Feelings & Health',
    subtitle: 'Express emotions, comfort others, and talk about wellness',
    lessons: [{
      title: 'Positive Emotions',
      pairs: [['Srećan sam', 'I am happy (male)'], ['Uzbuđen sam', 'I am excited (male)'], ['Zadovoljan sam', 'I am pleased (male)'], ['Mirno', 'Calmly / Peaceful'], ['Odlično se osećam', 'I feel great']]
    }, {
      title: 'Negative Emotions',
      pairs: [['Tužan sam', 'I am sad (male)'], ['Umoran sam', 'I am tired (male)'], ['Ljutim se', 'I get angry'], ['Brinem se', 'I am worried'], ['Dosadno mi je', 'I am bored']]
    }, {
      title: 'Body & Health',
      pairs: [['Glava', 'Head'], ['Stomak', 'Stomach'], ['Boli me glava', 'My head hurts'], ['Lekar', 'Doctor'], ['Zdravlje', 'Health']]
    }, {
      title: 'At the Pharmacy',
      pairs: [['Lek', 'Medicine'], ['Tableta', 'Tablet / Pill'], ['Temperatura', 'Fever / Temperature'], ['Prehlada', 'Cold'], ['Alergija', 'Allergy']]
    }, {
      title: 'Encouragement',
      pairs: [['Sve će biti dobro', 'Everything will be fine'], ['Ne brini', 'Do not worry'], ['Srećno!', 'Good luck!'], ['Čuvaj se', 'Take care'], ['Brz oporavak', 'Get well soon']]
    }, {
      title: 'Checking In on Someone',
      pairs: [['Kako se osećaš?', 'How do you feel?'], ['Da li ti je bolje?', 'Are you feeling better?'], ['Treba li ti nešto?', 'Do you need anything?'], ['Sedni malo', 'Sit down for a bit'], ['Popij vode', 'Drink some water']]
    }]
  }, {
    unitTitle: 'Hobbies & Leisure',
    subtitle: 'Music, sports, movies, and weekend plans',
    lessons: [{
      title: 'Music & Arts',
      pairs: [['Muzika', 'Music'], ['Pesma', 'Song'], ['Film', 'Movie'], ['Pozorište', 'Theater'], ['Koncert', 'Concert']]
    }, {
      title: 'Sports & Outdoors',
      pairs: [['Sport', 'Sport'], ['Fudbal', 'Football / Soccer'], ['Košarka', 'Basketball'], ['Šetnja', 'Walk'], ['Trčanje', 'Running']]
    }, {
      title: 'Likes & Dislikes',
      pairs: [['Volim muziku', 'I love music'], ['Ne volim gužvu', 'I do not like crowds'], ['Zanimljivo je', 'It is interesting'], ['Omiljeno', 'Favorite'], ['Hobi', 'Hobby']]
    }, {
      title: 'Making Plans',
      pairs: [['Šta radimo večeras?', 'What are we doing tonight?'], ['Idemo u bioskop', 'Let’s go to the cinema'], ['Slobodan sam u petak', 'I am free on Friday (male)'], ['Dogovoreno', 'Agreed / Deal'], ['Možda', 'Maybe']]
    }, {
      title: 'Celebrations',
      pairs: [['Rođendan', 'Birthday'], ['Srećan rođendan!', 'Happy birthday!'], ['Žurka', 'Party'], ['Poklon', 'Gift'], ['Živeli!', 'Cheers!']]
    }, {
      title: 'Free Time Expressions',
      pairs: [['Slobodno vreme', 'Free time'], ['Slušam muziku', 'I listen to music'], ['Gledam film', 'I watch a movie'], ['Igramo tenis', 'We play tennis'], ['Super provod', 'Great time']]
    }]
  }, {
    unitTitle: 'Work, School & Tech',
    subtitle: 'Offices, classes, phones, and modern communication',
    lessons: [{
      title: 'School & University',
      pairs: [['Škola', 'School'], ['Fakultet', 'Faculty / University'], ['Profesor', 'Professor / Teacher'], ['Student', 'Student'], ['Lekcija', 'Lesson']]
    }, {
      title: 'Office & Professions',
      pairs: [['Posao', 'Job / Work'], ['Kancelarija', 'Office'], ['Inženjer', 'Engineer'], ['Lekar', 'Physician / Doctor'], ['Programer', 'Programmer']]
    }, {
      title: 'Phones & Internet',
      pairs: [['Internet', 'Internet'], ['Lozinka', 'Password'], ['Poruka', 'Message'], ['Poziv', 'Call'], ['Baterija', 'Battery']]
    }, {
      title: 'Asking for Clarifications',
      pairs: [['Ponovite, molim', 'Repeat, please'], ['Šta ovo znači?', 'What does this mean?'], ['Kako se piše?', 'How is it spelled?'], ['Razumeo sam', 'I understood (male)'], ['Još jednom', 'One more time']]
    }, {
      title: 'Meetings & Deadlines',
      pairs: [['Sastanak', 'Meeting'], ['Rok', 'Deadline'], ['Projekat', 'Project'], ['Izveštaj', 'Report'], ['Na vreme', 'On time']]
    }, {
      title: 'Useful Action Verbs',
      pairs: [['Početi', 'To begin'], ['Završiti', 'To finish'], ['Pomoći', 'To help'], ['Znati', 'To know'], ['Moći', 'To be able to']]
    }]
  }, {
    unitTitle: 'Nature & Serbia',
    subtitle: 'Rivers, mountains, cities, and cultural expressions',
    lessons: [{
      title: 'Landscapes',
      pairs: [['Planina', 'Mountain'], ['Reka', 'River'], ['Jezero', 'Lake'], ['Šuma', 'Forest'], ['More', 'Sea']]
    }, {
      title: 'Cities & Places',
      pairs: [['Grad', 'City'], ['Selo', 'Village'], ['Trg', 'Square'], ['Most', 'Bridge'], ['Park', 'Park']]
    }, {
      title: 'Serbian Places & Rivers',
      pairs: [['Beograd', 'Belgrade'], ['Novi Sad', 'Novi Sad'], ['Dunav', 'Danube'], ['Sava', 'Sava'], ['Srbija', 'Serbia']]
    }, {
      title: 'Animals Around Us',
      pairs: [['Pas', 'Dog'], ['Mačka', 'Cat'], ['Ptica', 'Bird'], ['Konj', 'Horse'], ['Riba', 'Fish']]
    }, {
      title: 'Nature Phrases',
      pairs: [['Čist vazduh', 'Clean air'], ['Lep dan', 'Nice day'], ['Zvezde', 'Stars'], ['Sunce', 'Sun'], ['Mesec', 'Moon']]
    }, {
      title: 'Cultural Warmth',
      pairs: [['Dobro došli!', 'Welcome!'], ['Gostoprimstvo', 'Hospitality'], ['Tradicionalno', 'Traditional'], ['Kultura', 'Culture'], ['Želim vam lep boravak', 'Wishing you a nice stay']]
    }]
  }, {
    unitTitle: 'Everyday Conversations',
    subtitle: 'Opinions, agreements, questions, and smooth transitions',
    lessons: [{
      title: 'Agreeing & Reacting',
      pairs: [['Slažem se', 'I agree'], ['Tačno tako', 'Exactly so'], ['Nisam siguran', 'I am not sure (male)'], ['Naravno', 'Of course'], ['Baš tako', 'Exactly']]
    }, {
      title: 'Question Words',
      pairs: [['Ko?', 'Who?'], ['Šta?', 'What?'], ['Gde?', 'Where?'], ['Zašto?', 'Why?'], ['Kako?', 'How?']]
    }, {
      title: 'Frequency & Adverbs',
      pairs: [['Uvek', 'Always'], ['Često', 'Often'], ['Ponekad', 'Sometimes'], ['Retko', 'Rarely'], ['Nikad', 'Never']]
    }, {
      title: 'Connectors',
      pairs: [['Ali', 'But'], ['Zato', 'Therefore / So'], ['Jer', 'Because'], ['Takođe', 'Also'], ['Ili', 'Or']]
    }, {
      title: 'Polite Requests',
      pairs: [['Sačekajte malo', 'Wait a moment'], ['Uđite', 'Come in'], ['Izvolite sesti', 'Please have a seat'], ['Ne smeta mi', 'It does not bother me'], ['Hvala unapred', 'Thanks in advance']]
    }]
  }, {
    unitTitle: 'Serbian Cuisine & Kafana',
    subtitle: 'Traditional specialties, grilled favorites, and kafana culture',
    lessons: [{
      title: 'Traditional Dishes',
      pairs: [['Ćevapi', 'Grilled minced meat'], ['Pljeskavica', 'Serbian spiced burger'], ['Sarma', 'Stuffed cabbage rolls'], ['Burek', 'Flaky savory pastry'], ['Ajvar', 'Roasted red pepper spread']]
    }, {
      title: 'Bakery & Breakfast',
      pairs: [['Pita sa sirom', 'Cheese pie'], ['Kifla', 'Bread roll'], ['Jogurt', 'Drinkable yogurt'], ['Palačinke', 'Crepes'], ['Džem', 'Jam']]
    }, {
      title: 'Drinks & Rakija',
      pairs: [['Rakija', 'Fruit brandy'], ['Šljivovica', 'Plum brandy'], ['Domaće vino', 'House wine'], ['Limunada', 'Lemonade'], ['Gazirani sok', 'Soda']]
    }, {
      title: 'Kafana Etiquette',
      pairs: [['U zdravlje!', 'Cheers! (to good health)'], ['Još jednu turu', 'One more round'], ['Muzika uživo', 'Live music'], ['Odlična atmosfera', 'Great atmosphere'], ['Sve pohvale kuvaru', 'Compliments to the chef']]
    }, {
      title: 'Ordering for the Table',
      pairs: [['Mešano meso', 'Mixed grill'], ['Šopska salata', 'Shopska salad'], ['Kajmak', 'Creamy dairy spread'], ['Ljuta papričica', 'Hot chili pepper'], ['Podelićemo račun', 'We will split the bill']]
    }, {
      title: 'Sweet Treats',
      pairs: [['Baklava', 'Baklava'], ['Tulumba', 'Sweet fried pastry'], ['Krempita', 'Custard slice'], ['Kesten-pire', 'Chestnut puree'], ['Torta', 'Layer cake']]
    }]
  }, {
    unitTitle: 'Belgrade & Landmarks',
    subtitle: 'Explore Kalemegdan, Skadarlija, Ada Ciganlija, and neighborhoods',
    lessons: [{
      title: 'Historic Belgrade',
      pairs: [['Kalemegdan', 'Kalemegdan Fortress'], ['Knez Mihailova', 'Knez Mihailova Street'], ['Skadarlija', 'Bohemian quarter'], ['Hram Svetog Save', 'Temple of Saint Sava'], ['Trg Republike', 'Republic Square']]
    }, {
      title: 'Neighborhoods',
      pairs: [['Dorćol', 'Dorćol'], ['Vračar', 'Vračar'], ['Zemun', 'Zemun'], ['Novi Beograd', 'New Belgrade'], ['Stari grad', 'Old Town']]
    }, {
      title: 'Rivers & Parks',
      pairs: [['Ada Ciganlija', 'Ada Ciganlija island'], ['Ušće', 'Confluence of Sava and Danube'], ['Tašmajdan', 'Tašmajdan Park'], ['Košutnjak', 'Košutnjak Forest'], ['Zemunski kej', 'Zemun Quay']]
    }, {
      title: 'City Transport',
      pairs: [['Autobuska stanica', 'Bus station'], ['Železnička stanica', 'Railway station'], ['Brzi voz Soko', 'Soko high-speed train'], ['Stajalište', 'Transit stop'], ['Pešačka zona', 'Pedestrian zone']]
    }, {
      title: 'Museums & Galleries',
      pairs: [['Narodni muzej', 'National Museum'], ['Muzej Nikole Tesle', 'Nikola Tesla Museum'], ['Izložba', 'Exhibition'], ['Ulaznica', 'Admission ticket'], ['Vodič', 'Tour guide']]
    }, {
      title: 'Day Trips in Serbia',
      pairs: [['Petrovaradinska tvrđava', 'Petrovaradin Fortress'], ['Fruška Gora', 'Fruška Gora Mountain'], ['Tara', 'Tara Mountain'], ['Zlatibor', 'Zlatibor'], ['Đerdap', 'Iron Gates Gorge']]
    }]
  }, {
    unitTitle: 'Arts, Books & Cinema',
    subtitle: 'Discuss Serbian literature, film, theater, and music',
    lessons: [{
      title: 'Literature & Authors',
      pairs: [['Pisac', 'Writer'], ['Roman', 'Novel'], ['Poezija', 'Poetry'], ['Priča', 'Short story'], ['Nobelova nagrada', 'Nobel Prize']]
    }, {
      title: 'Cinema & Acting',
      pairs: [['Reditelj', 'Film director'], ['Glumac', 'Actor'], ['Glumica', 'Actress'], ['Premijera', 'Premiere'], ['Titlovi', 'Subtitles']]
    }, {
      title: 'Music & Instruments',
      pairs: [['Truba', 'Trumpet'], ['Gitara', 'Guitar'], ['Violina', 'Violin'], ['Melodija', 'Melody'], ['Publika', 'Audience']]
    }, {
      title: 'Visual Arts',
      pairs: [['Slikar', 'Painter'], ['Skulptura', 'Sculpture'], ['Galerija', 'Gallery'], ['Boja', 'Color'], ['Remek-delo', 'Masterpiece']]
    }, {
      title: 'Reviews & Opinions',
      pairs: [['Preporučujem ovaj film', 'I recommend this movie'], ['Odlična knjiga', 'An excellent book'], ['Dirljiva priča', 'A touching story'], ['Sjajna gluma', 'Brilliant acting'], ['Vredi pogledati', 'Worth watching']]
    }, {
      title: 'Festivals & Events',
      pairs: [['Festival', 'Festival'], ['Ulaz slobodan', 'Free admission'], ['Program', 'Schedule / Program'], ['Scena', 'Stage'], ['Aplauz', 'Applause']]
    }]
  }, {
    unitTitle: 'Idioms & Natural Serbian',
    subtitle: 'Sound like a local with everyday expressions and proverbs',
    lessons: [{
      title: 'Everyday Idioms 1',
      pairs: [['Nema problema', 'No problem'], ['Polako, ali sigurno', 'Slowly but surely'], ['Svaka čast!', 'Well done / Respect!'], ['Nije loše', 'Not bad'], ['Kako da ne', 'Of course / Definitely']]
    }, {
      title: 'Everyday Idioms 2',
      pairs: [['Držim ti palčeve', 'Fingers crossed for you'], ['Bolje ikad nego nikad', 'Better late than never'], ['Bez brige', 'No worries'], ['Na vrh jezika', 'On the tip of my tongue'], ['Pun pogodak', 'A bullseye / Great hit']]
    }, {
      title: 'Polite Transitions',
      pairs: [['Usput rečeno', 'By the way'], ['U svakom slučaju', 'In any case'], ['Što se mene tiče', 'As far as I am concerned'], ['Pre svega', 'First of all'], ['Na kraju krajeva', 'After all']]
    }, {
      title: 'Encouragement & Warmth',
      pairs: [['Samo napred!', 'Go right ahead!'], ['Verujem u tebe', 'I believe in you'], ['Biće sve u redu', 'Everything will be alright'], ['Puno sreće', 'Lots of luck'], ['Pozdravi sve', 'Say hello to everyone']]
    }, {
      title: 'Reacting Naturally',
      pairs: [['Stvarno?', 'Really?'], ['Nemoguće!', 'No way!'], ['Baš lepo!', 'How nice!'], ['Zanimljivo', 'Interesting'], ['Odlična ideja', 'Great idea']]
    }, {
      title: 'Proverbs & Wisdom',
      pairs: [['Ko rano rani, dve sreće grabi', 'The early bird catches the worm'], ['Strpljen — spasen', 'Patience brings salvation'], ['Lepota je u očima posmatrača', 'Beauty is in the eye of the beholder'], ['Znanje je moć', 'Knowledge is power'], ['Čovek se uči dok je živ', 'One learns as long as one lives']]
    }]
  }, {
    unitTitle: 'Intermediate Grammar: Cases & Aspect (B1)',
    subtitle: 'Master Serbian grammatical cases, verbal aspect, and complex clauses',
    lessons: [{
      title: 'Genitive & Possession',
      pairs: [['Čaša hladne vode', 'A glass of cold water'], ['Bez ikakve sumnje', 'Without any doubt'], ['Pored našeg fakulteta', 'Next to our faculty'], ['Od jutra do mraka', 'From morning till night'], ['Kraj radnog dana', 'The end of the workday']]
    }, {
      title: 'Dative & Direction',
      pairs: [['Idem ka centru grada', 'I am heading toward the city center'], ['Zahvaljujući vašoj pomoći', 'Thanks to your help'], ['Uprkos lošem vremenu', 'Despite the bad weather'], ['Približavamo se cilju', 'We are approaching the goal'], ['Verujem svom prijatelju', 'I trust my friend']]
    }, {
      title: 'Instrumental & Companionship',
      pairs: [['Putujemo brzim vozom', 'We travel by fast train'], ['Razgovaram sa kolegom', 'I am talking with a colleague'], ['Bavim se programiranjem', 'I am involved in programming'], ['Zadovoljan sam rezultatom', 'I am satisfied with the result'], ['Šetamo obalom reke', 'We walk along the riverbank']]
    }, {
      title: 'Locative & Topics',
      pairs: [['Razmišljam o budućnosti', 'I am thinking about the future'], ['Pričamo o novom projektu', 'We are talking about the new project'], ['Živimo u mirnom kraju', 'We live in a quiet neighborhood'], ['Knjiga je na gornjoj polici', 'The book is on the top shelf'], ['U ovom trenutku', 'At this moment']]
    }, {
      title: 'Imperfective vs. Perfective Verbs',
      pairs: [['Svaki dan pišem izveštaj', 'Every day I write a report'], ['Upravo sam napisao pismo', 'I have just written a letter'], ['Dugo smo čitali tekst', 'We read the text for a long time'], ['Pročitao sam celu knjigu', 'I finished reading the whole book'], ['Odmah ću ti odgovoriti', 'I will reply to you right away']]
    }, {
      title: 'Relative Clauses (Koji / Koja / Koje)',
      pairs: [['Čovek koji govori tri jezika', 'A man who speaks three languages'], ['Knjiga koju sam preporučio', 'The book that I recommended'], ['Mesto gde smo se upoznali', 'The place where we met'], ['Odluka koja menja sve', 'A decision that changes everything'], ['Ljudi čije ideje cenimo', 'People whose ideas we value']]
    }]
  }, {
    unitTitle: 'Upper-Intermediate: Conditionals & Debate (B2)',
    subtitle: 'Express hypotheses, nuanced opinions, persuasion, and structured arguments',
    lessons: [{
      title: 'Real & Unreal Conditionals',
      pairs: [['Ako budeš imao vremena, javi se', 'If you have time, get in touch'], ['Kad bih znao odgovor, rekao bih ti', 'If I knew the answer, I would tell you'], ['Da smo krenuli ranije, stigli bismo', 'Had we left earlier, we would have arrived'], ['Ukoliko dođe do promene', 'In case a change occurs'], ['Bez obzira na okolnosti', 'Regardless of the circumstances']]
    }, {
      title: 'Expressing Nuanced Opinions',
      pairs: [['S jedne strane, to je tačno', 'On one hand, that is true'], ['S druge strane, postoji rizik', 'On the other hand, there is a risk'], ['Duboko sam uveren da...', 'I am deeply convinced that...'], ['Teško je poreći činjenicu', 'It is hard to deny the fact'], ['Uzimajući sve u obzir', 'Taking everything into consideration']]
    }, {
      title: 'Cause, Effect & Concession',
      pairs: [['S obzirom na to da kasnimo', 'Given that we are running late'], ['Iako je zadatak složen', 'Although the task is complex'], ['Posledica toga je očigledna', 'The consequence of that is obvious'], ['Zahvaljujući upornom radu', 'Thanks to persistent work'], ['Uprkos svim preprekama', 'In spite of all obstacles']]
    }, {
      title: 'Passive & Impersonal Constructions',
      pairs: [['Očekuje se porast temperatura', 'A rise in temperatures is expected'], ['Smatra se da je to najbolje rešenje', 'It is considered to be the best solution'], ['Odluka je doneta jednoglasno', 'The decision was made unanimously'], ['Govori se o novim ulaganjima', 'There is talk of new investments'], ['Zabranjeno je parkiranje', 'Parking is prohibited']]
    }, {
      title: 'Negotiation & Compromise',
      pairs: [['Predlažem kompromisno rešenje', 'I propose a compromise solution'], ['Spremni smo na saradnju', 'We are ready for cooperation'], ['Moramo usaglasiti stavove', 'We must align our positions'], ['To prevazilazi naš budžet', 'That exceeds our budget'], ['Postigli smo konačan dogovor', 'We reached a final agreement']]
    }, {
      title: 'Media & Current Affairs',
      pairs: [['Najnovije vesti iz zemlje', 'Latest news from the country'], ['Ekonomski razvoj regiona', 'Economic development of the region'], ['Zaštita životne sredine', 'Environmental protection'], ['Javna rasprava je u toku', 'Public debate is underway'], ['Zvanično saopštenje za javnost', 'Official press release']]
    }]
  }, {
    unitTitle: 'Business, Law & Economics (B2–C1)',
    subtitle: 'Professional correspondence, contracts, finance, and corporate strategy',
    lessons: [{
      title: 'Formal Correspondence',
      pairs: [['Poštovani gospodine Petroviću', 'Dear Mr. Petrović'], ['U prilogu vam šaljem dokumentaciju', 'Please find the documentation attached'], ['Unapred zahvaljujemo na saradnji', 'We thank you in advance for your cooperation'], ['Stojimo vam na raspolaganju', 'We remain at your disposal'], ['Srdačan pozdrav', 'Kind regards']]
    }, {
      title: 'Contracts & Agreements',
      pairs: [['Ugovor stupa na snagu danas', 'The contract enters into force today'], ['Prava i obaveze ugovornih strana', 'Rights and obligations of the contracting parties'], ['Poverljivost poslovnih podataka', 'Confidentiality of business data'], ['Raskid ugovora uz otkazni rok', 'Termination of contract with notice period'], ['Overena kopija dokumenta', 'Certified copy of the document']]
    }, {
      title: 'Finance & Banking',
      pairs: [['Godišnji finansijski izveštaj', 'Annual financial report'], ['Kamatna stopa i devizni kurs', 'Interest rate and exchange rate'], ['Uplata na tekući račun', 'Payment to a checking account'], ['Smanjenje operativnih troškova', 'Reduction of operating costs'], ['Održiv privredni rast', 'Sustainable economic growth']]
    }, {
      title: 'Management & Strategy',
      pairs: [['Dugoročna strategija razvoja', 'Long-term development strategy'], ['Upravljanje ljudskim resursima', 'Human resources management'], ['Povećanje produktivnosti tima', 'Increasing team productivity'], ['Procena rizika i prilika', 'Risk and opportunity assessment'], ['Implementacija inovativnih rešenja', 'Implementation of innovative solutions']]
    }, {
      title: 'Presentations & Pitches',
      pairs: [['Dozvolite mi da predstavim podatke', 'Allow me to present the data'], ['Kao što možete videti na grafikonu', 'As you can see on the chart'], ['Ključni zaključak analize glasi', 'The key conclusion of the analysis is as follows'], ['Otvoreni smo za vaša pitanja', 'We are open to your questions'], ['Rezultati nadmašuju očekivanja', 'Results exceed expectations']]
    }, {
      title: 'Entrepreneurship & Startups',
      pairs: [['Osnivanje privrednog društva', 'Founding a business company'], ['Tržišna konkurentnost', 'Market competitiveness'], ['Privlačenje stranih investicija', 'Attracting foreign investments'], ['Digitalna transformacija poslovanja', 'Digital business transformation'], ['Uspešan poslovni poduhvat', 'Successful business venture']]
    }]
  }, {
    unitTitle: 'Science, Academia & Philosophy (C1)',
    subtitle: 'Academic writing, research methodology, technology, and abstract thought',
    lessons: [{
      title: 'Academic Research',
      pairs: [['Naučno istraživanje i metodologija', 'Scientific research and methodology'], ['Hipoteza je potvrđena eksperimentom', 'The hypothesis was confirmed by experiment'], ['Kritički osvrt na literaturu', 'Critical review of the literature'], ['Empirijski dokazi ukazuju na to', 'Empirical evidence points to that'], ['Međunarodna naučna konferencija', 'International scientific conference']]
    }, {
      title: 'Technology & AI',
      pairs: [['Veštačka inteligencija i mašinsko učenje', 'Artificial intelligence and machine learning'], ['Obrada prirodnog jezika', 'Natural language processing'], ['Bezbednost informacionih sistema', 'Information systems security'], ['Algoritamska efikasnost', 'Algorithmic efficiency'], ['Tehnološki napredak društva', 'Technological advancement of society']]
    }, {
      title: 'Philosophy & Ethics',
      pairs: [['Etička dilema savremenog doba', 'Ethical dilemma of the modern era'], ['Sloboda volje i odgovornost', 'Free will and responsibility'], ['Objektivna istina i percepcija', 'Objective truth and perception'], ['Filozofsko promišljanje sveta', 'Philosophical contemplation of the world'], ['Moralna načela zajednice', 'Moral principles of the community']]
    }, {
      title: 'History & Sociology',
      pairs: [['Kulturno-istorijsko nasleđe', 'Cultural and historical heritage'], ['Društvene promene u dvadesetom veku', 'Social changes in the twentieth century'], ['Međukulturni dijalog i tolerancija', 'Intercultural dialogue and tolerance'], ['Urbanizacija i demografski trendovi', 'Urbanization and demographic trends'], ['Očuvanje nacionalnog identiteta', 'Preservation of national identity']]
    }, {
      title: 'Medicine & Psychology',
      pairs: [['Preventivna medicina i dijagnostika', 'Preventive medicine and diagnostics'], ['Kognitivna psihologija i pamćenje', 'Cognitive psychology and memory'], ['Otpornost na svakodnevni stres', 'Resilience to everyday stress'], ['Kliničko ispitivanje leka', 'Clinical trial of a medication'], ['Ravnoteža uma i tela', 'Balance of mind and body']]
    }, {
      title: 'Debate & Rhetoric',
      pairs: [['Neoboriv argument u raspravi', 'Irrefutable argument in debate'], ['Logička doslednost izlaganja', 'Logical consistency of the presentation'], ['Suprotstavljena gledišta stručnjaka', 'Opposing viewpoints of experts'], ['Sinteza različitih pristupa', 'Synthesis of different approaches'], ['Zaključak koji se prirodno nameće', 'A conclusion that naturally suggests itself']]
    }]
  }, {
    unitTitle: 'Advanced Literature, Nuance & Mastery (C1–C2)',
    subtitle: 'Literary style, participles, archaic & poetic forms, and native fluency',
    lessons: [{
      title: 'Verbal Adverbs (Glagolski prilozi)',
      pairs: [['Šetajući pored Dunava, razmišljao je', 'While walking along the Danube, he was thinking'], ['Završivši posao, izašao je napolje', 'Having finished work, he went outside'], ['Smejući se, ispričala je anegdotu', 'Laughing, she told the anecdote'], ['Ugledavši prijatelja, odmah mu je prišao', 'Upon seeing his friend, he immediately approached him'], ['Ne znajući šta da kaže, ćutao je', 'Not knowing what to say, he stayed silent']]
    }, {
      title: 'Literary & Poetic Expressions',
      pairs: [['Pod vedrim nebom zavičaja', 'Under the clear sky of the homeland'], ['Sećanja koja ne blede vremenom', 'Memories that do not fade with time'], ['Tišina koja govori više od reči', 'Silence that speaks louder than words'], ['Neizbrisiv trag u istoriji', 'An indelible mark in history'], ['U potrazi za smislom postojanja', 'In search of the meaning of existence']]
    }, {
      title: 'Subtle Pragmatics & Irony',
      pairs: [['Blago rečeno, iznenađen sam', 'To put it mildly, I am surprised'], ['Nije sve tako crno-belo', 'Not everything is so black and white'], ['To se podrazumeva samo po sebi', 'That goes without saying'], ['Daleko od toga da je lako', 'Far from it being easy'], ['U krajnjoj liniji, izbor je tvoj', 'Ultimately, the choice is yours']]
    }, {
      title: 'Rich Synonyms & Register',
      pairs: [['Izuzetan i nesvakidašnji talenat', 'Exceptional and extraordinary talent'], ['Temeljno i iscrpno objašnjenje', 'Thorough and exhaustive explanation'], ['Neposredan i srdačan razgovor', 'Direct and cordial conversation'], ['Neprocenjivo životno iskustvo', 'Priceless life experience'], ['Besprekorno vladanje jezikom', 'Impeccable command of the language']]
    }, {
      title: 'Serbian Literary Classics',
      pairs: [['Na Drini ćuprija Ive Andrića', 'The Bridge on the Drina by Ivo Andrić'], ['Seobe Miloša Crnjanskog', 'Migrations by Miloš Crnjanski'], ['Gorski vijenac Petra Petrovića Njegoša', 'The Mountain Wreath by Petar Petrović Njegoš'], ['Koreni Dobrice Ćosića', 'Roots by Dobrica Ćosić'], ['Hazarski rečnik Milorada Pavića', 'Dictionary of the Khazars by Milorad Pavić']]
    }, {
      title: 'C2 Mastery Capstone',
      pairs: [['Savladali ste srpski jezik na najvišem nivou', 'You have mastered the Serbian language at the highest level'], ['Vaše izražavanje je prirodno i precizno', 'Your expression is natural and precise'], ['Razumete suptilne nijanse oba pisma', 'You understand subtle nuances of both scripts'], ['Spremni ste za svaku životnu i stručnu situaciju', 'You are ready for any life and professional situation'], ['Čestitamo na izuzetnom uspehu!', 'Congratulations on an extraordinary achievement!']]
    }]
  }, {
    unitTitle: 'Essential Verbs & Actions',
    subtitle: 'Core everyday verbs, movement, communication, and mental actions',
    lessons: [{
      title: 'Movement & Travel Verbs',
      pairs: [['Ići peške', 'To go on foot'], ['Trčati brzo', 'To run fast'], ['Voziti pažljivo', 'To drive carefully'], ['Putovati vozom', 'To travel by train'], ['Vratiti se kući', 'To return home']]
    }, {
      title: 'Communication Verbs',
      pairs: [['Govoriti jasno', 'To speak clearly'], ['Razgovarati otvoreno', 'To talk openly'], ['Pitati za savet', 'To ask for advice'], ['Odgovoriti odmah', 'To answer immediately'], ['Objasniti detaljno', 'To explain in detail']]
    }, {
      title: 'Thinking & Memory',
      pairs: [['Razmišljati duboko', 'To think deeply'], ['Zapamtiti broj', 'To memorize the number'], ['Zaboraviti ključeve', 'To forget the keys'], ['Razumeti suštinu', 'To understand the essence'], ['Odlučiti zajedno', 'To decide together']]
    }, {
      title: 'Giving, Taking & Sharing',
      pairs: [['Dati poklon', 'To give a gift'], ['Uzeti kišobran', 'To take an umbrella'], ['Podeliti obrok', 'To share a meal'], ['Poslati poruku', 'To send a message'], ['Primiti paket', 'To receive a package']]
    }, {
      title: 'Creation & Repair',
      pairs: [['Napraviti plan', 'To make a plan'], ['Popraviti kvar', 'To fix a breakdown'], ['Izgraditi most', 'To build a bridge'], ['Otvoriti prozor', 'To open the window'], ['Zatvoriti vrata', 'To close the door']]
    }, {
      title: 'Daily Actions in Context',
      pairs: [['Tražim dobar rečnik', 'I am looking for a good dictionary'], ['Nalazim rešenje', 'I am finding a solution'], ['Čekam prijatelja', 'I am waiting for a friend'], ['Pomažem komšiji', 'I am helping a neighbor'], ['Učim nove reči', 'I am learning new words']]
    }]
  }, {
    unitTitle: 'Adjectives, Opposites & Descriptions',
    subtitle: 'Describe size, quality, speed, texture, and personality accurately',
    lessons: [{
      title: 'Size & Dimension',
      pairs: [['Veliki grad', 'Big city'], ['Malo selo', 'Small village'], ['Dugačak put', 'Long road'], ['Kratak sastanak', 'Short meeting'], ['Široka ulica', 'Wide street']]
    }, {
      title: 'Speed & Difficulty',
      pairs: [['Brz odgovor', 'Fast answer'], ['Spor internet', 'Slow internet'], ['Lak zadatak', 'Easy task'], ['Težak ispit', 'Difficult exam'], ['Jednostavno rešenje', 'Simple solution']]
    }, {
      title: 'Quality & Condition',
      pairs: [['Nov automobil', 'New car'], ['Stara tvrđava', 'Old fortress'], ['Čist vazduh', 'Clean air'], ['Prljav sto', 'Dirty table'], ['Ispravan uređaj', 'Working device']]
    }, {
      title: 'Temperature & Taste',
      pairs: [['Vruć čaj', 'Hot tea'], ['Hladan sok', 'Cold juice'], ['Svež hleb', 'Fresh bread'], ['Gorak ukus', 'Bitter taste'], ['Kiseo limun', 'Sour lemon']]
    }, {
      title: 'Character & Traits',
      pairs: [['Iskren prijatelj', 'Honest friend'], ['Vredan radnik', 'Hardworking worker'], ['Strpljiv nastavnik', 'Patient teacher'], ['Hrabar potez', 'Brave move'], ['Skroman čovek', 'Modest person']]
    }, {
      title: 'Comparisons & Degree',
      pairs: [['Bolji izbor', 'Better choice'], ['Najbolji rezultat', 'Best result'], ['Veći uspeh', 'Greater success'], ['Manji trošak', 'Smaller expense'], ['Najvažnija lekcija', 'Most important lesson']]
    }]
  }, {
    unitTitle: 'Home, Tools & Everyday Objects',
    subtitle: 'Household items, kitchenware, electronics, and personal belongings',
    lessons: [{
      title: 'Kitchenware & Tableware',
      pairs: [['Tanjir i čaša', 'Plate and glass'], ['Kašika i viljuška', 'Spoon and fork'], ['Oštar nož', 'Sharp knife'], ['Šolja za kafu', 'Coffee cup'], ['Lonac i tiganj', 'Pot and pan']]
    }, {
      title: 'Personal Belongings',
      pairs: [['Novčanik i dokumenta', 'Wallet and documents'], ['Naočare za sunce', 'Sunglasses'], ['Ručni sat', 'Wristwatch'], ['Kišobran i ranac', 'Umbrella and backpack'], ['Ključevi od stana', 'Apartment keys']]
    }, {
      title: 'Home Appliances',
      pairs: [['Frižider i šporet', 'Refrigerator and stove'], ['Veš-mašina', 'Washing machine'], ['Usisivač', 'Vacuum cleaner'], ['Klima-uređaj', 'Air conditioner'], ['Punjač za telefon', 'Phone charger']]
    }, {
      title: 'Office & Stationery',
      pairs: [['Olovka i sveska', 'Pen and notebook'], ['Papir i fascikla', 'Paper and folder'], ['Računar i tastatura', 'Computer and keyboard'], ['Štampač', 'Printer'], ['Makaze i lepak', 'Scissors and glue']]
    }, {
      title: 'Materials & Textures',
      pairs: [['Drveni sto', 'Wooden table'], ['Staklena flaša', 'Glass bottle'], ['Metalni ključ', 'Metal key'], ['Pamučna majica', 'Cotton T-shirt'], ['Kožna torba', 'Leather bag']]
    }, {
      title: 'Around the Apartment',
      pairs: [['Udobna fotelja', 'Comfortable armchair'], ['Mekani jastuk', 'Soft pillow'], ['Toplo ćebe', 'Warm blanket'], ['Ogledalo u hodniku', 'Mirror in the hallway'], ['Svetla dnevna soba', 'Bright living room']]
    }]
  }, {
    unitTitle: 'Nature, Geography & Universe',
    subtitle: 'Flora, fauna, weather phenomena, landscapes, and astronomy',
    lessons: [{
      title: 'Trees, Flowers & Plants',
      pairs: [['Hrast i bor', 'Oak and pine'], ['Ruža i lala', 'Rose and tulip'], ['Zelena trava', 'Green grass'], ['Seme i koren', 'Seed and root'], ['Cvetna livada', 'Flowery meadow']]
    }, {
      title: 'Wildlife & Birds',
      pairs: [['Vuk i medved', 'Wolf and bear'], ['Lisica i zec', 'Fox and rabbit'], ['Orao i soko', 'Eagle and falcon'], ['Roda i lasta', 'Stork and swallow'], ['Pčela i leptir', 'Bee and butterfly']]
    }, {
      title: 'Weather & Sky',
      pairs: [['Vedro nebo', 'Clear sky'], ['Gusti oblaci', 'Thick clouds'], ['Grmljavina i munja', 'Thunder and lightning'], ['Jutarnja magla', 'Morning fog'], ['Duga posle kiše', 'Rainbow after rain']]
    }, {
      title: 'Geography & Landforms',
      pairs: [['Visoka planina', 'High mountain'], ['Duboka dolina', 'Deep valley'], ['Peščana obala', 'Sandy shore'], ['Ostrvo i poluostrvo', 'Island and peninsula'], ['Izvor čiste vode', 'Spring of clean water']]
    }, {
      title: 'Space & Astronomy',
      pairs: [['Planeta Zemlja', 'Planet Earth'], ['Sunčev sistem', 'Solar system'], ['Pun mesec', 'Full moon'], ['Zvezdano nebo', 'Starry sky'], ['Svemirska stanica', 'Space station']]
    }, {
      title: 'Ecology & Sustainability',
      pairs: [['Zaštita prirode', 'Nature protection'], ['Reciklaža otpada', 'Waste recycling'], ['Obnovljiva energija', 'Renewable energy'], ['Čista životna sredina', 'Clean environment'], ['Očuvanje šuma', 'Forest conservation']]
    }]
  }, {
    unitTitle: 'Sports & Recreation',
    subtitle: 'Matches, training, outdoor activities, equipment and recovery',
    lessons: [{
      title: 'Popular Sports',
      pairs: [['Fudbal je najpopularniji sport', 'Football is the most popular sport', 'Sport is masculine: fudbal.'], ['Košarka se mnogo igra', 'Basketball is played a lot', 'Reflexive se igra means "is played".'], ['Tenis i vaterpolo', 'Tennis and water polo', 'I ("and") links two nouns.'], ['Navijam za reprezentaciju', 'I support the national team', 'Navijati za takes the accusative.'], ['Volim da gledam utakmice', 'I like watching matches', 'Volim da + present expresses a liked activity.'], ['Sport je zdrav', 'Sport is healthy', 'Zdrav agrees with sport (masc.).']]
    }, {
      title: 'At the Match',
      pairs: [['Kupio sam kartu za utakmicu', 'I bought a ticket for the match', 'Karta za + accusative ("for the match").'], ['Stadion je pun', 'The stadium is full', 'Pun agrees with stadion (masc.).'], ['Kada počinje poluvreme?', 'When does half-time start?', 'Kada = "when"; poluvreme is neuter.'], ['Dao je gol!', 'He scored a goal!', 'Dao is the past participle of dati.'], ['Sudija je svirao faul', 'The referee called a foul', 'Svirao is the past of svirati.'], ['Nerešeno je 1:1', 'It is a 1:1 draw', 'Nerešeno ("draw") is a neuter adjective used as a noun.']]
    }, {
      title: 'Fitness & Exercise',
      pairs: [['Idem u teretanu', 'I go to the gym', 'U + accusative marks direction: u teretanu.'], ['Trčim svako jutro', 'I run every morning', 'Svako jutro = every morning.'], ['Vežbam dva puta nedeljno', 'I exercise twice a week', 'Dva puta = twice; nedeljno = per week.'], ['Moram da se istegnem', 'I need to stretch', 'Moram da + present = "I must".'], ['Mišići me bole', 'My muscles hurt', 'Bole me + plural body parts.'], ['Pijem puno vode', 'I drink a lot of water', 'Puno ("a lot of") takes the genitive: puno vode.']]
    }, {
      title: 'Outdoors & Recreation',
      pairs: [['Idemo u planinarenje', 'We are going hiking', 'Planinarenje is a neuter noun from planina.'], ['Plivam u jezeru', 'I swim in the lake', 'U + locative for location: u jezeru.'], ['Vožnja bicikla je zabavna', 'Cycling is fun', 'Vožnja bicikla = riding a bike.'], ['Zimi skijam', 'In winter I ski', 'Zimi = in winter (adverb).'], ['Veslamo na reci', 'We row on the river', 'Na + locative for "on the river".'], ['Šetamo kroz park', 'We walk through the park', 'Kroz + accusative = through.']]
    }, {
      title: 'Talking About a Game',
      pairs: [['Pobedili smo!', 'We won!', 'Pobedili is the masculine plural past of pobediti.'], ['Izgubili su utakmicu', 'They lost the match', 'Izgubiti takes an accusative object.'], ['Kakva je bila igra?', 'How was the game?', 'Igra is feminine: kakva je bila.'], ['Bilo je napeto', 'It was tense', 'Neuter: bilo je napeto.'], ['Reprezentacija je igrala dobro', 'The national team played well', 'Reprezentacija is feminine singular.'], ['Sledeći put ćemo pobediti', 'Next time we will win', 'Futur I: ćemo + infinitive.']]
    }, {
      title: 'Sports Equipment',
      pairs: [['Gde su mi patike?', 'Where are my sneakers?', 'Patike is a feminine plural noun.'], ['Uzmi loptu', 'Take the ball', 'Uzmi is the informal imperative.'], ['Novi reket i lopta', 'A new racket and a ball', 'Novi agrees with reket (masc.).'], ['Trener mi je dao dres', 'The coach gave me a jersey', 'Dative mi ("to me"); dao is the past of dati.'], ['Stavi kapu, hladno je', 'Put on a cap, it is cold', 'Stavi is the imperative; kapa is feminine.'], ['Čuvaj opremu', 'Take care of the equipment', 'Čuvaj is the imperative of čuvati.']]
    }, {
      title: 'Injuries & Recovery',
      pairs: [['Povredio sam nogu', 'I injured my leg', 'Povredio agrees with a male speaker; noga is feminine.'], ['Boli me koleno', 'My knee hurts', 'Koleno is neuter: boli me (singular).'], ['Stavi led na povredu', 'Put ice on the injury', 'Na + accusative: na povredu.'], ['Treba mi odmor', 'I need rest', 'Dative construction: treba mi.'], ['Idem kod fizioterapeuta', 'I am going to the physiotherapist', 'Kod + genitive for going to someone.'], ['Oporavljam se polako', 'I am recovering slowly', 'Oporavljati se = to recover.']]
    }, {
      title: 'Sports Small Talk',
      pairs: [['Treniraš nešto?', 'Do you train anything?', 'Informal question with the -š ending.'], ['Joga ili teretana?', 'Yoga or the gym?', 'Ili = "or".'], ['Navijaš za koga?', 'Who do you support?', 'Za koga = for whom (accusative).'], ['Volim da gledam košarku', 'I like watching basketball', 'Volim da + present.'], ['Jesi li bio na utakmici?', 'Were you at the match?', 'Jesi li bio = informal past question (masc.).'], ['Da, bilo je super', 'Yes, it was great', 'Neuter: bilo je super.']]
    }]
  }, {
    unitTitle: 'Errands & Public Services',
    subtitle: 'Post office, bank, police, city hall, phone calls and queues',
    lessons: [{
      title: 'At the Post Office',
      pairs: [['Hoću da pošaljem paket', 'I want to send a package', 'Hoću da + present = "I want to".'], ['Koliko košta poštarina?', 'How much is the postage?', 'Poštarina is feminine.'], ['Treba mi koverta', 'I need an envelope', 'Dative construction: treba mi.'], ['Pošaljite mi to preporučeno', 'Send it registered for me', 'Preporučeno = registered mail.'], ['Gde se podiže pošta?', 'Where do I pick up the mail?', 'Podiže se = "is picked up" (reflexive).'], ['Napišite adresu jasno', 'Write the address clearly', 'Adresa is feminine; jasno is an adverb.']]
    }, {
      title: 'At the Bank',
      pairs: [['Hoću da podignem novac', 'I want to withdraw money', 'Podignem is the present after da.'], ['Koji je kurs evra?', 'What is the euro exchange rate?', 'Kurs = exchange rate.'], ['Mogu li da platim karticom?', 'Can I pay by card?', 'Karticom is instrumental ("by card").'], ['Otvorio sam račun', 'I opened an account', 'Račun = account (also "bill").'], ['Treba mi PIN kod', 'I need a PIN code', 'Kod is masculine.'], ['Bankomat ne radi', 'The ATM is not working', 'Ne radi = "is not working".']]
    }, {
      title: 'Police & Documents',
      pairs: [['Izgubio sam pasoš', 'I lost my passport', 'Izgubio agrees with a male speaker.'], ['Prijavio sam krađu', 'I reported the theft', 'Krađa is feminine.'], ['Gde je najbliža policijska stanica?', 'Where is the nearest police station?', 'Policijska stanica = police station.'], ['Potrebna mi je lična karta', 'I need an ID card', 'Potrebna agrees with karta (fem.).'], ['Popunite ovaj formular', 'Fill in this form', 'Formular is masculine.'], ['Hvala na pomoći', 'Thank you for your help', 'Na + locative: na pomoći.']]
    }, {
      title: 'City Hall & Paperwork',
      pairs: [['Idem u opštinu', 'I am going to the city hall', 'Opština = municipality / local office.'], ['Gde je šalter za prijavu?', 'Where is the registration desk?', 'Šalter = counter/window.'], ['Koliko se čeka?', 'How long is the wait?', 'Se čeka = "one waits".'], ['Uzimam broj i čekam red', 'I take a number and wait in line', 'Red = queue/line.'], ['Treba mi overa dokumenta', 'I need a document certification', 'Overa = certification of a document.'], ['Dođite ponovo sutra', 'Come again tomorrow', 'Dođite is the polite imperative.']]
    }, {
      title: 'Calling Services',
      pairs: [['Dobar dan, ovde Petrović', 'Good day, this is Petrović', 'Ovde = "this is" on the phone.'], ['Molim vas, sačekajte trenutak', 'Please wait a moment', 'Sačekajte is the polite imperative.'], ['Veza je loša', 'The connection is bad', 'Veza = connection/line.'], ['Možete li da ponovite?', 'Can you repeat?', 'Možete li + da + present.'], ['Ostavljam poruku', 'I am leaving a message', 'Poruka is feminine.'], ['Javiću vam se sutra', 'I will get back to you tomorrow', 'Javiti se = to get in touch.']]
    }, {
      title: 'Queues & Waiting',
      pairs: [['Koliko dugo se čeka?', 'How long is the wait?', 'Dugo = long (time).'], ['Ko je poslednji u redu?', 'Who is last in line?', 'Poslednji agrees with "ko" (masc.).'], ['Izvinite, da li ste na redu?', 'Excuse me, are you in line?', 'Na redu = in the queue.'], ['Sačekajte kod klupe', 'Wait by the bench', 'Kod + genitive = "by/near".'], ['Brojevi se zovu po redu', 'Numbers are called in order', 'Po redu = in order.'], ['Hvala, strpljivi ste', 'Thank you, you are patient', 'Strpljivi is the polite/plural form.']]
    }, {
      title: 'Lost & Found',
      pairs: [['Našao sam novčanik', 'I found a wallet', 'Našao is the past of naći.'], ['Da li je neko predao torbu?', 'Did anyone hand in a bag?', 'Predati = to hand in.'], ['Opišite šta je unutra', 'Describe what is inside', 'Unutra = inside.'], ['To je moj kišobran', 'That is my umbrella', 'Kišobran is masculine.'], ['Gde je izgubljeno-nađeno?', 'Where is the lost and found?', 'Izgubljeno-nađeno = lost and found.'], ['Plaća se kazna?', 'Is there a fine to pay?', 'Kazna = fine/penalty.']]
    }, {
      title: 'Emergencies & Services',
      pairs: [['Pozovite hitnu pomoć', 'Call the ambulance', 'Hitna pomoć = emergency services.'], ['Detektor dima se upalio', 'The smoke detector went off', 'Dim = smoke.'], ['Nema vode u zgradi', 'There is no water in the building', 'Nema + genitive.'], ['Kome da se žalim?', 'Who should I complain to?', 'Žaliti se + dative (kome).'], ['Popravka je hitna', 'The repair is urgent', 'Popravka = repair; hitna agrees (fem.).'], ['Hvala, to bi bilo sve', 'Thanks, that would be all', 'Bi bilo = conditional "would be".']]
    }]
  }, {
    unitTitle: 'Languages & Learning',
    subtitle: 'Talk about languages, grammar, study habits and progress',
    lessons: [{
      title: 'Languages & Countries',
      pairs: [['Govorim engleski i srpski', 'I speak English and Serbian', 'Language names are not capitalised in Serbian.'], ['Koji jezik učiš?', 'Which language are you learning?', 'Jezik = language; učiš = informal "you learn".'], ['Maternji jezik mi je srpski', 'My native language is Serbian', 'Maternji jezik = native language.'], ['Razumem malo nemački', 'I understand a little German', 'Malo = a little.'], ['Srpski se piše na dva pisma', 'Serbian is written in two scripts', 'Pismo = script/alphabet.'], ['Da li govoriš ruski?', 'Do you speak Russian?', 'Da li introduces a yes/no question.']]
    }, {
      title: 'How Do You Say...?',
      pairs: [['Kako se kaže "thank you" na srpskom?', 'How do you say "thank you" in Serbian?', 'Kaže se = "it is said".'], ['Šta znači ova reč?', 'What does this word mean?', 'Znači = "means".'], ['Možeš li da ponoviš?', 'Can you repeat?', 'Možeš li is informal.'], ['Govori malo sporije, molim te', 'Speak a little slower, please', 'Sporije = slower (comparative adverb).'], ['Ne razumem, možeš li da napišeš?', 'I do not understand, can you write it?', 'Napišeš = you write (present after da).'], ['Kako se izgovara ovo?', 'How is this pronounced?', 'Izgovara se = "it is pronounced".']]
    }, {
      title: 'Grammar Words',
      pairs: [['Glagol, imenica, pridev', 'Verb, noun, adjective', 'Grammar terms used throughout this app.'], ['Muški, ženski i srednji rod', 'Masculine, feminine and neuter gender', 'Rod = gender.'], ['Jednina i množina', 'Singular and plural', 'Jednina = singular; množina = plural.'], ['Nesvršeni i svršeni glagoli', 'Imperfective and perfective verbs', 'Glagolski vid = verb aspect.'], ['Padeži menjaju nastavke', 'Cases change the endings', 'Nastavak = ending.'], ['Rečenica ima subjekat i objekat', 'A sentence has a subject and an object', 'Rečenica = sentence.']]
    }, {
      title: 'Study Habits',
      pairs: [['Učim svaki dan pola sata', 'I study half an hour every day', 'Pola sata = half an hour.'], ['Ponavljam stare lekcije', 'I review old lessons', 'Ponavljati = to review/repeat.'], ['Napravio sam plan učenja', 'I made a study plan', 'Učenje = studying (noun).'], ['Zapisujem nove reči', 'I write down new words', 'Zapisivati = to note down.'], ['Vežbam izgovor naglas', 'I practise pronunciation out loud', 'Naglas = out loud.'], ['Napredujem polako, ali sigurno', 'I am progressing slowly but surely', 'Napredovati = to progress.']]
    }, {
      title: 'School & Self-Study',
      pairs: [['Predavanje počinje u devet', 'The lecture starts at nine', 'Predavanje = lecture.'], ['Ispit je sledeće nedelje', 'The exam is next week', 'Ispit = exam.'], ['Učim sam kod kuće', 'I study on my own at home', 'Sam = on my own (masc.).'], ['Kurs traje tri meseca', 'The course lasts three months', 'Trajati = to last.'], ['Radi domaći zadatak', 'He is doing homework', 'Domaći zadatak = homework.'], ['Profesor je objasnio pravilo', 'The professor explained the rule', 'Pravilo = rule.']]
    }, {
      title: 'Books & Resources',
      pairs: [['Knjiga, audio i kartice', 'Book, audio and flashcards', 'Knjiga = book.'], ['Gde mogu da kupim udžbenik?', 'Where can I buy the textbook?', 'Udžbenik = textbook.'], ['Preporučujete li nešto lakše?', 'Do you recommend something easier?', 'Preporučujete li = polite question.'], ['Vežba je na strani dvadeset', 'The exercise is on page twenty', 'Strana = page.'], ['Čitam priču na srpskom', 'I read a story in Serbian', 'Na srpskom = in Serbian.'], ['Gledam film sa titlovima', 'I watch a film with subtitles', 'Titl = subtitle.']]
    }, {
      title: 'Translation & Practice',
      pairs: [['Prevedi mi ovu rečenicu', 'Translate this sentence for me', 'Prevesti = to translate.'], ['Ovaj izraz nema direktan prevod', 'This expression has no direct translation', 'Prevod = translation.'], ['Zvuči bolje na srpskom', 'It sounds better in Serbian', 'Zvuči = "sounds".'], ['Probaj da kažeš to naglas', 'Try to say it out loud', 'Probaj is the informal imperative.'], ['Nisam siguran da razumem', 'I am not sure I understand', 'Siguran agrees with a male speaker.'], ['Odlično, sad razumem!', 'Great, now I understand!', 'Sad = now.']]
    }, {
      title: 'Progress & Goals',
      pairs: [['Napredak je vidljiv', 'The progress is visible', 'Napredak is masculine.'], ['Savladao sam prvu jedinicu', 'I mastered the first unit', 'Jedinicu is the accusative of jedinica.'], ['Cilj mi je da govorim tečno', 'My goal is to speak fluently', 'Da + present after cilj mi je.'], ['Treba mi još vežbe', 'I need more practice', 'Još = more/still.'], ['Položio sam ispit!', 'I passed the exam!', 'Položiti = to pass an exam.'], ['Srećno sa učenjem!', 'Good luck with your studies!', 'Srećno = good luck.']]
    }]
  }, {
    unitTitle: 'Cars & Driving',
    subtitle: 'Driving licence, fuel, traffic, repairs and parking',
    lessons: [{
      title: 'The Driving Licence',
      pairs: [['Imam vozačku dozvolu', 'I have a driving licence', 'Vozačka dozvola = driving licence (fem.).'], ['Položio sam vozački ispit', 'I passed the driving test', 'Vozački ispit = driving exam.'], ['Vozim već pet godina', 'I have been driving for five years', 'Već = already / for (with time).'], ['Ne vozim noću', 'I do not drive at night', 'Noću = at night (adverb).'], ['Treba mi auto-škola', 'I need a driving school', 'Auto-škola = driving school.'], ['Pravila su važna', 'The rules are important', 'Pravilo = rule (neut.).']]
    }, {
      title: 'At the Petrol Station',
      pairs: [['Gde je pumpa?', 'Where is the petrol station?', 'Pumpa = petrol station / pump.'], ['Napunite rezervoar, molim', 'Fill the tank, please', 'Rezervoar = tank.'], ['Koliko košta dizel?', 'How much does diesel cost?', 'Dizel is masculine.'], ['Plaćam na kasi', 'I pay at the till', 'Na kasi = at the cash desk.'], ['Proverite ulje i gume', 'Check the oil and tyres', 'Ulje = oil; guma = tyre.'], ['Imate li vodu za pranje stakla?', 'Do you have windscreen washer fluid?', 'Staklo = glass / windscreen.']]
    }, {
      title: 'Traffic & Signs',
      pairs: [['Skrenite desno na semaforu', 'Turn right at the traffic light', 'Semafor = traffic light.'], ['Zabranjeno je parkiranje', 'Parking is forbidden', 'Zabranjeno = forbidden (neut.).'], ['Pratite znak za jednosmernu ulicu', 'Follow the one-way street sign', 'Jednosmerna ulica = one-way street.'], ['Pazi, pešački prelaz!', 'Careful, pedestrian crossing!', 'Pazi is the informal imperative.'], ['Ograničenje je 50 na sat', 'The limit is 50 per hour', 'Na sat = per hour.'], ['Gde je najbliži kružni tok?', 'Where is the nearest roundabout?', 'Kružni tok = roundabout.']]
    }, {
      title: 'In the Car',
      pairs: [['Veži pojas', 'Fasten your seatbelt', 'Pojas = seatbelt.'], ['Upali svetla', 'Turn on the lights', 'Upali is the imperative.'], ['Prozor se ne zatvara', 'The window does not close', 'Prozor = window.'], ['Klima ne radi dobro', 'The air conditioning is not working well', 'Klima = air conditioning.'], ['Gde je menjalica?', 'Where is the gear stick?', 'Menjalica = gearbox.'], ['Imamo rezervnu gumu', 'We have a spare tyre', 'Rezervna guma = spare tyre.']]
    }, {
      title: 'Repairs & Problems',
      pairs: [['Auto se pokvario', 'The car broke down', 'Pokvario = broke (masc.).'], ['Guma je prazna', 'The tyre is flat', 'Prazna agrees with guma (fem.).'], ['Treba mi mehaničar', 'I need a mechanic', 'Mehaničar = mechanic.'], ['Koliko košta popravka?', 'How much does the repair cost?', 'Popravka = repair (fem.).'], ['Akumulator je slab', 'The battery is weak', 'Akumulator = car battery.'], ['Motor pravi čudan zvuk', 'The engine makes a strange noise', 'Zvuk = sound / noise.']]
    }, {
      title: 'Parking',
      pairs: [['Da li ima slobodno mesto?', 'Is there a free space?', 'Mesto = space / place.'], ['Parkiram u garaži', 'I park in the garage', 'U + locative: u garaži.'], ['Koliko je za sat vremena?', 'How much is it per hour?', 'Za sat vremena = for an hour.'], ['Ova karta važi dva sata', 'This ticket is valid for two hours', 'Važiti = to be valid.'], ['Pauk mi je odneo auto', 'The tow truck took my car', 'Pauk = tow truck (literally "spider").'], ['Ostavite broj telefona', 'Leave a phone number', 'Broj = number.']]
    }, {
      title: 'A Road Trip',
      pairs: [['Idemo na putovanje autom', 'We are going on a road trip', 'Autom = by car (instrumental).'], ['Koliko traje put do mora?', 'How long does the trip to the sea take?', 'Put = trip / road.'], ['Napravimo pauzu za kafu', 'Let us take a coffee break', 'Napravimo = let us make (1st plural).'], ['Gde možemo da prenoćimo?', 'Where can we stay overnight?', 'Prenoćiti = to stay the night.'], ['Put je zakrčen', 'The road is congested', 'Zakrčen = congested.'], ['Stigli smo za četiri sata', 'We arrived in four hours', 'Stići = to arrive.']]
    }, {
      title: 'Accident & Insurance',
      pairs: [['Imali smo udes', 'We had an accident', 'Udes = traffic accident.'], ['Da li je neko povređen?', 'Is anyone injured?', 'Povređen = injured.'], ['Pozovite policiju i osiguranje', 'Call the police and insurance', 'Osiguranje = insurance.'], ['Popunite evropski izveštaj', 'Fill in the European accident report', 'Izveštaj = report.'], ['Moje osiguranje pokriva štetu', 'My insurance covers the damage', 'Šteta = damage.'], ['Ostanite na mestu udesa', 'Stay at the scene of the accident', 'Mesto = place / scene.']]
    }]
  }, {
    unitTitle: 'Love & Relationships',
    subtitle: 'Dating, compliments, living together, arguing and weddings',
    lessons: [{
      title: 'Meeting Someone',
      pairs: [['Drago mi je što te upoznajem', 'Nice to meet you', 'Upoznajem = I meet (present).'], ['Odakle se znamo?', 'How do we know each other?', 'Znamo se = "we know each other".'], ['Čime se baviš?', 'What do you do?', 'Baviti se = to do / be engaged in.'], ['Da li si slobodan večeras?', 'Are you free tonight?', 'Slobodan agrees with a male addressee.'], ['Hoćeš li na kafu?', 'Do you want to go for a coffee?', 'Hoćeš li = informal question.'], ['Lepo izgledaš', 'You look nice', 'Izgledaš = you look.']]
    }, {
      title: 'Dating & Compliments',
      pairs: [['Sviđaš mi se', 'I like you', 'Sviđaš mi se = literally "you please me".'], ['Imaš prelepe oči', 'You have beautiful eyes', 'Oko = eye; plural oči is feminine.'], ['Hajde da prošetamo', 'Let us take a walk', 'Hajde da + present = suggestion.'], ['Ovo je bila divna večer', 'This was a lovely evening', 'Divna agrees with večer (fem.).'], ['Vidimo se ponovo?', 'Shall we meet again?', 'Ponovo = again.'], ['Ne žurim, ali mi se dopadaš', 'I am not rushing, but I like you', 'Dopadati se = to like.']]
    }, {
      title: 'Getting Serious',
      pairs: [['Da li želiš da budemo zajedno?', 'Do you want us to be together?', 'Budemo = be (present after da).'], ['Deca i brak ili nešto drugo?', 'Children and marriage, or something else?', 'Brak = marriage.'], ['Upoznajem tvoju porodicu', 'I am meeting your family', 'Porodica = family.'], ['Usrećuješ me', 'You make me happy', 'Usrećivati = to make happy.'], ['Imam poverenja u tebe', 'I trust you', 'Poverenje = trust.'], ['Prijatelji smo prvo, pa sve ostalo', 'We are friends first, everything else after', 'Prvo... pa... = first..., then...']]
    }, {
      title: 'Living Together',
      pairs: [['Uselili smo se zajedno', 'We moved in together', 'Useliti se = to move in.'], ['Delimo kiriju', 'We share the rent', 'Kirija = rent.'], ['Ko pere sudove?', 'Who washes the dishes?', 'Sudovi = dishes (plural).'], ['Da li pas sme u kuću?', 'Is the dog allowed in the house?', 'Smeti = to be allowed.'], ['Treba nam veći stan', 'We need a bigger flat', 'Stan = flat / apartment.'], ['Navikli smo se jedno na drugo', 'We got used to each other', 'Naviknuti se na = to get used to.']]
    }, {
      title: 'Arguments',
      pairs: [['Moramo da razgovaramo', 'We need to talk', 'Moramo = we must.'], ['Nisam hteo da te povredim', 'I did not mean to hurt you', 'Hteo agrees with a male speaker.'], ['Razumem tvoj ugao gledišta', 'I understand your point of view', 'Ugao gledišta = point of view.'], ['Izvinjavam se iskreno', 'I apologise sincerely', 'Iskreno = sincerely.'], ['Hajde da napravimo kompromis', 'Let us make a compromise', 'Kompromis = compromise.'], ['Volim te, uprkos svemu', 'I love you despite everything', 'Uprkos + dative: svemu.']]
    }, {
      title: 'Family & Friends',
      pairs: [['Moji roditelji te pozdravljaju', 'My parents send their regards', 'Pozdravljati = to greet.'], ['Tvoj brat je duhovit', 'Your brother is funny', 'Duhovit = witty.'], ['Da li se slažeš sa sestrom?', 'Do you get along with your sister?', 'Slagati se sa = to get along with.'], ['Kumovi dolaze na ručak', 'The godparents are coming to lunch', 'Kumovi = godparents / witnesses.'], ['Prijateljica mi je rekla...', 'My friend told me...', 'Prijateljica = female friend.'], ['Svi te vole', 'Everyone loves you', 'Svi = everyone.']]
    }, {
      title: 'Wedding',
      pairs: [['Hoćeš li da se udaš za mene?', 'Will you marry me? (to a woman)', 'Udati se za = for a woman to marry.'], ['Verili smo se', 'We got engaged', 'Veriti se = to get engaged.'], ['Svatovi su veseli', 'The wedding party is cheerful', 'Svatovi = wedding guests.'], ['Kum je održao govor', 'The best man gave a speech', 'Kum = best man / godfather.'], ['Medeni mesec na Zlatiboru', 'Honeymoon on Zlatibor', 'Medeni mesec = honeymoon.'], ['Čestitamo, mladenci!', 'Congratulations, newlyweds!', 'Mladenci = newlyweds.']]
    }, {
      title: 'Long-Distance & Goodbyes',
      pairs: [['Vidimo se samo vikendom', 'We see each other only on weekends', 'Vikendom = on weekends.'], ['Nedostaješ mi', 'I miss you', 'Nedostajati = to be missed.'], ['Šaljem ti sliku', 'I am sending you a picture', 'Slika = picture.'], ['Kada se vraćaš?', 'When are you coming back?', 'Vraćati se = to return.'], ['Ostajemo u kontaktu', 'We will stay in touch', 'Kontakt = contact.'], ['Čuvaj se, ljubavi', 'Take care, love', 'Ljubav = love; vocative ljubavi.']]
    }]
  }, {
    unitTitle: 'Traditions & Holidays',
    subtitle: 'Celebrations, customs, gifts and family gatherings',
    lessons: [{
      title: 'Holidays & Celebrations',
      pairs: [['Srećna Nova godina!', 'Happy New Year!', 'Nova godina = New Year (fem.).'], ['Srećan Božić!', 'Merry Christmas!', 'Božić is masculine.'], ['Srećan Uskrs!', 'Happy Easter!', 'Uskrs is masculine.'], ['Rođendan mi je u martu', 'My birthday is in March', 'U + locative for months: u martu.'], ['Čestitam ti rođendan!', 'Happy birthday to you!', 'Čestitati = to congratulate.'], ['Slava je porodični praznik', 'Slava is a family celebration', 'Slava is a Serbian family patron-saint day.']]
    }, {
      title: 'Slava & Family Customs',
      pairs: [['Ove godine slavimo kod bake', 'This year we celebrate at grandma\'s', 'Kod + genitive for "at someone\'s place".'], ['Doneli smo kolač i vino', 'We brought cake and wine', 'Doneli = brought (past).'], ['Sveštenik čita molitvu', 'The priest reads a prayer', 'Molitva = prayer.'], ['Nek se preseče slavski kolač', 'Let the slava cake be cut', 'Preseče = cut (verb).'], ['Gosti ostaju do večere', 'Guests stay until dinner', 'Do + genitive: do večere.'], ['Hvala na gostoprimstvu', 'Thank you for the hospitality', 'Gostoprimstvo = hospitality.']]
    }, {
      title: 'Christmas & New Year',
      pairs: [['Kitimo jelku', 'We are decorating the tree', 'Jelka = Christmas tree.'], ['Bakina čarapa je puna poklona', 'Grandma\'s stocking is full of gifts', 'Poklon = gift.'], ['Deda Mraz nosi poklone', 'Santa Claus brings gifts', 'Deda Mraz = Santa Claus.'], ['Palimo prskalice u ponoć', 'We set off fireworks at midnight', 'Prskalica = firecracker.'], ['Nova godina se dočekuje sa porodicom', 'New Year is welcomed with family', 'Dočekati = to welcome (a holiday).'], ['Obećavam da ću vežbati više', 'I promise I will practise more', 'Obećavati = to promise.']]
    }, {
      title: 'Easter & Spring',
      pairs: [['Farbamo jaja', 'We are dyeing eggs', 'Jaje = egg (neut.); plural jaja.'], ['Jaja se kucaju jaje o jaje', 'Eggs are tapped against each other', 'Kucati = to tap/knock.'], ['Uskršnji ručak sa porodicom', 'Easter lunch with the family', 'Uskršnji = Easter (adj.).'], ['Prvi maj je praznik rada', 'May 1st is Labour Day', 'Praznik rada = Labour Day.'], ['Proleće je počelo', 'Spring has begun', 'Proleće = spring.'], ['Idemo na uranak', 'We are going on an Easter morning outing', 'Uranak = getting up before dawn on Easter.']]
    }, {
      title: 'Gifts & Wishes',
      pairs: [['Kupila sam ti mali poklon', 'I bought you a small gift', 'Kupila agrees with a female speaker.'], ['Želim ti sreću i zdravlje', 'I wish you happiness and health', 'Želim ti = I wish you.'], ['Neka ti se ostvare želje', 'May your wishes come true', 'Ostvariti se = to come true.'], ['Zapalio sam sveću za tebe', 'I lit a candle for you', 'Sveća = candle.'], ['Poklon je umotan u papir', 'The gift is wrapped in paper', 'Umotan = wrapped.'], ['To je simboličan dar', 'It is a symbolic gift', 'Dar = gift (formal).']]
    }, {
      title: 'Invitations',
      pairs: [['Dolaziš na proslavu?', 'Are you coming to the celebration?', 'Proslava = celebration.'], ['Proslava počinje u sedam', 'The celebration starts at seven', 'Počinjati = to start.'], ['Ponesi nešto slatko', 'Bring something sweet', 'Poneti = to bring along.'], ['Obuci se lepo', 'Dress nicely', 'Obući se = to dress.'], ['Biće muzika i kolača', 'There will be music and cake', 'Biće = there will be.'], ['Vidimo se na slavi', 'See you at the slava', 'Slavi = locative of slava.']]
    }, {
      title: 'Customs & Superstitions',
      pairs: [['Ne otvaraj kišobran u kući', 'Do not open an umbrella in the house', 'A common superstition: it brings bad luck.'], ['Kucam u drvo da se ne urekne', 'I knock on wood so it is not jinxed', 'Ureći se = to jinx.'], ['Crna mačka prelazi put', 'A black cat crosses the road', 'Prelazi = crosses.'], ['Ne sme se zviždati uveče', 'You should not whistle in the evening', 'Zviždati = to whistle.'], ['Bacam so preko ramena', 'I throw salt over my shoulder', 'Rame = shoulder; plural ramena.'], ['To donosi sreću', 'That brings luck', 'Sreća = luck / happiness.']]
    }, {
      title: 'Special Occasions',
      pairs: [['Srećna godišnjica!', 'Happy anniversary!', 'Godišnjica = anniversary.'], ['Čestitamo na diplomiranju!', 'Congratulations on graduating!', 'Diplomiranje = graduation.'], ['Nazdravimo za mladence', 'Let us toast to the young couple', 'Nazdraviti = to toast.'], ['Živeli!', 'Cheers!', 'A common toast (literally "may you live").'], ['Uživaj u proslavi', 'Enjoy the celebration', 'Uživati u + locative.'], ['Hvala što ste došli', 'Thank you for coming', 'Što + present = "for coming".']]
    }]
  }, {
    unitTitle: 'Pets & Animals',
    subtitle: 'Dogs, cats, vets and life with a pet',
    lessons: [{
      title: 'Pets at Home',
      pairs: [['Imam psa i mačku', 'I have a dog and a cat', 'Pas = dog (masc.), mačka = cat (fem.).'], ['Pas se zove Baki', 'The dog is called Baki', 'Zove se = "is called".'], ['Mačka spava na kauču', 'The cat sleeps on the sofa', 'Na + locative: na kauču.'], ['Ljubimci su deo porodice', 'Pets are part of the family', 'Ljubimac = pet.'], ['Cica voli da se igra', 'Kitty likes to play', 'Cica = kitty (childish).'], ['Papagaj mnogo peva', 'The parrot sings a lot', 'Papagaj = parrot.']]
    }, {
      title: 'Feeding & Care',
      pairs: [['Hranim psa uveče', 'I feed the dog in the evening', 'Hraniti = to feed.'], ['Voda mora biti sveža', 'The water must be fresh', 'Morati = must; sveža agrees with voda (fem.).'], ['Mačke same idu u toalet', 'Cats use the litter tray on their own', 'Toalet = toilet / litter tray.'], ['Četkam dlaku svaki dan', 'I brush the coat every day', 'Dlaka = fur / coat.'], ['Kupam psa jednom mesečno', 'I bathe the dog once a month', 'Jednom mesečno = once a month.'], ['Treba ga sterilisati', 'It should be neutered', 'Sterilisati = to neuter / spay.']]
    }, {
      title: 'Walks & Training',
      pairs: [['Šetam psa u parku', 'I walk the dog in the park', 'Šetati = to walk.'], ['Povodac i ogrlica', 'Leash and collar', 'Povodac = leash; ogrlica = collar.'], ['Sedni! Donji! Aport!', 'Sit! Lie down! Fetch!', 'Common dog commands (imperatives).'], ['Pas sluša komandu', 'The dog obeys a command', 'Komanda = command.'], ['Ne vuci povodac', 'Do not pull the leash', 'Vuči = pull (imperative).'], ['Mačka koristi grebalicu', 'The cat uses the scratching post', 'Grebalica = scratching post.']]
    }, {
      title: 'At the Vet',
      pairs: [['Pas ima temperaturu', 'The dog has a fever', 'Temperatura = fever / temperature.'], ['Idem kod veterinara', 'I am going to the vet', 'Kod + genitive: kod veterinara.'], ['Da li je vakcinisan?', 'Is he vaccinated?', 'Vakcinisan = vaccinated.'], ['Mačka ne jede ništa', 'The cat is not eating anything', 'Ništa = nothing.'], ['Treba joj tableta?', 'Does she need a tablet?', 'JoJ = to her (dative).'], ['Kontrola je za mesec dana', 'The check-up is in a month', 'Za mesec dana = in a month.']]
    }, {
      title: 'Behaviour & Problems',
      pairs: [['Pas laje na komšiju', 'The dog barks at the neighbour', 'Lajati = to bark.'], ['Mačka grebe nameštaj', 'The cat scratches the furniture', 'Grebe = scratches.'], ['Pas je pobegao iz dvorišta', 'The dog escaped from the yard', 'Pobeći = to escape.'], ['Ne sme na krevet', 'He is not allowed on the bed', 'Sme = is allowed.'], ['Mačka se boji usisivača', 'The cat is afraid of the vacuum cleaner', 'Bojati se = to fear.'], ['Pas mnogo linja', 'The dog sheds a lot', 'Linjati se = to shed fur.']]
    }, {
      title: 'Adopting a Pet',
      pairs: [['Udomili smo mače iz azila', 'We adopted a kitten from the shelter', 'Azil = shelter.'], ['Tražim novi dom za psa', 'I am looking for a new home for the dog', 'Dom = home.'], ['Ima li mikročip?', 'Does it have a microchip?', 'Mikročip = microchip.'], ['Pas je bio lutalica', 'The dog was a stray', 'Lutalica = stray.'], ['Volonteri pomažu životinjama', 'Volunteers help animals', 'Životinja = animal.'], ['Pravilo je da se čipuje', 'The rule is that it must be chipped', 'Čipovati = to chip.']]
    }, {
      title: 'Talking About Animals',
      pairs: [['Volim životinje', 'I love animals', 'Životinje = animals (fem. plural).'], ['Koju rasu preporučuješ?', 'Which breed do you recommend?', 'Rasa = breed.'], ['Pas je miran i umiljat', 'The dog is calm and affectionate', 'Umiljat = affectionate.'], ['Mačka je znatiželjna', 'The cat is curious', 'Znatiželjan = curious.'], ['Da li je dobar sa decom?', 'Is he good with children?', 'Dobar = good (masc.).'], ['Sve životinje zaslužuju ljubav', 'All animals deserve love', 'Zasluživati = to deserve.']]
    }, {
      title: 'At the Zoo',
      pairs: [['Idemo u zoo vrt', 'We are going to the zoo', 'Zoo vrt = zoo.'], ['Lav spava u hladu', 'The lion sleeps in the shade', 'Hlad = shade.'], ['Majmuni se igraju', 'The monkeys are playing', 'Majmun = monkey.'], ['Ne hranite životinje', 'Do not feed the animals', 'Ne + imperative = prohibition.'], ['Slon je ogroman', 'The elephant is huge', 'Ogroman = huge.'], ['Pčele prave med', 'Bees make honey', 'Med = honey.']]
    }]
  }, {
    unitTitle: 'Games & Entertainment',
    subtitle: 'Board games, video games, quizzes and nights out',
    lessons: [{
      title: 'Board Games',
      pairs: [['Igramo društvenu igru', 'We are playing a board game', 'Društvena igra = board game.'], ['Baci kocku', 'Roll the dice', 'Kocka = dice / cube.'], ['Ti si na potezu', 'It is your turn', 'Potez = move / turn.'], ['Pravila su jednostavna', 'The rules are simple', 'Pravilo = rule.'], ['Varate!', 'You are cheating!', 'Varati = to cheat.'], ['Pobednik ide prvi', 'The winner goes first', 'Pobednik = winner.']]
    }, {
      title: 'Video Games',
      pairs: [['Igram igricu na konzoli', 'I am playing a game on the console', 'Konzola = console.'], ['Koja je tvoja omiljena igra?', 'What is your favourite game?', 'Omiljen = favourite.'], ['Kontroler se puni', 'The controller is charging', 'Puniti se = to charge.'], ['Ova misija je teška', 'This mission is hard', 'Misija = mission.'], ['Igra mi se zamrzla', 'My game froze', 'Zamrznuti = to freeze.'], ['Igraj sa slušalicama', 'Play with headphones', 'Slušalice = headphones.']]
    }, {
      title: 'Chess & Cards',
      pairs: [['Šah je igra misli', 'Chess is a game of thought', 'Misao = thought.'], ['Šah-mat!', 'Checkmate!', 'Šah-mat = checkmate.'], ['Igraš belog ili crnog?', 'Are you playing white or black?', 'Belog / crnog = accusative of beli / crni.'], ['Delimo karte', 'We are dealing the cards', 'Deliti = to deal / share.'], ['Imam dobru ruku', 'I have a good hand', 'Ruka = hand (cards).'], ['Nek se meša špil', 'Let the deck be shuffled', 'Špil = deck.']]
    }, {
      title: 'Trivia & Quiz Night',
      pairs: [['Koje je glavno mesto Srbije?', 'What is the capital of Serbia?', 'Glavni grad = capital.'], ['Znam ovaj odgovor!', 'I know this answer!', 'Odgovor = answer.'], ['Možda je Beograd', 'Maybe it is Belgrade', 'Možda = maybe.'], ['Naš tim vodi', 'Our team is leading', 'Voditi = to lead.'], ['Koliko poena nosi pitanje?', 'How many points is the question worth?', 'Poen = point.'], ['Sledeće pitanje, molim', 'Next question, please', 'Sledeće = next.']]
    }, {
      title: 'Parties & Fun',
      pairs: [['Idemo na žurku u subotu', 'We are going to a party on Saturday', 'Žurka = party (colloquial).'], ['Pusti muziku', 'Play the music', 'Pustiti = to play / let.'], ['Igra se karaoke', 'Karaoke is being played', 'Se igra = is played.'], ['Napravimo piknik', 'Let us have a picnic', 'Piknik = picnic.'], ['Vidimo se tamo u devet', 'See you there at nine', 'Tamo = there.'], ['Ostajemo do jutra', 'We are staying until morning', 'Do jutra = until morning.']]
    }, {
      title: 'Kids Games',
      pairs: [['Igramo se žmurke', 'We are playing hide and seek', 'Žmurka = hide and seek.'], ['Jedan, dva, tri - sad tražim!', 'One, two, three - I am looking now!', 'Tražim = I search.'], ['Igraj se napolju', 'Play outside', 'Napolju = outside.'], ['Delimo se u timove', 'We are splitting into teams', 'Tim = team.'], ['Moja lopta je nova', 'My ball is new', 'Lopta = ball.'], ['Bez varanja!', 'No cheating!', 'Bez + genitive: bez varanja.']]
    }, {
      title: 'Winning & Losing',
      pairs: [['Pobedio sam!', 'I won!', 'Pobedio = won (masc.).'], ['Izgubio sam iz zabave', 'I lost for fun', 'Iz zabave = for fun.'], ['Bilo je nerešeno', 'It was a draw', 'Nerešeno = draw.'], ['Igrajmo opet', 'Let us play again', 'Opet = again.'], ['Dobro si igrao', 'You played well', 'Igrao = played (masc.).'], ['Nije važno ko pobedi', 'It does not matter who wins', 'Važno = important.']]
    }, {
      title: 'Entertainment Night',
      pairs: [['Šta se večeras dešava?', 'What is happening tonight?', 'Dešavati se = to happen.'], ['Idemo u bioskop ili na koncert?', 'Are we going to the cinema or a concert?', 'Ili = or.'], ['Karte su rasprodate', 'The tickets are sold out', 'Rasprodat = sold out.'], ['Rezervisao sam sto', 'I reserved a table', 'Sto = table.'], ['Koncert počinje u osam', 'The concert starts at eight', 'Koncert = concert.'], ['Bilo je fenomenalno', 'It was phenomenal', 'Neuter: bilo je.']]
    }]
  }, {
    unitTitle: 'Photography & Media',
    subtitle: 'Photos, social media, news, TV, music and phones',
    lessons: [{
      title: 'Taking Photos',
      pairs: [['Slikam pejzaž', 'I am photographing the landscape', 'Slikati = to take photos / paint.'], ['Uslikaj nas zajedno', 'Take a photo of us together', 'Uslikati = to snap.'], ['Stanite, molim vas!', 'Hold still, please!', 'Stanite = stand still / stop.'], ['Blic je prejak', 'The flash is too strong', 'Blic = flash.'], ['Fotografija je mutna', 'The photo is blurry', 'Mutna = blurry (fem.).'], ['Obriši ovu sliku', 'Delete this picture', 'Obrisati = to delete.']]
    }, {
      title: 'The Camera',
      pairs: [['Puna je baterija', 'The battery is full', 'Baterija = battery.'], ['Objektivu treba čišćenje', 'The lens needs cleaning', 'Objektiva = lens.'], ['Slikam telefonom', 'I shoot with my phone', 'Telefonom = instrumental.'], ['Povećaj zum', 'Zoom in', 'Povećati = to zoom in / increase.'], ['Snimam video', 'I am recording a video', 'Snimati = to record.'], ['Gde je stativ?', 'Where is the tripod?', 'Stativ = tripod.']]
    }, {
      title: 'Social Media',
      pairs: [['Objavio sam sliku', 'I posted a picture', 'Objaviti = to publish / post.'], ['Komentari su smešni', 'The comments are funny', 'Komentar = comment.'], ['Lajkujem tvoj post', 'I like your post', 'Lajkovati = to like (loanword).'], ['Pratim te već godinu', 'I have followed you for a year', 'Pratiti = to follow.'], ['Obriši svoj nalog', 'Delete your account', 'Nalog = account.'], ['Podeli ovaj link', 'Share this link', 'Podeliti = to share.']]
    }, {
      title: 'News & Newspapers',
      pairs: [['Čitam vesti onlajn', 'I read the news online', 'Vest = news item.'], ['Naslovni članak je o poplavama', 'The headline article is about floods', 'Poplava = flood.'], ['Novinar postavlja pitanja', 'The journalist asks questions', 'Novinar = journalist.'], ['Slušam radio ujutru', 'I listen to the radio in the morning', 'Radio = radio.'], ['Vesti su ozbiljne', 'The news is serious', 'Ozbiljan = serious.'], ['Pretplatite se na nedeljni pregled', 'Subscribe to the weekly digest', 'Pretplatiti se na = to subscribe to.']]
    }, {
      title: 'TV & Series',
      pairs: [['Gledam seriju uveče', 'I watch a series in the evening', 'Serija = series.'], ['Koja je epizoda bila bolja?', 'Which episode was better?', 'Epizoda = episode.'], ['Titlovi mi smetaju', 'The subtitles bother me', 'Titl = subtitle.'], ['Promeni kanal', 'Change the channel', 'Kanal = channel.'], ['Sledeća sezona izlazi u martu', 'The next season comes out in March', 'Sezona = season (TV).'], ['Ko glumi glavnu ulogu?', 'Who plays the main role?', 'Glumiti = to act.']]
    }, {
      title: 'Music & Podcasts',
      pairs: [['Slušam muziku dok učim', 'I listen to music while studying', 'Dok = while.'], ['Ovaj podkast je zanimljiv', 'This podcast is interesting', 'Podkast = podcast.'], ['Pesma mi se svidela', 'I liked the song', 'Pesma = song.'], ['Pusti sledeću numeru', 'Play the next track', 'Numera = track (colloquial).'], ['Koji žanr voliš?', 'Which genre do you like?', 'Žanr = genre.'], ['Album izlazi sutra', 'The album comes out tomorrow', 'Album = album.']]
    }, {
      title: 'Phones & Messages',
      pairs: [['Poslao sam ti poruku', 'I sent you a message', 'Poruka = message.'], ['Odgovori mi kad stigneš', 'Reply when you arrive', 'Odgovoriti = to reply.'], ['Nema signala ovde', 'There is no signal here', 'Signal = signal.'], ['Utišaj telefon', 'Silence your phone', 'Utišati = to mute.'], ['Video poziv je prekinut', 'The video call dropped', 'Prekinut = interrupted.'], ['Zovi me kasnije', 'Call me later', 'Zvati = to call.']]
    }, {
      title: 'Sharing Content',
      pairs: [['Pošalji mi taj dokument', 'Send me that document', 'Dokument = document.'], ['Link ne radi', 'The link does not work', 'Link = link.'], ['Preuzimam aplikaciju', 'I am downloading the app', 'Preuzimati = to download / take over.'], ['Ovaj video je viralan', 'This video is viral', 'Viralan = viral.'], ['Sve sam sačuvao', 'I saved everything', 'Sačuvati = to save.'], ['Ne verujem svemu što piše', 'I do not believe everything that is written', 'Što = that (relative).']]
    }]
  }, {
    unitTitle: 'Fashion & Style',
    subtitle: 'Clothes, colours, trying things on and caring for them',
    lessons: [{
      title: 'Clothes & Outfits',
      pairs: [['Obuci majicu i farmerke', 'Put on a T-shirt and jeans', 'Obući = to put on; nositi = to wear.'], ['Nosim haljinu večeras', 'I am wearing a dress tonight', 'Haljina = dress.'], ['Jakna je na stolici', 'The jacket is on the chair', 'Jakna = jacket.'], ['Treba mi novi kaput', 'I need a new coat', 'Kaput = coat.'], ['Skini cipele pre ulaska', 'Take off your shoes before entering', 'Skini = take off (imperative).'], ['Ovo odelo mi dobro stoji', 'This suit fits me well', 'Odelo = suit.']]
    }, {
      title: 'Colours & Patterns',
      pairs: [['Volim crnu i belu', 'I like black and white', 'Crn = black, beo / beli = white.'], ['Crvena jakna mi se sviđa', 'I like the red jacket', 'Crvena agrees with jakna (fem.).'], ['Majica je prugasta', 'The T-shirt is striped', 'Prugast = striped.'], ['Haljina je cvetna', 'The dress is floral', 'Cvetni = floral.'], ['Kožne rukavice', 'Leather gloves', 'Koža = leather / skin.'], ['Bojim se da ne izbledi', 'I am afraid it will fade', 'Izbledeti = to fade.']]
    }, {
      title: 'Trying Things On',
      pairs: [['Gde je garderobna kabina?', 'Where is the fitting room?', 'Garderobna kabina = fitting room.'], ['Imate li veću veličinu?', 'Do you have a bigger size?', 'Veličina = size.'], ['Ovo je preveliko', 'This is too big', 'Preveliko = too big (neut.).'], ['Ovo mi je pretesno', 'This is too tight for me', 'Pretesno = too tight.'], ['Ovo mi odgovara', 'This fits me', 'Odgovarati = to fit / suit.'], ['Ima li druga boja?', 'Is there another colour?', 'Boja = colour.']]
    }, {
      title: 'Shoes & Accessories',
      pairs: [['Cipele su broj 40', 'The shoes are size 40', 'Broj = size (for shoes).'], ['Potpetice me bole', 'Heels hurt me', 'Potpetica = heel.'], ['Tašna mi treba za posao', 'I need the bag for work', 'Tašna = bag / handbag.'], ['Kaiš je od kože', 'The belt is leather', 'Kaiš = belt.'], ['Nakit je srebrni', 'The jewellery is silver', 'Nakit = jewellery.'], ['Šal i kapa za zimu', 'Scarf and hat for winter', 'Šal = scarf; kapa = hat / beanie.']]
    }, {
      title: 'Hair & Beauty',
      pairs: [['Idem na šišanje', 'I am going for a haircut', 'Šišanje = haircut.'], ['Frizura mi se pokvarila', 'My hairstyle got ruined', 'Frizura = hairstyle.'], ['Stavi malo kreme', 'Put on some cream', 'Krema = cream.'], ['Šminka je prejaka', 'The makeup is too heavy', 'Šminka = makeup.'], ['Ošišaj se kratko', 'Get your hair cut short', 'Ošišati = to cut hair.'], ['Brada mi je dugačka', 'My beard is long', 'Brada = beard.']]
    }, {
      title: 'Laundry & Care',
      pairs: [['Perem veš u mašini', 'I wash the laundry in the machine', 'Veš = laundry.'], ['Ova mrlja ne izlazi', 'This stain does not come out', 'Mrlja = stain.'], ['Peglam košulju', 'I am ironing a shirt', 'Peglati = to iron.'], ['Suši se na balkonu', 'It is drying on the balcony', 'Sušiti se = to dry.'], ['Džemper se skupio', 'The sweater shrank', 'Skupiti se = to shrink.'], ['Odloži pantalone u orman', 'Put the trousers in the wardrobe', 'Orman = wardrobe.']]
    }, {
      title: 'Compliments',
      pairs: [['Lepo ti stoji', 'It looks good on you', 'Stojati = to stand / suit.'], ['Gde si kupila tu haljinu?', 'Where did you buy that dress?', 'Kupila agrees with a female addressee.'], ['Imaš odličan ukus', 'You have excellent taste', 'Ukus = taste.'], ['Kosa ti je super', 'Your hair is great', 'Kosa = hair.'], ['To je pravi izbor', 'That is the right choice', 'Izbor = choice.'], ['Baš si se sredila', 'You really dressed up', 'Sredila agrees with a female.']]
    }, {
      title: 'Second-Hand Shopping',
      pairs: [['Prodajemo polovno', 'We sell second-hand', 'Polovno = second-hand (neut.).'], ['Ovo je veliki popust', 'This is a big discount', 'Popust = discount.'], ['Plaćam na kasi', 'I pay at the till', 'Kasa = cash desk.'], ['Mogu li da vratim?', 'Can I return it?', 'Vratiti = to return.'], ['Reklamacija je do petka', 'Returns are accepted until Friday', 'Reklamacija = complaint / return.'], ['Ovo je unikat', 'This is one of a kind', 'Unikat = unique item.']]
    }]
  }, {
    unitTitle: 'Children & Family Life',
    subtitle: 'Babies, toddlers, school and raising children',
    lessons: [{
      title: 'Babies',
      pairs: [['Beba spava celu noć?', 'Does the baby sleep all night?', 'Beba is feminine.'], ['Menjamo pelene', 'We are changing nappies', 'Pelena = nappy.'], ['Beba doji', 'The baby is breastfeeding', 'Dojiti = to breastfeed.'], ['Guraj kolica polako', 'Push the pram slowly', 'Kolica = pram (plural only).'], ['Prvi zub je izbio', 'The first tooth came through', 'Zub = tooth.'], ['Beba se smeje', 'The baby is laughing', 'Smejati se = to laugh.']]
    }, {
      title: 'Toddlers',
      pairs: [['Mali plače jer je gladan', 'The little one is crying because he is hungry', 'Plače = cries.'], ['Detetu treba igračka', 'The child needs a toy', 'Igračka = toy.'], ['Pao je i udario glavu', 'He fell and hit his head', 'Pao = fell.'], ['Čuvaj ga dok se igra', 'Watch him while he plays', 'Čuvati = to look after.'], ['Uči da govori', 'He is learning to speak', 'Govoriti = to speak.'], ['Vreme je za spavanje', 'It is time to sleep', 'Spavanje = sleeping.']]
    }, {
      title: 'School Days',
      pairs: [['Moj sin ide u školu', 'My son goes to school', 'Sin = son.'], ['Ćerka piše domaći', 'My daughter is doing homework', 'Ćerka = daughter; domaći = homework.'], ['Učiteljica je stroga', 'The teacher is strict', 'Učiteljica = primary-school teacher.'], ['Drug iz odeljenja', 'A classmate from the class', 'Odeljenje = class / section.'], ['Torba je puna knjiga', 'The bag is full of books', 'Pun + genitive: puna knjiga.'], ['Sutra je izlet', 'Tomorrow is the school trip', 'Izlet = outing.']]
    }, {
      title: 'Raising Children',
      pairs: [['Vaspitanje nije lako', 'Raising kids is not easy', 'Vaspitanje = upbringing.'], ['Imamo jasna pravila', 'We have clear rules', 'Pravilo = rule.'], ['Ne viči na dete', 'Do not shout at the child', 'Vikati na = to shout at.'], ['Budite strpljivi', 'Be patient', 'Strpljiv = patient.'], ['Kazna ne pomaže uvek', 'Punishment does not always help', 'Kazna = punishment.'], ['Pohvala je važna', 'Praise is important', 'Pohvala = praise.']]
    }, {
      title: 'Family Routine',
      pairs: [['Doručkujemo zajedno', 'We have breakfast together', 'Doručkovati = to have breakfast.'], ['Kupanje je u sedam', 'Bath time is at seven', 'Kupanje = bathing.'], ['Čitamo priču pre spavanja', 'We read a story before sleep', 'Priča = story.'], ['Ko vodi decu u školu?', 'Who takes the children to school?', 'Voditi = to take / lead.'], ['Pospremi sobu', 'Tidy your room', 'Pospremiti = to tidy.'], ['Ručak je gotov', 'Lunch is ready', 'Gotov = ready / done.']]
    }, {
      title: 'Teenagers',
      pairs: [['Tinejdžer voli da izlazi', 'The teenager likes going out', 'Izlaziti = to go out.'], ['Telefon mu je stalno u ruci', 'His phone is constantly in his hand', 'Stalno = constantly.'], ['Traži dozvolu za žurku', 'He is asking permission for a party', 'Dozvola = permission.'], ['Svađamo se oko obaveza', 'We argue about chores', 'Obaveza = obligation / chore.'], ['Sve razume, ali ne sluša', 'He understands everything but does not listen', 'Slušati = to listen.'], ['Poverenje se gradi', 'Trust is built', 'Poverenje = trust.']]
    }, {
      title: 'Grandparents',
      pairs: [['Baka čuva decu', 'Grandma looks after the children', 'Čuvati = to look after.'], ['Deda peče kolače', 'Grandpa is baking cakes', 'Peći = to bake.'], ['Idemo u posetu bakama', 'We are visiting the grandparents', 'Poseta = visit.'], ['Pripoveda stare priče', 'She tells old stories', 'Pripovedati = to narrate.'], ['Bake sve razmaze', 'Grandmas spoil everyone', 'Razmaziti = to spoil.'], ['Proveli smo vikend sa njima', 'We spent the weekend with them', 'Provoditi = to spend (time).']]
    }, {
      title: 'Worries & Support',
      pairs: [['Detetu je visoka temperatura', 'The child has a high fever', 'Temperatura = fever.'], ['Idemo kod pedijatra', 'We are going to the paediatrician', 'Pedijatar = paediatrician.'], ['Briga me muči', 'Worry is bothering me', 'Briga = worry.'], ['Podržavam tvoju odluku', 'I support your decision', 'Odluka = decision.'], ['Sve će biti u redu', 'Everything will be fine', 'U redu = okay.'], ['Razgovor mnogo pomaže', 'Talking helps a lot', 'Razgovor = conversation.']]
    }]
  }, {
    unitTitle: 'Magic & Folklore',
    subtitle: 'Fairy tales, myths and legendary creatures',
    lessons: [{
      title: 'Fairy Tales',
      pairs: [['Bila jednom jedna princeza', 'Once upon a time there was a princess', 'Bila jednom = classic fairy-tale opener.'], ['Živeo je u zamku', 'He lived in a castle', 'Zamak = castle.'], ['I oni živeše srećno do kraja života', 'And they lived happily ever after', 'Živeše is an old aorist form used in tales.'], ['Priča ima srećan kraj', 'The story has a happy ending', 'Kraj = end.'], ['Bajka za laku noć', 'A bedtime fairy tale', 'Bajka = fairy tale.'], ['Čitali smo priču o zmaju', 'We read a story about a dragon', 'Zmaj = dragon.']]
    }, {
      title: 'Mythical Creatures',
      pairs: [['Vila igra u šumi', 'A fairy dances through the forest', 'Vila = fairy / nymph in Serbian folklore.'], ['Zmaj čuva blago', 'The dragon guards treasure', 'Blago = treasure.'], ['Vampir izlazi noću', 'The vampire comes out at night', 'Vampir = vampire.'], ['Veštica ima metlu', 'The witch has a broom', 'Metla = broom.'], ['Džin je ogroman', 'The giant is huge', 'Džin = giant.'], ['Sirena peva na obali', 'The mermaid sings on the shore', 'Sirena = mermaid.']]
    }, {
      title: 'Magic & Spells',
      pairs: [['Čarolija počinje', 'The magic begins', 'Čarolija = spell / magic.'], ['Baci čini', 'Cast a spell', 'Čini = spells (plural of čin).'], ['Čarobni štapić svetli', 'The magic wand glows', 'Štapić = wand.'], ['Napitak daje snagu', 'The potion gives strength', 'Napitak = potion.'], ['Kletva se može skinuti', 'The curse can be lifted', 'Kletva = curse.'], ['To je samo trik', 'It is just a trick', 'Trik = trick.']]
    }, {
      title: 'Heroes & Villains',
      pairs: [['Junak pobeđuje zmaja', 'The hero defeats the dragon', 'Junak = hero.'], ['Zlikovac se smeje', 'The villain laughs', 'Zlikovac = villain.'], ['Princeza čeka pomoć', 'The princess waits for help', 'Pomoć = help.'], ['Vitez nosi mač', 'The knight carries a sword', 'Mač = sword.'], ['Carica je mudra', 'The empress is wise', 'Mudar = wise.'], ['Sluga zna tajnu', 'The servant knows the secret', 'Tajna = secret.']]
    }, {
      title: 'Legends of the Region',
      pairs: [['Legenda o Markovom konju', 'The legend of Marko\'s horse', 'Legenda = legend.'], ['Kamen govori', 'The stone speaks', 'Kamen = stone.'], ['Tvrđava ima prokletstvo', 'The fortress has a curse', 'Prokletstvo = curse.'], ['Dunav čuva tajne', 'The Danube keeps secrets', 'Čuvati = to keep / guard.'], ['Stari most je sagrađen čudom', 'The old bridge was built by a miracle', 'Čudo = miracle.'], ['Mesto je ukleto', 'The place is haunted', 'Uklet = haunted.']]
    }, {
      title: 'Superstitions & Omens',
      pairs: [['To je loš znak', 'That is a bad omen', 'Znak = sign / omen.'], ['Sreća dolazi u tri', 'Luck comes in threes', 'Sreća = luck.'], ['San je bio čudan', 'The dream was strange', 'San = dream.'], ['Predosećam da se nešto sprema', 'I sense something is coming', 'Predosećati = to sense in advance.'], ['Sve se na kraju poveže', 'Everything connects in the end', 'Povezati se = to connect.'], ['Ne verujem u proročanstva', 'I do not believe in prophecies', 'Proročanstvo = prophecy.']]
    }, {
      title: 'Theatre & Masks',
      pairs: [['Maskarada počinje u osam', 'The masquerade starts at eight', 'Maskarada = masquerade.'], ['Nosim masku vuka', 'I am wearing a wolf mask', 'Maska = mask.'], ['Kostim je ručno rađen', 'The costume is handmade', 'Kostim = costume.'], ['Pozornica je mala', 'The stage is small', 'Pozornica = stage.'], ['Publika aplaudira', 'The audience applauds', 'Aplaudirati = to applaud.'], ['Glumci se klanjaju', 'The actors take a bow', 'Klanjati se = to bow.']]
    }, {
      title: 'Telling a Story',
      pairs: [['Bilo je to davno', 'It was long ago', 'Davno = long ago.'], ['Jednog dana...', 'One day...', 'Jednog dana = one day.'], ['A onda se sve promenilo', 'And then everything changed', 'Promeniti se = to change.'], ['Znate li šta se zatim dogodilo?', 'Do you know what happened next?', 'Dogodilo = happened (neut.).'], ['Kraj priče je tužan', 'The end of the story is sad', 'Tužan = sad.'], ['Hoćeš još jednu priču?', 'Do you want another story?', 'Još jedna = one more.']]
    }]
  }, {
    unitTitle: 'Gardening & Plants',
    subtitle: 'Tools, soil, watering and a balcony garden',
    lessons: [{
      title: 'Garden Tools',
      pairs: [['Uzmi lopatu', 'Take the shovel', 'Lopata = shovel / spade.'], ['Motika visi u šupi', 'The hoe hangs in the shed', 'Šupa = shed.'], ['Grabilica skuplja lišće', 'The rake gathers leaves', 'Grabilica = rake.'], ['Kanta je puna', 'The bucket is full', 'Kanta = bucket.'], ['Makaze seku žicu', 'The scissors cut the wire', 'Makaze = scissors (plural).'], ['Nosim rukavice', 'I am wearing gloves', 'Rukavice = gloves.']]
    }, {
      title: 'Soil & Planting',
      pairs: [['Zemlja je vlažna', 'The soil is moist', 'Zemlja = soil / earth.'], ['Sadim semenke u saksiju', 'I plant seeds in the pot', 'Saksija = flower pot.'], ['Sipaj malo đubriva', 'Pour a little fertilizer', 'Đubrivo = fertilizer.'], ['Koren se zavlači duboko', 'The root goes deep', 'Koren = root.'], ['Bašta je mala ali lepa', 'The garden is small but pretty', 'Bašta = garden.'], ['Cveće raste brzo', 'The flowers grow fast', 'Rasti = to grow.']]
    }, {
      title: 'Watering & Light',
      pairs: [['Zalivam ujutru', 'I water in the morning', 'Zalivati = to water.'], ['Biljci treba sunca', 'The plant needs sun', 'Biljka = plant (fem.).'], ['Ne prelivaj cveće', 'Do not overwater the flowers', 'Preliti = to overwater.'], ['Stavi saksiju na prozor', 'Put the pot on the window', 'Prozor = window.'], ['Listovi su žuti', 'The leaves are yellow', 'List = leaf.'], ['Zimi manje zalivam', 'In winter I water less', 'Zimi = in winter.']]
    }, {
      title: 'Balcony Garden',
      pairs: [['Terasa ima mesta za biljke', 'The balcony has room for plants', 'Terasa = terrace / balcony.'], ['Paradajz raste u saksijama', 'Tomatoes grow in pots', 'Paradajz = tomato.'], ['Bazilika miriše lepo', 'Basil smells nice', 'Mirisati = to smell.'], ['Ograda je metalna', 'The railing is metal', 'Ograda = fence / railing.'], ['Zalivam dok pijem kafu', 'I water while drinking coffee', 'Dok = while.'], ['Mačka voli da gricka travu', 'The cat likes to nibble grass', 'Grickati = to nibble.']]
    }, {
      title: 'Pests & Problems',
      pairs: [['Biljne vaši jedu ruže', 'Aphids eat the roses', 'Biljna vaš = aphid.'], ['Puževi se sklanjaju pod lišće', 'Snails hide under the leaves', 'Lišće = foliage.'], ['Plesan na zemlji', 'Mould on the soil', 'Plesan = mould.'], ['Kupila sam prirodni sprej', 'I bought a natural spray', 'Sprej = spray.'], ['Mravi prave staze', 'Ants make trails', 'Staza = trail / path.'], ['Biljka se oporavlja', 'The plant is recovering', 'Oporavljati se = to recover.']]
    }, {
      title: 'Seasons in the Garden',
      pairs: [['U proleće se sadimo', 'In spring we plant', 'Saditi = to plant.'], ['Leti cvetaju ruže', 'In summer the roses bloom', 'Cvetati = to bloom.'], ['U jesen skupljamo lišće', 'In autumn we gather leaves', 'Skupljati = to gather.'], ['Zimi bašta spava', 'In winter the garden sleeps', 'Spavati = to sleep.'], ['Posle kiše je vlažno', 'After rain it is damp', 'Vlažno = damp.'], ['Bilo je mrazno jutro', 'It was a frosty morning', 'Mraz = frost.']]
    }, {
      title: 'Harvest',
      pairs: [['Beremo trešnje', 'We are picking cherries', 'Brati = to pick; trešnja = cherry.'], ['Ovogodišnji rod je dobar', 'This year\'s harvest is good', 'Rod = yield / harvest.'], ['Kuvala sam džem od šljiva', 'I made plum jam', 'Šljiva = plum.'], ['Paprike su velike', 'The peppers are big', 'Paprika = pepper.'], ['Krompir još nije zreo', 'The potato is not ripe yet', 'Zreo = ripe.'], ['Podelimo povrće sa komšijama', 'Let us share vegetables with the neighbours', 'Povrće = vegetables.']]
    }, {
      title: 'Talking About Nature',
      pairs: [['Volim da radim u bašti', 'I like working in the garden', 'Raditi = to work.'], ['Priroda smiruje', 'Nature calms you', 'Smirivati = to calm.'], ['Koje biljke preporučuješ?', 'Which plants do you recommend?', 'Preporučivati = to recommend.'], ['Ova ruža miriše najlepše', 'This rose smells the best', 'Najlepše = the most beautifully.'], ['Sve raste bez problema', 'Everything grows without problems', 'Bez + genitive: bez problema.'], ['Moj deda je imao veliku baštu', 'My grandpa had a big garden', 'Imao = had (masc.).']]
    }]
  }, {
    unitTitle: 'At the Airport',
    subtitle: 'Check-in, security, boarding, luggage and arrival',
    lessons: [{
      title: 'Check-In',
      pairs: [['Gde je šalter za prijavu?', 'Where is the check-in desk?', 'Šalter = counter; prijava = check-in.'], ['Pasoš i karta, molim', 'Passport and ticket, please', 'Karta = ticket.'], ['Imate li prtljag?', 'Do you have luggage?', 'Prtljag = luggage.'], ['Predajem kofer', 'I am checking in a suitcase', 'Kofer = suitcase.'], ['Da li je torba ručna?', 'Is the bag hand luggage?', 'Ručna = hand (adj. fem.).'], ['Mesto pored prozora, molim', 'A window seat, please', 'Mesto = seat.']]
    }, {
      title: 'Security',
      pairs: [['Gde je kontrola?', 'Where is security?', 'Kontrola = security check.'], ['Izvadite tečnosti', 'Take out the liquids', 'Tečnost = liquid.'], ['Kaiš i telefon u kutiju', 'Belt and phone in the tray', 'Kutija = box / tray.'], ['Prođite kroz skener', 'Walk through the scanner', 'Skener = scanner.'], ['Ne mogu da ponesem vodu', 'I cannot bring water', 'Poneti = to bring / take.'], ['Čekam u redu već deset minuta', 'I have been waiting in line for ten minutes', 'Već = already / for.']]
    }, {
      title: 'Boarding',
      pairs: [['Koja je kapija za Beograd?', 'Which gate is for Belgrade?', 'Kapija = gate.'], ['Ukrcavanje počinje u deset', 'Boarding starts at ten', 'Ukrcavanje = boarding.'], ['Molimo putnike da se ukrcaju', 'Passengers are asked to board', 'Putnik = passenger.'], ['Let je otkazan', 'The flight is cancelled', 'Let = flight; otkazan = cancelled.'], ['Da li je let odložen?', 'Is the flight delayed?', 'Odložen = delayed.'], ['Imam malu decu sa sobom', 'I have small children with me', 'Sa sobom = with me.']]
    }, {
      title: 'On the Plane',
      pairs: [['Sedite, molim vas', 'Take your seats, please', 'Sedite is the polite imperative.'], ['Zavežite pojaseve', 'Fasten your seatbelts', 'Pojas = seatbelt.'], ['Molim vas, sok od jabuke', 'Apple juice, please', 'Sok = juice.'], ['Treba mi voda', 'I need water', 'Treba mi = I need.'], ['Spavaću malo', 'I will sleep a little', 'Spavati = to sleep.'], ['Slećemo za pola sata', 'We are landing in half an hour', 'Sletati = to land.']]
    }, {
      title: 'Luggage',
      pairs: [['Gde je preuzimanje prtljaga?', 'Where is luggage reclaim?', 'Preuzimanje = collection.'], ['Moj kofer nije došao', 'My suitcase did not arrive', 'Došao = arrived (masc.).'], ['Prijavljujem izgubljeni prtljag', 'I am reporting lost luggage', 'Izgubljen = lost.'], ['Kako izgleda vaša torba?', 'What does your bag look like?', 'Izgledati = to look like.'], ['Evo broja karte', 'Here is the ticket number', 'Evo = here is.'], ['Poslaćemo vam je sutra', 'We will send it to you tomorrow', 'Vam = to you (dative).']]
    }, {
      title: 'Delays & Problems',
      pairs: [['Let kasni dva sata', 'The flight is two hours late', 'Kasniti = to be late.'], ['Zbog magle nema polaska', 'Departures are cancelled because of fog', 'Zbog + genitive = because of.'], ['Presedanje je u Beču', 'The connection is in Vienna', 'Presedanje = connection / transfer.'], ['Propustio sam vezu', 'I missed my connection', 'Veza = connection.'], ['Šta da radim sada?', 'What should I do now?', 'Šta da radim = what should I do.'], ['Molim vas za pomoć', 'I am asking for help', 'Pomoć = help.']]
    }, {
      title: 'Customs',
      pairs: [['Gde je carina?', 'Where is customs?', 'Carina = customs.'], ['Ništa ne prijavljujem', 'I have nothing to declare', 'Prijavljivati = to declare.'], ['Ovo je poklon za porodicu', 'This is a gift for family', 'Poklon = gift.'], ['Koliko dugo ostajete?', 'How long are you staying?', 'Ostajati = to stay.'], ['Dve nedelje, do povratka', 'Two weeks, until my return', 'Povratak = return.'], ['Svrha puta je turizam', 'The purpose of the trip is tourism', 'Svrha = purpose.']]
    }, {
      title: 'Arrival',
      pairs: [['Stigli smo u Beograd', 'We arrived in Belgrade', 'Stići = to arrive.'], ['Dobro došli u Srbiju', 'Welcome to Serbia', 'Dobro došli = welcome (plural).'], ['Gde mogu da nađem taksi?', 'Where can I find a taxi?', 'Naći = to find.'], ['Voz do centra ide svakih deset minuta', 'The train to the centre runs every ten minutes', 'Svakih = every (with time).'], ['Menjačnica radi non-stop', 'The exchange office works non-stop', 'Menjačnica = exchange office.'], ['Jedva čekam da se odmorim', 'I cannot wait to rest', 'Jedva čekam = I can hardly wait.']]
    }]
  }, {
    unitTitle: 'History & Heritage',
    subtitle: 'Eras, monuments, museums and the Serbian past',
    lessons: [{
      title: 'Eras & Periods',
      pairs: [['Srednji vek je trajao vekovima', 'The Middle Ages lasted for centuries', 'Srednji vek = Middle Ages.'], ['Otomansko carstvo', 'The Ottoman Empire', 'Carstvo = empire.'], ['Dvadeseti vek je bio buran', 'The twentieth century was turbulent', 'Buran = turbulent.'], ['Jugoslavija je postojala do 2003', 'Yugoslavia existed until 2003', 'Postojati = to exist.'], ['Nova era počinje sada', 'A new era begins now', 'Era = era.'], ['Istorija se ne ponavlja lako', 'History does not repeat easily', 'Ponavljati se = to repeat.']]
    }, {
      title: 'Medieval Serbia',
      pairs: [['Kralj Milutin je gradio crkve', 'King Milutin built churches', 'Graditi = to build.'], ['Dušan je bio car', 'Dušan was an emperor', 'Car = emperor / tsar.'], ['Manastir Studenica', 'The Studenica monastery', 'Manastir = monastery.'], ['Vitezovi i tvrđave', 'Knights and fortresses', 'Vitez = knight.'], ['Kosovska bitka 1389', 'The Battle of Kosovo 1389', 'Bitka = battle.'], ['Srednjovekovni rukopis', 'A medieval manuscript', 'Rukopis = manuscript.']]
    }, {
      title: 'Ottoman Era',
      pairs: [['Beograd je bio na granici', 'Belgrade was on the border', 'Granica = border.'], ['Harem i džamija', 'Harem and mosque', 'Harem = harem; džamija = mosque.'], ['Ustanak protiv Turaka', 'An uprising against the Turks', 'Ustanak = uprising.'], ['Karađorđe vodi ustanike', 'Karageorge leads the rebels', 'Ustanik = insurgent.'], ['Osmanska arhitektura', 'Ottoman architecture', 'Arhitektura = architecture.'], ['Posle bitke je došao mir', 'After the battle came peace', 'Mir = peace.']]
    }, {
      title: 'Modern History',
      pairs: [['Prvi svetski rat je počeo 1914', 'World War I began in 1914', 'Rat = war.'], ['Sarajevo: Gavrilo Princip', 'Sarajevo: Gavrilo Princip', 'A historical reference.'], ['Drugi svetski rat i stradanje', 'World War II and suffering', 'Stradanje = suffering / loss of life.'], ['Tito je bio predsednik', 'Tito was president', 'Predsednik = president.'], ['Devedesete su bile teške', 'The nineties were hard', 'Teške = hard (fem. plural).'], ['Srušena je zgrada', 'The building was destroyed', 'Srušiti = to demolish.']]
    }, {
      title: 'Monuments & Sites',
      pairs: [['Kalemegdan ima tvrđavu', 'Kalemegdan has a fortress', 'Tvrđava = fortress.'], ['Spomenik stoji na trgu', 'The monument stands on the square', 'Spomenik = monument; trg = square.'], ['Ova zgrada je pod zaštitom', 'This building is protected', 'Zaštita = protection.'], ['Vidikovac iznad grada', 'A viewpoint above the city', 'Vidikovac = viewpoint.'], ['Stari most u Novom Sadu', 'The old bridge in Novi Sad', 'Most = bridge.'], ['Ruševine manastira', 'The ruins of the monastery', 'Ruševina = ruin.']]
    }, {
      title: 'Museums',
      pairs: [['Idemo u Narodni muzej', 'We are going to the National Museum', 'Muzej = museum.'], ['Ulaznica je tri stotine dinara', 'The ticket is three hundred dinars', 'Ulaznica = entrance ticket.'], ['Eksponat je iz rimskog perioda', 'The exhibit is from the Roman period', 'Eksponat = exhibit.'], ['Vodič govori tiho', 'The guide speaks quietly', 'Vodič = guide.'], ['Ne sme se dirati eksponate', 'You must not touch the exhibits', 'Dirati = to touch.'], ['Izložba se zatvara u šest', 'The exhibition closes at six', 'Izložba = exhibition.']]
    }, {
      title: 'Wars & Peace',
      pairs: [['Rat je odneo mnogo života', 'The war took many lives', 'Odneti = to take away.'], ['Mirovni ugovor je potpisan', 'The peace treaty was signed', 'Potpisati = to sign.'], ['Izbeglice su se vraćale', 'Refugees were returning', 'Izbeglica = refugee.'], ['Sećamo se žrtava', 'We remember the victims', 'Žrtva = victim.'], ['Pomirenje je teško', 'Reconciliation is hard', 'Pomirenje = reconciliation.'], ['Nikada više rata', 'Never again war', 'Nikada = never.']]
    }, {
      title: 'Heritage Today',
      pairs: [['Nasleđe pripada svima', 'Heritage belongs to everyone', 'Nasleđe = heritage.'], ['Čuvamo staru pesmu', 'We keep an old song alive', 'Čuvati = to keep.'], ['Manastir je otvoren za posete', 'The monastery is open for visits', 'Poseta = visit.'], ['UNESCO štiti lokalitet', 'UNESCO protects the site', 'Lokalitet = site.'], ['Mladi uče o prošlosti', 'The young learn about the past', 'Prošlost = past.'], ['Istorija nas spaja', 'History connects us', 'Spajati = to connect.']]
    }]
  }, {
    unitTitle: 'Crime & Mystery',
    subtitle: 'Detectives, clues, courts and suspense',
    lessons: [{
      title: 'A Mystery Story',
      pairs: [['Bila je mračna noć', 'It was a dark night', 'Mračna agrees with noć (fem.).'], ['Neko je ušao u kuću', 'Someone entered the house', 'Neko = someone.'], ['Šta se ovde dogodilo?', 'What happened here?', 'Dogoditi se = to happen.'], ['Detektiv je pregledao sobu', 'The detective examined the room', 'Pregledati = to examine.'], ['Tragovi vode do bašte', 'The tracks lead to the garden', 'Trag = track / clue.'], ['Slučaj je rešen', 'The case is solved', 'Slučaj = case.']]
    }, {
      title: 'At the Scene',
      pairs: [['Ne dirajte ništa!', 'Do not touch anything!', 'Dirati = to touch.'], ['Pozovite policiju odmah', 'Call the police immediately', 'Odmah = immediately.'], ['Ovde su otisci prstiju', 'There are fingerprints here', 'Otisak = print / impression.'], ['Obavite razgovor sa svedokom', 'Interview the witness', 'Svedok = witness.'], ['Obeležite mesto trakom', 'Mark the scene with tape', 'Obeležiti = to mark.'], ['Fotografišite sve dokaze', 'Photograph all the evidence', 'Dokaz = evidence.']]
    }, {
      title: 'Suspects & Interrogation',
      pairs: [['Gde ste bili u deset?', 'Where were you at ten?', 'Bili = were (plural / polite).'], ['Nemam šta da krijem', 'I have nothing to hide', 'Kriti = to hide.'], ['To nije istina!', 'That is not true!', 'Istina = truth.'], ['Videli smo vas na kameri', 'We saw you on camera', 'Kamera = camera.'], ['Priznajte šta ste uradili', 'Admit what you did', 'Priznati = to admit.'], ['Advokat je pored mene', 'My lawyer is with me', 'Advokat = lawyer.']]
    }, {
      title: 'Theft & Fraud',
      pairs: [['Ukraden mi je bicikl', 'My bicycle was stolen', 'Ukraden = stolen.'], ['Prijavio sam prevaru', 'I reported a fraud', 'Prevara = fraud.'], ['Lažni poziv iz banke', 'A fake call from the bank', 'Lažni = fake.'], ['Ne dajte podatke na telefon', 'Do not give details over the phone', 'Podatak = data / detail.'], ['Novac je preusmeren', 'The money was diverted', 'Preusmeren = redirected.'], ['Čuvajte račune', 'Keep the receipts', 'Račun = receipt / bill.']]
    }, {
      title: 'Court & Law',
      pairs: [['Sudska rasprava je u utorak', 'The court hearing is on Tuesday', 'Rasprava = hearing / debate.'], ['Sudija je donela presudu', 'The judge delivered a verdict', 'Presuda = verdict.'], ['Optuženi je nevin', 'The accused is innocent', 'Nevin = innocent.'], ['Kriv je za krađu', 'He is guilty of theft', 'Kriv = guilty.'], ['Kazna je zatvor', 'The sentence is prison', 'Zatvor = prison.'], ['Molba za pomilovanje', 'A plea for pardon', 'Pomilovanje = pardon.']]
    }, {
      title: 'Prison & Punishment',
      pairs: [['Osamnaest meseci zatvora', 'Eighteen months of prison', 'Mesec = month.'], ['Uslovna kazna', 'A suspended sentence', 'Uslovna = conditional / suspended.'], ['Pušten je na slobodu', 'He was released', 'Sloboda = freedom.'], ['Zatvorenik je pobegao', 'The prisoner escaped', 'Zatvorenik = prisoner.'], ['Kazna treba da popravi', 'Punishment should reform', 'Popraviti = to fix / reform.'], ['Druga šansa', 'A second chance', 'Šansa = chance.']]
    }, {
      title: 'Mystery Novels',
      pairs: [['Volim krimi romane', 'I like crime novels', 'Krimi = crime (colloquial).'], ['Ko je ubica?', 'Who is the murderer?', 'Ubica = murderer.'], ['Zaplet je pametan', 'The plot is clever', 'Zaplet = plot.'], ['Nisam očekivao taj obrt', 'I did not expect that twist', 'Obrt = twist.'], ['Poslednja strana me je šokirala', 'The last page shocked me', 'Šokirati = to shock.'], ['Pročitao sam je u jednom dahu', 'I read it in one go', 'U jednom dahu = in one breath.']]
    }, {
      title: 'News About Crime',
      pairs: [['Naslov: krađa u centru', 'Headline: theft in the centre', 'Naslov = headline.'], ['Policija traži svedoke', 'The police are looking for witnesses', 'Tražiti = to look for.'], ['Hapšenje je usledilo brzo', 'The arrest followed quickly', 'Hapšenje = arrest.'], ['Poziv za dojave', 'A call for reports', 'Dojava = report / tip.'], ['Oštećeni traži odštetu', 'The victim seeks compensation', 'Odšteta = compensation.'], ['Slika sa nadzorne kamere', 'A photo from the surveillance camera', 'Nadzorna kamera = CCTV camera.']]
    }]
  }, {
    unitTitle: 'Moving & Housing',
    subtitle: 'Finding a flat, renting, moving and settling in',
    lessons: [{
      title: 'Finding a Flat',
      pairs: [['Tražim stan da iznajmim', 'I am looking for a flat to rent', 'Iznajmiti = to rent (from the owner).'], ['Da li je namešten?', 'Is it furnished?', 'Namešten = furnished.'], ['Koliko ima kvadratnih metara?', 'How many square metres is it?', 'Kvadratni metar = square metre.'], ['Gde je najbliža prodavnica?', 'Where is the nearest shop?', 'Najbliži = nearest.'], ['Vidim oglase na internetu', 'I see ads on the internet', 'Oglas = ad.'], ['Zakazao sam razgledanje', 'I booked a viewing', 'Razgledanje = viewing.']]
    }, {
      title: 'Renting',
      pairs: [['Kolika je kirija?', 'How much is the rent?', 'Kirija = rent.'], ['Depozit je jedna kirija', 'The deposit is one month\'s rent', 'Depozit = deposit.'], ['Struja se plaća posebno', 'Electricity is paid separately', 'Struja = electricity.'], ['Ugovor potpisujemo sutra', 'We sign the contract tomorrow', 'Ugovor = contract.'], ['Stanodavac je korektan', 'The landlord is fair', 'Stanodavac = landlord.'], ['Može li se pregovarati?', 'Can we negotiate?', 'Pregovarati = to negotiate.']]
    }, {
      title: 'The Flat',
      pairs: [['Soba je svetla', 'The room is bright', 'Svetla agrees with soba (fem.).'], ['Kuhinja je mala ali funkcionalna', 'The kitchen is small but functional', 'Kuhinja = kitchen.'], ['Kupatilo ima kadu', 'The bathroom has a bathtub', 'Kada = bathtub.'], ['Grejanje ne radi dobro', 'The heating is not working well', 'Grejanje = heating.'], ['Balkon gleda na park', 'The balcony faces the park', 'Gledati na = to face.'], ['Nema lifta u zgradi', 'There is no lift in the building', 'Lift = lift / elevator.']]
    }, {
      title: 'Packing',
      pairs: [['Pakujem stvari u kutije', 'I am packing things into boxes', 'Kutija = box.'], ['Označi kutije markerom', 'Label the boxes with a marker', 'Označiti = to label.'], ['Ovo je lomljivo', 'This is fragile', 'Lomljiv = fragile.'], ['Kako su knjige teške!', 'How heavy the books are!', 'Teško = heavy (neut.).'], ['Pokloni idu posebno', 'Gifts go separately', 'Posebno = separately.'], ['Ostavi ključeve na sto', 'Leave the keys on the table', 'Ključ = key.']]
    }, {
      title: 'Moving Day',
      pairs: [['Kamion dolazi u osam', 'The truck arrives at eight', 'Kamion = truck.'], ['Koliko košta selidba?', 'How much does the move cost?', 'Selidba = move.'], ['Nosimo nameštaj pažljivo', 'We carry the furniture carefully', 'Nameštaj = furniture.'], ['Vrata su preuska', 'The door is too narrow', 'Preuska = too narrow (fem.).'], ['Komšija pomaže sa koferima', 'The neighbour helps with the suitcases', 'Pomagati = to help.'], ['Gotovi smo za dva sata', 'We will be done in two hours', 'Gotov = done.']]
    }, {
      title: 'Neighbours',
      pairs: [['Dobar dan, ja sam novi stanar', 'Good day, I am the new tenant', 'Stanar = tenant.'], ['Kako se zoveš?', 'What is your name?', 'Zoveš = informal.'], ['Možete li da smanjite buku?', 'Can you reduce the noise?', 'Buka = noise.'], ['Mi se često družimo', 'We often socialise', 'Družiti se = to socialise.'], ['Komšije su ljubazne', 'The neighbours are kind', 'Ljubazan = kind.'], ['Pomažemo uvek jedni drugima', 'We always help each other', 'Jedni drugima = each other.']]
    }, {
      title: 'Utilities & Services',
      pairs: [['Struja, voda i grejanje', 'Electricity, water and heating', 'Voda = water.'], ['Račun za internet je stigao', 'The internet bill has arrived', 'Stigao = arrived.'], ['Promenio sam broj telefona', 'I changed my phone number', 'Broj = number.'], ['Molim da popravite bojler', 'Please repair the boiler', 'Bojler = water heater.'], ['Kada dolazi majstor?', 'When is the repairman coming?', 'Majstor = repairman.'], ['Plaćam na šalteru', 'I pay at the counter', 'Šalter = counter.']]
    }, {
      title: 'Settling In',
      pairs: [['Našao sam pekaru u blizini', 'I found a bakery nearby', 'U blizini = nearby.'], ['Znate li dobrog lekara?', 'Do you know a good doctor?', 'Lekar = doctor.'], ['Upoznajem novi kraj', 'I am getting to know the new neighbourhood', 'Kraj = area / neighbourhood.'], ['Snalazim se polako', 'I am finding my way slowly', 'Snalaziti se = to find one\'s way.'], ['Osećam se kao kod kuće', 'I feel at home', 'Kao kod kuće = at home.'], ['Dobro je promeniti mesto', 'It is good to change place', 'Mesto = place.']]
    }]
  }, {
    unitTitle: 'Politics & Society',
    subtitle: 'Elections, government, protest, rights and media',
    lessons: [{
      title: 'Elections',
      pairs: [['Izbori su u nedelju', 'The elections are on Sunday', 'Izbori = elections (plural).'], ['Glasam na biračkom mestu', 'I vote at the polling station', 'Glasati = to vote.'], ['Koja je stranka na vlasti?', 'Which party is in power?', 'Stranka = party; vlast = power.'], ['Predsednik je ponovo izabran', 'The president was re-elected', 'Ponovo izabran = re-elected.'], ['Kandidatska lista je dugačka', 'The candidate list is long', 'Kandidat = candidate.'], ['Rezultati su tesni', 'The results are close', 'Tesni = tight / close.']]
    }, {
      title: 'Government',
      pairs: [['Vlada je izglasala zakon', 'The government passed the law', 'Vlada = government.'], ['Skupština zaseda danas', 'Parliament sits today', 'Skupština = parliament.'], ['Ministar daje izjavu', 'The minister gives a statement', 'Ministar = minister.'], ['Zakon stupa na snagu sutra', 'The law comes into force tomorrow', 'Stupiti na snagu = to come into force.'], ['Opozicija ne podržava odluku', 'The opposition does not support the decision', 'Opozicija = opposition.'], ['Nacrt se menja', 'The draft is being changed', 'Nacrt = draft.']]
    }, {
      title: 'Parties & Politicians',
      pairs: [['Leva i desna struja', 'The left and right currents', 'Struja = current / faction (also electricity).'], ['Lider govori na skupu', 'The leader speaks at the rally', 'Skup = gathering / rally.'], ['Obećanja padaju lako', 'Promises fall easily', 'Obećanje = promise.'], ['Političar se smeje kameri', 'The politician smiles for the camera', 'Političar = politician.'], ['Ko finansira kampanju?', 'Who finances the campaign?', 'Kampanja = campaign.'], ['Glas birača se računa', 'The voter\'s vote counts', 'Birač = voter.']]
    }, {
      title: 'Protest & Activism',
      pairs: [['Građani izlaze na proteste', 'Citizens take to the streets in protest', 'Građanin = citizen.'], ['Nose transparente', 'They carry banners', 'Transparent = banner.'], ['Tražimo ostavku direktora', 'We demand the director\'s resignation', 'Ostavka = resignation.'], ['Peticija ima hiljadu potpisa', 'The petition has a thousand signatures', 'Potpis = signature.'], ['Mirni skupovi su dozvoljeni', 'Peaceful gatherings are allowed', 'Mirni = peaceful.'], ['Naša poruka je jasna', 'Our message is clear', 'Poruka = message.']]
    }, {
      title: 'Rights & Equality',
      pairs: [['Svako ima pravo na slobodu govora', 'Everyone has the right to freedom of speech', 'Sloboda govora = freedom of speech.'], ['Diskriminacija nije dozvoljena', 'Discrimination is not allowed', 'Diskriminacija = discrimination.'], ['Jednakost pred zakonom', 'Equality before the law', 'Jednakost = equality.'], ['Sindikat štiti radnike', 'The union protects workers', 'Sindikat = union.'], ['Sloboda medija je važna', 'Media freedom is important', 'Sloboda = freedom.'], ['Manjine imaju svoja prava', 'Minorities have their rights', 'Manjina = minority.']]
    }, {
      title: 'Media & Misinformation',
      pairs: [['Vesti treba proveriti', 'News should be checked', 'Proveriti = to check.'], ['Lažna vest se brzo širi', 'Fake news spreads fast', 'Lažna = fake (fem.).'], ['Ko stoji iza ovog portala?', 'Who is behind this portal?', 'Iza + genitive = behind.'], ['Nezavisni novinari rade teško', 'Independent journalists work hard', 'Nezavisan = independent.'], ['Cenzura je opasna', 'Censorship is dangerous', 'Cenzura = censorship.'], ['Proverite izvor pre deljenja', 'Check the source before sharing', 'Izvor = source.']]
    }, {
      title: 'Local Community',
      pairs: [['Idemo na sastanak mesne zajednice', 'We are going to the local community meeting', 'Mesna zajednica = local community.'], ['Komšije se bune zbog gradnje', 'Neighbours object to construction', 'Buniti se = to object.'], ['Park treba obnoviti', 'The park needs renovation', 'Obnoviti = to renew.'], ['Volonteri čiste reku', 'Volunteers clean the river', 'Volonter = volunteer.'], ['Koncert u dvorištu škole', 'A concert in the school yard', 'Dvorište = yard.'], ['Svi mogu da pomognu', 'Everyone can help', 'Svi = everyone.']]
    }, {
      title: 'Civic Duties',
      pairs: [['Plaćam porez svake godine', 'I pay taxes every year', 'Porez = tax.'], ['Prijavljujem popravku ulice', 'I report a street repair', 'Prijavljivati = to report.'], ['Poštujem saobraćajne propise', 'I respect traffic regulations', 'Propis = regulation.'], ['Recikliram otpad', 'I recycle waste', 'Otpad = waste.'], ['Glasanje je građanska dužnost', 'Voting is a civic duty', 'Dužnost = duty.'], ['Kako da se uključim u zajednicu?', 'How can I get involved in the community?', 'Uključiti se = to get involved.']]
    }]
  }, {
    unitTitle: 'At the Seaside',
    subtitle: 'Beach, swimming, boats and seafood',
    lessons: [{
      title: 'Beach',
      pairs: [['Idemo na plažu', 'We are going to the beach', 'Plaža = beach.'], ['Pesak je topao', 'The sand is warm', 'Pesak = sand.'], ['Sunce je jako', 'The sun is strong', 'Sunce = sun.'], ['Nema slobodne ležaljke', 'There is no free sun lounger', 'Ležaljka = sun lounger.'], ['Presvuci se u kupaći kostim', 'Change into your swimsuit', 'Kupaći kostim = swimsuit.'], ['Plaža je puna galebova', 'The beach is full of seagulls', 'Galeb = seagull.']]
    }, {
      title: 'Swimming',
      pairs: [['Plivam u moru', 'I swim in the sea', 'More = sea (neut.).'], ['Voda je hladna ali čista', 'The water is cold but clean', 'Čista agrees with voda (fem.).'], ['Ne plivaj predaleko', 'Do not swim too far', 'Predaleko = too far.'], ['Pazi na struje', 'Watch out for currents', 'Struja = current (also electricity).'], ['Nosim naočare za plivanje', 'I wear swimming goggles', 'Naočare = glasses (plural).'], ['Umoran sam od plivanja', 'I am tired from swimming', 'Umoran = tired.']]
    }, {
      title: 'Sun & Safety',
      pairs: [['Stavi kremu sa faktorom', 'Put on sunscreen', 'Faktor = SPF.'], ['Šešir štiti glavu', 'A hat protects the head', 'Štiti = protects.'], ['Pij puno vode', 'Drink a lot of water', 'Piti = to drink.'], ['Ne izlazi na sunce u podne', 'Do not go out in the sun at noon', 'Podne = noon.'], ['Ima li spasilac ovde?', 'Is there a lifeguard here?', 'Spasilac = lifeguard.'], ['Opekao sam se', 'I got sunburnt', 'Opekao = burnt (masc.).']]
    }, {
      title: 'Boats & Sea',
      pairs: [['Brod polazi u šest', 'The boat leaves at six', 'Brod = boat / ship.'], ['Vozimo se čamcem', 'We ride in a small boat', 'Čamac = small boat.'], ['Pogled sa palube', 'The view from the deck', 'Paluba = deck.'], ['Vetar je jak', 'The wind is strong', 'Vetar = wind.'], ['Talas je veliki', 'The wave is big', 'Talas = wave.'], ['Ribar baca mrežu', 'The fisherman throws the net', 'Mreža = net.']]
    }, {
      title: 'Seafood',
      pairs: [['Hobotnica na žaru', 'Grilled octopus', 'Hobotnica = octopus.'], ['Sveža riba, molim', 'Fresh fish, please', 'Sveža agrees with riba (fem.).'], ['Škampi u sosu', 'Prawns in sauce', 'Škamp = prawn.'], ['Šta preporučujete?', 'What do you recommend?', 'Preporučivati = to recommend.'], ['Limun uz ribu', 'Lemon with the fish', 'Uz + accusative = alongside.'], ['Račun, molim', 'The bill, please', 'Račun = bill.']]
    }, {
      title: 'Seaside Towns',
      pairs: [['Stari grad je prelep', 'The old town is beautiful', 'Prelep = gorgeous.'], ['Trg je pun turista', 'The square is full of tourists', 'Turist = tourist.'], ['Muzej je blizu luke', 'The museum is near the harbour', 'Luka = harbour.'], ['Prodaju sladoled na rivi', 'They sell ice cream on the promenade', 'Riva = waterfront promenade.'], ['Cveće miriše u parku', 'The flowers smell in the park', 'Mirisati = to smell.'], ['Šetnja uz more', 'A walk by the sea', 'Uz + accusative = along / by.']]
    }, {
      title: 'Weather at Sea',
      pairs: [['Bura donosi hladnoću', 'The bura brings cold', 'Bura = strong coastal wind.'], ['Nebo se zamračilo', 'The sky got dark', 'Zamračiti se = to darken.'], ['Uskoro će kiša', 'It will rain soon', 'Uskoro = soon.'], ['Vlaga je visoka', 'The humidity is high', 'Vlaga = humidity.'], ['Talasi udaraju o stene', 'Waves hit the rocks', 'Stena = rock / cliff.'], ['Posle oluje je mirno', 'After the storm it is calm', 'Oluja = storm.']]
    }, {
      title: 'Sunsets & Farewells',
      pairs: [['Zalazak sunca je predivan', 'The sunset is gorgeous', 'Zalazak = sunset.'], ['Slikajmo zajedno', 'Let us take a photo together', 'Slikati = to photograph.'], ['Bilo je prebrzo', 'It was too quick', 'Prebrzo = too fast.'], ['Sledeće leto se vraćamo', 'We are coming back next summer', 'Sledeće leto = next summer.'], ['Ponesi školjku za uspomenu', 'Take a shell as a souvenir', 'Školjka = shell.'], ['Zbogom, more!', 'Goodbye, sea!', 'Zbogom = goodbye (more final than doviđenja).']]
    }]
  }, {
    unitTitle: 'Mental Health & Wellbeing',
    subtitle: 'Feelings, stress, therapy and self-care',
    lessons: [{
      title: 'How Are You Feeling?',
      pairs: [['Kako si danas?', 'How are you today?', 'Danas = today.'], ['Nisam baš dobro', 'I am not doing so well', 'Baš = really / quite.'], ['Osećam se umorno i pod stresom', 'I feel tired and stressed', 'Stres = stress.'], ['Srećan sam zbog vesti', 'I am happy about the news', 'Zbog + genitive = because of.'], ['Tužan sam bez razloga', 'I am sad for no reason', 'Razlog = reason.'], ['Sve je u redu, hvala', 'Everything is fine, thanks', 'U redu = fine.']]
    }, {
      title: 'Stress & Anxiety',
      pairs: [['Briga me ne pušta', 'Worry will not let me go', 'Briga = worry.'], ['Napet sam pred ispit', 'I am tense before the exam', 'Napet = tense.'], ['Dišem duboko i polako', 'I breathe deeply and slowly', 'Disati = to breathe.'], ['Ne mogu da spavam od stresa', 'I cannot sleep from stress', 'Od + genitive = from.'], ['Panika me obuzima', 'Panic takes hold of me', 'Obuzimati = to take hold of.'], ['Smiri se, biće dobro', 'Calm down, it will be fine', 'Smiriti se = to calm down.']]
    }, {
      title: 'Talking About Feelings',
      pairs: [['Možeš mi reći sve', 'You can tell me anything', 'Reći = to say.'], ['Razumem kako se osećaš', 'I understand how you feel', 'Osećati se = to feel.'], ['Ponekad se osećam usamljeno', 'Sometimes I feel lonely', 'Usamljen = lonely.'], ['Plač mi je pomogao', 'Crying helped me', 'Plač = crying.'], ['Nije sramota tražiti pomoć', 'It is no shame to ask for help', 'Sramota = shame.'], ['Hvala što si me saslušao', 'Thank you for hearing me out', 'Saslušati = to hear out.']]
    }, {
      title: 'Therapy',
      pairs: [['Idem kod psihoterapeuta', 'I am going to a psychotherapist', 'Psihoterapeut = psychotherapist.'], ['Prva seansa je bila čudna', 'The first session was strange', 'Seansa = session.'], ['Terapija mi pomaže', 'Therapy helps me', 'Terapija = therapy.'], ['Razgovaramo svake nedelje', 'We talk every week', 'Razgovarati = to talk.'], ['Lekar je prepisao lek', 'The doctor prescribed medicine', 'Prepisati = to prescribe.'], ['Poverenje se gradi polako', 'Trust is built slowly', 'Poverenje = trust.']]
    }, {
      title: 'Self-Care',
      pairs: [['Šetnja mi prija', 'A walk does me good', 'Prijati = to suit / do good.'], ['Meditiram deset minuta', 'I meditate for ten minutes', 'Meditirati = to meditate.'], ['Pišem dnevnik uveče', 'I write a journal in the evening', 'Dnevnik = diary / journal.'], ['Manje gledam telefon', 'I look at my phone less', 'Manje = less.'], ['Topao tuš opušta', 'A warm shower relaxes', 'Opuštati = to relax.'], ['Postavljam granicu', 'I am setting a boundary', 'Granica = boundary.']]
    }, {
      title: 'Sleep & Rest',
      pairs: [['Teško mi je da zaspim', 'It is hard for me to fall asleep', 'Zaspati = to fall asleep.'], ['Spavam osam sati', 'I sleep eight hours', 'Sat = hour.'], ['Noćna mora me probudila', 'A nightmare woke me up', 'Noćna mora = nightmare.'], ['Odmori se malo', 'Rest a little', 'Odmoriti se = to rest.'], ['Bez ekrana pre spavanja', 'No screens before sleep', 'Ekran = screen.'], ['Jutro je novo počinjanje', 'Morning is a new beginning', 'Počinjanje = beginning.']]
    }, {
      title: 'Supporting Others',
      pairs: [['Kako mogu da pomognem?', 'How can I help?', 'Pomoći = to help.'], ['Tu sam za tebe', 'I am here for you', 'Tu = here.'], ['Ne moraš sve sam', 'You do not have to do everything alone', 'Sam = alone.'], ['Slušam te bez osude', 'I listen without judgement', 'Osuda = judgement.'], ['Da li si bezbedan?', 'Are you safe?', 'Bezbedan = safe.'], ['Pozovi stručnu pomoć', 'Call professional help', 'Stručan = professional.']]
    }, {
      title: 'Small Wins',
      pairs: [['Malo je ipak nešto', 'A little is still something', 'Ipak = after all / still.'], ['Ponosan sam na sebe', 'I am proud of myself', 'Ponosan = proud.'], ['Jedan korak napred', 'One step forward', 'Korak = step.'], ['Hvala što me slušaš', 'Thank you for listening to me', 'Slušati = to listen.'], ['Sve najbolje ti želim', 'I wish you all the best', 'Želim ti = I wish you.'], ['Biće bolje', 'It will get better', 'Bolje = better.']]
    }]
  }, {
    unitTitle: 'City Life & Architecture',
    subtitle: 'Buildings, squares, traffic and urban life',
    lessons: [{
      title: 'City Streets',
      pairs: [['Ulica je pešačka', 'The street is pedestrian', 'Pešački = pedestrian.'], ['Trotoar je širok', 'The pavement is wide', 'Trotoar = pavement.'], ['Raskrsnica je velika', 'The intersection is big', 'Raskrsnica = intersection.'], ['Semafor ne radi', 'The traffic light is not working', 'Semafor = traffic light.'], ['Parkiraj u dvorištu', 'Park in the yard', 'Dvorište = yard.'], ['Grad je noću lepši', 'The city is prettier at night', 'Lepši = prettier.']]
    }, {
      title: 'Buildings',
      pairs: [['Zgrada ima deset spratova', 'The building has ten floors', 'Sprat = floor / storey.'], ['Stanujem na trećem spratu', 'I live on the third floor', 'Na + locative for floors.'], ['Fasada je obnovljena', 'The facade has been renewed', 'Fasada = facade.'], ['Lift se popravlja', 'The lift is being repaired', 'Popravljati = to repair.'], ['Prizemlje je kafić', 'The ground floor is a café', 'Prizemlje = ground floor.'], ['Krov je crven', 'The roof is red', 'Krov = roof.']]
    }, {
      title: 'Squares & Parks',
      pairs: [['Trg je pun ljudi', 'The square is full of people', 'Trg = square.'], ['Skulptura stoji u sredini', 'The sculpture stands in the middle', 'Skulptura = sculpture.'], ['Park ima česmu', 'The park has a fountain', 'Česma = fountain / water tap.'], ['Klupe su pored drveća', 'The benches are next to the trees', 'Klupa = bench.'], ['Šetalište ide uz reku', 'The promenade runs along the river', 'Šetalište = promenade.'], ['Deca se igraju napolju', 'Children play outside', 'Napolju = outside.']]
    }, {
      title: 'Public Transport',
      pairs: [['Autobus staje na stanici', 'The bus stops at the station', 'Stajati = to stop / stand.'], ['Čekam tramvaj dva minuta', 'I am waiting for the tram for two minutes', 'Tramvaj = tram.'], ['Kupi kartu kod vozača', 'Buy a ticket from the driver', 'Vozač = driver.'], ['Voz ide po redu vožnje', 'The train runs on schedule', 'Red vožnje = timetable.'], ['Presedam na drugoj liniji', 'I transfer to another line', 'Linija = line.'], ['Taksi je skup uveče', 'The taxi is expensive in the evening', 'Skup = expensive.']]
    }, {
      title: 'Shops & Services',
      pairs: [['Pekara radi od sedam', 'The bakery works from seven', 'Pekara = bakery.'], ['Apoteka je odmah tu', 'The pharmacy is right there', 'Tu = there.'], ['Kiosk prodaje markice', 'The kiosk sells stamps', 'Markica = stamp.'], ['Tržni centar je veliki', 'The shopping centre is big', 'Tržni centar = shopping centre.'], ['Pijaca je u subotu', 'The market is on Saturday', 'Pijaca = market.'], ['Pošta se zatvara u pet', 'The post office closes at five', 'Zatvarati = to close.']]
    }, {
      title: 'Architecture',
      pairs: [['Barok i secesija', 'Baroque and Art Nouveau', 'Secesija = Art Nouveau / secession.'], ['Zgrada je pod zaštitom', 'The building is protected', 'Zaštita = protection.'], ['Kameni lukovi i kupola', 'Stone arches and a dome', 'Kupola = dome.'], ['Modernistička fasada', 'A modernist facade', 'Moderna = modern.'], ['Stari mlin je muzej', 'The old mill is a museum', 'Mlin = mill.'], ['Most spaja dve obale', 'The bridge connects two banks', 'Obala = bank / coast.']]
    }, {
      title: 'Traffic & Noise',
      pairs: [['Gužva u špicu', 'The rush-hour crowd', 'Gužva = crowd / jam.'], ['Buka je nesnosna', 'The noise is unbearable', 'Nesnosan = unbearable.'], ['Ima li biciklistička staza?', 'Is there a bike lane?', 'Staza = lane / track.'], ['Vozite pažljivo u centru', 'Drive carefully in the centre', 'Pažljivo = carefully.'], ['Zagađenje zimi raste', 'Pollution grows in winter', 'Zagađenje = pollution.'], ['Ujutru je manje vozila', 'In the morning there are fewer vehicles', 'Vozilo = vehicle.']]
    }, {
      title: 'Loving Your City',
      pairs: [['Volim svoj kraj', 'I love my neighbourhood', 'Kraj = neighbourhood.'], ['Grad ima dušu', 'The city has a soul', 'Duša = soul.'], ['Najlepše je na Kalemegdanu', 'It is nicest at Kalemegdan', 'Najlepše = nicest.'], ['Biciklom otkrivam grad', 'I discover the city by bike', 'Otkrivati = to discover.'], ['Ovde se osećam kod kuće', 'I feel at home here', 'Kod kuće = at home.'], ['Sutra idemo u drugi deo grada', 'Tomorrow we go to another part of town', 'Deo = part.']]
    }]
  }, {
    unitTitle: 'The Body & Appearance',
    subtitle: 'Body parts, faces, height and describing people',
    lessons: [{
      title: 'Body Parts',
      pairs: [['Glava, ramena, kolena', 'Head, shoulders, knees', 'These are the basic body parts.'], ['Bole me leđa', 'My back hurts', 'Leđa = back (plural only).'], ['Ruke i noge', 'Hands and legs', 'Ruka = arm / hand; noga = leg / foot.'], ['Srce kuca brzo', 'The heart beats fast', 'Srce = heart.'], ['Pluća i stomak', 'Lungs and stomach', 'Pluća = lungs (plural).'], ['Prst na ruci', 'A finger on the hand', 'Prst = finger / toe.']]
    }, {
      title: 'Face & Hair',
      pairs: [['Oči su smeđe', 'The eyes are brown', 'Oči = eyes (fem. plural).'], ['Kosa je ravna i crna', 'The hair is straight and black', 'Kosa = hair.'], ['Nos mu je mali', 'His nose is small', 'Nos = nose.'], ['Osmeh mu je širok', 'His smile is wide', 'Osmeh = smile.'], ['Usta i usne', 'Mouth and lips', 'Usna = lip.'], ['Obrve su guste', 'The eyebrows are thick', 'Obrva = eyebrow.']]
    }, {
      title: 'Height & Build',
      pairs: [['Visok je skoro dva metra', 'He is almost two metres tall', 'Visok = tall.'], ['Nizak i snažan', 'Short and strong', 'Snažan = strong.'], ['Mršav ili krupan?', 'Slim or stocky?', 'Mršav = slim; krupan = stocky.'], ['Ima dugačke prste', 'He has long fingers', 'Dugačak = long.'], ['Mišićav je od vežbanja', 'He is muscular from exercise', 'Mišićav = muscular.'], ['Srednje je visine', 'He is of medium height', 'Visina = height.']]
    }, {
      title: 'Describing People',
      pairs: [['Ljubazna i nasmejana', 'Kind and smiley', 'Nasmejan = smiling.'], ['Tih je i strpljiv', 'He is quiet and patient', 'Tih = quiet.'], ['Ima kovrdžavu kosu', 'She has curly hair', 'Kovrdžav = curly.'], ['Nosi naočare', 'He wears glasses', 'Naočare = glasses.'], ['Ima plave oči i tamnu kosu', 'She has blue eyes and dark hair', 'Plave agrees with oči (fem. plural).'], ['Svi ga vole jer je šarmantan', 'Everyone likes him because he is charming', 'Šarmantan = charming.']]
    }, {
      title: 'Tattoos & Style',
      pairs: [['Ima malu tetovažu na ruci', 'He has a small tattoo on his arm', 'Tetovaža = tattoo (fem.).'], ['Tetovaža je nova', 'The tattoo is new', 'Nova agrees with tetovaža.'], ['Nosi naušnicu u uvu', 'She wears an earring in the ear', 'Naušnica = earring.'], ['Šiša se kod kuće', 'He cuts his hair at home', 'Šišati se = to get a haircut.'], ['Brada ili brkovi?', 'Beard or moustache?', 'Brkovi = moustache (plural).'], ['Obučen je elegantno', 'He is dressed elegantly', 'Elegantno = elegantly.']]
    }, {
      title: 'Health Signals',
      pairs: [['Lice mu je bledo', 'His face is pale', 'Bled = pale.'], ['Ruke se tresu', 'His hands are shaking', 'Tresti se = to shake.'], ['Duboko diše', 'He breathes deeply', 'Disati = to breathe.'], ['Temperatura i kašalj', 'Fever and cough', 'Kašalj = cough.'], ['Lekar meri pritisak', 'The doctor measures blood pressure', 'Pritisak = pressure.'], ['Oporavlja se brzo', 'He recovers fast', 'Oporavljati se = to recover.']]
    }, {
      title: 'Self-Image',
      pairs: [['Ne volim svoj nos', 'I do not like my nose', 'Nos = nose.'], ['Prihvatam sebe', 'I accept myself', 'Prihvatati = to accept.'], ['Svako telo je različito', 'Every body is different', 'Telo = body.'], ['Gledam se u ogledalo', 'I look at myself in the mirror', 'Ogledalo = mirror.'], ['Nasmej se svom odrazu', 'Smile at your reflection', 'Odraz = reflection.'], ['Ne upoređuj se sa drugima', 'Do not compare yourself with others', 'Upoređivati = to compare.']]
    }, {
      title: 'At the Doctor\'s',
      pairs: [['Boli me grlo i glava', 'My throat and head hurt', 'Grlo = throat.'], ['Ruka mi je natekla', 'My arm is swollen', 'Natekao = swollen.'], ['Ne mogu da savijem koleno', 'I cannot bend my knee', 'Savijati = to bend.'], ['Lekar me pregleda', 'The doctor examines me', 'Pregledati = to examine.'], ['Idem na rendgen', 'I am going for an X-ray', 'Rendgen = X-ray.'], ['Lekar piše recept', 'The doctor writes a prescription', 'Recept = prescription.']]
    }]
  }, {
    unitTitle: 'Emigration & Diaspora',
    subtitle: 'Leaving, visas, life abroad and coming back',
    lessons: [{
      title: 'Why Leave',
      pairs: [['Tražim bolji posao u inostranstvu', 'I am looking for a better job abroad', 'Inostranstvo = abroad.'], ['Hoću da studiram u Nemačkoj', 'I want to study in Germany', 'Studirati = to study (at university).'], ['Sanjam o drugom životu', 'I dream of another life', 'Sanjati = to dream.'], ['Selim se zbog porodice', 'I am moving because of family', 'Zbog + genitive.'], ['Ostajem ovde, volim svoj grad', 'I am staying here, I love my city', 'Ostajati = to stay.'], ['Nije laka odluka', 'It is not an easy decision', 'Odluka = decision.']]
    }, {
      title: 'Visa & Embassy',
      pairs: [['Treba mi viza za rad', 'I need a work visa', 'Viza = visa.'], ['Ambasada je u centru', 'The embassy is in the centre', 'Ambasada = embassy.'], ['Čekam odgovor već mesecima', 'I have been waiting for an answer for months', 'Odgovor = answer.'], ['Termin je u utorak', 'The appointment is on Tuesday', 'Termin = appointment.'], ['Pasoš i druga dokumenta', 'Passport and other documents', 'Dokument = document.'], ['Dozvola za boravak', 'Residence permit', 'Boravak = stay / residence.']]
    }, {
      title: 'Life Abroad',
      pairs: [['Našao sam stan u Minhenu', 'I found a flat in Munich', 'Stan = flat.'], ['Posao je dobar, ali tempo je brz', 'The job is good, but the pace is fast', 'Tempo = pace.'], ['Učim jezik svaki dan', 'I learn the language every day', 'Jezik = language.'], ['Kolege su mi ljubazne', 'My colleagues are kind', 'Kolega = colleague.'], ['Vreme je hladnije nego kod kuće', 'The weather is colder than at home', 'Nego = than (comparison).'], ['Navikavam se na novi način života', 'I am getting used to a new way of life', 'Navikavati se na = to get used to.']]
    }, {
      title: 'Sending Money Home',
      pairs: [['Šaljem novac roditeljima', 'I send money to my parents', 'Šaljem = I send.'], ['Transfer traje dva dana', 'The transfer takes two days', 'Transfer = transfer.'], ['Menjam evre u dinare', 'I exchange euros for dinars', 'Dinar = dinar.'], ['Bankarska provizija je visoka', 'The bank fee is high', 'Provizija = fee / commission.'], ['Rodbina prima pomoć', 'The relatives receive support', 'Rođak = relative.'], ['Nije samo novac, to je ljubav', 'It is not just money, it is love', 'Ljubav = love.']]
    }, {
      title: 'Homesickness',
      pairs: [['Nedostaje mi porodica', 'I miss my family', 'Nedostajati = to be missed.'], ['Zvuci kuće mi fale', 'I miss the sounds of home', 'Faliti = to be missing.'], ['Zovem mamu svako veče', 'I call mum every evening', 'Svako veče = every evening.'], ['Plačem kad čujem staru pesmu', 'I cry when I hear an old song', 'Čuti = to hear.'], ['Osećam prazninu u grudima', 'I feel an emptiness in my chest', 'Grudi = chest (plural).'], ['Prijatelji onlajn pomažu', 'Online friends help', 'Pomažu = they help.']]
    }, {
      title: 'Visiting Home',
      pairs: [['Prvo pivo sa prijateljem', 'The first beer with a friend', 'Pivo = beer.'], ['Baka je napravila sarmu', 'Grandma made sarma', 'Sarma = cabbage rolls.'], ['Odlazim brzo, a dugo se čeka', 'I leave quickly, and the wait is long', 'Čekati = to wait.'], ['Vidimo se opet za godinu', 'See you again in a year', 'Opet = again.'], ['Ostajem samo dve nedelje', 'I am staying only two weeks', 'Ostajati = to stay.'], ['Nije lako otići ponovo', 'It is not easy to leave again', 'Otići = to leave.']]
    }, {
      title: 'Second Generation',
      pairs: [['Moja deca govore srpski kod kuće', 'My children speak Serbian at home', 'Kod kuće = at home.'], ['Rođeni su u Kanadi', 'They were born in Canada', 'Rođen = born.'], ['Deda ih uči pesmu', 'Grandpa teaches them a song', 'Učiti = to teach / learn.'], ['Mešaju jezike', 'They mix languages', 'Mešati = to mix.'], ['Kultura se čuva kroz hranu', 'Culture is kept through food', 'Kultura = culture.'], ['Dvostruki identitet', 'A dual identity', 'Identitet = identity.']]
    }, {
      title: 'Returning',
      pairs: [['Vraćam se u Srbiju sledeće godine', 'I am returning to Serbia next year', 'Vraćati se = to return.'], ['Sve se promenilo', 'Everything has changed', 'Promeniti se = to change.'], ['Grad je veći, ali poznat', 'The city is bigger, but familiar', 'Poznat = known / familiar.'], ['Imam dve kuće i dva doma', 'I have two houses and two homes', 'Dom = home.'], ['Dijaspora je deo Srbije', 'The diaspora is part of Serbia', 'Dijaspora = diaspora.'], ['Gde god da sam, nosim svoje', 'Wherever I am, I carry who I am', 'Nosim = I carry.']]
    }]
  }, {
    unitTitle: 'Balkans & Neighbours',
    subtitle: 'Countries, languages, former Yugoslavia and shared culture',
    lessons: [{
      title: 'Countries & Capitals',
      pairs: [['Srbija je u Evropi', 'Serbia is in Europe', 'Srbija = Serbia.'], ['Hrvatska ima more', 'Croatia has the sea', 'Hrvatska = Croatia.'], ['Bosna i Hercegovina', 'Bosnia and Herzegovina', 'Sarajevo je glavni grad.'] , ['Crna Gora je mala', 'Montenegro is small', 'Crna Gora = Montenegro.'], ['Mađarska je severno', 'Hungary is to the north', 'Severno = to the north.'], ['Glavni grad Rumunije je Bukurešt', 'The capital of Romania is Bucharest', 'Glavni grad = capital.']]
    }, {
      title: 'Languages Nearby',
      pairs: [['Govorim srpski i razumem hrvatski', 'I speak Serbian and understand Croatian', 'Hrvatski = Croatian.'], ['Bosanski i crnogorski su slični', 'Bosnian and Montenegrin are similar', 'Sličan = similar.'], ['Makedonski zvuči drugačije', 'Macedonian sounds different', 'Drugačije = differently.'], ['Slovenački je teži', 'Slovenian is harder', 'Teži = harder.'], ['Mađarski nije slovenski jezik', 'Hungarian is not a Slavic language', 'Jezik = language.'], ['Razumemo se uz trud', 'We understand each other with effort', 'Trud = effort.']]
    }, {
      title: 'Former Yugoslavia',
      pairs: [['Jugoslavija je bila zajednica', 'Yugoslavia was a union', 'Zajednica = community / union.'], ['Sada je više država', 'Now there are several states', 'Država = state / country.'], ['Granice su se menjale', 'The borders changed', 'Granica = border.'], ['Ljudi imaju rodbinu svuda', 'People have relatives everywhere', 'Svuda = everywhere.'], ['Zajednička istorija i muzika', 'Shared history and music', 'Zajednički = shared.'], ['Politika ostaje komplikovana', 'Politics remains complicated', 'Komplikovan = complicated.']]
    }, {
      title: 'Regional Food',
      pairs: [['Ćevapi sa kajmakom', 'Ćevapi with kajmak', 'Kajmak = dairy spread.'], ['Burek, pljeskavica i rakija', 'Burek, pljeskavica and rakija', 'Rakija = fruit brandy.'], ['Hrvatski kolač i bosanska kafa', 'A Croatian cake and Bosnian coffee', 'Kolač = cake.'], ['Makedonska musaka i pastrmka', 'Macedonian moussaka and trout', 'Pastrmka = trout.'], ['Crnogorski pršut i sir', 'Montenegrin prosciutto and cheese', 'Pršut = prosciutto.'], ['Sve zemlje imaju sličan ukus', 'All countries have a similar taste', 'Ukus = taste.']]
    }, {
      title: 'Stereotypes',
      pairs: [['Stereotipi nisu istina', 'Stereotypes are not the truth', 'Stereotip = stereotype.'], ['Svi na Balkanu piju kafu', 'Everyone in the Balkans drinks coffee', 'Balkan = the Balkans.'], ['Nisu svi isti', 'Not everyone is the same', 'Isti = the same.'], ['Šale o komšijama postoje', 'Jokes about neighbours exist', 'Šala = joke.'], ['Politika deli ljude', 'Politics divides people', 'Deliti = to divide.'], ['Gostoprimstvo je stvarno', 'Hospitality is real', 'Gostoprimstvo = hospitality.']]
    }, {
      title: 'Travelling Between',
      pairs: [['Idem u Sarajevo vozom', 'I am going to Sarajevo by train', 'Vozom = by train.'], ['Autobus ide šest sati', 'The bus takes six hours', 'Autobus = bus.'], ['Granica ima gužvu', 'The border has a crowd', 'Granica = border.'], ['Ponesi pasoš', 'Take your passport', 'Poneti = to take along.'], ['Menjačnica na stanici', 'Exchange office at the station', 'Stanica = station.'], ['Sve je blizu, a opet daleko', 'Everything is close, yet far', 'Opet = again / yet.']]
    }, {
      title: 'Shared Culture',
      pairs: [['Muzika spaja ljude', 'Music connects people', 'Spajati = to connect.'], ['Isti filmovi i pesme', 'The same films and songs', 'Isti = the same.'], ['Festivali u više gradova', 'Festivals in several cities', 'Više = several / more.'], ['Zajednički rečnik je velik', 'The shared vocabulary is large', 'Zajednički = shared.'], ['Sport izaziva strast', 'Sport provokes passion', 'Strast = passion.'], ['Prijateljstva bez granica', 'Friendships without borders', 'Bez + genitive.']]
    }, {
      title: 'Talking About the Region',
      pairs: [['Balkan je više od rata', 'The Balkans is more than war', 'Više od = more than.'], ['Volim sve narode', 'I love all peoples', 'Narod = people.'], ['Srbija, Hrvatska, Bosna...', 'Serbia, Croatia, Bosnia...', 'Countries in the region.'], ['Šta misliš o regionu?', 'What do you think about the region?', 'Misliti o = to think about.'], ['Poznavanje istorije pomaže', 'Knowing history helps', 'Znanje = knowledge.'], ['Zajedno smo jači', 'We are stronger together', 'Jači = stronger.']]
    }]
  }, {
    unitTitle: 'Dance & Nightlife',
    subtitle: 'Dancing, clubs, concerts and a night out',
    lessons: [{
      title: 'Types of Dance',
      pairs: [['Igramo kolo u krugu', 'We dance the kolo in a circle', 'Kolo = traditional circle dance.'], ['Tango je dramatičan', 'Tango is dramatic', 'Dramatičan = dramatic.'], ['Salsa je brza', 'Salsa is fast', 'Brza agrees with salsa (fem.).'], ['Valcer je elegantan', 'The waltz is elegant', 'Valcer = waltz.'], ['Učim da igram salsu', 'I am learning to dance salsa', 'Igram = I dance.'], ['Ples je dobar za telo', 'Dance is good for the body', 'Telo = body.']]
    }, {
      title: 'At the Club',
      pairs: [['Idemo u klub u jedanaest', 'We are going to the club at eleven', 'Klub = club.'], ['Ulaz je besplatan do ponoći', 'Entry is free until midnight', 'Ulaz = entry.'], ['Red je dugačak', 'The queue is long', 'Red = queue.'], ['DJ pušta dobru muziku', 'The DJ plays good music', 'Pušta = plays.'], ['Pijemo koktele', 'We are drinking cocktails', 'Koktel = cocktail.'], ['Zvuk je preglasan', 'The sound is too loud', 'Preglasan = too loud.']]
    }, {
      title: 'Concert',
      pairs: [['Koncert je rasprodat', 'The concert is sold out', 'Rasprodat = sold out.'], ['Bina je visoka', 'The stage is high', 'Bina = stage.'], ['Publika peva zajedno', 'The audience sings together', 'Pevati = to sing.'], ['Bend ima novi album', 'The band has a new album', 'Bend = band.'], ['Gitarista je odličan', 'The guitarist is excellent', 'Gitarista = guitarist.'], ['Posle koncerta idemo kući', 'After the concert we go home', 'Posle + genitive.']]
    }, {
      title: 'Getting Ready',
      pairs: [['Šta ću obući večeras?', 'What will I wear tonight?', 'Obući = to put on.'], ['Obući ću crnu haljinu', 'I will wear the black dress', 'Crnu = accusative fem.'], ['Nakit ide uz to', 'The jewellery goes with it', 'Uz + accusative = with.'], ['Nađi taksi aplikaciju', 'Find the taxi app', 'Aplikacija = app.'], ['Vozimo se s prijateljima', 'We are riding with friends', 'S + instrumental.'], ['Vidimo se ispred ulaza', 'See you in front of the entrance', 'Ispred + genitive.']]
    }, {
      title: 'Drinks & Toasts',
      pairs: [['Živeli!', 'Cheers!', 'Common toast.'], ['Naručujem jedno piće', 'I am ordering a drink', 'Piće = drink.'], ['Belo vino, molim', 'White wine, please', 'Vino = wine.'], ['Bez alkohola večeras', 'No alcohol tonight', 'Alkohol = alcohol.'], ['Kafa posle ponoći?', 'Coffee after midnight?', 'Posle + genitive.'], ['Koga čekaš?', 'Who are you waiting for?', 'Čekati = to wait for.']]
    }, {
      title: 'Dancing',
      pairs: [['Ova pesma ima ritam', 'This song has rhythm', 'Ritam = rhythm.'], ['Ne znam ovaj korak', 'I do not know this step', 'Korak = step.'], ['Vodi me, ja se puštam', 'Lead me, I follow', 'Voditi = to lead; puštati = to let go.'], ['Okrećeš se u ritmu', 'You turn with the rhythm', 'Okretati se = to turn.'], ['Umorila sam se, pauza', 'I am tired, a break', 'Pauza = break.'], ['Ti si prirodni talenat', 'You are a natural talent', 'Talenat = talent.']]
    }, {
      title: 'After the Party',
      pairs: [['Hajde da pojedemo nešto', 'Let us eat something', 'Hajde da + present.'], ['Sok od pomorandže, molim', 'Orange juice, please', 'Pomorandža = orange.'], ['Taksi dolazi za pet minuta', 'The taxi arrives in five minutes', 'Dolaziti = to arrive.'], ['Bilo je sjajno!', 'It was great!', 'Sjajno = great.'], ['Sutra spavamo do podneva', 'Tomorrow we sleep until noon', 'Podne = noon.'], ['Spremi se za sledeći vikend', 'Get ready for next weekend', 'Spremiti se = to get ready.']]
    }, {
      title: 'Music & Mood',
      pairs: [['Muzika menja raspoloženje', 'Music changes mood', 'Raspoloženje = mood.'], ['Ova pesma me podseća na leto', 'This song reminds me of summer', 'Podsećati = to remind.'], ['Plešem kad sam srećan', 'I dance when I am happy', 'Kad = when.'], ['Nekad je dovoljno sedeti', 'Sometimes it is enough to sit', 'Nekad = sometimes.'], ['Bila je duga noć', 'It was a long night', 'Duga agrees with noć (fem.).'], ['Sledeći put vodim tebe', 'Next time I am taking you', 'Voditi = to take / lead.']]
    }]
  }, {
    unitTitle: 'Cooking & Recipes',
    subtitle: 'Ingredients, measurements, steps and serving',
    lessons: [{
      title: 'Ingredients',
      pairs: [['Treba mi pola kila brašna', 'I need half a kilo of flour', 'Kilo = kilogram; pola = half.'], ['Dva jajeta i malo soli', 'Two eggs and a little salt', 'Soli = genitive of so.'], ['Mleko, šećer i puter', 'Milk, sugar and butter', 'Puter = butter.'], ['Luk, beli luk i šargarepa', 'Onion, garlic and carrot', 'Beli luk = garlic.'], ['Sveže meso ili povrće?', 'Fresh meat or vegetables?', 'Svež = fresh.'], ['Nedostaje mi ulje', 'I am out of oil', 'Nedostajati = to be missing.']]
    }, {
      title: 'Measurements',
      pairs: [['Dodaj kašiku ulja', 'Add a spoon of oil', 'Kašika = spoon.'], ['Dve čaše vode', 'Two glasses of water', 'Čaša = glass.'], ['Koliko grama?', 'How many grams?', 'Gram = gram.'], ['Malo bibera, ne previše', 'A little pepper, not too much', 'Biber = pepper.'], ['Sto grama sira', 'A hundred grams of cheese', 'Sto = hundred.'], ['Dovoljno je jedan limun', 'One lemon is enough', 'Dovoljno = enough.']]
    }, {
      title: 'Steps',
      pairs: [['Prvo zagrej rernu', 'First preheat the oven', 'Rerna = oven.'], ['Zatim iseckaj luk', 'Then chop the onion', 'Iseckati = to chop.'], ['Mešaj dok se ne zgusne', 'Stir until it thickens', 'Zgustiti se = to thicken.'], ['Sipaj smesu u tepsiju', 'Pour the mixture into the baking tray', 'Tepsija = baking tray.'], ['Krčkaj na tihoj vatri', 'Simmer on low heat', 'Krčkati = to simmer.'], ['Probaj i začini po ukusu', 'Taste and season to taste', 'Začiniti = to season.']]
    }, {
      title: 'Kitchen Gear',
      pairs: [['Šerpa je vruća', 'The pot is hot', 'Šerpa = pot.'], ['Uzmi tiganj', 'Take the pan', 'Tiganj = frying pan.'], ['Seci meso oštrim nožem', 'Cut the meat with a sharp knife', 'Instrumental: oštrim nožem.'], ['Daska za sečenje', 'A cutting board', 'Daska = board.'], ['Promešaj varjačom', 'Stir with a wooden spoon', 'Varjača = wooden spoon.'], ['Ocedi testeninu', 'Drain the pasta', 'Ocediti = to drain.']]
    }, {
      title: 'Tasting & Adjusting',
      pairs: [['Probaj supu', 'Taste the soup', 'Proba = taste.'], ['Preslano je', 'It is too salty', 'Preslano = too salty.'], ['Dodaj još malo vode', 'Add a little more water', 'Još = more.'], ['Nije dovoljno pečeno', 'It is not baked enough', 'Pečeno = baked.'], ['Odlično je, baš kako treba', 'It is excellent, just right', 'Baš kako treba = just right.'], ['Malo ljuto, ali fino', 'A little spicy, but nice', 'Ljuto = spicy.']]
    }, {
      title: 'Serving',
      pairs: [['Stavi tanjir na sto', 'Put a plate on the table', 'Tanjir = plate.'], ['Podeli na četiri dela', 'Divide into four portions', 'Deo = part / portion.'], ['Posluži toplo', 'Serve it warm', 'Poslužiti = to serve.'], ['Viljuška, nož i kašika', 'Fork, knife and spoon', 'Viljuška = fork.'], ['Imamo goste za ručak', 'We have guests for lunch', 'Gost = guest.'], ['Prijatno!', 'Enjoy your meal!', 'Standard wish before eating.']]
    }, {
      title: 'Cleaning Up',
      pairs: [['Perem sudove posle ručka', 'I wash the dishes after lunch', 'Sudovi = dishes.'], ['Obriši sto krpom', 'Wipe the table with a cloth', 'Krpa = cloth.'], ['Ostavi hranu u frižider', 'Put the food in the fridge', 'Frižider = fridge.'], ['Smeće ide u kantu', 'The rubbish goes in the bin', 'Smeće = rubbish.'], ['Pazi, vruće je', 'Careful, it is hot', 'Vruće = hot.'], ['Kuhinja je čista', 'The kitchen is clean', 'Čist = clean.']]
    }, {
      title: 'A Family Recipe',
      pairs: [['Bakina sarma je najbolja', 'Grandma\'s sarma is the best', 'Najbolji = the best.'], ['Taj recept se prenosi generacijama', 'That recipe is passed down through generations', 'Prenositi = to pass on.'], ['Tajna je u začinima', 'The secret is in the spices', 'Začin = spice.'], ['Kuvali smo celo popodne', 'We cooked all afternoon', 'Celo popodne = all afternoon.'], ['Sve je nestalo za minut', 'It was all gone in a minute', 'Nestati = to disappear.'], ['Da napišem recept?', 'Shall I write down the recipe?', 'Recept = recipe.']]
    }]
  }, {
    unitTitle: 'Riddles & Wordplay',
    subtitle: 'Riddles, proverbs, jokes and puzzles',
    lessons: [{
      title: 'Riddles',
      pairs: [['Pogodi zagonetku', 'Guess the riddle', 'Zagonetka = riddle.'], ['Šta je belo, a leti?', 'What is white and flies?', 'Leti = flies (leteti).'], ['Ima sto nogu, a ne hoda?', 'It has a hundred legs but does not walk?', 'Sto = hundred here.'], ['Odgovor je "sneg"', 'The answer is "snow"', 'Odgovor = answer.'], ['Ne znam, daj mi nagoveštaj', 'I do not know, give me a hint', 'Nagoveštaj = hint.'], ['Pogodio si!', 'You guessed it!', 'Pogoditi = to guess.']]
    }, {
      title: 'Proverbs',
      pairs: [['Ko rano rani, dve sreće grabi', 'The early bird gets the worm', 'Literally: who rises early grabs two fortunes.'], ['Bez muke nema nauke', 'No pain, no gain', 'Literally: without effort there is no learning.'], ['Bolje ikad nego nikad', 'Better late than never', 'Ikad = ever; nikad = never.'], ['Ne sudi knjigu po koricama', 'Do not judge a book by its cover', 'Korice = covers.'], ['Tiha voda bregove dere', 'Still waters run deep', 'Literally: quiet water wears down hills.'], ['Ruka ruku mije', 'You scratch my back, I scratch yours', 'Literally: hand washes hand.']]
    }, {
      title: 'Tongue Twisters',
      pairs: [['Pekara peče pečivo', 'The bakery bakes pastry', 'Tongue twister: repeated p and č.'], ['Šest šišmiša šišti', 'Six bats hiss', 'Tongue twister with š.'], ['Čučanj, čekić, čarapa', 'Squat, hammer, sock', 'Words starting with č.'], ['Ribar ribi riba ribu', 'The fisherman fishes a fish for the fish', 'Classic twist: riba = fish.'], ['Izriči brzo i jasno', 'Say it fast and clearly', 'Jasno = clearly.'], ['Zapleo sam se!', 'I got tongue-tied!', 'Zapliti se = to get tangled.']]
    }, {
      title: 'Puns & Jokes',
      pairs: [['Kako se zove pas bez nogu?', 'What do you call a dog with no legs?', 'Vic = joke setup.'], ['Ne znam, kako?', 'I do not know, how?', 'Common joke response.'], ['Šala je smešna', 'The joke is funny', 'Smešan = funny.'], ['Igra reči je neprevodiva', 'The wordplay is untranslatable', 'Igra reči = wordplay.'], ['Nasmejao si me', 'You made me laugh', 'Nasmejati = to make laugh.'], ['Loš vic, ali dobar pokušaj', 'Bad joke, but a good try', 'Pokušaj = attempt.']]
    }, {
      title: 'Crosswords & Puzzles',
      pairs: [['Reši ukrštene reči', 'Solve the crossword', 'Ukrštene reči = crossword.'], ['Reč ima sedam slova', 'The word has seven letters', 'Slovo = letter.'], ['Horizontalno i vertikalno', 'Across and down', 'Horizontalno = horizontally.'], ['Moj odgovor ne staje', 'My answer does not fit', 'Staje = fits.'], ['Slažem slagalicu', 'I am doing a jigsaw puzzle', 'Slagalica = puzzle.'], ['Komadić nedostaje', 'A piece is missing', 'Komadić = piece.']]
    }, {
      title: 'Anagrams',
      pairs: [['Premešaj slova', 'Rearrange the letters', 'Premešati = to rearrange.'], ['"Kafa" daje "faka"?', '"Kafa" gives "faka"?', 'Not a real word - just an example.'], ['Nova reč od istih slova', 'A new word from the same letters', 'Anagram = anagram.'], ['Koliko reči znaš?', 'How many words do you know?', 'Koliko = how many.'], ['Igra "reč po reč"', 'The game "word by word"', 'Word chain game.'], ['Asocijacija na "more"', 'An association with "sea"', 'Asocijacija = association.']]
    }, {
      title: 'Guess What',
      pairs: [['Zamisli nešto, pa ću pitati', 'Think of something, then I will ask', 'Zamisliti = to imagine / think of.'], ['Je li živo?', 'Is it alive?', 'Živ = alive.'], ['Da li se koristi u kuhinji?', 'Is it used in the kitchen?', 'Koristiti = to use.'], ['Veće od kuće?', 'Bigger than a house?', 'Veći = bigger.'], ['Skoro si pogodio', 'You almost got it', 'Skoro = almost.'], ['Tačno, to je slon!', 'Exactly, it is an elephant!', 'Slon = elephant.']]
    }, {
      title: 'Enjoying Language',
      pairs: [['Volim igre reči', 'I like word games', 'Igra = game.'], ['Srpski je bogat jezik', 'Serbian is a rich language', 'Bogat = rich.'], ['Svaka reč ima nijansu', 'Every word has a nuance', 'Nijansa = nuance.'], ['Šala pomaže učenju', 'Joking helps learning', 'Pomagati = to help.'], ['Zabavno je pogrešiti', 'It is fun to make a mistake', 'Pogrešiti = to make a mistake.'], ['Hajde još jednu zagonetku', 'Let us do one more riddle', 'Još jedna = one more.']]
    }]
  }];

  // Extra lessons appended to every unit so no tree ends early.
  const treeExtensions = {
    'Greetings & Basics': [{
      title: 'Introduce Yourself',
      pairs: [['Ja se zovem Ana', 'My name is Ana'], ['Kako se zoveš?', 'What is your name? (informal)'], ['Odakle si?', 'Where are you from?'], ['Ja sam iz Srbije', 'I am from Serbia'], ['Drago mi je', 'Nice to meet you']]
    }, {
      title: 'Formal vs Informal',
      pairs: [['Kako ste?', 'How are you? (formal)'], ['Kako si?', 'How are you? (informal)'], ['Dobar dan, gospodine', 'Good day, sir'], ['Ćao, druže', 'Hi, buddy'], ['Izvolite, sedite', 'Please, sit down']]
    }, {
      title: 'Small Talk & Farewell',
      pairs: [['Kako si danas?', 'How are you today?'], ['Sve je u redu', 'Everything is fine'], ['Vidimo se uskoro', 'See you soon'], ['Pozdravi porodicu', 'Say hello to your family'], ['Sve najbolje', 'All the best']]
    }, {
      title: 'Polite Openers',
      pairs: [['Izvinite, mogu li da vas pitam?', 'Excuse me, may I ask you?'], ['Govorim malo srpski', 'I speak a little Serbian'], ['Molim vas, govorite sporije', 'Please speak more slowly'], ['Hvala na strpljenju', 'Thank you for your patience'], ['Kako se to kaže?', 'How do you say that?']]
    }, {
      title: 'Yes, No & Maybe',
      pairs: [['Da', 'Yes'], ['Ne', 'No'], ['Možda', 'Maybe'], ['Naravno', 'Of course'], ['Nikako', 'No way / Not at all']]
    }],
    'At the Café': [{
      title: 'Coffee Culture',
      pairs: [['Kafa bez mleka', 'Coffee without milk'], ['Espresso', 'Espresso'], ['Domaća kafa', 'Traditional Serbian coffee'], ['Kafa za poneti', 'Coffee to go'], ['Još jedna kafa', 'One more coffee']]
    }, {
      title: 'Breakfast & Snacks',
      pairs: [['Burek sa sirom', 'Cheese burek'], ['Kifla', 'Bread roll'], ['Jogurt', 'Yogurt'], ['Sendvič', 'Sandwich'], ['Palačinke', 'Crepes']]
    }, {
      title: 'Special Requests',
      pairs: [['Bez šećera, molim', 'No sugar, please'], ['Sa medom', 'With honey'], ['Hladno mleko', 'Cold milk'], ['Bez leda', 'No ice'], ['Odvojeno, molim', 'Separately, please']]
    }, {
      title: 'Cold Drinks & Juice',
      pairs: [['Sok od jabuke', 'Apple juice'], ['Limunada', 'Lemonade'], ['Ledeni čaj', 'Iced tea'], ['Mineralna voda', 'Mineral water'], ['Cedevita', 'Orange drink powder']]
    }, {
      title: 'Paying & Tipping',
      pairs: [['Može li račun?', 'Could I have the bill?'], ['Plaćam karticom', 'I am paying by card'], ['Plaćam kešom', 'I am paying cash'], ['Zadržite kusur', 'Keep the change'], ['Bilo je ukusno', 'It was delicious']]
    }],
    'Getting Around': [{
      title: 'Taxis & Directions',
      pairs: [['Vozite me do hotela, molim', 'Take me to the hotel, please'], ['Koliko košta vožnja?', 'How much is the ride?'], ['Stanite ovde, molim', 'Stop here, please'], ['Idite levo', 'Go left'], ['Stigli smo', 'We have arrived']]
    }, {
      title: 'At the Station',
      pairs: [['Gde je blagajna?', 'Where is the ticket office?'], ['Jedna povratna karta', 'One return ticket'], ['Koji peron?', 'Which platform?'], ['Kada polazi voz?', 'When does the train leave?'], ['Da li kasni?', 'Is it delayed?']]
    }, {
      title: 'Emergencies & Help',
      pairs: [['Izgubio sam se', 'I am lost (male)'], ['Pozovite policiju', 'Call the police'], ['Treba mi lekar', 'I need a doctor'], ['Gde je najbliža apoteka?', 'Where is the nearest pharmacy?'], ['Pomozite mi, molim', 'Help me, please']]
    }, {
      title: 'On the Street',
      pairs: [['Pešački prelaz', 'Pedestrian crossing'], ['Semafor', 'Traffic light'], ['Trotoar', 'Sidewalk'], ['Raskrsnica', 'Intersection'], ['Prelaz', 'Crossing']]
    }, {
      title: 'Buying Tickets',
      pairs: [['Jednu kartu, molim', 'One ticket, please'], ['Dve karte', 'Two tickets'], ['Studentska karta', 'Student ticket'], ['Dnevna karta', 'Day ticket'], ['Gde mogu da kupim kartu?', 'Where can I buy a ticket?']]
    }],
    'Numbers & Counting': [{
      title: 'Counting in Context',
      pairs: [['Dva hleba', 'Two loaves of bread'], ['Tri jabuke', 'Three apples'], ['Pet dinara', 'Five dinars'], ['Sedam dana', 'Seven days'], ['Deset minuta', 'Ten minutes']]
    }, {
      title: 'Math & Amounts',
      pairs: [['Plus', 'Plus'], ['Minus', 'Minus'], ['Jednako', 'Equals'], ['Pola', 'Half'], ['Ukupno', 'Total']]
    }],
    'Family & People': [{
      title: 'Extended Family',
      pairs: [['Ujak', 'Uncle (mother\'s brother)'], ['Ujna', 'Aunt (uncle\'s wife)'], ['Teča', 'Uncle (aunt\'s husband)'], ['Strina', 'Aunt (father\'s brother\'s wife)'], ['Brat od tetke', 'Cousin (male)']]
    }, {
      title: 'Relationships & Status',
      pairs: [['Oženjen', 'Married (male)'], ['Udana', 'Married (female)'], ['Verenik', 'Fiancé'], ['Razveden', 'Divorced (male)'], ['Samac', 'Single (male)']]
    }],
    'Food & Dining': [{
      title: 'Cooking & Kitchen',
      pairs: [['Kuvam ručak', 'I am cooking lunch'], ['Pečem hleb', 'I am baking bread'], ['Seckam luk', 'I am chopping onion'], ['Mešam sos', 'I am stirring the sauce'], ['Probam jelo', 'I am tasting the dish']]
    }, {
      title: 'At the Table',
      pairs: [['Daj mi tanjir', 'Give me a plate'], ['Dodaj mi so', 'Pass me the salt'], ['Ovo je ukusno', 'This is delicious'], ['Nisam gladan', 'I am not hungry (male)'], ['Sit sam, hvala', 'I am full, thank you (male)']]
    }],
    'Time, Days & Weather': [{
      title: 'Months & Dates',
      pairs: [['Januar', 'January'], ['Mart', 'March'], ['Avgust', 'August'], ['Prvi maj', 'May 1st'], ['Dvadeset treći april', 'April 23rd']]
    }, {
      title: 'Daily Schedule',
      pairs: [['Ujutru', 'In the morning'], ['U podne', 'At noon'], ['Popodne', 'In the afternoon'], ['Uveče', 'In the evening'], ['Noću', 'At night']]
    }],
    'Home & Daily Routine': [{
      title: 'Cleaning & Laundry',
      pairs: [['Usisavam', 'I am vacuuming'], ['Brišem prašinu', 'I am dusting'], ['Perem veš', 'I am doing laundry'], ['Pečem kolače', 'I am baking cookies'], ['Slažem stvari', 'I am putting things away']]
    }, {
      title: 'Neighbors & Building',
      pairs: [['Komšija', 'Neighbor'], ['Stanar', 'Tenant'], ['Lift', 'Elevator'], ['Zgrada', 'Building'], ['Dvorište', 'Courtyard']]
    }],
    'Shopping & Money': [{
      title: 'Bargaining & Returns',
      pairs: [['Može li jeftinije?', 'Can it be cheaper?'], ['Imate li veći broj?', 'Do you have a bigger size?'], ['Mogu li da vratim ovo?', 'Can I return this?'], ['Treba mi račun', 'I need a receipt'], ['Platiću karticom', 'I will pay by card']]
    }, {
      title: 'Groceries & Quantities',
      pairs: [['Kilo krompira', 'A kilo of potatoes'], ['Litar mleka', 'A liter of milk'], ['Paket jaja', 'A carton of eggs'], ['Vekna hleba', 'A loaf of bread'], ['Konzerva pasulja', 'A can of beans']]
    }],
    'Travel & Hotel': [{
      title: 'Directions & Transport',
      pairs: [['Gde je autobuska stanica?', 'Where is the bus station?'], ['Koliko traje put?', 'How long does the trip take?'], ['Da li je daleko?', 'Is it far?'], ['Idemo taksijem', 'We are going by taxi'], ['Čekam voz', 'I am waiting for the train']]
    }, {
      title: 'Problems on the Road',
      pairs: [['Izgubio sam pasoš', 'I lost my passport (male)'], ['Auto se pokvario', 'The car broke down'], ['Kasnim na let', 'I am late for my flight'], ['Treba mi pomoć', 'I need help'], ['Gde mogu da parkiram?', 'Where can I park?']]
    }],
    'Feelings & Health': [{
      title: 'At the Doctor',
      pairs: [['Boli me grlo', 'My throat hurts'], ['Imam temperaturu', 'I have a fever'], ['Treba mi recept', 'I need a prescription'], ['Uzmite tabletu', 'Take a tablet'], ['Osećam se bolje', 'I feel better']]
    }, {
      title: 'Comforting Others',
      pairs: [['Razumem te', 'I understand you'], ['Biće bolje', 'It will get better'], ['Odmori se malo', 'Rest a little'], ['Tu sam za tebe', 'I am here for you'], ['Nemoj da brineš', 'Do not worry']]
    }],
    'Hobbies & Leisure': [{
      title: 'Weekend Activities',
      pairs: [['Idem u šetnju', 'I am going for a walk'], ['Gledam utakmicu', 'I am watching the match'], ['Čitam knjigu', 'I am reading a book'], ['Slikam', 'I am taking photos'], ['Pevam', 'I am singing']]
    }, {
      title: 'Invitations',
      pairs: [['Hoćeš li da ideš?', 'Do you want to go?'], ['Slobodan si večeras?', 'Are you free tonight? (male)'], ['Hajde na kafu', 'Let us go for coffee'], ['Vidimo se u parku', 'See you in the park'], ['Javi mi se', 'Get in touch with me']]
    }],
    'Work, School & Tech': [{
      title: 'Email & Messaging',
      pairs: [['Poslao sam mejl', 'I sent an email (male)'], ['Odgovoriću sutra', 'I will answer tomorrow'], ['Pošalji prilog', 'Send the attachment'], ['Proveri poruku', 'Check the message'], ['Javi se kad stigneš', 'Let me know when you arrive']]
    }, {
      title: 'Job & Career',
      pairs: [['Tražim posao', 'I am looking for a job'], ['Imam intervju', 'I have an interview'], ['Radim od kuće', 'I work from home'], ['Plata', 'Salary'], ['Godišnji odmor', 'Annual leave']]
    }],
    'Nature & Serbia': [{
      title: 'Weather & Seasons Outdoors',
      pairs: [['Prolećna kiša', 'Spring rain'], ['Letnja vrućina', 'Summer heat'], ['Jesenji vetar', 'Autumn wind'], ['Zimska magla', 'Winter fog'], ['Sneg pada', 'It is snowing']]
    }, {
      title: 'Outdoor Activities',
      pairs: [['Planinarenje', 'Hiking'], ['Kampovanje', 'Camping'], ['Ribolov', 'Fishing'], ['Biciklizam', 'Cycling'], ['Piknik', 'Picnic']]
    }],
    'Everyday Conversations': [{
      title: 'Disagreeing Politely',
      pairs: [['Ne slažem se u potpunosti', 'I do not completely agree'], ['Razumem, ali...', 'I understand, but...'], ['To zavisi', 'That depends'], ['Nisam siguran', 'I am not sure (male)'], ['Možda grešim', 'Maybe I am wrong']]
    }, {
      title: 'Ending a Conversation',
      pairs: [['Moram da idem', 'I have to go'], ['Bilo je lepo', 'It was nice'], ['Čujemo se', 'We will hear from each other'], ['Pozdravi sve', 'Say hello to everyone'], ['Vidimo se sutra', 'See you tomorrow']]
    }, {
      title: 'Clarifying & Checking',
      pairs: [['Kako to misliš?', 'What do you mean?'], ['Možeš li da ponoviš?', 'Can you repeat?'], ['Nisam te razumeo', 'I did not understand you (male)'], ['Šta si rekao?', 'What did you say?'], ['Samo polako', 'Take it easy']]
    }],
    'Serbian Cuisine & Kafana': [{
      title: 'Grill & Sides',
      pairs: [['Ćevapi sa lukom', 'Ćevapi with onion'], ['Pljeskavica sa kajmakom', 'Pljeskavica with kajmak'], ['Šopska salata', 'Shopska salad'], ['Pomfrit', 'French fries'], ['Lepinja', 'Flatbread']]
    }, {
      title: 'Kafana Talk',
      pairs: [['Sedite, molim', 'Please sit down'], ['Šta ćete popiti?', 'What will you drink?'], ['Još jedno pivo', 'One more beer'], ['Račun, molim', 'The bill, please'], ['Hvala na gostoprimstvu', 'Thank you for the hospitality']]
    }],
    'Belgrade & Landmarks': [{
      title: 'Orientation in Belgrade',
      pairs: [['Centar grada', 'City center'], ['Stari grad', 'Old Town'], ['Novi Beograd', 'New Belgrade'], ['Most na Adi', 'Ada Bridge'], ['Bulevar', 'Boulevard']]
    }, {
      title: 'Outings & Views',
      pairs: [['Šetnja kejom', 'A walk along the quay'], ['Vidikovac', 'Viewpoint'], ['Splav', 'River club / barge'], ['Pijaca', 'Open market'], ['Izlet', 'Day trip']]
    }],
    'Arts, Books & Cinema': [{
      title: 'Talking About a Book',
      pairs: [['Glavni lik', 'Main character'], ['Radnja', 'Plot'], ['Autor', 'Author'], ['Poglavlje', 'Chapter'], ['Kraj', 'Ending']]
    }, {
      title: 'At the Cinema',
      pairs: [['Karta za film', 'Movie ticket'], ['Koji žanr?', 'Which genre?'], ['Sinhronizovano', 'Dubbed'], ['Titlovi', 'Subtitles'], ['Počinje u osam', 'It starts at eight']]
    }],
    'Idioms & Natural Serbian': [{
      title: 'Everyday Idioms 3',
      pairs: [['Nema šanse', 'No way'], ['Ma daj!', 'Come on!'], ['Sve u svemu', 'All in all'], ['Za sada', 'For now'], ['Nema veze', 'Never mind']]
    }, {
      title: 'Warm Expressions',
      pairs: [['Hvala od srca', 'Thanks from the heart'], ['Blagoslov', 'Blessing'], ['Srećan put', 'Have a safe trip'], ['Čuvaj se', 'Take care'], ['Javi se', 'Get in touch']]
    }],
    'Intermediate Grammar: Cases & Aspect (B1)': [{
      title: 'Accusative & Motion',
      pairs: [['Idem u školu', 'I am going to school'], ['Gledam film', 'I am watching a film'], ['Pijem vodu', 'I am drinking water'], ['Nosim knjigu', 'I am carrying a book'], ['Vidim prijatelja', 'I see a friend']]
    }, {
      title: 'Aspect in Action',
      pairs: [['Pišem pismo', 'I am writing a letter'], ['Napišem pismo', 'I write a letter (completed)'], ['Čitam knjigu', 'I am reading a book'], ['Pročitam knjigu', 'I read a book (completed)'], ['Učim lekciju', 'I am learning the lesson']]
    }],
    'Upper-Intermediate: Conditionals & Debate (B2)': [{
      title: 'Hypotheticals',
      pairs: [['Da imam vremena, došao bih', 'If I had time, I would come'], ['Kad bih mogao, pomogao bih', 'If I could, I would help'], ['Da si rekao, znali bismo', 'If you had said, we would have known'], ['Ako budeš došao, javi', 'If you come, let me know'], ['U suprotnom, otkazujemo', 'Otherwise, we cancel']]
    }, {
      title: 'Agreeing & Disagreeing Formally',
      pairs: [['Delimično se slažem', 'I partially agree'], ['Ne mogu da se složim', 'I cannot agree'], ['To je diskutabilno', 'That is debatable'], ['Slažem se u načelu', 'I agree in principle'], ['Ostajem pri svom stavu', 'I stand by my position']]
    }],
    'Business, Law & Economics (B2–C1)': [{
      title: 'Meetings & Minutes',
      pairs: [['Dnevni red', 'Agenda'], ['Zapisnik', 'Minutes'], ['Usvojen predlog', 'Adopted proposal'], ['Glasanje', 'Voting'], ['Zaključak sastanka', 'Meeting conclusion']]
    }, {
      title: 'Invoices & Payment',
      pairs: [['Faktura', 'Invoice'], ['Rok plaćanja', 'Payment deadline'], ['Avans', 'Advance payment'], ['PDV', 'VAT'], ['Uplata', 'Payment']]
    }],
    'Science, Academia & Philosophy (C1)': [{
      title: 'Research Process',
      pairs: [['Cilj istraživanja', 'Research aim'], ['Uzorak', 'Sample'], ['Metodologija', 'Methodology'], ['Rezultati', 'Results'], ['Zaključak', 'Conclusion']]
    }, {
      title: 'Academic Discourse',
      pairs: [['Prema tome', 'Therefore'], ['S druge strane', 'On the other hand'], ['U zaključku', 'In conclusion'], ['Navedeni izvori', 'Cited sources'], ['Dalja istraživanja', 'Further research']]
    }],
    'Advanced Literature, Nuance & Mastery (C1–C2)': [{
      title: 'Stylistic Devices',
      pairs: [['Metafora', 'Metaphor'], ['Ironija', 'Irony'], ['Alegorija', 'Allegory'], ['Ritam', 'Rhythm'], ['Motiv', 'Motive']]
    }, {
      title: 'Nuanced Verbs',
      pairs: [['Nagovestiti', 'To hint'], ['Podrazumevati', 'To imply'], ['Preispitati', 'To reconsider'], ['Oslikati', 'To depict'], ['Prožeti', 'To imbue']]
    }],
    'Essential Verbs & Actions': [{
      title: 'Reflexive Verbs',
      pairs: [['Sećam se', 'I remember'], ['Bojim se', 'I am afraid'], ['Nadam se', 'I hope'], ['Šetam se', 'I am strolling'], ['Oblačim se', 'I am getting dressed']]
    }, {
      title: 'Phrasal Patterns',
      pairs: [['Zavisi od', 'Depends on'], ['Sastoji se od', 'Consists of'], ['Odnosi se na', 'Refers to'], ['Uzrokuje', 'Causes'], ['Dovodi do', 'Leads to']]
    }],
    'Adjectives, Opposites & Descriptions': [{
      title: 'Personality & Mood',
      pairs: [['Veseo', 'Cheerful'], ['Tužan', 'Sad'], ['Miran', 'Calm'], ['Nervozan', 'Nervous'], ['Druželjubiv', 'Sociable']]
    }, {
      title: 'Texture & Material',
      pairs: [['Glatko', 'Smooth'], ['Grubo', 'Rough'], ['Mekano', 'Soft'], ['Tvrdo', 'Hard'], ['Sjajno', 'Shiny']]
    }],
    'Home, Tools & Everyday Objects': [{
      title: 'Tools & Repairs',
      pairs: [['Čekić', 'Hammer'], ['Šrafciger', 'Screwdriver'], ['Ekser', 'Nail'], ['Merdevine', 'Ladder'], ['Popravka', 'Repair']]
    }, {
      title: 'Everyday Objects',
      pairs: [['Pepeljara', 'Ashtray'], ['Upaljač', 'Lighter'], ['Novine', 'Newspaper'], ['Ključevi', 'Keys'], ['Torba', 'Bag']]
    }],
    'Nature, Geography & Universe': [{
      title: 'Directions in Nature',
      pairs: [['Sever', 'North'], ['Jug', 'South'], ['Istok', 'East'], ['Zapad', 'West'], ['Severozapad', 'Northwest']]
    }, {
      title: 'Natural Phenomena',
      pairs: [['Zemljotres', 'Earthquake'], ['Poplava', 'Flood'], ['Suša', 'Drought'], ['Oluja', 'Storm'], ['Magla', 'Fog']]
    }]
  };
  const LEVELS = ['A1', 'A1', 'A1', 'A1', 'A1', 'A2', 'A2', 'A2', 'A2', 'A2', 'A2', 'A2', 'A2', 'A2', 'B', 'B', 'B', 'B', 'B', 'C', 'C', 'A1', 'A1', 'A2', 'A2', 'A2', 'A2', 'B', 'A2', 'B', 'A2', 'A2', 'A2', 'B', 'A2', 'A2', 'B', 'A2', 'A2', 'B', 'B', 'A2', 'C', 'A2', 'B', 'B', 'A2', 'B', 'A2', 'A2', 'A2', 'B'];
  const PALETTE = ['violet', 'rose', 'teal', 'indigo', 'orange', 'cyan'];
  const LETTER = /[A-Za-zČĆŠŽĐčćšžđ]/;
  const makeRng = seed => {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    let a = h >>> 0;
    return () => {
      a = a + 0x6D2B79F5 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  };
  const sShuffle = (arr, rng) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const wordsOf = t => t.split(/\s+/).filter(w => LETTER.test(w));
  const coreWord = w => w.replace(/^[^A-Za-zČĆŠŽĐčćšžđ]+|[^A-Za-zČĆŠŽĐčćšžđ]+$/g, '');
  const lenBucket = lat => Math.min(3, wordsOf(lat).length);
  const lastLetter = s => coreWord(s).slice(-1).toLowerCase();
  const autoTip = (lat, cyr, en) => {
    const toks = lat.split(/\s+/).map(coreWord).filter(Boolean);
    const low = toks.map(t => t.toLowerCase());
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const facts = [];
    const isQuestion = lat.trim().endsWith('?') || low.includes('li');
    const prevWord = i => i > 0 ? low[i - 1] : '';
    const impI = isQuestion ? -1 : low.findIndex((w, i) => w.length >= 5 && /(ajte|ujte|ijte|ite)$/.test(w) && prevWord(i) !== 'vi');
    if (impI >= 0) {
      facts.push(`${cap(low[impI])} ends in -te: the polite/plural imperative (drop -te for informal singular: ${low[impI].slice(0, -2)}).`);
    }
    if (low.includes('se')) {
      facts.push(`Se is the reflexive clitic ("oneself") and normally sits in second position in "${lat}".`);
    }
    if (low.includes('bez')) {
      facts.push(`Bez ("without") governs the genitive case, changing noun endings in "${lat}".`);
    }
    const saI = low.findIndex(w => w === 'sa' || w === 's');
    if (saI >= 0 && low[saI + 1] && /(om|em)$/.test(low[saI + 1]) && low[saI + 1] !== 'obzirom') {
      facts.push(`Sa / s ("with") governs the instrumental case (-om/-em) in "${lat}" ("${en}").`);
    }
    if (low.includes('li')) {
      facts.push(`Li is the yes/no question particle following the verb or "da" ("mogu li", "da li").`);
    }
    if (low[0] === 'ne' && low.length >= 2 && !/^ne,/.test(lat.trim().toLowerCase()) && !/(ći|jući)$/.test(low[1])) {
      facts.push(`Ne goes directly before the conjugated verb to negate it ("ne ${low[1]}").`);
    }
    return facts.slice(0, 2).join(' ');
  };
  const topics = [...coreTopics.map(t => ({
    ...t,
    level: 'A1',
    badgeColor: t.badgeColor
  })), ...expansionTopics.map((t, i) => ({
    ...t,
    level: LEVELS[i] || 'A2',
    badgeColor: PALETTE[i % PALETTE.length]
  }))].map(t => ({
    ...t,
    lessons: [...t.lessons, ...(treeExtensions[t.unitTitle] || [])]
  }));
  const EXTRA_A1_RAW = `
Hello & Good Day
Pozdrav|Greeting
Zdravo svima|Hello, everyone
Dobro jutro, gospođo|Good morning, madam
Dobar dan, gospodine|Good day, sir
Vidimo se|See you later
Vidimo se sutra|See you tomorrow
Do sutra|Until tomorrow
Prijatno veče|Have a pleasant evening
Laku noć svima|Good night, everyone

Please, Thanks & Manners
Hvala|Thank you
Hvala vam|Thank you (formal)
Hvala ti|Thank you (informal)
Molim vas|Please (formal)
Oprostite|Pardon me / Forgive me
Žao mi je|I am sorry
Nije ništa|It is nothing
Hvala puno|Thanks a lot
Slobodno|Go ahead / Feel free

Names & How Are You?
Kako ste?|How are you? (formal)
Kako se zovete?|What is your name? (formal)
Ja sam Marko.|I am Marko.
Odlično sam|I am great
Tako-tako|So-so
A ti?|And you? (informal)
A vi?|And you? (formal)
Odakle si?|Where are you from?
Ja sam iz Amerike.|I am from America.

Ordering Coffee & Drinks
Jedan čaj, molim|One tea, please
Čaša vode|A glass of water
Hladna voda|Cold water
Topla čokolada|Hot chocolate
Sok od pomorandže|Orange juice
Jedno pivo, molim|One beer, please
Kafa sa šećerom|Coffee with sugar
Mleko|Milk
Šećer|Sugar

Pastries, Menu & Preferences
Meni, molim|The menu, please
Šta preporučujete?|What do you recommend?
Imate li kolače?|Do you have cakes?
Želim čaj|I would like tea
Šta želite?|What would you like?
Ovo mi se sviđa|I like this
Sa mlekom ili bez?|With milk or without?
Mali ili veliki?|Small or large?
Sendvič|Sandwich

The Bill & Paying
Plaćam kešom|I am paying cash
Plaćam karticom|I am paying by card
Koliko dugujem?|How much do I owe?
Ukupno|Total
Plaćamo odvojeno|We are paying separately
Plaćamo zajedno|We are paying together
Imate li sitno?|Do you have small change?
Napojnica|Tip (gratuity)
Zadržite kusur|Keep the change

Where Is It?
Desno|Right
Levo|Left
Daleko|Far
Gde je toalet?|Where is the toilet?
Skrenite desno|Turn right
Na uglu|On the corner
Preko puta|Across the street
Ovde|Here
Tamo|There

Buses, Trams & Tickets
Autobus|Bus
Tramvaj|Tram
Taksi|Taxi
Povratna karta|Return ticket
Gde staje autobus?|Where does the bus stop?
Kada polazi voz?|When does the train leave?
Koji peron?|Which platform?
Idem u centar|I am going to the center
Pozovite taksi|Call a taxi

Time, Help & Destination
Pomozite mi, molim vas|Help me, please
Izgubio sam se|I am lost (male)
Govorim malo srpski|I speak a little Serbian
Razumem|I understand
Ne govorim dobro srpski|I do not speak Serbian well
Kako se ovo kaže?|How do you say this?
Šta je ovo?|What is this?
Gde je policija?|Where is the police?
Zovite hitnu pomoć|Call an ambulance

Numbers 1–5
Nula|Zero
Jedna kafa|One coffee
Dve kafe|Two coffees
Tri sata|Three hours
Četiri dana|Four days
Jedan, dva, tri|One, two, three
Moj broj je pet|My number is five
Broj jedan|Number one
Dva puta|Twice
Jednom|Once

Numbers 6–10
Šest jaja|Six eggs
Sedam dana u nedelji|Seven days in a week
Osam sati|Eight hours
Devet mačaka|Nine cats
Deset prstiju|Ten fingers
Šest plus četiri|Six plus four
Deset minus pet|Ten minus five
Sedam puta|Seven times
Osam i devet|Eight and nine
Brojim do deset|I count to ten

Tens & Twenty
Šezdeset|Sixty
Sedamdeset|Seventy
Osamdeset|Eighty
Devedeset|Ninety
Jedanaest|Eleven
Dvanaest|Twelve
Petnaest|Fifteen
Dvadeset jedan|Twenty-one
Dvadeset pet|Twenty-five
Hiljada|Thousand

How Many & Prices
Koliko je ovo?|How much is this?
Sto dinara|One hundred dinars
Dvesta dinara|Two hundred dinars
Dva evra|Two euros
Pet evra|Five euros
Jeftino je|It is cheap
Skupo je|It is expensive
Koliko ljudi?|How many people?
Koliko godina imaš?|How old are you?
Imam dvadeset godina|I am twenty years old

First, Second & More
Četvrti|Fourth
Peti|Fifth
Poslednji|Last
Prvi put|First time
Drugi sprat|Second floor
Treći dan|Third day
Više|More
Manje|Less
Dosta|Quite a lot / Plenty
Nekoliko|Several

Shopping Quantities
Pola|Half
Pola kilograma|Half a kilogram
Jedan kilogram|One kilogram
Jedan litar|One liter
Sto grama|One hundred grams
Dva kilograma|Two kilograms
Flaša vode|A bottle of water
Kutija|A box
Par|A pair
Još jedan|One more

Immediate Family
Mama|Mom
Tata|Dad
Muž|Husband
Žena|Wife / Woman
Moja majka|My mother
Moj otac|My father
Imam brata|I have a brother
Imam sestru|I have a sister
Moja braća|My brothers
Moje sestre|My sisters

Parents & Children
Moji roditelji|My parents
Moj sin|My son
Moja ćerka|My daughter
Imam dvoje dece|I have two children
Beba|Baby
Dečak|Boy
Devojčica|Girl (child)
Devojka|Girl / Girlfriend
Unuk|Grandson
Unuka|Granddaughter

Grandparents & Relatives
Moja baka|My grandmother
Moj deda|My grandfather
Stric|Uncle (father’s brother)
Rođaka|Cousin (female)
Snaja|Daughter-in-law
Zet|Son-in-law
Svekrva|Mother-in-law (husband’s mother)
Svekar|Father-in-law (husband’s father)
Bratanac|Nephew (brother’s son)
Sestričina|Niece (sister’s daughter)

Friends & Neighbors
Moj prijatelj|My friend
Moja prijateljica|My friend (female)
Najbolji prijatelj|Best friend
Komšinica|Neighbor (female)
Drugar|Friend (male, informal)
Drugarica|Friend (female, informal)
Gost|Guest
Domaćin|Host
Stranac|Foreigner / Stranger
Šef|Boss

Describing People
Nizak|Short
Mršav|Thin
Jak|Strong
Lep|Beautiful / Handsome
Veseo|Cheerful
Ozbiljan|Serious
Plav|Blond
Tamnokos|Dark-haired
Smiren|Calm
Visok čovek|A tall man

My Family Story
Ovo je moja majka|This is my mother
Moj otac radi|My father works
Moji roditelji žive u Nišu|My parents live in Niš
Imam dve sestre|I have two sisters
Ona je moja žena|She is my wife
Naša porodica je mala|Our family is small
Moja baka kuva|My grandmother cooks
Deda čita novine|Grandfather reads the newspaper
Moja ćerka ide u školu|My daughter goes to school
Moj sin ima deset godina|My son is ten years old

Bread, Cheese & Basics
Jaje|Egg
Pirinač|Rice
Testenina|Pasta
Piletina|Chicken
Svinjetina|Pork
Govedina|Beef
Šunka|Ham
Puter|Butter
So|Salt
Biber|Pepper (spice)

Vegetables & Salads
Luk|Onion
Beli luk|Garlic
Šargarepa|Carrot
Paprika|Bell pepper
Kupus|Cabbage
Spanać|Spinach
Pasulj|Beans
Pečurke|Mushrooms
Grašak|Peas
Kukuruz|Corn

Fruits & Sweets
Kruška|Pear
Pomorandža|Orange
Limun|Lemon
Grožđe|Grapes
Breskva|Peach
Šljiva|Plum
Višnja|Sour cherry
Trešnja|Cherry
Lubenica|Watermelon
Čokolada|Chocolate

At the Restaurant
Konobarica|Waitress
Jelovnik|Menu
Doručak|Breakfast
Ručak|Lunch
Večera|Dinner
Porcija|Portion
Napitak|Drink
Zalogaj|Bite
Rezervisan sto|Reserved table
Slobodan sto|Free table

Flavors & Appetite
Gladna sam|I am hungry (female)
Sit sam|I am full (male)
Sita sam|I am full (female)
Nisam gladan|I am not hungry (male)
Veoma je ukusno|It is very tasty
Preslano je|It is too salty
Ovo je ljuto|This is spicy
Volim slatko|I like sweet things
Ne volim ljuto|I do not like spicy food
Šta jedeš?|What are you eating?

Thirst & Dietary Needs
Žedna sam|I am thirsty (female)
Pijem vodu|I drink water
Pijem sok|I drink juice
Ne jedem meso|I do not eat meat
Alergičan sam na orahe|I am allergic to walnuts (male)
Bez glutena|Gluten-free
Bez mleka|Without milk
Imate li vegetarijanska jela?|Do you have vegetarian dishes?
Ne pijem alkohol|I do not drink alcohol
Jedem povrće|I eat vegetables

Days of the Week
Koji je danas dan?|What day is it today?
Danas je ponedeljak|Today is Monday
Sutra je utorak|Tomorrow is Tuesday
U sredu|On Wednesday
U petak|On Friday
Radni dan|Workday
Svaki dan|Every day
Ceo dan|The whole day
Prekjuče|The day before yesterday
Prekosutra|The day after tomorrow

Weekend & Time Words
Vikend|Weekend
Za vikend|On the weekend
U subotu|On Saturday
U nedelju|On Sunday
Ove nedelje|This week
Sledeće nedelje|Next week
Prošle nedelje|Last week
Uskoro|Soon
Već|Already
Odmah|Immediately

Parts of the Day
Ujutru|In the morning
Uveče|In the evening
Noću|At night
Pre podne|Before noon
Ponoć|Midnight
Sumrak|Dusk
Svitanje|Dawn
Sutra ujutru|Tomorrow morning
Večeras|Tonight
Jutros|This morning

Asking for Time
Jedan sat|One o'clock
Pet sati|Five o'clock
Pola tri|Half past two
Tri i petnaest|Three fifteen
Sekunda|Second
Rano|Early
Kasno|Late
U koliko sati?|At what time?
Tačno u pet|Exactly at five
Vreme|Time

Seasons & Months
Januar i februar|January and February
Mart i april|March and April
Maj i jun|May and June
Jul i avgust|July and August
Septembar i oktobar|September and October
Novembar i decembar|November and December
Godina|Year
Leti je vruće|It is hot in summer
Zimi je hladno|It is cold in winter
U jesen pada kiša|It rains in autumn

Weather Forecast
Oblačno je|It is cloudy
Sneg pada|It is snowing
Vruće je|It is hot
Maglovito je|It is foggy
Grmi|It is thundering
Koliko je stepeni?|How many degrees is it?
Napolju je lepo vreme|The weather is nice outside
Ružno vreme|Bad weather
Kakvo je vreme?|What is the weather like?
Treba mi kišobran|I need an umbrella

Rooms in the House
Spavaća soba|Bedroom
Hodnik|Hallway
Balkon|Balcony
Dvorište|Yard
Podrum|Basement
Terasa|Terrace
Garaža|Garage
Zid|Wall
Pod|Floor
Potkrovlje|Attic

Furniture & Space
Sofa|Sofa
Ormar|Wardrobe
Polica|Shelf
Lampa|Lamp
Tepih|Carpet
Zavesa|Curtain
Fioka|Drawer
Sto i stolice|Table and chairs
Otvorena vrata|Open door
Zatvoren prozor|Closed window

Morning Routine
Perem zube|I brush my teeth
Perem lice|I wash my face
Oblačim se|I get dressed
Češljam se|I comb my hair
Pripremam doručak|I prepare breakfast
Izlazim iz kuće|I leave the house
Idem na posao|I go to work
Spremam se|I get ready
Budilnik zvoni|The alarm clock rings
Ustajem u sedam|I get up at seven

Work & Study
Radim od devet do pet|I work from nine to five
Učim srpski|I study Serbian
Čitam knjigu|I read a book
Pišem poruku|I write a message
Radim kod kuće|I work from home
Imam pauzu|I have a break
Zadatak|Task / Homework
Radim domaći zadatak|I do my homework
Čitam novine|I read the newspaper
Slušam radio|I listen to the radio

Evening & Rest
Vraćam se kući|I return home
Kuvam večeru|I cook dinner
Gledam televiziju|I watch TV
Opuštam se|I relax
Idem na spavanje|I go to bed
Ležem u krevet|I lie down in bed
Spavam osam sati|I sleep eight hours
Dobro spavam|I sleep well
Umoran sam posle posla|I am tired after work
Gasim svetlo|I turn off the light

Chores & Essentials
Perem sudove|I wash the dishes
Peglam|I iron
Usisavam|I vacuum
Bacam đubre|I take out the trash
Perem veš|I do laundry
Brišem prašinu|I dust
Kupujem namirnice|I buy groceries
Plaćam račune|I pay bills
Nameštam krevet|I make the bed
Kuća je čista|The house is clean

Movement & Travel Verbs
Hodati|To walk
Doći|To come
Stići|To arrive
Poći|To set off
Ući|To enter
Izaći|To go out
Ostati|To stay
Stati|To stop
Plivati|To swim
Leteti|To fly

Communication Verbs
Reći|To say / tell
Pričati|To chat / tell a story
Zvati|To call
Pozvati|To invite
Slušati|To listen
Čuti|To hear
Šaptati|To whisper
Vikati|To shout
Smejati se|To laugh
Pozdraviti|To greet

Thinking & Memory
Misliti|To think
Verovati|To believe
Sećati se|To remember
Sanjati|To dream
Želeti|To wish
Voleti|To love / like
Sumnjati|To doubt
Shvatiti|To realize
Zamisliti|To imagine
Pogoditi|To guess

Giving, Taking & Sharing
Davati|To give (ongoing)
Uzimati|To take (ongoing)
Doneti|To bring
Odneti|To carry away
Vratiti|To give back
Pozajmiti|To lend / borrow
Kupiti|To buy
Prodati|To sell
Platiti|To pay
Poklanjati|To gift (ongoing)

Creation & Repair
Praviti|To make (ongoing)
Kuvati|To cook
Peći|To bake
Crtati|To draw
Slikati|To paint / photograph
Šiti|To sew
Čistiti|To clean
Oprati|To wash
Sastaviti|To assemble
Slomiti|To break

Daily Actions in Context
Gledam kroz prozor|I look through the window
Jedem hleb|I eat bread
Vidim reku|I see the river
Volim da putujem|I like to travel
Hoću da spavam|I want to sleep
Moram da idem|I have to go
Mogu da pomognem|I can help
Znam odgovor|I know the answer
Treba da učim|I should study
Pijem čaj|I drink tea

Size & Dimension
Uska ulica|Narrow street
Visoka zgrada|Tall building
Nizak sto|Low table
Debeo zid|Thick wall
Tanak papir|Thin paper
Lagan kofer|Light suitcase
Mala soba|Small room
Velika kuća|Big house
Duboka reka|Deep river
Plitko jezero|Shallow lake

Speed & Difficulty
Brz voz|Fast train
Spor autobus|Slow bus
Lako pitanje|Easy question
Teško pitanje|Difficult question
Složen problem|Complex problem
Teška lekcija|Hard lesson
Lak put|Easy trip
Težak dan|Hard day
Brzo trčim|I run fast
Govori polako|Speak slowly (informal)

Quality & Condition
Nova knjiga|New book
Stara kuća|Old house
Čista soba|Clean room
Prljava voda|Dirty water
Pokvaren telefon|Broken phone
Dobar film|Good movie
Loš dan|Bad day
Lepa kuća|Beautiful house
Skup sat|Expensive watch
Jeftin hotel|Cheap hotel

Temperature & Taste
Topla supa|Warm soup
Hladno pivo|Cold beer
Slatka kafa|Sweet coffee
Slana riba|Salty fish
Ljuta paprika|Hot pepper
Mlako mleko|Lukewarm milk
Vruće jelo|Hot dish
Zrela jabuka|Ripe apple
Ukusna večera|Tasty dinner
Gorka čokolada|Dark chocolate

Character & Traits
Ljubazna konobarica|Kind waitress
Dobar čovek|Good person
Zao čovek|Evil person
Lenj student|Lazy student
Veseo prijatelj|Cheerful friend
Tužna priča|Sad story
Pametna ćerka|Smart daughter
Mirna komšinica|Calm neighbor
Glasan komšija|Loud neighbor
Tih glas|Quiet voice

Comparisons & Degree
Veći grad|Bigger city
Najveći grad|Biggest city
Manja soba|Smaller room
Najmanja soba|Smallest room
Lepši dan|Nicer day
Najlepši dan|Nicest day
Jeftinije|Cheaper
Skuplje|More expensive
Brže|Faster
Sporije|Slower
`;
  const EXTRA_A1 = {};
  EXTRA_A1_RAW.trim().split('\n\n').forEach(blk => {
    const ln = blk.split('\n');
    EXTRA_A1[ln[0]] = ln.slice(1).map(x => x.split('|'));
  });
  topics.forEach(t => t.lessons.forEach(l => {
    if (EXTRA_A1[l.title]) l.pairs = [...l.pairs, ...EXTRA_A1[l.title]];
  }));
  const mkItem = ([lat, en, tip], unit) => ({
    lat,
    en,
    cyr: latinToCyrillic(lat),
    tip,
    unit,
    b: lenBucket(lat),
    lv: topics[unit].level
  });
  const pool = [];
  topics.forEach((t, ui) => t.lessons.forEach(l => l.pairs.forEach(p => pool.push(mkItem(p, ui)))));
  const SUF = ['ima', 'ama', 'om', 'em', 'og', 'oj', 'im', 'ih', 'a', 'e', 'i', 'o', 'u'];
  const morphVariants = (w, rng) => {
    const lw = w.toLowerCase();
    if (lw.length < 4) return [];
    const own = SUF.find(x => lw.endsWith(x) && lw.length - x.length >= 3);
    const stem = own ? w.slice(0, w.length - own.length) : w;
    return sShuffle(['a', 'e', 'i', 'u', 'o', 'om', 'em'].filter(x => x !== own), rng).map(x => stem + x).filter(v => v.toLowerCase() !== lw);
  };
  const pickDistractors = (item, rng, field, count = 3) => {
    const hi = item.lv === 'B' || item.lv === 'C';
    const out = [];
    // De-duplicate by normalised text so options like "No way!" and "No way"
    // never appear side by side.
    const optionKey = value => normalizeText(String(value), true);
    const seen = new Set([optionKey(item[field])]);
    if (hi && field === 'lat' && wordsOf(item.lat).length >= 2) {
      const toks = item.lat.split(/\s+/);
      const li = toks.length - 1;
      const core = coreWord(toks[li]);
      const v = morphVariants(core, rng).find(x => !allWords.includes(x.toLowerCase()));
      if (v && core) {
        const alt = [...toks.slice(0, li), toks[li].replace(core, v)].join(' ');
        seen.add(optionKey(alt));
        out.push(alt);
      }
    }
    // Score a representative sample of the pool instead of sorting all of it.
    // 120 evenly spread candidates keep distractor quality while roughly
    // halving load time compared with the old 220-item sample.
    const scored = [];
    const poolSize = pool.length;
    const sampleSize = Math.min(poolSize, 120);
    const step = Math.max(1, Math.floor(poolSize / sampleSize));
    const offset = Math.floor(rng() * Math.max(1, poolSize));
    for (let n = 0; n < sampleSize; n++) {
      const c = pool[(offset + n * step) % poolSize];
      if (!c || c.lat === item.lat || !c[field]) continue;
      scored.push({
        c,
        s: (c.unit === item.unit ? 0 : 2) + (c.lv === item.lv ? 0 : 1.5) + Math.abs(c.b - item.b) * 1.2 + Math.abs(c[field].length - item[field].length) / 9 + (lastLetter(c.lat) === lastLetter(item.lat) ? -0.4 : 0) + rng() * 1.6
      });
    }
    scored.sort((x, y) => x.s - y.s);
    for (const {
      c
    } of scored) {
      if (out.length >= count) break;
      const k = optionKey(c[field]);
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(c[field]);
    }
    return out;
  };
  const tileWords = lat => wordsOf(lat).map(w => coreWord(w).toLowerCase());
  const unitWords = unit => [...new Set(pool.filter(c => c.unit === unit).flatMap(c => tileWords(c.lat)))];
  const allWords = [...new Set(pool.flatMap(c => tileWords(c.lat)))];
  const buildOne = (kind, it, id, rng) => {
    const base = {
      id,
      srLatin: it.lat,
      srCyrillic: it.cyr,
      enText: it.en,
      grammarTip: it.tip || autoTip(it.lat, it.cyr, it.en)
    };
    const nWords = wordsOf(it.lat).length;
    if (kind === 'mc-sr') {
      return {
        ...base,
        type: 'multiple-choice',
        direction: 'sr-to-en',
        prompt: 'What does this Serbian phrase mean?',
        enAnswer: it.en,
        hint: `Ćirilica: ${it.cyr}`,
        options: [it.en, ...pickDistractors(it, rng, 'en')]
      };
    }
    if (kind === 'mc-en') {
      return {
        ...base,
        type: 'multiple-choice',
        direction: 'en-to-sr',
        prompt: 'Choose the correct Serbian translation:',
        enPrompt: it.en,
        enAnswer: it.lat,
        hint: `${nWords} word${nWords > 1 ? 's' : ''}, starts with "${it.lat.charAt(0)}".`,
        options: [it.lat, ...pickDistractors(it, rng, 'lat')]
      };
    }
    if (kind === 'script') {
      return {
        ...base,
        type: 'script-recognition',
        prompt: 'Choose the Latinica match for this Ćirilica text:',
        enAnswer: it.en,
        hint: `Means "${it.en}".`,
        options: [it.lat, ...pickDistractors(it, rng, 'lat')]
      };
    }
    if (kind === 'listen') {
      return {
        ...base,
        type: 'listen-and-tap',
        prompt: 'Listen to the Serbian audio and select its meaning:',
        enAnswer: it.en,
        hint: 'Replay the audio or switch to slow speed.',
        options: [it.en, ...pickDistractors(it, rng, 'en')]
      };
    }
    if (kind === 'bank') {
      const words = tileWords(it.lat);
      const have = new Set(words);
      const extras = sShuffle(unitWords(it.unit).filter(w => w.length > 1 && !have.has(w)), rng).slice(0, 2);
      if (extras.length < 2) extras.push(...sShuffle(allWords.filter(w => w.length > 1 && !have.has(w) && !extras.includes(w)), rng).slice(0, 2 - extras.length));
      return {
        ...base,
        type: 'word-bank',
        direction: 'en-to-sr',
        prompt: 'Build the Serbian translation:',
        enPrompt: it.en,
        enAnswer: it.en,
        hint: `Tap the ${words.length} words in the right order.`,
        bankLatin: [...words, ...extras],
        bankCyrillic: [...words, ...extras].map(latinToCyrillic)
      };
    }
    if (kind === 'fill') {
      const raw = it.lat.split(/\s+/);
      const idxs = raw.map((t, i) => i).filter(i => LETTER.test(raw[i]));
      const long = idxs.filter(i => coreWord(raw[i]).length >= 3);
      const mid = long.filter(i => i > 0);
      const cand = mid.length ? mid : long.length ? long : idxs;
      const ti = cand[Math.floor(rng() * cand.length)];
      const core = coreWord(raw[ti]);
      const shown = (w, i) => i === 0 ? w.toLowerCase() : w;
      const target = shown(core, ti);
      const pos = raw[ti].indexOf(core);
      const before = [...raw.slice(0, ti), raw[ti].slice(0, pos)].join(' ').trim();
      const after = [raw[ti].slice(pos + core.length), ...raw.slice(ti + 1)].join(' ').trim();
      const inPhrase = new Set(raw.map(t => coreWord(t).toLowerCase()));
      const sameUnit = [];
      pool.filter(c => c.unit === it.unit).forEach(c => c.lat.split(/\s+/).forEach((t, i) => {
        if (LETTER.test(t)) sameUnit.push(shown(coreWord(t), i));
      }));
      const fitting = w => w.length > 1 && !inPhrase.has(w.toLowerCase()) && Math.abs(w.length - target.length) <= 2;
      let ds = [...new Set(sameUnit.filter(fitting))];
      ds = sShuffle(ds, rng).sort((a, b) => (lastLetter(b) === lastLetter(target)) - (lastLetter(a) === lastLetter(target))).slice(0, 3);
      if (ds.length < 3) ds.push(...sShuffle(allWords.filter(w => fitting(w) && !ds.includes(w)), rng).slice(0, 3 - ds.length));
      if (it.lv === 'B' || it.lv === 'C') {
        const mv = morphVariants(target, rng).filter(v => allWords.some(w => w.toLowerCase() === v.toLowerCase()) && !inPhrase.has(v.toLowerCase()));
        ds = [...new Set([...mv.slice(0, 2), ...ds])].slice(0, 3);
      }
      return {
        ...base,
        type: 'fill-in-the-blank',
        prompt: `Complete the phrase for "${it.en}":`,
        sentenceBeforeLatin: before,
        sentenceBeforeCyrillic: latinToCyrillic(before),
        sentenceAfterLatin: after,
        sentenceAfterCyrillic: latinToCyrillic(after),
        enAnswer: it.en,
        hint: `The missing word has ${target.length} letters and starts with "${target.charAt(0)}".`,
        answerLatin: target,
        answerCyrillic: latinToCyrillic(target),
        optionsLatin: [target, ...ds],
        optionsCyrillic: [target, ...ds].map(latinToCyrillic)
      };
    }
    return null;
  };
  const buildMatch = (reviewItems, id, rng) => {
    const chosen = [];
    const seenL = new Set(),
      seenE = new Set();
    for (const c of sShuffle(reviewItems, rng)) {
      if (chosen.length === 4) break;
      if (seenL.has(c.lat) || seenE.has(c.en)) continue;
      seenL.add(c.lat);
      seenE.add(c.en);
      chosen.push(c);
    }
    if (chosen.length < 4) return null;
    const rightMode = rng() < 0.5 ? 'english' : 'cyrillic';
    const join = f => chosen.map(f).join(' • ');
    return {
      id,
      type: 'match-pairs',
      rightMode,
      prompt: rightMode === 'english' ? 'Review round: match each Serbian phrase with its meaning' : 'Review round: match each Latinica phrase with its Ćirilica form',
      pairs: chosen.map(c => ({
        lat: c.lat,
        cyr: c.cyr,
        en: c.en
      })),
      srLatin: join(c => c.lat),
      srCyrillic: join(c => c.cyr),
      enAnswer: join(c => c.en),
      enText: join(c => c.en),
      hint: 'Tap a Serbian item, then its partner. Every wrong tap counts as a miss.',
      grammarTip: `Review: ${chosen.map(c => `${c.lat} = ${c.en}`).join('; ')}.`
    };
  };
  const usedSigs = new Set();
  const RANK = {
    'mc-sr': 0,
    listen: 0.4,
    script: 0.8,
    'mc-en': 1.2,
    bank: 2,
    fill: 2.4,
    match: 1.6
  };
  const units = [];
  let prevUnitLast = null;
  topics.forEach((topic, ui) => {
    const unitNumber = ui + 1;
    const unitId = `unit-${unitNumber}`;
    const seenItems = [];
    const lessons = topic.lessons.map((def, lIdx) => {
      const lessonId = ui < 3 ? `u${unitNumber}-l${lIdx + 1}` : `${unitId}-l${lIdx + 1}`;
      const items = def.pairs.map(p => mkItem(p, ui));
      const reviewItems = seenItems.length >= 4 ? seenItems : prevUnitLast || [];
      let plan = null;
      for (let attempt = 0; attempt < 400; attempt++) {
        const rng = makeRng(`${lessonId}#${attempt}`);
        const counts = {};
        const picks = sShuffle(items, rng).map(it => {
          const kinds = ['mc-sr', 'mc-en', 'script', 'listen'];
          if (wordsOf(it.lat).length >= 3) kinds.push('bank', 'fill');
          kinds.sort((a, b) => (counts[a] || 0) + rng() * 1.3 - ((counts[b] || 0) + rng() * 1.3));
          counts[kinds[0]] = (counts[kinds[0]] || 0) + 1;
          return {
            kind: kinds[0],
            it
          };
        });
        const wantMatch = reviewItems.length >= 4 && rng() < 0.6;
        if (wantMatch) picks.push({
          kind: 'match'
        });
        // Pad short lessons so every lesson has 15 questions in total
        const usedKinds = new Map();
        picks.forEach(p => {
          if (p.it) usedKinds.set(p.it, [p.kind]);
        });
        for (let round = 0; round < 8 && picks.length < 15; round++) {
          for (const it of sShuffle(items, rng)) {
            if (picks.length >= 15) break;
            const used = usedKinds.get(it) || [];
            const kinds = ['mc-sr', 'mc-en', 'script', 'listen'];
            if (wordsOf(it.lat).length >= 3) kinds.push('bank', 'fill');
            const avail = kinds.filter(k => !used.includes(k));
            if (!avail.length) continue;
            avail.sort((a, b) => (counts[a] || 0) + rng() * 1.3 - ((counts[b] || 0) + rng() * 1.3));
            counts[avail[0]] = (counts[avail[0]] || 0) + 1;
            usedKinds.set(it, [...used, avail[0]]);
            picks.push({
              kind: avail[0],
              it
            });
          }
        }
        const ordered = picks.map(p => ({
          p,
          k: RANK[p.kind] + rng() * 3.4
        })).sort((a, b) => a.k - b.k).map(x => x.p);
        for (let i = 1; i < ordered.length; i++) {
          if (ordered[i].kind === ordered[i - 1].kind) {
            const j = ordered.findIndex((x, n) => n > i && x.kind !== ordered[i].kind && (n + 1 >= ordered.length || x.kind !== ordered[n + 1].kind));
            if (j > 0) [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
          }
        }
        const sig = ordered.map(x => x.kind).join('>');
        plan = {
          ordered,
          rng
        };
        if (!usedSigs.has(sig)) {
          usedSigs.add(sig);
          break;
        }
      }
      const exercises = plan.ordered.map((slot, n) => {
        const id = `${lessonId}-x${n + 1}`;
        const r = makeRng(`${id}`);
        return slot.kind === 'match' ? buildMatch(reviewItems, id, r) : buildOne(slot.kind, slot.it, id, r);
      }).filter(Boolean);
      seenItems.push(...items);
      return {
        id: lessonId,
        title: def.title,
        xpReward: 15,
        exercises
      };
    });
    prevUnitLast = topic.lessons[topic.lessons.length - 1].pairs.map(p => mkItem(p, ui));
    units.push({
      id: unitId,
      title: topic.unitTitle,
      subtitle: topic.subtitle,
      badgeColor: topic.badgeColor,
      level: topic.level,
      lessons
    });
  });
  return units;
}
