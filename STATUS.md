# Status

Read this first when resuming. Order of work: finish and commit RFX-mod, then build ZETA in `../zeta-anatomy`.

## Done

- The fusion-machine-anatomy workbench is copied here. Its unmodified WEST suite passed once (169 PASS, 0 FAIL).
- `index.html` no longer holds WEST-only code. Names, guide steps, key figures, help and the Lawson chart are read
  from `MACHINE_DOCS.UI` in `data.js`. Scene scale comes from `MachineGeometry.D.scene`, the overview drawing from
  `MachineGeometry.art(D)`, and the plasma from `D.plasma` (circular section, optional helical core).

## Not done

- Research notes: `docs/research-machine.md` and `docs/research-coils.md` here, `docs/research.md` in ZETA.
- `data.js` and `machine.js` are still the WEST example, so the page does not run yet.
- Still WEST in `index.html`: the title, the tab icon, the header drawing and the heading.
- Checks, README, AGENTS, hub entry and renders.

## Plan for the drawing

- Cutaway opens the layers in a staircase, so each one is visible: coils, saddle coils, structure, shell, vessel, tiles,
  plasma.
- Every size needs a source tag or `assumed`. Internals that are not public are labelled schematic on the page.

## Rules

Work only in this folder and `../zeta-anatomy`. Local commits only. Run browser checks one at a time. Preview port 5204.
