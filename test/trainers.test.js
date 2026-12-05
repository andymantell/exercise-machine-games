// The trainer layer: each adapter's parsing against byte layouts written out from the specs, stroke detection,
// adapter matching, and a whole connect through a fake Web Bluetooth device.
import test from 'node:test';
import assert from 'node:assert/strict';
import { bytes, le16, le24 } from '../src/trainers/bytes.js';
import { parseFtms, normaliseFtms, FTMS, FtmsTrainer } from '../src/trainers/adapters/ftms.js';
import { parseGeneralStatus, parseAdditionalStatus, parseStrokeData, parseAdditionalStrokeData, Concept2Pm5, PM5, c2 } from '../src/trainers/adapters/concept2-pm5.js';
import { parseHeartRate } from '../src/trainers/adapters/heart-rate.js';
import { SimulatedTrainer } from '../src/trainers/adapters/simulated.js';
import { Trainer, CadenceStrokes } from '../src/trainers/trainer.js';
import { uuid } from '../src/trainers/ble.js';
import { adapters, pickAdapter, requestOptions, connectBluetooth, driveMachine, HeartRateMonitor } from '../src/trainers/index.js';

const close = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);
const clockAt = (t) => { const c = () => c.t; c.t = t; return c; };

test('FTMS rower data: the first group is present when More Data is 0, then each flagged field in order', () => {
  // flags: avg stroke rate (1), distance (2), pace (3), power (5), energy (8), heart rate (9), elapsed (11)
  const flags = (1 << 1) | (1 << 2) | (1 << 3) | (1 << 5) | (1 << 8) | (1 << 9) | (1 << 11);
  const v = bytes(le16(flags), 52, le16(117), 50, le24(1234), le16(125), le16(-20 & 0xffff), le16(88), le16(600), 10, 142, le16(305));
  const f = parseFtms('rower', v);
  assert.equal(f.strokeRate, 26);
  assert.equal(f.strokeCount, 117);
  assert.equal(f.avgStrokeRate, 25);
  assert.equal(f.totalDistance, 1234);
  assert.equal(f.pace, 125);
  assert.equal(f.power, -20, 'power is signed');
  assert.equal(f.totalEnergy, 88);
  assert.equal(f.energyPerHour, 600);
  assert.equal(f.energyPerMinute, 10);
  assert.equal(f.heartRate, 142);
  assert.equal(f.elapsed, 305);
  const s = normaliseFtms('rower', f);
  assert.equal(s.strokeRate, 26);
  close(s.speed, 4);
});

test('FTMS rower data with More Data set has no stroke rate or count', () => {
  const f = parseFtms('rower', bytes(le16(1 | (1 << 5)), le16(210)));
  assert.equal(f.strokeRate, undefined);
  assert.equal(f.power, 210);
});

test('FTMS resistance level is two bytes by default, one when a subclass says so', () => {
  const flags = 1 | (1 << 5) | (1 << 7); // more data, power, resistance (power comes first)
  const two = parseFtms('rower', bytes(le16(flags), le16(200), le16(55)));
  assert.equal(two.power, 200);
  close(two.resistance, 5.5);
  const one = parseFtms('rower', bytes(le16(flags), le16(200), 5), { resistanceBytes: 1 });
  assert.equal(one.resistance, 50);
});

test('FTMS cross trainer data: 24-bit flags, steps, strides in tenths, power after resistance', () => {
  // speed (bit 0 clear), distance (2), steps (3), strides (4), resistance (7), power (8), heart rate (11), backward (15)
  const flags = (1 << 2) | (1 << 3) | (1 << 4) | (1 << 7) | (1 << 8) | (1 << 11) | (1 << 15);
  const v = bytes(le24(flags), le16(1080), le24(2500), le16(120), le16(110), le16(4055), le16(80), le16(150), 130);
  const f = parseFtms('cross-trainer', v);
  close(f.speed, 10.8);
  assert.equal(f.totalDistance, 2500);
  assert.equal(f.stepsPerMinute, 120);
  assert.equal(f.avgStepRate, 110);
  close(f.strideCount, 405.5);
  close(f.resistance, 8);
  assert.equal(f.power, 150);
  assert.equal(f.heartRate, 130);
  assert.equal(f.backward, true);
  const s = normaliseFtms('cross-trainer', f);
  close(s.speed, 3);
  assert.equal(s.cadence, 120);
  assert.equal(s.strokeRate, 60, 'a stride is two steps');
  assert.equal(s.strokeCount, 405);
});

test('FTMS indoor bike data: cadence in half rpm', () => {
  const flags = (1 << 2) | (1 << 6);
  const f = parseFtms('bike', bytes(le16(flags), le16(2950), le16(180), le16(240)));
  close(f.speed, 29.5);
  assert.equal(f.cadence, 90);
  assert.equal(f.power, 240);
});

