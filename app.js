'use strict';

const $ = id => document.getElementById(id);
const game = window.DuelGame;
const params = new URLSearchParams(location.search);
const fragment = new URLSearchParams(location.hash.slice(1));
const onlineInvite = fragment.get('duel') ?? params.get('join');
const role = params.get('view');
const isHost = role === 'host';
const room = (params.get('room') || '').toUpperCase();
const hostKey = fragment.get('key');
const roomPattern = /^[A-F0-9]{6}$/;
const storageKey = code => `whos-better-room-${code}`;
const buttons = [...document.querySelectorAll('[data-action]')];
const setupForm = $('create-room');
const themeSelect = $('theme-select');
const themeArrows = [...document.querySelectorAll('button[data-theme-step]')];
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
let loadedCard;
let onlineRoom;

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
  const now = Date.now() + clockOffset;
  if (state.status === 'countdown') {
    const seconds = Math.ceil((state.deadline - now) / 1000);
    const digit = String(Math.max(1, Math.min(game.countdownSeconds, seconds)));
    const countdown = $('round-countdown');
    if (countdown.textContent !== digit) countdown.textContent = digit;
  }
  const remaining = game.remainingAt(state, now);
  const message = $('last-question-message');
  const lastQuestion = state.status === 'running' && remaining[state.active] === 0;
  const text = lastQuestion ? 'Время вышло. Последний вопрос' : '';
  if (message.textContent !== text) message.textContent = text;
  timers.forEach(({ time, meter, timer }, index) => {
    if (timer.hidden) return;
    const seconds = String(Math.ceil(remaining[index] / 1000)).padStart(2, '0');
    if (time.textContent !== seconds) time.textContent = seconds;
    meter.style.transform = `scaleX(${remaining[index] / (state.seconds * 1000)})`;
  });
}

function renderChoices(choiceButtons, locked) {
  const { cards } = game.getTheme(state.theme);
  const choices = state.choices[state.index];
  choiceButtons.forEach((button, index) => {
    const choice = choices[index];
    button.inert = choice === undefined;
    if (button.inert) return;
    button.textContent = typeof choice === 'string' ? choice : cards[choice][0];
    button.disabled = locked;
    button.classList.toggle('answer-selected', state.feedback?.choice === index);
  });
}

function renderHostButtons() {
  const feedback = state.status === 'feedback' ? state.feedback : null;
  const selected = feedback ? (feedback.correct ? 'correct' : 'pass') : null;
  buttons.forEach(button => {
    button.disabled = busy || Boolean(feedback);
    button.classList.toggle('answer-selected', button.dataset.action === selected);
  });
}

function pauseAction() {
  return state?.status === 'paused' ? 'start' : 'pause';
}

function cardImagePath(theme, card) {
  const { theme: source, index } = game.cardSource(theme, card);
  const screenshots = game.cardScreenshot(theme, card);
  if (screenshots) return screenshots[0];
  const path = `${source.assets}/${game.cardFilename(source, index)}`;
  return source.cardImageVersion ? `${path}?v=${source.cardImageVersion}` : path;
}

function preloadCard(theme, card) {
  const image = new Image();
  image.referrerPolicy = 'no-referrer';
  image.src = cardImagePath(theme, card);
}

function showMaskedAlbumCover(art, url, regions) {
  const frame = document.createElement('div');
  frame.className = 'masked-album-cover';
  frame.hidden = true;
  const image = new Image();
  image.alt = '';
  frame.append(image);
  for (const [left, top, width, height] of regions) {
    const mask = document.createElement('span');
    mask.className = 'artist-name-blur';
    mask.style.left = left + '%';
    mask.style.top = top + '%';
    mask.style.width = width + '%';
    mask.style.height = height + '%';
    frame.append(mask);
  }
  image.addEventListener('load', () => {
    frame.style.setProperty('--album-aspect', image.naturalWidth / image.naturalHeight);
    frame.hidden = false;
  }, { once: true });
  art.append(frame);
  image.src = url;
}

