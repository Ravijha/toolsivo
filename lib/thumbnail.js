// Thumbnail Maker engine: canvas sizes, layers, drawing, hit-testing, filters, templates and local storage.
// Everything is original code; shapes and stickers are drawn with canvas paths, so no third-party artwork is used.

import { anton, bebas, oswald, poppins, montserrat, merriweather, pacifico, caveat, notoDevanagari } from "./thumbnailFonts";

/* ---------------- canvas sizes ---------------- */
export const PLATFORMS = [
  { id: "youtube", label: "YouTube", sizes: [["YouTube thumbnail", 1280, 720], ["Channel banner", 2560, 1440], ["Shorts cover", 1080, 1920]] },
  { id: "instagram", label: "Instagram", sizes: [["Square post", 1080, 1080], ["Portrait post", 1080, 1350], ["Story / Reel cover", 1080, 1920]] },
  { id: "facebook", label: "Facebook", sizes: [["Post / link image", 1200, 630], ["Page cover", 1640, 624], ["Event cover", 1920, 1005]] },
  { id: "x", label: "X (Twitter)", sizes: [["Post image", 1600, 900], ["Header", 1500, 500]] },
  { id: "linkedin", label: "LinkedIn", sizes: [["Post image", 1200, 627], ["Profile banner", 1584, 396]] },
  { id: "website", label: "Website banner", sizes: [["Blog featured image", 1200, 630], ["Hero banner", 1920, 600], ["Wide banner", 1600, 400]] },
  { id: "other", label: "Other / free size", sizes: [["Landscape 16:9", 1920, 1080], ["Square", 1200, 1200], ["Portrait 4:5", 1200, 1500]] },
];
export const MAX_SIDE = 4000;

/* ---------------- fonts ---------------- */
const cssVar = (name, fallback) => {
  try {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v ? `${v}, ${fallback}` : fallback;
  } catch {
    return fallback;
  }
};
// Only free fonts released under the SIL Open Font License 1.1 (see lib/thumbnailFonts.js and the Licenses page).
// regular / bold are the real weights each font ships with, so the browser never fakes a bold.
const fam = (f, fallback) => `${f.style.fontFamily}, ${fallback}`;
export const FONTS = [
  { id: "anton", label: "Anton (heavy)", css: () => fam(anton, "sans-serif"), regular: 400, bold: 400 },
  { id: "bebas", label: "Bebas Neue", css: () => fam(bebas, "sans-serif"), regular: 400, bold: 400 },
  { id: "oswald", label: "Oswald", css: () => fam(oswald, "sans-serif"), regular: 400, bold: 700 },
  { id: "poppins", label: "Poppins", css: () => fam(poppins, "sans-serif"), regular: 500, bold: 800 },
  { id: "montserrat", label: "Montserrat", css: () => fam(montserrat, "sans-serif"), regular: 500, bold: 800 },
  { id: "jakarta", label: "Plus Jakarta Sans", css: () => cssVar("--font-jakarta", "sans-serif"), regular: 500, bold: 800 },
  { id: "merriweather", label: "Merriweather (serif)", css: () => fam(merriweather, "serif"), regular: 400, bold: 800 },
  { id: "pacifico", label: "Pacifico (script)", css: () => fam(pacifico, "cursive"), regular: 400, bold: 400 },
  { id: "caveat", label: "Caveat (handwritten)", css: () => fam(caveat, "cursive"), regular: 400, bold: 700 },
  { id: "mono", label: "JetBrains Mono", css: () => cssVar("--font-mono", "monospace"), regular: 500, bold: 800 },
  { id: "hindi", label: "Noto Sans Devanagari (Hindi)", css: () => fam(notoDevanagari, "sans-serif"), regular: 500, bold: 800 },
];
// font ids used by earlier versions of saved designs
const LEGACY = { impact: "anton", black: "anton", system: "jakarta", georgia: "merriweather", trebuchet: "montserrat", hand: "caveat" };
export const fontOf = (id) => FONTS.find((f) => f.id === (LEGACY[id] || id)) || FONTS[0];
export const fontCss = (id) => fontOf(id).css();
const fontStr = (l, size) => {
  const f = fontOf(l.fontId);
  return `${l.italic ? "italic " : ""}${l.bold ? f.bold : f.regular} ${Math.max(1, size)}px ${f.css()}`;
};

