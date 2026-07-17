// Bounding box for the eastern hill "tea belt" detail map.
export const DETAIL = { lonMin: 87.05, lonMax: 88.35, latMin: 26.55, latMax: 27.25, w: 900, h: 460, pad: 46 };

export function projectDetail(lon, lat) {
  const x = DETAIL.pad + ((lon - DETAIL.lonMin) / (DETAIL.lonMax - DETAIL.lonMin)) * (DETAIL.w - DETAIL.pad * 2);
  const y =
    DETAIL.h - DETAIL.pad - ((lat - DETAIL.latMin) / (DETAIL.latMax - DETAIL.latMin)) * (DETAIL.h - DETAIL.pad * 2 - 30);
  return [x, y];
}

// Bounding box for the national locator inset.
export const LOC = { lonMin: 79.7, lonMax: 88.4, latMin: 26.2, latMax: 30.6, w: 220, h: 140, pad: 6 };

export function projectLoc(lon, lat) {
  const x = LOC.pad + ((lon - LOC.lonMin) / (LOC.lonMax - LOC.lonMin)) * (LOC.w - LOC.pad * 2);
  const y = LOC.h - LOC.pad - ((lat - LOC.latMin) / (LOC.latMax - LOC.latMin)) * (LOC.h - LOC.pad * 2);
  return [x, y];
}

// Simplified border vertices — illustrative, hand-simplified from Nepal's general outline, not surveyed.
export const NEPAL_OUTLINE = [
  [80.05, 29.55], [80.25, 28.85], [81.05, 28.55], [82.05, 28.15], [83.05, 27.55],
  [83.95, 27.35], [84.75, 27.15], [85.35, 26.75], [86.05, 26.5], [86.95, 26.45],
  [87.95, 26.45], [88.15, 26.85], [88.22, 27.35], [87.95, 27.75], [87.6, 27.95],
  [86.9, 27.98], [86.0, 27.9], [85.4, 28.1], [84.6, 28.65], [83.85, 29.3],
  [82.95, 29.35], [82.0, 30.0], [81.2, 30.4], [80.4, 30.1], [80.05, 29.55],
];

export function ridgePath(baseY, amp, seed, w, points) {
  let d = `M 0 ${baseY + 60}`;
  const step = w / points;
  for (let i = 0; i <= points; i++) {
    const x = i * step;
    const y = baseY + Math.sin(i * 0.9 + seed) * amp + Math.sin(i * 2.3 + seed * 1.7) * amp * 0.35;
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  d += ` L ${w} ${baseY + 60} Z`;
  return d;
}

export const RIDGES = [
  { y: 70, amp: 10, seed: 1.1, fill: "var(--jade-soft)", op: 0.55 },
  { y: 120, amp: 16, seed: 2.4, fill: "var(--jade)", op: 0.3 },
  { y: 190, amp: 22, seed: 0.6, fill: "var(--jade)", op: 0.2 },
  { y: 270, amp: 26, seed: 3.2, fill: "var(--jade-soft)", op: 0.35 },
];

export const DISTRICT_LABELS = [
  { t: "DHANKUTA", lon: 87.3, lat: 26.68 },
  { t: "ILAM", lon: 87.95, lat: 26.72 },
  { t: "PANCHTHAR", lon: 87.72, lat: 27.05 },
];