test('A short FTMS packet stops cleanly', () => {
  const f = parseFtms('rower', bytes(le16(1 << 5), 30, le16(4), 0x10));
  assert.equal(f.strokeCount, 4);
  assert.equal(f.power, undefined);
});

test('PM5 characteristics parse at the byte offsets in Concept2 table 14', () => {
  const g = parseGeneralStatus(bytes(le24(12345), le24(5678), 1, 2, 3, 1, 2, le24(100), le24(200), 0x80, 118));
  close(g.elapsed, 123.45);
  close(g.distance, 567.8);
  assert.equal(g.rowingState, 1);
  assert.equal(g.strokeState, 2);
  assert.equal(g.dragFactor, 118);
  const a = parseAdditionalStatus(bytes(le24(100), le16(4200), 28, 255, le16(11905), le16(12000), le16(0), le24(0), 0));
  close(a.speed, 4.2);
  assert.equal(a.strokeRate, 28);
  assert.equal(a.heartRate, 255);
  close(a.pace, 119.05);
  assert.equal(a.ergType, 0);
  const s = parseStrokeData(bytes(le24(0), le24(0), 145, 72, le16(160), le16(1012), le16(5000), le16(3000), le16(4200), le16(77)));
  close(s.driveLength, 1.45);
  close(s.driveTime, 0.72);
  close(s.recoveryTime, 1.6);
  close(s.peakForce, 500 * 4.4482216, 1e-6);
  close(s.work, 420);
  assert.equal(s.strokeCount, 77);
  const x = parseAdditionalStrokeData(bytes(le24(0), le16(231), le16(900), le16(78), le24(0), le24(0), le24(0)));
  assert.equal(x.power, 231);
  assert.equal(x.strokeCount, 78);
  assert.equal(c2(0x31), 'ce060031-43e5-11e4-916c-0800200c9a66');
});

test('PM5 announces a stroke when the drive starts, and a missed drive from the stroke count', () => {
  const pm = new Concept2Pm5({ name: 'PM5 430000000' }, { clock: clockAt(0) });
  const strokes = [];
  pm.on('stroke', (s) => strokes.push(s));
  const status = (state) => pm.onGeneralStatus({ elapsed: 0, distance: 0, strokeState: state, dragFactor: 120 });
  pm.onAdditionalStrokeData({ power: 200, strokeCount: 10 }); // the baseline: a session under way
  status(4);
  status(2); // drive 11 starts
  assert.equal(strokes.length, 1);
  assert.equal(strokes[0].power, 200, "the last stroke's power");
  assert.equal(pm.latest.strokePhase, 'drive');
  pm.onAdditionalStrokeData({ power: 240, strokeCount: 11 }); // stroke 11 reported: no second announcement
  assert.equal(strokes.length, 1);
  pm.onStrokeData({ strokeCount: 11, driveTime: 0.7 });
  assert.equal(strokes.length, 1, 'the same count from the other characteristic');
  pm.onAdditionalStrokeData({ power: 250, strokeCount: 12 }); // stroke 12's drive notification was lost
  assert.equal(strokes.length, 2);
  assert.equal(strokes[1].strokeCount, 12);
});

test('Heart rate: 8 or 16 bit by flag', () => {
  assert.equal(parseHeartRate(bytes(0, 72)).heartRate, 72);
  assert.equal(parseHeartRate(bytes(1, le16(301))).heartRate, 301);
});

test('countStrokes takes the first count as the baseline and announces each new one', () => {
  const t = new Trainer();
  const n = [];
  t.on('stroke', (s) => n.push(s.strokeCount));
  t.countStrokes(50);
  t.countStrokes(50);
  t.countStrokes(53);
  assert.deepEqual(n, [51, 52, 53]);
  t.countStrokes(0); // the machine was reset: a new baseline
  t.countStrokes(1);
  assert.deepEqual(n, [51, 52, 53, 1]);
});

test('CadenceStrokes gives one stroke as the rate appears, then one per period', () => {
  const t = new Trainer();
  let n = 0;
  t.on('stroke', () => n++);
  const c = new CadenceStrokes(t);
  c.advance(0);
  t.latest.strokeRate = 30; // one every 2 s
  for (let s = 0; s <= 10.001; s += 0.05) c.advance(s);
  assert.equal(n, 6); // at 0, 2, 4, 6, 8, 10
  t.latest.strokeRate = 0;
  c.advance(11);
  c.advance(20);
  assert.equal(n, 6);
});

