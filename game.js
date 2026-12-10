(function (root) {
  'use strict';

  const cards = [
    ['Железный человек', 'Тони Старк'],
    ['Капитан Америка', 'Стив Роджерс'],
    ['Тор', 'Тор Одинсон'],
    ['Халк', 'Брюс Бэннер'],
    ['Чёрная вдова', 'Наташа Романофф'],
    ['Соколиный глаз', 'Клинт Бартон'],
    ['Чёрная пантера', 'Т’Чалла'],
    ['Человек-паук', 'Питер Паркер'],
    ['Доктор Стрэндж', 'Стивен Стрэндж'],
    ['Человек-муравей', 'Скотт Лэнг'],
    ['Алая Ведьма', 'Ванда Максимофф'],
    ['Танос', 'Безумный Титан'],
    ['Капитан Марвел', 'Кэрол Дэнверс'],
    ['Звёздный Лорд', 'Питер Квилл'],
    ['Грут', 'Groot'],
    ['Ракета', 'Енот Ракета'],
    ['Вижн', 'Vision'],
    ['Зимний солдат', 'Баки Барнс'],
    ['Локи', 'Локи Лафейсон'],
    ['Альтрон', 'Ultron'],
    ['Хела', 'Богиня смерти'],
    ['Киллмонгер', 'Эрик Стивенс / Н’Джадака'],
    ['Красный Череп', 'Иоганн Шмидт'],
    ['Мистерио', 'Квентин Бек'],
  ];
  const durations = [30, 45, 60];
  const passCost = 3000;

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
    const order = shuffle(cards.length);
    return {
      mode,
      names: solo ? ['Время раунда'] : [0, 1].map(index => String(names?.[index] ?? '').trim().slice(0, 24) || `Игрок ${index + 1}`),
      seconds: duration,
      starter,
      active: starter,
      remaining: solo ? [duration * 1000] : [duration * 1000, duration * 1000],
      correct: solo ? [0] : [0, 0],
      order,
      choices: solo || mode === 'online' ? order.map(card => {
        const distractor = (card + 1 + Math.floor(Math.random() * (cards.length - 1))) % cards.length;
        return Math.random() < .5 ? [card, distractor] : [distractor, card];
      }) : undefined,
      index: 0,
      status: 'ready',
      deadline: null,
      winner: null,
      reason: null,
      version,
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
    if (state.status !== 'running') return state;

    const remaining = remainingAt(state, now);
    if (action === 'pause') return { ...next, remaining, status: 'paused', deadline: null };
    if (action !== 'correct' && action !== 'pass') return state;

    if (action === 'pass') {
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
