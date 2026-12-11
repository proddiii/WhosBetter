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
  };
  const distractors = Object.fromEntries(Object.values(themes).map(({ id, cards }) => [
    id, cards.map(([, , group], index) =>
      cards.flatMap(([, , candidateGroup], candidate) => candidate !== index && candidateGroup === group ? [candidate] : [])),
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
    distractors[theme.id][index].map(alternative => mixedIndex - index + alternative));
  const durations = [30, 45, 60];
  const countdownSeconds = 3;
  const passCost = 3000;
  const cardsPerRound = 32;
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

  function drawTheme() {
    return themeIds[Math.floor(Math.random() * themeIds.length)];
  }

  function deal(theme, mode) {
    const { cards } = getTheme(theme);
    const pool = cards ? shuffle(cards.length) : [];
    let order = pool.slice(0, cardsPerRound);
    if (theme === mixedTheme.id) {
      const representatives = new Set(themeIds.map(id => pool.find(card => mixedSources[card].theme.id === id)));
      const selected = [...representatives, ...pool.filter(card => !representatives.has(card)).slice(0, cardsPerRound - representatives.size)];
      order = shuffle(selected.length).map(index => selected[index]);
    }
    return {
      theme,
      order,
      choices: mode === 'solo' || mode === 'online' ? order.map(card => {
        const pool = distractors[theme][card];
        const alternatives = shuffle(pool.length).slice(0, choicesPerCard - 1).map(index => pool[index]);
        const choices = [card, ...alternatives];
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

  function makeRound({ names, seconds, starter = 0, version = 0, mode = 'duel', theme }) {
    const duration = durations.includes(seconds) ? seconds : 45;
    const solo = mode === 'solo';
    const themeSelection = getTheme(theme).id;
    const roundTheme = themeSelection === randomTheme.id && mode === 'duel' ? drawTheme() : themeSelection;
    return {
      mode,
      themeSelection,
      ...deal(roundTheme, mode),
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
      const deck = state.theme === randomTheme.id ? deal(drawTheme(), state.mode) : null;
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
    if (state.status === 'running' && now >= state.deadline) {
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

  const game = { themes, randomTheme, mixedTheme, getTheme, cardSource, durations, countdownSeconds, choicesPerCard,
    makeRound, awaitingFirstCard, screenRound, remainingAt, settle, transition, isChoiceIndex, answerChoice };
  if (typeof module !== 'undefined') module.exports = game;
  else root.DuelGame = game;
})(globalThis);
