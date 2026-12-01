// MRCD map, sketch 8: town and Hollins Farm (wireframe), redrawn to fit the agreed story of 1 December 2026.
// Morning: the town loop (High Street or Market, lunch at the Smokehouse, the other way home).
// Afternoon: along the main road past the petrol station, then the footpath (pond and bench) or the lane
// (the long shed) out to Hollins Farm, and back the other way. Ring numbers are the encounter numbers
// (e1-e8 in garden.json; see docs/word-sets-4-8.md).
// Runs as-is in the tldraw connector's exec (receives editor, createShapeId, toRichText).
// Only frame, geo, line and text shapes. Place IDs follow the map brief: stop-<name>.

const P = 'm8-';
const W = 1440, H = 1560;
const OX = 1600; // drawn to the right of sketch 7 on the shared canvas
const TRAIL = 'red';
const RING = 'green';

const old = editor.getCurrentPageShapes().filter(s => s.id.startsWith('shape:' + P)).map(s => s.id);
if (old.length) editor.deleteShapes(old);

const FRAME = createShapeId(P + 'frame');
editor.createShape({ id: FRAME, type: 'frame', x: OX, y: 0, props: { w: W, h: H, name: 'Sketch 8 · Town and Hollins Farm (wireframe)' } });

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
    id: sid(nm(name)), type: 'line', ...(o.parent === null ? {} : { parentId: FRAME }), x: ox, y: oy, opacity: o.opacity ?? 1,
    props: { color: o.color || 'black', dash: o.dash || 'solid', size: o.size || 's', spline: o.spline || 'line', points, scale: o.scale || 1 },
  });
}
function g(name, shape, x, y, w, h, color, o = {}) {
  editor.createShape({
    id: sid(nm(name)), type: 'geo', ...(o.parent === null ? {} : { parentId: FRAME }), x, y, rotation: o.rotation || 0, opacity: o.opacity ?? 1,
    props: { geo: shape, w, h, color, fill: o.fill || 'fill', dash: o.dash || 'solid', size: o.size || 's' },
  });
}
function gc(name, shape, cx, cy, w, h, rot, color, o = {}) {
  const c = Math.cos(rot), s = Math.sin(rot);
  g(name, shape, cx - (w / 2 * c - h / 2 * s), cy - (w / 2 * s + h / 2 * c), w, h, color, { ...o, rotation: rot });
}
// anchor: 'above' | 'below' (x = centre), 'left' (x = left edge, y = middle), 'right' (x = right edge), 'center'
function text(name, str, x, y, o = {}) {
  const id = sid(nm(name));
  editor.createShape({
    id, type: 'text', ...(o.parent === null ? {} : { parentId: FRAME }), x, y, opacity: o.opacity ?? 1,
    props: { richText: toRichText(str), color: o.color || 'black', size: 's', font: o.font || 'sans', scale: o.scale || 1, autoSize: true, textAlign: o.align || 'middle' },
  });
  const b = editor.getShapePageBounds(id);
  const a = o.anchor || 'above';
  let nx = x - b.w / 2, ny = y - b.h;
  if (a === 'below') ny = y;
  if (a === 'center') ny = y - b.h / 2;
  if (a === 'left') { nx = x; ny = y - b.h / 2; }
  if (a === 'right') { nx = x - b.w; ny = y - b.h / 2; }
  editor.updateShape({ id, type: 'text', x: nx, y: ny });
}
// a place's name with its encounter underneath
function place(name, title, sub, x, y, anchor = 'above') {
  if (anchor === 'above') {
    text(name + '-sub', sub, x, y, { anchor: 'above', scale: 0.72, color: 'grey' });
    text(name + '-name', title, x, y - 19, { anchor: 'above' });
  } else if (anchor === 'below') {
    text(name + '-name', title, x, y, { anchor: 'below' });
    text(name + '-sub', sub, x, y + 25, { anchor: 'below', scale: 0.72, color: 'grey' });
  } else {
    const al = anchor === 'left' ? 'start' : 'end';
    text(name + '-name', title, x, y - 11, { anchor, align: al });
    text(name + '-sub', sub, x, y + 11, { anchor, align: al, scale: 0.72, color: 'grey' });
  }
}
function ring(name, x, y, label, spare) {
  g(name, 'ellipse', x - 16, y - 16, 32, 32, spare ? 'grey' : RING, { fill: 'semi', size: spare ? 'm' : 'l', dash: spare ? 'dotted' : 'solid' });
  if (label) text(name + '-num', label, x, y, { anchor: 'center', scale: 0.72 });
}
function person(x, y, color) {
  g(null, 'oval', x - 6, y - 22, 12, 22, color, { opacity: 0.85 });
  g(null, 'ellipse', x - 5, y - 33, 10, 10, color, { opacity: 0.85 });
}
function conifer(x, y, w, h, color) {
  g(null, 'rectangle', x - 4, y - 12, 8, 12, 'orange', { opacity: 0.55 });
  g(null, 'triangle', x - w / 2, y - 12 - h, w, h, color, { opacity: 0.85 });
}
function truck(name, x, y, flip) {            // x, y = top-left of the box; slatted sides
  const cabX = flip ? x - 28 : x + 74;
  g(name + '-box', 'rectangle', x, y, 72, 34, 'grey', { opacity: 0.6 });
  for (let k = 1; k < 4; k++) line(name + '-slat' + k, [[x + 4, y + k * 8.5], [x + 68, y + k * 8.5]], { color: 'white', size: 's' });
  g(name + '-cab', 'rectangle', cabX, y + 10, 26, 24, 'violet', { opacity: 0.6 });
  g(name + '-wh1', 'ellipse', x + 8, y + 30, 13, 13, 'black', { opacity: 0.7 });
  g(name + '-wh2', 'ellipse', x + 50, y + 30, 13, 13, 'black', { opacity: 0.7 });
  g(name + '-wh3', 'ellipse', cabX + 7, y + 30, 13, 13, 'black', { opacity: 0.7 });
}

