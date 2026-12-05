// Which adapters exist, and how a Bluetooth device is matched to one.
//
// connectBluetooth() opens Chrome's device chooser listing every machine any adapter can drive, connects to the
// one picked, looks at the services it actually has, and hands it to the adapter that scores highest
// (machine-specific adapters above the standards they build on).
import { uuid } from './ble.js';

export const adapters = [];

// Standard services worth asking to read on any device, so an unknown machine can still be described: Device
// Information (0x180A, its maker and model), Battery (0x180F), and the other fitness standards no adapter reads
// yet: Cycling Power (0x1818), Cycling Speed and Cadence (0x1816), Running Speed and Cadence (0x1814).
export const DESCRIBE_SERVICES = [0x180a, 0x180f, 0x1818, 0x1816, 0x1814].map(uuid);
const DEVICE_INFO = { service: 0x180a, manufacturer: 0x2a29, model: 0x2a24, firmware: 0x2a26 };

// Thrown by connectBluetooth for a device no adapter can drive. report describes it for whoever writes the adapter.
export class UnknownDeviceError extends Error {
  constructor(report) {
    super(`No adapter knows "${report.name ?? 'this device'}" yet. Its services: ${report.services.map((s) => s.uuid).join(', ') || 'none we may read'}.`);
    this.name = 'UnknownDeviceError';
    this.report = report;
  }
}

// What a page may see of a device: its name, maker and model, each readable service with its characteristics, and
// (listenMs > 0) the first few messages each notifying characteristic sends while the player keeps moving.
export async function describeDevice(device, server, { listenMs = 0, perCharacteristic = 6, wait = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  const report = { name: device.name, services: [], samples: {} };
  const listening = [];
  for (const s of await server.getPrimaryServices().catch(() => [])) {
    const entry = { uuid: uuid(s.uuid), characteristics: [] };
    for (const c of (await s.getCharacteristics?.().catch(() => [])) ?? []) {
      const p = c.properties ?? {};
      entry.characteristics.push({ uuid: uuid(c.uuid), properties: Object.keys(p).filter((k) => p[k] === true) });
      if (listenMs > 0 && (p.notify || p.indicate)) listening.push(c);
    }
    report.services.push(entry);
  }
  if (report.services.some((s) => s.uuid === uuid(DEVICE_INFO.service))) {
    const svc = await server.getPrimaryService(uuid(DEVICE_INFO.service));
    for (const key of ['manufacturer', 'model', 'firmware']) {
      try {
        const v = await (await svc.getCharacteristic(uuid(DEVICE_INFO[key]))).readValue();
        report[key] = new TextDecoder().decode(v).replace(/\0+$/, '').trim();
      } catch { /* not every device has every string */ }
    }
  }
  for (const c of listening) {
    const key = uuid(c.uuid);
    const got = (report.samples[key] = []);
    c.addEventListener('characteristicvaluechanged', (e) => {
      const v = e.target.value;
      if (got.length < perCharacteristic) got.push([...new Uint8Array(v.buffer, v.byteOffset, v.byteLength)].map((b) => b.toString(16).padStart(2, '0')).join(' '));
    });
    try { await c.startNotifications(); } catch { /* some need pairing or a write first */ }
  }
  if (listening.length) await wait(listenMs);
  return report;
}

// Add an adapter class (a subclass of BleTrainer). Contributed adapters call this from index.js.
export function registerAdapter(cls) {
  if (!adapters.includes(cls)) adapters.push(cls);
  return cls;
}

// The options for navigator.bluetooth.requestDevice that offer every registered machine.
// all: list every Bluetooth device nearby, for finding out what an unknown machine offers.
export function requestOptions(list = adapters, { all = false } = {}) {
  const optional = new Set();
  const filters = [];
  for (const a of list) {
    for (const f of a.bluetooth.filters ?? []) {
      filters.push(f.services ? { ...f, services: f.services.map(uuid) } : { ...f });
      for (const s of f.services ?? []) optional.add(uuid(s));
    }
    for (const s of a.bluetooth.optionalServices ?? []) optional.add(uuid(s));
  }
  for (const s of DESCRIBE_SERVICES) optional.add(s);
  const optionalServices = [...optional];
  return all || !filters.length ? { acceptAllDevices: true, optionalServices } : { filters, optionalServices };
}

// The best adapter for a device with these services (full UUIDs) and name, or undefined.
export function pickAdapter(services, name, list = adapters) {
  const set = services instanceof Set ? services : new Set([...services].map(uuid));
  let best, bestScore = 0;
  for (const a of list) {
    const s = a.score(set, name);
    if (s > bestScore) { best = a; bestScore = s; }
  }
  return best;
}

// Ask for a machine, connect, and return its connected Trainer. Must be called from a tap or click.
// onStatus('describing') is called while an unknown device is listened to (listenMs) for its report.
export async function connectBluetooth({ list = adapters, bluetooth = globalThis.navigator?.bluetooth, all = false, clock, listenMs = 5000, onStatus = () => {} } = {}) {
  if (!bluetooth) throw new Error('Web Bluetooth is not available here: it needs Chrome (Android or desktop) on an https page or localhost.');
  const device = await bluetooth.requestDevice(requestOptions(list, { all }));
  const server = await device.gatt.connect();
  const services = new Set((await server.getPrimaryServices()).map((s) => uuid(s.uuid)));
  const Adapter = pickAdapter(services, device.name, list);
  if (!Adapter) {
    onStatus('describing');
    const report = await describeDevice(device, server, { listenMs });
    server.disconnect();
    throw new UnknownDeviceError(report);
  }
  const trainer = new Adapter(device, { clock });
  await trainer.connect();
  return trainer;
}
