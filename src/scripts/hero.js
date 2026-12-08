// Hero picture: a chessboard hall at night. Two rows of pawns and rooks run into the dark,
// and a single knight stands on the one lit square. Rendered live with gl.js (matte look, dark).
import { stage } from './gl.js';

const MAP = `
float pawn(vec3 p){
  float d = sdCyl(p - vec3(0., .09, 0.), .42, .09);
  d = smin(d, sdCyl(p - vec3(0., .24, 0.), .3, .06), .08);
  d = smin(d, sdCapsule(p, vec3(0., .25, 0.), vec3(0., .82, 0.), .16 + .12 * clamp(.8 - p.y, 0., .8)), .12);
  d = min(d, sdCyl(p - vec3(0., .86, 0.), .24, .04));
  return min(d, sdSphere(p - vec3(0., 1.08, 0.), .22));
}
float rook(vec3 p){
  float d = sdCyl(p - vec3(0., .1, 0.), .46, .1);
  d = smin(d, sdCyl(p - vec3(0., .75, 0.), .29 + .06 * clamp(.6 - p.y, 0., .6), .62), .1);
  float top = sdCyl(p - vec3(0., 1.42, 0.), .39, .14);
  vec3 q = p; q.xz = abs(q.xz);
  top = max(top, -sdBox(q - vec3(0., 1.56, 0.), vec3(.07, .1, .6)));
  top = max(top, -sdBox(q - vec3(0., 1.56, 0.), vec3(.6, .1, .07)));
  return min(d, top);
}
float knight(vec3 p){
  // faces +x: base, collar, chest, neck, head angled down to the muzzle, two ears, mane down the back
  float d = sdCyl(p - vec3(0., .1, 0.), .52, .1);
  d = smin(d, sdCyl(p - vec3(0., .27, 0.), .42, .07), .08);
  vec3 n = p - vec3(.04, .74, 0.); n.xy *= rot(.18);
  d = smin(d, sdRound(n, vec3(.3, .44, .23), .12), .16);
  vec3 h = p - vec3(.22, 1.3, 0.); h.xy *= rot(.55);
  float head = sdRound(h, vec3(.4, .19, .2), .1);
  vec3 mz = p - vec3(.5, 1.07, 0.); float muzzle = sdRound(mz, vec3(.12, .1, .16), .08);
  d = smin(d, smin(head, muzzle, .12), .14);
  vec3 e = p - vec3(.0, 1.55, 0.); e.z = abs(e.z) - .1; e.xy *= rot(-.25);
  d = smin(d, sdRound(e, vec3(.06, .14, .04), .03), .05);
  vec3 m = p - vec3(-.26, 1.0, 0.); m.xy *= rot(.12);
  d = smin(d, sdRound(m, vec3(.08, .46, .12), .05), .12);
  vec3 eye = p - vec3(.26, 1.32, 0.); eye.z = abs(eye.z) - .2;
  d = max(d, -sdSphere(eye, .045));
  return d;
}
float map(vec3 p){
  // two rows of pieces along a chessboard aisle, repeated into the distance
  vec3 q = p; q.x = abs(q.x) - 2.7;
  float id = floor((q.z + 1.2) / 2.4);
  q.z = mod(q.z + 1.2, 2.4) - 1.2;
  float row = mix(pawn(q * 1.) , rook(q), step(.5, mod(id, 2.)));
  row = max(row, p.z - 1.5);
  // the knight, alone on the lit square
  vec3 k = p - vec3(0., 0., -6.5); k.xz *= rot(.35 + .09 * sin(T * .22));
  float kn = knight(k / 2.1) * 2.1;
  return min(row, kn);
}`;

export function startHero(canvas, events = {}) {
  const phone = window.innerWidth < 700;
  return stage(canvas, {
    ...events,
    parallax: phone ? 0 : 0.9,
    look: 'matte', dark: true, still: false, fps: 24,
    page: '#000000', dark1: '#000000', light: '#f4f4f1', fog: 0.0022, grain: 0.05,
    eye: phone ? [0.2, 2.4, 7.2] : [0.4, 4.2, 6.8], at: phone ? [0, 0.3, -7] : [0, -2.0, -7],
    zoom: phone ? 1.3 : 1.7, sun: [0.35, 1, 0.45],
    pool: [0, -7.5], poolk: 0.022, quality: phone ? 0.6 : 0.8, map: MAP,
  });
}
