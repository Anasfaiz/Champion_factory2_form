// Draws every pattern used on the form: node scripts/build-patterns.mjs
import { writeFileSync } from "node:fs";
import sharp from "sharp";

const OUT = "public/images/patterns";
const OLIVE = [116, 124, 39];

/* ---------- Dithered ---------- */

const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21],
];

/** density(x, y) runs from 0 (no dots) to 1 (solid). scale turns each dot into a crisp square. */
const dither = async (name, width, height, [r, g, b], density, scale = 1, shift = (x) => x) => {
  const pixels = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const on = density(x, y) > (BAYER[y % 8][shift(x) % 8] + 0.5) / 64;
      pixels.set([r, g, b, on ? 255 : 0], (y * width + x) * 4);
    }
  }
  await sharp(pixels, { raw: { width, height, channels: 4 } })
    .resize(width * scale, height * scale, { kernel: "nearest" })
    .png({ palette: true, colours: 4 })
    .toFile(`${OUT}/${name}.png`);
};

// Behind the form page: white in the middle, olive towards the edges.
const CIRCLE = [864, 512];
await dither("circle", ...CIRCLE, OLIVE, (x, y) => (Math.hypot(x - CIRCLE[0] / 2, y - CIRCLE[1] / 2) - 60) / 300, 3);
await dither("dots", 8, 8, OLIVE, () => 0.7, 3);

