/**
 * cover.js — the title card in front of the kitchen: pink skin ridges pressed around the name.
 *
 * Owns: one canvas. layout() measures the words and how far every point is from them; draw() lets the
 *   ridges run outward from the letters. The same drawing opens the film.
 * Must not: know about the Lens or the page's buttons.
 */
const GROUND = [255, 79, 139]; // #FF4F8B
const LINE = [226, 44, 108];
const INK = '#FFF7FA';
/** Distance between two ridges, as a part of the letters' size. */
const GAP = 0.07;
/** The line under the name: a part of the letters' size, but never too small to read (px). page.css knows both numbers. */
const LINE_SIZE = 0.176;
const LINE_MIN_PX = 17;
const LONG_SIDE_PX = 960;

const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;

export class Cover {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d', { alpha: false });
  }

  /** Sets the words for a window of this size (CSS pixels). The ridges also run around `islands`, the boxes of other words. */
  layout(width, height, pixelRatio, islands = []) {
    this.canvas.width = Math.round(width * pixelRatio);
    this.canvas.height = Math.round(height * pixelRatio);
    this.width = width;
    this.height = height;
    this.ratio = pixelRatio;
    this.type = Math.min(width * 0.172, height * 0.31);
    this.x = width / 2;
    this.y = height * 0.45;

    const scale = LONG_SIDE_PX / Math.max(width, height);
    const w = (this.w = Math.round(width * scale));
    const h = (this.h = Math.round(height * scale));
    this.ridges = new OffscreenCanvas(w, h);
    const words = new OffscreenCanvas(w, h).getContext('2d');
    words.scale(scale, scale);
    this.write(words);
    words.beginPath();
    for (const b of islands) words.roundRect(b.x, b.y, b.width, b.height, b.height / 2);
    words.fill();
    const alpha = words.getImageData(0, 0, w, h).data;
    const far = distances(alpha, w, h);

    const gap = this.type * GAP;
    this.furthest = Math.max(width, height) / gap;
    const grain = this.type / 5.7;
    const noise = makeNoise();
    this.phase = new Float32Array(w * h);
    this.wear = new Float32Array(w * h);
    for (let y = 0, i = 0; y < h; y++) {
      for (let x = 0; x < w; x++, i++) {
        const X = x / scale;
        const Y = y / scale;
        const d = far[i] / scale;
        const wobble = noise(X / grain, Y / grain) * 1.6 + noise((X / grain) * 2.5 + 9, (Y / grain) * 2.5 + 5) * 0.6;
        this.phase[i] = (d + gap * 0.3 * Math.min(1, d / grain) * wobble) / gap;
        this.wear[i] = 0.5 + 0.5 * noise((X / grain) * 6.4 + 3, (Y / grain) * 6.4 + 11);
      }
    }
    this.image = new ImageData(w, h);
  }

  /** `t` = seconds since the card appeared. */
  draw(t) {
    const { phase, wear, image, context: g } = this;
    const out = image.data;
    const run = t * 0.6;
    const reach = 1 + (1 - (1 - clamp(t / 0.9)) ** 3) * this.furthest;
    for (let i = 0, k = 0; i < phase.length; i++, k += 4) {
      const p = phase[i];
      let a = 0;
      if (p > 0.55) {
        const u = p - run;
        const middle = Math.abs(u - Math.floor(u) - 0.5) * 2;
        a = clamp((0.63 + 0.16 * (wear[i] - 0.5) - middle) / 0.26) * clamp((reach - p) / 2.5) * (0.8 + 0.2 * wear[i]);
      }
      out[k] = mix(GROUND[0], LINE[0], a);
      out[k + 1] = mix(GROUND[1], LINE[1], a);
      out[k + 2] = mix(GROUND[2], LINE[2], a);
      out[k + 3] = 255;
    }
    this.ridges.getContext('2d').putImageData(image, 0, 0);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.imageSmoothingQuality = 'high';
    g.drawImage(this.ridges, 0, 0, this.canvas.width, this.canvas.height);
    g.scale(this.ratio, this.ratio);
    g.fillStyle = INK;
    this.write(g);
  }

  write(g) {
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    g.font = `800 ${this.type}px Rubik`;
    g.fillText('Rawprint', this.x, this.y);
    const size = Math.max(this.type * LINE_SIZE, LINE_MIN_PX);
    g.font = `600 ${size}px Rubik`;
    g.fillText('See what raw hands touch.', this.x, this.y + this.type * 0.21 + size * 1.25);
  }
}

/** Distance of every pixel to the nearest pixel with ink (Felzenszwalb and Huttenlocher's exact transform). */
function distances(rgba, w, h) {
  const FAR = 1e9;
  const d = new Float32Array(w * h);
  for (let i = 0; i < d.length; i++) d[i] = rgba[i * 4 + 3] > 127 ? 0 : FAR;
  const n = Math.max(w, h);
  const parabola = new Int32Array(n);
  const border = new Float32Array(n + 1);
  const f = new Float32Array(n);
  const line = (start, step, count) => {
    for (let i = 0; i < count; i++) f[i] = d[start + i * step];
    let k = 0;
    parabola[0] = 0;
    border[0] = -FAR;
    border[1] = FAR;
    for (let i = 1; i < count; i++) {
      let s;
      do {
        const r = parabola[k];
        s = (f[i] + i * i - f[r] - r * r) / (2 * i - 2 * r);
      } while (s <= border[k] && --k > -1);
      k++;
      parabola[k] = i;
      border[k] = s;
      border[k + 1] = FAR;
    }
    k = 0;
    for (let i = 0; i < count; i++) {
      while (border[k + 1] < i) k++;
      const r = parabola[k];
      d[start + i * step] = (i - r) ** 2 + f[r];
    }
  };
  for (let x = 0; x < w; x++) line(x, w, h);
  for (let y = 0; y < h; y++) line(y * w, 1, w);
  for (let i = 0; i < d.length; i++) d[i] = Math.sqrt(d[i]);
  return d;
}

/** Smooth value noise, -1..1, the same on every visit. */
function makeNoise() {
  const COLUMNS = 41;
  const ROWS = 24;
  let seed = 7;
  const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const grid = Array.from({ length: COLUMNS * ROWS }, () => random() * 2 - 1);
  const at = (x, y) => grid[(((y % ROWS) + ROWS) % ROWS) * COLUMNS + (((x % COLUMNS) + COLUMNS) % COLUMNS)];
  return (x, y) => {
    const i = Math.floor(x);
    const j = Math.floor(y);
    const a = smooth(x - i);
    const b = smooth(y - j);
    return mix(mix(at(i, j), at(i + 1, j), a), mix(at(i, j + 1), at(i + 1, j + 1), a), b);
  };
}
