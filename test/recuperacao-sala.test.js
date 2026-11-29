const assert = require('node:assert/strict');
const { once } = require('node:events');
const { mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const test = require('node:test');
const { WebSocket } = require('ws');
const { startServer } = require('../src/app');
const { TITAN_PROTOCOL_VERSION } = require('../vendor/orvalis-net.cjs');

for (const [name, file] of [['ilegível', '{'], ['incompatível', '{"v":999}']]) {
  test('preserva o salvamento ' + name + ' e continua servindo a outra sala', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'orvalis-recuperacao-'));
    const path = join(dir, 'sala-102.json');
    writeFileSync(path, file);
    const app = startServer(0, { dataDir: dir, noSignals: true });
    try {
      await once(app.http, 'listening');
      const host = '127.0.0.1:' + app.http.address().port;
      const health = await fetch('http://' + host + '/saude').then((res) => res.json());
      assert.equal(health.ok, false);
      assert.equal(health.dados.salas[102].bloqueada, true);
      const rooms = await fetch('http://' + host + '/salas').then((res) => res.json());
      assert.deepEqual(rooms.map((room) => room.numero), [101]);

      const ws = new WebSocket('ws://' + host + '/ws');
      await once(ws, 'open');
      const joinRoom = async (room) => {
        const reply = once(ws, 'message');
        ws.send(JSON.stringify({ t: 'hello', v: TITAN_PROTOCOL_VERSION, name: 'Teste', room }));
        return JSON.parse((await reply)[0].toString());
      };
      assert.equal((await joinRoom(102)).t, 'error');
      assert.equal((await joinRoom(101)).t, 'welcome');
      app.saveAll(true);
      assert.equal(readFileSync(path, 'utf8'), file);
    } finally {
      await app.close();
      rmSync(dir, { recursive: true, force: true });
    }
  });
}