// ---------- Home (start, and encounter 8) ----------
g('home-roof', 'triangle', 85, 470, 130, 58, 'red', { opacity: 0.7 });
g('home-body', 'rectangle', 97, 526, 106, 80, 'yellow', { opacity: 0.6 });
g('home-door', 'rectangle', 113, 564, 24, 42, 'orange', { opacity: 0.75 });
g('home-window', 'rectangle', 158, 544, 28, 22, 'light-blue', { opacity: 0.7 });
place('home', 'Home', 'start  ·  8 dinner tonight', 150, 464);

// ---------- High Street (2: butcher's window) ----------
const shops = [
  { w: 84, h: 112, c: 'yellow' }, { w: 90, h: 104, c: 'light-blue', butcher: true }, { w: 96, h: 142, c: 'light-violet' },
  { w: 100, h: 126, c: 'light-green' }, { w: 82, h: 114, c: 'yellow' },
];
let sx = 440; const BASE = 272;
shops.forEach((s, i) => {
  g('shop' + i, 'rectangle', sx, BASE - s.h, s.w, s.h, s.c, { opacity: 0.5 });
  g('shop' + i + '-top', 'rectangle', sx - 3, BASE - s.h - 8, s.w + 6, 10, s.c, { opacity: 0.85 });
  g('shop' + i + '-door', 'rectangle', sx + s.w / 2 - 9, BASE - 32, 18, 32, 'grey', { opacity: 0.7 });
  g('shop' + i + '-win', 'rectangle', sx + 10, BASE - s.h + 18, s.w - 20, 22, 'light-blue', { opacity: 0.55 });
  const ay = BASE - 58, aw = s.w - 8;
  if (s.butcher) {
    const n = 6, sw = aw / n;
    for (let k = 0; k < n; k++) g('shop' + i + '-aw' + k, 'rectangle', sx + 4 + k * sw, ay, sw, 14, k % 2 ? 'white' : 'red', { opacity: k % 2 ? 1 : 0.8, fill: k % 2 ? 'semi' : 'fill' });
  } else {
    g('shop' + i + '-aw', 'rectangle', sx + 4, ay, aw, 14, s.c, { opacity: 0.9 });
  }
  sx += s.w + 6;
});
place('high-street', 'High Street', "2 butcher's window", 575, 106);