function showCardImage(theme, card, url) {
  const arena = $('arena');
  const art = $('question-art');
  const sources = game.cardScreenshot(theme, card);
  const { theme: source, index } = game.cardSource(theme, card);
  const artistMasks = source.artistNameMasks?.[source.cards[index][1]];
  art.dataset.theme = source.id;
  art.style.backgroundImage = sources || artistMasks ? '' : `url('${url}')`;
  art.replaceChildren();
  const imageLabel = source.id === 'capitals' ? source.cards[index][1] : 'Изображение на карточке';
  art.setAttribute('aria-label', imageLabel);
  arena.classList.toggle('is-loading-screenshot', Boolean(sources));
  if (artistMasks) showMaskedAlbumCover(art, url, artistMasks);
  if (!sources) return;

  const status = document.createElement('p');
  status.className = 'card-image-status';
  status.textContent = 'Загружаем кадр…';
  art.setAttribute('aria-label', status.textContent);
  art.append(status);

  function loadScreenshot(index) {
    // A fresh element prevents the browser from displaying the previous image while this one loads.
    const screenshot = new Image();
    screenshot.alt = 'Кадр из игры';
    screenshot.referrerPolicy = 'no-referrer';
    const timeout = setTimeout(tryBackup, 4000);

    function finishRequest() {
      clearTimeout(timeout);
      screenshot.onload = null;
      screenshot.onerror = null;
      return status.parentNode === art;
    }

    function tryBackup() {
      if (!finishRequest()) return;
      screenshot.removeAttribute('src');
      if (index + 1 < sources.length) {
        loadScreenshot(index + 1);
      } else {
        status.textContent = 'Кадр не загрузился';
        art.setAttribute('aria-label', status.textContent);
        arena.classList.remove('is-loading-screenshot');
      }
    }

    screenshot.onload = () => {
      if (!finishRequest()) return;
      art.replaceChildren(screenshot);
      art.setAttribute('aria-label', 'Изображение на карточке');
      arena.classList.remove('is-loading-screenshot');
    };
    screenshot.onerror = tryBackup;
    screenshot.src = sources[index];
  }

  loadScreenshot(0);
}

function cardQuestion(theme, card) {
  return game.cardSource(theme, card)?.theme.question ?? 'Кто на кадре?';
}

function render(next) {
  if (state?.version === next.version) return;
  const wasCountingDown = state?.status === 'countdown';
  state = next;
  const running = state.status === 'running';
  const feedback = state.status === 'feedback' ? state.feedback : null;
  const showingCard = running || Boolean(feedback);
  const ready = state.status === 'ready';
  const countingDown = state.status === 'countdown';
  const paused = state.status === 'paused';
  const finished = state.status === 'finished';
  const solo = state.mode === 'solo';
  const activeName = state.names[state.active];
  const card = state.order[state.index];
  const theme = game.getTheme(state.theme);
  const image = card === undefined ? null : cardImagePath(theme, card);
  const mode = solo ? 'Соло' : state.mode === 'online' ? 'Дуэль по ссылке' : 'Дуэль с ведущим';
  const title = theme === game.mixedTheme && state.excludeFootball ? 'Микс без футбола' : theme.title;
  $('arena-title').textContent = `${mode} — ${title}`;
  $('arena').dataset.themeSelection = state.themeSelection ?? state.theme;
  if (feedback) $('arena').dataset.answerResult = feedback.correct ? 'correct' : 'incorrect';
  else delete $('arena').dataset.answerResult;
  $('feedback-announcement').textContent = feedback ? (feedback.correct ? 'Верно' : 'Неверно') : '';

  timers.forEach(({ name, status, timer }, index) => {
    timer.hidden = index >= state.names.length;
    if (timer.hidden) return;
    name.textContent = state.names[index];
    const active = !finished && !countingDown && state.active === index;
    timer.classList.toggle('active', active);
    timer.classList.toggle('answer-flash', active && Boolean(feedback));
    status.textContent = solo || finished || countingDown ? '' : active ? 'Ход игрока' : 'Ожидает хода';
  });

  const showImage = image !== null && (showingCard || (paused && !game.awaitingFirstCard(state)));
  $('question').classList.toggle('has-image', showImage);
  $('question').classList.toggle('is-countdown', countingDown);
  $('question').classList.toggle('is-paused', paused);
  $('question').classList.toggle('is-finished', finished);
  $('question-art').hidden = !showImage;
  const cardPrompt = $('card-prompt');
  cardPrompt.hidden = role !== 'screen' || !showImage || !showingCard;
  if (!cardPrompt.hidden) {
    cardPrompt.dataset.player = state.active + 1;
    $('card-prompt-text').textContent = cardQuestion(theme, card);
  }
  if (showImage && image !== loadedCard) {
    showCardImage(theme, card, image);
    loadedCard = image;
  }
  const beforeRound = game.awaitingFirstCard(state);
  if (!finished && image && (!beforeRound || state.themeSelection !== game.randomTheme.id)) {
    if (beforeRound) preloadCard(theme, card);
    const nextCard = state.order[state.index + 1];
    if (nextCard !== undefined) preloadCard(theme, nextCard);
  }
  $('question-copy').hidden = showingCard || countingDown;
  $('countdown-display').hidden = !countingDown;
  const countdownTheme = $('countdown-theme');
  countdownTheme.hidden = !countingDown || role !== 'screen' || theme === game.randomTheme;
  if (!countdownTheme.hidden) countdownTheme.textContent = title;
  $('round-results').hidden = !finished;

  if (ready) {
    $('round-status').textContent = 'ГОТОВНОСТЬ';
    $('round-title').textContent = theme === game.randomTheme ? 'Тема откроется с началом раунда' : (theme.question ?? 'Угадай по кадру');
    $('round-description').textContent = solo ? 'Выберите правильный ответ.' : `Первым отвечает ${activeName}. Ждём ведущего.`;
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
    const equalCorrect = state.correct[0] === state.correct[1];
    const penalty = state.mode === 'online' ? 'неверных ответов' : 'пропусков';
    $('round-description').textContent = equalCorrect && state.winner !== null ?
      `При равном счёте победил игрок с меньшим числом ${penalty}.` : '';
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
    if (showingCard) $('solo-question-title').textContent = cardQuestion(theme, card);
    renderSoloControls({ showingCard, running, ready, paused, countingDown, finished });
    if (wasCountingDown && running) soloChoices[0].focus({ preventScroll: true });
  } else if (isHost && state.mode !== 'online') {
    $('host-prompt').inert = !showingCard;
    $('answer-main').textContent = showingCard ? theme.cards[card][0] : '';
    $('answer-alias').textContent = showingCard ? theme.cards[card][1] : '';
    $('host-note').textContent = ready ? 'Подключите общий экран и начните дуэль.' : '';
    $('host-note').hidden = !$('host-note').textContent;
    const start = buttons.find(button => button.dataset.action === 'start');
    start.hidden = !ready && !paused;
    start.textContent = paused ? 'Продолжить' : 'Начать дуэль';
    $('host-round-controls').hidden = !showingCard && !paused && !countingDown;
    buttons.find(button => button.dataset.action === 'pause').setAttribute('aria-pressed', paused);
    buttons.find(button => button.dataset.action === 'rematch').hidden = !finished;
    renderHostButtons();
  }
  renderClock();
}

