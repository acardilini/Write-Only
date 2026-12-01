// MRCD map, sketch 6: the walk as a place (after the owner's hand drawing of 1 December 2026).
// Flat trail-map style from the owner's reference. Runs as-is in the tldraw connector's exec
// (receives editor, createShapeId, toRichText). Only frame, geo, line and text shapes.

const P = 'm6-';
const W = 1440, H = 1270;
const TRAIL = 'red';     // the paths, drawn as the reference's dashed trail
const RING = 'green';    // waypoint rings, as in the reference

const old = editor.getCurrentPageShapes().filter(s => s.id.startsWith('shape:' + P)).map(s => s.id);
if (old.length) editor.deleteShapes(old);

const FRAME = createShapeId(P + 'frame');
editor.createShape({ id: FRAME, type: 'frame', x: 0, y: 0, props: { w: W, h: H, name: 'Sketch 6 · The walk as a place' } });

// ---------- helpers ----------
const DIG = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const key = i => 'a' + DIG[i + 1];
const sid = n => createShapeId(P + n);
let auto = 0;
const nm = n => n || ('s' + auto++);

function line(name, pts, o = {}) {
  const [ox, oy] = pts[0];
  const points = {};
  pts.forEach(([x, y], i) => { const k = key(i); points[k] = { id: k, index: k, x: x - ox, y: y - oy }; });
  editor.createShape({
    id: sid(nm(name)), type: 'line', parentId: FRAME, x: ox, y: oy, opacity: o.opacity ?? 1,
    props: { color: o.color || 'black', dash: o.dash || 'solid', size: o.size || 's', spline: o.spline || 'line', points, scale: o.scale || 1 },
  });
}
// flat shape: fill and outline in one colour unless told otherwise
function g(name, shape, x, y, w, h, color, o = {}) {
  editor.createShape({
    id: sid(nm(name)), type: 'geo', parentId: FRAME, x, y, rotation: o.rotation || 0, opacity: o.opacity ?? 1,
    props: { geo: shape, w, h, color, fill: o.fill || 'fill', dash: o.dash || 'solid', size: o.size || 's' },
  });
}
// the same, rotated about its centre
function gc(name, shape, cx, cy, w, h, rot, color, o = {}) {
  const c = Math.cos(rot), s = Math.sin(rot);
  const x = cx - (w / 2 * c - h / 2 * s), y = cy - (w / 2 * s + h / 2 * c);
  g(name, shape, x, y, w, h, color, { ...o, rotation: rot });
}
function text(name, str, x, y, o = {}) {
  const id = sid(nm(name));
  editor.createShape({
    id, type: 'text', parentId: FRAME, x, y, opacity: o.opacity ?? 1,
    props: { richText: toRichText(str), color: o.color || 'black', size: 's', font: o.font || 'sans', scale: o.scale || 1, autoSize: true, textAlign: 'middle' },
  });
  const b = editor.getShapePageBounds(id);
  const a = o.anchor || 'above';
  let nx = x - b.w / 2, ny = y - b.h;
  if (a === 'below') ny = y;
  if (a === 'left') { nx = x; ny = y - b.h / 2; }
  editor.updateShape({ id, type: 'text', x: nx, y: ny });
}
function ring(name, x, y) {
  g(name, 'ellipse', x - 15, y - 15, 30, 30, RING, { fill: 'semi', size: 'l' });
}
function person(x, y, color) {          // x, y = feet
  g(null, 'oval', x - 6, y - 22, 12, 22, color, { opacity: 0.85 });
  g(null, 'ellipse', x - 5, y - 33, 10, 10, color, { opacity: 0.85 });
}
function conifer(x, y, w, h, color) {   // x, y = base of trunk
  g(null, 'rectangle', x - 4, y - 12, 8, 12, 'orange', { opacity: 0.55 });
  g(null, 'triangle', x - w / 2, y - 12 - h, w, h, color, { opacity: 0.85 });
}

// ---------- the pond (inside the lower loop) ----------
g('pond', 'ellipse', 680, 820, 330, 118, 'light-blue', { opacity: 0.45 });
g('pond-inner', 'ellipse', 720, 840, 250, 78, 'light-blue', { opacity: 0.25 });
// duck
g('duck-body', 'ellipse', 858, 866, 30, 16, 'grey', { fill: 'semi' });
g('duck-head', 'ellipse', 880, 853, 13, 13, 'grey', { fill: 'semi' });
gc('duck-beak', 'triangle', 897, 860, 8, 9, Math.PI / 2, 'orange');
line('ripple-1', [[836, 888], [900, 888]], { color: 'light-blue', size: 's' });
line('ripple-2', [[850, 896], [888, 896]], { color: 'light-blue', size: 's' });

