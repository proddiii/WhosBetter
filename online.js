(function (root) {
  'use strict';

  const game = root.DuelGame;
  const label = 'whosbetter-duel-v1';
  const roomPattern = /^wb-[a-f0-9]{32}$/;
  const iceServers = [
    { urls: 'stun:stun.cloudflare.com:3478' },
    { urls: 'stun:stun.l.google.com:19302' },
  ];
  let library;

  function loadPeer() {
    if (!library) {
      library = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'peerjs-1.5.5.min.js';
        script.onload = () => typeof root.Peer === 'function' ? resolve(root.Peer) : reject();
        script.onerror = reject;
        document.head.append(script);
      }).catch(() => {
        library = undefined;
        throw new Error('Не удалось загрузить подключение. Попробуйте ещё раз.');
      });
    }
    return library;
  }

  function token() {
    return [...crypto.getRandomValues(new Uint8Array(16))].map(byte => byte.toString(16).padStart(2, '0')).join('');
  }

  function guestToken(room) {
    const key = 'whos-better-online-' + room;
    const value = token();
    try {
      const existing = sessionStorage.getItem(key);
      if (existing && /^[a-f0-9]{32}$/.test(existing)) return existing;
      sessionStorage.setItem(key, value);
    } catch {
      // Continue with an in-memory seat if the browser blocks storage.
    }
    return value;
  }

  function validRound(round) {
    const cardIndex = value => Number.isInteger(value) && value >= 0 && value < game.cards.length;
    return round?.mode === 'online' && Number.isSafeInteger(round.version) &&
      ['ready', 'running', 'paused', 'finished'].includes(round.status) && [0, 1].includes(round.active) &&
      game.durations.includes(round.seconds) && Array.isArray(round.names) && round.names.length === 2 &&
      round.names.every(name => typeof name === 'string' && name.length <= 24) &&
      Array.isArray(round.remaining) && round.remaining.length === 2 && round.remaining.every(Number.isFinite) &&
      Array.isArray(round.correct) && round.correct.length === 2 && round.correct.every(Number.isSafeInteger) &&
      Array.isArray(round.order) && round.order.length === game.cards.length && round.order.every(cardIndex) &&
      Array.isArray(round.choices) && round.choices.length === round.order.length &&
      round.choices.every(pair => Array.isArray(pair) && pair.length === 2 && pair.every(cardIndex)) &&
      Number.isInteger(round.index) && round.index >= 0 &&
      (round.index < round.order.length || (round.status === 'finished' && round.index === round.order.length)) &&
      (round.status !== 'running' || Number.isFinite(round.deadline));
  }

  function create({ invite, name, seconds, onChange }) {
    const guest = Boolean(invite);
    const id = guest ? invite : 'wb-' + token();
    const ownName = name.trim().slice(0, 24) || (guest ? 'Игрок 2' : 'Игрок 1');
    const key = guest ? guestToken(id) : null;
    let seatedKey;
    let peer;
    let connection;
    let state;
    let phase = 'connecting';
    let message = '';
    let feedback = '';
    let offset = 0;
    let pending = false;
    let lastReceived = 0;
    let lastPing = 0;
    let attempt = 0;
    let timeout;

    function emit() {
      onChange({ id, player: guest ? 1 : 0, state, phase, message, feedback, offset, pending });
    }

    function publish() {
      connection?.send({ type: 'state', state, time: Date.now(), feedback });
      emit();
    }

    function resetPeer() {
      const previous = peer;
      peer = undefined;
      connection = undefined;
      clearTimeout(timeout);
      previous?.destroy();
    }

    function fail(reason) {
      attempt++;
      resetPeer();
      if (!guest && state?.status === 'running') state = game.transition(state, 'pause', Date.now());
      phase = 'error';
      message = reason;
      pending = false;
      emit();
    }

    function disconnected(channel) {
      if (connection !== channel) return;
      connection = undefined;
      channel.close();
      clearTimeout(timeout);
      if (guest) {
        fail('Связь с соперником прервалась. Попробуйте подключиться снова.');
        return;
      }
      if (state?.status === 'running') state = game.transition(state, 'pause', Date.now());
      phase = 'waiting';
      message = state ? 'Связь прервалась. Ждём повторного подключения соперника.' : '';
      if (peer?.disconnected && !peer.destroyed) peer.reconnect();
      emit();
    }

    function acceptChoice(player, choice, version) {
      const now = Date.now();
      const current = game.settle(state, now);
      if (current !== state) {
        state = current;
        feedback = '';
      } else if (version === state.version) {
        const next = game.answerChoice(state, player, choice, now);
        if (next !== state) feedback = next.correct[player] > state.correct[player] ? 'Верно' : 'Неверно. −3 с';
        state = next;
      }
      publish();
    }

    function receive(channel, data) {
      if (connection !== channel || !data || typeof data !== 'object') return;
      lastReceived = Date.now();
      if (data.type === 'ping') return;

      if (guest && data.type === 'busy') {
        fail('В этой комнате уже есть второй игрок.');
      } else if (guest && data.type === 'state' && validRound(data.state) && Number.isFinite(data.time) &&
        (!state || data.state.version >= state.version)) {
        clearTimeout(timeout);
        state = data.state;
        offset = data.time - lastReceived;
        feedback = typeof data.feedback === 'string' ? data.feedback.slice(0, 30) : '';
        phase = 'connected';
        pending = false;
        emit();
      } else if (!guest && phase !== 'connected' && data.type === 'join' &&
        typeof data.name === 'string' && typeof data.key === 'string' && /^[a-f0-9]{32}$/.test(data.key)) {
        if (seatedKey && seatedKey !== data.key) {
          channel.send({ type: 'busy' });
          setTimeout(() => disconnected(channel), 350);
          return;
        }
        clearTimeout(timeout);
        seatedKey = data.key;
        if (!state) state = game.makeRound({ names: [ownName, data.name], seconds, mode: 'online' });
        phase = 'connected';
        message = '';
        publish();
      } else if (!guest && phase === 'connected' && data.type === 'choice' && [0, 1].includes(data.choice)) {
        acceptChoice(1, data.choice, data.version);
      }
    }

    function attach(channel) {
      connection = channel;
      lastReceived = Date.now();
      if (!guest) timeout = setTimeout(() => disconnected(channel), 23000);
      channel.on('data', data => receive(channel, data));
      channel.on('open', () => {
        if (guest && connection === channel) channel.send({ type: 'join', name: ownName, key });
      });
      channel.on('close', () => disconnected(channel));
      channel.on('error', () => disconnected(channel));
    }

    async function retry() {
      const current = ++attempt;
      resetPeer();
      phase = 'connecting';
      message = '';
      emit();
      timeout = setTimeout(() => fail(guest ? 'Соперник не отвечает. Проверьте ссылку и попробуйте снова.' :
        'Сервис подключения не ответил. Попробуйте снова.'), 25000);
      try {
        if (typeof root.RTCPeerConnection !== 'function') throw new Error('Этот браузер не поддерживает подключение по ссылке.');
        const Peer = await loadPeer();
        if (current !== attempt) return;
        peer = new Peer(guest ? 'wb-' + token() : id, { secure: true, config: { iceServers } });
        peer.on('open', () => {
          if (current !== attempt) return;
          if (guest) {
            attach(peer.connect(id, { label, reliable: true, serialization: 'json' }));
          } else {
            if (!connection) {
              clearTimeout(timeout);
              phase = 'waiting';
              emit();
            }
          }
        });
        peer.on('connection', channel => {
          if (current !== attempt || guest || connection || channel.label !== label) channel.close();
          else attach(channel);
        });
        peer.on('error', error => {
          if (current !== attempt || connection?.open) return;
          const reason = error.type === 'peer-unavailable' ? 'Комната недоступна. Попросите друга оставить вкладку открытой.' :
            'Не удалось установить связь. Попробуйте ещё раз.';
          fail(reason);
        });
        peer.on('disconnected', () => {
          if (current === attempt && !connection?.open) fail('Связь с сервисом подключения прервалась.');
        });
      } catch (error) {
        if (current === attempt) fail(error.message);
      }
    }

    const timer = setInterval(() => {
      const now = Date.now();
      if (phase !== 'connected') return;
      if (now - lastReceived > 20000) {
        disconnected(connection);
        return;
      }
      if (now - lastPing >= 4000) {
        connection.send({ type: 'ping' });
        lastPing = now;
      }
      if (!guest) {
        const next = game.settle(state, now);
        if (state !== next) {
          state = next;
          feedback = '';
          publish();
        }
      }
    }, 250);

    root.addEventListener('pagehide', () => {
      attempt++;
      clearInterval(timer);
      resetPeer();
    }, { once: true });

    return {
      retry,
      choose(choice) {
        if (phase !== 'connected' || pending || state.status !== 'running' || state.active !== (guest ? 1 : 0)) return;
        if (guest) {
          pending = true;
          connection.send({ type: 'choice', choice, version: state.version });
          emit();
        } else {
          acceptChoice(0, choice, state.version);
        }
      },
      control(action) {
        if (guest || phase !== 'connected') return;
        const next = game.transition(state, action, Date.now());
        if (next !== state) {
          state = next;
          feedback = '';
          publish();
        }
      },
    };
  }

  root.DuelOnline = { create, roomPattern };
})(window);
