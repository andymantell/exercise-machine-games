// The trainer layer's front door. A game imports from here and nothing else:
//
//   import { connectBluetooth, driveMachine } from './trainers/index.js';
//   button.onclick = async () => { const t = await connectBluetooth(); driveMachine(t, machine); };
//
// To add a machine, write an adapter in adapters/ (docs/trainers.md says how) and register it below. Order does not
// matter: the adapter whose score() is highest for a device drives it.
import { registerAdapter } from './registry.js';
import { FtmsTrainer } from './adapters/ftms.js';
import { Concept2Pm5 } from './adapters/concept2-pm5.js';
import { HeartRateMonitor } from './adapters/heart-rate.js';

registerAdapter(Concept2Pm5);
registerAdapter(FtmsTrainer);
registerAdapter(HeartRateMonitor);

export { Trainer, CadenceStrokes } from './trainer.js';
export { BleTrainer, uuid } from './ble.js';
export { adapters, registerAdapter, requestOptions, pickAdapter, connectBluetooth, describeDevice, UnknownDeviceError } from './registry.js';
export { ConnectPanel } from './connect-panel.js';
export { driveMachine, addHeartRate } from './machine-bridge.js';
export { FtmsTrainer, Concept2Pm5, HeartRateMonitor };
export { SimulatedTrainer } from './adapters/simulated.js';
