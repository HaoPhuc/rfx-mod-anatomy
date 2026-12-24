// Regressions of the shared viewer, found by hand in December 2026. Runs on any machine: parts are taken from the data.
const D = A.docs, by = (id) => document.getElementById(id), ids = D.PARTS.map((p) => p.id);
const solid = ids.filter((id) => id !== 'plasma'), first = solid[0], vesselId = A.vesselIds[0];
const cam = () => JSON.stringify([A.goal.az, A.goal.el, A.goal.zoom, ...A.goal.target.toArray()].map((v) => +v.toFixed(2)));
const box = () => ids.map((p) => A.screenRectOf(p)).reduce((a, r) => ({ left: Math.min(a.left, r.left), right: Math.max(a.right, r.right), top: Math.min(a.top, r.top), bottom: Math.max(a.bottom, r.bottom) }));
// Framed: inside the free part of the view and not lost in it.
const framed = () => { const b = box(), f = freeRect(); return inside(b, f, 3) && Math.max((b.right - b.left) / (f.right - f.left), (b.bottom - b.top) / (f.bottom - f.top)) > .8; };
const wheel = () => { const c = document.querySelector('canvas'), r = c.getBoundingClientRect(); c.dispatchEvent(new WheelEvent('wheel', { deltaY: -500, clientX: r.left + r.width * .4, clientY: r.top + r.height * .45, bubbles: true, cancelable: true })); };
await settle();

// Zoom of an inspected part survives a link and a panel that folds. An untouched view is fitted again.
A.inspect(first); await settle();
ok(/fit=1/.test(A.linkOf()), 'a view framed by the page says so in its link');
wheel(); await settle();
const zoomed = cam(), link = A.linkOf();
ok(!/fit=1/.test(link), 'a zoomed view does not');
by('bPanels').click(); await settle(); ok(cam() === zoomed, 'folding the panel keeps the zoom of an inspected part');
by('openInsp').click(); await settle();
A.endInspect(); A.applyLink(link); await settle(); ok(cam() === zoomed, 'the link brings the zoom back');
A.endInspect(); by('bHome').click(); await settle();

// Sheets never take the zoom from the user, and the page frames the part beside them.
{
  const part = Object.keys(D.ORDER)[0], subs = [...new Set(A.piecesOf.get(part)[0].children.map((m) => m.userData.sub))];
  A.inspect(part); A.setApart(true); await settle(); A.keep(subs[0]); await settle();
  ok(inside(A.screenRectOf(part), freeRect(), 3), 'the part is framed beside the first sheet');
  A.showMe(subs[0]); await settle(); ok(/show=/.test(A.linkOf()), 'zooming to a sub-part is in the link');
  const l = A.linkOf(), c = cam(); A.endInspect(); A.applyLink(l); await settle(); ok(cam() === c && A.linkOf() === l, 'and the link brings it back');
  A.back(); await settle(); ok(!/show=/.test(A.linkOf()) && A.iso.apart, 'Esc first leaves that zoom');
  wheel(); await settle(); const z = cam(); A.unkeep(subs[0]); await settle(); ok(cam() === z, 'closing a sheet keeps the zoom');
  A.keep(subs[1]); by('bSheets').click(); by('bSheets').click(); await settle(); ok(cam() === z, 'and so do keeping one and hiding them');
  A.unkeep(subs[1]); A.goal.az = 0; A.goal.el = 89; A.setApart(true); await settle();
  if (!by('bTurn').hidden) { by('bTurn').click(); await settle(); ok(by('bTurn').hidden, 'Turn to see gives a view across the parts'); } else ok(true, 'the parts are seen side by side from above');
  A.endInspect(); by('bHome').click(); await settle();
}

// Explode switched while a part is inspected.
A.setMode('full'); A.inspect(first); await settle(); by('bExplode').click(); by('bDone').click(); await settle();
ok(A.state.explode && framed(), 'exploded during inspection: the whole machine is framed afterwards');
A.inspect(first); await settle(); by('bExplode').click(); by('bDone').click(); await settle();
ok(!A.state.explode && framed(), 'assembled during inspection: framed too');
A.setMode('explode'); await settle(); A.select('plasma'); await settle();
ok(A.state.cut && !A.state.explode && framed(), 'selecting the plasma while exploded frames the cutaway');

// The user's zoom survives the Cutaway button.
A.select(null); by('bHome').click(); await settle(); wheel(); await settle();
const near = cam(); by('bCut').click(); await settle(); ok(cam() === near, 'Cutaway keeps the zoom'); by('bHome').click(); by('bCut').click(); await settle();