function renderSoloControls({ showingCard, running, ready, paused, countingDown, finished }) {
  $('solo-prompt').inert = !showingCard;
  $('solo-start').hidden = !ready && !paused;
  $('solo-start').textContent = paused ? 'Продолжить' : 'Начать раунд';
  $('solo-round-controls').hidden = !showingCard && !paused && !countingDown;
  $('solo-pause').setAttribute('aria-pressed', paused);
  $('solo-pause').disabled = !running && !paused && !countingDown;
  $('solo-finish').disabled = !running && !paused && !countingDown;
  $('solo-replay').hidden = !finished;
  if (showingCard) renderChoices(soloChoices, !running);
}

function openSolo(seconds, theme, excludeFootball) {
  $('lobby').hidden = true;
  $('arena').hidden = false;
  $('host-panel').hidden = true;
  $('solo-panel').hidden = false;
  document.body.classList.add('solo-mode');

  const round = game.makeRound({ seconds, mode: 'solo', theme, excludeFootball });
  render(game.transition(round, 'start', Date.now()));
  setInterval(() => {
    render(game.settle(state, Date.now()));
    renderClock();
  }, 50);
}

soloChoices.forEach((button, index) => {
  button.addEventListener('click', () => {
    if (state?.status !== 'running') return;
    render(game.answerChoice(state, 0, index, Date.now()));
  });
});

$('solo-pause').addEventListener('click', () => {
  render(game.transition(state, pauseAction(), Date.now()));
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
});

