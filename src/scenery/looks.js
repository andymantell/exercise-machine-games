// The finishes of walls and roofs, by the names used in tools/scenery/facts.json and buildings.json.
import { LAYER } from './textures.js';

export const lin = (hex) => [16, 8, 0].map((s) => { const c = ((hex >> s) & 255) / 255; return Math.round(255 * (c < 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); });

// Colours judged by eye from the reference photographs (docs/scenery.md).
export const WALLS = {
  granite: { layer: LAYER.squared, color: lin(0xc9bba4) },
  ashlar: { layer: LAYER.ashlar, color: lin(0xd2c8b6) },
  coursed: { layer: LAYER.coursed, color: lin(0xc6b596) }, // stone laid in rows, browner: the newer walls of Hugh Town
  brownstone: { layer: LAYER.squared, color: lin(0xb8a992) }, // the stone houses on Town Beach
  pinkrender: { layer: LAYER.render, color: lin(0xe6d3c3) },
  limewash: { layer: LAYER.limewash, color: lin(0xf3f0e6) },
  render: { layer: LAYER.render, color: lin(0xefe9da) },
  cream: { layer: LAYER.render, color: lin(0xe6d9b4) },
  peach: { layer: LAYER.render, color: lin(0xebdcc2) },
  palepeach: { layer: LAYER.render, color: lin(0xe8dfce) },
  bluegrey: { layer: LAYER.render, color: lin(0x8d9aab) },
  yellow: { layer: LAYER.render, color: lin(0xe0b552) },
  white: { layer: LAYER.render, color: lin(0xf7f5ee) },
  palegreen: { layer: LAYER.render, color: lin(0xc6d0b0) },
  paleblue: { layer: LAYER.render, color: lin(0xb9ccd4) },
  pink: { layer: LAYER.render, color: lin(0xe2c3b4) },
  grey: { layer: LAYER.render, color: lin(0xb9b6ac) },
  timber: { layer: LAYER.boards, color: lin(0x8d8579) },
  dark: { layer: LAYER.boards, color: lin(0x3f4440) },
  darkred: { layer: LAYER.boards, color: lin(0x7f4a42) },
  greenmetal: { layer: LAYER.sheet, color: lin(0x6f8f76) },
  redhung: { layer: LAYER.render, color: lin(0xf7f5ee), hung: { layer: LAYER.slate, color: lin(0xad7461) } }, // tiles hung upstairs on the long walls
  greyhung: { layer: LAYER.render, color: lin(0xf7f5ee), hung: { layer: LAYER.slate, color: lin(0x8b8a88) } },
  glass: { layer: LAYER.glasshouse, color: lin(0xc9d3d2) },
  concrete: { layer: LAYER.concrete, color: lin(0xb4afa4) },
};
export const COVERS = { // as dark beside the walls as the aerial photographs of 2018 show them
  slate: { layer: LAYER.slate, color: lin(0x565a5f) },
  scantle: { layer: LAYER.slate, color: lin(0x676050) }, // slurried or lichened slate, paler
  asbestos: { layer: LAYER.slate, color: lin(0x77736a) },
  pantile: { layer: LAYER.pantile, color: lin(0x7f4634) },
  brown: { layer: LAYER.slate, color: lin(0x604c3e) },
  sheet: { layer: LAYER.sheet, color: lin(0x7e8480) },
  green: { layer: LAYER.sheet, color: lin(0x4b5f50) },
  felt: { layer: LAYER.concrete, color: lin(0x5d5d59) },
  membrane: { layer: LAYER.concrete, color: lin(0xa9b1b6) }, // pale sheet on a flat roof
  turf: { layer: LAYER.concrete, color: lin(0x6a6238) }, // sedum or turf grown on a flat roof
  glass: { layer: LAYER.glasshouse, color: lin(0xc9d3d2) },
};
