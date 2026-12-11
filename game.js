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
  ];
  const themes = {
    marvel: {
      id: 'marvel',
      title: 'MARVEL MCU',
      subtitle: 'Персонажи киновселенной Марвел',
      assets: 'assets',
      cards: marvelCards,
    },
    'harry-potter': {
      id: 'harry-potter',
      title: 'Гарри Поттер',
      subtitle: 'Персонажи поттерианы',
      assets: 'assets/harry-potter',
      cards: potterCards,
    },
    animation: {
      id: 'animation',
      title: 'Герои мультфильмов',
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
  const durations = [30, 45, 60];
  const passCost = 3000;
  const cardsPerRound = 32;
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
    return typeof id === 'string' && Object.hasOwn(themes, id) ? themes[id] : themes.marvel;
  }

  function makeRound({ names, seconds, starter = 0, version = 0, mode = 'duel', theme }) {
    const duration = durations.includes(seconds) ? seconds : 45;
    const solo = mode === 'solo';
    const { id, cards } = getTheme(theme);
    const order = shuffle(cards.length).slice(0, cardsPerRound);
    return {
      mode,
      theme: id,
      names: solo ? ['Время раунда'] : [0, 1].map(index => String(names?.[index] ?? '').trim().slice(0, 24) || `Игрок ${index + 1}`),
      seconds: duration,
      starter,
      active: starter,
      remaining: solo ? [duration * 1000] : [duration * 1000, duration * 1000],
      correct: solo ? [0] : [0, 0],
      incorrect: solo ? [0] : [0, 0],
      order,
      choices: solo || mode === 'online' ? order.map(card => {
        const pool = distractors[id][card];
        const distractor = pool[Math.floor(Math.random() * pool.length)];
        return Math.random() < .5 ? [card, distractor] : [distractor, card];
      }) : undefined,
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
    const state = settle(previous, now);
    if (state !== previous) return state;
    const next = { ...state, version: state.version + 1 };
    const solo = state.mode === 'solo';

    if (action === 'rematch' && (state.status === 'finished' || state.status === 'paused')) {
      return makeRound({ ...state, starter: solo ? 0 : 1 - state.starter, version: next.version });
    }
    if (action === 'start' && (state.status === 'ready' || state.status === 'paused')) {
      return { ...next, status: 'running', deadline: now + state.remaining[state.active] };
    }
    if (action === 'finish' && (state.status === 'running' || state.status === 'paused')) {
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

  function answerChoice(previous, player, choice, now) {
    const state = settle(previous, now);
    if (state.status !== 'running' || state.active !== player || !state.choices || ![0, 1].includes(choice)) return state;
    const correct = state.choices[state.index][choice] === state.order[state.index];
    return transition(state, correct ? 'correct' : 'pass', now, choice);
  }

  const game = { themes, getTheme, durations, makeRound, remainingAt, settle, transition, answerChoice };
  if (typeof module !== 'undefined') module.exports = game;
  else root.DuelGame = game;
})(globalThis);
