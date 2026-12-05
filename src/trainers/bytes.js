// Reads little-endian fields in order from a notification's DataView (Bluetooth GATT values are little-endian).
export class Reader {
  constructor(view) {
    this.view = view instanceof DataView ? view : new DataView(Uint8Array.from(view).buffer);
    this.at = 0;
  }
  get left() { return this.view.byteLength - this.at; }
  u8() { return this.view.getUint8(this.at++); }
  u16() { const v = this.view.getUint16(this.at, true); this.at += 2; return v; }
  s16() { const v = this.view.getInt16(this.at, true); this.at += 2; return v; }
  u24() { const v = this.view.getUint16(this.at, true) | (this.view.getUint8(this.at + 2) << 16); this.at += 3; return v; }
}

// A DataView from a list of bytes; for tests and the simulated trainer.
export const bytes = (...b) => new DataView(Uint8Array.from(b.flat()).buffer);
export const le16 = (v) => [v & 0xff, (v >> 8) & 0xff];
export const le24 = (v) => [v & 0xff, (v >> 8) & 0xff, (v >> 16) & 0xff];
