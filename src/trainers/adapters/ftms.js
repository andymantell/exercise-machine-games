// Bluetooth FTMS, the Fitness Machine Service (service 0x1826): the Bluetooth SIG's standard for rowers, cross
// trainers, indoor bikes and treadmills. A machine that speaks it works with no adapter of its own; a machine
// with quirks gets a small subclass of FtmsTrainer that overrides what differs.
//
// Field layouts are from the SIG's GATT Specification Supplement, as published in the SIG's own repository
// (bitbucket.org/bluetooth-SIG/public, gss/org.bluetooth.characteristic.{rower,cross_trainer,indoor_bike}_data.yaml,
// read 2026-12-05). Each data characteristic starts with flags; a field is present when its flag bit is 1, except
// the first group, which is present when bit 0 ("More Data") is 0. A machine may split one reading across several
// notifications; publish() merges them.
//
// One known disagreement, stated: the Supplement gives Resistance Level as one byte (uint8, x10), but apps tested on
// many real machines read it as two bytes (qdomyos-zwift: ftmsrower.cpp, ftmsbike.cpp, and its 0x2ACE cross
// trainer path). Its size moves every field after it, power included, so it is a setting: resistanceBytes, 2 by
// default. If a machine's power reads as nonsense only when it reports resistance, try 1 in its subclass.
import { BleTrainer, uuid } from '../ble.js';
import { CadenceStrokes } from '../trainer.js';
import { Reader } from '../bytes.js';

export const FTMS = {
  service: 0x1826,
  feature: 0x2acc,
  treadmillData: 0x2acd,
  crossTrainerData: 0x2ace,
  rowerData: 0x2ad1,
  indoorBikeData: 0x2ad2,
  trainingStatus: 0x2ad3,
  controlPoint: 0x2ad9,
  status: 0x2ada,
};

// [flag bit, present when the bit is this value, [[field, type, scale], ...]]. 'res' is the resistance level.
const ENERGY = [['totalEnergy', 'u16', 1], ['energyPerHour', 'u16', 1], ['energyPerMinute', 'u8', 1]];
const LAYOUTS = {
  rower: {
    flagBytes: 2,
    groups: [
      [0, 0, [['strokeRate', 'u8', 0.5], ['strokeCount', 'u16', 1]]],
      [1, 1, [['avgStrokeRate', 'u8', 0.5]]],
      [2, 1, [['totalDistance', 'u24', 1]]],
      [3, 1, [['pace', 'u16', 1]]],
      [4, 1, [['avgPace', 'u16', 1]]],
      [5, 1, [['power', 's16', 1]]],
      [6, 1, [['avgPower', 's16', 1]]],
      [7, 1, [['resistance', 'res', 1]]],
      [8, 1, ENERGY],
      [9, 1, [['heartRate', 'u8', 1]]],
      [10, 1, [['met', 'u8', 0.1]]],
      [11, 1, [['elapsed', 'u16', 1]]],
      [12, 1, [['remaining', 'u16', 1]]],
    ],
  },
  'cross-trainer': {
    flagBytes: 3,
    groups: [
      [0, 0, [['speed', 'u16', 0.01]]], // km/h
      [1, 1, [['avgSpeed', 'u16', 0.01]]],
      [2, 1, [['totalDistance', 'u24', 1]]],
      [3, 1, [['stepsPerMinute', 'u16', 1], ['avgStepRate', 'u16', 1]]],
      [4, 1, [['strideCount', 'u16', 0.1]]],
      [5, 1, [['elevationGain', 'u16', 1], ['elevationLoss', 'u16', 1]]],
      [6, 1, [['inclination', 's16', 0.1], ['rampAngle', 's16', 0.1]]],
      [7, 1, [['resistance', 'res', 1]]],
      [8, 1, [['power', 's16', 1]]],
      [9, 1, [['avgPower', 's16', 1]]],
      [10, 1, ENERGY],
      [11, 1, [['heartRate', 'u8', 1]]],
      [12, 1, [['met', 'u8', 0.1]]],
      [13, 1, [['elapsed', 'u16', 1]]],
      [14, 1, [['remaining', 'u16', 1]]],
    ],
  },
  bike: {
    flagBytes: 2,
    groups: [
      [0, 0, [['speed', 'u16', 0.01]]], // km/h
      [1, 1, [['avgSpeed', 'u16', 0.01]]],
      [2, 1, [['cadence', 'u16', 0.5]]],
      [3, 1, [['avgCadence', 'u16', 0.5]]],
      [4, 1, [['totalDistance', 'u24', 1]]],
      [5, 1, [['resistance', 'res', 1]]],
      [6, 1, [['power', 's16', 1]]],
      [7, 1, [['avgPower', 's16', 1]]],
      [8, 1, ENERGY],
      [9, 1, [['heartRate', 'u8', 1]]],
      [10, 1, [['met', 'u8', 0.1]]],
      [11, 1, [['elapsed', 'u16', 1]]],
      [12, 1, [['remaining', 'u16', 1]]],
    ],
  },
};

