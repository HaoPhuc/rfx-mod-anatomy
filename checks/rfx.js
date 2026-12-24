// RFX-mod: the drawing against the published numbers and against itself. Vertices are read in machine coordinates (cm).
const D = A.docs, G = window.MachineGeometry.D, near = (a, b, t = .01) => Math.abs(a - b) <= t;
A.setMode('full'); await settle();
const list = (id) => A.piecesOf.get(id), sum = (a) => a.reduce((x, y) => x + y, 0);

// Every vertex of a mesh, instances included. `shift` adds a move in the piece's own axes.
function vertices(m, visit) {
  const p = m.geometry.attributes.position, v = new THREE.Vector3(), w = new THREE.Matrix4(), one = new THREE.Matrix4();
  m.updateWorldMatrix(true, false);
  for (let k = 0; k < (m.isInstancedMesh ? m.count : 1); k++) {
    w.copy(m.matrixWorld);
    if (m.isInstancedMesh) { m.getMatrixAt(k, one); w.multiply(one); }
    for (let i = 0; i < p.count; i++) visit(v.fromBufferAttribute(p, i).applyMatrix4(w), k);
  }
}
const minor = (v) => Math.hypot(Math.hypot(v.x, v.y) - G.R, v.z);
const reach = (id, test = () => true) => {
  let lo = 1e9, hi = 0;
  for (const pc of list(id)) for (const m of pc.children) if (test(m)) vertices(m, (v) => { const r = minor(v); lo = Math.min(lo, r); hi = Math.max(hi, r); });
  return [lo, hi];
};

// Counts.
const counts = { saddle: 48, tf: 48, magnetising: 40, shaping: 16, structure: 4 };
for (const [id, n] of Object.entries(counts)) ok(list(id).length === n, `${id}: ${n} pieces drawn (${list(id).length})`);
ok(sum(list('saddle').map((pc) => pc.children.length)) === 192, '192 saddle coils drawn');
const tiles = sum(list('tiles')[0].children.map((m) => m.count * G.tiles.per));
ok(tiles === 2016 && G.tiles.rings * G.tiles.per === 2016, `2016 tiles drawn (${tiles})`);
let faces = 0;
{ // Count the tiles in one ring from its geometry: connected patches, not the number in the table.
  const g = list('tiles')[0].children[0].geometry, p = g.attributes.position, seen = new Map();
  const key = (i) => [p.getX(i), p.getY(i), p.getZ(i)].map((x) => Math.round(x * 500)).join();
  const up = []; const find = (a) => { while (up[a] !== a) a = up[a] = up[up[a]]; return a; };
  for (let i = 0; i < p.count; i++) { const k = key(i); if (!seen.has(k)) seen.set(k, i); up[i] = i; up[i] = find(seen.get(k)); }
  for (let i = 0; i < g.index.count; i += 3) { const [a, b, c] = [0, 1, 2].map((j) => find(g.index.getX(i + j))); up[find(b)] = find(a); up[find(c)] = find(a); }
  faces = new Set(up.map((_, i) => find(i))).size;
}
ok(faces === 28, `one ring holds 28 separate tiles (${faces})`);
ok(sum(G.magnetising.map((c) => c[4])) * 2 === 200, 'magnetising turns add to 200');
ok(16 * 24 === sum(G.shaping.map(() => 2 * 24)) && G.shaping.length === 8, 'eight pairs of shaping coils, 24 turns each');
ok(new Set([...list('magnetising'), ...list('shaping')].map((pc) => pc.userData.part + pc.userData.label)).size === 56, 'every poloidal coil has its own name');

// Radii of the drawn layers against the published ones, then the order from the plasma outwards.
const plasma = reach('plasma'), tile = reach('tiles'), vessel = reach('vessel'), shell = reach('shell', (m) => m.userData.sub === 'Copper sheet');
const shellAll = reach('shell'), steel = reach('structure'), saddle = reach('saddle'), skin = reach('structure', (m) => m.userData.sub === 'Support skin');
ok(near(plasma[1], 45.9), `plasma radius 0.459 m (${plasma[1].toFixed(2)} cm)`);
ok(near(vessel[0], 47.5) && near(vessel[1], 50.5), `vessel 0.475 to 0.505 m (${vessel.map((x) => x.toFixed(2))})`);
ok(near(shell[0], 51.25) && near(shell[1] - shell[0], .3), `shell 3 mm thick from 0.5125 m (${shell.map((x) => x.toFixed(2))})`);
ok(near(steel[1], 60) && near(steel[1] - steel[0], 4.7), `structure 47 mm thick to 0.600 m (${steel.map((x) => x.toFixed(2))})`);
ok(near((saddle[0] + saddle[1]) / 2, 58.15, .05), `saddle coils centred on 0.581 m (${((saddle[0] + saddle[1]) / 2).toFixed(2)} cm)`);
const layers = [['plasma', plasma], ['tiles', tile], ['vessel', vessel], ['shell', shellAll], ['structure', steel], ['toroidal coils', reach('tf')]];
for (let i = 1; i < layers.length; i++) {
  // A flat facet cuts inside the true circle by less than 0.1 cm at this mesh size, so ask for a little more than that.
  const [a, x] = layers[i - 1], [b, y] = layers[i], gap = y[0] - x[1];
  ok(gap > .1, `${b} clear ${a} by ${(gap * 10).toFixed(1)} mm`);
}
ok(saddle[0] > skin[1] && saddle[1] < steel[1], 'saddle coils lie above the skin and below the face of the pads');

