// For an eye far above the ground (flying, the photo map). The depth buffer tells near things apart finely and far ones coarsely: with the near
// plane at 0.3 m, 5 km off, sea and seabed closer than about 5 m to each other cannot be told apart and show as streaks. So the near plane goes out with
// the height. The haze is that of the air near the sea, thinner higher up: an eye far up looks through little of it.
export const BY = 0.3; // metres to the near plane for an eye near the ground
export const nearFor = (clear) => Math.min(150, Math.max(BY, (clear - 25) * 0.3)); // 25 m: over the roofs and trees below the eye
const TOP = 700; // m: how fast the haze thins with height (made up, to look right; real haze varies)
export const hazeShare = (clear) => { const h = Math.max(0, clear - 100) / TOP; return h > 0 ? (1 - Math.exp(-h)) / h * 0.75 + 0.25 * Math.exp(-h) : 1; }; // the mean over a look down through it, at most a little less

// env.aloft: how far off the nearest thing in the air is, when there is one (src/air): the near plane stays this side of it.
// Before drawing: `clear` metres from the eye down to the ground or water. Returns what puts the haze back afterwards.
export function fromHigh(camera, env, fog, clear) {
  const near = Math.max(BY, Math.min(nearFor(clear), env.aloft ?? Infinity)); if (Math.abs(camera.near - near) > near * 0.02) { camera.near = near; camera.updateProjectionMatrix(); }
  const u = env.uniforms.uFogDensity, was = u.value; u.value = was * hazeShare(clear); const had = fog?.density; if (fog) fog.density = had * hazeShare(clear);
  return () => { u.value = was; if (fog) fog.density = had; };
}
