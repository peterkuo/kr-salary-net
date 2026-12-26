// Custom minimalist ledger + Won (₩) icon for kr-salary-net.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const vx = x2 - x1;
  const vy = y2 - y1;
  const wx = px - x1;
  const wy = py - y1;
  const len2 = vx * vx + vy * vy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, (wx * vx + wy * vy) / len2));
  const dx = px - (x1 + t * vx);
  const dy = py - (y1 + t * vy);
  return Math.hypot(dx, dy);
}

mkdirSync('icons', { recursive: true });

const BG = [0x34, 0x57, 0x47];
const CREAM = [0xf5, 0xf3, 0xec];
const SOFT = [0x4c, 0x73, 0x61];

for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.042;
  const thin = n * 0.028;

  // Normalized coordinates in [0, 1] for Won (₩) symbol inside a subtle card border
  const segs = [
    // W strokes
    [0.24, 0.30, 0.35, 0.72, stroke],
    [0.35, 0.72, 0.50, 0.38, stroke],
    [0.50, 0.38, 0.65, 0.72, stroke],
    [0.65, 0.72, 0.76, 0.30, stroke],
    // Two horizontal Won crossbars
    [0.19, 0.48, 0.81, 0.48, thin],
    [0.21, 0.59, 0.79, 0.59, thin]
  ];

  for (let y = 0; y < n; y++) {
    const py = (y + 0.5) / n;
    for (let x = 0; x < n; x++) {
      const px = (x + 0.5) / n;
      let ink = 0;
      for (const [x1, y1, x2, y2, w] of segs) {
        const d = distToSegment(px, py, x1, y1, x2, y2) * n;
        const half = w * 0.5;
        if (d <= half + 0.8) {
          const cov = Math.max(0, Math.min(1, half + 0.8 - d));
          if (cov > ink) ink = cov;
        }
      }

      // Subtle inner hairline frame
      const fx = Math.abs(px - 0.5);
      const fy = Math.abs(py - 0.5);
      const frameDist = Math.abs(Math.max(fx, fy) - 0.39) * n;
      const frameCov = frameDist < 1.1 ? Math.max(0, 1 - frameDist / 1.1) * 0.55 : 0;

      const idx = y * (n * 3 + 1) + 1 + x * 3;
      for (let c = 0; c < 3; c++) {
        const base = BG[c] * (1 - frameCov) + SOFT[c] * frameCov;
        data[idx + c] = Math.round(base * (1 - ink) + CREAM[c] * ink);
      }
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