const RUNNER_WIDTH = 176;
const runner = await sharp("docs/design/runner.png")
  .resize({ width: RUNNER_WIDTH }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const runnerDensity = (x, y) => {
  const inside = runner.data[(y * RUNNER_WIDTH + x) * 4 + 3] > 127;
  return inside ? 0.25 + 1.15 * (x / RUNNER_WIDTH) : 0;
};
await dither("runner", RUNNER_WIDTH, runner.info.height, OLIVE, runnerDensity, 4);

// Four frames side by side. The dots shift each frame, so they stream off the runner's back.
const FRAMES = 4;
await dither("runner-frames", RUNNER_WIDTH * FRAMES, runner.info.height, OLIVE,
  (x, y) => runnerDensity(x % RUNNER_WIDTH, y), 3, (x) => (x % RUNNER_WIDTH) + Math.floor(x / RUNNER_WIDTH) * 2);

/* ---------- Hand-drawn ---------- */

let seed = 7;
const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;

/** A shaky line through the points, drawn twice like a quick pen sketch. */
const sketch = (points, shake = 2.4, passes = 2) =>
  Array.from({ length: passes }, () => {
    const p = points.map(([x, y]) => [x + random() * shake, y + random() * shake]);
    let path = `M${p[0].map((n) => n.toFixed(1))}`;
    for (let i = 1; i < p.length - 1; i++) {
      const mid = [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2];
      path += `Q${p[i].map((n) => n.toFixed(1))} ${mid.map((n) => n.toFixed(1))}`;
    }
    return `${path}L${p.at(-1).map((n) => n.toFixed(1))}`;
  }).join("");

const circle = (cx, cy, r) =>
  sketch(Array.from({ length: 15 }, (_, i) => [cx + r * Math.cos(i / 2.1), cy + r * Math.sin(i / 2.1)]));
const line = (...points) => points.slice(1).map((point, i) => sketch([points[i], point])).join("");
const cross = (x, y, s = 9) => line([x - s, y - s], [x + s, y + s]) + line([x + s, y - s], [x - s, y + s]);

const football = (x, y) =>
  circle(x, y, 21) + line([x, y - 8], [x + 8, y - 2], [x + 5, y + 7], [x - 5, y + 7], [x - 8, y - 2], [x, y - 8]) +
  line([x, y - 8], [x, y - 20]) + line([x + 8, y - 2], [x + 19, y - 7]) + line([x - 8, y - 2], [x - 19, y - 7]) +
  line([x + 5, y + 7], [x + 12, y + 17]) + line([x - 5, y + 7], [x - 12, y + 17]);
const stumps = (x, y) =>
  [0, 11, 22].map((dx) => line([x + dx, y], [x + dx, y + 44])).join("") + line([x - 3, y - 3], [x + 10, y - 4]) + line([x + 13, y - 4], [x + 26, y - 3]);
const bat = (x, y) =>
  line([x, y], [x + 11, y + 13]) + line([x + 6, y + 17], [x + 16, y + 9], [x + 42, y + 42], [x + 32, y + 50], [x + 6, y + 17]);
const cricketBall = (x, y) =>
  circle(x, y, 13) + sketch([[x - 5, y - 11], [x + 1, y], [x - 5, y + 11]]) + sketch([[x + 1, y - 12], [x + 7, y], [x + 1, y + 12]]);
const trophy = (x, y) =>
  line([x, y], [x + 30, y]) + sketch([[x + 2, y], [x + 4, y + 20], [x + 15, y + 27], [x + 26, y + 20], [x + 28, y]]) +
  sketch([[x + 2, y + 4], [x - 9, y + 5], [x - 5, y + 16], [x + 5, y + 17]]) + sketch([[x + 28, y + 4], [x + 39, y + 5], [x + 35, y + 16], [x + 25, y + 17]]) +
  line([x + 15, y + 27], [x + 15, y + 38]) + line([x + 5, y + 39], [x + 25, y + 39]);
const run = (points) => {
  const [a, b] = points.slice(-2);
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const wing = (turn) => [b[0] - 12 * Math.cos(angle + turn), b[1] - 12 * Math.sin(angle + turn)];
  return sketch(points) + line(wing(0.5), b, wing(-0.5));
};

const svg = (name, width, height, stroke, path, strokeWidth = 1.5) =>
  writeFileSync(`${OUT}/${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`);

const doodles = (top) => [
  football(38, top + 36), stumps(108, top + 22), run([[160, top + 58], [182, top + 26], [208, top + 52], [238, top + 24]]),
  trophy(278, top + 20), cross(352, top + 34), bat(388, top + 16),
  circle(26, top + 108, 9), run([[52, top + 122], [82, top + 96], [112, top + 118], [140, top + 100]]), cricketBall(182, top + 106),
  cross(230, top + 112), run([[262, top + 120], [292, top + 92], [330, top + 104]]), football(376, top + 112),
].join("");
// The same drawing three times, each a little shakier: stepping through them makes the lines wobble.
svg("doodles", 440, 450, "#454a16", [0, 150, 300].map(doodles).join(""));

svg("doodles-light", 380, 420, "#e6e8d6", [
  football(50, 48), run([[110, 70], [140, 30], [172, 62], [206, 34]]), stumps(262, 26), cross(338, 52),
  bat(30, 128), cricketBall(112, 168), trophy(170, 134), circle(262, 152, 10), run([[290, 180], [318, 142], [354, 156]]),
  cross(48, 250), run([[84, 268], [116, 232], [150, 262], [184, 238]]), football(246, 258), bat(312, 226),
  trophy(36, 330), circle(116, 352, 10), stumps(170, 324), run([[226, 372], [252, 336], [286, 362]]), cricketBall(338, 350),
].join(""), 1.6);

svg("mark-play", 96, 40, "#747c27", circle(10, 27, 7) + run([[22, 26], [38, 8], [54, 28], [70, 14]]) + cross(86, 12, 6), 2);
svg("mark-trophy", 96, 44, "#747c27", trophy(40, 3) + line([10, 10], [18, 16]) + line([6, 25], [17, 25]) + line([86, 8], [80, 15]) + line([94, 25], [84, 25]), 2);
svg("mark-bat", 96, 58, "#747c27", bat(6, 4) + cricketBall(76, 38), 2);

// Pen-drawn box, used as a border image so it fits any size.
const box = () => {
  const [l, t, r, b] = [2.5, 2.5, 157.5, 45.5];
  const side = (from, to) => sketch([0, 0.25, 0.5, 0.75, 1].map((k) => [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k]), 1.7);
  return side([l, t], [r, t]) + side([r, t], [r, b]) + side([r, b], [l, b]) + side([l, b], [l, t]);
};
svg("box-olive", 160, 48, "#747c27", box(), 1.3);
svg("box-gold", 160, 48, "#e3b02c", box(), 2);
svg("box-error", 160, 48, "#a61b1b", box(), 1.6);

// A pen line under section headings. Stretches to any width.
const penLine = [0, 1, 2].map((i) => sketch(Array.from({ length: 26 }, (_, x) => [x * 40, 3 + i * 1.1]), 2.6, 1)).join("");
writeFileSync(`${OUT}/pen-line.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="8" viewBox="0 0 1000 8" preserveAspectRatio="none" fill="none" stroke="#e3b02c" stroke-width="1.6" stroke-linecap="round"><path d="${penLine}"/></svg>`);

const ring = [0, 1].map((turn) => sketch(Array.from({ length: 16 }, (_, i) => {
  const angle = i / 2.25 + turn * 0.5 + 3;
  return [60 + (54 - turn * 3) * Math.cos(angle), 25 + (20 + turn * 2) * Math.sin(angle)];
}), 3, 1)).join("");
for (const [name, colour] of [["pen-ring", "#a3ad45"], ["pen-ring-gold", "#e3b02c"], ["pen-ring-error", "#a61b1b"]]) writeFileSync(`${OUT}/${name}.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="50" viewBox="0 0 120 50" preserveAspectRatio="none" fill="none" stroke="${colour}" stroke-width="2" stroke-linecap="round"><path d="${ring}"/></svg>`);
