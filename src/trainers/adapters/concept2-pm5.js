// Concept2 PM5 (RowErg, SkiErg, BikeErg), over Concept2's own Bluetooth services.
//
// From "Concept2 PM CSAFE Communication Definition", revision 0.31, the Bluetooth attribute table (Table 14):
// https://cms.concept2.com/sites/default/files/2026-03/Concept2%20PM%20CSAFE%20Communication%20Definition.pdf
// (linked from concept2.com/support/software-development; read 2026-12-05). UUIDs are CE06xxxx-43E5-11E4-916C-0800200C9A66.
//
// What we read (all little-endian, Lo byte first):
//   0x0031 general status, 19 bytes: elapsed (0.01 s, 3 bytes), distance (0.1 m, 3), workout type, interval
//          type, workout state, rowing state, stroke state, work distance (3), workout duration (3), duration
//          type, drag factor.
//   0x0032 additional status 1, 17 bytes: elapsed (3), speed (0.001 m/s, 2), stroke rate (/min), heart rate (bpm,
//          255 = none), current pace (0.01 s, 2), average pace (2), rest distance (2), rest time (3), erg type.
//   0x0035 stroke data, 20 bytes, once a stroke: elapsed (3), distance (3), drive length (0.01 m), drive time
//          (0.01 s), recovery time (0.01 s, 2), stroke distance (0.01 m, 2), peak force (0.1 lbf, 2), average
//          force (2), work per stroke (0.1 J, 2), stroke count (2).
//   0x0036 additional stroke data, 18 bytes, once a stroke: elapsed (3), stroke power (W, 2), stroke calories
//          (cal/h, 2), stroke count (2), projected work time (3), distance (3), other (3).
//   0x0034 the status sample rate, written 3 = every 100 ms (the PM's default is 1 = 500 ms).
// Stroke state (appendix): 0 waiting for the wheel to reach min speed, 1 waiting to accelerate, 2 driving,
// 3 dwelling after drive, 4 recovery.
//
// A stroke is announced the moment the stroke state turns to driving (at the 100 ms status rate). Its power is
// the last stroke's: the PM sends a stroke's power once the stroke is done. Stated, not hidden.
import { BleTrainer, uuid } from '../ble.js';
import { Reader } from '../bytes.js';

export const c2 = (n) => `ce06${n.toString(16).padStart(4, '0')}-43e5-11e4-916c-0800200c9a66`;
export const PM5 = {
  deviceInfo: c2(0x0010),
  control: c2(0x0020),
  rowing: c2(0x0030),
  generalStatus: c2(0x0031),
  additionalStatus: c2(0x0032),
  sampleRate: c2(0x0034),
  strokeData: c2(0x0035),
  additionalStrokeData: c2(0x0036),
};
export const STROKE_STATE = { waitingMinSpeed: 0, waitingAccelerate: 1, driving: 2, dwelling: 3, recovery: 4 };
const LBF = 4.4482216; // N per pound-force

// Erg machine type (appendix) to our kinds.
export function ergKind(t) {
  if (t >= 128 && t < 192) return 'ski'; // SkiErg
  if (t >= 192 && t < 224) return 'bike'; // BikeErg
  if (t === 225) return 'ski';
  if (t === 226) return 'bike';
  return 'rower';
}

export function parseGeneralStatus(view) {
  const r = new Reader(view);
  return {
    elapsed: r.u24() * 0.01, distance: r.u24() * 0.1, workoutType: r.u8(), intervalType: r.u8(),
    workoutState: r.u8(), rowingState: r.u8(), strokeState: r.u8(), workDistance: r.u24() * 0.1,
    workoutDuration: r.u24(), durationType: r.u8(), dragFactor: r.u8(),
  };
}

export function parseAdditionalStatus(view) {
  const r = new Reader(view);
  const o = { elapsed: r.u24() * 0.01, speed: r.u16() * 0.001, strokeRate: r.u8(), heartRate: r.u8(), pace: r.u16() * 0.01, avgPace: r.u16() * 0.01 };
  if (r.left >= 6) { o.restDistance = r.u16(); o.restTime = r.u24() * 0.01; }
  if (r.left >= 1) o.ergType = r.u8();
  return o;
}

