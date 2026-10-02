/**
 * Jednorazowy generator grafik do sekcji serwisu.
 *
 * Zamiast osadzać gotowe zdjęcia, rysuje pole heksagonalne przez deterministyczny
 * szum wartości (value noise na siatce całkowitoliczbowej, interpolacja Hermite'a),
 * dokłada trasy zaopatrzenia jako gładkie krzywe przez wybrane środki heksów
 * i na końcu nakłada ziarnistą fakturę filtrem feTurbulence, żeby płaska
 * wektorowa mapa nabrała trochę papierowej szorstkości.
 *
 * Uruchamiane ręcznie: `npm run art:generate`. Wynik trafia do public/generated/
 * i jest wersjonowany w repo — strona nie generuje nic w locie.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

type Palette = string[]; // od najniższego pasma terenu do najwyższego

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x: number, y: number, seed: number): number {
  let n = x * 374761393 + y * 668265263 + seed * 2147483647;
  n = (n ^ (n >> 13)) * 1274126177;
  n = (n ^ (n >> 16)) >>> 0;
  return n / 4294967295;
}

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

function valueNoise(x: number, y: number, seed: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const sx = smooth(x - x0);
  const sy = smooth(y - y0);
  const n00 = hash2(x0, y0, seed);
  const n10 = hash2(x0 + 1, y0, seed);
  const n01 = hash2(x0, y0 + 1, seed);
  const n11 = hash2(x0 + 1, y0 + 1, seed);
  const ix0 = n00 + (n10 - n00) * sx;
  const ix1 = n01 + (n11 - n01) * sx;
  return ix0 + (ix1 - ix0) * sy;
}

function fbm(x: number, y: number, seed: number, octaves = 3): number {
  let sum = 0;
  let amp = 0.6;
  let freq = 1;
  let max = 0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise(x * freq, y * freq, seed + i * 101) * amp;
    max += amp;
    amp *= 0.52;
    freq *= 2.05;
  }
  return sum / max;
}

function hexToRgb(hex: string): [number, number, number] {
  const v = hex.replace("#", "");
  return [
    parseInt(v.slice(0, 2), 16),
    parseInt(v.slice(2, 4), 16),
    parseInt(v.slice(4, 6), 16),
  ];
}

function lerpColor(a: string, b: string, t: number): string {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `rgb(${r},${g},${bl})`;
}

function bandColor(palette: Palette, t: number): string {
  const clamped = Math.min(0.999, Math.max(0, t));
  const scaled = clamped * (palette.length - 1);
  const i = Math.floor(scaled);
  const frac = scaled - i;
  return lerpColor(palette[i], palette[Math.min(i + 1, palette.length - 1)], frac);
}

interface HexCell {
  cx: number;
  cy: number;
  col: number;
  row: number;
  elevation: number;
}

function flatTopHexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i);
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function buildGrid(
  cols: number,
  rows: number,
  hexR: number,
  seed: number,
  noiseScale: number,
): HexCell[] {
  const hexW = 2 * hexR;
  const hexH = Math.sqrt(3) * hexR;
  const horizStep = hexW * 0.75;
  const cells: HexCell[] = [];
  for (let col = 0; col < cols; col++) {
    const x = col * horizStep + hexR;
    const offsetY = col % 2 === 1 ? hexH / 2 : 0;
    for (let row = 0; row < rows; row++) {
      const y = row * hexH + offsetY + hexR;
      const elevation = fbm(col * noiseScale, row * noiseScale, seed);
      cells.push({ cx: x, cy: y, col, row, elevation });
    }
  }
  return cells;
}

function smoothPathThrough(points: [number, number][]): string {
  if (points.length < 2) return "";
  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    d += ` Q ${x1.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` T ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
  return d;
}

function pickRoute(cells: HexCell[], rand: () => number, hops: number): HexCell[] {
  const sorted = [...cells].sort((a, b) => a.cx - b.cx);
  const chunk = Math.max(1, Math.floor(sorted.length / hops));
  const route: HexCell[] = [];
  for (let i = 0; i < hops; i++) {
    const start = i * chunk;
    const end = Math.min(sorted.length - 1, start + chunk);
    const slice = sorted.slice(start, Math.max(start + 1, end));
    if (slice.length === 0) continue;
    const pick = slice[Math.floor(rand() * slice.length)];
    route.push(pick);
  }
  return route;
}

const PALETTES: Record<string, Palette> = {
  dusk: ["#0f171c", "#16262b", "#2c4038", "#5a4a2c", "#c98a3e"],
  grain: ["#1c2015", "#39371f", "#5c5127", "#8a7332", "#d9ac52"],
  teal: ["#0c191b", "#123338", "#1d4a4a", "#2f6a63", "#6fb6ad"],
  border: ["#171313", "#3a2a20", "#5a4326", "#2f4642", "#4f7d76"],
};

interface ArtSpec {
  file: string;
  width: number;
  height: number;
  hexR: number;
  seed: number;
  noiseScale: number;
  palette: keyof typeof PALETTES;
  routes: number;
  dashedRoute?: boolean;
  fog?: boolean;
  quadSeason?: boolean;
  factionSplit?: boolean;
  grainSeed: number;
}

const SPECS: ArtSpec[] = [
  {
    file: "hero-terytorium.svg",
    width: 1600,
    height: 900,
    hexR: 27,
    seed: 1010,
    noiseScale: 0.24,
    palette: "dusk",
    routes: 3,
    fog: true,
    grainSeed: 71,
  },
  {
    file: "mechanika-gospodarka.svg",
    width: 760,
    height: 760,
    hexR: 25,
    seed: 2021,
    noiseScale: 0.32,
    palette: "grain",
    routes: 1,
    grainSeed: 72,
  },
  {
    file: "mechanika-eksploracja.svg",
    width: 760,
    height: 760,
    hexR: 25,
    seed: 3032,
    noiseScale: 0.3,
    palette: "teal",
    routes: 1,
    dashedRoute: true,
    fog: true,
    grainSeed: 73,
  },
  {
    file: "mechanika-dyplomacja.svg",
    width: 760,
    height: 760,
    hexR: 25,
    seed: 4043,
    noiseScale: 0.34,
    palette: "border",
    routes: 0,
    factionSplit: true,
    grainSeed: 74,
  },
  {
    file: "mechanika-pory-roku.svg",
    width: 760,
    height: 760,
    hexR: 25,
    seed: 5054,
    noiseScale: 0.3,
    palette: "dusk",
    routes: 0,
    quadSeason: true,
    grainSeed: 75,
  },
  {
    file: "mechanika-rozwoj.svg",
    width: 760,
    height: 760,
    hexR: 25,
    seed: 7076,
    noiseScale: 0.31,
    palette: "teal",
    routes: 3,
    dashedRoute: true,
    grainSeed: 77,
  },
  {
    file: "mechanika-tempo.svg",
    width: 760,
    height: 760,
    hexR: 25,
    seed: 8087,
    noiseScale: 0.28,
    palette: "dusk",
    routes: 1,
    fog: true,
    grainSeed: 78,
  },
  {
    file: "pasmo-cta.svg",
    width: 1600,
    height: 460,
    hexR: 24,
    seed: 6065,
    noiseScale: 0.22,
    palette: "dusk",
    routes: 2,
    fog: true,
    grainSeed: 76,
  },
];

const SEASON_BANDS: Record<string, [string, string]> = {
  spring: ["#1c2a1d", "#4b7a45"],
  summer: ["#2a2410", "#c9a13a"],
  autumn: ["#2a1710", "#b5622c"],
  winter: ["#151c22", "#83aab3"],
};

function seasonForQuadrant(cx: number, cy: number, w: number, h: number): [string, string] {
  const left = cx < w / 2;
  const top = cy < h / 2;
  if (left && top) return SEASON_BANDS.spring;
  if (!left && top) return SEASON_BANDS.summer;
  if (left && !top) return SEASON_BANDS.winter;
  return SEASON_BANDS.autumn;
}

function renderSpec(spec: ArtSpec): string {
  const rand = mulberry32(spec.seed);
  const cols = Math.ceil(spec.width / (spec.hexR * 1.5)) + 2;
  const rows = Math.ceil(spec.height / (Math.sqrt(3) * spec.hexR)) + 2;
  const cells = buildGrid(cols, rows, spec.hexR, spec.seed, spec.noiseScale);

  const hexes: string[] = [];
  for (const cell of cells) {
    if (cell.cx < -spec.hexR || cell.cx > spec.width + spec.hexR) continue;
    if (cell.cy < -spec.hexR || cell.cy > spec.height + spec.hexR) continue;

    let fill: string;
    if (spec.quadSeason) {
      const [lo, hi] = seasonForQuadrant(cell.cx, cell.cy, spec.width, spec.height);
      fill = lerpColor(lo, hi, cell.elevation);
    } else if (spec.factionSplit) {
      const bias = cell.col / cols;
      const factionField =
        fbm(cell.col * 0.18, cell.row * 0.18, spec.seed + 900, 2) * 0.3 + bias * 0.7;
      if (factionField < 0.47) {
        fill = lerpColor(PALETTES.grain[0], PALETTES.grain[3], cell.elevation);
      } else if (factionField > 0.53) {
        fill = lerpColor(PALETTES.teal[0], PALETTES.teal[3], cell.elevation);
      } else {
        fill = lerpColor(PALETTES.border[1], PALETTES.border[3], cell.elevation);
      }
    } else {
      fill = bandColor(PALETTES[spec.palette], cell.elevation);
    }

    const opacity = (0.82 + rand() * 0.16).toFixed(2);
    const points = flatTopHexPoints(cell.cx, cell.cy, spec.hexR - 1.1);
    hexes.push(
      `<polygon points="${points}" fill="${fill}" fill-opacity="${opacity}" stroke="#080b0d" stroke-opacity="0.35" stroke-width="1" />`,
    );
  }

  const routes: string[] = [];
  for (let i = 0; i < spec.routes; i++) {
    const routeRand = mulberry32(spec.seed + 555 + i * 37);
    const hop = pickRoute(cells, routeRand, 5 + i);
    if (hop.length < 2) continue;
    const d = smoothPathThrough(hop.map((c) => [c.cx, c.cy] as [number, number]));
    const dash = spec.dashedRoute || i % 2 === 1 ? ' stroke-dasharray="2 7"' : "";
    routes.push(
      `<path d="${d}" fill="none" stroke="#e7c893" stroke-opacity="0.55" stroke-width="2"${dash} stroke-linecap="round" />`,
    );
    for (const node of hop) {
      routes.push(
        `<circle cx="${node.cx.toFixed(1)}" cy="${node.cy.toFixed(1)}" r="3.2" fill="#e7c893" fill-opacity="0.75" />`,
      );
    }
  }

  const fogLayer = spec.fog
    ? `<radialGradient id="fog-${spec.file}" cx="24%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#0a1013" stop-opacity="0" />
        <stop offset="62%" stop-color="#0a1013" stop-opacity="0.08" />
        <stop offset="100%" stop-color="#0a1013" stop-opacity="0.62" />
      </radialGradient>
      <rect width="${spec.width}" height="${spec.height}" fill="url(#fog-${spec.file})" />`
    : "";

  const grainFilterId = `grain-${spec.file}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${spec.width} ${spec.height}" width="${spec.width}" height="${spec.height}" role="img" aria-hidden="true">
  <defs>
    <filter id="${grainFilterId}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${spec.grainSeed}" result="noise" />
      <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0" />
    </filter>
  </defs>
  <rect width="${spec.width}" height="${spec.height}" fill="${PALETTES[spec.palette][0]}" />
  <g>${hexes.join("")}</g>
  <g>${routes.join("")}</g>
  ${fogLayer}
  <rect width="${spec.width}" height="${spec.height}" filter="url(#${grainFilterId})" />
</svg>
`;
}

function main() {
  const outDir = path.join(process.cwd(), "public", "generated");
  mkdirSync(outDir, { recursive: true });
  for (const spec of SPECS) {
    const svg = renderSpec(spec);
    const outPath = path.join(outDir, spec.file);
    writeFileSync(outPath, svg, "utf8");
    console.log(`zapisano ${path.relative(process.cwd(), outPath)}`);
  }
}

main();