/* ---------------- layer factories ---------------- */
let seq = 0;
export const uid = () => `l${Date.now().toString(36)}${(seq++).toString(36)}`;

export const FILTERS0 = { brightness: 100, contrast: 100, saturate: 100, blur: 0, grayscale: 0, sepia: 0 };

export function makeText(W, H, kind = "heading", extra = {}) {
  const fs = kind === "heading" ? H * 0.12 : kind === "sub" ? H * 0.07 : H * 0.045;
  return {
    id: uid(), type: "text", name: kind === "heading" ? "Heading" : kind === "sub" ? "Subheading" : "Text",
    text: kind === "heading" ? "YOUR TITLE" : kind === "sub" ? "Add a short line" : "Small text",
    x: W / 2, y: H / 2, rot: 0, fontSize: Math.round(fs), fontId: kind === "heading" ? "anton" : "poppins",
    color: "#ffffff", bold: true, italic: false, upper: false, align: "center", opacity: 1,
    stroke: { on: kind === "heading", color: "#111111", w: 0.08 },
    shadow: { on: true, color: "#000000", a: 0.55, blur: 0.12, dx: 0.03, dy: 0.05 },
    box: { on: false, color: "#facc15", pad: 0.25, radius: 0.2 },
    ...extra,
  };
}

export function makeImage(src, nat, W, H, mode = "fit", extra = {}) {
  let w, h;
  const r = nat.w / nat.h;
  if (mode === "cover") {
    if (W / H > r) { w = W; h = W / r; } else { h = H; w = H * r; }
  } else {
    const k = Math.min((W * 0.6) / nat.w, (H * 0.6) / nat.h, 1);
    w = nat.w * k; h = nat.h * k;
  }
  return {
    id: uid(), type: "image", name: "Image", src, nat, crop: { x: 0, y: 0, w: nat.w, h: nat.h },
    x: W / 2, y: H / 2, w, h, rot: 0, flipX: false, flipY: false, opacity: 1, radius: 0,
    border: { on: false, color: "#ffffff", w: 0.02 }, shadow: { on: false }, filters: { ...FILTERS0 }, ...extra,
  };
}

/** Place an image into a slot, cropping the centre so it fills the slot without stretching. */
export function slotImage(src, nat, x, y, w, h, extra = {}) {
  const r = w / h;
  let cw = nat.w, ch = nat.w / r;
  if (ch > nat.h) { ch = nat.h; cw = nat.h * r; }
  return makeImage(src, nat, w, h, "fit", { x, y, w, h, crop: { x: (nat.w - cw) / 2, y: (nat.h - ch) / 2, w: cw, h: ch }, ...extra });
}

export const SHAPES = [
  ["rect", "Rectangle"], ["ellipse", "Circle"], ["triangle", "Triangle"], ["line", "Line"], ["arrow", "Arrow"], ["star", "Star"],
];
export const STICKERS = [
  ["burst", "WOW!", "Burst"], ["badge", "NEW", "Badge"], ["badge", "FREE", "Badge"], ["badge", "LIVE", "Badge"], ["burst", "VS", "Burst"],
  ["check", "", "Tick"], ["cross", "", "Cross"], ["heart", "", "Heart"], ["play", "", "Play button"], ["bolt", "", "Lightning"], ["star", "", "Star"], ["arrow", "", "Arrow"],
];

export function makeShape(shape, W, H, extra = {}) {
  const m = Math.min(W, H);
  const size = {
    rect: [m * 0.45, m * 0.3], ellipse: [m * 0.3, m * 0.3], triangle: [m * 0.3, m * 0.26], line: [m * 0.5, m * 0.025],
    arrow: [m * 0.42, m * 0.16], star: [m * 0.26, m * 0.26], burst: [m * 0.3, m * 0.3], badge: [m * 0.3, m * 0.12],
    check: [m * 0.22, m * 0.22], cross: [m * 0.2, m * 0.2], heart: [m * 0.24, m * 0.22], play: [m * 0.24, m * 0.24], bolt: [m * 0.16, m * 0.26],
  }[shape] || [m * 0.3, m * 0.3];
  const fill = { rect: "#facc15", ellipse: "#ef4444", triangle: "#22c55e", line: "#ffffff", arrow: "#ef4444", star: "#facc15", burst: "#ef4444", badge: "#ef4444", check: "#22c55e", cross: "#ef4444", heart: "#ef4444", play: "#ef4444", bolt: "#facc15" }[shape] || "#7c3aed";
  const names = Object.fromEntries([...SHAPES, ...STICKERS.map(([s, , n]) => [s, n])]);
  return {
    id: uid(), type: "shape", shape, name: names[shape] || "Shape", x: W / 2, y: H / 2, w: size[0], h: size[1], rot: 0,
    fill, stroke: "#ffffff", strokeW: 0, radius: shape === "badge" ? 0.5 : shape === "rect" ? 0.12 : 0, opacity: 1,
    label: "", labelColor: "#ffffff", fontId: "anton", shadow: { on: false }, ...extra,
  };
}