function renderOnline(view) {
  const connected = view.phase === 'connected';
  if (view.state && (connected || view.player === 0)) {
    clockOffset = view.offset;
    render(view.state);
  } else if (state.status === 'countdown') {
    render({ ...state, version: -2, status: 'ready', deadline: null });
  } else if (state.status === 'running' || state.status === 'feedback') {
    render({ ...state, version: -2, status: 'paused', remaining: game.remainingAt(state, Date.now() + clockOffset) });
  }

  const running = connected && state.status === 'running';
  const showingCard = running || (connected && state.status === 'feedback');
  const countingDown = connected && state.status === 'countdown';
  const yourTurn = state.active === view.player;
  const ready = state.status === 'ready';
  const paused = state.status === 'paused';
  const finished = state.status === 'finished';
  if (ready) {
    $('round-title').textContent = connected ? 'Игроки на месте' : view.player === 0 ? 'Ждём соперника' : 'Подключение к дуэли';
    const starter = connected ? `Первым отвечает ${state.names[state.active]}.` : '';
    $('round-description').textContent = state.theme === game.randomTheme.id ?
      `${starter} ${game.randomTheme.subtitle}`.trim() : starter;
  }
  const question = cardQuestion(game.getTheme(state.theme), showingCard || paused ? state.order[state.index] : undefined);
  $('online-title').textContent = showingCard || countingDown || paused ?
    (yourTurn ? question : 'Ход соперника') : 'Дуэль по ссылке';
  const status = view.message || (
    view.phase === 'connecting' ? 'Подключаемся к сервису…' :
    view.phase === 'waiting' ? 'Отправьте ссылку другу и оставьте эту вкладку открытой.' :
    connected && view.player === 1 && (ready || paused) ? 'Друг запустит дуэль.' : ''
  );
  setMessage('online-status', status);
  $('online-invite').hidden = view.player !== 0 || view.phase !== 'waiting';
  const answers = $('online-choices');
  answers.hidden = !(showingCard || countingDown || paused);
  answers.inert = !showingCard || !yourTurn;
  $('online-start').hidden = view.player !== 0 || !connected || !(ready || paused);
  $('online-start').textContent = paused ? 'Продолжить' : 'Начать дуэль';
  $('online-finish').hidden = !connected || !(showingCard || paused || countingDown);
  $('online-finish').disabled = view.pending || !(running || paused || countingDown);
  $('online-replay').hidden = view.player !== 0 || !connected || !finished;
  $('online-leave').hidden = finished;
  $('online-retry').hidden = view.phase !== 'error';
  if (showingCard && yourTurn) renderChoices(onlineChoices, !running || view.pending);

  if (!$('online-invite').hidden) {
    const url = new URL('index.html', location.href);
    const invite = new URLSearchParams({ duel: view.id, theme: state.themeSelection ?? state.theme });
    if (state.excludeFootball) invite.set('excludeFootball', '1');
    url.hash = invite;
    $('online-link').value = url.href;
  }
}

function openOnline({ name, seconds, theme, excludeFootball }) {
  $('lobby').hidden = true;
  $('arena').hidden = false;
  $('host-panel').hidden = true;
  $('online-panel').hidden = false;
  document.body.classList.add('online-mode');

  const names = onlineInvite ? ['Друг', name] : [name, 'Соперник'];
  render(game.makeRound({ names, seconds, mode: 'online', version: -1, theme, excludeFootball }));
  onlineRoom = window.DuelOnline.create({ invite: onlineInvite, name, seconds, theme, excludeFootball, onChange: renderOnline });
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
    const headers = isHost && hostKey ? { Authorization: `Bearer ${hostKey}` } : undefined;
    const reply = await request(`/api/rooms/${room}`, { headers });
    clockOffset = reply.now - Date.now();
    return reply.state;
  }
  const record = readLocal(room);
  if (!record) throw new Error('Комната не найдена в этом браузере.');
  const next = game.settle(record.state, Date.now());
  if (next !== record.state) saveLocal(room, { ...record, state: next });
  return isHost && record.key === hostKey ? next : game.screenRound(next);
}

async function act(action, server) {
  if (!state || busy || state.status === 'feedback') return;
  busy = true;
  renderHostButtons();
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
      const now = Date.now();
      const current = game.settle(record.state, now);
      const next = current.version === state.version ? game.transition(current, action, now) : current;
      saveLocal(room, { ...record, state: next });
      render(next);
    }
    setMessage('connection', '');
  } catch (error) {
    setMessage('connection', error.message);
  } finally {
    busy = false;
    renderHostButtons();
  }
}

function selectedTheme() {
  if (onlineInvite !== null) return game.getTheme(fragment.get('theme'));
  if (themeSelect.value === game.randomTheme.id && $('mix-themes').checked) return game.mixedTheme;
  return game.getTheme(themeSelect.value);
}