test('Adapters are matched by the services a device has, the specific one first', () => {
  const ftms = new Set([uuid(FTMS.service), uuid(0x180a)]);
  assert.equal(pickAdapter(ftms, 'X-21'), FtmsTrainer);
  assert.equal(pickAdapter(new Set([PM5.rowing, PM5.deviceInfo]), 'PM5 430'), Concept2Pm5);
  assert.equal(pickAdapter(new Set([uuid(FTMS.service), uuid(0x180d)]), 'Bike'), FtmsTrainer, 'a machine with heart rate is still a machine');
  assert.equal(pickAdapter(new Set([uuid(0x180d)]), 'Strap'), HeartRateMonitor);
  assert.equal(pickAdapter(new Set([uuid(0x180f)]), 'Mouse'), undefined);
  const o = requestOptions(adapters);
  assert.ok(o.filters.some((f) => f.namePrefix === 'PM5'));
  assert.ok(o.filters.some((f) => f.services?.includes(uuid(FTMS.service))));
  assert.ok(o.optionalServices.includes(PM5.rowing));
  assert.ok(requestOptions(adapters, { all: true }).acceptAllDevices);
});

test('The simulated rower strokes at its rate and drives the game Machine', () => {
  const sim = new SimulatedTrainer({ rate: 30, power: 200, clock: clockAt(0) });
  const machine = { strokes: [], stroke(w) { this.strokes.push(w); } };
  driveMachine(sim, machine);
  for (let i = 0; i <= 120; i++) sim.tick(i * 0.05);
  assert.equal(machine.strokes.length, 4); // 0, 2, 4, 6
  assert.ok(machine.strokes.every((w) => w === 200));
  close(sim.latest.speed, Math.cbrt(200 / 2.8));
  close(sim.latest.pace, 500 / Math.cbrt(200 / 2.8));
});

// A fake Web Bluetooth device: services hold characteristics; notify(service, ch, bytes) plays a notification.
function fakeDevice(name, layout) {
  const chars = new Map();
  const services = Object.entries(layout).map(([su, list]) => ({
    uuid: su,
    async getCharacteristic(cu) {
      if (!list.includes(cu)) throw Object.assign(new Error('no'), { name: 'NotFoundError' });
      const key = `${su}/${cu}`;
      if (!chars.has(key)) {
        const ls = [];
        chars.set(key, { uuid: cu, written: [], value: null, listeners: ls,
          addEventListener: (_e, f) => ls.push(f), async startNotifications() { this.notifying = true; },
          async writeValue(v) { this.written.push([...v]); } });
      }
      return chars.get(key);
    },
  }));
  const server = {
    connected: false,
    async connect() { this.connected = true; return this; },
    disconnect() { this.connected = false; },
    async getPrimaryServices() { return services; },
    async getPrimaryService(u) {
      const s = services.find((x) => x.uuid === u);
      if (!s) throw Object.assign(new Error('no'), { name: 'NotFoundError' });
      return s;
    },
  };
  return {
    name, gatt: server, addEventListener() {}, removeEventListener() {}, chars,
    notify(su, cu, view) { const c = chars.get(`${su}/${cu}`); c.value = view; c.listeners.forEach((f) => f({ target: c })); },
  };
}

test('connectBluetooth: a fake FTMS rower is chosen, subscribed and turned into samples and strokes', async () => {
  const dev = fakeDevice('Rower', { [uuid(FTMS.service)]: [uuid(FTMS.feature), uuid(FTMS.rowerData)] });
  let asked;
  const bluetooth = { async requestDevice(o) { asked = o; return dev; } };
  const trainer = await connectBluetooth({ bluetooth, clock: clockAt(1) });
  assert.ok(asked.filters.length > 0);
  assert.ok(trainer instanceof FtmsTrainer);
  assert.equal(trainer.state, 'connected');
  assert.equal(trainer.kind, 'rower');
  const strokes = [];
  trainer.on('stroke', (s) => strokes.push(s));
  const rowerData = (count, watts) => bytes(le16(1 << 5), 48, le16(count), le16(watts));
  dev.notify(uuid(FTMS.service), uuid(FTMS.rowerData), rowerData(3, 150));
  dev.notify(uuid(FTMS.service), uuid(FTMS.rowerData), rowerData(4, 190));
  assert.equal(trainer.latest.power, 190);
  assert.equal(trainer.latest.strokeRate, 24);
  assert.equal(strokes.length, 1);
  assert.equal(strokes[0].power, 190);
  await trainer.disconnect();
});