/* ---------------- geometry ---------------- */
let mctx = null;
const measureCtx = () => mctx || (mctx = document.createElement("canvas").getContext("2d"));

export function textLines(l) {
  return String(l.upper ? l.text.toUpperCase() : l.text).split("\n");
}

/** Width and height of a layer's box in canvas pixels. */
export function boxOf(l) {
  if (l.type !== "text") return { w: l.w, h: l.h };
  const ctx = measureCtx();
  ctx.font = fontStr(l, l.fontSize);
  const lines = textLines(l);
  const pad = l.box.on ? l.fontSize * l.box.pad : l.fontSize * 0.06;
  const w = Math.max(...lines.map((s) => ctx.measureText(s || " ").width)) + pad * 2;
  return { w, h: lines.length * l.fontSize * 1.18 + pad * 2 };
}

export function toLocal(l, px, py) {
  const a = (-l.rot * Math.PI) / 180, dx = px - l.x, dy = py - l.y;
  return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)];
}
const toWorld = (l, lx, ly) => {
  const a = (l.rot * Math.PI) / 180;
  return [l.x + lx * Math.cos(a) - ly * Math.sin(a), l.y + lx * Math.sin(a) + ly * Math.cos(a)];
};

export function hitLayer(l, px, py, tol = 0) {
  const { w, h } = boxOf(l);
  const [lx, ly] = toLocal(l, px, py);
  return Math.abs(lx) <= w / 2 + tol && Math.abs(ly) <= h / 2 + tol;
}

/** Handle positions for the selected layer (display-scale aware). */
export function handlesOf(l, scale) {
  const { w, h } = boxOf(l);
  const pad = 6 / scale;
  const hw = w / 2 + pad, hh = h / 2 + pad;
  const list = [["nw", -hw, -hh], ["ne", hw, -hh], ["sw", -hw, hh], ["se", hw, hh]];
  if (l.type === "shape") list.push(["n", 0, -hh], ["s", 0, hh], ["w", -hw, 0], ["e", hw, 0]);
  list.push(["rot", 0, -hh - 30 / scale]);
  return list.map(([k, x, y]) => [k, ...toWorld(l, x, y)]);
}

/* ---------------- image filters (pixel based, works in every browser) ---------------- */
const fcache = new Map();
const isDefault = (f) => !f || Object.keys(FILTERS0).every((k) => (f[k] ?? FILTERS0[k]) === FILTERS0[k]);

export function filtered(img, f, maxSide) {
  if (isDefault(f)) return img;
  const k = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const key = `${img.src.length}:${img.src.slice(-48)}|${JSON.stringify(f)}|${k.toFixed(3)}`;
  if (fcache.has(key)) return fcache.get(key);
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(img.naturalWidth * k));
  c.height = Math.max(1, Math.round(img.naturalHeight * k));
  const ctx = c.getContext("2d");
  if (f.blur > 0 && "filter" in ctx) ctx.filter = `blur(${(f.blur * Math.max(c.width, c.height)) / 1000}px)`;
  ctx.drawImage(img, 0, 0, c.width, c.height);
  ctx.filter = "none";
  const d = ctx.getImageData(0, 0, c.width, c.height), p = d.data;
  const br = f.brightness / 100, ct = f.contrast / 100, st = f.saturate / 100, gs = f.grayscale / 100, sp = f.sepia / 100;
  for (let i = 0; i < p.length; i += 4) {
    let r = p[i] * br, g = p[i + 1] * br, b = p[i + 2] * br;
    r = (r - 128) * ct + 128; g = (g - 128) * ct + 128; b = (b - 128) * ct + 128;
    let y = 0.299 * r + 0.587 * g + 0.114 * b;
    r = y + (r - y) * st; g = y + (g - y) * st; b = y + (b - y) * st;
    if (gs) { y = 0.299 * r + 0.587 * g + 0.114 * b; r += (y - r) * gs; g += (y - g) * gs; b += (y - b) * gs; }
    if (sp) {
      const sr = 0.393 * r + 0.769 * g + 0.189 * b, sg = 0.349 * r + 0.686 * g + 0.168 * b, sb = 0.272 * r + 0.534 * g + 0.131 * b;
      r += (sr - r) * sp; g += (sg - g) * sp; b += (sb - b) * sp;
    }
    p[i] = r < 0 ? 0 : r > 255 ? 255 : r; p[i + 1] = g < 0 ? 0 : g > 255 ? 255 : g; p[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
  }
  ctx.putImageData(d, 0, 0);
  if (fcache.size > 24) fcache.delete(fcache.keys().next().value);
  fcache.set(key, c);
  return c;
}

