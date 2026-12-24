# RFX-mod · Interactive anatomy

An offline 3D study of RFX-mod, the reversed-field pinch in Padova, Italy, as it ran from 2004 to 2016. Open **index.html** in a browser with WebGL. Keep the CSS files, `vendor/`, `data.js` and `machine.js` beside it. **RFX-mod.html** is the same page in one file. Create it with `node checks/pack.mjs`.

Nothing has to be installed. Links to sources need internet access. Hand input loads MediaPipe on demand and uses the camera locally. Voice input uses the speech service of the browser, which may send audio off the device. Both start only when you switch them on.

Reference only. This model explains how the machine is built up. It is not a construction drawing and gives no operating or maintenance instructions.

## What to look at

1. **Cutaway** opens the front in steps. Each layer is cut a little further than the one outside it, so you see coils, saddle coils, steel structure, copper shell, vessel, tiles and plasma in one view.
2. **Look at the wall layers** in the header goes to the face where all layers end on one plane.
3. **Run guide** explains the pinch, the field reversal, the wall layers, feedback control, the helical state, tokamak pulses and RFX-mod2. The **Lawson** tab beside it shows the machine's place on the way to ignition.
4. Choose **Toroidal field coils**, then **Take apart**, to open one coil at its midplane joint.
5. **Install** lists the 49 drawn joints and the parts at each one. It is a reference and not a work instruction.

## Controls

| Action | Mouse, touch or keyboard |
| --- | --- |
| Orbit | Drag, or focus the picture and press the arrow keys |
| Pan | Right-drag, Shift-drag, or Shift with the arrow keys |
| Zoom | Wheel, pinch, or + and − |
| Home view | Home icon or 0 |
| Find a part, value or source | / |
| Inspect | Double-click, the arrow in the list, or select and press I |
| Cutaway | C |
| Explode, and its spread | E, then [ and ] |
| Plasma | P in Cutaway |
| Vacuum vessel | H, or the eye beside Cutaway |
| Next and previous piece | Period and comma |
| Ghost the other parts | G |
| Take apart | T, for the toroidal field coils |
| Keep a sheet beside the part | Click a sub-part. Click again to close it |
| Show or hide the kept sheets | S |
| Zoom to the sub-part | Z, or the target on its sheet |
| Magnifier | L while a part is inspected |
| Go back one level | Esc, and Backspace after following a connection |
| Joints and kit list | Install in the header. Print or save as PDF, or download a CSV file |
| Text size | Settings, up to 2× |
| Share the view | Copy link |

The cube menu changes the appearance: Colour, Greyscale, Blueprint or Hologram.

## Evidence

Every value has a tag. A source number (S1, S2, …) opens the document. **Derived** values show their arithmetic. **Assumed** values are drawing choices. **Awaiting a source** means no opened document gives the value. The source list is in `data.js` and under **Sources** on the page. The research notes with quoted phrases are in `docs/`.

| Drawn from published numbers | Schematic |
| --- | --- |
| Plasma radii (2 m and 0.459 m) | Plasma colour, offset and width of the helix |
| Vessel radii and wall thickness | Solid wall in place of the honeycomb structure |
| Shell thickness, radius, 23° overlap and 2 mm insulation | Where the shell gaps lie |
| Structure thickness and outer radius | Groove shape, skin and pad thickness, where the structure is split |
| 192 saddle coils: centres, radius, section | One band in place of 60 turns |
| 40 magnetising and 16 field shaping coils: position, section, turns | Supports, leads and joints (not drawn) |
| 48 toroidal coils in two halves | Their radii, width and belts |
| 2016 tiles in total | Layout of 72 rings of 28, tile thickness |

Points to know when you use a number:

- **Poloidal coil positions** come from one source, the input file of a public physics model. It is not an engineering drawing. The turn totals and the largest diameters agree with the abstracts of the 1989 design papers.
- **Saddle coil section** comes from the RFX-mod2 file of that model. RFX-mod2 keeps the same coils.
- **Tile count and toroidal coil layout** come from papers on the original RFX.
- **Lawson point:** the survey used here took the ion temperature from the electrons. The original paper calls 2.5 ms an electron confinement time and does not tie it to this shot. Treat the point as an estimate.

## Open data gaps

- Size, conductor, turns and current of the toroidal field coils, and whether RFX-mod kept the steel belts.
- Skin thickness of the vessel wall, number and size of its ports.
- Tile size, thickness and layout.
- Bearing structure, coil supports, busbars, total mass and height.
- A measured ion temperature, and one discharge with density, temperature and global confinement time together.
- Colour of the plasma light.

## Files

| File | Content |
| --- | --- |
| `data.js` | Sources, values, part records, guide, Lawson chart, drawn joints, glossary, omissions |
| `machine.js` | Geometry in centimetres, Z up |
| `index.html` | Viewer: camera, drawing passes, interaction, links, test API `window.__app` |
| `workspace.css`, `device.css`, `fonts.css` | Layout, adaptations, embedded Archivo and Red Hat Mono (OFL) |
| `vendor/` | Three.js r160 with its MIT licence |
| `checks/` | Data check, browser checks, packer |
| `hub/` | Entry and transparent pictures for the Fusion Anatomy Hub |
| `docs/` | Research notes |

## Checks

You need Node 22 or newer and Chrome, Chromium or Edge. Run one browser suite at a time and do not edit files during a run.

```sh
node checks/check-data.mjs data.js --cite-file index.html --release
node checks/check.mjs . checks/smoke.json out/smoke
node checks/check.mjs . checks/parity.json out/parity
node checks/gate/matrix.mjs --states checks/gate/states.json --links "#part=saddle&apart=1;#part=tf&apart=1&step=2;#part=tf&apart=1&sheets=upper-half,upper-belts;#hide=vessel&cut=0&theme=dark;#explode=1;#install=kit;#install=tf-01" > out/gate.json
node checks/check.mjs . out/gate.json out/gate
node checks/pack.mjs
node checks/check.mjs . checks/offline.json out/offline
```

`parity.json` tests the features that every machine of the hub shares. Its three files come from the hub's workbench, so do not edit them here.

Add `--quick` to the matrix command for a short run. In Windows PowerShell 5.1, write the matrix output with `| Out-File -Encoding ascii out/gate.json`. `node hub/render.mjs` makes the hub pictures again. It also needs Python with Pillow.

## Publish

The folder is the site. Any static host works, also under a subfolder. There is no build command. Hand and voice input need HTTPS.

## Credits

Three.js: MIT. Archivo and Red Hat Mono: OFL. Poloidal coil dimensions: read from the FRIDA repository. Details are in [THIRD-PARTY.md](THIRD-PARTY.md). This project is independent of Consorzio RFX.
