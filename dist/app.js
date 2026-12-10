'use strict';

const $ = id => document.getElementById(id);
const game = window.DuelGame;
const params = new URLSearchParams(location.search);
const onlineInvite = new URLSearchParams(location.hash.slice(1)).get('duel') ?? params.get('join');
const role = params.get('view');
const isHost = role === 'host';
const room = (params.get('room') || '').toUpperCase();
const hostKey = new URLSearchParams(location.hash.slice(1)).get('key');
const roomPattern = /^[A-F0-9]{6}$/;
const storageKey = code => `whos-better-room-${code}`;
const buttons = [...document.querySelectorAll('[data-action]')];
const setupForm = $('create-room');
const soloChoices = [...$('solo-choices').querySelectorAll('button')];
const onlineChoices = [...$('online-choices').querySelectorAll('button')];
const timers = [$('timer-one'), $('timer-two')].map(timer => ({
  name: timer.querySelector('.player'),
  time: timer.querySelector('.time'),
  status: timer.querySelector('.timer-status'),
  meter: timer.querySelector('.meter div'),
  timer,
}));

let state;
let busy = false;
let clockOffset = 0;
let lastSync = Date.now();
let loadedCard = -1;
let onlineRoom;
let feedbackTimeout;

async function request(path, options) {
  const response = await fetch(path, { cache: 'no-store', ...options });
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Сервер комнаты недоступен.');
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Ошибка соединения.');
  return data;
}

const config = location.protocol === 'file:'
  ? Promise.resolve(null)
  : request('/api/health', { signal: AbortSignal.timeout(1800) }).catch(() => null);

function prepareUrl(view, code, key) {
  const url = new URL('index.html', location.href);
  url.searchParams.set('view', view);
  url.searchParams.set('room', code);
  if (key) url.hash = new URLSearchParams({ key });
  return url;
}

function readLocal(code) {
  return JSON.parse(localStorage.getItem(storageKey(code)));
}

function saveLocal(code, record) {
  localStorage.setItem(storageKey(code), JSON.stringify(record));
}

function setMessage(id, message) {
  const element = $(id);
  element.textContent = message;
  element.hidden = !message;
}

async function copyLink(input, button) {
  input.select();
  try {
    if (navigator.clipboard) await navigator.clipboard.writeText(input.value);
    else if (!document.execCommand('copy')) throw new Error();
    button.textContent = 'Ссылка скопирована';
  } catch {
    button.textContent = 'Скопируйте выделенную ссылку';
  }
}

function createLocal(options) {
  const bytes = crypto.getRandomValues(new Uint8Array(19));
  const hex = [...bytes].map(byte => byte.toString(16).padStart(2, '0')).join('');
  const code = hex.slice(0, 6).toUpperCase();
  const key = hex.slice(6);
  saveLocal(code, { key, state: game.makeRound(options) });
  return { code, key };
}

function renderClock() {
  if (!state) return;
  const remaining = game.remainingAt(state, Date.now() + clockOffset);
  timers.forEach(({ time, meter, timer }, index) => {
    if (timer.hidden) return;
    const seconds = String(Math.ceil(remaining[index] / 1000)).padStart(2, '0');
    if (time.textContent !== seconds) time.textContent = seconds;
    meter.style.transform = `scaleX(${remaining[index] / (state.seconds * 1000)})`;
  });
}

function clearAnswerFeedback() {
  clearTimeout(feedbackTimeout);
  feedbackTimeout = undefined;
  delete $('arena').dataset.answerResult;
  timers.forEach(({ timer }) => timer.classList.remove('answer-flash'));
  $('answer-message').textContent = '';
}

function updateAnswerFeedback(previous) {
  if (feedbackTimeout !== undefined) clearAnswerFeedback();
  if (!state.choices || previous?.status !== 'running' || state.roundVersion !== previous.roundVersion ||
    state.version !== previous.version + 1) return;

  const player = previous.active;
  const correct = state.correct[player] > previous.correct[player];
  const incorrect = state.incorrect[player] > previous.incorrect[player];
  if (!correct && !incorrect) return;

  $('arena').dataset.answerResult = correct ? 'correct' : 'incorrect';
  timers[player].timer.classList.add('answer-flash');
  if (state.status === 'running') $('answer-message').textContent = correct ? 'Верно' : 'Неверно · −3 с';
  feedbackTimeout = setTimeout(clearAnswerFeedback, 1000);
}