// ---------- Market (3: vegan stall) ----------
const stalls = [{ x: 520, y: 392, c: 'light-red' }, { x: 618, y: 412, c: 'green' }, { x: 716, y: 388, c: 'yellow' }];
stalls.forEach((s, i) => {
  g('stall' + i + '-canopy', 'trapezoid', s.x, s.y, 84, 26, s.c, { opacity: 0.8 });
  line('stall' + i + '-pl', [[s.x + 8, s.y + 26], [s.x + 8, s.y + 62]], { color: 'grey' });
  line('stall' + i + '-pr', [[s.x + 76, s.y + 26], [s.x + 76, s.y + 62]], { color: 'grey' });
  g('stall' + i + '-table', 'rectangle', s.x + 2, s.y + 46, 80, 14, 'orange', { opacity: 0.55 });
  for (let k = 0; k < 4; k++) g('stall' + i + '-fruit' + k, 'ellipse', s.x + 10 + k * 17, s.y + 38, 10, 9, ['light-green', 'orange', 'yellow', 'light-red'][(k + i) % 4], { opacity: 0.85 });
});
person(560, 488, 'blue'); person(706, 492, 'violet'); person(812, 478, 'light-violet');
place('market', 'Market', '3 vegan stall', 660, 382);

// ---------- Smokehouse (1: lunch with Sam) ----------
g('smoke-1', 'ellipse', 1276, 262, 20, 15, 'grey', { opacity: 0.35 });
g('smoke-2', 'ellipse', 1288, 234, 28, 20, 'grey', { opacity: 0.3 });
g('smoke-3', 'ellipse', 1304, 200, 36, 26, 'grey', { opacity: 0.25 });
g('sh-chimney', 'rectangle', 1270, 280, 20, 50, 'black', { opacity: 0.6 });
g('sh-body', 'rectangle', 1150, 330, 152, 106, 'orange', { opacity: 0.55 });
g('sh-roof', 'rectangle', 1140, 318, 172, 16, 'black', { opacity: 0.6 });
g('sh-door', 'rectangle', 1168, 388, 26, 48, 'black', { opacity: 0.45 });
g('sh-win1', 'rectangle', 1212, 356, 30, 24, 'yellow', { opacity: 0.8 });
g('sh-win2', 'rectangle', 1254, 356, 30, 24, 'yellow', { opacity: 0.8 });
[[1204, 494], [1274, 504]].forEach(([x, y], i) => {
  g('sh-umb' + i, 'triangle', x - 24, y - 44, 48, 18, 'light-red', { opacity: 0.8 });
  line('sh-pole' + i, [[x, y - 26], [x, y]], { color: 'grey' });
  g('sh-table' + i, 'ellipse', x - 14, y - 8, 28, 9, 'grey', { opacity: 0.6 });
});
person(1186, 502, 'violet'); person(1224, 502, 'blue');
place('smokehouse', 'Smokehouse', '1 lunch with Sam', 1206, 310);


// ---------- scenery ----------
conifer(1370, 640, 40, 70, 'light-green'); conifer(1404, 656, 30, 50, 'green');
conifer(250, 470, 30, 52, 'light-green');
conifer(1250, 1330, 40, 66, 'light-green'); conifer(1290, 1346, 32, 52, 'green');
conifer(80, 1010, 34, 56, 'light-green'); conifer(112, 1024, 28, 46, 'green');
// hedges along the lane
[[760, 850], [830, 872], [900, 900], [1030, 1166], [990, 1226]].forEach(([x, y], i) =>
  g('hedge' + i, 'cloud', x, y, 64, 26, 'green', { opacity: 0.35 }));

// ---------- the roads (grey bands under the trail): the main road and the lane ----------
const ROAD = { color: 'grey', size: 'xl', spline: 'cubic', opacity: 0.22 };
const HOME = [150, 640], J = [300, 590];
const PETROL = [420, 842], FORK = [570, 892];
const POND = [430, 1096], SHED = [986, 1040], FARM = [726, 1328], SPARE = [520, 1262];
line('road-main', [HOME, [196, 732], [300, 812], PETROL, FORK], ROAD);
line('road-lane', [FORK, [720, 916], [880, 962], SHED, [1004, 1170], [910, 1296], FARM], ROAD);

