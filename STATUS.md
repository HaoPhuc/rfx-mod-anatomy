# RFX-mod: status

Date: 2026-12-23. This file is for whoever continues the work.

## Done

- Page, data, checks, README, AGENTS, packed file `RFX-mod.html`, hub entry and hub pictures.
- An independent source review. Its 13 corrections are in the page and in the research notes.
- A hands-on review of the running page. Its ten viewer bugs are fixed. `checks/viewer.js` guards them: the old viewer fails 17 of its checks.

## Last check counts

- Data check in release mode: 10 sections passed, 0 warnings, 0 failures.
- Smoke: 226 PASS, 0 FAIL. Full gate, four themes: 2604 PASS, 0 FAIL in 47 scenarios, no exemptions. Offline: 70 PASS, 0 FAIL.
- `checks/gate/layout.js` differs from the skill's copy: a control cut by the edge of a scrolled panel is scrolled into view before the pointer test.

## Left

- Not tested: Firefox, Safari, a real phone, voice and hand input.
- GitHub repository, website and hub entry. `url`, `href` and `repo` in `hub/hub-entry.json` follow the published address.
