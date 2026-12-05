# Trainers: one input layer, one small adapter per machine

The games never talk to a machine. They listen to a **Trainer** (`src/trainers/`), and an **adapter** turns
one machine's own Bluetooth messages into the same normalised stream for every machine. Adding a machine
is one small file; no game changes.

```
 game (river, ...)  <-  Machine (src/game/machine.js)  <-  driveMachine()  <-  Trainer
                                                                               |-- Concept2Pm5      (Concept2's own protocol)
                                                                               |-- FtmsTrainer      (Bluetooth FTMS: rowers, cross trainers, bikes)
                                                                               |     '-- YourMachine extends FtmsTrainer   (quirks only)
                                                                               |-- HeartRateMonitor (Bluetooth Heart Rate service)
                                                                               '-- SimulatedTrainer (no machine: rows by itself)
```

## What a game receives

Every Trainer emits:

- **`sample`**: the latest numbers, normalised, at the machine's own rate (PM5 every 100 ms, FTMS
  machines typically 1 to 4 times a second). Fields and units are listed at the top of
  `src/trainers/trainer.js`: `power` (W), `strokeRate` (cycles a minute on every machine: strokes, strides
  or revolutions), `cadence` (as the machine counts it), `strokeCount`, `distance` (m), `speed` (m/s),
  `pace` (s/500 m), `heartRate`, `calories`, `elapsed`, `resistance`, `strokePhase`, `driveTime` and more.
  A field the machine doesn't report is `undefined`, never 0.
- **`stroke`** `{ t, power, strokeCount, driveTime? }` as a stroke starts. Where the machine can say when a
  drive starts (PM5), that is when it fires; otherwise when its stroke or stride count ticks (FTMS rowers,
  cross trainers with a stride count); otherwise one per cycle from the rate (bikes, cross trainers without
  strides).
- **`state`**: `connecting`, `connected`, `disconnected`.
- **`raw`** `{ characteristic, bytes }` for every Bluetooth message, for working out a new machine.

In a game:

```js
import { connectBluetooth, driveMachine } from './trainers/index.js';

connectButton.onclick = async () => {          // must be a tap: Chrome asks the user to pick the device
  const trainer = await connectBluetooth();    // opens the chooser, picks the right adapter, connects
  driveMachine(trainer, machine);              // each stroke calls machine.stroke(watts)
  trainer.on('sample', (s) => hud.show(s));
};
```

## What the player sees: the connect panel

`ConnectPanel` (`src/trainers/connect-panel.js`) is a drop-in dialog a game opens from its Connect button:

```js
const panel = new ConnectPanel({ onTrainer: (t) => driveMachine(t, machine), onPlayWithout: () => {} });
connectButton.onclick = () => panel.open();
```

It handles the cases that go wrong, so no game has to:

- **No Web Bluetooth** (Safari, Firefox, an http page): says so, and offers to play without a machine.
- **The machine isn't in Chrome's list** (the player closes the chooser): explains that the list only shows
  machines we can read, and offers to look for every Bluetooth device.
- **A device no adapter knows**: it stays connected for 5 seconds while the player keeps moving, and records
  its maker and model (Device Information service), every service and characteristic the page may read, and
  the first messages each sends. Then it says plainly that the game can't read this machine yet, that they can
  still play without it, and offers **Request support for this machine**: a link to a new GitHub issue
  already filled in (the `machine-support.yml` issue form, which labels it `machine support`). No API or token:
  GitHub asks them to sign in, then they submit. The link is kept under 8,000 characters by dropping raw
  messages, and **Copy details** gives the full report. (`labels=` is not put in the URL: GitHub answers 404
  to anyone without permission to label, so the form adds the label.)
- **A machine that connects but lacks something** (no strokes in 15 s, no power, no heart rate): says what's
  missing and what the game does instead.

## How a device finds its adapter

`connectBluetooth()` asks Chrome for any device that any registered adapter can drive (the union of their
`static bluetooth` filters), connects, lists the services the device really has, and calls each adapter's
`static score(services, name)`. The highest score wins, so a machine-specific adapter (score above 10)
beats the generic FTMS one (10), and a machine that also offers heart rate is still driven as a machine
(heart rate scores 1).