function footballExcluded() {
  if (onlineInvite !== null) return fragment.get('excludeFootball') === '1';
  return themeSelect.value === game.randomTheme.id && $('exclude-football').checked;
}

function updateLobbyTheme() {
  const theme = selectedTheme();
  const filtered = footballExcluded();
  $('cover-title').textContent = filtered && theme === game.mixedTheme ? 'Микс' : theme.title;
  $('cover-subtitle').textContent = filtered && theme === game.mixedTheme ?
    'Карточки всех тем, кроме футбола.' : filtered && theme === game.randomTheme ?
      'Случайная тема без футбола. Откроется в начале раунда.' : theme.subtitle;
  const difficulty = $('theme-difficulty');
  difficulty.hidden = !theme.difficulty;
  difficulty.textContent = theme.difficulty ? `Уровень: ${theme.difficulty}` : '';
  $('theme-cover').dataset.theme = theme === game.mixedTheme ? game.randomTheme.id : theme.id;
  const hideOptions = onlineInvite !== null || themeSelect.value !== game.randomTheme.id;
  $('mix-theme-option').hidden = hideOptions;
  $('exclude-football-option').hidden = hideOptions;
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
    'Создайте комнату и пригласите друга по ссылке.' : solo ? 'Выберите один из трёх вариантов ответа.' :
    'Два игрока отвечают вслух. Ведущий сверяет ответы.';
  $('time-label').textContent = solo ? 'Время на раунд' : 'Время на игрока';
  $('create-submit').textContent = joining ? 'Присоединиться' : online ? 'Создать комнату' : solo ? 'Начать соло' : 'Подготовить дуэль';
  $('rule-correct').textContent = solo ? 'Если отвечаешь правильно — открывается следующая карточка.' :
    'Если отвечаешь правильно — ход переходит сопернику.';
  $('rule-time').textContent = solo ? 'В конце раунда увидишь число верных ответов.' :
    'Больше верных — победа. При равенстве — меньше ошибок.';
  if (joining && !window.DuelOnline.roomPattern.test(onlineInvite)) {
    setMessage('create-error', 'Ссылка недействительна. Попросите друга прислать новую.');
    $('create-submit').disabled = true;
  }
}

const { paintings, marvel, ...otherThemes } = game.themes;
const concreteThemes = [paintings, ...Object.values(otherThemes), marvel];
themeSelect.replaceChildren(...[game.randomTheme, ...concreteThemes].map(({ id, title }) => new Option(title, id)));
if (onlineInvite === null && role !== 'host' && role !== 'screen') {
  themeSelect.value = concreteThemes[Math.floor(Math.random() * concreteThemes.length)].id;
}
$('theme-field').hidden = onlineInvite !== null;
themeSelect.addEventListener('change', updateLobbyTheme);
$('mix-themes').addEventListener('change', updateLobbyTheme);
$('exclude-football').addEventListener('change', updateLobbyTheme);
themeArrows.forEach(arrow => {
  arrow.hidden = onlineInvite !== null || themeSelect.length < 2;
  arrow.addEventListener('click', () => {
    const length = themeSelect.length;
    const step = Number(arrow.dataset.themeStep);
    themeSelect.selectedIndex = (themeSelect.selectedIndex + step + length) % length;
    updateLobbyTheme();
  });
});
updateLobbyTheme();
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
  const theme = selectedTheme().id;
  const excludeFootball = footballExcluded();
  if (onlineInvite !== null || values.get('mode') === 'online') {
    if (onlineInvite === null || window.DuelOnline.roomPattern.test(onlineInvite)) {
      openOnline({ name: String(values.get('one') ?? ''), seconds, theme, excludeFootball });
    }
    return;
  }
  if (values.get('mode') === 'solo') {
    openSolo(seconds, theme, excludeFootball);
    return;
  }
  const options = { names: [values.get('one'), values.get('two')], seconds, theme, excludeFootball };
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
    buttons.forEach(button => button.addEventListener('click', () => {
      const action = button.dataset.action;
      act(action === 'pause' ? pauseAction() : action, server);
    }));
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
    const playing = ['countdown', 'running', 'feedback'].includes(state.status);
    setTimeout(refresh, playing ? 75 : 230);
  };
  refresh();
  setInterval(() => {
    if (state.status === 'feedback') render(game.settle(state, Date.now() + clockOffset));
    renderClock();
  }, 50);
}

openRoom();
