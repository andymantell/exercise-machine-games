# Lining up a photograph

Find where the photograph was taken from, which way it looks and its lens, so that the survey drawn from there falls on the photo. Usually somebody has stood the camera roughly by hand (`view` in in/P<no>.json, `by` "you"): it is normally within a few metres and looks the right way, so start from it and tighten it.

`view` is {eye: [x, y, z, x, y, z] (the camera, then a point it looks at), angle: degrees seen from top to bottom of the photo, tilt: degrees the camera leaned sideways}. The camera looks at the middle of the photo.

The tools are in w/: `cd w` first. The photo is w/p<no>.jpg and the view w/v<no>.json, which the tools read and write. Pixels in the tools are ALWAYS on the photo scaled to 960 wide.

1. `python3 what.py NO ../out/a.jpg` draws the outlines of the buildings the present view sees over the photo (left), and the survey from the same place (right), and lists the buildings. Look at it first. Look at the photo closer up too.
2. Pick 5 to 10 fixed points you are certain of in both, near and far, spread over the photo: corners of roofs and walls, ridge ends, chimneys. `python3 pl4.py ../tmp/plan.png x0,z0,size` draws a plan of the survey's heights with outlines, ids and a grid; `python3 -c "import loc;loc.num(x0,z0,x1,z1)"` prints heights at each metre; `loc.G(x,z)` is the ground, `loc.S(x,z,r)` the highest within r metres.
3. `import loc; loc.loc(NO, [((x,y,z),px,py),...], span=6, f0=690, h=1.6)` fits place, direction and lens from those points, with the eye h metres over the ground (h=1.6 standing). `f0` is the lens in pixels at 960 wide: 690 is a 26 mm phone, 1330 a 50 mm. It prints how far each point is out and writes v<NO>.json. Free the lens (`fw` smaller) or height (`hw` smaller) if the points ask for it. For photos from the air: `f997.air(no, H, [(point,px,py)], [x,y,z,yaw,pitch,0,f], hz=horizon row)`, yaw and pitch in radians, H the height of the photo at 960 wide.
4. Run what.py again and look. Buildings you did NOT use as points must land too. If they do not, the fit is wrong however small its errors: a point is mistaken, or the camera stood further back with a longer lens.

What has caught people out:
- Tops in the survey are ridges or chimneys. Tie eaves to eaves heights, 1 to 3 m lower.
- Photos are often taken with 50 to 110 mm, from 100 to 200 m further back than they look. Let the lens go long (f0 up to 3000).
- Never drop a landmark because it does not fit: more often it is right and the fit is wrong.
- The survey is from 2023: newer extensions, felled or grown trees and moved sheds will differ. The survey has 1 m cells, so walls are only good to about a metre.
- The camera may be at knee height, or tilted a few degrees. A slanting horizon means tilt.
- A free fit wanders into the sea or the air. Keep the eye tied to the ground unless the photo is plainly from a drone, boat or balcony.

what.py's picture has two halves side by side: look at one half with a `box` at 960 wide, not at both at 1900.

If the points fit only when the middle of the photo is moved, the photo was cropped or straightened, and `view` cannot hold that. Do not go on trying: hand in the best centred view as "rough", and say how far and which way the middle is out.

Good enough: named buildings within about 6 pixels at 960 wide, for photos taken close to a building about 10, and buildings not used as points land as well. If you cannot reach that in about 25 turns, hand in ok false with the best you have and why.

Hand in: out/check.jpg, made by what.py from the final view, and result:
{"view": {"eye": [6 numbers], "angle": n, "tilt": n}, "error_px": typical error, "points": how many points, "sure": "good" | "rough", "moved_m": how far from the view given, "buildings": [ids you recognised with certainty], "doubts": "..."}
