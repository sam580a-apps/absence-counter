/* Страны и города: распознавание по тексту заметки поездки и названия на русском, польском и английском. Глобальный ACGeo. */
(function (g) {
  "use strict";
  /* страна: русское название | польское | английское | основы для поиска (через запятую; "$" в конце: слово заканчивается здесь; "?" в начале: неуверенное совпадение) */
  var CT = [
    "Австрия|Austria|Austria|австри", "Азербайджан|Azerbejdżan|Azerbaijan|азербайджан", "Албания|Albania|Albania|албани", "Андорра|Andora|Andorra|андорр",
    "Армения|Armenia|Armenia|армени", "Бахрейн|Bahrajn|Bahrain|бахрейн", "Беларусь|Białoruś|Belarus|беларус,белорус,белоруссия", "Бельгия|Belgia|Belgium|бельги",
    "Болгария|Bułgaria|Bulgaria|болгари", "Босния и Герцеговина|Bośnia i Hercegowina|Bosnia and Herzegovina|босни,герцеговин", "Великобритания|Wielka Brytania|United Kingdom|великобритани,британи,англи,шотланди,уэльс$",
    "Венгрия|Węgry|Hungary|венгри", "Вьетнам|Wietnam|Vietnam|вьетнам", "Германия|Niemcy|Germany|германи,немци", "Гонконг|Hongkong|Hong Kong|гонконг",
    "Греция|Grecja|Greece|греци", "Грузия|Gruzja|Georgia|грузи", "Дания|Dania|Denmark|дани", "Доминиканская Республика|Dominikana|Dominican Republic|доминикан",
    "Египет|Egipt|Egypt|египет", "Израиль|Izrael|Israel|израил", "Индия|Indie|India|инди$,индию,индии$", "Индонезия|Indonezja|Indonesia|индонези,бали$",
    "Иордания|Jordania|Jordan|иордани", "Ирландия|Irlandia|Ireland|ирланди", "Исландия|Islandia|Iceland|исланди", "Испания|Hiszpania|Spain|испани",
    "Италия|Włochy|Italy|итали", "Казахстан|Kazachstan|Kazakhstan|казахстан", "Камбоджа|Kambodża|Cambodia|камбодж", "Катар|Katar|Qatar|катар$,катар",
    "Кения|Kenia|Kenya|кени", "Кипр|Cypr|Cyprus|кипр", "Киргизия|Kirgistan|Kyrgyzstan|киргиз,кыргыз", "Китай|Chiny|China|китай,китае,китая", "Куба|Kuba|Cuba|куба$,кубу,кубе",
    "Латвия|Łotwa|Latvia|латви", "Литва|Litwa|Lithuania|литв,литов", "Лихтенштейн|Liechtenstein|Liechtenstein|лихтенштейн", "Люксембург|Luksemburg|Luxembourg|люксембург",
    "Макао|Makau|Macau|макао", "Малайзия|Malezja|Malaysia|малайзи", "Мальдивы|Malediwy|Maldives|мальдив", "Мальта|Malta|Malta|мальт",
    "Марокко|Maroko|Morocco|марокк", "Мексика|Meksyk|Mexico|мексик", "Молдова|Mołdawia|Moldova|молдов,молдави", "Монако|Monako|Monaco|монако", "Монголия|Mongolia|Mongolia|монголи",
    "Черногория|Czarnogóra|Montenegro|черногори", "Непал|Nepal|Nepal|непал", "Нидерланды|Niderlandy|Netherlands|нидерланд,голланд", "Новая Зеландия|Nowa Zelandia|New Zealand|новая зеланди,новую зеланди,новой зеланди",
    "Норвегия|Norwegia|Norway|норвеги", "Объединённые Арабские Эмираты|Zjednoczone Emiraty Arabskie|United Arab Emirates|оаэ$,эмират,объединенн,дубай$", "Оман|Oman|Oman|оман$,омане,омана",
    "Португалия|Portugalia|Portugal|португали", "Румыния|Rumunia|Romania|румыни", "Россия|Rosja|Russia|росси,рф$", "Северная Македония|Macedonia Północna|North Macedonia|македони",
    "Сербия|Serbia|Serbia|серби", "Сингапур|Singapur|Singapore|сингапур", "Словакия|Słowacja|Slovakia|словаки", "Словения|Słowenia|Slovenia|словени",
    "США|Stany Zjednoczone|United States|сша$,штаты,америк?", "Таиланд|Tajlandia|Thailand|таиланд,тайланд", "Тайвань|Tajwan|Taiwan|тайван", "Танзания|Tanzania|Tanzania|танзани",
    "Тунис|Tunezja|Tunisia|тунис", "Турция|Turcja|Turkey|турци,турц", "Узбекистан|Uzbekistan|Uzbekistan|узбекистан", "Украина|Ukraina|Ukraine|украин",
    "Филиппины|Filipiny|Philippines|филиппин", "Финляндия|Finlandia|Finland|финлянд", "Франция|Francja|France|франци", "Хорватия|Chorwacja|Croatia|хорвати",
    "Чехия|Czechy|Czechia|чехи,чешск", "Швейцария|Szwajcaria|Switzerland|швейцари", "Швеция|Szwecja|Sweden|шведи,швеци", "Шри-Ланка|Sri Lanka|Sri Lanka|шри-ланк,шри ланк",
    "Эстония|Estonia|Estonia|эстони", "Южная Корея|Korea Południowa|South Korea|южная коре,южную коре,южной коре,коре?", "Япония|Japonia|Japan|япони", "Бразилия|Brazylia|Brazil|бразили",
    "Аргентина|Argentyna|Argentina|аргентин", "Канада|Kanada|Canada|канад", "Австралия|Australia|Australia|австрали", "Южная Африка|Republika Południowej Afryki|South Africa|юар$,южная африк,южную африк",
    "Сейшелы|Seszele|Seychelles|сейшел", "Маврикий|Mauritius|Mauritius|маврики", "Кувейт|Kuwejt|Kuwait|кувейт", "Саудовская Аравия|Arabia Saudyjska|Saudi Arabia|саудовск",
    "Ливан|Liban|Lebanon|ливан", "Пакистан|Pakistan|Pakistan|пакистан", "Бангладеш|Bangladesz|Bangladesh|бангладеш", "Лаос|Laos|Laos|лаос$", "Мьянма|Mjanma|Myanmar|мьянм",
    "Таджикистан|Tadżykistan|Tajikistan|таджикистан", "Туркменистан|Turkmenistan|Turkmenistan|туркмен", "Косово|Kosowo|Kosovo|косов", "Сан-Марино|San Marino|San Marino|сан-марино",
    "Ватикан|Watykan|Vatican City|ватикан", "Гибралтар|Gibraltar|Gibraltar|гибралтар", "Эфиопия|Etiopia|Ethiopia|эфиопи", "Замбия|Zambia|Zambia|замби", "Перу|Peru|Peru|перу$",
    "Чили|Chile|Chile|чили$", "Колумбия|Kolumbia|Colombia|колумби", "Коста-Рика|Kostaryka|Costa Rica|коста-рик,коста рик", "Панама|Panama|Panama|панам"
  ];
  /* город: русское | польское | английское | страна (русское название) | основы */
  var CY = [
    "Берлин|Berlin|Berlin|Германия|берлин", "Мюнхен|Monachium|Munich|Германия|мюнхен", "Гамбург|Hamburg|Hamburg|Германия|гамбург", "Франкфурт|Frankfurt|Frankfurt|Германия|франкфурт", "Кёльн|Kolonia|Cologne|Германия|кельн",
    "Дрезден|Drezno|Dresden|Германия|дрезден", "Лейпциг|Lipsk|Leipzig|Германия|лейпциг", "Дюссельдорф|Düsseldorf|Düsseldorf|Германия|дюссельдорф", "Штутгарт|Stuttgart|Stuttgart|Германия|штутгарт",
    "Париж|Paryż|Paris|Франция|париж", "Ницца|Nicea|Nice|Франция|ницц", "Лион|Lyon|Lyon|Франция|лион", "Марсель|Marsylia|Marseille|Франция|марсел",
    "Прага|Praga|Prague|Чехия|праг", "Брно|Brno|Brno|Чехия|брно$", "Вена|Wiedeń|Vienna|Австрия|вена$,вену,вене$,вены$", "Зальцбург|Salzburg|Salzburg|Австрия|зальцбург",
    "Рим|Rzym|Rome|Италия|рим$,рим,риме", "Милан|Mediolan|Milan|Италия|милан", "Венеция|Wenecja|Venice|Италия|венеци", "Неаполь|Neapol|Naples|Италия|неапол", "Флоренция|Florencja|Florence|Италия|флоренци",
    "Барселона|Barcelona|Barcelona|Испания|барселон", "Мадрид|Madryt|Madrid|Испания|мадрид", "Малага|Malaga|Málaga|Испания|малаг", "Валенсия|Walencja|Valencia|Испания|валенси", "Севилья|Sewilla|Seville|Испания|севиль",
    "Лиссабон|Lizbona|Lisbon|Португалия|лиссабон", "Порту|Porto|Porto|Португалия|порту$", "Амстердам|Amsterdam|Amsterdam|Нидерланды|амстердам", "Роттердам|Rotterdam|Rotterdam|Нидерланды|роттердам",
    "Брюссель|Bruksela|Brussels|Бельгия|брюссел", "Будапешт|Budapeszt|Budapest|Венгрия|будапешт", "Бухарест|Bukareszt|Bucharest|Румыния|бухарест", "София|Sofia|Sofia|Болгария|софи",
    "Афины|Ateny|Athens|Греция|афин", "Салоники|Saloniki|Thessaloniki|Греция|салоник", "Стамбул|Stambuł|Istanbul|Турция|стамбул", "Анталья|Antalya|Antalya|Турция|антали", "Анкара|Ankara|Ankara|Турция|анкар", "Бодрум|Bodrum|Bodrum|Турция|бодрум",
    "Лондон|Londyn|London|Великобритания|лондон", "Эдинбург|Edynburg|Edinburgh|Великобритания|эдинбург", "Дублин|Dublin|Dublin|Ирландия|дублин", "Копенгаген|Kopenhaga|Copenhagen|Дания|копенгаген",
    "Стокгольм|Sztokholm|Stockholm|Швеция|стокгольм", "Осло|Oslo|Oslo|Норвегия|осло$", "Хельсинки|Helsinki|Helsinki|Финляндия|хельсинки", "Рига|Ryga|Riga|Латвия|рига$,риге,ригу,риги$", "Вильнюс|Wilno|Vilnius|Литва|вильнюс",
    "Таллин|Tallin|Tallinn|Эстония|таллин", "Цюрих|Zurych|Zurich|Швейцария|цюрих", "Женева|Genewa|Geneva|Швейцария|женев", "Белград|Belgrad|Belgrade|Сербия|белград", "Загреб|Zagrzeb|Zagreb|Хорватия|загреб",
    "Сплит|Split|Split|Хорватия|сплит", "Дубровник|Dubrovnik|Dubrovnik|Хорватия|дубровник", "Тбилиси|Tbilisi|Tbilisi|Грузия|тбилис", "Батуми|Batumi|Batumi|Грузия|батуми", "Ереван|Erywań|Yerevan|Армения|ереван",
    "Баку|Baku|Baku|Азербайджан|баку$", "Астана|Astana|Astana|Казахстан|астан", "Алматы|Ałmaty|Almaty|Казахстан|алматы,алма-ат", "Москва|Moskwa|Moscow|Россия|москв", "Санкт-Петербург|Petersburg|Saint Petersburg|Россия|санкт-петербург,петербург,питер$",
    "Сочи|Soczi|Sochi|Россия|сочи$", "Киев|Kijów|Kyiv|Украина|киев,киёв", "Львов|Lwów|Lviv|Украина|львов", "Минск|Mińsk|Minsk|Беларусь|минск", "Ташкент|Taszkent|Tashkent|Узбекистан|ташкент",
    "Пафос|Pafos|Paphos|Кипр|пафос", "Лимассол|Limassol|Limassol|Кипр|лимассол", "Ларнака|Larnaka|Larnaca|Кипр|ларнак", "Никосия|Nikozja|Nicosia|Кипр|никоси",
    "Каир|Kair|Cairo|Египет|каир", "Хургада|Hurghada|Hurghada|Египет|хургад", "Шарм-эль-Шейх|Szarm el-Szejk|Sharm El Sheikh|Египет|шарм", "Дубай|Dubaj|Dubai|Объединённые Арабские Эмираты|дубай",
    "Абу-Даби|Abu Zabi|Abu Dhabi|Объединённые Арабские Эмираты|абу-даби,абу даби", "Тель-Авив|Tel Awiw|Tel Aviv|Израиль|тель-авив,тель авив", "Иерусалим|Jerozolima|Jerusalem|Израиль|иерусалим",
    "Бангкок|Bangkok|Bangkok|Таиланд|бангкок", "Пхукет|Phuket|Phuket|Таиланд|пхукет", "Паттайя|Pattaya|Pattaya|Таиланд|паттай", "Ханой|Hanoi|Hanoi|Вьетнам|ханой", "Хошимин|Ho Chi Minh|Ho Chi Minh City|Вьетнам|хошимин,сайгон",
    "Нячанг|Nha Trang|Nha Trang|Вьетнам|нячанг", "Пекин|Pekin|Beijing|Китай|пекин", "Шанхай|Szanghaj|Shanghai|Китай|шанхай", "Шэньчжэнь|Shenzhen|Shenzhen|Китай|шэньчжэнь,шеньчжень", "Гуанчжоу|Kanton|Guangzhou|Китай|гуанчжоу",
    "Токио|Tokio|Tokyo|Япония|токио", "Сеул|Seul|Seoul|Южная Корея|сеул", "Сингапур|Singapur|Singapore|Сингапур|сингапур", "Нью-Йорк|Nowy Jork|New York|США|нью-йорк,нью йорк", "Лос-Анджелес|Los Angeles|Los Angeles|США|лос-анджелес",
    "Майами|Miami|Miami|США|майами", "Мехико|Meksyk|Mexico City|Мексика|мехико", "Канкун|Cancún|Cancún|Мексика|канкун", "Марракеш|Marrakesz|Marrakesh|Марокко|марракеш", "Тунис|Tunis|Tunis|Тунис|тунис"
  ];

  var CY2 = [
    "Братислава|Bratysława|Bratislava|Словакия|братислав", "Кошице|Koszyce|Košice|Словакия|кошице", "Инсбрук|Innsbruck|Innsbruck|Австрия|инсбрук", "Грац|Graz|Graz|Австрия|грац$", "Линц|Linz|Linz|Австрия|линц$",
    "Нюрнберг|Norymberga|Nuremberg|Германия|нюрнберг", "Бремен|Brema|Bremen|Германия|бремен", "Ганновер|Hanower|Hanover|Германия|ганновер", "Бонн|Bonn|Bonn|Германия|бонн$", "Дортмунд|Dortmund|Dortmund|Германия|дортмунд",
    "Эссен|Essen|Essen|Германия|эссен$", "Аахен|Akwizgran|Aachen|Германия|аахен", "Мангейм|Mannheim|Mannheim|Германия|мангейм", "Фрайбург|Fryburg|Freiburg|Германия|фрайбург", "Гейдельберг|Heidelberg|Heidelberg|Германия|гейдельберг,хайдельберг",
    "Карловы Вары|Karlowe Wary|Karlovy Vary|Чехия|карловы вары,карлови вари", "Острава|Ostrawa|Ostrava|Чехия|остра", "Пльзень|Pilzno|Plzeň|Чехия|пльзен", "Оломоуц|Ołomuniec|Olomouc|Чехия|оломоуц", "Чешский Крумлов|Czeski Krumlov|Český Krumlov|Чехия|крумлов",
    "Базель|Bazylea|Basel|Швейцария|базел", "Берн|Berno|Bern|Швейцария|берн$", "Лозанна|Lozanna|Lausanne|Швейцария|лозанн", "Люцерн|Lucerna|Lucerne|Швейцария|люцерн", "Лугано|Lugano|Lugano|Швейцария|лугано", "Давос|Davos|Davos|Швейцария|давос",
    "Гаага|Haga|The Hague|Нидерланды|гааг", "Утрехт|Utrecht|Utrecht|Нидерланды|утрехт", "Эйндховен|Eindhoven|Eindhoven|Нидерланды|эйндховен", "Антверпен|Antwerpia|Antwerp|Бельгия|антверпен", "Гент|Gandawa|Ghent|Бельгия|гент$", "Брюгге|Brugia|Bruges|Бельгия|брюгге",
    "Манчестер|Manchester|Manchester|Великобритания|манчестер", "Ливерпуль|Liverpool|Liverpool|Великобритания|ливерпул", "Бирмингем|Birmingham|Birmingham|Великобритания|бирмингем", "Глазго|Glasgow|Glasgow|Великобритания|глазго", "Бристоль|Bristol|Bristol|Великобритания|бристол",
    "Оксфорд|Oksford|Oxford|Великобритания|оксфорд", "Кембридж|Cambridge|Cambridge|Великобритания|кембридж", "Лидс|Leeds|Leeds|Великобритания|лидс$", "Белфаст|Belfast|Belfast|Великобритания|белфаст", "Корк|Cork|Cork|Ирландия|корк$", "Голуэй|Galway|Galway|Ирландия|голуэй",
    "Гётеборг|Göteborg|Gothenburg|Швеция|гетеборг,гётеборг,гетеборг", "Мальмё|Malmö|Malmö|Швеция|мальме,мальмё", "Берген|Bergen|Bergen|Норвегия|берген", "Ставангер|Stavanger|Stavanger|Норвегия|ставангер", "Тромсё|Tromsø|Tromsø|Норвегия|тромсе,тромсё",
    "Орхус|Aarhus|Aarhus|Дания|орхус", "Рейкьявик|Reykjavik|Reykjavik|Исландия|рейкьявик", "Тампере|Tampere|Tampere|Финляндия|тампере", "Турку|Turku|Turku|Финляндия|турку", "Рованиеми|Rovaniemi|Rovaniemi|Финляндия|рованиеми",
    "Тарту|Tartu|Tartu|Эстония|тарту", "Юрмала|Jurmała|Jūrmala|Латвия|юрмал", "Каунас|Kowno|Kaunas|Литва|каунас", "Клайпеда|Kłajpeda|Klaipėda|Литва|клайпед",
    "Любляна|Lublana|Ljubljana|Словения|любляна", "Блед|Bled|Bled|Словения|блед$", "Скопье|Skopje|Skopje|Северная Македония|скопье", "Охрид|Ochryda|Ohrid|Северная Македония|охрид", "Тирана|Tirana|Tirana|Албания|тиран", "Дуррес|Durrës|Durrës|Албания|дуррес",
    "Подгорица|Podgorica|Podgorica|Черногория|подгориц", "Будва|Budva|Budva|Черногория|будв", "Котор|Kotor|Kotor|Черногория|котор$,которе", "Тиват|Tivat|Tivat|Черногория|тиват", "Сараево|Sarajewo|Sarajevo|Босния и Герцеговина|сараев", "Мостар|Mostar|Mostar|Босния и Герцеговина|мостар",
    "Нови-Сад|Nowy Sad|Novi Sad|Сербия|нови-сад,нови сад", "Ниш|Nisz|Niš|Сербия|ниш$", "Приштина|Prisztina|Pristina|Косово|приштин", "Пула|Pula|Pula|Хорватия|пула$,пуле,пулу", "Задар|Zadar|Zadar|Хорватия|задар", "Риека|Rijeka|Rijeka|Хорватия|риек",
    "Ираклион|Heraklion|Heraklion|Греция|ираклион", "Родос|Rodos|Rhodes|Греция|родос", "Корфу|Korfu|Corfu|Греция|корфу", "Закинф|Zakintos|Zakynthos|Греция|закинф,закинт", "Санторини|Santoryn|Santorini|Греция|санторин", "Ханья|Chania|Chania|Греция|ханья,ханья", "Миконос|Mykonos|Mykonos|Греция|миконос",
    "Клуж-Напока|Kluż-Napoka|Cluj-Napoca|Румыния|клуж", "Брашов|Braszów|Brașov|Румыния|брашов", "Тимишоара|Timișoara|Timișoara|Румыния|тимишоар", "Констанца|Konstanca|Constanța|Румыния|констанц", "Варна|Warna|Varna|Болгария|варн", "Пловдив|Płowdiw|Plovdiv|Болгария|пловдив", "Бургас|Burgas|Burgas|Болгария|бургас", "Банско|Bansko|Bansko|Болгария|банско",
    "Дебрецен|Debreczyn|Debrecen|Венгрия|дебрецен", "Сегед|Szeged|Szeged|Венгрия|сегед", "Балатон|Balaton|Balaton|Венгрия|балатон", "Валлетта|Valletta|Valletta|Мальта|валлетт", "Фару|Faro|Faro|Португалия|фару$", "Брага|Braga|Braga|Португалия|брага$", "Мадейра|Madera|Madeira|Португалия|мадейр",
    "Аликанте|Alicante|Alicante|Испания|аликанте", "Пальма|Palma|Palma|Испания|пальм", "Ибица|Ibiza|Ibiza|Испания|ибиц", "Гранада|Grenada|Granada|Испания|гранад", "Бильбао|Bilbao|Bilbao|Испания|бильбао", "Тенерифе|Teneryfa|Tenerife|Испания|тенерифе", "Гран-Канария|Gran Canaria|Gran Canaria|Испания|гран-канар,гран канар", "Бенидорм|Benidorm|Benidorm|Испания|бенидорм", "Сарагоса|Saragossa|Zaragoza|Испания|сарагос", "Мурсия|Murcja|Murcia|Испания|мурси", "Торревьеха|Torrevieja|Torrevieja|Испания|торревьех",
    "Турин|Turyn|Turin|Италия|турин", "Болонья|Bolonia|Bologna|Италия|болонь", "Верона|Werona|Verona|Италия|верон", "Генуя|Genua|Genoa|Италия|генуя,генуе,генуи", "Пиза|Piza|Pisa|Италия|пиза$,пизе,пизу,пизы", "Бари|Bari|Bari|Италия|бари$", "Палермо|Palermo|Palermo|Италия|палермо", "Катания|Katania|Catania|Италия|катани", "Римини|Rimini|Rimini|Италия|римини", "Сорренто|Sorrento|Sorrento|Италия|сорренто", "Кальяри|Cagliari|Cagliari|Италия|кальяри", "Комо|Como|Como|Италия|комо$",
    "Тулуза|Tuluza|Toulouse|Франция|тулуз", "Бордо|Bordeaux|Bordeaux|Франция|бордо$", "Страсбург|Strasburg|Strasbourg|Франция|страсбург", "Канны|Cannes|Cannes|Франция|канн", "Монпелье|Montpellier|Montpellier|Франция|монпелье", "Нант|Nantes|Nantes|Франция|нант$", "Лилль|Lille|Lille|Франция|лилль",
    "Мармарис|Marmaris|Marmaris|Турция|мармарис", "Фетхие|Fethiye|Fethiye|Турция|фетхие", "Аланья|Alanya|Alanya|Турция|аланья,аланий", "Кемер|Kemer|Kemer|Турция|кемер", "Белек|Belek|Belek|Турция|белек", "Сиде|Side|Side|Турция|сиде$", "Измир|Izmir|Izmir|Турция|измир", "Каппадокия|Kapadocja|Cappadocia|Турция|каппадоки", "Трабзон|Trabzon|Trabzon|Турция|трабзон",
    "Дахаб|Dahab|Dahab|Египет|дахаб", "Александрия|Aleksandria|Alexandria|Египет|александри", "Луксор|Luksor|Luxor|Египет|луксор", "Эль-Гуна|El Gouna|El Gouna|Египет|эль-гуна,эль гуна", "Марса-Алам|Marsa Alam|Marsa Alam|Египет|марса-алам,марса алам", "Асуан|Asuan|Aswan|Египет|асуан",
    "Шарджа|Szardża|Sharjah|Объединённые Арабские Эмираты|шардж", "Рас-эль-Хайма|Ras Al Chajma|Ras Al Khaimah|Объединённые Арабские Эмираты|рас-эль-хайм,рас эль хайм", "Доха|Doha|Doha|Катар|доха$,дохе,дохи", "Маскат|Maskat|Muscat|Оман|маскат", "Амман|Amman|Amman|Иордания|амман", "Акаба|Akaba|Aqaba|Иордания|акаб", "Петра|Petra|Petra|Иордания|петра$", "Хайфа|Hajfa|Haifa|Израиль|хайф", "Эйлат|Ejlat|Eilat|Израиль|эйлат", "Бейрут|Bejrut|Beirut|Ливан|бейрут", "Эр-Рияд|Rijad|Riyadh|Саудовская Аравия|эр-рияд,рияд", "Джидда|Dżudda|Jeddah|Саудовская Аравия|джидд",
    "Самуи|Koh Samui|Koh Samui|Таиланд|самуи", "Краби|Krabi|Krabi|Таиланд|краби", "Чиангмай|Chiang Mai|Chiang Mai|Таиланд|чиангмай,чиангмай", "Пхи-Пхи|Phi Phi|Phi Phi|Таиланд|пхи-пхи", "Дананг|Da Nang|Da Nang|Вьетнам|дананг", "Фукуок|Phu Quoc|Phu Quoc|Вьетнам|фукуок", "Далат|Da Lat|Da Lat|Вьетнам|далат", "Хойан|Hoi An|Hoi An|Вьетнам|хойан,хой ан", "Фантхьет|Phan Thiet|Phan Thiet|Вьетнам|фантхьет,муйне",
    "Денпасар|Denpasar|Denpasar|Индонезия|денпасар", "Убуд|Ubud|Ubud|Индонезия|убуд", "Джакарта|Dżakarta|Jakarta|Индонезия|джакарт", "Куала-Лумпур|Kuala Lumpur|Kuala Lumpur|Малайзия|куала-лумпур,куала лумпур", "Лангкави|Langkawi|Langkawi|Малайзия|лангкави", "Манила|Manila|Manila|Филиппины|манил", "Себу|Cebu|Cebu|Филиппины|себу$", "Боракай|Boracay|Boracay|Филиппины|боракай",
    "Дели|Delhi|Delhi|Индия|дели$", "Мумбаи|Bombaj|Mumbai|Индия|мумбаи,бомбей", "Гоа|Goa|Goa|Индия|гоа$", "Коломбо|Kolombo|Colombo|Шри-Ланка|коломбо", "Катманду|Katmandu|Kathmandu|Непал|катманду", "Мале|Male|Malé|Мальдивы|мале$", "Тайбэй|Tajpej|Taipei|Тайвань|тайбэй,тайпей", "Осака|Osaka|Osaka|Япония|осака", "Киото|Kioto|Kyoto|Япония|киото", "Пусан|Pusan|Busan|Южная Корея|пусан", "Чеджу|Czedżu|Jeju|Южная Корея|чеджу", "Ухань|Wuhan|Wuhan|Китай|ухан", "Чэнду|Chengdu|Chengdu|Китай|чэнду,ченду", "Санья|Sanya|Sanya|Китай|санья", "Сиань|Xi'an|Xi'an|Китай|сиань", "Гонконг|Hongkong|Hong Kong|Гонконг|гонконг", "Улан-Батор|Ułan Bator|Ulaanbaatar|Монголия|улан-батор,улан батор",
    "Казань|Kazań|Kazan|Россия|казан", "Екатеринбург|Jekaterynburg|Yekaterinburg|Россия|екатеринбург", "Новосибирск|Nowosybirsk|Novosibirsk|Россия|новосибирск", "Калининград|Kaliningrad|Kaliningrad|Россия|калининград", "Нижний Новгород|Niżny Nowogród|Nizhny Novgorod|Россия|нижний новгород,нижнем новгород,нижнего новгород", "Краснодар|Krasnodar|Krasnodar|Россия|краснодар", "Самара|Samara|Samara|Россия|самар", "Уфа|Ufa|Ufa|Россия|уфа$,уфе,уфу", "Ростов-на-Дону|Rostów nad Donem|Rostov-on-Don|Россия|ростов", "Владивосток|Władywostok|Vladivostok|Россия|владивосток", "Мурманск|Murmańsk|Murmansk|Россия|мурманск", "Сочи|Soczi|Sochi|Россия|сочи$",
    "Одесса|Odessa|Odesa|Украина|одесс", "Харьков|Charków|Kharkiv|Украина|харьков", "Днепр|Dnipro|Dnipro|Украина|днепр", "Ужгород|Użhorod|Uzhhorod|Украина|ужгород", "Брест|Brześć|Brest|Беларусь|брест$,бреста,бресте", "Гродно|Grodno|Hrodna|Беларусь|гродно", "Гомель|Homel|Gomel|Беларусь|гомел", "Витебск|Witebsk|Vitebsk|Беларусь|витебск", "Кишинёв|Kiszyniów|Chișinău|Молдова|кишинев,кишинёв",
    "Кутаиси|Kutaisi|Kutaisi|Грузия|кутаис", "Казбеги|Kazbegi|Kazbegi|Грузия|казбеги", "Гюмри|Giumri|Gyumri|Армения|гюмри", "Гянджа|Gandża|Ganja|Азербайджан|гянджа", "Самарканд|Samarkanda|Samarkand|Узбекистан|самарканд", "Бухара|Buchara|Bukhara|Узбекистан|бухар", "Хива|Chiwa|Khiva|Узбекистан|хива$", "Шымкент|Szymkent|Shymkent|Казахстан|шымкент", "Караганда|Karaganda|Karaganda|Казахстан|караганд", "Актау|Aktau|Aktau|Казахстан|актау", "Бишкек|Biszkek|Bishkek|Киргизия|бишкек", "Каракол|Karakol|Karakol|Киргизия|каракол", "Душанбе|Duszanbe|Dushanbe|Таджикистан|душанбе",
    "Чикаго|Chicago|Chicago|США|чикаго", "Сан-Франциско|San Francisco|San Francisco|США|сан-франциско,сан франциско", "Вашингтон|Waszyngton|Washington|США|вашингтон", "Лас-Вегас|Las Vegas|Las Vegas|США|лас-вегас,лас вегас", "Орландо|Orlando|Orlando|США|орландо", "Бостон|Boston|Boston|США|бостон", "Сиэтл|Seattle|Seattle|США|сиэтл", "Торонто|Toronto|Toronto|Канада|торонто", "Монреаль|Montreal|Montreal|Канада|монреал", "Ванкувер|Vancouver|Vancouver|Канада|ванкувер",
    "Буэнос-Айрес|Buenos Aires|Buenos Aires|Аргентина|буэнос-айрес,буэнос айрес", "Рио-де-Жанейро|Rio de Janeiro|Rio de Janeiro|Бразилия|рио-де-жанейро,рио де жанейро", "Сан-Паулу|São Paulo|São Paulo|Бразилия|сан-паулу,сан паулу", "Лима|Lima|Lima|Перу|лима$", "Богота|Bogota|Bogotá|Колумбия|богота", "Кейптаун|Kapsztad|Cape Town|Южная Африка|кейптаун", "Найроби|Nairobi|Nairobi|Кения|найроби", "Занзибар|Zanzibar|Zanzibar|Танзания|занзибар", "Касабланка|Casablanca|Casablanca|Марокко|касабланк", "Агадир|Agadir|Agadir|Марокко|агадир", "Сидней|Sydney|Sydney|Австралия|сидней", "Мельбурн|Melbourne|Melbourne|Австралия|мельбурн", "Окленд|Auckland|Auckland|Новая Зеландия|окленд"
  ];
  CY = CY.concat(CY2);
  var STOP = { "в": 1, "во": 1, "на": 1, "из": 1, "и": 1, "по": 1, "с": 1, "со": 1, "через": 1, "транзит": 0 };

  function norm(s) { return String(s || "").toLowerCase().replace(/ё/g, "е"); }
  function lc(s) { return String(s).toLowerCase().replace(/ё/g, "е"); }
  var countries = CT.filter(function (x, i) { return CT.indexOf(x) === i; }).map(function (r) { var p = r.split("|"); return { ru: p[0], pl: p[1], en: p[2], st: p[3] }; });
  /* дубли по русскому названию объединяем */
  var byRu = {}, cList = [];
  countries.forEach(function (c) {
    if (byRu[c.ru]) { byRu[c.ru].st += "," + c.st; } else { byRu[c.ru] = c; cList.push(c); }
  });
  var seenCy = {}; CY = CY.filter(function (r) { var k = r.split("|")[0]; if (seenCy[k]) return false; seenCy[k] = 1; return true; });
  var cities = CY.map(function (r) { var p = r.split("|"); return { ru: p[0], pl: p[1], en: p[2], country: p[3], st: p[4] }; });

  function esc(a) { return a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  var aliases = [];
  function addAlias(a, kind, ref, weak) {
    var end = false;
    if (/\$$/.test(a)) { end = true; a = a.slice(0, -1); }
    if (/\?$/.test(a)) { weak = true; a = a.slice(0, -1); }
    a = lc(a).trim(); if (!a) return;
    aliases.push({ a: a, end: end, kind: kind, ref: ref, weak: !!weak, re: new RegExp("(^|[^\\p{L}\\p{N}])(" + esc(a) + (end ? "(?![\\p{L}\\p{N}])" : "") + ")", "u") });
  }
  cList.forEach(function (c) {
    c.st.split(",").forEach(function (s) { addAlias(s, "c", c); });
    [c.ru, c.pl, c.en].forEach(function (n) { addAlias(lc(n) + "$", "c", c); });
  });
  cities.forEach(function (c) {
    var cc = byRu[c.country] || null;
    c.cref = cc;
    c.st.split(",").forEach(function (s) { addAlias(s, "y", c); });
    [c.ru, c.pl, c.en].forEach(function (n) { addAlias(lc(n) + "$", "y", c); });
  });
  aliases.sort(function (x, y) { return y.a.length - x.a.length; });

  function find(text) {
    var t = " " + lc(text) + " ", hits = [], i;
    for (i = 0; i < aliases.length; i++) {
      var al = aliases[i], m;
      while ((m = al.re.exec(t)) !== null) {
        var start = m.index + m[1].length, len = m[2].length;
        hits.push({ pos: start, len: len, al: al });
        t = t.slice(0, start) + new Array(len + 1).join("\u0001") + t.slice(start + len);
        al.re.lastIndex = 0;
      }
    }
    hits.sort(function (a, b) { return a.pos - b.pos; });
    return { hits: hits, rest: t };
  }
  /* что осталось от текста: выкидываем найденные куски по позициям в оригинале */
  function leftover(text, hits) {
    var s = " " + text + " ", out = "", cur = 0;
    var spans = hits.map(function (h) {
      /* расширяем совпадение до конца слова: «Германию», «Берлине» */
      var e = h.pos + h.len; while (e < s.length && /[\p{L}\p{N}]/u.test(s.charAt(e)) && !h.al.end) e++;
      return [h.pos, e];
    }).sort(function (a, b) { return a[0] - b[0]; });
    spans.forEach(function (sp) { if (sp[0] >= cur) { out += s.slice(cur, sp[0]) + " | "; cur = sp[1]; } });
    out += s.slice(cur);
    return out;
  }
  function cleanPieces(txt) {
    return txt.split(/[|,;·()—–]+|\s-\s|\s+\/\s+/).map(function (x) { return x.trim(); }).filter(function (x) {
      if (!x) return false; var w = x.toLowerCase(); return !STOP[w] && STOP[w] !== 0;
    }).map(function (x) { return x.replace(/^(в|во|из|и)\s+/i, "").replace(/\s+(в|на|из|и|по)$/i, "").trim(); }).filter(Boolean);
  }
  var CAPW = /^[A-ZА-ЯЁŁŚŻŹĆŃÓĄĘ][\p{L}\-]+(\s[A-ZА-ЯЁŁŚŻŹĆŃÓĄĘ][\p{L}\-]+)?$/u;

  /* разбор заметки: { countries:[c], city:{ru,pl,en}|null, comment, conf:"ok"|"q"|"no" } */
  function parse(note) {
    note = String(note || "").trim();
    var res = { countries: [], city: null, comment: "", conf: "no", note: note };
    if (!note) return res;
    var head = note, comment = "", dot = note.indexOf("·"), canonical = dot >= 0;
    if (canonical) { head = note.slice(0, dot).trim(); comment = note.slice(dot + 1).trim(); }
    var f = find(head), hasC = false, viaCity = null, weak = false, cityRefs = [], guess = false;
    f.hits.forEach(function (h) {
      if (h.al.kind === "c") { if (res.countries.indexOf(h.al.ref) < 0) res.countries.push(h.al.ref); hasC = true; if (h.al.weak) weak = true; }
      else if (cityRefs.indexOf(h.al.ref) < 0) cityRefs.push(h.al.ref);
    });
    var cn = cityRefs.map(function (c) { return { ru: c.ru, pl: c.pl, en: c.en }; });
    if (!hasC && cityRefs.length) { cityRefs.forEach(function (c) { if (c.cref && res.countries.indexOf(c.cref) < 0) res.countries.push(c.cref); }); viaCity = true; }
    var rest = cleanPieces(leftover(head, f.hits)), cmt = [];
    /* незнакомые слова с большой буквы рядом со страной или городом считаем городами */
    rest.forEach(function (p) {
      if (canonical || ((hasC || cityRefs.length) && CAPW.test(p) && p.length > 2)) { cn.push({ ru: p, pl: p, en: p }); if (!canonical && cityRefs.length) guess = true; }
      else cmt.push(p);
    });
    if (cn.length) res.city = { ru: cn.map(function (c) { return c.ru; }).join(" - "), pl: cn.map(function (c) { return c.pl; }).join(" - "), en: cn.map(function (c) { return c.en; }).join(" - ") };
    res.comment = canonical ? comment : cmt.join(", ");
    if (res.countries.length) res.conf = (viaCity || weak || guess) ? "q" : "ok";
    return res;
  }
  /* русская запись для хранения: «Страна, Город · комментарий» */
  function canon(p) {
    if (!p.countries.length) return p.note;
    var s = p.countries.map(function (c) { return c.ru; }).join(" - ");
    if (p.city) s += ", " + p.city.ru;
    if (p.comment) s += " · " + p.comment;
    return s;
  }
  function names(p, lang) { return p.countries.map(function (c) { return c[lang]; }).join(" - "); }
  function find1(name) {
    var f = find(name), c = null;
    f.hits.forEach(function (h) { if (!c && h.al.kind === "c") c = h.al.ref; else if (!c && h.al.kind === "y" && h.al.ref.cref) c = h.al.ref.cref; });
    return c;
  }
  /* из полей формы: страна (любой язык), город, комментарий */
  function build(country, city, comment) {
    var parts = String(country || "").split(/\s+-\s+|\s*\/\s*/).map(function (x) { return x.trim(); }).filter(Boolean), cs = [], raw = [];
    parts.forEach(function (x) { var c = find1(x); if (c) { if (cs.indexOf(c) < 0) cs.push(c); } else raw.push(x); });
    var p = { countries: cs, city: null, comment: String(comment || "").trim(), conf: cs.length ? "ok" : "no", note: "", rawCountry: raw.join(" - ") };
    var cityT = String(city || "").trim();
    if (cityT) { var cf = find(cityT).hits.filter(function (h) { return h.al.kind === "y"; })[0]; p.city = cf ? { ru: cf.al.ref.ru, pl: cf.al.ref.pl, en: cf.al.ref.en } : { ru: cityT, pl: cityT, en: cityT }; }
    if (!cs.length && p.rawCountry) { cs = []; p.note = p.rawCountry + (cityT ? ", " + cityT : "") + (p.comment ? " · " + p.comment : ""); }
    return p;
  }
  g.ACGeo = { countryNames: cList.map(function (c) { return c.ru; }), parse: parse, canon: canon, names: names, build: build, isRu: function (p) { return p.countries.some(function (c) { return c.ru === "Россия"; }); }, count: cList.length + cities.length };
})(window);