// Parse one FTMS data notification into the spec's own fields (spec units). Stops cleanly at a short packet.
export function parseFtms(kind, view, { resistanceBytes = 2 } = {}) {
  const layout = LAYOUTS[kind];
  const r = new Reader(view);
  let flags = 0;
  for (let i = 0; i < layout.flagBytes; i++) flags |= r.u8() << (8 * i);
  const out = { flags };
  if (kind === 'cross-trainer') out.backward = !!(flags & (1 << 15));
  for (const [bit, when, fields] of layout.groups) {
    if (((flags >> bit) & 1) !== when) continue;
    for (const [name, type, scale] of fields) {
      const t = type === 'res' ? (resistanceBytes === 1 ? 'u8' : 's16') : type;
      const size = { u8: 1, u16: 2, s16: 2, u24: 3 }[t];
      if (r.left < size) return out;
      let v = r[t]();
      if (type === 'res') v = resistanceBytes === 1 ? v * 10 : v * 0.1;
      out[name] = v * scale;
    }
  }
  return out;
}

// Spec fields to the game's normalised sample (see trainer.js).
export function normaliseFtms(kind, f) {
  const s = {
    kind,
    power: f.power,
    avgPower: f.avgPower,
    distance: f.totalDistance,
    // 0 is what many machines send when they have no heart rate.
    heartRate: f.heartRate || undefined,
    // 0xFFFF is "not available" in the energy fields.
    calories: f.totalEnergy === 0xffff ? undefined : f.totalEnergy,
    elapsed: f.elapsed,
    resistance: f.resistance,
  };
  if (kind === 'rower') {
    s.cadence = s.strokeRate = f.strokeRate;
    s.strokeCount = f.strokeCount;
    s.pace = f.pace || undefined;
    if (f.pace > 0) s.speed = 500 / f.pace;
  } else if (kind === 'cross-trainer') {
    s.cadence = f.stepsPerMinute;
    if (f.stepsPerMinute !== undefined) s.strokeRate = f.stepsPerMinute / 2;
    if (f.strideCount !== undefined) s.strokeCount = Math.floor(f.strideCount + 1e-6);
    if (f.speed !== undefined) s.speed = f.speed / 3.6;
  } else if (kind === 'bike') {
    s.cadence = s.strokeRate = f.cadence;
    if (f.speed !== undefined) s.speed = f.speed / 3.6;
  }
  return s;
}

const DATA = [
  ['rower', FTMS.rowerData],
  ['cross-trainer', FTMS.crossTrainerData],
  ['bike', FTMS.indoorBikeData],
];

export class FtmsTrainer extends BleTrainer {
  static id = 'ftms';
  static label = 'Fitness machine (FTMS)';
  static bluetooth = { filters: [{ services: [FTMS.service] }], optionalServices: [FTMS.service] };
  static score(services) { return services.has(uuid(FTMS.service)) ? 10 : 0; }

  // Subclass settings.
  resistanceBytes = 2;
  // Which data characteristics to try, in order; a subclass for one kind of machine can narrow it.
  dataKinds = DATA.map(([k]) => k);

  async setup() {
    for (const [kind, ch] of DATA) {
      if (!this.dataKinds.includes(kind)) continue;
      if (await this.subscribe(FTMS.service, ch, (v) => this.onData(kind, v))) {
        this.latest.kind = kind;
        // Machines with no per-stroke count (bikes, cross trainers without strides) get strokes from the rate.
        this.cadenceStrokes = new CadenceStrokes(this);
        this.timer = setInterval(() => { if (this.needsCadenceStrokes) this.cadenceStrokes.advance(); }, 50);
        return;
      }
    }
    throw new Error('This machine has the Fitness Machine service but no rower, cross trainer or bike data.');
  }

  async disconnect() {
    clearInterval(this.timer);
    await super.disconnect();
  }

  get needsCadenceStrokes() { return this.latest.strokeCount === undefined; }

  onData(kind, view) {
    const fields = parseFtms(kind, view, { resistanceBytes: this.resistanceBytes });
    this.handle(kind, fields);
  }

  // Separate from onData so a subclass can fix a field before it is used, and tests can feed fields in.
  handle(kind, fields) {
    const s = normaliseFtms(kind, fields);
    this.publish(s);
    if (s.strokeCount !== undefined) this.countStrokes(s.strokeCount);
  }
}