function render(next) {
  if (state?.version === next.version) return;
  const previous = state;
  state = next;
  const running = state.status === 'running';
  const ready = state.status === 'ready';
  const paused = state.status === 'paused';
  const finished = state.status === 'finished';
  const solo = state.mode === 'solo';
  const activeName = state.names[state.active];
  const card = state.order[state.index];

  timers.forEach(({ name, status, timer }, index) => {
    timer.hidden = index >= state.names.length;
    if (timer.hidden) return;
    name.textContent = state.names[index];
    const active = !finished && state.active === index;
    timer.classList.toggle('active', active);
    status.textContent = solo || finished ? '' : active ? 'Ход игрока' : 'Ожидает хода';
  });

  const showImage = running || paused;
  $('question').classList.toggle('has-image', showImage);
  $('question').classList.toggle('is-paused', paused);
  $('question').classList.toggle('is-finished', finished);
  $('question-art').hidden = !showImage;
  if (showImage && card !== loadedCard) {
    $('question-art').style.backgroundImage = `url('assets/card-${card + 1}.jpg')`;
    loadedCard = card;
  }
  if (ready) new Image().src = `assets/card-${card + 1}.jpg`;
  if (!finished) {
    const nextCard = state.order[state.index + 1];
    if (nextCard !== undefined) new Image().src = `assets/card-${nextCard + 1}.jpg`;
  }
  $('question-copy').hidden = running;
  $('round-results').hidden = !finished;
  $('card-counter').textContent = running ? `${state.index + 1} / ${state.order.length}` : '';

  if (ready) {
    $('round-status').textContent = 'ГОТОВНОСТЬ';
    $('round-title').textContent = 'Угадайте персонажа';
    $('round-description').textContent = solo ? 'Выберите один из двух ответов.' : `Первым отвечает ${activeName}. Ждём ведущего.`;
  }
  if (paused) {
    $('round-status').textContent = solo ? 'ТАЙМЕР ОСТАНОВЛЕН' : 'ТАЙМЕРЫ ОСТАНОВЛЕНЫ';
    $('round-title').textContent = 'Пауза';
    $('round-description').textContent = solo ? '' : `Следующий ответ за игроком «${activeName}».`;
  }
  if (finished) {
    $('round-status').textContent = state.reason === 'time' ? 'ВРЕМЯ ВЫШЛО' :
      state.reason === 'deck' ? 'КАРТОЧКИ ЗАКОНЧИЛИСЬ' : '';
    $('round-title').textContent = solo || state.reason === 'manual' ? 'Раунд завершён' :
      state.winner === null ? 'Ничья' : `Победа — ${state.names[state.winner]}!`;
    $('round-description').textContent = !solo && state.reason === 'deck' ? 'Результат определило оставшееся время.' : '';
    $('results-name').textContent = solo ? 'Режим' : 'Игрок';
    $('results-incorrect').textContent = solo || state.mode === 'online' ? 'Неверно' : 'Пропуски';
    $('results-players').replaceChildren(...state.names.map((name, index) => {
      const row = document.createElement('tr');
      const label = document.createElement('th');
      label.scope = 'row';
      label.textContent = solo ? 'Соло' : name;
      row.append(label);
      row.insertCell().textContent = state.correct[index];
      row.insertCell().textContent = state.incorrect?.[index] ?? '—';
      return row;
    }));
    $('round-title').focus();
  }

  if (solo) {
    renderSoloControls({ running, ready, paused, finished });
  } else if (isHost && state.mode !== 'online') {
    $('answer').hidden = ready || finished;
    $('answer-main').textContent = ready || finished ? '' : game.cards[card][0];
    $('answer-alias').textContent = ready || finished ? '' : game.cards[card][1];
    $('host-note').textContent = ready ? 'Подключите общий экран и начните дуэль.' :
      paused ? 'Нажмите «Продолжить», когда игроки будут готовы.' : '';
    $('host-note').hidden = !$('host-note').textContent;
    const start = buttons.find(button => button.dataset.action === 'start');
    start.hidden = !ready && !paused;
    start.textContent = paused ? 'Продолжить' : 'Начать дуэль';
    $('judge-actions').hidden = !running;
    buttons.find(button => button.dataset.action === 'finish').hidden = !running && !paused;
    buttons.find(button => button.dataset.action === 'rematch').hidden = !finished;
  }
  renderClock();
  updateAnswerFeedback(previous);
}