test('connectBluetooth: a fake PM5 sets the 100 ms rate and subscribes to the four rowing characteristics', async () => {
  const dev = fakeDevice('PM5 430000000', {
    [PM5.deviceInfo]: [], [PM5.control]: [],
    [PM5.rowing]: [PM5.generalStatus, PM5.additionalStatus, PM5.sampleRate, PM5.strokeData, PM5.additionalStrokeData],
  });
  const trainer = await connectBluetooth({ bluetooth: { requestDevice: async () => dev }, clock: clockAt(0) });
  assert.ok(trainer instanceof Concept2Pm5);
  assert.deepEqual(dev.chars.get(`${PM5.rowing}/${PM5.sampleRate}`).written, [[3]]);
  for (const c of [PM5.generalStatus, PM5.additionalStatus, PM5.strokeData, PM5.additionalStrokeData])
    assert.ok(dev.chars.get(`${PM5.rowing}/${c}`).notifying, c);
  let raw;
  trainer.on('raw', (r) => (raw = r));
  dev.notify(PM5.rowing, PM5.additionalStatus, bytes(le24(100), le16(4000), 30, 255, le16(12500), le16(12500), le16(0), le24(0), 0));
  assert.equal(trainer.latest.strokeRate, 30);
  assert.equal(trainer.latest.heartRate, undefined, '255 is no heart rate');
  assert.equal(raw.characteristic, PM5.additionalStatus);
  assert.equal(raw.bytes.length, 17);
});

test('connectBluetooth names the services of a device nobody knows', async () => {
  const dev = fakeDevice('Mystery', { [uuid(0x180f)]: [] });
  await assert.rejects(connectBluetooth({ bluetooth: { requestDevice: async () => dev } }), /No adapter knows "Mystery".*0000180f/);
});

test('An unknown device is described: maker and model, characteristics, and what it sent while listened to', async () => {
  const { describeDevice } = await import('../src/trainers/registry.js');
  const enc = (s) => new DataView(new TextEncoder().encode(s).buffer);
  const notifying = { uuid: 'abcd0001-0000-1000-8000-00805f9b34fb', properties: { notify: true, read: false }, ls: [],
    addEventListener(_e, f) { this.ls.push(f); }, async startNotifications() { this.ls.forEach((f) => [1, 2, 3].forEach((n) => f({ target: { value: bytes(n, 0xff) } }))); } };
  const strings = { [uuid(0x2a29)]: 'Acme', [uuid(0x2a24)]: 'X9\0' };
  const info = { uuid: uuid(0x180a), async getCharacteristics() { return []; },
    async getCharacteristic(u) { if (!strings[u]) throw new Error('no'); return { readValue: async () => enc(strings[u]) }; } };
  const custom = { uuid: 'abcd0000-0000-1000-8000-00805f9b34fb', async getCharacteristics() { return [notifying]; } };
  const server = { async getPrimaryServices() { return [info, custom]; }, async getPrimaryService(u) { return [info, custom].find((s) => s.uuid === u); } };
  const r = await describeDevice({ name: 'X9-1234' }, server, { listenMs: 10, perCharacteristic: 2, wait: async () => {} });
  assert.equal(r.manufacturer, 'Acme');
  assert.equal(r.model, 'X9');
  assert.deepEqual(r.services[1].characteristics[0], { uuid: notifying.uuid, properties: ['notify'] });
  assert.deepEqual(r.samples[notifying.uuid], ['01 ff', '02 ff']);
});

test('The support link opens a prefilled issue form and stays under the length limit', async () => {
  const { issueUrl, reportText, MAX_URL } = await import('../src/trainers/connect-panel.js');
  const r = { name: 'X9-1234', manufacturer: 'Acme', model: 'X9', browser: 'Chrome test',
    services: [{ uuid: 'abcd0000-0000-1000-8000-00805f9b34fb', characteristics: [{ uuid: 'abcd0001-0000-1000-8000-00805f9b34fb', properties: ['notify'] }] }],
    samples: { 'abcd0001-0000-1000-8000-00805f9b34fb': ['01 ff', '02 ff'] } };
  const u = new URL(issueUrl(r));
  assert.equal(u.origin + u.pathname, 'https://github.com/andymantell/exercise-machine-games/issues/new');
  assert.equal(u.searchParams.get('template'), 'machine-support.yml');
  assert.equal(u.searchParams.get('title'), 'Support for Acme X9');
  assert.equal(u.searchParams.get('machine'), 'Acme X9');
  assert.equal(u.searchParams.get('labels'), null, 'labels= gives a 404 to people who cannot label');
  assert.equal(u.searchParams.get('details'), reportText(r));
  assert.match(reportText(r), /02 ff/);
  // A device that sends a lot: raw messages are dropped until the link fits, and it says so.
  const big = { ...r, samples: Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`c${i}`, Array.from({ length: 6 }, () => '00 '.repeat(20).trim())])) };
  const long = issueUrl(big);
  assert.ok(long.length <= MAX_URL, `${long.length}`);
  assert.match(new URL(long).searchParams.get('details'), /More raw messages/);
  assert.match(new URL(long).searchParams.get('details'), /Maker: Acme/);
});
