// MRCD map, sketch 7: the town and country walk (wireframe), from the owner's drawing and answers of 1 December 2026.
// Town loop (High Street or Market, lunch at the Smokehouse), then the country loop in rising intensity,
// then home. Ring numbers are the encounter numbers in encounters.md (e1-e8 in garden.json).
// Runs as-is in the tldraw connector's exec (receives editor, createShapeId, toRichText).
// Only frame, geo, line and text shapes. Place IDs follow the map brief: stop-<name>.

const P = 'm7-';
const W = 1440, H = 1250;
const TRAIL = 'red';
const RING = 'green';

const old = editor.getCurrentPageShapes().filter(s => s.id.startsWith('shape:' + P)).map(s => s.id);
if (old.length) editor.deleteShapes(old);

const FRAME = createShapeId(P + 'frame');
editor.createShape({ id: FRAME, type: 'frame', x: 0, y: 0, props: { w: W, h: H, name: 'Sketch 7 · Town and country walk (wireframe)' } });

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

// ---------- scenery ----------
conifer(52, 800, 38, 64, 'light-green'); conifer(84, 812, 30, 52, 'green');
conifer(1370, 640, 40, 70, 'light-green'); conifer(1404, 656, 30, 50, 'green');
conifer(250, 470, 30, 52, 'light-green');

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

// ---------- Pig farm & petting zoo (4: farm open day) ----------
g('pen-ground', 'rectangle', 340, 820, 150, 70, 'yellow', { opacity: 0.3 });
g('pen-fence', 'rectangle', 340, 820, 150, 70, 'orange', { fill: 'none', size: 'm', opacity: 0.8 });
for (let k = 0; k <= 5; k++) {
  const px = 340 + k * 30;
  line('post-t' + k, [[px, 812], [px, 826]], { color: 'orange', size: 'm', opacity: 0.8 });
  line('post-b' + k, [[px, 884], [px, 898]], { color: 'orange', size: 'm', opacity: 0.8 });
}
g('pig-body', 'ellipse', 368, 842, 46, 26, 'light-red', { opacity: 0.75 });
g('pig-head', 'ellipse', 405, 838, 20, 18, 'light-red', { opacity: 0.75 });
g('piglet', 'ellipse', 436, 858, 24, 14, 'light-red', { opacity: 0.6 });
g('barn-roof', 'triangle', 500, 786, 82, 32, 'red', { opacity: 0.8 });
g('barn-body', 'rectangle', 507, 818, 68, 72, 'red', { opacity: 0.55 });
g('barn-door', 'rectangle', 528, 852, 26, 38, 'white', { fill: 'semi', opacity: 0.95 });
place('farm', 'Pig farm & petting zoo', '4 farm open day', 460, 906, 'below');

// ---------- Pond with a bench (5: headline on your phone) ----------
g('pond', 'ellipse', 662, 846, 300, 104, 'light-blue', { opacity: 0.45 });
g('pond-inner', 'ellipse', 700, 864, 224, 66, 'light-blue', { opacity: 0.25 });
g('duck-body', 'ellipse', 760, 886, 28, 15, 'grey', { fill: 'semi' });
g('duck-head', 'ellipse', 780, 874, 12, 12, 'grey', { fill: 'semi' });
gc('duck-beak', 'triangle', 796, 880, 8, 9, Math.PI / 2, 'orange');
g('bench-back', 'rectangle', 832, 806, 52, 6, 'orange', { opacity: 0.8 });
g('bench-seat', 'rectangle', 828, 818, 60, 7, 'orange', { opacity: 0.9 });
line('bench-leg1', [[834, 825], [834, 838]], { color: 'orange', size: 'm' });
line('bench-leg2', [[882, 825], [882, 838]], { color: 'orange', size: 'm' });
place('pond', 'Bench by the pond', '5 a headline on your phone', 800, 760);