function renderSoloControls({ running, ready, paused, finished }) {
  $('solo-title').hidden = !running;
  $('solo-choices').hidden = !running;
  $('solo-start').hidden = !ready && !paused;
  $('solo-start').textContent = paused ? 'Продолжить' : 'Начать раунд';
  $('solo-pause').hidden = !running;
  $('solo-finish').hidden = !running && !paused;
  $('solo-replay').hidden = !finished;
  if (running) {
    state.choices[state.index].forEach((choice, index) => {
      soloChoices[index].textContent = game.cards[choice][0];
    });
  }
}

function openSolo(seconds) {
  $('lobby').hidden = true;
  $('arena').hidden = false;
  $('host-panel').hidden = true;
  $('solo-panel').hidden = false;
  $('arena-label').textContent = 'СОЛО';
  document.body.classList.add('solo-mode');

  const round = game.makeRound({ seconds, mode: 'solo' });
  render(game.transition(round, 'start', Date.now()));
  soloChoices[0].focus({ preventScroll: true });
  setInterval(() => {
    render(game.settle(state, Date.now()));
    renderClock();
  }, 60);
}

soloChoices.forEach((button, index) => {
  button.addEventListener('click', () => {
    if (state?.status !== 'running') return;
    render(game.answerChoice(state, 0, index, Date.now()));
  });
});

$('solo-pause').addEventListener('click', () => {
  render(game.transition(state, 'pause', Date.now()));
  $('solo-start').focus({ preventScroll: true });
});
$('solo-start').addEventListener('click', () => {
  render(game.transition(state, 'start', Date.now()));
  soloChoices[0].focus({ preventScroll: true });
});
$('solo-finish').addEventListener('click', () => {
  render(game.transition(state, 'finish', Date.now()));
});
$('solo-replay').addEventListener('click', () => {
  const now = Date.now();
  const round = game.transition(state, 'rematch', now);
  render(game.transition(round, 'start', now));
  soloChoices[0].focus({ preventScroll: true });
});

function renderOnline(view) {
  const connected = view.phase === 'connected';
  if (view.state && (connected || view.player === 0)) {
    clockOffset = view.offset;
    render(view.state);
  } else if (state.status === 'running') {
    render({ ...state, version: -2, status: 'paused', remaining: game.remainingAt(state, Date.now() + clockOffset) });
  }

  const running = connected && state.status === 'running';
  const yourTurn = running && state.active === view.player;
  const ready = state.status === 'ready';
  const paused = state.status === 'paused';
  const finished = state.status === 'finished';
  if (ready) {
    $('round-title').textContent = connected ? 'Игроки на месте' : view.player === 0 ? 'Ждём соперника' : 'Подключение к дуэли';
    $('round-description').textContent = connected ? `Первым отвечает ${state.names[state.active]}.` : '';
  }
  $('online-title').textContent = yourTurn ? 'Кто на кадре?' : running ? 'Ход соперника' : 'Дуэль по ссылке';
  const status = view.message || (
    view.phase === 'connecting' ? 'Подключаемся к сервису…' :
    view.phase === 'waiting' ? 'Отправьте ссылку другу и оставьте эту вкладку открытой.' :
    connected && view.player === 1 && (ready || paused) ? 'Друг запустит дуэль.' : ''
  );
  setMessage('online-status', status);
  $('online-invite').hidden = view.player !== 0 || view.phase !== 'waiting';
  $('online-choices').hidden = !yourTurn;
  $('online-start').hidden = view.player !== 0 || !connected || !(ready || paused);
  $('online-start').textContent = paused ? 'Продолжить' : 'Начать дуэль';
  $('online-finish').hidden = !connected || !(running || paused);
  $('online-finish').disabled = view.pending;
  $('online-replay').hidden = view.player !== 0 || !connected || !finished;
  $('online-leave').hidden = finished;
  $('online-retry').hidden = view.phase !== 'error';
  if (yourTurn) {
    state.choices[state.index].forEach((choice, index) => {
      onlineChoices[index].textContent = game.cards[choice][0];
      onlineChoices[index].disabled = view.pending;
    });
  }

  if (!$('online-invite').hidden) {
    const url = location.protocol === 'https:' ? new URL('index.html', location.href) : new URL('https://proddiii.github.io/WhosBetter/');
    url.hash = new URLSearchParams({ duel: view.id });
    $('online-link').value = url.href;
  }
}

