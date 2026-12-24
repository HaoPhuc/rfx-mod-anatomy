# AGENTS.md

For every agent that works on this repository. Read it before the first edit.

## What this is

An interactive 3D study of RFX-mod in Padova, as it ran from 2004 to 2016, for university students. It is a study reference and not a simulation. Every number is sourced or tagged, and everything is reference only. `README.md` lists what is published and what is schematic.

## Standing decisions

| Date | Decision |
| --- | --- |
| 2026-12-22 | Keep Colour, Greyscale, Blueprint and Hologram in the appearance menu |
| 2026-12-22 | Unknown values stay empty with `awaiting`. Geometry that is not public is labelled schematic |
| 2026-12-22 | No copied photos, drawings or CAD, unless the licence allows it |
| 2026-12-22 | Local commits only. The user decides about a GitHub repository, pushing and publishing |

## Rules

- Commit, push, open a pull request or publish only when the user asks for that step.
- Every value row in `data.js` has a tag: a source id, `derived` with its arithmetic, `assumed`, `awaiting` (value `null`) or `verify`. The release check fails while a `verify` tag remains.
- Open a source and find the value before you cite it. The source ids follow the order of the `sources` array, so insert a new source with care: every later id moves.
- Do not copy files from the FRIDA repository (S21). It has no licence. Cite its numbers.
- The FRIDA outlines and the coil positions have one source. If a second source disagrees, show both.
- No names, e-mail addresses or local paths in commits, code or docs.
- Give the check counts when you say that something works, and say what was not checked.

## How the drawing works

- `D` in `machine.js` holds every dimension with its source id. Units are centimetres. Toroidal angles run counterclockwise from +X, poloidal angles start at the outboard midplane.
- The cutaway is a staircase. `D.cut` holds the angle where each layer starts to be cut. All layers end at `D.cut.end`, on the line between two saddle coils.
- `mode: 'front'` meshes hide in Cutaway. `mode: 'peel'` meshes hide in Explode too, so the inner layers stay visible.
- `userData.ex` moves a sub-part when its part is taken apart. `userData.exo` moves it in the exploded view.
- `H` hides the vacuum vessel (`VESSEL_VIEW` in `data.js`).
- `UI` in `data.js` holds all texts of the page that belong to this machine, and the guide.
- `LAWSON` in `data.js` holds the Lawson chart. Its notes say how each point was estimated. The ignition line was calculated here and is tagged derived.
- `INSTALL` in `data.js` lists only joints that are drawn. Each kit line names its piece and sub-part in `from`, and the check fails if the model does not have it. Facts that no source gives read "Awaiting owner data".
- Kept sheets stay beside the part in `#hud`. The page moves the camera to make room only while the user has not zoomed.
- `plasmaMaterial()` in `index.html` draws the plasma from `D.plasma`. Its helix is an illustration of the hot region (m = 1, n = 7).

## Checks

The commands are in `README.md`. Run one browser suite at a time and never while files change. `checks/rfx.js` tests this machine: piece counts, turns, layer order, alignment of saddle and toroidal coils, clearances and the chart point. If you change a dimension, change the check only when the source changed.

The test API is `window.__app`. The data is `window.MACHINE_DOCS`. `STATUS.md` holds the last check counts and what is left to do.
