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
  const themes = {
    marvel: { id: 'marvel', title: 'MARVEL MCU', assets: 'assets', cards: marvelCards },
    'harry-potter': { id: 'harry-potter', title: 'Гарри Поттер', assets: 'assets/harry-potter', cards: potterCards },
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
      const solo = state.mode === 'solo';
      const opponent = solo ? null : 1 - state.active;
      next.version++;
      if (!feedback.correct) {
        next.remaining = [...state.remaining];
        next.remaining[state.active] = Math.max(0, next.remaining[state.active] - passCost);
      }
      if (!next.remaining[state.active]) return finish(next, 'time', opponent);

      next.index++;
      if (feedback.correct && !solo) next.active = opponent;
      if (next.index === next.order.length) {
        const [first, second] = next.remaining;
        return finish(next, 'deck', solo || first === second ? null : Number(second > first));
      }
      state = { ...next, status: 'running', deadline: feedback.until + next.remaining[next.active] };
    }
    if (state.status === 'running' && now >= state.deadline) {
      const winner = state.mode === 'solo' ? null : 1 - state.active;
      return finish({ ...state, remaining: remainingAt(state, now), version: state.version + 1 }, 'time', winner);
    }
    return state;
  }

  function finish(state, reason, winner) {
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
      return finish({ ...next, remaining: remainingAt(state, now) }, 'manual', null);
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