function openOnline({ name, seconds }) {
  $('lobby').hidden = true;
  $('arena').hidden = false;
  $('host-panel').hidden = true;
  $('online-panel').hidden = false;
  $('arena-label').textContent = 'ДУЭЛЬ ПО ССЫЛКЕ';
  document.body.classList.add('online-mode');

  const names = onlineInvite ? ['Друг', name] : [name, 'Соперник'];
  render(game.makeRound({ names, seconds, mode: 'online', version: -1 }));
  onlineRoom = window.DuelOnline.create({ invite: onlineInvite, name, seconds, onChange: renderOnline });
  onlineRoom.retry();
  setInterval(renderClock, 60);
}

onlineChoices.forEach((button, index) => {
  button.addEventListener('click', () => onlineRoom.choose(index));
});
$('online-start').addEventListener('click', () => onlineRoom.control('start'));
$('online-finish').addEventListener('click', () => onlineRoom.control('finish'));
$('online-replay').addEventListener('click', () => onlineRoom.control('rematch'));
$('online-retry').addEventListener('click', () => onlineRoom.retry());
$('online-copy').addEventListener('click', () => copyLink($('online-link'), $('online-copy')));

async function captureRoom(server) {
  if (server) {
    const reply = await request(`/api/rooms/${room}`);
    clockOffset = reply.now - Date.now();
    return reply.state;
  }
  const record = readLocal(room);
  if (!record) throw new Error('Комната не найдена в этом браузере.');
  const next = game.settle(record.state, Date.now());
  if (next !== record.state) saveLocal(room, { ...record, state: next });
  return next;
}

async function act(action, server) {
  if (!state || busy) return;
  busy = true;
  buttons.forEach(button => { button.disabled = true; });
  try {
    if (server) {
      const reply = await request(`/api/rooms/${room}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${hostKey}` },
        body: JSON.stringify({ action, version: state.version }),
      });
      clockOffset = reply.now - Date.now();
      render(reply.state);
    } else {
      const record = readLocal(room);
      if (record.key !== hostKey) throw new Error('Откройте пульт ведущего по его ссылке.');
      const next = record.state.version === state.version ? game.transition(record.state, action, Date.now()) : record.state;
      saveLocal(room, { ...record, state: next });
      render(next);
    }
    setMessage('connection', '');
  } catch (error) {
    setMessage('connection', error.message);
  } finally {
    busy = false;
    buttons.forEach(button => { button.disabled = false; });
  }
}

function updateLobbyMode() {
  const joining = onlineInvite !== null;
  const mode = setupForm.elements.mode.value;
  const solo = mode === 'solo' && !joining;
  const online = mode === 'online' || joining;
  $('player-fields').hidden = solo;
  $('name-two').hidden = online;
  $('name-two').labels[0].hidden = online;
  $('name-one').labels[0].textContent = online ? 'Ваше имя' : 'Игрок 1';
  $('mode-field').hidden = joining;
  $('time-field').hidden = joining;
  $('setup-title').textContent = joining ? 'Войти в дуэль' : 'Новая игра';
  $('screen-toggle').hidden = solo || online;
  $('mode-description').textContent = joining ? 'Введите имя и присоединитесь к другу.' : online ?
    'Создайте комнату и пригласите друга по ссылке.' : solo ? 'Угадайте персонажа из двух вариантов.' :
    'Два игрока отвечают вслух. Ведущий сверяет ответы.';
  $('time-label').textContent = solo ? 'Время на раунд' : 'Время на игрока';
  $('create-submit').textContent = joining ? 'Присоединиться' : online ? 'Создать комнату' : solo ? 'Начать соло' : 'Подготовить дуэль';
  $('rule-correct').textContent = solo ? 'Появляется следующая карточка.' : 'Ход переходит сопернику.';
  $('rule-penalty-title').textContent = solo || online ? 'Неверно' : 'Пропуск';
  $('rule-penalty').textContent = solo || online ? 'Новая карточка и штраф 3 секунды.' : 'Новая карточка, тот же ход.';
  $('rule-time').textContent = solo ? 'Игра покажет число верных ответов.' : 'Побеждает другой игрок.';
  if (joining && !window.DuelOnline.roomPattern.test(onlineInvite)) {
    setMessage('create-error', 'Ссылка недействительна. Попросите друга прислать новую.');
    $('create-submit').disabled = true;
  }
}