export const FILTER_PRESETS = [
  ["Original", FILTERS0],
  ["Vivid", { ...FILTERS0, saturate: 145, contrast: 115 }],
  ["Bright", { ...FILTERS0, brightness: 118, contrast: 105 }],
  ["Dramatic", { ...FILTERS0, contrast: 140, brightness: 92, saturate: 115 }],
  ["Black & white", { ...FILTERS0, grayscale: 100, contrast: 112 }],
  ["Warm", { ...FILTERS0, sepia: 28, saturate: 120 }],
  ["Faded", { ...FILTERS0, contrast: 82, brightness: 110, saturate: 75 }],
];

/* ---------------- drawing ---------------- */
export function rgba(hex, a = 1) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

function roundRect(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function starPath(ctx, w, h, points, inner) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const a = (Math.PI * i) / points - Math.PI / 2, k = i % 2 ? inner : 1;
    const x = (Math.cos(a) * w * k) / 2, y = (Math.sin(a) * h * k) / 2;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.closePath();
}

function shapePath(ctx, l) {
  const w = l.w, h = l.h, m = Math.min(w, h);
  switch (l.shape) {
    case "ellipse": ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); return "fill";
    case "triangle": ctx.beginPath(); ctx.moveTo(0, -h / 2); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.closePath(); return "fill";
    case "star": starPath(ctx, w, h, 5, 0.45); return "fill";
    case "burst": starPath(ctx, w, h, 12, 0.72); return "fill";
    case "line": roundRect(ctx, -w / 2, -h / 2, w, h, h / 2); return "fill";
    case "arrow": {
      const head = Math.min(w * 0.4, h * 1.1), t = h * 0.36;
      ctx.beginPath();
      ctx.moveTo(-w / 2, -t / 2); ctx.lineTo(w / 2 - head, -t / 2); ctx.lineTo(w / 2 - head, -h / 2); ctx.lineTo(w / 2, 0);
      ctx.lineTo(w / 2 - head, h / 2); ctx.lineTo(w / 2 - head, t / 2); ctx.lineTo(-w / 2, t / 2); ctx.closePath();
      return "fill";
    }
    case "heart":
      ctx.beginPath();
      ctx.moveTo(0, h * 0.42);
      ctx.bezierCurveTo(-w * 0.62, -h * 0.05, -w * 0.38, -h * 0.62, 0, -h * 0.22);
      ctx.bezierCurveTo(w * 0.38, -h * 0.62, w * 0.62, -h * 0.05, 0, h * 0.42);
      ctx.closePath();
      return "fill";
    case "bolt":
      ctx.beginPath();
      [[0.15, -0.5], [-0.42, 0.08], [-0.04, 0.08], [-0.15, 0.5], [0.42, -0.1], [0.04, -0.1]].forEach(([x, y], i) => (i ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h)));
      ctx.closePath();
      return "fill";
    case "play": ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); return "fill";
    case "check": ctx.beginPath(); ctx.moveTo(-w * 0.36, 0); ctx.lineTo(-w * 0.08, h * 0.3); ctx.lineTo(w * 0.38, -h * 0.3); ctx.lineWidth = m * 0.17; return "stroke";
    case "cross": ctx.beginPath(); ctx.moveTo(-w * 0.32, -h * 0.32); ctx.lineTo(w * 0.32, h * 0.32); ctx.moveTo(w * 0.32, -h * 0.32); ctx.lineTo(-w * 0.32, h * 0.32); ctx.lineWidth = m * 0.17; return "stroke";
    default: roundRect(ctx, -w / 2, -h / 2, w, h, (l.radius || 0) * m); return "fill";
  }
}