export function parseStrokeData(view) {
  const r = new Reader(view);
  return {
    elapsed: r.u24() * 0.01, distance: r.u24() * 0.1, driveLength: r.u8() * 0.01, driveTime: r.u8() * 0.01,
    recoveryTime: r.u16() * 0.01, strokeDistance: r.u16() * 0.01, peakForce: r.u16() * 0.1 * LBF,
    avgForce: r.u16() * 0.1 * LBF, work: r.u16() * 0.1, strokeCount: r.u16(),
  };
}

export function parseAdditionalStrokeData(view) {
  const r = new Reader(view);
  return { elapsed: r.u24() * 0.01, power: r.u16(), caloriesPerHour: r.u16(), strokeCount: r.u16() };
}

export class Concept2Pm5 extends BleTrainer {
  static id = 'concept2-pm5';
  static label = 'Concept2 PM5';
  static kind = 'rower';
  // The PM measures the flywheel's slowing each stroke (that is the drag factor) and works power out from it.
  static powerSource = 'measured';
  // PM5s advertise as "PM5 <serial>".
  static bluetooth = { filters: [{ namePrefix: 'PM5' }, { services: [PM5.deviceInfo] }], optionalServices: [PM5.deviceInfo, PM5.control, PM5.rowing] };
  static score(services, name) { return services.has(PM5.rowing) || /^PM5\b/.test(name ?? '') ? 50 : 0; }

  async setup() {
    const rate = await this.characteristic(PM5.rowing, PM5.sampleRate);
    if (rate) {
      try { await rate.writeValue(Uint8Array.of(3)); } catch (e) { console.warn('PM5: could not set the 100 ms status rate', e); }
    }
    await this.subscribe(PM5.rowing, PM5.generalStatus, (v) => this.onGeneralStatus(parseGeneralStatus(v)));
    await this.subscribe(PM5.rowing, PM5.additionalStatus, (v) => this.onAdditionalStatus(parseAdditionalStatus(v)));
    await this.subscribe(PM5.rowing, PM5.strokeData, (v) => this.onStrokeData(parseStrokeData(v)));
    await this.subscribe(PM5.rowing, PM5.additionalStrokeData, (v) => this.onAdditionalStrokeData(parseAdditionalStrokeData(v)));
  }

  onGeneralStatus(g) {
    const was = this.strokeState;
    this.strokeState = g.strokeState;
    const phase = g.strokeState === STROKE_STATE.driving ? 'drive'
      : g.strokeState === STROKE_STATE.recovery || g.strokeState === STROKE_STATE.dwelling ? 'recovery' : 'idle';
    this.publish({ elapsed: g.elapsed, distance: g.distance, dragFactor: g.dragFactor || undefined, strokePhase: phase });
    if (g.strokeState === STROKE_STATE.driving && was !== undefined && was !== STROKE_STATE.driving) {
      this.drivesAnnounced = (this.drivesAnnounced ?? 0) + 1;
      this.strokeStarted({ driveTime: this.latest.driveTime });
    }
  }

  onAdditionalStatus(a) {
    this.publish({
      kind: a.ergType !== undefined ? ergKind(a.ergType) : undefined,
      speed: a.speed, cadence: a.strokeRate, strokeRate: a.strokeRate,
      heartRate: a.heartRate === 255 || a.heartRate === 0 ? undefined : a.heartRate,
      pace: a.pace || undefined, elapsed: a.elapsed,
    });
  }

  onStrokeData(s) {
    this.publish({ driveTime: s.driveTime, recoveryTime: s.recoveryTime, driveLength: s.driveLength, distance: s.distance, peakForce: s.peakForce, avgForce: s.avgForce });
    this.onStrokeCount(s.strokeCount);
  }

  onAdditionalStrokeData(s) {
    this.publish({ power: s.power });
    this.onStrokeCount(s.strokeCount);
  }

  // Both stroke messages carry the count. Announce any stroke the drive signal missed (a dropped notification).
  onStrokeCount(count) {
    this.publish({ strokeCount: count });
    if (count === this._lastCount) return;
    const already = Math.min(this.drivesAnnounced ?? 0, Math.max(0, count - (this._lastCount ?? count)));
    this.countStrokes(count, already);
    this.drivesAnnounced = Math.max(0, (this.drivesAnnounced ?? 0) - already);
  }
}