setupForm.addEventListener('change', event => {
  if (event.target.name === 'mode') updateLobbyMode();
});
updateLobbyMode();

$('screen-toggle').addEventListener('click', () => $('join-dialog').showModal());
setupForm.addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = event.submitter || form.querySelector('button');
  const values = new FormData(form);
  const seconds = Number(values.get('seconds'));
  if (onlineInvite !== null || values.get('mode') === 'online') {
    if (onlineInvite === null || window.DuelOnline.roomPattern.test(onlineInvite)) {
      openOnline({ name: String(values.get('one') ?? ''), seconds });
    }
    return;
  }
  if (values.get('mode') === 'solo') {
    openSolo(seconds);
    return;
  }
  const options = { names: [values.get('one'), values.get('two')], seconds };
  submit.disabled = true;
  setMessage('create-error', '');
  try {
    const server = await config;
    const result = server ? await request('/api/rooms', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(options),
    }) : createLocal(options);
    location.assign(prepareUrl('host', result.code, result.key));
  } catch (error) {
    setMessage('create-error', error.message);
    submit.disabled = false;
  }
});

$('join-room').addEventListener('submit', async event => {
  event.preventDefault();
  const code = $('join-code').value.trim().toUpperCase();
  try {
    if (!roomPattern.test(code)) throw new Error('Введите шестизначный код комнаты.');
    if (await config) await request(`/api/rooms/${code}`);
    else if (!readLocal(code)) throw new Error('Комната не найдена в этом браузере.');
    location.assign(prepareUrl('screen', code));
  } catch (error) {
    setMessage('join-error', error.message);
  }
});

async function openRoom() {
  if (!roomPattern.test(room) || (role !== 'host' && role !== 'screen')) return;
  const server = await config;
  try {
    render(await captureRoom(server));
  } catch (error) {
    $('join-code').value = room;
    setMessage('join-error', error.message);
    $('join-dialog').showModal();
    return;
  }

  $('lobby').hidden = true;
  $('arena').hidden = false;
  $('room-id').textContent = `Код ${room}`;
  $('host-panel').hidden = !isHost;
  document.body.classList.add(isHost ? 'host-mode' : 'display-mode');

  if (isHost) {
    $('open-screen').href = prepareUrl('screen', room);
    buttons.forEach(button => button.addEventListener('click', () => act(button.dataset.action, server)));
    if (server?.lanOrigin) {
      const url = prepareUrl('host', room, hostKey);
      const lanOrigin = new URL(server.lanOrigin);
      url.protocol = lanOrigin.protocol;
      url.host = lanOrigin.host;
      $('phone-link').value = url.href;
      $('phone-toggle').hidden = false;
      $('phone-toggle').addEventListener('click', () => $('phone-dialog').showModal());
      $('copy-link').addEventListener('click', () => copyLink($('phone-link'), $('copy-link')));
    }
  }

  const refresh = async () => {
    if (!busy) {
      try {
        const next = await captureRoom(server);
        if (!state || next.version >= state.version) render(next);
        if (Date.now() - lastSync > 2200 && isHost) setMessage('connection', '');
        lastSync = Date.now();
      } catch {
        if (Date.now() - lastSync > 2200 && isHost) setMessage('connection', 'Связь с комнатой потеряна. Переподключаемся…');
      }
    }
    setTimeout(refresh, server ? 230 : 140);
  };
  refresh();
  setInterval(renderClock, 60);
}

openRoom();