// ---------- Petrol station (7: the truck at the pumps, on the way back; quiet on the way out) ----------
g('ps-slab', 'rectangle', 336, 806, 250, 9, 'grey', { opacity: 0.35 });
line('ps-post-l', [[356, 756], [356, 806]], { color: 'grey', size: 'm' });
line('ps-post-r', [[476, 756], [476, 806]], { color: 'grey', size: 'm' });
g('ps-canopy', 'rectangle', 340, 738, 152, 20, 'yellow', { opacity: 0.85 });
g('ps-stripe', 'rectangle', 340, 752, 152, 6, 'red', { opacity: 0.7 });
[392, 444].forEach((x, i) => {
  g('ps-pump' + i, 'rectangle', x - 12, 766, 24, 40, 'grey', { opacity: 0.65 });
  g('ps-screen' + i, 'rectangle', x - 7, 772, 14, 9, 'light-blue', { opacity: 0.8 });
});
truck('pump-truck', 506, 762, true);
place('petrol', 'Petrol station', '7 on the way back  ·  quiet on the way out', 430, 726);

// ---------- the fork: a fingerpost ----------
line('post', [[598, 820], [598, 872]], { color: 'orange', size: 'm' });
g('post-sign', 'rectangle', 600, 816, 86, 18, 'orange', { opacity: 0.7 });
text('post-text', 'Hollins Farm', 643, 825, { anchor: 'center', scale: 0.5, color: 'white' });

// ---------- Pond with a bench, on the footpath (5: a headline on your phone) ----------
g('pond', 'ellipse', 150, 1118, 250, 96, 'light-blue', { opacity: 0.45 });
g('pond-inner', 'ellipse', 182, 1134, 186, 60, 'light-blue', { opacity: 0.25 });
g('duck-body', 'ellipse', 236, 1156, 28, 15, 'grey', { fill: 'semi' });
g('duck-head', 'ellipse', 256, 1144, 12, 12, 'grey', { fill: 'semi' });
gc('duck-beak', 'triangle', 272, 1150, 8, 9, Math.PI / 2, 'orange');
g('willow', 'cloud', 524, 1022, 88, 58, 'light-green', { opacity: 0.6 });
g('bench-back', 'rectangle', 460, 1080, 52, 6, 'orange', { opacity: 0.8 });
g('bench-seat', 'rectangle', 456, 1092, 60, 7, 'orange', { opacity: 0.9 });
line('bench-leg1', [[462, 1099], [462, 1112]], { color: 'orange', size: 'm' });
line('bench-leg2', [[510, 1099], [510, 1112]], { color: 'orange', size: 'm' });
place('pond', 'Bench by the pond', '5 a headline on your phone', 398, 1072, 'right');

// ---------- The long shed on the lane, Hollins Unit 2 (6: shed and truck) ----------
const rot = -0.3, cx = 1166, cy = 1060, L = 250;
const nrm = [-Math.sin(rot), Math.cos(rot)], u = [Math.cos(rot), Math.sin(rot)];
gc('shed-wall', 'rectangle', cx + nrm[0] * 35, cy + nrm[1] * 35, L, 18, rot, 'grey', { opacity: 0.75 });
gc('shed-roof', 'rectangle', cx, cy, L, 52, rot, 'grey', { opacity: 0.42 });
line('shed-ridge', [[cx - u[0] * (L / 2 - 12), cy - u[1] * (L / 2 - 12)], [cx + u[0] * (L / 2 - 12), cy + u[1] * (L / 2 - 12)]], { color: 'black', dash: 'dashed', size: 's', opacity: 0.55 });
g('shed-gate', 'rectangle', 1030, 1020, 6, 30, 'grey', { opacity: 0.8 });
truck('lane-truck', 790, 902);
place('shed', 'Long shed, Hollins Unit 2', '6 shed and truck', 1180, 1140, 'below');