function applyShadow(ctx, on, size) {
  if (!on) return;
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = size * 0.08;
  ctx.shadowOffsetY = size * 0.03;
}
const noShadow = (ctx) => { ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0; };

function drawShape(ctx, l) {
  const mode = shapePath(ctx, l);
  applyShadow(ctx, l.shadow?.on, Math.min(l.w, l.h));
  if (mode === "stroke") {
    ctx.strokeStyle = l.fill; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  } else {
    ctx.fillStyle = l.fill; ctx.fill();
    noShadow(ctx);
    if (l.strokeW > 0) { ctx.strokeStyle = l.stroke; ctx.lineWidth = l.strokeW; ctx.lineJoin = "round"; ctx.stroke(); }
  }
  noShadow(ctx);
  if (l.shape === "play") {
    const m = Math.min(l.w, l.h);
    ctx.beginPath(); ctx.moveTo(-m * 0.14, -m * 0.2); ctx.lineTo(m * 0.22, 0); ctx.lineTo(-m * 0.14, m * 0.2); ctx.closePath();
    ctx.fillStyle = l.labelColor || "#fff"; ctx.fill();
  }
  if (l.label) {
    const ctx2 = ctx;
    ctx2.font = `${fontOf(l.fontId).bold} 100px ${fontCss(l.fontId)}`;
    const mw = ctx2.measureText(l.label).width || 1;
    const box = l.shape === "burst" ? 0.62 : 0.82;
    const fs = Math.min(l.h * (l.shape === "burst" ? 0.3 : 0.55), ((l.w * box) / mw) * 100);
    ctx2.font = `${fontOf(l.fontId).bold} ${fs}px ${fontCss(l.fontId)}`;
    ctx2.fillStyle = l.labelColor || "#fff";
    ctx2.textAlign = "center"; ctx2.textBaseline = "middle";
    ctx2.fillText(l.label, 0, fs * 0.04);
  }
}

function drawText(ctx, l) {
  const { w, h } = boxOf(l);
  const fs = l.fontSize, lines = textLines(l);
  if (l.box.on) {
    roundRect(ctx, -w / 2, -h / 2, w, h, fs * l.box.radius);
    ctx.fillStyle = l.box.color; ctx.fill();
  }
  ctx.font = fontStr(l, fs);
  ctx.textBaseline = "middle";
  ctx.textAlign = l.align;
  const pad = l.box.on ? fs * l.box.pad : fs * 0.06;
  const ax = l.align === "left" ? -w / 2 + pad : l.align === "right" ? w / 2 - pad : 0;
  const top = -h / 2 + pad + fs * 0.59;
  lines.forEach((line, i) => {
    const y = top + i * fs * 1.18;
    if (l.shadow.on) {
      ctx.shadowColor = rgba(l.shadow.color, l.shadow.a ?? 1); ctx.shadowBlur = fs * l.shadow.blur; ctx.shadowOffsetX = fs * l.shadow.dx; ctx.shadowOffsetY = fs * l.shadow.dy;
    }
    if (l.stroke.on && l.stroke.w > 0) {
      ctx.lineJoin = "round"; ctx.miterLimit = 2; ctx.strokeStyle = l.stroke.color; ctx.lineWidth = fs * l.stroke.w * 2;
      ctx.strokeText(line, ax, y);
      noShadow(ctx);
    }
    ctx.fillStyle = l.color;
    ctx.fillText(line, ax, y);
    noShadow(ctx);
  });
}

function drawImageLayer(ctx, l, assets, maxSide) {
  const img = assets.get(l.src);
  if (!img) return;
  const src = filtered(img, l.filters, maxSide);
  const k = src === img ? 1 : src.width / img.naturalWidth;
  const r = (l.radius || 0) * Math.min(l.w, l.h);
  ctx.save();
  if (l.shadow?.on) {
    ctx.save(); roundRect(ctx, -l.w / 2, -l.h / 2, l.w, l.h, r); applyShadow(ctx, true, Math.min(l.w, l.h)); ctx.fillStyle = "#000"; ctx.fill(); ctx.restore();
  }
  roundRect(ctx, -l.w / 2, -l.h / 2, l.w, l.h, r);
  ctx.clip();
  ctx.scale(l.flipX ? -1 : 1, l.flipY ? -1 : 1);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, l.crop.x * k, l.crop.y * k, l.crop.w * k, l.crop.h * k, -l.w / 2, -l.h / 2, l.w, l.h);
  ctx.restore();
  if (l.border?.on && l.border.w > 0) {
    const bw = l.border.w * Math.min(l.w, l.h);
    roundRect(ctx, -l.w / 2 + bw / 2, -l.h / 2 + bw / 2, l.w - bw, l.h - bw, Math.max(0, r - bw / 2));
    ctx.strokeStyle = l.border.color; ctx.lineWidth = bw; ctx.stroke();
  }
}

