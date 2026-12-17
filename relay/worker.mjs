import { DurableObject } from 'cloudflare:workers';

const protocol = 'whosbetter-v1';
const roomPath = /^\/rooms\/([a-f0-9]{32})$/;
const seatPattern = /^(host|guest)\.([a-f0-9]{32})$/;
const localOrigin = /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/;
const allowedOrigin = 'https://proddiii.github.io';
const roomLifetime = 6 * 60 * 60 * 1000;

export default {
  fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/health' && request.method === 'GET') return new Response('ok');

    const room = roomPath.exec(path);
    if (!room) return new Response(null, { status: 404 });
    const origin = request.headers.get('Origin');
    if (origin !== allowedOrigin && !localOrigin.test(origin)) {
      return new Response(null, { status: 403 });
    }
    if (request.method !== 'GET' || request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
      return new Response(null, { status: 426 });
    }
    return env.ROOMS.getByName(room[1]).fetch(request);
  },
};

function socketResponse(client) {
  return new Response(null, {
    status: 101,
    webSocket: client,
    headers: { 'Sec-WebSocket-Protocol': protocol },
  });
}

function rejectSocket(code) {
  const { 0: client, 1: server } = new WebSocketPair();
  server.accept();
  server.close(code);
  return socketResponse(client);
}

function otherSeat(seat) {
  return seat === 'host' ? 'guest' : 'host';
}

export class DuelRoom extends DurableObject {
  connected(seat) {
    return this.ctx.getWebSockets(seat).find(socket => socket.readyState === WebSocket.OPEN);
  }

  async fetch(request) {
    const protocols = request.headers.get('Sec-WebSocket-Protocol')?.split(',').map(value => value.trim());
    const identity = seatPattern.exec(protocols?.[1]);
    if (protocols?.length !== 2 || protocols[0] !== protocol || !identity) {
      return new Response(null, { status: 400 });
    }

    const [, seat, key] = identity;
    const claimedBy = await this.ctx.storage.get(seat);
    if (seat === 'guest' && !this.connected('host')) return rejectSocket(4404);
    if (claimedBy && claimedBy !== key) return rejectSocket(4409);
    if (!claimedBy) {
      await this.ctx.storage.put(seat, key);
      if (seat === 'host') await this.ctx.storage.setAlarm(Date.now() + roomLifetime);
    }

    this.connected(seat)?.close(4001);
    const { 0: client, 1: server } = new WebSocketPair();
    this.ctx.acceptWebSocket(server, [seat]);
    server.send('ready');
    return socketResponse(client);
  }

  webSocketMessage(socket, message) {
    const [seat] = this.ctx.getTags(socket);
    if (socket !== this.connected(seat)) return;
    if (typeof message !== 'string' || message.length > 4096 || !/^[A-Za-z0-9+/]+={0,2}$/.test(message)) {
      socket.close(1008);
      return;
    }
    this.connected(otherSeat(seat))?.send(message);
  }

  webSocketClose(socket) {
    this.notifyDeparture(socket);
  }

  webSocketError(socket) {
    this.notifyDeparture(socket);
  }

  notifyDeparture(socket) {
    const [seat] = this.ctx.getTags(socket);
    if (!this.connected(seat)) this.connected(otherSeat(seat))?.send('peer-left');
  }

  async alarm() {
    if (this.connected('host') || this.connected('guest')) {
      await this.ctx.storage.setAlarm(Date.now() + roomLifetime);
    } else {
      await this.ctx.storage.deleteAll();
    }
  }
}