// ---------- Home ----------
g('home-roof', 'triangle', 103, 72, 124, 56, 'red', { opacity: 0.7 });
g('home-body', 'rectangle', 115, 126, 100, 78, 'yellow', { opacity: 0.6 });
g('home-door', 'rectangle', 132, 162, 24, 42, 'orange', { opacity: 0.75 });
g('home-window', 'rectangle', 174, 144, 26, 22, 'light-blue', { opacity: 0.7 });
text('home-label', 'Home', 165, 66);

// ---------- High Street: a row of shops, one of them the butcher's ----------
const shops = [
  { w: 84, h: 112, c: 'yellow' }, { w: 96, h: 142, c: 'light-violet' }, { w: 90, h: 104, c: 'light-blue', butcher: true },
  { w: 100, h: 128, c: 'light-green' }, { w: 82, h: 116, c: 'yellow' },
];
let sx = 392; const BASE = 298;
shops.forEach((s, i) => {
  g('shop' + i, 'rectangle', sx, BASE - s.h, s.w, s.h, s.c, { opacity: 0.5 });
  g('shop' + i + '-top', 'rectangle', sx - 3, BASE - s.h - 8, s.w + 6, 10, s.c, { opacity: 0.85 });
  g('shop' + i + '-door', 'rectangle', sx + s.w / 2 - 9, BASE - 32, 18, 32, 'grey', { opacity: 0.7 });
  g('shop' + i + '-win', 'rectangle', sx + 10, BASE - s.h + 18, s.w - 20, 22, 'light-blue', { opacity: 0.55 });
  // awning over the shop window: plain, or red and white stripes for the butcher's
  const ay = BASE - 58, aw = s.w - 8;
  if (s.butcher) {
    const n = 6, sw = aw / n;
    for (let k = 0; k < n; k++) g('shop' + i + '-aw' + k, 'rectangle', sx + 4 + k * sw, ay, sw, 14, k % 2 ? 'white' : 'red', { opacity: k % 2 ? 1 : 0.8, fill: k % 2 ? 'semi' : 'fill' });
  } else {
    g('shop' + i + '-aw', 'rectangle', sx + 4, ay, aw, 14, s.c, { opacity: 0.9 });
  }
  sx += s.w + 6;
});
text('highst-label', 'High Street', 600, 134);

// ---------- Market (inside the upper loop) ----------
const stalls = [
  { x: 432, y: 500, c: 'light-red' }, { x: 532, y: 528, c: 'green' }, { x: 628, y: 494, c: 'yellow' },
];
stalls.forEach((s, i) => {
  g('stall' + i + '-canopy', 'trapezoid', s.x, s.y, 84, 26, s.c, { opacity: 0.8 });
  line('stall' + i + '-pl', [[s.x + 8, s.y + 26], [s.x + 8, s.y + 64]], { color: 'grey' });
  line('stall' + i + '-pr', [[s.x + 76, s.y + 26], [s.x + 76, s.y + 64]], { color: 'grey' });
  g('stall' + i + '-table', 'rectangle', s.x + 2, s.y + 46, 80, 14, 'orange', { opacity: 0.55 });
  for (let k = 0; k < 4; k++) g('stall' + i + '-fruit' + k, 'ellipse', s.x + 10 + k * 17, s.y + 38, 10, 9, ['light-green', 'orange', 'yellow', 'light-red'][(k + i) % 4], { opacity: 0.85 });
});
person(470, 600, 'blue'); person(500, 604, 'violet'); person(640, 606, 'light-violet'); person(716, 574, 'blue');
text('market-label', 'Market', 545, 484);

// ---------- Smokehouse ----------
g('smoke-1', 'ellipse', 1138, 382, 20, 15, 'grey', { opacity: 0.35 });
g('smoke-2', 'ellipse', 1150, 354, 28, 20, 'grey', { opacity: 0.3 });
g('smoke-3', 'ellipse', 1166, 320, 36, 26, 'grey', { opacity: 0.25 });
g('sh-chimney', 'rectangle', 1132, 400, 20, 50, 'black', { opacity: 0.6 });
g('sh-body', 'rectangle', 1010, 452, 152, 106, 'orange', { opacity: 0.55 });
g('sh-roof', 'rectangle', 1000, 440, 172, 16, 'black', { opacity: 0.6 });
g('sh-door', 'rectangle', 1030, 510, 26, 48, 'black', { opacity: 0.45 });
g('sh-win1', 'rectangle', 1074, 478, 30, 24, 'yellow', { opacity: 0.8 });
g('sh-win2', 'rectangle', 1116, 478, 30, 24, 'yellow', { opacity: 0.8 });
// terrace: two tables with umbrellas, two people at one
[[1062, 606], [1132, 616]].forEach(([x, y], i) => {
  g('sh-umb' + i, 'triangle', x - 24, y - 44, 48, 18, 'light-red', { opacity: 0.8 });
  line('sh-pole' + i, [[x, y - 26], [x, y]], { color: 'grey' });
  g('sh-table' + i, 'ellipse', x - 14, y - 8, 28, 9, 'grey', { opacity: 0.6 });
});
person(1044, 614, 'violet'); person(1082, 614, 'blue');
text('smokehouse-label', 'Smokehouse', 1066, 430);