## Writing an adapter

**If the machine speaks FTMS** (most rowers, cross trainers and bikes sold with "works with Kinomap / Zwift"
do), it may need no adapter at all: try it on `trainers.html` first. If something is off, subclass
`FtmsTrainer` and override only what differs:

```js
// src/trainers/adapters/acme-x9.js
import { FtmsTrainer } from './ftms.js';

export class AcmeX9 extends FtmsTrainer {
  static id = 'acme-x9';
  static label = 'Acme X9 cross trainer';
  static score(services, name) { return /^ACME X9/.test(name ?? '') ? 20 : 0; } // above FTMS's 10
  resistanceBytes = 1;                                                          // this one sends one byte
  handle(kind, fields) {                                                        // and reports watts x10
    fields.power /= 10;
    super.handle(kind, fields);
  }
}
```

then register it in `src/trainers/index.js` (`registerAdapter(AcmeX9)`) and add a test with bytes captured
from the machine (the raw log on `trainers.html` gives them).

**If the machine has its own protocol**, extend `BleTrainer` (`src/trainers/ble.js`): declare
`static bluetooth` (the chooser filter and the services you'll read), `static score`, and `setup()`, which
calls `this.subscribe(service, characteristic, handler)` for each characteristic and turns each message
into `this.publish({...normalised fields})` and `this.strokeStarted()` (or `this.countStrokes(count)`).
`concept2-pm5.js` is the worked example. Keep the parsers as plain exported functions so tests can feed
them bytes.

A machine that isn't Bluetooth (USB through WebUSB or WebHID, ANT+, a camera) extends `Trainer` directly:
implement `connect()` and `disconnect()`, then `publish` and `strokeStarted` the same way.

## Sources, and what is verified

- **FTMS** field layouts: the Bluetooth SIG's GATT Specification Supplement, from the SIG's own repository
  (`bitbucket.org/bluetooth-SIG/public`, `gss/org.bluetooth.characteristic.rower_data.yaml`,
  `cross_trainer_data`, `indoor_bike_data`), and UUIDs from its `assigned_numbers`. Read 2026-12-05.
- **One known disagreement:** the Supplement gives Resistance Level as one byte, but qdomyos-zwift, which
  is used with many real machines, reads two bytes in its FTMS rower, bike and cross trainer parsers. We
  read two by default; a subclass can set `resistanceBytes = 1`. It matters because it moves the power field
  that follows it on cross trainers and bikes.
- **Concept2 PM5**: "Concept2 PM CSAFE Communication Definition" revision 0.31, Table 14 (the Bluetooth
  attribute table) and the appendix enums, linked from concept2.com/support/software-development. We read
  0x0031, 0x0032, 0x0035, 0x0036 and set 0x0034 to 100 ms. A stroke is announced when the stroke state
  turns to driving; its power is the previous stroke's, because the PM sends a stroke's power once the
  stroke is done.
- **Heart Rate**: `org.bluetooth.characteristic.heart_rate_measurement` in the same Supplement.
- **Simulated rower** speed from power uses Concept2's `watts = 2.80 / pace^3` (concept2.com watts calculator).
- **Not yet tried on real hardware.** The tests (`test/trainers.test.js`) check every parser against byte
  layouts written out from these documents and run a whole connect through a fake Web Bluetooth device. The
  first real PM5 and the Adidas X-21FD are the next check. I haven't confirmed whether the X-21FD speaks FTMS;
  `trainers.html` will show it.

## Trying a machine on the phone

Open `trainers.html` (from `npm run dev`), tap **Connect a machine**, pick it, and watch the numbers and the
stroke light. **Show every Bluetooth device** lists everything nearby, for a machine no adapter knows yet
(Chrome only lets a page read the services the adapters ask for, so an unknown machine's own services may
not show; the error names those it can see).

Web Bluetooth needs Chrome and a secure page: https, or `localhost`. The dev server on the network is plain
http, so either open it on the phone through `adb reverse tcp:5173 tcp:5173` and `http://localhost:5173/trainers.html`,
or add the computer's address in the phone's `chrome://flags/#unsafely-treat-insecure-origin-as-secure`
(the Chromium security page documents that flag), or serve it over https.
