// Which adapters exist, and how a Bluetooth device is matched to one.
//
// connectBluetooth() opens Chrome's device chooser listing every machine any adapter can drive, connects to the
// one picked, looks at the services it actually has, and hands it to the adapter that scores highest
// (machine-specific adapters above the standards they build on).
import { uuid } from './ble.js';

export const adapters = [];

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
export async function connectBluetooth({ list = adapters, bluetooth = globalThis.navigator?.bluetooth, all = false, clock } = {}) {
  if (!bluetooth) throw new Error('Web Bluetooth is not available here: it needs Chrome (Android or desktop) on an https page or localhost.');
  const device = await bluetooth.requestDevice(requestOptions(list, { all }));
  const server = await device.gatt.connect();
  const services = new Set((await server.getPrimaryServices()).map((s) => uuid(s.uuid)));
  const Adapter = pickAdapter(services, device.name, list);
  if (!Adapter) {
    server.disconnect();
    const err = new Error(`No adapter knows "${device.name ?? 'this device'}". Its services: ${[...services].join(', ') || 'none we may read'}.`);
    err.services = services;
    throw err;
  }
  const trainer = new Adapter(device, { clock });
  await trainer.connect();
  return trainer;
}
