(function (root) {
  'use strict';

  const game = root.DuelGame;
  const publicRelayUrl = 'wss://whosbetter-duel.mild-wrist.workers.dev';
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  const relayUrl = local ? 'ws://127.0.0.1:8787' : publicRelayUrl;
  const tokenPattern = /^[a-f0-9]{32}$/;
  const roomPattern = /^ws1-wb(?:[789]|1[0-26-9]|2[0-9]|3[015-9]|4[0-4])-([a-f0-9]{32})$/;
  const roomPrefixes = {
    capitals: 'wb38-', random: 'wb42-', mixed: 'wb43-',
    'album-covers': 'wb44-',
    actors: 'wb35-',
    paintings: 'wb29-',
    'movie-heroes': 'wb26-',
    'video-games': 'wb23-', logos: 'wb22-', films: 'wb19-', cartoons: 'wb18-',
  };
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  function hex(bytes) {
    return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  function token() {
    return hex(crypto.getRandomValues(new Uint8Array(16)));
  }

  function guestToken(room) {
    const key = 'whos-better-online-' + room;
    const value = token();
    try {
      const existing = sessionStorage.getItem(key);
      if (tokenPattern.test(existing)) return existing;
      sessionStorage.setItem(key, value);
    } catch {
      // The current tab can still reconnect if browser storage is disabled.
    }
    return value;
  }

  async function openRelay(room, guest, credential, { onOpen, onData, onError, onPeerLeft }) {
    const secret = Uint8Array.from(roomPattern.exec(room)[1].match(/../g), pair => parseInt(pair, 16));
    const [key, digest] = await Promise.all([
      crypto.subtle.importKey('raw', secret, 'AES-GCM', false, ['encrypt', 'decrypt']),
      crypto.subtle.digest('SHA-256', secret),
    ]);
    const topic = hex(new Uint8Array(digest)).slice(0, 32);
    const seat = guest ? 'guest' : 'host';
    const incoming = guest ? 'host' : 'guest';
    const socket = new WebSocket(relayUrl + '/rooms/' + topic, ['whosbetter-v1', seat + '.' + credential]);
    let closed = false;
    let receiving = Promise.resolve();
    let sending = Promise.resolve();

    socket.onclose = event => {
      if (closed) return;
      const reason = {
        4001: 'Комната открыта в другой вкладке.',
        4404: 'Друг ещё не открыл комнату. Попросите его оставить вкладку открытой и повторите.',
        4409: 'В этой комнате уже есть второй игрок.',
      }[event.code];
      const canReconnect = ![4001, 4409, 1008].includes(event.code);
      onError(reason || 'Связь с сервером прервалась. Попробуйте подключиться снова.', canReconnect);
    };
    socket.onmessage = event => {
      receiving = receiving.then(async () => {
        if (closed) return;
        if (event.data === 'ready') {
          onOpen();
          return;
        }
        if (event.data === 'peer-left') {
          onPeerLeft();
          return;
        }

        let packet;
        try {
          if (typeof event.data !== 'string' || event.data.length > 4096) return;
          const bytes = Uint8Array.from(atob(event.data), char => char.charCodeAt(0));
          const plaintext = await crypto.subtle.decrypt({
            name: 'AES-GCM', iv: bytes.slice(0, 12), additionalData: encoder.encode(incoming),
          }, key, bytes.slice(12));
          packet = JSON.parse(decoder.decode(plaintext));
        } catch {
          return;
        }
        if (!closed) onData(packet);
      });
    };

    return {
      close() {
        closed = true;
        socket.close();
      },
      send(packet) {
        sending = sending.then(async () => {
          if (closed) return;
          const iv = crypto.getRandomValues(new Uint8Array(12));
          const ciphertext = await crypto.subtle.encrypt({
            name: 'AES-GCM', iv, additionalData: encoder.encode(seat),
          }, key, encoder.encode(JSON.stringify(packet)));
          if (closed) return;
          if (socket.readyState !== WebSocket.OPEN) throw new Error('Socket closed');
          const body = btoa(String.fromCharCode(...iv, ...new Uint8Array(ciphertext)));
          socket.send(body);
        }).catch(() => {
          if (!closed) onError('Не удалось отправить сообщение. Попробуйте подключиться снова.', true);
        });
      },
    };
  }

  function roundForGuest(round) {
    // Send the current card and the next two so large decks fit in a relay message.
    const first = Math.min(round.index, Math.max(0, round.order.length - 1));
    const end = first + 3;
    return {
      ...round,
      index: round.index - first,
      order: round.order.slice(first, end),
      choices: round.choices.slice(first, end),
    };
  }

  function validRound(round, room) {
    const theme = game.getTheme(round?.theme);
    const choiceCount = room.startsWith('wb7-') ? 2 : game.choicesPerCard;
    const randomWithNewAlbums = room.startsWith(roomPrefixes.random);
    const randomWithCapitals = randomWithNewAlbums || room.startsWith('wb39-');
    const randomWithActors = randomWithCapitals || room.startsWith('wb36-');
    const randomWithPaintings = randomWithActors || room.startsWith('wb30-');
    const randomWithHeroes = randomWithPaintings || room.startsWith('wb27-');
    const randomWithGames = randomWithHeroes || room.startsWith('wb24-');
    const randomWithLogos = randomWithGames || room.startsWith('wb21-');
    const newRandomRoom = randomWithLogos || room.startsWith('wb17-');
    const randomRoom = newRandomRoom || ['wb11-', 'wb9-'].some(prefix => room.startsWith(prefix));
    const awaitingTheme = randomRoom && round && (game.awaitingFirstCard(round) ||
      (round.status === 'finished' && theme === game.randomTheme));
    const mixedWithNewAlbums = room.startsWith(roomPrefixes.mixed);
    const mixedWithCapitals = mixedWithNewAlbums || room.startsWith('wb40-');
    const mixedWithActors = mixedWithCapitals || room.startsWith('wb37-');
    const mixedWithPaintings = mixedWithActors || room.startsWith('wb31-');
    const mixedWithHeroes = mixedWithPaintings || room.startsWith('wb28-');
    const mixedWithGames = mixedWithHeroes || room.startsWith('wb25-');
    const mixedRoom = mixedWithGames || ['wb20-', 'wb16-', 'wb12-'].some(prefix => room.startsWith(prefix));
    const newAlbumRoom = room.startsWith(roomPrefixes['album-covers']);
    const albumRoom = newAlbumRoom || room.startsWith('wb41-');
    const capitalsRoom = room.startsWith(roomPrefixes.capitals);
    const actorsRoom = room.startsWith(roomPrefixes.actors);
    const paintingsRoom = room.startsWith(roomPrefixes.paintings);
    const heroesRoom = room.startsWith(roomPrefixes['movie-heroes']);
    const gamesRoom = room.startsWith(roomPrefixes['video-games']);
    const logoRoom = room.startsWith(roomPrefixes.logos);
    const filmRoom = room.startsWith(roomPrefixes.films);
    const cartoonRoom = room.startsWith(roomPrefixes.cartoons);
    const cardCount = mixedRoom
      ? game.mixedTheme.cards.length
        - (mixedWithGames ? 0 : game.themes['video-games'].cards.length)
        - (mixedWithHeroes ? 0 : game.themes['movie-heroes'].cards.length)
        - (mixedWithPaintings ? 0 : game.themes.paintings.cards.length)
        - (mixedWithActors ? 0 : game.themes.actors.cards.length + game.themes.simpsons.cards.length)
        // The old mix placed the retired deck before albums, so its later IDs cannot be used directly.
        - (mixedWithCapitals ? 0 : game.themes.capitals.cards.length + game.originalAlbumCardCount)
        - (mixedWithNewAlbums ? 0 : game.themes['album-covers'].cards.length - game.originalAlbumCardCount)
      : theme.id === 'album-covers' && !newAlbumRoom && !randomWithNewAlbums
        ? game.originalAlbumCardCount : theme.cards?.length ?? 0;
    const cardIndex = value => Number.isInteger(value) && value >= 0 && value < cardCount;
    return round?.mode === 'online' && Number.isSafeInteger(round.version) &&
      (round.theme === undefined || round.theme === theme.id) &&
      (randomRoom === (round.themeSelection === game.randomTheme.id)) &&
      (awaitingTheme === (theme === game.randomTheme)) &&
      (mixedRoom === (theme === game.mixedTheme)) &&
      (!albumRoom || theme.id === 'album-covers') &&
      (!capitalsRoom || theme.id === 'capitals') &&
      (theme.id !== 'capitals' || capitalsRoom || randomWithCapitals) &&
      (!actorsRoom || theme.id === 'actors') &&
      (theme.id !== 'actors' || actorsRoom || randomWithActors) &&
      (!paintingsRoom || theme.id === 'paintings') &&
      (theme.id !== 'paintings' || paintingsRoom || randomWithPaintings) &&
      (!heroesRoom || theme.id === 'movie-heroes') &&
      (theme.id !== 'movie-heroes' || heroesRoom || randomWithHeroes) &&
      (!gamesRoom || theme.id === 'video-games') &&
      (theme.id !== 'video-games' || gamesRoom || randomWithGames) &&
      (!logoRoom || theme.id === 'logos') &&
      (theme.id !== 'logos' || logoRoom || randomWithLogos) &&
      (!filmRoom || theme.id === 'films') &&
      (theme.id !== 'films' || filmRoom || newRandomRoom) &&
      (!cartoonRoom || theme.id === 'cartoons') &&
      (theme.id !== 'cartoons' || cartoonRoom || newRandomRoom) &&
      Number.isSafeInteger(round.roundVersion) && round.roundVersion >= 0 && round.roundVersion <= round.version &&
      ['ready', 'countdown', 'running', 'feedback', 'paused', 'finished'].includes(round.status) && [0, 1].includes(round.active) &&
      game.durations.includes(round.seconds) && Array.isArray(round.names) && round.names.length === 2 &&
      round.names.every(name => typeof name === 'string' && name.length <= 24) &&
      Array.isArray(round.remaining) && round.remaining.length === 2 && round.remaining.every(Number.isFinite) &&
      Array.isArray(round.correct) && round.correct.length === 2 && round.correct.every(Number.isSafeInteger) &&
      Array.isArray(round.incorrect) && round.incorrect.length === 2 && round.incorrect.every(Number.isSafeInteger) &&
      Array.isArray(round.order) && (awaitingTheme ? round.order.length === 0 : round.order.length > 0 && round.order.length <= cardCount) &&
      round.order.every(cardIndex) && new Set(round.order).size === round.order.length &&
      Array.isArray(round.choices) && round.choices.length === round.order.length &&
      round.choices.every((choices, index) => Array.isArray(choices) && choices.length === choiceCount &&
        choices.every(choice => cardIndex(choice) || (typeof choice === 'string' &&
          game.validAlternative(theme, round.order[index], choice))) &&
        new Set(choices).size === choiceCount && choices.includes(round.order[index])) &&
      Number.isInteger(round.index) && round.index >= 0 &&
      (round.index < round.order.length || ((awaitingTheme || round.status === 'finished') && round.index === round.order.length)) &&
      (!['countdown', 'running'].includes(round.status) || Number.isFinite(round.deadline)) &&
      (round.status !== 'feedback' || (Number.isFinite(round.feedback?.until) &&
        typeof round.feedback.correct === 'boolean' && game.isChoiceIndex(round.choices[round.index], round.feedback.choice)));
  }

  function create({ invite, name, seconds, theme, excludeFootball, onChange }) {
    const guest = Boolean(invite);
    const player = guest ? 1 : 0;
    const prefix = roomPrefixes[theme] ?? 'wb10-';
    const id = guest ? invite : 'ws1-' + prefix + token();
    const ownName = name.trim().slice(0, 24) || 'Игрок ' + (player + 1);
    const key = guest ? guestToken(id) : token();
    let session;
    let seatedKey;
    let seatedSession;
    let relay;
    let state;
    let phase = 'connecting';
    let message = '';
    let offset = 0;
    let pendingUntil = 0;
    let lastReceived = 0;
    let lastPing = 0;
    let attempt = 0;
    let timeout;
    let resend;
    let reconnectTimer;
    let reconnectAttempts = 0;

    function emit() {
      onChange({ id, player, state, phase, message, offset, pending: pendingUntil > 0 });
    }

    function clearHandshake() {
      clearTimeout(timeout);
      clearTimeout(resend);
      clearTimeout(reconnectTimer);
    }

    function closeRelay() {
      attempt++;
      clearHandshake();
      relay?.close();
      relay = undefined;
    }

    function pauseOnDisconnect() {
      if (guest || !state) return;
      const now = Math.max(Date.now(), state.feedback?.until ?? 0);
      const current = state.status === 'countdown' ? state : game.settle(state, now);
      state = game.transition(current, 'pause', now);
    }

    function fail(reason) {
      closeRelay();
      pauseOnDisconnect();
      phase = 'error';
      message = reason;
      pendingUntil = 0;
      emit();
    }

    function reconnect(reason) {
      if ((!state && phase !== 'waiting' && !reconnectAttempts) || reconnectAttempts >= 3) {
        fail(reason);
        return;
      }
      closeRelay();
      pauseOnDisconnect();
      phase = 'connecting';
      message = 'Восстанавливаем связь…';
      pendingUntil = 0;
      reconnectAttempts++;
      emit();
      reconnectTimer = setTimeout(connect, reconnectAttempts * (guest ? 1500 : 750));
    }

    function waitForOpponent(messageText = '') {
      phase = 'waiting';
      message = messageText;
      emit();
    }

    function opponentDisconnected() {
      if (guest) {
        reconnect('Связь с другом прервалась. Попробуйте подключиться снова.');
      } else {
        pauseOnDisconnect();
        waitForOpponent('Связь прервалась. Ждём повторного подключения соперника.');
      }
    }

    function publish(ack) {
      relay.send({ type: 'state', to: seatedSession, state: roundForGuest(state), time: Date.now(), ack });
      emit();
    }

    function acceptChoice(playerIndex, choice, version) {
      const now = Date.now();
      state = game.settle(state, now);
      if (version === state.version) state = game.answerChoice(state, playerIndex, choice, now);
      publish(playerIndex === 1 ? version : undefined);
    }

    function receiveAsGuest(data) {
      if (data.to !== session) return;
      if (data.type === 'busy') {
        fail('В этой комнате уже есть второй игрок.');
      } else if (data.type === 'ping') {
        lastReceived = Date.now();
      } else if (data.type === 'state' && validRound(data.state, id.slice(4)) && Number.isFinite(data.time) &&
        (!state || data.state.version >= state.version)) {
        clearHandshake();
        lastReceived = Date.now();
        if (phase !== 'connected' || data.state.version !== state?.version || data.ack === state.version) pendingUntil = 0;
        state = data.state;
        offset = data.time - lastReceived;
        phase = 'connected';
        message = '';
        reconnectAttempts = 0;
        emit();
      }
    }

    function receiveAsHost(data) {
      if (phase !== 'waiting' && phase !== 'connected') return;
      if (data.type === 'join' && typeof data.name === 'string' && tokenPattern.test(data.key)) {
        if (seatedKey && seatedKey !== data.key) {
          relay.send({ type: 'busy', to: data.session });
          return;
        }
        if (seatedSession !== data.session) pauseOnDisconnect();
        seatedKey = data.key;
        seatedSession = data.session;
        if (!state) state = game.makeRound({ names: [ownName, data.name], seconds, mode: 'online', theme, excludeFootball });
        lastReceived = Date.now();
        phase = 'connected';
        message = '';
        publish();
      } else if (phase === 'connected' && data.session === seatedSession) {
        lastReceived = Date.now();
        if (data.type === 'choice' && game.isChoiceIndex(state.choices[state.index], data.choice) && Number.isSafeInteger(data.version)) {
          acceptChoice(1, data.choice, data.version);
        }
        if (data.type === 'finish' && data.roundVersion === state.roundVersion) {
          const now = Date.now();
          state = game.transition(game.settle(state, now), 'finish', now);
          publish(data.version);
        }
      }
    }

    async function connect() {
      closeRelay();
      const current = attempt;
      phase = 'connecting';
      message = reconnectAttempts ? 'Восстанавливаем связь…' : '';
      emit();
      if (!root.crypto?.subtle || typeof WebSocket !== 'function') {
        fail('Откройте игру по HTTPS в современном браузере.');
        return;
      }
      if (!relayUrl) {
        fail('Сервер дуэлей ещё не подключён.');
        return;
      }
      session = token();
      timeout = setTimeout(() => reconnect(guest ? 'Друг не ответил. Попросите его оставить комнату открытой и повторите.' :
        'Сервис подключения не ответил. Попробуйте снова.'), reconnectAttempts ? 9000 : 18000);
      try {
        const nextRelay = await openRelay(id, guest, key, {
          onOpen() {
            if (current !== attempt) return;
            if (guest) {
              const packet = { type: 'join', session, name: ownName, key };
              relay.send(packet);
              resend = setTimeout(() => relay.send(packet), 6000);
            } else {
              clearHandshake();
              reconnectAttempts = 0;
              waitForOpponent();
            }
          },
          onData(data) {
            if (current !== attempt || !data || typeof data !== 'object') return;
            if (guest) receiveAsGuest(data);
            else if (tokenPattern.test(data.session)) receiveAsHost(data);
          },
          onPeerLeft() {
            if (current === attempt && phase === 'connected') opponentDisconnected();
          },
          onError(reason, canReconnect) {
            if (current !== attempt) return;
            if (canReconnect) reconnect(reason);
            else fail(reason);
          },
        });
        if (current === attempt) relay = nextRelay;
        else nextRelay.close();
      } catch {
        if (current === attempt) reconnect('Не удалось открыть комнату. Попробуйте подключиться снова.');
      }
    }

    function retry() {
      reconnectAttempts = 0;
      return connect();
    }

    const timer = setInterval(() => {
      if (phase !== 'connected') return;
      const now = Date.now();
      if (pendingUntil && now >= pendingUntil) {
        reconnect('Ответ сопернику не подтверждён. Подключитесь снова, чтобы продолжить.');
        return;
      }
      if (now - lastReceived > 40000) {
        opponentDisconnected();
        return;
      }
      if (now - lastPing >= 15000) {
        relay.send(guest ? { type: 'ping', session } : { type: 'ping', to: seatedSession });
        lastPing = now;
      }
      if (state.status === 'feedback') {
        // Both players can resume from the deadline carried in the answer.
        const next = game.settle(state, now + offset);
        if (state !== next) {
          state = next;
          if (!guest && state.status === 'finished') publish();
          else emit();
        }
      } else if (!guest) {
        const next = game.settle(state, now);
        if (state !== next) {
          state = next;
          publish();
        }
      }
    }, 50);

    root.addEventListener('pagehide', event => {
      closeRelay();
      pauseOnDisconnect();
      pendingUntil = 0;
      phase = 'connecting';
      if (!event.persisted) clearInterval(timer);
    });
    root.addEventListener('pageshow', event => {
      if (event.persisted) retry();
    });

    return {
      retry,
      choose(choice) {
        if (phase !== 'connected' || pendingUntil || state.status !== 'running' || state.active !== player) return;
        if (!game.isChoiceIndex(state.choices[state.index], choice)) return;
        if (guest) {
          pendingUntil = Date.now() + 12000;
          relay.send({ type: 'choice', session, choice, version: state.version });
          emit();
        } else {
          acceptChoice(player, choice, state.version);
        }
      },
      control(action) {
        if (phase !== 'connected') return;
        if (guest) {
          if (action !== 'finish' || pendingUntil || !['countdown', 'running', 'paused'].includes(state.status)) return;
          pendingUntil = Date.now() + 12000;
          relay.send({ type: 'finish', session, roundVersion: state.roundVersion, version: state.version });
          emit();
          return;
        }
        const next = game.transition(state, action, Date.now());
        if (next !== state) {
          state = next;
          publish();
        }
      },
    };
  }

  root.DuelOnline = { create, roomPattern };
})(window);
