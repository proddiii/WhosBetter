'use strict';

const http = require('node:http');
const { randomBytes } = require('node:crypto');
const { readFile } = require('node:fs/promises');
const { networkInterfaces } = require('node:os');
const { join } = require('node:path');
const { themes, cardFilename, makeRound, screenRound, settle, transition } = require('./dist/game.js');

const port = Number(process.env.PORT ?? 4173);
const maxRooms = 150;
const roomLifetime = 6 * 60 * 60 * 1000;
const rooms = new Map();
const files = new Map([
  ['/index.html', 'text/html; charset=utf-8'],
  ['/styles.css', 'text/css; charset=utf-8'],
  ['/app.js', 'text/javascript; charset=utf-8'],
  ['/game.js', 'text/javascript; charset=utf-8'],
  ['/online.js', 'text/javascript; charset=utf-8'],
  ['/game-screenshots.js', 'text/javascript; charset=utf-8'],
  ['/assets/site-logo.png', 'image/png'],
  ['/assets/video-games/cover.jpg', 'image/jpeg'],
  ...Object.values(themes).filter(theme => theme.assets).flatMap(theme => [
    [`/${theme.assets}/cover.jpg`, 'image/jpeg'],
    ...theme.cards.map((_, index) => [`/${theme.assets}/${cardFilename(theme, index)}`, 'image/jpeg']),
  ]),
]);

function lanAddress() {
  const interfaces = Object.entries(networkInterfaces()).filter(([name]) => !/loopback|virtual|vethernet|vpn|tun|tap|tailscale/i.test(name));
  const wifi = interfaces.filter(([name]) => /wi-?fi|wlan|беспровод/i.test(name));
  return [...wifi, ...interfaces].flatMap(([, addresses]) => addresses)
    .find(address => address.family === 'IPv4' && !address.internal && !address.address.startsWith('169.254.'))?.address;
}

function json(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(value));
}

async function body(request) {
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > 4096) throw new Error('Request body too large');
    chunks.push(chunk);
  }
  const value = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected object');
  return value;
}

function roomReply(response, room, now, host) {
  room.updated = now;
  json(response, 200, { state: host ? room.state : screenRound(room.state), now });
}

async function handle(request, response) {
  const { pathname } = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && pathname === '/api/health') {
    const address = lanAddress();
    return json(response, 200, { lanOrigin: address ? `http://${address}:${server.address().port}` : null });
  }

  if (request.method === 'POST' && pathname === '/api/rooms') {
    const { names, seconds, theme, excludeFootball } = await body(request);
    const now = Date.now();
    for (const [code, room] of rooms) if (now - room.updated > roomLifetime) rooms.delete(code);
    if (rooms.size >= maxRooms) return json(response, 503, { error: 'Достигнут предел числа комнат.' });
    let code;
    do { code = randomBytes(3).toString('hex').toUpperCase(); } while (rooms.has(code));
    const key = randomBytes(16).toString('hex');
    rooms.set(code, { key, state: makeRound({ names, seconds, theme, excludeFootball }), updated: now });
    return json(response, 201, { code, key });
  }

  const match = pathname.match(/^\/api\/rooms\/([A-F0-9]{6})$/);
  if (match) {
    const room = rooms.get(match[1]);
    if (!room) return json(response, 404, { error: 'Комната не найдена. Проверьте код.' });
    const now = Date.now();
    room.state = settle(room.state, now);
    const host = request.headers.authorization === `Bearer ${room.key}`;
    if (request.method === 'GET') return roomReply(response, room, now, host);
    if (request.method === 'POST') {
      if (!host) return json(response, 403, { error: 'Откройте пульт ведущего по его ссылке.' });
      const { action, version } = await body(request);
      const actionTime = Date.now();
      if (version === room.state.version) room.state = transition(room.state, action, actionTime);
      return roomReply(response, room, actionTime, host);
    }
  }

  const path = pathname === '/' ? '/index.html' : pathname;
  const mime = files.get(path);
  const isImage = mime?.startsWith('image/');
  if ((request.method === 'GET' || request.method === 'HEAD') && mime) {
    const file = await readFile(join(__dirname, 'dist', path.slice(1)));
    response.writeHead(200, { 'Content-Type': mime, 'Content-Length': file.length, 'Cache-Control': isImage ? 'public, max-age=3600' : 'no-cache' });
    return response.end(request.method === 'HEAD' ? undefined : file);
  }

  json(response, 404, { error: 'Страница не найдена.' });
}

const server = http.createServer((request, response) => {
  handle(request, response).catch(error => {
    if (error.code === 'ENOENT') return json(response, 404, { error: 'Файл не найден.' });
    json(response, 400, { error: 'Не удалось обработать запрос.' });
  });
});

server.listen(port, '0.0.0.0', () => {
  const boundPort = server.address().port;
  const address = lanAddress();
  console.log(`На этом компьютере: http://localhost:${boundPort}`);
  if (address) console.log(`В локальной сети: http://${address}:${boundPort}`);
});