// ---------- Animal shed, and the truck on the road (6: shed and truck) ----------
const rot = -0.42, cx = 1112, cy = 948, L = 250;
const nrm = [-Math.sin(rot), Math.cos(rot)], u = [Math.cos(rot), Math.sin(rot)];
gc('shed-wall', 'rectangle', cx + nrm[0] * 35, cy + nrm[1] * 35, L, 18, rot, 'grey', { opacity: 0.75 });
gc('shed-roof', 'rectangle', cx, cy, L, 52, rot, 'grey', { opacity: 0.42 });
line('shed-ridge', [[cx - u[0] * (L / 2 - 12), cy - u[1] * (L / 2 - 12)], [cx + u[0] * (L / 2 - 12), cy + u[1] * (L / 2 - 12)]], { color: 'black', dash: 'dashed', size: 's', opacity: 0.55 });
truck('road-truck', 1010, 718);
place('shed', 'Animal shed', '6 shed and truck', 1274, 860, 'left');

// ---------- Petrol station (7: the pig truck at the pumps) ----------
g('ps-slab', 'rectangle', 806, 1176, 300, 10, 'grey', { opacity: 0.35 });
line('ps-post-l', [[828, 1124], [828, 1176]], { color: 'grey', size: 'm' });
line('ps-post-r', [[972, 1124], [972, 1176]], { color: 'grey', size: 'm' });
g('ps-canopy', 'rectangle', 812, 1106, 176, 22, 'yellow', { opacity: 0.85 });
g('ps-stripe', 'rectangle', 812, 1122, 176, 6, 'red', { opacity: 0.7 });
[862, 930].forEach((x, i) => {
  g('ps-pump' + i, 'rectangle', x - 13, 1134, 26, 42, 'grey', { opacity: 0.65 });
  g('ps-screen' + i, 'rectangle', x - 8, 1140, 16, 10, 'light-blue', { opacity: 0.8 });
});
truck('pump-truck', 1000, 1132, true);
place('petrol', 'Petrol station', '7 the pig truck at the pumps', 795, 1140, 'right');

// ---------- Woods: scenery, and a spare place for a later encounter ----------
conifer(430, 1204, 46, 76, 'green'); conifer(470, 1192, 52, 88, 'light-green'); conifer(512, 1210, 44, 70, 'green');
conifer(548, 1196, 48, 80, 'light-green'); conifer(492, 1232, 40, 56, 'light-green'); conifer(400, 1226, 36, 52, 'light-green');
place('woods', 'Woods', 'spare: a later encounter?', 372, 1160, 'right');

// ---------- the paths ----------
const T = { color: TRAIL, dash: 'dashed', size: 'l', spline: 'cubic' };
const HOME = [150, 640], J = [300, 590];
const HS = [575, 300], MK = [640, 524], SH = [1110, 420];
const FARM = [470, 742], POND = [800, 790], SHED = [1250, 860], PETROL = [900, 1086], WOODS = [520, 1048];
line('path-home', [HOME, [222, 630], J], T);
line('path-high-street', [J, [330, 470], [400, 346], HS, [770, 292], [960, 312], [1062, 362], SH], T);
line('path-market', [J, [430, 566], MK, [840, 504], [1010, 470], SH], T);
line('path-country', [J, [352, 680], FARM, [640, 772], POND, [960, 772], [1120, 782], SHED, [1262, 990], [1120, 1066], PETROL, [700, 1088], WOODS, [300, 968], [182, 830], HOME], T);

ring('stop-home', ...HOME, '8');
ring('stop-high-street', ...HS, '2'); ring('stop-market', ...MK, '3'); ring('stop-smokehouse', ...SH, '1');
ring('stop-farm', ...FARM, '4'); ring('stop-pond', ...POND, '5'); ring('stop-shed', ...SHED, '6'); ring('stop-petrol', ...PETROL, '7');
ring('spare-woods', ...WOODS, null, true);

// ---------- notes under the map ----------
const NY = H + 34;
text('note-order', 'The walk: Home → High Street or Market → lunch at the Smokehouse → the other way back → farm → bench by the pond → animal shed → petrol station → home.', 20, NY, { anchor: 'left', align: 'start', scale: 0.8, parent: null });
text('note-key', 'Numbers are the encounter numbers in encounters.md (intensity rises from 4 to 7). Dotted ring: a spare place for a later encounter. Wireframe only: shapes and colours are placeholders.', 20, NY + 28, { anchor: 'left', align: 'start', scale: 0.72, color: 'grey', parent: null });

editor.zoomToFit();
return { shapes: editor.getCurrentPageShapes().length };
