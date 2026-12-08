// Draws the square-printed pictures only when they come near the screen, one per frame so the
// page never freezes, then "prints" each one in, square by square, like a dot-matrix screen.
// Any picture that fails is skipped; the rest of the page keeps working.

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const queue = [];
let busy = false;

/**
 * pictures: [{ el: HTMLCanvasElement, draw: () => void, cell?: number, delay?: number }]
 * cell: the square size in CSS px (sets the print-in grain). animate: false draws without the print-in.
 * async: true for pictures that finish later (logos); they fire 'np:drawn' when done.
 */
export function lazyPictures(pictures) {
  const byEl = new Map(pictures.map((p) => [p.el, p]));
  const drawn = new Set();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const p = byEl.get(e.target);
        if (p) enqueue(() => paintIn(p, drawn));
      }
    },
    { rootMargin: '250px 0px' },
  );
  for (const p of pictures) if (p.el && p.el.offsetParent !== null) io.observe(p.el);

  // Re-draw (no animation) after a real width change, e.g. rotating a phone.
  let lastW = innerWidth, timer = 0;
  addEventListener('resize', () => {
    if (innerWidth === lastW) return;
    lastW = innerWidth;
    clearTimeout(timer);
    timer = setTimeout(() => {
      for (const p of pictures) {
        if (drawn.has(p.el)) enqueue(() => safe(p));
        else if (p.el.offsetParent !== null) io.observe(p.el);
      }
    }, 250);
  }, { passive: true });
}

function enqueue(job) {
  queue.push(job);
  if (!busy) pump();
}

function pump() {
  const job = queue.shift();
  if (!job) { busy = false; return; }
  busy = true;
  job();
  // give the browser a frame between pictures
  requestAnimationFrame(() => setTimeout(pump, 0));
}

function safe(p) {
  try { p.draw(); return true; } catch (e) { console.warn('picture failed', e); return false; }
}

// Starts a picture's print-in once it is really on screen (not just near it).
const onScreen = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    onScreen.unobserve(e.target);
    const go = pending.get(e.target);
    pending.delete(e.target);
    go && go();
  }),
  { threshold: 0.3 },
);
const pending = new Map();

function paintIn(p, drawn) {
  if (!safe(p)) return;
  drawn.add(p.el);
  if (still || p.animate === false) return;
  const arm = () => {
    const reveal = prepare(p.el, p.cell || 5);
    if (!reveal) return;
    pending.set(p.el, () => reveal(p.delay || 0));
    onScreen.observe(p.el);
  };
  // Logos finish drawing later; wait for them.
  if (p.async) p.el.addEventListener('np:drawn', arm, { once: true });
  else arm();
}

/**
 * Takes what's on the canvas, hides it, and returns reveal(delay), which brings it back
 * square by square in a diagonal sweep, like a dot-matrix screen printing it.
 */
export function prepare(canvas, cell = 5, ms = 950) {
  if (!canvas.width || !canvas.height) return null;
  const snap = document.createElement('canvas');
  snap.width = canvas.width; snap.height = canvas.height;
  snap.getContext('2d').drawImage(canvas, 0, 0);
  const g = canvas.getContext('2d');
  const clear = () => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); g.restore(); };
  clear();
  return (delay = 0) => {
    const dpr = canvas.width / Math.max(1, canvas.clientWidth);
    const step = Math.max(1, Math.round(cell * dpr));
    const cols = Math.ceil(canvas.width / step), rows = Math.ceil(canvas.height / step);
    const order = new Float32Array(cols * rows);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      order[y * cols + x] = (x / cols) * 0.72 + (y / rows) * 0.18 + Math.random() * 0.1;
    }
    const idx = Array.from(order.keys()).sort((a, b) => order[a] - order[b]);
    let shown = 0, t0 = 0;
    const frame = (now) => {
      // the canvas may have been redrawn (resize) since; stop if its size changed
      if (canvas.width !== snap.width || canvas.height !== snap.height) return;
      if (!t0) t0 = now + delay;
      const p = Math.min(1, Math.max(0, (now - t0) / ms));
      const target = Math.floor(easeOut(p) * idx.length);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
      for (; shown < target; shown++) {
        const i = idx[shown], x = (i % cols) * step, y = Math.floor(i / cols) * step;
        g.drawImage(snap, x, y, step, step, x, y, step, step);
      }
      g.restore();
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
}

const easeOut = (t) => 1 - Math.pow(1 - t, 2.2);
