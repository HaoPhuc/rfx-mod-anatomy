# RFX-mod: status

Date: 2026-12-24. This file is for whoever continues the work.

## Done

- Page, data, checks, README, AGENTS, packed file `RFX-mod.html`, hub entry and hub pictures.
- An independent source review. Its 13 corrections are in the page and in the research notes.
- A hands-on review of the running page. Its ten viewer bugs are fixed. `checks/viewer.js` guards them: the old viewer fails 17 of its checks.
- The features that all machines of the hub share: sheets beside the part, magnifier, zoom to a sub-part, the Lawson tab and the Install view. They are on the branch `feature-parity`, not merged.

## Last check counts

- Data check in release mode: 12 sections passed, 0 warnings, 0 failures.
- Parity: 68 PASS, 0 FAIL. Smoke: 241 PASS, 0 FAIL. Offline: 70 PASS, 0 FAIL.
- Full gate, four themes: 2633 PASS, 0 FAIL in 50 scenarios. The two checks on the size of the picture are skipped while Install is open, because Install covers the picture.
- `checks/gate/layout.js` differs from the skill's copy: a control cut by the edge of a scrolled panel is scrolled into view before the pointer test.

## Left

- Not tested: Firefox, Safari, a real phone, voice and hand input, printed Install sheets.
- Merging `feature-parity` into `main`, which is live, and publishing it. In `hub/hub-entry.json`, `url`, `href` and `repo` follow the published address.