// ---------- Animal shed: long, low, no windows ----------
const rot = -0.6, cx = 392, cy = 950, L = 340;
const u = [Math.cos(rot), Math.sin(rot)], nrm = [-Math.sin(rot), Math.cos(rot)];
gc('shed-wall', 'rectangle', cx + nrm[0] * 37, cy + nrm[1] * 37, L, 20, rot, 'grey', { opacity: 0.75 });
gc('shed-roof', 'rectangle', cx, cy, L, 54, rot, 'grey', { opacity: 0.42 });
line('shed-ridge', [[cx - u[0] * (L / 2 - 12), cy - u[1] * (L / 2 - 12)], [cx + u[0] * (L / 2 - 12), cy + u[1] * (L / 2 - 12)]], { color: 'black', dash: 'dashed', size: 's', opacity: 0.55 });
text('shed-label', 'Animal shed', 290, 846);

// ---------- Pig farm & petting zoo ----------
g('pen-ground', 'rectangle', 760, 1112, 164, 74, 'yellow', { opacity: 0.3 });
g('pen-fence', 'rectangle', 760, 1112, 164, 74, 'orange', { fill: 'none', size: 'm', opacity: 0.8 });
for (let k = 0; k <= 6; k++) {
  const px = 760 + k * (164 / 6);
  line('post-t' + k, [[px, 1104], [px, 1118]], { color: 'orange', size: 'm', opacity: 0.8 });
  line('post-b' + k, [[px, 1180], [px, 1194]], { color: 'orange', size: 'm', opacity: 0.8 });
}
g('pig-body', 'ellipse', 806, 1134, 50, 28, 'light-red', { opacity: 0.75 });
g('pig-head', 'ellipse', 846, 1130, 22, 20, 'light-red', { opacity: 0.75 });
g('pig-snout', 'ellipse', 863, 1137, 9, 8, 'light-red', { opacity: 0.95 });
g('barn-roof', 'triangle', 934, 1086, 86, 34, 'red', { opacity: 0.8 });
g('barn-body', 'rectangle', 942, 1120, 70, 66, 'red', { opacity: 0.55 });
g('barn-door', 'rectangle', 964, 1148, 26, 38, 'white', { fill: 'semi', opacity: 0.95 });
text('farm-label', 'Pig farm & petting zoo', 886, 1204, { anchor: 'below' });

// ---------- Petrol station ----------
g('ps-slab', 'rectangle', 1172, 880, 184, 10, 'grey', { opacity: 0.35 });
line('ps-post-l', [[1192, 800], [1192, 880]], { color: 'grey', size: 'm' });
line('ps-post-r', [[1336, 800], [1336, 880]], { color: 'grey', size: 'm' });
g('ps-canopy', 'rectangle', 1176, 782, 176, 22, 'yellow', { opacity: 0.85 });
g('ps-stripe', 'rectangle', 1176, 798, 176, 6, 'red', { opacity: 0.7 });
[1226, 1290].forEach((x, i) => {
  g('ps-pump' + i, 'rectangle', x - 13, 836, 26, 44, 'grey', { opacity: 0.65 });
  g('ps-screen' + i, 'rectangle', x - 8, 842, 16, 10, 'light-blue', { opacity: 0.8 });
});
text('petrol-label', 'Petrol station', 1264, 902, { anchor: 'below' });

// ---------- trees ----------
conifer(1128, 1196, 52, 92, 'green');
conifer(1172, 1176, 60, 110, 'light-green');
conifer(1214, 1200, 48, 84, 'green');
conifer(1252, 1180, 54, 100, 'light-green');
conifer(1196, 1226, 44, 70, 'light-green');

// ---------- the paths: the dashed trail from the reference ----------
const T = { color: TRAIL, dash: 'dashed', size: 'l', spline: 'cubic' };
const HOME = [165, 248], J1 = [242, 300], HS = [600, 330], MK = [392, 610], J2 = [662, 700], SH = [1000, 672];
const SHED = [585, 902], FARM = [850, 1072], PETROL = [1110, 870];
line('path-home', [HOME, [200, 282], J1], T);
line('path-high-street', [J1, [400, 326], HS, [800, 330], [878, 362], [904, 452], [930, 572], SH], T);
line('path-market', [J1, [250, 402], [292, 512], MK, [520, 664], J2, [840, 692], SH], T);
line('path-loop', [J2, [600, 790], SHED, [622, 1000], [722, 1058], FARM, [990, 1050], [1080, 980], PETROL, [1090, 760], SH], T);

// waypoint rings at each place on the walk
ring('stop-home', ...HOME); ring('stop-high-street', ...HS); ring('stop-market', ...MK); ring('stop-smokehouse', ...SH);
ring('stop-shed', ...SHED); ring('stop-farm', ...FARM); ring('stop-petrol', ...PETROL);

editor.zoomToFit();
return { shapes: editor.getCurrentPageShapes().length };