// Nothing invisible stays selected, and such a link reopens as it was.
A.setMode('cut'); A.setPlasma(true); A.select('plasma'); A.setMode('explode'); await settle();
ok(!A.state.select && !/select=/.test(A.linkOf()), 'exploding clears the selected plasma');
A.applyLink('#select=plasma&cut=0'); await settle(); ok(!A.state.cut && !A.state.select, 'a link keeps its own mode');
A.setMode('cut'); A.setPlasma(false); A.inspect('plasma'); A.endInspect(); await settle();
ok(!A.state.select, 'plasma switched off: not selected after inspection'); A.setPlasma(true);
if (vesselId) {
  A.inspect(vesselId); await settle(); by('tMachine').click();
  document.querySelector(`#list [data-part="${vesselId}"] .eye`).click(); by('bDone').click(); await settle();
  ok(!A.state.select && !/select=/.test(A.linkOf()), 'a part hidden during inspection is not selected afterwards');
  by('tMachine').click(); document.querySelector(`#list [data-part="${vesselId}"] .eye`).click(); await settle();
}

// Focus and roles.
by('tMachine').click(); A.select(null); by('tMachine').click();
const eyeOf = () => document.querySelector(`#list [data-part="${first}"] .eye`);
if (eyeOf().offsetWidth) { eyeOf().focus(); eyeOf().click(); ok(document.activeElement === eyeOf(), 'the eye keeps the focus'); eyeOf().click(); }
ok(by('list').getAttribute('role') === 'tree' && document.querySelectorAll('#list .ti[role=treeitem][aria-label]').length === ids.length, 'component rows have a role and a name');
ok(document.querySelectorAll('#stage[tabindex="0"], canvas[tabindex="0"]').length === 1, 'the picture is one tab stop');
by('stage').focus(); const az = A.goal.az; by('stage').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); await settle();
ok(A.goal.az !== az, 'arrow keys turn the machine from that tab stop');

// Search reaches sheets and sources, and the study reference gives each sheet its owner.
const search = (q) => { by('search').value = q; by('search').dispatchEvent(new Event('input')); return [...document.querySelectorAll('#list [data-part]')].map((e) => e.dataset.part); };
const [key, sheet] = Object.entries(D.SUBDOCS).find(([, d]) => d.note), owner = key.split('|')[0];
ok(search(sheet.note.slice(0, 24)).includes(owner), `search finds the note of a sheet (${owner})`);
const row = D.PARTS.flatMap((p) => p.specs.map((r) => [p.id, [].concat(r[2]).find((t) => /^S\d/.test(t))])).find((r) => r[1]);
ok(search(D.SOURCES.find((s) => s.id === row[1]).title.slice(0, 20)).includes(row[0]), `search finds a source title (${row[1]})`);
search('');
dispatchEvent(new Event('beforeprint'));
const doc = by('printDoc'), order = [...doc.querySelectorAll('.ref-parts h2,.ref-parts h3')], misplaced = [];
let own = null;
for (const h of order) { if (h.tagName === 'H2') own = D.PARTS.find((p) => p.name === h.textContent)?.id; else if (![...A.piecesOf.get(own)].some((pc) => pc.children.some((m) => D.SUBDOCS[A.sheetKey(own, m.userData.sub)]?.title === h.textContent))) misplaced.push(h.textContent); }
ok(order.filter((h) => h.tagName === 'H3').length >= Object.keys(D.SUBDOCS).length && !misplaced.length, 'the printed reference lists every sheet under its part ' + misplaced.join(', '));
ok(D.UI.guide.every((g) => doc.textContent.includes(g.text)) && D.LAWSON.notes.every((n) => doc.textContent.includes(n[0])) && doc.textContent.includes(D.INSTALL.RELEASE.statusNote) && D.NOT_DRAWN.every((n) => doc.textContent.includes(n[1])), 'it tells the guide, the chart, the drawn joints and what is not drawn');
ok(getComputedStyle(doc).display === 'none', 'and stays off the screen');
dispatchEvent(new Event('afterprint')); ok(!by('printDoc'), 'and is removed after printing');
by('tsDocs').onclick(); ok(/<html lang="en">.*name="viewport"/.test(await (await fetch(by('tsDocs').href)).text()), 'the download has a language and a viewport');
const keyColours = () => { by('bLegend').click(); const c = [...document.querySelectorAll('#contents p')].map((p) => p.style.borderLeftColor); by('closeDialog').click(); return c.join(); };
A.setTheme('lab'); const colour = keyColours(); A.setTheme('greyscale'); ok(keyColours() !== colour, 'the material key follows the appearance'); A.setTheme('lab');

// Left for the real key presses that follow in smoke.json: focus on a control that removes itself.
A.select(first); await settle(); by('bClearSelected').focus();
return out;
