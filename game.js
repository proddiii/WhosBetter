(function (root) {
  'use strict';

  const cards = [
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
  const distractors = cards.map(([, , group], index) =>
    cards.flatMap(([, , candidateGroup], candidate) => candidate !== index && candidateGroup === group ? [candidate] : []));
  const durations = [30, 45, 60];
  const passCost = 3000;
  const cardsPerRound = 32;

  function shuffle(count) {
    const order = Array.from({ length: count }, (_, index) => index);
    for (let index = count - 1; index > 0; index--) {
      const position = Math.floor(Math.random() * (index + 1));
      [order[index], order[position]] = [order[position], order[index]];
    }
    return order;
  }

  function makeRound({ names, seconds, starter = 0, version = 0, mode = 'duel' }) {
    const duration = durations.includes(seconds) ? seconds : 45;
    const solo = mode === 'solo';
    const order = shuffle(cards.length).slice(0, cardsPerRound);
    return {
      mode,
      names: solo ? ['Время раунда'] : [0, 1].map(index => String(names?.[index] ?? '').trim().slice(0, 24) || `Игрок ${index + 1}`),
      seconds: duration,
      starter,
      active: starter,
      remaining: solo ? [duration * 1000] : [duration * 1000, duration * 1000],
      correct: solo ? [0] : [0, 0],
      incorrect: solo ? [0] : [0, 0],
      order,
      choices: solo || mode === 'online' ? order.map(card => {
        const pool = distractors[card];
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
    if (state.status === 'running' && now >= state.deadline) {
      const winner = state.mode === 'solo' ? null : 1 - state.active;
      return finish({ ...state, remaining: remainingAt(state, now), version: state.version + 1 }, 'time', winner);
    }
    return state;
  }

  function finish(state, reason, winner) {
    return { ...state, reason, winner, status: 'finished', deadline: null };
  }

  function transition(previous, action, now) {
    const state = settle(previous, now);
    if (state !== previous) return state;
    const next = { ...state, version: state.version + 1 };
    const solo = state.mode === 'solo';
    const opponent = solo ? null : 1 - state.active;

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

    if (action === 'pass') {
      if (state.incorrect) {
        next.incorrect = [...state.incorrect];
        next.incorrect[state.active]++;
      }
      remaining[state.active] = Math.max(0, remaining[state.active] - passCost);
      if (remaining[state.active] === 0) return finish({ ...next, remaining }, 'time', opponent);
    } else {
      next.correct = [...state.correct];
      next.correct[state.active]++;
      next.active = opponent ?? state.active;
    }
    next.remaining = remaining;
    next.index++;
    if (next.index === next.order.length) {
      const winner = solo || remaining[0] === remaining[1] ? null : Number(remaining[1] > remaining[0]);
      return finish(next, 'deck', winner);
    }
    next.deadline = now + remaining[next.active];
    return next;
  }

  function answerChoice(previous, player, choice, now) {
    const state = settle(previous, now);
    if (state.status !== 'running' || state.active !== player || !state.choices || ![0, 1].includes(choice)) return state;
    const correct = state.choices[state.index][choice] === state.order[state.index];
    return transition(state, correct ? 'correct' : 'pass', now);
  }

  const game = { cards, durations, makeRound, remainingAt, settle, transition, answerChoice };
  if (typeof module !== 'undefined') module.exports = game;
  else root.DuelGame = game;
})(globalThis);
