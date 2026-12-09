'use strict';

const $ = id => document.getElementById(id);
const game = window.DuelGame;
const params = new URLSearchParams(location.search);
const role = params.get('view');
const isHost = role === 'host';
const room = (params.get('room') || '').toUpperCase();
const hostKey = new URLSearchParams(location.hash.slice(1)).get('key');
const roomPattern = /^[A-F0-9]{6}$/;
const storageKey = code => `whos-better-room-${code}`;
const buttons = [...document.querySelectorAll('[data-action]')];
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
  timers.forEach(({ time, meter }, index) => {
    const seconds = String(Math.ceil(remaining[index] / 1000)).padStart(2, '0');
    if (time.textContent !== seconds) time.textContent = seconds;
    meter.style.transform = `scaleX(${remaining[index] / (state.seconds * 1000)})`;
  });
}

function render(next) {
  if (state?.version === next.version) return;
  state = next;
  const running = state.status === 'running';
  const ready = state.status === 'ready';
  const paused = state.status === 'paused';
  const finished = state.status === 'finished';
  const activeName = state.names[state.active];
  const card = state.order[state.index];

  timers.forEach(({ name, status, timer }, index) => {
    name.textContent = state.names[index];
    const active = !finished && state.active === index;
    timer.classList.toggle('active', active);
    status.textContent = finished ? `Верных ответов: ${state.correct[index]}` : active ? 'Ход игрока' : 'Ожидает хода';
  });

  const showImage = running || paused;
  $('question').classList.toggle('has-image', showImage);
  $('question').classList.toggle('is-paused', paused);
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
  $('card-counter').textContent = running ? `${state.index + 1} / ${state.order.length}` : '';

  if (ready) {
    $('round-status').textContent = 'ГОТОВНОСТЬ';
    $('round-title').textContent = 'Угадайте персонажа';
    $('round-description').textContent = `Первым отвечает ${activeName}. Ждём ведущего.`;
  }
  if (paused) {
    $('round-status').textContent = 'ТАЙМЕРЫ ОСТАНОВЛЕНЫ';
    $('round-title').textContent = 'Пауза';
    $('round-description').textContent = `Следующий ответ за игроком «${activeName}».`;
  }
  if (finished) {
    $('round-status').textContent = state.reason === 'time' ? 'ВРЕМЯ ВЫШЛО' : 'КАРТОЧКИ ЗАКОНЧИЛИСЬ';
    $('round-title').textContent = state.winner === null ? 'Ничья' : `Победа — ${state.names[state.winner]}!`;
    $('round-description').textContent = state.reason === 'deck' ? 'Результат определило оставшееся время.' : '';
  }

  if (isHost) {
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
    buttons.find(button => button.dataset.action === 'rematch').hidden = !finished;
    $('new-pair').hidden = !finished;
  }
  renderClock();
}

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

$('screen-toggle').addEventListener('click', () => $('join-dialog').showModal());
$('create-room').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = event.submitter || form.querySelector('button');
  const values = new FormData(form);
  const options = { names: [values.get('one'), values.get('two')], seconds: Number(values.get('seconds')) };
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
      $('copy-link').addEventListener('click', async () => {
        const input = $('phone-link');
        input.select();
        try {
          if (navigator.clipboard) await navigator.clipboard.writeText(input.value);
          else if (!document.execCommand('copy')) throw new Error();
          $('copy-link').textContent = 'Ссылка скопирована';
        } catch {
          $('copy-link').textContent = 'Скопируйте выделенную ссылку';
        }
      });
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
