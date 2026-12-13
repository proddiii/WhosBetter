(function (root) {
  'use strict';

  const marvelCards = [
    // For characters who change sides, use their role in the film shown.
    ['Железный человек', 'Тони Старк', 'hero'],
    ['Капитан Америка', 'Стив Роджерс', 'hero'],
    ['Тор', 'Тор Одинсон', 'hero'],
    ['Халк', 'Брюс Бэннер', 'hero'],
    ['Чёрная вдова', 'Наташа Романофф', 'heroine'],
    ['Соколиный глаз', 'Клинт Бартон', 'hero'],
    ['Чёрная пантера', 'Т’Чалла', 'hero'],
    ['Человек-паук', 'Питер Паркер', 'hero'],
    ['Доктор Стрэндж', 'Стивен Стрэндж', 'hero'],
    ['Человек-муравей', 'Скотт Лэнг', 'hero'],
    ['Алая Ведьма', 'Ванда Максимофф', 'heroine'],
    ['Танос', 'Безумный Титан', 'villain'],
    ['Капитан Марвел', 'Кэрол Дэнверс', 'heroine'],
    ['Звёздный Лорд', 'Питер Квилл', 'hero'],
    ['Грут', 'Groot', 'hero'],
    ['Ракета', 'Енот Ракета', 'hero'],
    ['Вижн', 'Vision', 'hero'],
    ['Зимний солдат', 'Баки Барнс', 'villain'],
    ['Локи', 'Локи Лафейсон', 'villain'],
    ['Альтрон', 'Ultron', 'villain'],
    ['Хела', 'Богиня смерти', 'villainess'],
    ['Киллмонгер', 'Эрик Стивенс / Н’Джадака', 'villain'],
    ['Красный Череп', 'Иоганн Шмидт', 'villain'],
    ['Мистерио', 'Квентин Бек', 'villain'],
    ['Гамора', 'Гамора', 'heroine'],
    ['Высший Эволюционер', 'Герберт Уиндэм', 'villain'],
    ['Адам Уорлок', 'Адам', 'villain'],
    ['Краглин', 'Краглин Обфонтери', 'hero'],
    ['Оса', 'Хоуп ван Дайн', 'heroine'],
    ['Канг Завоеватель', 'Канг', 'villain'],
    ['Джанет ван Дайн', 'Первая Оса', 'heroine'],
    ['Хэнк Пим', 'Первый Человек-муравей', 'hero'],
    ['Дженторра', 'Лидер борцов за свободу', 'heroine'],
    ['Кваз', 'Кваз', 'hero'],
    ['Шури', 'Шури из Ваканды', 'heroine'],
    ['Нэмор', 'К’ук’улькан', 'villain'],
    ['Намора', 'Воительница Талокана', 'villainess'],
    ['Аттума', 'Воин Талокана', 'villain'],
    ['Железное сердце', 'Рири Уильямс', 'heroine'],
    ['Анека', 'Дора Миладже', 'heroine'],
    ['Елена Белова', 'Белая Вдова', 'heroine'],
    ['Красный Страж', 'Алексей Шостаков', 'hero'],
    ['Призрак', 'Эйва Старр', 'heroine'],
    ['Валентина Аллегра де Фонтейн', 'Вэл', 'villainess'],
    ['Дар-Бенн', 'Супремор крии', 'villainess'],
    ['Мисс Марвел', 'Камала Хан', 'heroine'],
    ['Мистер Фантастик', 'Рид Ричардс', 'hero'],
    ['Невидимая леди', 'Сью Шторм', 'heroine'],
    ['Человек-факел', 'Джонни Шторм', 'hero'],
    ['Существо', 'Бен Гримм', 'hero'],
    ['Серебряный Сёрфер', 'Шалла-Бал', 'villainess'],
    ['Галактус', '', 'villain'],
    ['Шан-Чи', 'Сюй Шан-Чи', 'hero'],
    ['Вэньу', 'Сюй Вэньу', 'villain'],
    ['Ин Ли', '', 'heroine'],
    ['Сялин', 'Сюй Сялин', 'heroine'],
    ['Кулак-бритва', 'Рэйзор Фист', 'villain'],
    ['Ин Нань', '', 'heroine'],
    ['Могучий Тор', 'Джейн Фостер', 'heroine'],
    ['Валькирия', '', 'heroine'],
    ['Красный Халк', 'Таддеус Росс', 'villain'],
    ['Сокол', 'Хоакин Торрес', 'hero'],
    ['Космо', 'Космическая собака', 'heroine'],
  ];
  const potterCards = [
    ['Гарри Поттер', 'Мальчик, который выжил', 'male'],
    ['Гермиона Грейнджер', '', 'female'],
    ['Рон Уизли', '', 'male'],
    ['Джинни Уизли', '', 'female'],
    ['Полумна Лавгуд', '', 'female'],
    ['Невилл Долгопупс', '', 'male'],
    ['Драко Малфой', '', 'male'],
    ['Альбус Дамблдор', '', 'male'],
    ['Минерва Макгонагалл', '', 'female'],
    ['Северус Снегг', '', 'male'],
    ['Рубеус Хагрид', '', 'male'],
    ['Лорд Волан-де-Морт', 'Том Реддл', 'male'],
    ['Сириус Блэк', '', 'male'],
    ['Римус Люпин', '', 'male'],
    ['Долорес Амбридж', '', 'female'],
    ['Беллатриса Лестрейндж', '', 'female'],
    ['Люциус Малфой', '', 'male'],
    ['Нарцисса Малфой', '', 'female'],
    ['Молли Уизли', '', 'female'],
    ['Артур Уизли', '', 'male'],
    ['Седрик Диггори', '', 'male'],
    ['Флёр Делакур', '', 'female'],
    ['Виктор Крам', '', 'male'],
    ['Чжоу Чанг', '', 'female'],
    ['Сивилла Трелони', '', 'female'],
    ['Златопуст Локонс', 'Гилдерой Локхарт', 'male'],
    ['Аластор Грюм', 'Грозный Глаз', 'male'],
    ['Квиринус Квиррелл', '', 'male'],
    ['Гораций Слизнорт', '', 'male'],
    ['Помона Стебль', '', 'female'],
    ['Филиус Флитвик', '', 'male'],
    ['Поппи Помфри', 'Мадам Помфри', 'female'],
    ['Аргус Филч', '', 'male'],
    ['Лаванда Браун', '', 'female'],
    ['Парвати Патил', '', 'female'],
    ['Симус Финниган', '', 'male'],
    ['Дин Томас', '', 'male'],
    ['Оливер Вуд', '', 'male'],
    ['Колин Криви', '', 'male'],
    ['Дадли Дурсль', '', 'male'],
    ['Петуния Дурсль', '', 'female'],
    ['Вернон Дурсль', '', 'male'],
    ['Барти Крауч-младший', '', 'male'],
    ['Питер Петтигрю', 'Хвост', 'male'],
    ['Рита Скитер', '', 'female'],
    ['Корнелиус Фадж', '', 'male'],
    ['Кингсли Бруствер', '', 'male'],
    ['Билл Уизли', '', 'male'],
    ['Перси Уизли', '', 'male'],
    ['Плакса Миртл', 'Миртл Уоррен', 'female'],
    ['Мадам Трюк', 'Роланда Трюк', 'female'],
    ['Олимпия Максим', '', 'female'],
    ['Добби', '', 'male'],
    ['Руфус Скримджер', '', 'male'],
    ['Фенрир Сивый', '', 'male'],
    ['Мардж Дурсль', '', 'female'],
    ['Нимфадора Тонкс', '', 'female'],
    ['Ксенофилиус Лавгуд', '', 'male'],
    ['Лили Поттер', '', 'female'],
    ['Джеймс Поттер', '', 'male'],
    ['Аберфорт Дамблдор', '', 'male'],
    ['Гаррик Олливандер', '', 'male'],
    ['Крюкохват', 'Грипхук', 'male'],
    ['Кикимер', '', 'male'],
    ['Букля', '', 'female'],
    ['Клювокрыл', '', 'male'],
    ['Нагайна', '', 'female'],
    ['Фоукс', '', 'male'],
    ['Батильда Бэгшот', '', 'female'],
    ['Почти Безголовый Ник', 'Сэр Николас де Мимси-Дельфингтон', 'male'],
    ['Арабелла Фигг', '', 'female'],
  ];
  const animationCards = [
    ['Эльза', 'Холодное сердце', 'female'],
    ['Анна', 'Холодное сердце', 'female'],
    ['Олаф', 'Холодное сердце: Торжество', 'male'],
    ['Рапунцель', 'Рапунцель: Запутанная история', 'female'],
    ['Флинн Райдер', 'Рапунцель: Запутанная история', 'male'],
    ['Моана', 'Моана 2', 'female'],
    ['Мауи', 'Моана 2', 'male'],
    ['Джуди Хопс', 'Зверополис 2', 'female'],
    ['Ник Уайлд', 'Зверополис 2', 'male'],
    ['Газелле', 'Зверополис 2', 'female'],
    ['Симба', 'Король Лев', 'male'],
    ['Стич', 'Лило и Стич', 'male'],
    ['Мирабель Мадригаль', 'Энканто', 'female'],
    ['Мулан', 'Мулан', 'female'],
    ['Ариэль', 'Русалочка', 'female'],
    ['Белль', 'Красавица и Чудовище', 'female'],
    ['Тиана', 'Принцесса и лягушка', 'female'],
    ['Вуди', 'История игрушек', 'male'],
    ['Базз Лайтер', 'История игрушек', 'male'],
    ['Джесси', 'История игрушек 2', 'female'],
    ['Бо Пип', 'История игрушек 4', 'female'],
    ['Немо', 'В поисках Немо', 'male'],
    ['Дори', 'В поисках Немо', 'female'],
    ['Майк Вазовски', 'Корпорация монстров', 'male'],
    ['Салли', 'Корпорация монстров', 'male'],
    ['Бу', 'Корпорация монстров', 'female'],
    ['Эластика', 'Суперсемейка', 'female'],
    ['Эдна Мод', 'Суперсемейка', 'female'],
    ['Радость', 'Головоломка', 'female'],
    ['Печаль', 'Головоломка', 'female'],
    ['Гнев', 'Головоломка', 'male'],
    ['Молния Маккуин', 'Тачки', 'male'],
    ['Мэтр', 'Тачки', 'male'],
    ['Реми', 'Рататуй', 'male'],
    ['Колетт Тату', 'Рататуй', 'female'],
    ['ВАЛЛ-И', 'ВАЛЛ-И', 'male'],
    ['ЕВА', 'ВАЛЛ-И', 'female'],
    ['Шрек', 'Шрек', 'male'],
    ['Фиона', 'Шрек 2', 'female'],
    ['Осёл', 'Шрек навсегда', 'male'],
    ['Лорд Фаркуад', 'Шрек', 'male'],
    ['Кот в сапогах', 'Кот в сапогах: Последнее желание', 'male'],
    ['Киса Мягколапка', 'Кот в сапогах: Последнее желание', 'female'],
    ['Златовласка', 'Кот в сапогах: Последнее желание', 'female'],
    ['По', 'Кунг-фу Панда', 'male'],
    ['Тигрица', 'Кунг-фу Панда', 'female'],
    ['Мастер Шифу', 'Кунг-фу Панда', 'male'],
    ['Иккинг', 'Как приручить дракона', 'male'],
    ['Астрид', 'Как приручить дракона', 'female'],
    ['Беззубик', 'Как приручить дракона', 'male'],
    ['Алекс', 'Мадагаскар', 'male'],
    ['Глория', 'Мадагаскар 2', 'female'],
    ['Лило', 'Лило и Стич', 'female'],
    ['Жасмин', 'Аладдин', 'female'],
    ['Гастон', 'Красавица и Чудовище', 'male'],
    ['Гэри Змейсон', 'Зверополис 2', 'male'],
    ['Блиц', 'Зверополис 2', 'male'],
    ['Мерида', 'Храбрая сердцем', 'female'],
    ['Королева Элинор', 'Храбрая сердцем', 'female'],
    ['Салли Каррера', 'Тачки', 'female'],
    ['Док Хадсон', 'Тачки', 'male'],
    ['Брезгливость', 'Головоломка', 'female'],
    ['Страх', 'Головоломка', 'male'],
    ['Райли Андерсон', 'Головоломка', 'female'],
    ['Тревожность', 'Головоломка 2', 'female'],
    ['Эктор', 'Тайна Коко', 'male'],
    ['Эрнесто де ла Крус', 'Тайна Коко', 'male'],
    ['Джек-Джек', 'Суперсемейка', 'male'],
    ['Антон Эго', 'Рататуй', 'male'],
    ['Стоик Обширный', 'Как приручить дракона', 'male'],
    ['Валька', 'Как приручить дракона 2', 'female'],
    ['Король Джулиан', 'Мадагаскар', 'male'],
    ['Марти', 'Мадагаскар', 'male'],
  ];
  const footballCards = [
    ['Криштиану Роналду', 'Португалия', 'world-light'],
    ['Лионель Месси', 'Аргентина', 'world-light'],
    ['Неймар', 'Бразилия', 'world-medium'],
    ['Килиан Мбаппе', 'Франция', 'world-dark'],
    ['Дэвид Бекхэм', 'Англия', 'world-light'],
    ['Роналдиньо', 'Бразилия', 'world-dark'],
    ['Эрлинг Холанд', 'Норвегия', 'world-light'],
    ['Карим Бензема', 'Франция', 'world-medium'],
    ['Серхио Рамос', 'Испания', 'world-light'],
    ['Мохамед Салах', 'Египет', 'world-medium'],
    ['Марсело', 'Бразилия', 'world-dark'],
    ['Златан Ибрагимович', 'Швеция', 'world-light'],
    ['Винисиус Жуниор', 'Бразилия', 'world-dark'],
    ['Поль Погба', 'Франция', 'world-dark'],
    ['Ламин Ямаль', 'Испания', 'world-medium'],
    ['Джуд Беллингем', 'Англия', 'world-dark'],
    ['Пауло Дибала', 'Аргентина', 'world-light'],
    ['Гарет Бейл', 'Уэльс', 'world-light'],
    ['Хамес Родригес', 'Колумбия', 'world-light'],
    ['Тони Кроос', 'Германия', 'world-light'],
    ['Андрей Аршавин', 'Россия', 'russia-light'],
    ['Игорь Акинфеев', 'Россия', 'russia-light'],
    ['Юрий Жирков', 'Россия', 'russia-light'],
    ['Сергей Игнашевич', 'Россия', 'russia-light'],
    ['Александр Кержаков', 'Россия', 'russia-light'],
    ['Артём Дзюба', 'Россия', 'russia-light'],
    ['Дмитрий Аленичев', 'Россия', 'russia-light'],
    ['Роман Павлюченко', 'Россия', 'russia-light'],
    ['Сергей Семак', 'Россия', 'russia-light'],
    ['Александр Головин', 'Россия', 'russia-light'],
    ['Матвей Сафонов', 'Россия', 'russia-light'],
    ['Валерий Карпин', 'Россия', 'russia-light'],
    ['Александр Мостовой', 'Россия', 'russia-light'],
    ['Егор Титов', 'Россия', 'russia-light'],
    ['Алан Дзагоев', 'Россия', 'russia-light'],
    ['Денис Черышев', 'Россия', 'russia-light'],
    ['Фёдор Смолов', 'Россия', 'russia-light'],
    ['Алексей Миранчук', 'Россия', 'russia-light'],
    ['Роман Широков', 'Россия', 'russia-light'],
    ['Дмитрий Сычёв', 'Россия', 'russia-light'],
    ['Пеле', 'Бразилия', 'world-dark'],
    ['Диего Марадона', 'Аргентина', 'world-medium'],
    ['Роналдо', 'Бразилия', 'world-medium'],
    ['Зинедин Зидан', 'Франция', 'world-light'],
    ['Лука Модрич', 'Хорватия', 'world-light'],
    ['Роберт Левандовский', 'Польша', 'world-light'],
    ['Луис Суарес', 'Уругвай', 'world-light'],
    ['Андрес Иньеста', 'Испания', 'world-light'],
    ['Антуан Гризманн', 'Франция', 'world-light'],
    ['Кевин Де Брёйне', 'Бельгия', 'world-light'],
    ['Садио Мане', 'Сенегал', 'world-dark'],
    ['Сон Хын Мин', 'Южная Корея', 'world-light'],
    ['Ашраф Хакими', 'Марокко', 'world-medium'],
    ['Н’Голо Канте', 'Франция', 'world-dark'],
    ['Кака', 'Бразилия', 'world-light'],
    ['Джанлуиджи Буффон', 'Италия', 'world-light'],
    ['Мануэль Нойер', 'Германия', 'world-light'],
    ['Серхио Агуэро', 'Аргентина', 'world-medium'],
    ['Усман Дембеле', 'Франция', 'world-dark'],
    ['Самюэль Это’о', 'Камерун', 'world-dark'],
    ['Андрей Тихонов', 'Россия', 'russia-light'],
    ['Дмитрий Лоськов', 'Россия', 'russia-light'],
    ['Алексей Смертин', 'Россия', 'russia-light'],
    ['Константин Зырянов', 'Россия', 'russia-light'],
    ['Александр Анюков', 'Россия', 'russia-light'],
    ['Василий Березуцкий', 'Россия', 'russia-light'],
    ['Игорь Денисов', 'Россия', 'russia-light'],
    ['Вячеслав Малафеев', 'Россия', 'russia-light'],
    ['Владимир Быстров', 'Россия', 'russia-light'],
    ['Сергей Овчинников', 'Россия', 'russia-light'],
    ['Александр Кокорин', 'Россия', 'russia-light'],
    ['Арсен Захарян', 'Россия', 'russia-light'],
    ['Иван Обляков', 'Россия', 'russia-light'],
    ['Максим Глушенков', 'Россия', 'russia-light'],
    ['Денис Глушаков', 'Россия', 'russia-light'],
    ['Роман Зобнин', 'Россия', 'russia-light'],
    ['Виктор Онопко', 'Россия', 'russia-light'],
    ['Динияр Билялетдинов', 'Россия', 'russia-light'],
    ['Магомед Оздоев', 'Россия', 'russia-light'],
    ['Константин Тюкавин', 'Россия', 'russia-light'],
  ];
  const filmCards = [
    ['Побег из Шоушенка', '1994', 'institution', 1],
    ['Начало', '2010', 'mind', 3],
    ['Бойцовский клуб', '1999', 'mind', 4],
    ['Криминальное чтиво', '1994', 'tarantino', 5],
    ['Форрест Гамп', '1994', 'life', 6],
    ['Матрица', '1999', 'tech', 7],
    ['Властелин колец: Братство кольца', '2001', 'epic', 8],
    ['Крёстный отец', '1972', 'mafia', 10],
    ['Интерстеллар', '2014', 'space', 11],
    ['Семь', '1995', 'investigation', 14],
    ['Джанго освобождённый', '2012', 'tarantino', 15],
    ['Гладиатор', '2000', 'epic', 16],
    ['Бэтмен: Начало', '2005', 'avengers', 17],
    ['Молчание ягнят', '1991', 'investigation', 18],
    ['Бесславные ублюдки', '2009', 'tarantino', 19],
    ['Мстители', '2012', 'avengers', 20],
    ['Спасти рядового Райана', '1998', 'war', 21],
    ['Звёздные войны: Новая надежда', '1977', 'star-wars', 22],
    ['Список Шиндлера', '1993', 'war', 23],
    ['Волк с Уолл-стрит', '2013', 'hustle', 24],
    ['Престиж', '2006', 'mind', 25],
    ['Отступники', '2006', 'mafia', 26],
    ['Звёздные войны: Империя наносит ответный удар', '1980', 'star-wars', 27],
    ['Зелёная миля', '1999', 'institution', 28],
    ['Остров проклятых', '2010', 'mind', 29],
    ['Помни', '2000', 'mind', 31],
    ['Аватар', '2009', 'space', 32],
    ['Красота по-американски', '1999', 'life', 33],
    ['Назад в будущее', '1985', 'tech', 34],
    ['Титаник', '1997', 'life', 35],
    ['Стражи Галактики', '2014', 'avengers', 36],
    ['Леон', '1994', 'mafia', 37],
    ['Американская история X', '1998', 'institution', 38],
    ['V — значит вендетта', '2005', 'dystopia', 39],
    ['Славные парни', '1990', 'mafia', 40],
    ['Пираты Карибского моря: Проклятие Чёрной жемчужины', '2003', 'adventure', 41],
    ['Убить Билла', '2003', 'tarantino', 42],
    ['ВАЛЛ-И', '2008', 'animation', 43],
    ['Подозрительные лица', '1995', 'heist', 45],
    ['Храброе сердце', '1995', 'epic', 46],
    ['Джокер', '2019', 'dystopia', 47],
    ['Звёздные войны: Возвращение джедая', '1983', 'star-wars', 48],
    ['В поисках Немо', '2003', 'animation', 49],
    ['Король Лев', '1994', 'animation', 50],
    ['Шоу Трумана', '1998', 'life', 51],
    ['Железный человек', '2008', 'avengers', 52],
    ['Вверх', '2009', 'animation', 53],
    ['Бешеные псы', '1992', 'tarantino', 54],
    ['Пролетая над гнездом кукушки', '1975', 'institution', 55],
    ['Вечное сияние чистого разума', '2004', 'mind', 56],
    ['Шестое чувство', '1999', 'horror', 57],
    ['Дэдпул', '2016', 'avengers', 58],
    ['Сияние', '1980', 'horror', 59],
    ['История игрушек', '1995', 'animation', 60],
    ['Индиана Джонс: В поисках утраченного ковчега', '1981', 'adventure', 62],
    ['Парк юрского периода', '1993', 'adventure', 63],
    ['Исчезнувшая', '2014', 'investigation', 64],
    ['Умница Уилл Хантинг', '1997', 'life', 65],
    ['Звёздные войны: Пробуждение силы', '2015', 'star-wars', 66],
    ['Старикам тут не место', '2007', 'heist', 67],
    ['Игры разума', '2001', 'life', 68],
    ['Голодные игры', '2012', 'dystopia', 69],
    ['Поймай меня, если сможешь', '2002', 'hustle', 71],
    ['Корпорация монстров', '2001', 'animation', 73],
    ['Терминатор', '1984', 'tech', 74],
    ['Миллионер из трущоб', '2008', 'hustle', 75],
    ['Крепкий орешек', '1988', 'heist', 76],
    ['Чужой', '1979', 'horror', 77],
    ['Большой куш', '2000', 'heist', 78],
    ['Гравитация', '2013', 'space', 79],
    ['Реквием по мечте', '2000', 'life', 80],
    ['1+1', '2011', 'life', 82],
    ['Марсианин', '2015', 'space', 83],
    ['Заводной апельсин', '1971', 'dystopia', 84],
    ['Хоббит: Нежданное путешествие', '2012', 'epic', 86],
    ['Тор', '2011', 'avengers', 88],
    ['Лицо со шрамом', '1983', 'mafia', 90],
    ['Первый мститель', '2011', 'avengers', 91],
    ['Донни Дарко', '2001', 'mind', 92],
    ['Город грехов', '2005', 'mafia', 94],
    ['Большой Лебовски', '1998', 'heist', 95],
    ['Пианист', '2002', 'war', 96],
    ['Звёздные войны: Скрытая угроза', '1999', 'star-wars', 97],
    ['300 спартанцев', '2006', 'epic', 98],
    ['Таксист', '1976', 'institution', 99],
    ['12 разгневанных мужчин', '1957', 'institution', 101],
    ['Однажды в Америке', '1984', 'mafia', 102],
    ['Однажды в Голливуде', '2019', 'tarantino', 103],
    ['Достать ножи', '2019', 'investigation', 104],
    ['Паразиты', '2019', 'hustle', 105],
    ['Одержимость', '2014', 'life', 106],
    ['Амели', '2001', 'life', 107],
    ['Пятый элемент', '1997', 'space', 108],
    ['Бегущий по лезвию', '1982', 'dystopia', 109],
    ['Прибытие', '2016', 'space', 110],
    ['Отель «Гранд Будапешт»', '2014', 'heist', 111],
    ['Челюсти', '1975', 'horror', 112],
    ['Психо', '1960', 'horror', 113],
    ['Нечто', '1982', 'horror', 114],
    ['Касабланка', '1942', 'war', 115],
  ];
  const cartoonCards = [
    ['Король Лев', '1994', 'disney-nature'],
    ['ВАЛЛ-И', '2008', 'pixar-worlds'],
    ['История игрушек', '1995', 'pixar-worlds'],
    ['В поисках Немо', '2003', 'pixar-worlds'],
    ['Вверх', '2009', 'pixar-worlds'],
    ['Унесённые призраками', '2001', 'ghibli-fantasy'],
    ['Шрек', '2001', 'dreamworks-fantasy'],
    ['Головоломка', '2015', 'pixar-mind'],
    ['Человек-паук: Через вселенные', '2018', 'superheroes'],
    ['Корпорация монстров', '2001', 'monsters'],
    ['Рататуй', '2007', 'pixar-worlds'],
    ['Тайна Коко', '2017', 'pixar-mind'],
    ['Как приручить дракона', '2010', 'dreamworks-fantasy'],
    ['Зверополис', '2016', 'animal-adventure'],
    ['Суперсемейка', '2004', 'superheroes'],
    ['Ледниковый период', '2002', 'animal-adventure'],
    ['Холодное сердце', '2013', 'disney-magic'],
    ['Гадкий я', '2010', 'digital'],
    ['Кунг-фу Панда', '2008', 'dreamworks-fantasy'],
    ['Рапунцель: Запутанная история', '2010', 'disney-magic'],
    ['Аладдин', '1992', 'disney-fable'],
    ['Красавица и Чудовище', '1991', 'disney-classics'],
    ['Твоё имя', '2016', 'anime-drama'],
    ['Принцесса Мононоке', '1997', 'ghibli-fantasy'],
    ['Тачки', '2006', 'pixar-worlds'],
    ['Ходячий замок', '2004', 'ghibli-fantasy'],
    ['Моана', '2016', 'disney-magic'],
    ['Город героев', '2014', 'superheroes'],
    ['Душа', '2020', 'pixar-mind'],
    ['Мадагаскар', '2005', 'animal-adventure'],
    ['ЛЕГО Фильм', '2014', 'digital'],
    ['Ральф', '2012', 'digital'],
    ['Мулан', '1998', 'disney-fable'],
    ['Мой сосед Тоторо', '1988', 'ghibli-fantasy'],
    ['Клаус', '2019', 'disney-fable'],
    ['Энканто', '2021', 'disney-magic'],
    ['Могила светлячков', '1988', 'anime-drama'],
    ['Труп невесты', '2005', 'stop-motion'],
    ['Кошмар перед Рождеством', '1993', 'stop-motion'],
    ['Мегамозг', '2010', 'monsters'],
    ['Коралина в Стране Кошмаров', '2009', 'stop-motion'],
    ['Супер Марио в кино', '2023', 'digital'],
    ['Дикий робот', '2024', 'animal-adventure'],
    ['Миньоны', '2015', 'digital'],
    ['Геркулес', '1997', 'disney-fable'],
    ['Тарзан', '1999', 'disney-nature'],
    ['Русалочка', '1989', 'disney-classics'],
    ['Лило и Стич', '2002', 'disney-nature'],
    ['Белоснежка и семь гномов', '1937', 'disney-classics'],
    ['Книга джунглей', '1967', 'disney-nature'],
    ['Золушка', '1950', 'disney-classics'],
    ['Бэмби', '1942', 'disney-nature'],
    ['Пиноккио', '1940', 'disney-classics'],
    ['Атлантида: Затерянный мир', '2001', 'sea-adventure'],
    ['Планета сокровищ', '2002', 'sea-adventure'],
    ['Похождения императора', '2000', 'disney-fable'],
    ['Покахонтас', '1995', 'disney-nature'],
    ['Горбун из Нотр-Дама', '1996', 'disney-fable'],
    ['Анастасия', '1997', 'disney-fable'],
    ['Принц Египта', '1998', 'dreamworks-classic'],
    ['Синдбад: Легенда семи морей', '2003', 'sea-adventure'],
    ['Дорога на Эльдорадо', '2000', 'dreamworks-classic'],
    ['Спирит: Душа прерий', '2002', 'dreamworks-classic'],
    ['Кот в сапогах', '2011', 'dreamworks-fantasy'],
    ['Семейка Крудс', '2013', 'animal-adventure'],
    ['Рио', '2011', 'animal-adventure'],
    ['Ранго', '2011', 'animal-adventure'],
    ['Монстры на каникулах', '2012', 'monsters'],
    ['Облачно, возможны осадки в виде фрикаделек', '2009', 'digital'],
    ['Хранители снов', '2012', 'dreamworks-fantasy'],
    ['Тайная жизнь домашних животных', '2016', 'animal-adventure'],
    ['Лука', '2021', 'pixar-worlds'],
    ['Митчеллы против машин', '2021', 'digital'],
    ['Бесподобный мистер Фокс', '2009', 'stop-motion'],
    ['Остров собак', '2018', 'stop-motion'],
    ['Акира', '1988', 'anime-drama'],
    ['Рыбка Поньо на утёсе', '2008', 'ghibli-fantasy'],
    ['Навсикая из Долины ветров', '1984', 'ghibli-fantasy'],
    ['Принцесса и лягушка', '2009', 'disney-fable'],
    ['Храбрая сердцем', '2012', 'disney-magic'],
    ['Я краснею', '2022', 'pixar-mind'],
    ['Элементарно', '2023', 'pixar-worlds'],
    ['Приключения Флика', '1998', 'animal-adventure'],
    ['Кубо. Легенда о самурае', '2016', 'stop-motion'],
    ['Роботы', '2005', 'digital'],
    ['Смывайся!', '2006', 'animal-adventure'],
    ['Лови волну!', '2007', 'animal-adventure'],
    ['Би Муви: Медовый заговор', '2007', 'animal-adventure'],
    ['Вольт', '2008', 'animal-adventure'],
    ['Хортон', '2008', 'animal-adventure'],
    ['Вперёд', '2020', 'disney-magic'],
    ['Побег из курятника', '2000', 'stop-motion'],
    ['Песнь моря', '2014', 'ghibli-fantasy'],
    ['Легенда о волках', '2020', 'ghibli-fantasy'],
    ['Ведьмина служба доставки', '1989', 'ghibli-fantasy'],
    ['Небесный замок Лапута', '1986', 'ghibli-fantasy'],
    ['Девочка, покорившая время', '2006', 'anime-drama'],
    ['Шёпот сердца', '1995', 'anime-drama'],
    ['Паприка', '2006', 'anime-drama'],
    ['Стальной гигант', '1999', 'superheroes'],
  ];
  // Letter marks share an initial. Other symbols can use a category instead.
  const logoCards = [
    ['Netflix', '', 'N'],
    ['Nintendo', '', 'N'],
    ['New Yorker', '', 'N'],
    ['Adobe', '', 'A'],
    ['Amazon', '', 'A'],
    ['Airbnb', '', 'A'],
    ['Google', '', 'G'],
    ['GitHub', '', 'G'],
    ['McDonald’s', '', 'M'],
    ['Motorola', '', 'M'],
    ['Mazda', '', 'M'],
    ['PayPal', '', 'P'],
    ['Pinterest', '', 'P'],
    ['Puma', '', 'P'],
    ['Facebook', '', 'F'],
    ['Figma', '', 'F'],
    ['Ferrari', '', 'F'],
    ['YouTube', '', 'social'],
    ['TikTok', '', 'T'],
    ['Twitch', '', 'social'],
    ['Instagram', '', 'social'],
    ['Snapchat', '', 'S'],
    ['Telegram', '', 'social'],
    ['Apple', '', 'electronics'],
    ['Microsoft', '', 'electronics'],
    ['Huawei', '', 'electronics'],
    ['Ozon', '', 'O'],
    ['Opera', '', 'O'],
    ['OpenAI', '', 'O'],
    ['Wildberries', '', 'W'],
    ['WhatsApp', '', 'W'],
    ['Warner Bros.', '', 'W'],
    ['Kaspersky', '', 'K'],
    ['KFC', '', 'K'],
    ['Kia', '', 'K'],
    ['Honda', '', 'H'],
    ['Hyundai', '', 'H'],
    ['Haval', '', 'H'],
    ['BMW', '', 'B'],
    ['Bentley', '', 'B'],
    ['Bugatti', '', 'B'],
    ['Subaru', '', 'S'],
    ['Suzuki', '', 'S'],
    ['Volkswagen', '', 'V'],
    ['Volvo', '', 'V'],
    ['Vimeo', '', 'V'],
    ['Tesla', '', 'T'],
    ['Toyota', '', 'T'],
    ['Audi', '', 'auto'],
    ['Mercedes-Benz', '', 'auto'],
    ['Renault', '', 'auto'],
    ['Chevrolet', '', 'auto'],
    ['Škoda', '', 'auto'],
    ['Mitsubishi', '', 'auto'],
    ['Opel', '', 'auto'],
    ['Сбер', '', 'С'],
    ['Самокат', '', 'С'],
    ['СДЭК', '', 'С'],
    ['Ситилинк', '', 'С'],
    ['МТС', '', 'М'],
    ['МегаФон', '', 'М'],
    ['Магнит', '', 'М'],
    ['М.Видео', '', 'М'],
    ['Т-Банк', '', 'Т'],
    ['Точка', '', 'Т'],
    ['Татнефть', '', 'Т'],
    ['РЖД', '', 'Р'],
    ['Ростелеком', '', 'Р'],
    ['Росатом', '', 'Р'],
    ['Роснефть', '', 'Р'],
    ['Лада', '', 'Л'],
    ['Лукойл', '', 'Л'],
    ['Лента', '', 'Л'],
    ['ВКонтакте', '', 'В'],
    ['Вкусно — и точка', '', 'В'],
    ['ВкусВилл', '', 'В'],
    ['ВТБ', '', 'В'],
    ['Яндекс', '', 'Я'],
    ['Якитория', '', 'Я'],
    ['Firefox', '', 'F'],
    ['Spotify', '', 'S'],
    ['Photoshop', '', 'P'],
    ['Яндекс Диск', '', 'Я'],
    ['Bluetooth', '', 'B'],
    ['NVIDIA', '', 'N'],
    ['Discord', '', 'D'],
  ];

  const movieHeroCards = [
    ["Дарт Вейдер","«Звёздные войны»","маски и хоррор"],
    ["Джеймс Бонд","Фильмы об агенте 007","боевики"],
    ["Терминатор T-800","«Терминатор»","фантастика"],
    ["Индиана Джонс","«Индиана Джонс»","боевики"],
    ["Капитан Джек Воробей","«Пираты Карибского моря»","приключения"],
    ["Джокер","«Тёмный рыцарь», Хит Леджер","маски и хоррор"],
    ["Форрест Гамп","«Форрест Гамп»","драма и комедия"],
    ["Нео","«Матрица»","фантастика"],
    ["Марти Макфлай","«Назад в будущее»","фантастика"],
    ["Шурик","«Операция „Ы“», «Кавказская пленница»","советское кино"],
    ["Эллен Рипли","«Чужой»","героини боевиков"],
    ["Рокки Бальбоа","«Рокки»","боевики"],
    ["Гарри Поттер","«Гарри Поттер»","приключения"],
    ["Глеб Жеглов","«Место встречи изменить нельзя»","советское кино"],
    ["Данила Багров","«Брат», «Брат 2»","советское кино"],
    ["Ганнибал Лектер","«Молчание ягнят»","триллеры"],
    ["Вито Корлеоне","«Крёстный отец»","триллеры"],
    ["Тони Монтана","«Лицо со шрамом»","триллеры"],
    ["Джон Макклейн","«Крепкий орешек»","боевики"],
    ["Сара Коннор","«Терминатор»","героини боевиков"],
    ["Хан Соло","«Звёздные войны»","фантастика"],
    ["Голлум","«Властелин колец»","приключения"],
    ["Гэндальф","«Властелин колец»","приключения"],
    ["Росомаха","«Люди Икс», «Логан»","супергерои"],
    ["Железный человек","«Железный человек», «Мстители»","супергерои"],
    ["Человек-паук","«Человек-паук»","супергерои"],
    ["Бэтмен","Фильмы о Бэтмене","супергерои"],
    ["Супермен","Фильмы о Супермене","супергерои"],
    ["Джейсон Борн","«Идентификация Борна»","боевики"],
    ["Джон Уик","«Джон Уик»","боевики"],
    ["Беатрикс Киддо","«Убить Билла»","героини боевиков"],
    ["Тайлер Дёрден","«Бойцовский клуб»","триллеры"],
    ["Чувак","«Большой Лебовски»","драма и комедия"],
    ["Эдвард Руки-ножницы","«Эдвард Руки-ножницы»","приключения"],
    ["Леон","«Леон»","боевики"],
    ["Амели Пулен","«Амели»","героини кино"],
    ["Макс Рокатански","«Безумный Макс»","фантастика"],
    ["Фредди Крюгер","«Кошмар на улице Вязов»","маски и хоррор"],
    ["Майкл Майерс","«Хэллоуин»","маски и хоррор"],
    ["Джейсон Вурхиз","«Пятница, 13-е»","маски и хоррор"],
    ["Джек Торранс","«Сияние»","триллеры"],
    ["Дороти Гейл","«Волшебник страны Оз»","героини кино"],
    ["Док Браун","«Назад в будущее»","фантастика"],
    ["Бриджит Джонс","«Дневник Бриджит Джонс»","героини кино"],
    ["Джек Доусон","«Титаник»","драма и комедия"],
    ["Остап Бендер","«Двенадцать стульев», «Золотой телёнок»","советское кино"],
    ["Семён Семёнович Горбунков","«Бриллиантовая рука»","советское кино"],
    ["Иван Васильевич Бунша","«Иван Васильевич меняет профессию»","советское кино"],
    ["Людмила Прокофьевна Калугина","«Служебный роман»","героини кино"],
    ["Павел Верещагин","«Белое солнце пустыни»","советское кино"],
    ["T-1000","«Терминатор 2: Судный день»","фантастика"],
    ["Принцесса Лея Органа","«Звёздные войны»","героини боевиков"],
    ["Тринити","«Матрица»","героини боевиков"],
    ["Китнисс Эвердин","«Голодные игры»","героини боевиков"],
    ["Зена","«Зена — королева воинов»","героини боевиков"],
    ["Миранда Пристли","«Дьявол носит Prada»","героини кино"],
    ["Корбен Даллас","«Пятый элемент»","фантастика"],
    ["Леголас","«Властелин колец»","приключения"],
    ["Донни Дарко","«Донни Дарко»","триллеры"],
    ["Джон Рэмбо","«Рэмбо: Первая кровь»","боевики"],
    ["Сидни Прескотт","«Крик»","героини боевиков"],
    ["Гостфейс","«Крик»","маски и хоррор"],
    ["Эйс Вентура","«Эйс Вентура: Розыск домашних животных»","драма и комедия"],
    ["Обеликс","«Астерикс и Обеликс: Миссия Клеопатра»","приключения"],
    ["Астерикс","«Астерикс и Обеликс: Миссия Клеопатра»","приключения"],
    ["Джонни Инглиш","«Агент Джонни Инглиш»","драма и комедия"],
    ["Спок","«Звёздный путь»","фантастика"],
    ["Майкл Пирсон","«Джентльмены»","триллеры"],
    ["Рик О’Коннелл","«Мумия»","приключения"],
    ["Эш Уильямс","«Зловещие мертвецы»","маски и хоррор"],
    ["Йода","«Звёздные войны»","фантастика"],
    ["Молчаливый Боб","«Джей и Молчаливый Боб наносят ответный удар»","драма и комедия"],
    ["Кинг-Конг","«Кинг-Конг» (2005)","приключения"],
    ["Годзилла","«Годзилла и Конг: Новая империя»","фантастика"],
    ["Лара Крофт","«Лара Крофт: Расхитительница гробниц»","героини боевиков"],
    ["Эдвард Каллен","«Сумерки»","приключения"],
    ["Джордж из джунглей","«Джордж из джунглей»","приключения"],
  ];

  const screenshots = typeof module !== 'undefined' ? require('./game-screenshots.js') : root.GameScreenshots;
  const themes = {
    marvel: {
      id: 'marvel',
      title: 'MARVEL MCU',
      subtitle: 'Персонажи киновселенной Марвел',
      assets: 'assets',
      cardImageVersion: 2,
      cards: marvelCards,
    },
    'harry-potter': {
      id: 'harry-potter',
      title: 'Гарри Поттер',
      subtitle: 'Персонажи поттерианы',
      assets: 'assets/harry-potter',
      cardImageVersion: 2,
      cards: potterCards,
    },
    animation: {
      id: 'animation',
      title: 'Герои мультиков',
      subtitle: 'Герои Disney, Pixar и Dreamworks',
      assets: 'assets/animation',
      cards: animationCards,
    },
    football: {
      id: 'football',
      title: 'Звёзды футбола',
      subtitle: 'Звёзды мирового и российского футбола по фото',
      difficulty: 'сложно',
      assets: 'assets/football',
      cards: footballCards,
    },
    films: {
      id: 'films',
      title: 'Фильмы',
      subtitle: 'Кадры из известных фильмов',
      question: 'Что за фильм?',
      assets: 'assets/films',
      cards: filmCards,
    },
    cartoons: {
      id: 'cartoons',
      title: 'Мультики',
      subtitle: 'Кадры из полнометражных мультфильмов',
      question: 'Что за мультик?',
      assets: 'assets/cartoons',
      cards: cartoonCards,
    },
    logos: {
      id: 'logos',
      title: 'Логотипы',
      subtitle: 'Мировые и российские бренды',
      question: 'Чей это логотип?',
      assets: 'assets/logos',
      cardImageVersion: 3,
      extraAnswers: { G: ['Garmin'], D: ['Dropbox', 'Duolingo'] },
      cards: logoCards,
    },
    'video-games': {
      id: 'video-games',
      title: 'Игры',
      subtitle: 'Кадры из видеоигр',
      question: 'Что за игра?',
      extraAnswers: {
        'vehicle-combat': ['War Thunder', 'Armored Warfare'],
        'skateboarding': ['Skate 3', 'Session: Skate Sim'],
        'truck-simulation': ['American Truck Simulator', 'Truck Driver'],
        'space-simulation': ['Star Citizen', 'X4: Foundations'],
        'turn-based-strategy': ['Age of Wonders 4', 'Old World'],
        'artillery-strategy': ['Worms Armageddon', 'Scorched Earth'],
        'tower-defense': ['Kingdom Rush', 'Bloons TD 6'],
        'metroidvania': ['Axiom Verge', 'Ori and the Will of the Wisps'],
        'rhythm': ['osu!', 'Rhythm Doctor'],
        'run-and-gun': ['Metal Slug', 'Contra'],
        'survivors-like': ['Brotato', 'Halls of Torment'],
        'puzzle': ['The Talos Principle', 'The Witness'],
        'social-deduction': ['Goose Goose Duck', 'Town of Salem'],
        'co-op-horror': ['Phasmophobia', 'DEVOUR'],
        'stealth-action': ['Tom Clancy’s Splinter Cell', 'Hitman: Blood Money'],
        'retro-rpg': ['EarthBound', 'OMORI'],
        'mmorpg': ['Final Fantasy XIV', 'Guild Wars 2'],
      },
      cards: screenshots.map(([name, group]) => [name, '', group]),
      screenshots: screenshots.map(([, , primary, backup]) => [primary, backup]),
    },
    'movie-heroes': {
      id: 'movie-heroes',
      title: 'Герои кино',
      subtitle: 'Культовые персонажи кино',
      question: 'Как зовут персонажа?',
      assets: 'assets/movie-heroes',
      cardImageVersion: 2,
      cards: movieHeroCards,
      fixedAlternatives: {
        'Тайлер Дёрден': ['Эдвард Нортон'],
        'Лара Крофт': ['Томб Райдер'],
        'Корбен Даллас': ['Джон Макклейн'],
        'Джордж из джунглей': ['Маугли'],
        'Астерикс': ['Обеликс'],
        'Обеликс': ['Астерикс'],
        'Джон Уик': ['Нео'],
      },
    },
  };
  // Numeric answers refer to cards. Extra names have no image and are never dealt.
  const distractors = Object.fromEntries(Object.values(themes).map(({ id, cards, extraAnswers, fixedAlternatives }) => [
    id, cards.map(([name, , group], index) =>
      cards.flatMap(([, , candidateGroup], candidate) => candidate !== index && candidateGroup === group ? [candidate] : [])
        .concat(extraAnswers?.[group] ?? [], fixedAlternatives?.[name] ?? [])),
  ]));
  const themeIds = Object.keys(themes);
  const randomTheme = { id: 'random', title: 'Случайная', subtitle: 'Тема откроется в начале раунда.' };
  const mixedSources = Object.values(themes).flatMap(theme => theme.cards.map((_, index) => ({ theme, index })));
  const mixedTheme = {
    id: 'mixed',
    title: 'Все темы',
    subtitle: 'Карточки из всех тем в одном раунде.',
    cards: mixedSources.map(({ theme, index }) => theme.cards[index]),
  };
  distractors[mixedTheme.id] = mixedSources.map(({ theme, index }, mixedIndex) =>
    distractors[theme.id][index].map(alternative =>
      typeof alternative === 'number' ? mixedIndex - index + alternative : alternative));

  function validAlternative(theme, card, choice) {
    return distractors[theme.id]?.[card]?.includes(choice) ?? false;
  }
  const durations = [30, 45, 60];
  const countdownSeconds = 3;
  const passCost = 3000;
  const choicesPerCard = 3;
  const feedbackDuration = 500;

  function shuffle(count) {
    const order = Array.from({ length: count }, (_, index) => index);
    for (let index = count - 1; index > 0; index--) {
      const position = Math.floor(Math.random() * (index + 1));
      [order[index], order[position]] = [order[position], order[index]];
    }
    return order;
  }

  function getTheme(id) {
    if (id === randomTheme.id) return randomTheme;
    if (id === mixedTheme.id) return mixedTheme;
    return typeof id === 'string' && Object.hasOwn(themes, id) ? themes[id] : themes.marvel;
  }

  function cardSource(theme, index) {
    return theme === mixedTheme ? mixedSources[index] : { theme, index };
  }

  function cardFilename(theme, index) {
    const imageNumber = theme.cards[index][3] ?? index + 1;
    return `card-${imageNumber}.jpg`;
  }

  function cardScreenshot(theme, index) {
    const source = cardSource(theme, index);
    return source?.theme.screenshots?.[source.index];
  }

  function drawTheme(excludeFootball) {
    const pool = excludeFootball ? themeIds.filter(id => id !== 'football') : themeIds;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function deal(theme, mode, excludeFootball = false) {
    const selectedTheme = getTheme(theme);
    const { cards } = selectedTheme;
    let order = cards ? shuffle(cards.length) : [];
    if (theme === mixedTheme.id && excludeFootball) {
      order = order.filter(index => mixedSources[index].theme !== themes.football);
    }
    return {
      theme,
      order,
      choices: mode === 'solo' || mode === 'online' ? order.map(card => {
        const source = cardSource(selectedTheme, card);
        const name = cards[card][0];
        const fixed = source.theme.fixedAlternatives?.[name] ?? [];
        const pool = distractors[theme][card].filter(alternative => {
          const label = typeof alternative === 'string' ? alternative : cards[alternative][0];
          return !fixed.includes(label);
        });
        const randomCount = choicesPerCard - 1 - fixed.length;
        const alternatives = shuffle(pool.length).slice(0, randomCount).map(index => pool[index]);
        const choices = [card, ...fixed, ...alternatives];
        return shuffle(choices.length).map(index => choices[index]);
      }) : undefined,
    };
  }

  function awaitingFirstCard(state) {
    return ['ready', 'countdown'].includes(state.status) || state.countdownRemaining !== undefined;
  }

  function screenRound(state) {
    if (!awaitingFirstCard(state) || state.themeSelection !== randomTheme.id) return state;
    return { ...state, ...deal(randomTheme.id, state.mode) };
  }

  function makeRound({ names, seconds, starter = 0, version = 0, mode = 'duel', theme, excludeFootball = false }) {
    const duration = durations.includes(seconds) ? seconds : 45;
    const solo = mode === 'solo';
    const themeSelection = getTheme(theme).id;
    const filtered = excludeFootball === true && [randomTheme.id, mixedTheme.id].includes(themeSelection);
    const roundTheme = themeSelection === randomTheme.id && mode === 'duel' ? drawTheme(filtered) : themeSelection;
    return {
      mode,
      themeSelection,
      excludeFootball: filtered,
      ...deal(roundTheme, mode, filtered),
      names: solo ? ['Время раунда'] : [0, 1].map(index => String(names?.[index] ?? '').trim().slice(0, 24) || `Игрок ${index + 1}`),
      seconds: duration,
      starter,
      active: starter,
      remaining: solo ? [duration * 1000] : [duration * 1000, duration * 1000],
      correct: solo ? [0] : [0, 0],
      incorrect: solo ? [0] : [0, 0],
      index: 0,
      status: 'ready',
      deadline: null,
      winner: null,
      reason: null,
      version,
      roundVersion: version,
    };
  }

  function remainingAt(state, now) {
    const remaining = [...state.remaining];
    if (state.status === 'running') {
      remaining[state.active] = Math.max(0, state.deadline - now);
    }
    return remaining;
  }

  function settle(state, now) {
    if (state.status === 'countdown' && now >= state.deadline) {
      const deck = state.theme === randomTheme.id ? deal(drawTheme(state.excludeFootball), state.mode) : null;
      state = {
        ...state,
        ...deck,
        status: 'running',
        deadline: state.deadline + state.remaining[state.active],
        version: state.version + 1,
      };
    }
    if (state.status === 'feedback' && now >= state.feedback.until) {
      const { feedback, ...next } = state;
      next.version++;
      if (!feedback.correct) {
        next.remaining = [...state.remaining];
        next.remaining[state.active] = Math.max(0, next.remaining[state.active] - passCost);
      }
      if (!next.remaining[state.active]) return finish(next, 'time');

      next.index++;
      if (feedback.correct && state.mode !== 'solo') next.active = 1 - state.active;
      if (next.index === next.order.length) return finish(next, 'deck');
      state = { ...next, status: 'running', deadline: feedback.until + next.remaining[next.active] };
    }
    // Only solo keeps the current card open for one last answer at zero.
    if (state.mode !== 'solo' && state.status === 'running' && now >= state.deadline) {
      return finish({ ...state, remaining: remainingAt(state, now), version: state.version + 1 }, 'time');
    }
    return state;
  }

  function finish(state, reason) {
    let winner = null;
    if (state.mode !== 'solo' && reason !== 'manual') {
      const [firstCorrect, secondCorrect] = state.correct;
      const [firstIncorrect, secondIncorrect] = state.incorrect ?? [0, 0];
      if (firstCorrect !== secondCorrect) winner = Number(secondCorrect > firstCorrect);
      else if (firstIncorrect !== secondIncorrect) winner = Number(secondIncorrect < firstIncorrect);
    }
    return { ...state, reason, winner, status: 'finished', deadline: null };
  }

  function transition(previous, action, now, choice = null) {
    if (action === 'pause' && previous.status === 'countdown' && previous.mode === 'online') {
      return { ...previous, status: 'ready', deadline: null, version: previous.version + 1 };
    }
    const state = settle(previous, now);
    if (state !== previous) return state;
    const next = { ...state, version: state.version + 1 };
    const solo = state.mode === 'solo';

    if (action === 'rematch' && (state.status === 'finished' || state.status === 'paused')) {
      return makeRound({
        ...state,
        theme: state.themeSelection ?? state.theme,
        starter: solo ? 0 : 1 - state.starter,
        version: next.version,
      });
    }
    if (action === 'start' && state.status === 'ready') {
      return { ...next, status: 'countdown', deadline: now + countdownSeconds * 1000 };
    }
    if (action === 'start' && state.status === 'paused') {
      if (state.countdownRemaining !== undefined) {
        const { countdownRemaining, ...resumed } = next;
        return { ...resumed, status: 'countdown', deadline: now + countdownRemaining };
      }
      return { ...next, status: 'running', deadline: now + state.remaining[state.active] };
    }
    if (state.status === 'countdown') {
      next.countdownRemaining = state.deadline - now;
      if (action === 'pause') return { ...next, status: 'paused', deadline: null };
    }
    if (action === 'finish' && ['countdown', 'running', 'paused'].includes(state.status)) {
      return finish({ ...next, remaining: remainingAt(state, now) }, 'manual');
    }
    if (state.status !== 'running') return state;

    const remaining = remainingAt(state, now);
    if (action === 'pause') return { ...next, remaining, status: 'paused', deadline: null };
    if (action !== 'correct' && action !== 'pass') return state;

    const correct = action === 'correct';
    if (correct) {
      next.correct = [...state.correct];
      next.correct[state.active]++;
    } else {
      if (state.incorrect) {
        next.incorrect = [...state.incorrect];
        next.incorrect[state.active]++;
      }
    }
    return { ...next, remaining, status: 'feedback', deadline: null, feedback: { correct, choice, until: now + feedbackDuration } };
  }

  function isChoiceIndex(choices, index) {
    return Number.isInteger(index) && index >= 0 && index < (choices?.length ?? 0);
  }

  function answerChoice(previous, player, choice, now) {
    const state = settle(previous, now);
    const choices = state.choices?.[state.index];
    if (state.status !== 'running' || state.active !== player || !isChoiceIndex(choices, choice)) return state;
    const correct = choices[choice] === state.order[state.index];
    return transition(state, correct ? 'correct' : 'pass', now, choice);
  }

  const game = { themes, randomTheme, mixedTheme, getTheme, cardSource, cardFilename, cardScreenshot, durations, countdownSeconds, choicesPerCard,
    makeRound, awaitingFirstCard, screenRound, remainingAt, settle, transition, isChoiceIndex, validAlternative, answerChoice };
  if (typeof module !== 'undefined') module.exports = game;
  else root.DuelGame = game;
})(globalThis);
