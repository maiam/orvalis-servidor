const assert = require('node:assert/strict');
const { once } = require('node:events');
const { mkdtempSync, mkdirSync, rmdirSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const test = require('node:test');
const { startServer } = require('../src/app');
const { TITAN_PROTOCOL_VERSION, parseTitanClientMessage } = require('../vendor/orvalis-net.cjs');

test('troca no último espaço do Baú de Carvalho, nova tentativa de gravação e bolsa restaurada', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'orvalis-bolsas-'));
  const connect = (room, name) => {
    const { id } = room.join({ t: 'hello', v: TITAN_PROTOCOL_VERSION, name, room: 102 });
    assert.notEqual(id, null);
    return id;
  };
  let app;
  const boot = async () => {
    app = startServer(0, { dataDir: dir, noSignals: true });
    await once(app.http, 'listening');
    return app.rooms.get(102).room;
  };
  try {
    const room = await boot();
    const pedro = connect(room, 'Pedro');
    const recipient = connect(room, 'Jogador');
    const view = room.viewOf(pedro);
    const { x, y, z } = view.body;
    const coords = { x: Math.floor(x), y: Math.floor(y), z: Math.floor(z) };
    view.volume.set(coords.x, coords.y, coords.z, 442); // Baú de Carvalho
    const key = Object.values(coords).join(',');
    view.chests.set(key, [...Array.from({ length: 26 }, () => ({ item: 44, count: 64 })), null]);
    view.inventory.add(45, 4);
    const act = (id, seq, action) => {
      const request = parseTitanClientMessage(JSON.stringify({ t: 'act', seq, a: { k: 'chest', ...coords, ...action } }));
      assert.ok(request);
      return room.handle(id, request).find(({ msg }) => msg.t === 'applied').msg;
    };
    assert.equal(act(pedro, 1, { op: 'in', slot: 0 }).ok, true);
    assert.equal(view.inventory.total(45), 0);
    assert.equal(act(recipient, 2, { op: 'out', i: 26 }).ok, true);
    assert.equal(act(pedro, 3, { op: 'out', i: 26 }).ok, false);
    assert.equal(room.viewOf(recipient).inventory.total(45), 4);
    room.leave(recipient);

    const blocked = join(dir, 'sala-102.json.tmp');
    mkdirSync(blocked); // força uma falha real de escrita sem tocar em dados de produção
    app.saveAll();
    assert.equal(room.dirty, true);
    rmdirSync(blocked);
    app.saveAll();
    assert.equal(room.dirty, false);

    await app.close();
    const restored = await boot();
    assert.equal(restored.viewOf(connect(restored, 'Jogador')).inventory.total(45), 4);
    assert.equal(restored.viewOf(connect(restored, 'Pedro')).inventory.total(45), 0);
    assert.equal(restored.viewOf(1).chests.get(key)[26], null);
  } finally {
    if (app) await app.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