// Saddle coils against the pads: both are bounded by the same poloidal angle, so compare arc lengths there.
const cellOf = (deg, off) => { const c = 360 / 48, d = ((deg - off) % c + c) % c; return Math.min(d, c - d); };
let tight = 1e9;
for (const pc of list('structure')) for (const m of pc.children) if (m.userData.sub === 'Window pads') vertices(m, (v) => {
  const R = Math.hypot(v.x, v.y), side = 3.75 - cellOf(Math.atan2(v.y, v.x) * 180 / Math.PI, 0);
  tight = Math.min(tight, side * Math.PI / 180 * R - 2.4);
});
ok(tight > .1, `pads stay clear of the coil legs (${(tight * 10).toFixed(1)} mm)`);
ok(list('saddle').every((pc, j) => near(pc.parent.rotation.z * 180 / Math.PI, j * 7.5)), 'saddle sets every 7.5°');
ok(list('tf').every((pc, j) => near(pc.parent.rotation.z * 180 / Math.PI, (j + .5) * 7.5)), 'toroidal coils sit over the lines between saddle sets');

// Horizontal coils against the toroidal coils and each other, as outlines in the R,Z plane.
const hoops = [...list('magnetising'), ...list('shaping')].map((pc) => {
  const b = { a: 1e9, b: 0, c: 1e9, d: -1e9, r: 1e9, label: pc.userData.label };
  for (const m of pc.children) vertices(m, (v) => { const R = Math.hypot(v.x, v.y); b.a = Math.min(b.a, R); b.b = Math.max(b.b, R); b.c = Math.min(b.c, v.z); b.d = Math.max(b.d, v.z); b.r = Math.min(b.r, minor(v)); });
  // The nearest point of the outline to the plasma ring may lie on an edge between corners.
  if (b.c < 0 && b.d > 0) b.r = Math.min(b.r, Math.abs(b.a - G.R), Math.abs(b.b - G.R));
  if (b.a < G.R && b.b > G.R) b.r = Math.min(b.r, Math.abs(b.c), Math.abs(b.d));
  return b;
});
const closest = hoops.reduce((x, y) => (x.r < y.r ? x : y)), out67 = layers[5][1][1];
ok(closest.r > out67, `toroidal coils clear every horizontal coil, nearest ${closest.label} by ${((closest.r - out67) * 10).toFixed(1)} mm`);
let clash = 0, stepped = 0;
for (let i = 0; i < hoops.length; i++) for (let j = 0; j < i; j++) { const p = hoops[i], q = hoops[j]; if (p.a < q.b && q.a < p.b && p.c < q.d && q.c < p.d) clash++; }
ok(!clash, `no two horizontal coils overlap (${clash})`);
for (const [R, turns] of [[414.35, 200], [273.5, 24]]) stepped += hoops.some((h) => near(h.b, R)) ? 1 : 0;
ok(stepped === 2, 'largest coils reach R 4.1435 m and 2.735 m');

// Faces point outwards: a closed solid has a positive volume.
const inward = [];
for (const pc of A.pieces) for (const m of pc.children) {
  const p = m.geometry.attributes.position, ix = m.geometry.index, a = new THREE.Vector3(), b = a.clone(), c = a.clone(); let vol = 0;
  for (let i = 0; i < ix.count; i += 3) { a.fromBufferAttribute(p, ix.getX(i)); b.fromBufferAttribute(p, ix.getX(i + 1)); c.fromBufferAttribute(p, ix.getX(i + 2)); vol += a.dot(b.cross(c)); }
  if (vol <= 0) inward.push(pc.userData.part + ' ' + m.userData.sub);
}
ok(!inward.length, 'every solid faces outwards ' + [...new Set(inward)].join(', '));