// ---------- Hollins Farm: the pen, the barn and the farm shop (4: farm open day) ----------
g('pen-ground', 'rectangle', 540, 1396, 150, 70, 'yellow', { opacity: 0.3 });
g('pen-fence', 'rectangle', 540, 1396, 150, 70, 'orange', { fill: 'none', size: 'm', opacity: 0.8 });
for (let k = 0; k <= 5; k++) {
  const px = 540 + k * 30;
  line('post-t' + k, [[px, 1388], [px, 1402]], { color: 'orange', size: 'm', opacity: 0.8 });
  line('post-b' + k, [[px, 1460], [px, 1474]], { color: 'orange', size: 'm', opacity: 0.8 });
}
g('piglet1', 'ellipse', 566, 1420, 26, 15, 'light-red', { opacity: 0.75 });
g('piglet2', 'ellipse', 604, 1436, 24, 14, 'light-red', { opacity: 0.7 });
g('piglet3', 'ellipse', 640, 1416, 24, 14, 'light-red', { opacity: 0.65 });
person(530, 1420, 'violet'); person(516, 1428, 'light-violet');
g('barn-roof', 'triangle', 700, 1360, 82, 32, 'red', { opacity: 0.8 });
g('barn-body', 'rectangle', 707, 1392, 68, 74, 'red', { opacity: 0.55 });
g('barn-door', 'rectangle', 728, 1428, 26, 38, 'white', { fill: 'semi', opacity: 0.95 });
g('shop-body', 'rectangle', 792, 1410, 96, 56, 'light-green', { opacity: 0.55 });
g('shop-roof', 'rectangle', 786, 1400, 108, 12, 'green', { opacity: 0.8 });
g('shop-door', 'rectangle', 808, 1430, 20, 36, 'grey', { opacity: 0.7 });
g('shop-win', 'rectangle', 840, 1426, 38, 18, 'light-blue', { opacity: 0.6 });
for (let k = 0; k < 4; k++) gc('bunting' + k, 'triangle', 800 + k * 26, 1388 + (k % 2) * 2, 12, 10, Math.PI, ['red', 'yellow', 'light-blue', 'light-green'][k % 4], { opacity: 0.85 });
place('farm', 'Hollins Farm', '4 open day: the pen and the farm shop', 716, 1490, 'below');

// ---------- Woods by the footpath: scenery, and a spare place for a later encounter ----------
conifer(330, 1396, 46, 76, 'green'); conifer(372, 1388, 52, 88, 'light-green'); conifer(414, 1404, 44, 70, 'green');
conifer(292, 1412, 40, 60, 'light-green'); conifer(452, 1414, 38, 56, 'light-green');
place('woods', 'Woods', 'spare: a later encounter?', 270, 1330, 'right');

// ---------- the paths (dashed trail) ----------
const T = { color: TRAIL, dash: 'dashed', size: 'l', spline: 'cubic' };
const HS = [575, 300], MK = [640, 524], SH = [1110, 420];
line('path-home', [HOME, [222, 630], J], T);
line('path-high-street', [J, [330, 470], [400, 346], HS, [770, 292], [960, 312], [1062, 362], SH], T);
line('path-market', [J, [430, 566], MK, [840, 504], [1010, 470], SH], T);
line('path-main-road', [HOME, [196, 732], [300, 812], PETROL, FORK], T);
line('path-footpath', [FORK, [520, 966], [452, 1040], POND, [470, 1190], SPARE, [612, 1322], FARM], T);
line('path-lane', [FORK, [720, 916], [880, 962], SHED, [1004, 1170], [910, 1296], FARM], T);

ring('stop-home', ...HOME, '8');
ring('stop-high-street', ...HS, '2'); ring('stop-market', ...MK, '3'); ring('stop-smokehouse', ...SH, '1');
ring('stop-petrol', ...PETROL, '7'); ring('stop-pond', ...POND, '5'); ring('stop-shed', ...SHED, '6'); ring('stop-farm', ...FARM, '4');
ring('spare-woods', ...SPARE, null, true);

// ---------- notes under the map ----------
const NY = H + 34;
text('note-morning', 'Morning: Home → High Street or Market → lunch at the Smokehouse → the other way home.', OX + 20, NY, { anchor: 'left', align: 'start', scale: 0.8, parent: null });
text('note-afternoon', 'Afternoon: the main road past the petrol station → the footpath or the lane to Hollins Farm → the other way back → home for dinner.', OX + 20, NY + 28, { anchor: 'left', align: 'start', scale: 0.8, parent: null });
text('note-key', 'Numbers are the encounter numbers (see Word sets 4–8). The petrol station is passed twice: quiet on the way out, the truck on the way back.', OX + 20, NY + 58, { anchor: 'left', align: 'start', scale: 0.72, color: 'grey', parent: null });
text('note-key2', 'Grey bands are roads; the footpath crosses fields. Dotted ring: a spare place for a later encounter. Wireframe only: shapes and colours are placeholders.', OX + 20, NY + 80, { anchor: 'left', align: 'start', scale: 0.72, color: 'grey', parent: null });

editor.zoomToFit();
return { shapes: editor.getCurrentPageShapes().length };