export function drawBackground(ctx, doc) {
  const { w, h } = doc, bg = doc.bg;
  ctx.clearRect(0, 0, w, h);
  if (bg.type === "color") { ctx.fillStyle = bg.color; ctx.fillRect(0, 0, w, h); }
  else if (bg.type === "gradient") {
    let g;
    if (bg.kind === "radial") g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) / 2);
    else {
      const a = ((bg.angle - 90) * Math.PI) / 180, r = Math.abs(w * Math.cos(a)) / 2 + Math.abs(h * Math.sin(a)) / 2;
      g = ctx.createLinearGradient(w / 2 - Math.cos(a) * r, h / 2 - Math.sin(a) * r, w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r);
    }
    g.addColorStop(0, bg.c1); g.addColorStop(1, bg.c2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }
}

/** Draw the whole design. opts.maxSide limits filter work for the on-screen preview. */
export function renderDoc(ctx, doc, assets, opts = {}) {
  drawBackground(ctx, doc);
  for (const l of doc.layers) {
    if (l.hidden) continue;
    ctx.save();
    ctx.globalAlpha = l.opacity ?? 1;
    ctx.translate(l.x, l.y);
    ctx.rotate((l.rot * Math.PI) / 180);
    if (l.type === "text") drawText(ctx, l);
    else if (l.type === "shape") drawShape(ctx, l);
    else if (l.type === "image") drawImageLayer(ctx, l, assets, opts.maxSide || MAX_SIDE);
    ctx.restore();
  }
}

/* ---------------- original templates ---------------- */
// Each template is drawn from plain shapes and text, laid out for the chosen canvas size.
const imgOrBlock = (img, x, y, w, h, extra, fallback) =>
  img ? slotImage(img.src, img.nat, x, y, w, h, extra) : { ...fallback, x, y, w, h };

