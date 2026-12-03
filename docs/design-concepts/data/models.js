const MODELS = [
 { n: '91', name: 'Summit 91', cat: 'On-Piste All Terrain', line: 'Quick, nimble rippers for hard snow.', core: 'Beech and aspen', struct: 'Titanal', shape: 'Early-rise tip, camber underfoot', best: 'Firm groomers, chalky steeps, bumps. An everyday ski for East Coast snow.', tipU: 0.86, tailU: 0.05, waistU: 0.53, rk: [0.13, 0.04, 6, 34, 10], tx: 0.12, ty: 0.18,
   L: [[175, 132, 91, 114, 16.9], [182, 133, 91, 115, 17.7]] },
 { n: '97', name: 'Summit 97', cat: 'All-Mountain Resort', line: 'The daily driver for every resort condition.', core: 'Maple and ash', struct: 'Titanal', shape: 'Early-rise tip, camber underfoot', best: 'Every resort day: wide enough for boot-top fluff, narrow enough for corduroy.', tipU: 0.85, tailU: 0.05, waistU: 0.53, rk: [0.15, 0.05, 5, 38, 12], tx: 0.38, ty: 0.22,
   L: [[161, 132, 97, 116, 15.5], [168, 133, 97, 117, 16.5], [175, 134, 97, 118, 17.6], [182, 134, 97, 119, 19.0]] },
 { n: '105', name: 'Summit 105', cat: 'Touring', line: 'Light on the way up, wide for the way down.', core: 'Paulownia', struct: 'Carbon-fiber torsion box', shape: 'Rockered tip and tail', best: 'Ski touring and soft-snow days far from the lift.', tipU: 0.82, tailU: 0.07, waistU: 0.52, rk: [0.2, 0.12, 3, 44, 22], tx: 0.74, ty: 0.86,
   L: [[164, 135, 105, 123, 17.5], [171, 135, 105, 123, 19.4], [178, 135, 105, 123, 21.5], [185, 135, 105, 123, 23.8]] },
 { n: '106', name: 'Summit 106', cat: '50/50', line: 'One ski for the resort and the skin track.', core: 'Aspen', struct: 'Carbon-fiber torsion box', shape: 'Low-slung rocker, subtle tip taper', best: 'Half resort, half backcountry, with no compromise on either.', tipU: 0.82, tailU: 0.06, waistU: 0.52, rk: [0.22, 0.1, 3, 40, 18], tx: 0.66, ty: 0.55,
   L: [[165, 138, 106, 124, 16.4], [172, 139, 106, 125, 17.4], [179, 140, 106, 126, 18.7], [186, 141, 106, 127, 19.9]] },
 { n: '107', name: 'Summit 107', cat: 'Off-Piste Resort', line: 'Smooth, stable and powerful off the groomer.', core: 'Aspen', struct: 'Titanal', shape: 'Early-rise tip, camber underfoot [CONFIRM]', best: 'Crud, chop and powder inside the ropes. Carves like a ski half as wide.', tipU: 0.83, tailU: 0.06, waistU: 0.52, rk: [0.17, 0.08, 4, 40, 14], tx: 0.84, ty: 0.24,
   L: [[165, 140, 107, 126, 16.2], [172, 141, 107, 127, 17.3], [179, 142, 107, 128, 18.4], [186, 143, 107, 129, 19.6]] }
];
const r1 = (v) => Math.round(v * 10) / 10;
function hw(m, s, u) {
  const tip = s[1] / 2, waist = s[2] / 2, tail = s[3] / 2;
  if (u < m.tailU) { const t = u / m.tailU; return tail * (0.5 + 0.5 * Math.sin(t * Math.PI / 2)); }
  if (u < m.waistU) { const t = (u - m.tailU) / (m.waistU - m.tailU); return tail + (waist - tail) * (1 - Math.cos(t * Math.PI)) / 2; }
  if (u < m.tipU) { const t = (u - m.waistU) / (m.tipU - m.waistU); return waist + (tip - waist) * (1 - Math.cos(t * Math.PI)) / 2; }
  const t = (u - m.tipU) / (1 - m.tipU); return tip * Math.sqrt(Math.max(0, 1 - t * t));
}
// horizontal planform, tail left, tip right. sx = units per cm of length, k = units per mm of width
function planPath(m, s, W, H, sx, k) {
  const Lp = s[0] * sx, x0 = (W - Lp) / 2, cy = H / 2, N = 90, top = [], bot = [];
  for (let i = 0; i <= N; i++) { const u = i / N, x = x0 + u * Lp, h = hw(m, s, u) * k; top.push(r1(x) + ' ' + r1(cy - h)); bot.push(r1(x) + ' ' + r1(cy + h)); }
  return { d: 'M' + top.join(' L') + ' L' + bot.reverse().join(' L') + ' Z', x0, Lp, cy,
    tipX: r1(x0 + m.tipU * Lp), waistX: r1(x0 + m.waistU * Lp), tailX: r1(x0 + m.tailU * Lp),
    tipH: s[1] / 2 * k, waistH: s[2] / 2 * k, tailH: s[3] / 2 * k };
}
// side profile, tail left, tip right
function profilePath(m, s, W, base, sx) {
  const Lp = s[0] * sx, x0 = (W - Lp) / 2, [ta, tb, cam, tipR, tailR] = [m.rk[1], m.rk[0], m.rk[2], m.rk[3], m.rk[4]], pts = [], N = 120;
  for (let i = 0; i <= N; i++) {
    const u = i / N; let z = 0;
    if (u < ta) z = tailR * Math.pow((ta - u) / ta, 2);
    else if (u > 1 - tb) z = tipR * Math.pow((u - (1 - tb)) / tb, 2);
    else z = cam * Math.sin(Math.PI * (u - ta) / (1 - ta - tb));
    pts.push(r1(x0 + u * Lp) + ' ' + r1(base - z));
  }
  return { d: 'M' + pts.join(' L'), x0, Lp, tipC: r1(x0 + (1 - tb) * Lp), tailC: r1(x0 + ta * Lp) };
}
const money = (v) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