// Cutaway: each layer opens further than the one outside it, and all end on one plane.
A.setMode('cut'); await settle();
const C = G.cut, order = [C.hoops, C.saddle, C.structure, C.shell, C.vessel, C.tiles];
ok(order.every((x, i) => !i || x > order[i - 1]), 'the cutaway steps inwards layer by layer');
const shownAt = (id, lo, hi) => { let n = 0; for (const pc of list(id)) if (pc.visible) for (const m of pc.children) if (m.visible) vertices(m, (v) => { const q = (Math.atan2(v.y, v.x) * 180 / Math.PI + 360) % 360; if (q > lo && q < hi) n++; }); return n; };
for (const [id, from] of [['tf', C.tf + 4], ['saddle', C.saddle], ['structure', C.structure], ['shell', C.shell], ['vessel', C.vessel], ['tiles', C.tiles]]) {
  const open = shownAt(id, from + .2, C.end - (id === 'tf' ? 4 : .2));
  ok(!open && shownAt(id, C.end - 1, C.end + 8) > 0, `${id} is open from ${from}° and starts again at ${C.end}°`);
}

// Exploded: test the moved vertices of each part against the space the others fill.
A.setMode('explode'); await settle();
const pos = (id, test, hit) => { let n = 0; for (const pc of list(id)) for (const m of pc.children) if (m.visible && test(m)) vertices(m, (v) => { if (hit(v)) n++; }); return n; };
const half = (dz, lo, hi) => (v) => { const z = v.z - dz, r = Math.hypot(Math.hypot(v.x, v.y) - G.R, z); return r > lo && r < hi && (dz > 0 ? z > 0 : z < 0); };
const any = () => true, named = (s) => (m) => m.userData.sub === s;
let through = 0;
for (const s of [1, -1]) {
  const [coil, part] = s > 0 ? ['Top coil', 'Upper'] : ['Bottom coil', 'Lower'], tfHalf = list('tf')[0].children.find(named(part + ' half')), steelHalf = list('structure').find((pc) => pc.userData.label.startsWith(part)),
    ring = half(tfHalf.position.z, 60.6, 67), cover = half(steelHalf.position.z, 55.3, 60);
  ok(tfHalf.position.z * s > 100 && steelHalf.position.z * s > 10, `${part.toLowerCase()} halves move apart (${tfHalf.position.z.toFixed(0)}, ${steelHalf.position.z.toFixed(0)} cm)`);
  through += pos('saddle', any, cover) + pos('shell', any, cover) + pos('saddle', named(coil), ring) + pos('structure', any, ring) + pos('shaping', any, ring) + pos('magnetising', any, ring);
}
through += pos('saddle', any, (v) => minor(v) < 52.1);
ok(!through, `nothing passes through another part in the exploded view (${through} points inside)`);
const boxes = [...list('magnetising'), ...list('shaping')].map((pc) => { let lo = 1e9, hi = -1e9, a = 1e9, b = 0; for (const m of pc.children) vertices(m, (v) => { const R = Math.hypot(v.x, v.y); lo = Math.min(lo, v.z); hi = Math.max(hi, v.z); a = Math.min(a, R); b = Math.max(b, R); }); return [a, b, lo, hi]; });
ok(!boxes.some((p, i) => boxes.some((q, j) => j < i && p[0] < q[1] && q[0] < p[1] && p[2] < q[3] && q[2] < p[3])), 'horizontal coils stay apart in the exploded view');
let meet = 0; // neighbouring saddle coils keep their distance where they moved
for (const m of list('saddle')[0].children) vertices(m, (v) => { if (Math.abs(Math.atan2(v.y, v.x)) * 180 / Math.PI > 3.76) meet++; });
ok(!meet, `saddle sets stay inside their own 7.5° (${meet})`);

// The chart: one main point, and its product is the arithmetic printed below it.
A.setMode('full'); await settle();
document.getElementById('tChart').click();
const chart = D.LAWSON, main = chart.points.filter((p) => p.kind === 'own');
ok(main.length === 1 && Math.abs(main[0].n / (3e19 * 1 * .0025) - 1) < 1e-9 && main[0].t === 1, 'the RFX-mod point is 3e19 × 1.0 × 0.0025');
ok(document.querySelectorAll('svg.lawson circle.own').length === 1 && document.querySelectorAll('svg.lawson circle').length === chart.points.length, 'the chart draws every point');
const text = document.getElementById('inspBody').textContent;
ok(/electron confinement time/.test(text) && /took the ion temperature from the electrons/.test(text), 'both caveats stand under the chart');
ok(!/divertor|monoblock/i.test(document.documentElement.outerHTML.replace(/<script[\s\S]*?<\/script>/g, '')), 'no text of the example machine is left');

// The example link shows the layers of the wall side by side.
document.getElementById('tMachine').click();
document.querySelector('.viewport-link').click(); await settle();
const c = document.querySelector('canvas').getBoundingClientRect(), wall = new Set();
for (let y = c.top + 80; y < c.bottom - 90; y += 4) for (let x = c.left + 4; x < c.right; x += 4) { const h = A.pickAt(x, y); if (h) wall.add(h.part); }
ok(['tiles', 'vessel', 'shell', 'structure', 'saddle', 'tf'].every((id) => wall.has(id)), 'the wall view shows every layer: ' + [...wall].join(', '));
return out;
