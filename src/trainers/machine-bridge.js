// Feeds a Trainer into the river game's Machine (src/game/machine.js), which takes Machine.stroke(watts) at the
// start of each stroke. Returns a function that unhooks it.
export function driveMachine(trainer, machine) {
  return trainer.on('stroke', (s) => machine.stroke(s.power > 0 ? s.power : undefined));
}

// Copies a heart rate monitor's readings into a machine's samples, for a machine with no heart rate of its own.
export function addHeartRate(trainer, monitor) {
  return monitor.on('sample', (s) => { if (s.heartRate) trainer.publish({ heartRate: s.heartRate }); });
}
