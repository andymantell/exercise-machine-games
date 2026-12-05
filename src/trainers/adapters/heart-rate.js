// A heart rate strap or watch: the Bluetooth SIG's Heart Rate service (0x180D), Heart Rate Measurement (0x2A37).
// Flags bit 0: the heart rate is uint16 when set, uint8 when clear (org.bluetooth.characteristic
// .heart_rate_measurement in the SIG's GATT Specification Supplement). Not a machine: pair one alongside a
// machine that has no heart rate of its own, and merge the two (see mergeTrainers in index.js).
import { BleTrainer, uuid } from '../ble.js';
import { Reader } from '../bytes.js';

export const HR = { service: 0x180d, measurement: 0x2a37 };

export function parseHeartRate(view) {
  const r = new Reader(view);
  const flags = r.u8();
  return { heartRate: flags & 1 ? r.u16() : r.u8() };
}

export class HeartRateMonitor extends BleTrainer {
  static id = 'heart-rate';
  static label = 'Heart rate monitor';
  static kind = 'heart-rate';
  static bluetooth = { filters: [{ services: [HR.service] }], optionalServices: [HR.service] };
  // Low: many machines also offer the Heart Rate service, and they should be driven as machines.
  static score(services) { return services.has(uuid(HR.service)) ? 1 : 0; }

  async setup() {
    const ok = await this.subscribe(HR.service, HR.measurement, (v) => this.publish(parseHeartRate(v)));
    if (!ok) throw new Error('No heart rate measurement on this device.');
  }
}
