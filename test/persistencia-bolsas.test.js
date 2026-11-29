const assert = require('node:assert/strict');
const { WebSocket } = require('ws');
const { once } = require('node:events');
const { mkdtempSync, mkdirSync, rmdirSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const test = require('node:test');
const { startServer } = require('../src/app');
const { TITAN_PROTOCOL_VERSION } = require('../vendor/orvalis-net.cjs');

test('dois WebSockets trocam no último espaço do Baú de Carvalho, nova tentativa de gravação e bolsa restaurada', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'orvalis-bolsas-'));
  const request = (ws, message, matches) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => finish(new Error('A sala não respondeu')), 3000);
    function finish(err, reply) {
      clearTimeout(timer);
      ws.off('message', received);
      if (err) reject(err);
      else resolve(reply);
    }
    function received(raw) {
      const reply = JSON.parse(raw.toString());
      if (reply.t === 'error') finish(new Error(reply.message));
      else if (matches(reply)) finish(null, reply);
    }
    ws.on('message', received);
    ws.send(JSON.stringify(message));
  });
  const connect = async (name) => {
    const ws = new WebSocket('ws://127.0.0.1:' + app.http.address().port + '/ws');
    await once(ws, 'open');
    const { id } = await request(ws, { t: 'hello', v: TITAN_PROTOCOL_VERSION, name, room: 102 }, (msg) => msg.t === 'welcome');
    return { id, ws };
  };
  let app;
  const boot = async () => {
    app = startServer(0, { dataDir: dir, noSignals: true });
    await once(app.http, 'listening');
    return app.rooms.get(102).room;
  };
  try {
    const room = await boot();
    const pedro = await connect('Pedro');
    const recipient = await connect('Jogador');
    const view = room.viewOf(pedro.id);
    const { x, y, z } = view.body;
    const coords = { x: Math.floor(x), y: Math.floor(y), z: Math.floor(z) };
    view.volume.set(coords.x, coords.y, coords.z, 442); // Baú de Carvalho
    const key = Object.values(coords).join(',');
    view.chests.set(key, [...Array.from({ length: 26 }, () => ({ item: 44, count: 64 })), null]);
    view.inventory.add(45, 4);
    const act = (player, seq, action) => request(player.ws, { t: 'act', seq, a: action }, (msg) => msg.t === 'applied' && msg.seq === seq);
    const chest = (player, seq, action) => act(player, seq, { k: 'chest', ...coords, ...action });
    assert.equal((await act(pedro, 1, { k: 'moveItem', from: 0, to: 1 })).ok, true);
    assert.equal((await chest(pedro, 2, { op: 'in', slot: 1 })).ok, true);
    assert.equal(view.inventory.total(45), 0);
    assert.equal((await chest(recipient, 3, { op: 'out', i: 26 })).ok, true);
    assert.equal((await chest(pedro, 4, { op: 'out', i: 26 })).ok, false);
    assert.equal(room.viewOf(recipient.id).inventory.total(45), 4);
    const closed = once(recipient.ws, 'close');
    recipient.ws.close();
    await closed;

    const blocked = join(dir, 'sala-102.json.tmp');
    mkdirSync(blocked); // força uma falha real de escrita sem tocar em dados de produção
    app.saveAll();
    assert.equal(room.dirty, true);
    rmdirSync(blocked);
    app.saveAll();
    assert.equal(room.dirty, false);

    await app.close();
    const restored = await boot();
    assert.equal(restored.viewOf((await connect('Jogador')).id).inventory.total(45), 4);
    assert.equal(restored.viewOf((await connect('Pedro')).id).inventory.total(45), 0);
    assert.equal(restored.viewOf(1).chests.get(key)[26], null);
  } finally {
    if (app) await app.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