export const TEMPLATES = [
  {
    id: "headline", name: "Bold headline",
    build: (W, H, img) => {
      const land = W / H >= 1.25, m = Math.min(W, H);
      const layers = [];
      if (land) {
        layers.push(imgOrBlock(img, W * 0.73, H / 2, W * 0.46, H * 0.82, { radius: 0.06, border: { on: true, color: "#ffffff", w: 0.025 }, shadow: { on: true } }, makeShape("rect", W, H, { fill: "#ffffff", opacity: 0.15, radius: 0.08 })));
        layers.push(makeText(W, H, "heading", { text: "YOUR BIG\nTITLE HERE", x: W * 0.27, y: H * 0.42, fontSize: Math.round(H * 0.15), align: "left" }));
        layers.push(makeText(W, H, "sub", { text: "Add a short hook", x: W * 0.25, y: H * 0.78, fontSize: Math.round(H * 0.065), color: "#111111", box: { on: true, color: "#facc15", pad: 0.3, radius: 0.25 }, shadow: { on: false, color: "#000", blur: 0, dx: 0, dy: 0 } }));
      } else {
        layers.push(imgOrBlock(img, W / 2, H * 0.32, W * 0.84, H * 0.48, { radius: 0.06, border: { on: true, color: "#ffffff", w: 0.025 }, shadow: { on: true } }, makeShape("rect", W, H, { fill: "#ffffff", opacity: 0.15, radius: 0.08 })));
        layers.push(makeText(W, H, "heading", { text: "YOUR BIG\nTITLE HERE", y: H * 0.71, fontSize: Math.round(m * 0.13) }));
        layers.push(makeText(W, H, "sub", { text: "Add a short hook", y: H * 0.89, fontSize: Math.round(m * 0.06), color: "#111111", box: { on: true, color: "#facc15", pad: 0.3, radius: 0.25 }, shadow: { on: false, color: "#000", blur: 0, dx: 0, dy: 0 } }));
      }
      return { bg: { type: "gradient", kind: "linear", c1: "#1e1b4b", c2: "#a21caf", angle: 135, color: "#1e1b4b" }, layers };
    },
  },
  {
    id: "howto", name: "How-to tutorial",
    build: (W, H, img) => {
      const land = W / H >= 1.25, m = Math.min(W, H);
      const layers = [makeShape("badge", W, H, { label: "HOW TO", fill: "#22c55e", x: land ? W * 0.17 : W / 2, y: H * 0.14, w: m * 0.34, h: m * 0.12 })];
      if (land) {
        layers.push(makeText(W, H, "heading", { text: "DO IT IN\n5 MINUTES", x: W * 0.28, y: H * 0.5, fontSize: Math.round(H * 0.14), align: "left", stroke: { on: false, color: "#000", w: 0 } }));
        layers.push(makeShape("arrow", W, H, { x: W * 0.55, y: H * 0.55, w: W * 0.12, h: H * 0.1, fill: "#facc15" }));
        layers.push(imgOrBlock(img, W * 0.79, H * 0.52, H * 0.66, H * 0.66, { radius: 0.5, border: { on: true, color: "#facc15", w: 0.03 } }, makeShape("ellipse", W, H, { fill: "#334155" })));
      } else {
        layers.push(imgOrBlock(img, W / 2, H * 0.42, m * 0.62, m * 0.62, { radius: 0.5, border: { on: true, color: "#facc15", w: 0.03 } }, makeShape("ellipse", W, H, { fill: "#334155" })));
        layers.push(makeText(W, H, "heading", { text: "DO IT IN\n5 MINUTES", y: H * 0.8, fontSize: Math.round(m * 0.12), stroke: { on: false, color: "#000", w: 0 } }));
      }
      return { bg: { type: "color", color: "#0f172a", kind: "linear", c1: "#0f172a", c2: "#1e293b", angle: 90 }, layers };
    },
  },
  {
    id: "versus", name: "Before / after",
    build: (W, H, img) => {
      const land = W / H >= 1, m = Math.min(W, H);
      const a = land ? [W * 0.25, H / 2, W / 2, H] : [W / 2, H * 0.25, W, H / 2];
      const b = land ? [W * 0.75, H / 2, W / 2, H] : [W / 2, H * 0.75, W, H / 2];
      const layers = [
        makeShape("rect", W, H, { x: a[0], y: a[1], w: a[2], h: a[3], fill: "#1f2937", radius: 0 }),
        img ? slotImage(img.src, img.nat, b[0], b[1], b[2], b[3]) : makeShape("rect", W, H, { x: b[0], y: b[1], w: b[2], h: b[3], fill: "#f59e0b", radius: 0 }),
        makeShape("badge", W, H, { label: "BEFORE", fill: "#ef4444", x: a[0], y: land ? H * 0.12 : a[1] - H * 0.17, w: m * 0.3, h: m * 0.1 }),
        makeShape("badge", W, H, { label: "AFTER", fill: "#22c55e", x: b[0], y: land ? H * 0.12 : b[1] - H * 0.17, w: m * 0.3, h: m * 0.1 }),
        makeShape("burst", W, H, { label: "VS", fill: "#facc15", labelColor: "#111111", x: W / 2, y: H / 2, w: m * 0.26, h: m * 0.26 }),
      ];
      return { bg: { type: "color", color: "#111827", kind: "linear", c1: "#111827", c2: "#374151", angle: 90 }, layers };
    },
  },
  {
    id: "toplist", name: "Top list",
    build: (W, H, img) => {
      const land = W / H >= 1.25, m = Math.min(W, H);
      const layers = [];
      if (img) layers.push(imgOrBlock(img, land ? W * 0.76 : W / 2, land ? H / 2 : H * 0.74, land ? W * 0.4 : W * 0.8, land ? H * 0.76 : H * 0.36, { radius: 0.05, border: { on: true, color: "#111111", w: 0.025 } }));
      layers.push(makeText(W, H, "heading", { text: "TOP 10", x: land && img ? W * 0.29 : W / 2, y: land ? H * 0.38 : H * 0.24, fontSize: Math.round(m * (land && img ? 0.26 : 0.3)), color: "#111111", stroke: { on: false, color: "#fff", w: 0 }, shadow: { on: true, color: "#000000", a: 0.25, blur: 0, dx: 0.04, dy: 0.04 } }));
      layers.push(makeText(W, H, "sub", { text: "THINGS YOU NEED TO KNOW", x: land && img ? W * 0.3 : W / 2, y: land ? H * 0.72 : H * 0.44, fontSize: Math.round(m * 0.065), color: "#ffffff", box: { on: true, color: "#111111", pad: 0.3, radius: 0.15 }, shadow: { on: false, color: "#000", blur: 0, dx: 0, dy: 0 } }));
      layers.push(makeShape("star", W, H, { x: W * 0.08, y: H * 0.14, w: m * 0.14, h: m * 0.14, fill: "#ef4444" }));
      return { bg: { type: "gradient", kind: "linear", c1: "#fde047", c2: "#f97316", angle: 160, color: "#fde047" }, layers };
    },
  },
  {
    id: "sale", name: "Sale / announcement",
    build: (W, H, img) => {
      const land = W / H >= 1.25, m = Math.min(W, H);
      const layers = [];
      if (img) layers.push(imgOrBlock(img, land ? W * 0.22 : W / 2, land ? H / 2 : H * 0.22, land ? W * 0.34 : m * 0.5, land ? W * 0.34 : m * 0.5, { radius: 0.5, border: { on: true, color: "#ffffff", w: 0.03 } }));
      const cx = land && img ? W * 0.62 : W / 2;
      layers.push(makeText(W, H, "heading", { text: "BIG SALE", x: cx, y: land ? H * 0.38 : H * 0.5, fontSize: Math.round(m * 0.22) }));
      layers.push(makeShape("badge", W, H, { label: "UP TO 50% OFF", fill: "#ffffff", labelColor: "#dc2626", x: cx, y: land ? H * 0.66 : H * 0.68, w: m * 0.62, h: m * 0.13 }));
      layers.push(makeShape("burst", W, H, { label: "NOW", fill: "#facc15", labelColor: "#111111", x: W * 0.88, y: H * 0.18, w: m * 0.24, h: m * 0.24, rot: 12 }));
      return { bg: { type: "gradient", kind: "radial", c1: "#ef4444", c2: "#7f1d1d", angle: 90, color: "#b91c1c" }, layers };
    },
  },
  {
    id: "minimal", name: "Clean & minimal",
    build: (W, H, img) => {
      const land = W / H >= 1.25, m = Math.min(W, H);
      const layers = [];
      if (img) layers.push(imgOrBlock(img, land ? W * 0.75 : W / 2, land ? H / 2 : H * 0.3, land ? W * 0.5 : W, land ? H : H * 0.6, {}));
      const tx = land && img ? W * 0.07 : W * 0.08;
      layers.push(makeShape("rect", W, H, { x: tx + m * 0.06, y: land ? H * 0.3 : H * 0.66, w: m * 0.12, h: m * 0.02, fill: "#7c3aed", radius: 0.5 }));
      layers.push(makeText(W, H, "heading", { text: "A clear title\nthat says it all", fontId: "jakarta", color: "#111827", align: "left", stroke: { on: false, color: "#000", w: 0 }, shadow: { on: false, color: "#000", blur: 0, dx: 0, dy: 0 }, fontSize: Math.round(m * 0.1), y: land ? H * 0.5 : H * 0.8 }));
      layers[layers.length - 1].x = tx + boxOf(layers[layers.length - 1]).w / 2;
      return { bg: { type: "color", color: "#f8fafc", kind: "linear", c1: "#f8fafc", c2: "#e2e8f0", angle: 90 }, layers };
    },
  },
];

export const blankDoc = (W, H) => ({ w: W, h: H, bg: { type: "gradient", kind: "linear", c1: "#4f46e5", c2: "#db2777", angle: 135, color: "#4f46e5" }, layers: [] });

/* ---------------- saving designs on this device (IndexedDB) ---------------- */
const DB = "toolsivo-thumbnail-maker", STORE = "designs";
function openDb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: "id" });
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function run(mode, fn) {
  const db = await openDb();
  return new Promise((res, rej) => {
    const t = db.transaction(STORE, mode);
    const req = fn(t.objectStore(STORE));
    t.oncomplete = () => { db.close(); res(req?.result); };
    t.onerror = () => { db.close(); rej(t.error); };
  });
}
export const saveDesign = (rec) => run("readwrite", (s) => s.put(rec));
export const listDesigns = async () => ((await run("readonly", (s) => s.getAll())) || []).sort((a, b) => b.updated - a.updated);
export const deleteDesign = (id) => run("readwrite", (s) => s.delete(id));
