# Moving the game to WebGPU

Andy, 2026-12-28: "Writing to web GPU sounds sensible surely? The benefits sound worth it?" and "Will it let us push fidelity further too". **Not decided yet: a trial first.**

## What it would bring

- Choosing what to draw on the graphics card (compute shaders), which a Nanite-style cluster renderer needs.
- three.js's WebGPU effects: contact shade (GTAO), bounced light (SSGI), sun shafts, steadier edges (TRAA).
- Waves, spray and grass worked out by compute shaders in place of our drawing tricks.

It does not make detail. The survey stops at 1 m.

## What it would cost

- three.js's WebGPU renderer takes no `onBeforeCompile` and no `ShaderMaterial`: 16 files that hold shaders, about 2,150 lines in all, would be carried over to its node language.
- It can cost the page more time with many separate objects:
  [one user's test](https://discourse.threejs.org/t/webgpurenderer-2x-slower-cpu-and-5-10x-slower-first-frame-than-webglrenderer-on-many-mesh-scenes-r183-same-on-both-backends/91904) had 9.7 ms against 4.5 for 4,000
  meshes. Andy's phone already spends 10 of its 16.7 ms there.
- Chrome has it on Windows, and on Android 12 and later with ARM graphics ([status](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)). The same renderer falls back to WebGL 2, without compute.

## The trial

`webgpu.html`, apart from the game: 1 km round Peninnis Head from the 1 m squares, with the game's boulder positions and new, finer boulders (up to 74,000 triangles each). Stone, turf and a stand-in sea in
three.js's node language; one sun shadow map; contact shade and TRAA. Buttons switch to WebGL 2 with the same renderer, turn the effects off, and time four views for copying.

- It draws in headless Chromium with a software graphics card, effects included. **Not yet run on a real one.**
- Boulders and lichen are made up from how granite weathers, not from a photograph of these stones.
- Clusters are not in it. [three-virtual-geometry](https://github.com/elad12390/three-virtual-geometry) (MIT, first published October 2026) is the candidate; adding it waits on Andy.

## To decide after it

Move if WebGPU on the PC and the phone is no slower than WebGL 2 with the same scene. Then: the renderer and the plain materials, the land and buildings, plants, the sky and sea, and shadows, each compared in stills before the
old way is deleted.
