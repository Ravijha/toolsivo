"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Download, Undo2, Redo2, Copy, Trash2, ArrowUp, ArrowDown, LayoutTemplate, MonitorPlay, Save, FolderOpen, FilePlus2,
  Type, ImageIcon, Shapes as ShapesIcon, PaintBucket, Sparkles, Layers as LayersIcon, Eye, EyeOff, RotateCcw, RotateCw,
  FlipHorizontal, FlipVertical, Crop as CropIcon, Film, X as Close, Bold, Italic, AlignLeft, AlignCenter, AlignRight, CaseUpper, Upload,
} from "lucide-react";
import { Dropzone, Field, Seg, Range, Toggle } from "@/components/ui";
import ZoomView from "@/components/ZoomView";
import Cropper from "@/components/Cropper";
import { loadImage, makeCanvas, canvasToBlob, downloadBlob, downloadText, toast } from "@/lib/file";
import {
  PLATFORMS, FONTS, FILTERS0, FILTER_PRESETS, SHAPES, STICKERS, TEMPLATES, MAX_SIDE, uid, makeText, makeImage, makeShape,
  boxOf, toLocal, hitLayer, handlesOf, renderDoc, blankDoc, saveDesign, listDesigns, deleteDesign,
} from "@/lib/thumbnail";

// Thumbnail Maker: a layer-based editor for thumbnails, social posts and banners. Runs entirely in the browser.

const SWATCHES = ["#ffffff", "#111111", "#facc15", "#ef4444", "#22c55e", "#0ea5e9", "#7c3aed", "#ec4899", "#f97316"];
const GRADIENTS = [["#4f46e5", "#db2777"], ["#0f172a", "#1e3a8a"], ["#f97316", "#facc15"], ["#059669", "#0ea5e9"], ["#7f1d1d", "#ef4444"], ["#111827", "#6b7280"], ["#fdf2f8", "#e0e7ff"], ["#a21caf", "#1e1b4b"]];
const UPLOAD_MAX = 2560;

/** Read an image file, scale very large photos down, and return a self-contained data URL. */
async function fileToAsset(file) {
  const img = await loadImage(file);
  const k = Math.min(1, UPLOAD_MAX / Math.max(img.naturalWidth, img.naturalHeight));
  const c = makeCanvas(img.naturalWidth * k, img.naturalHeight * k);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  URL.revokeObjectURL(img.src);
  const src = c.toDataURL(file.type === "image/jpeg" ? "image/jpeg" : "image/png", 0.92);
  return { src, nat: { w: c.width, h: c.height } };
}

function ColorRow({ value, onChange, label }) {
  return (
    <Field label={label}>
      <div className="row" style={{ gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {SWATCHES.map((c) => (
          <button key={c} type="button" onClick={() => onChange(c)} aria-label={`Colour ${c}`}
            style={{ width: 26, height: 26, borderRadius: 99, background: c, cursor: "pointer", border: value === c ? "3px solid var(--brand)" : "1px solid var(--border-strong)" }} />
        ))}
        <input type="color" value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"} onChange={(e) => onChange(e.target.value)} aria-label={`${label} – custom`} />
      </div>
    </Field>
  );
}

/** Small preview canvas for templates and stickers. */
function MiniCanvas({ doc, assets, tick, maxW = 220, maxH = 140 }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || !doc) return;
    const k = Math.min(maxW / doc.w, maxH / doc.h);
    c.width = Math.round(doc.w * k); c.height = Math.round(doc.h * k);
    const ctx = c.getContext("2d");
    ctx.setTransform(k, 0, 0, k, 0, 0);
    renderDoc(ctx, doc, assets, { maxSide: 500 });
  }, [doc, assets, tick, maxW, maxH]);
  return <canvas ref={ref} style={{ display: "block", maxWidth: "100%", borderRadius: 8, background: "var(--checker)" }} />;
}

function Modal({ title, onClose, children, wide }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={title} onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(8,8,20,.6)", display: "grid", placeItems: "center", padding: 16 }}>
      <div className="panel" onClick={(e) => e.stopPropagation()}
        style={{ width: "100%", maxWidth: wide ? 980 : 640, maxHeight: "calc(100vh - 32px)", overflow: "auto", background: "var(--elev)" }}>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ margin: 0, fontSize: "1.05rem" }}>{title}</h3>
          <button className="btn btn-sm btn-icon" onClick={onClose} aria-label="Close"><Close size={16} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function ThumbnailMaker() {
  const [stage, setStage] = useState("platform"); // platform → start → edit
  const [platform, setPlatform] = useState("youtube");
  const [sizeIdx, setSizeIdx] = useState(0);
  const [custom, setCustom] = useState({ w: 1280, h: 720 });
  const [startImg, setStartImg] = useState(null);
  const [doc, setDocState] = useState(null);
  const docRef = useRef(null);
  const hist = useRef({ past: [], future: [], key: null, t: 0 });
  const [, bump] = useState(0);
  const [sel, setSel] = useState(null);
  const [tab, setTab] = useState("text");
  const assets = useRef(new Map());
  const [tick, setTick] = useState(0);
  const [modal, setModal] = useState(null);
  const [format, setFormat] = useState("png");
  const [quality, setQuality] = useState(92);
  const [designId, setDesignId] = useState(null);
  const [designs, setDesigns] = useState([]);
  const [guides, setGuides] = useState(null);
  const canvasRef = useRef(null);
  const [canvasEl, setCanvasEl] = useState(null);
  const ro = useRef(null);
  const drag = useRef(null);
  const textRef = useRef(null);
  const renderBump = useCallback(() => setTick((t) => t + 1), []);

  // fonts: make sure web fonts used on the canvas are loaded before drawing
  useEffect(() => {
    if (!document.fonts?.load) return;
    const loads = FONTS.flatMap((f) => [...new Set([f.regular, f.bold])].map((w) => document.fonts.load(`${w} 40px ${f.css()}`, f.id === "hindi" ? "अ" : "A").catch(() => {})));
    Promise.all(loads).then(renderBump);
  }, [renderBump]);

  const ensureAsset = useCallback((src) => {
    if (!src || assets.current.has(src)) return Promise.resolve(assets.current.get(src));
    return new Promise((res) => {
      const im = new Image();
      im.onload = () => { assets.current.set(src, im); renderBump(); res(im); };
      im.onerror = () => res(null);
      im.src = src;
    });
  }, [renderBump]);
  const ensureAll = useCallback((d) => Promise.all((d?.layers || []).filter((l) => l.type === "image").map((l) => ensureAsset(l.src))), [ensureAsset]);
  useEffect(() => { ensureAll(doc); }, [doc, ensureAll]);

  /* ---------- document + history ---------- */
  const setDoc = useCallback((next, opt = {}) => {
    const prev = docRef.current;
    if (opt.commit !== false && prev && prev !== next) {
      const h = hist.current, now = Date.now();
      if (!(opt.key && h.key === opt.key && now - h.t < 700)) {
        h.past.push(prev);
        if (h.past.length > 100) h.past.shift();
      }
      h.key = opt.key || null; h.t = now; h.future = [];
      bump((n) => n + 1);
    }
    docRef.current = next;
    setDocState(next);
  }, []);
  const resetHistory = () => { hist.current = { past: [], future: [], key: null, t: 0 }; bump((n) => n + 1); };
  const undo = useCallback(() => {
    const h = hist.current;
    if (!h.past.length) return;
    h.future.unshift(docRef.current);
    const prev = h.past.pop();
    h.key = null;
    docRef.current = prev; setDocState(prev); bump((n) => n + 1);
  }, []);
  const redo = useCallback(() => {
    const h = hist.current;
    if (!h.future.length) return;
    h.past.push(docRef.current);
    const next = h.future.shift();
    h.key = null;
    docRef.current = next; setDocState(next); bump((n) => n + 1);
  }, []);

  const selLayer = doc?.layers.find((l) => l.id === sel) || null;
  const updateLayer = useCallback((id, patch, key) => {
    const d = docRef.current;
    setDoc({ ...d, layers: d.layers.map((l) => (l.id === id ? { ...l, ...(typeof patch === "function" ? patch(l) : patch) } : l)) }, { key });
  }, [setDoc]);
  const upd = (patch, key) => sel && updateLayer(sel, patch, key ?? `${sel}:${Object.keys(typeof patch === "function" ? {} : patch).join(",")}`);
  const addLayer = useCallback((l) => {
    const d = docRef.current;
    setDoc({ ...d, layers: [...d.layers, l] });
    setSel(l.id);
  }, [setDoc]);

  const tabFor = (l) => (l.type === "text" ? "text" : l.type === "image" ? "images" : "shapes");
  const select = (l) => { setSel(l?.id || null); if (l) setTab((t) => (t === "layers" || (t === "effects" && l.type === "image") ? t : tabFor(l))); };

  const duplicate = useCallback(() => {
    const d = docRef.current, l = d?.layers.find((x) => x.id === sel);
    if (!l) return;
    const off = Math.min(d.w, d.h) * 0.03;
    const copy = { ...structuredClone(l), id: uid(), x: l.x + off, y: l.y + off };
    const i = d.layers.indexOf(l);
    setDoc({ ...d, layers: [...d.layers.slice(0, i + 1), copy, ...d.layers.slice(i + 1)] });
    setSel(copy.id);
  }, [sel, setDoc]);
  const remove = useCallback(() => {
    const d = docRef.current;
    if (!d || !sel) return;
    setDoc({ ...d, layers: d.layers.filter((l) => l.id !== sel) });
    setSel(null);
  }, [sel, setDoc]);
  const move = useCallback((dir) => {
    const d = docRef.current, i = d?.layers.findIndex((l) => l.id === sel);
    if (i == null || i < 0) return;
    const j = i + dir;
    if (j < 0 || j >= d.layers.length) return;
    const ls = [...d.layers];
    [ls[i], ls[j]] = [ls[j], ls[i]];
    setDoc({ ...d, layers: ls });
  }, [sel, setDoc]);

  /* ---------- starting a design ---------- */
  const sizes = PLATFORMS.find((p) => p.id === platform).sizes;
  const chosen = platform === "other" && sizeIdx === -1 ? [custom.w, custom.h] : sizes[Math.max(0, sizeIdx)].slice(1);
  const begin = (d) => {
    hist.current = { past: [], future: [], key: null, t: 0 };
    docRef.current = d; setDocState(d); setSel(null); setDesignId(null); setStage("edit"); setTab("text");
  };
  const startWith = (tpl) => {
    const [W, H] = chosen;
    if (!tpl) {
      const d = blankDoc(W, H);
      if (startImg) d.layers.push({ ...makeImage(startImg.src, startImg.nat, W, H, "cover"), name: "Background photo" });
      return begin(d);
    }
    begin({ w: W, h: H, ...tpl.build(W, H, startImg) });
  };
  const onStartUpload = async ([f]) => {
    try { const a = await fileToAsset(f); await ensureAsset(a.src); setStartImg(a); } catch (e) { toast(e.message); }
  };

  /* ---------- adding content ---------- */
  const addImageFile = async ([f]) => {
    try {
      const a = await fileToAsset(f);
      await ensureAsset(a.src);
      const d = docRef.current;
      const empty = !d.layers.some((l) => l.type === "image");
      addLayer(makeImage(a.src, a.nat, d.w, d.h, empty ? "cover" : "fit"));
      setTab("images");
    } catch (e) { toast(e.message); }
  };
  const replaceImage = async ([f]) => {
    if (!selLayer || selLayer.type !== "image") return;
    try {
      const a = await fileToAsset(f);
      await ensureAsset(a.src);
      const r = selLayer.w / selLayer.h;
      let cw = a.nat.w, ch = a.nat.w / r;
      if (ch > a.nat.h) { ch = a.nat.h; cw = a.nat.h * r; }
      upd({ src: a.src, nat: a.nat, crop: { x: (a.nat.w - cw) / 2, y: (a.nat.h - ch) / 2, w: cw, h: ch } });
    } catch (e) { toast(e.message); }
  };

  /* ---------- canvas rendering ---------- */
  const setCanvas = useCallback((el) => {
    canvasRef.current = el;
    setCanvasEl(el);
    ro.current?.disconnect();
    if (el) { ro.current = new ResizeObserver(renderBump); ro.current.observe(el); }
  }, [renderBump]);
  useEffect(() => () => ro.current?.disconnect(), []);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c || !doc) return;
    if (c.width !== doc.w) c.width = doc.w;
    if (c.height !== doc.h) c.height = doc.h;
    const ctx = c.getContext("2d");
    renderDoc(ctx, doc, assets.current, { maxSide: 1600 });
    const rect = c.getBoundingClientRect();
    const scale = rect.width ? rect.width / doc.w : 1;
    const px = 1 / scale;
    if (guides) {
      ctx.save(); ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 1.5 * px; ctx.setLineDash([6 * px, 4 * px]);
      if (guides.x) { ctx.beginPath(); ctx.moveTo(doc.w / 2, 0); ctx.lineTo(doc.w / 2, doc.h); ctx.stroke(); }
      if (guides.y) { ctx.beginPath(); ctx.moveTo(0, doc.h / 2); ctx.lineTo(doc.w, doc.h / 2); ctx.stroke(); }
      ctx.restore();
    }
    const l = doc.layers.find((x) => x.id === sel);
    if (l && !l.hidden) {
      const { w, h } = boxOf(l), pad = 6 * px;
      ctx.save();
      ctx.translate(l.x, l.y); ctx.rotate((l.rot * Math.PI) / 180);
      ctx.strokeStyle = "#7c5cff"; ctx.lineWidth = 2 * px; ctx.setLineDash([7 * px, 5 * px]);
      ctx.strokeRect(-w / 2 - pad, -h / 2 - pad, w + pad * 2, h + pad * 2);
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(0, -h / 2 - pad); ctx.lineTo(0, -h / 2 - pad - 30 * px); ctx.stroke();
      ctx.restore();
      for (const [k, hx, hy] of handlesOf(l, scale)) {
        ctx.beginPath(); ctx.arc(hx, hy, (k === "rot" ? 7 : k.length === 1 ? 5 : 7) * px, 0, Math.PI * 2);
        ctx.fillStyle = k === "rot" ? "#7c5cff" : "#ffffff"; ctx.fill();
        ctx.lineWidth = 2.5 * px; ctx.strokeStyle = "#7c5cff"; ctx.stroke();
      }
    }
  }, [doc, sel, tick, canvasEl, guides]);

  /* ---------- pointer interaction ---------- */
  const pointer = (e) => {
    const c = canvasRef.current, r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * doc.w) / r.width, y: ((e.clientY - r.top) * doc.h) / r.height, scale: r.width / doc.w };
  };
  const onDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    const p = pointer(e), d = docRef.current;
    const cur = d.layers.find((l) => l.id === sel);
    if (cur && !cur.hidden) {
      for (const [k, hx, hy] of handlesOf(cur, p.scale)) {
        if (Math.hypot(p.x - hx, p.y - hy) <= 13 / p.scale) {
          drag.current = { mode: k === "rot" ? "rot" : "resize", handle: k, id: cur.id, start: cur, p0: p, startDoc: d };
          e.currentTarget.setPointerCapture(e.pointerId);
          return;
        }
      }
    }
    const hit = [...d.layers].reverse().find((l) => !l.hidden && hitLayer(l, p.x, p.y, 4 / p.scale));
    select(hit);
    if (hit) {
      drag.current = { mode: "move", id: hit.id, start: hit, p0: p, startDoc: d };
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };
  const onMove = (e) => {
    const g = drag.current;
    if (!g) return;
    const p = pointer(e), d = docRef.current, s = g.start;
    let patch = {}, gd = null;
    if (g.mode === "move") {
      let x = s.x + (p.x - g.p0.x), y = s.y + (p.y - g.p0.y);
      const snap = 8 / p.scale;
      gd = {};
      if (Math.abs(x - d.w / 2) < snap) { x = d.w / 2; gd.x = true; }
      if (Math.abs(y - d.h / 2) < snap) { y = d.h / 2; gd.y = true; }
      patch = { x, y };
    } else if (g.mode === "rot") {
      let a = (Math.atan2(p.y - s.y, p.x - s.x) * 180) / Math.PI + 90;
      if (a > 180) a -= 360;
      if (e.shiftKey) a = Math.round(a / 15) * 15;
      else { const n = Math.round(a / 45) * 45; if (Math.abs(a - n) < 4) a = n; }
      patch = { rot: Math.round(a * 10) / 10 };
    } else {
      const k = g.handle;
      if (k.length === 2) {
        const [ax, ay] = toLocal(s, g.p0.x, g.p0.y), [bx, by] = toLocal(s, p.x, p.y);
        const f = Math.max(0.05, Math.hypot(bx, by) / Math.max(1, Math.hypot(ax, ay)));
        patch = s.type === "text" ? { fontSize: Math.max(6, Math.round(s.fontSize * f)) } : { w: Math.max(6, s.w * f), h: Math.max(6, s.h * f) };
      } else {
        const [lx, ly] = toLocal(s, p.x, p.y);
        patch = k === "e" || k === "w" ? { w: Math.max(6, Math.abs(lx) * 2) } : { h: Math.max(6, Math.abs(ly) * 2) };
      }
    }
    setGuides(gd && (gd.x || gd.y) ? gd : null);
    setDoc({ ...d, layers: d.layers.map((l) => (l.id === g.id ? { ...l, ...patch } : l)) }, { commit: false });
  };
  const onUp = () => {
    const g = drag.current;
    drag.current = null;
    setGuides(null);
    if (g && docRef.current !== g.startDoc) {
      const h = hist.current;
      h.past.push(g.startDoc); h.future = []; h.key = null;
      bump((n) => n + 1);
    }
  };
  const onDouble = () => {
    if (selLayer?.type === "text") { setTab("text"); setTimeout(() => { textRef.current?.focus(); textRef.current?.select(); }, 30); }
    if (selLayer?.type === "image") setModal("crop");
  };

  /* ---------- export ---------- */
  const renderFull = useCallback(async (d, bgWhite) => {
    await ensureAll(d);
    const c = makeCanvas(d.w, d.h);
    const ctx = c.getContext("2d");
    if (bgWhite) { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, c.width, c.height); }
    const tmp = makeCanvas(d.w, d.h);
    renderDoc(tmp.getContext("2d"), d, assets.current, { maxSide: MAX_SIDE });
    ctx.drawImage(tmp, 0, 0);
    return c;
  }, [ensureAll]);
  const download = async () => {
    const d = docRef.current;
    const type = { png: "image/png", jpg: "image/jpeg", webp: "image/webp" }[format];
    const c = await renderFull(d, format === "jpg");
    const blob = await canvasToBlob(c, type, format === "png" ? undefined : quality / 100);
    downloadBlob(blob, `thumbnail-${d.w}x${d.h}.${format}`);
  };
  const smallPreview = async (maxW) => {
    const d = docRef.current, c = await renderFull(d, true); // JPEG preview: show transparent areas as white
    const k = Math.min(1, maxW / d.w), s = makeCanvas(d.w * k, d.h * k);
    s.getContext("2d").drawImage(c, 0, 0, s.width, s.height);
    return s.toDataURL("image/jpeg", 0.85);
  };

  /* ---------- saving on this device ---------- */
  const refreshDesigns = useCallback(async () => {
    try { setDesigns(await listDesigns()); } catch { setDesigns([]); }
  }, []);
  useEffect(() => { refreshDesigns(); }, [refreshDesigns]);
  const save = useCallback(async () => {
    const d = docRef.current;
    if (!d) return;
    const first = d.layers.find((l) => l.type === "text");
    const name = window.prompt("Name this design", first ? first.text.split("\n")[0].slice(0, 40) : "Untitled design");
    if (name === null) return;
    try {
      const id = designId || uid();
      await saveDesign({ id, name: name || "Untitled design", updated: Date.now(), w: d.w, h: d.h, doc: d, thumb: await smallPreview(320) });
      setDesignId(id);
      toast("Design saved on this device");
      refreshDesigns();
    } catch {
      toast("Could not save — your browser may be blocking storage");
    }
  }, [designId, refreshDesigns]); // eslint-disable-line react-hooks/exhaustive-deps
  const openDesign = async (rec) => {
    await ensureAll(rec.doc);
    hist.current = { past: [], future: [], key: null, t: 0 };
    docRef.current = rec.doc; setDocState(rec.doc); setSel(null); setDesignId(rec.id); setStage("edit"); setModal(null);
  };
  const exportFile = () => downloadText(JSON.stringify({ app: "toolsivo-thumbnail-maker", version: 1, doc: docRef.current }), "thumbnail-design.json", "application/json");
  const importFile = async ([f]) => {
    try {
      const j = JSON.parse(await f.text());
      if (!j?.doc?.layers || !j.doc.w) throw new Error("bad");
      await openDesign({ id: null, doc: j.doc });
    } catch { toast("This file is not a Thumbnail Maker design"); }
  };

  /* ---------- keyboard shortcuts ---------- */
  useEffect(() => {
    if (stage !== "edit") return;
    const onKey = (e) => {
      if (modal) return;
      const t = e.target;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) return;
      const mod = e.ctrlKey || e.metaKey, key = e.key.toLowerCase();
      if (mod && key === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); }
      else if (mod && key === "y") { e.preventDefault(); redo(); }
      else if (mod && key === "d") { e.preventDefault(); duplicate(); }
      else if (mod && key === "s") { e.preventDefault(); save(); }
      else if ((key === "delete" || key === "backspace") && sel) { e.preventDefault(); remove(); }
      else if (key === "]") move(1);
      else if (key === "[") move(-1);
      else if (key === "escape") setSel(null);
      else if (key.startsWith("arrow") && sel) {
        e.preventDefault();
        const n = e.shiftKey ? 10 : 1;
        const dx = key === "arrowleft" ? -n : key === "arrowright" ? n : 0, dy = key === "arrowup" ? -n : key === "arrowdown" ? n : 0;
        updateLayer(sel, (l) => ({ x: l.x + dx, y: l.y + dy }), "nudge");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage, modal, sel, undo, redo, duplicate, save, remove, move, updateLayer]);

  /* ---------- canvas size ---------- */
  const resizeCanvas = (W, H) => {
    const d = docRef.current;
    if (!W || !H || (W === d.w && H === d.h)) return;
    const sx = W / d.w, sy = H / d.h, s = Math.min(sx, sy);
    setDoc({
      ...d, w: W, h: H,
      layers: d.layers.map((l) => ({ ...l, x: l.x * sx, y: l.y * sy, ...(l.type === "text" ? { fontSize: Math.max(6, Math.round(l.fontSize * s)) } : { w: l.w * s, h: l.h * s }) })),
    });
  };

  /* ================= render ================= */
  if (stage === "platform") {
    return (
      <div className="stack" style={{ gap: 20 }}>
        <div className="panel stack">
          <div className="panel-title">Step 1 · Where will you use it?</div>
          <Seg options={PLATFORMS.map((p) => ({ label: p.label, value: p.id }))} value={platform} onChange={(v) => { setPlatform(v); setSizeIdx(0); }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 10 }}>
            {sizes.map(([name, w, h], i) => (
              <button key={name} type="button" className="btn" onClick={() => setSizeIdx(i)}
                style={{ height: "auto", padding: "12px 14px", flexDirection: "column", alignItems: "flex-start", gap: 2, ...(sizeIdx === i ? { borderColor: "var(--brand)", boxShadow: "0 0 0 3px color-mix(in srgb, var(--brand) 25%, transparent)" } : {}) }}>
                <b>{name}</b><small className="muted">{w} × {h} px</small>
              </button>
            ))}
            {platform === "other" && (
              <button type="button" className="btn" onClick={() => setSizeIdx(-1)}
                style={{ height: "auto", padding: "12px 14px", flexDirection: "column", alignItems: "flex-start", gap: 2, ...(sizeIdx === -1 ? { borderColor: "var(--brand)", boxShadow: "0 0 0 3px color-mix(in srgb, var(--brand) 25%, transparent)" } : {}) }}>
                <b>Custom size</b><small className="muted">Any width and height</small>
              </button>
            )}
          </div>
          {platform === "other" && sizeIdx === -1 && (
            <div className="grid-2">
              <Field label="Width (px)"><input className="input" type="number" min={50} max={MAX_SIDE} value={custom.w} onChange={(e) => setCustom({ ...custom, w: Math.min(MAX_SIDE, Math.max(0, +e.target.value || 0)) })} /></Field>
              <Field label="Height (px)"><input className="input" type="number" min={50} max={MAX_SIDE} value={custom.h} onChange={(e) => setCustom({ ...custom, h: Math.min(MAX_SIDE, Math.max(0, +e.target.value || 0)) })} /></Field>
            </div>
          )}
          <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <small className="muted">Canvas: {chosen[0]} × {chosen[1]} px</small>
            <button className="btn btn-primary" disabled={chosen[0] < 50 || chosen[1] < 50} onClick={() => setStage("start")}>Continue</button>
          </div>
        </div>
        {designs.length > 0 && (
          <div className="panel stack">
            <div className="panel-title">Or continue a saved design</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 12 }}>
              {designs.slice(0, 6).map((r) => (
                <button key={r.id} type="button" className="btn" onClick={() => openDesign(r)} style={{ height: "auto", padding: 8, flexDirection: "column", alignItems: "stretch", gap: 6 }}>
                  <img src={r.thumb} alt="" style={{ width: "100%", borderRadius: 8 }} />
                  <small style={{ textAlign: "left" }}><b>{r.name}</b></small>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (stage === "start") {
    const [W, H] = chosen;
    return (
      <div className="stack" style={{ gap: 20 }}>
        <div className="panel stack">
          <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <div className="panel-title" style={{ margin: 0 }}>Step 2 · Upload an image or choose a template</div>
            <button className="btn btn-sm" onClick={() => setStage("platform")}>← Change size ({W} × {H})</button>
          </div>
          {startImg ? (
            <div className="row" style={{ gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              <img src={startImg.src} alt="Your upload" style={{ height: 90, borderRadius: 10, boxShadow: "var(--shadow)" }} />
              <div className="stack" style={{ gap: 8 }}>
                <small className="muted">Your photo is ready. Use it on its own, or pick a template below — the template will place your photo for you.</small>
                <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                  <button className="btn btn-primary btn-sm" onClick={() => startWith(null)}>Use my photo</button>
                  <button className="btn btn-sm" onClick={() => setStartImg(null)}>Remove photo</button>
                </div>
              </div>
            </div>
          ) : (
            <Dropzone onFiles={onStartUpload} title="Upload an image (optional)" hint="JPG, PNG or WebP from your computer or phone — it stays on your device." />
          )}
        </div>
        <div className="panel stack">
          <div className="panel-title">Templates</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 12 }}>
            <button type="button" className="btn" onClick={() => startWith(null)} style={{ height: "auto", minHeight: 120, padding: 10, flexDirection: "column", gap: 6 }}>
              <FilePlus2 size={26} /><b>Blank canvas</b><small className="muted">Start from scratch</small>
            </button>
            {TEMPLATES.map((t) => (
              <TemplateCard key={t.id} t={t} W={W} H={H} img={startImg} assets={assets.current} tick={tick} onPick={() => startWith(t)} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- editor ---------- */
  if (!doc) return null;
  const h = hist.current;
  const tabs = [
    ["text", "Text", Type], ["images", "Images", ImageIcon], ["shapes", "Shapes", ShapesIcon],
    ["background", "Background", PaintBucket], ["effects", "Effects", Sparkles], ["layers", "Layers", LayersIcon],
  ];
  const isText = selLayer?.type === "text", isImg = selLayer?.type === "image", isShape = selLayer?.type === "shape";
  const m = Math.min(doc.w, doc.h);
  const allSizes = PLATFORMS.flatMap((p) => p.sizes.map(([n, w, hh]) => [`${p.label} · ${n}`, w, hh]));

  return (
    <div className="tool-cols wide-side">
      <div className="stack">
        <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
          <button className="btn btn-sm btn-icon" onClick={undo} disabled={!h.past.length} title="Undo (Ctrl+Z)" aria-label="Undo"><Undo2 size={16} /></button>
          <button className="btn btn-sm btn-icon" onClick={redo} disabled={!h.future.length} title="Redo (Ctrl+Y)" aria-label="Redo"><Redo2 size={16} /></button>
          <span style={{ width: 6 }} />
          <button className="btn btn-sm btn-icon" onClick={duplicate} disabled={!sel} title="Duplicate (Ctrl+D)" aria-label="Duplicate"><Copy size={16} /></button>
          <button className="btn btn-sm btn-icon btn-danger" onClick={remove} disabled={!sel} title="Delete (Del)" aria-label="Delete"><Trash2 size={16} /></button>
          <button className="btn btn-sm btn-icon" onClick={() => move(1)} disabled={!sel} title="Bring forward ( ] )" aria-label="Bring forward"><ArrowUp size={16} /></button>
          <button className="btn btn-sm btn-icon" onClick={() => move(-1)} disabled={!sel} title="Send backward ( [ )" aria-label="Send backward"><ArrowDown size={16} /></button>
          <span style={{ flex: 1 }} />
          <button className="btn btn-sm" onClick={() => setModal("templates")}><LayoutTemplate size={15} /> Templates</button>
          <button className="btn btn-sm" onClick={() => setModal("preview")}><MonitorPlay size={15} /> Preview</button>
          <button className="btn btn-sm" onClick={save} title="Save on this device (Ctrl+S)"><Save size={15} /> Save</button>
          <button className="btn btn-sm" onClick={() => { refreshDesigns(); setModal("designs"); }}><FolderOpen size={15} /> My designs</button>
          <button className="btn btn-sm" onClick={() => { if (!doc.layers.length || window.confirm("Start a new design? Unsaved changes will be lost.")) { setStartImg(null); setStage("platform"); } }}><FilePlus2 size={15} /> New</button>
        </div>

        <ZoomView natW={doc.w} natH={doc.h} maxHeight={600} resetKey={`${doc.w}x${doc.h}`}>
          {({ width, height }) => (
            <canvas
              ref={setCanvas}
              onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onDoubleClick={onDouble}
              aria-label="Thumbnail design canvas"
              style={{ width, height, display: "block", touchAction: "none", cursor: "default", background: doc.bg.type === "transparent" ? "var(--checker)" : undefined, boxShadow: "var(--shadow)" }}
            />
          )}
        </ZoomView>
        <small className="muted">
          {doc.w} × {doc.h} px · Click to select, drag to move, use the corner handles to resize and the top handle to rotate (hold Shift to snap).
          Shortcuts: Ctrl+Z / Ctrl+Y undo &amp; redo · Ctrl+D duplicate · Del delete · arrows nudge · [ ] layer order · Ctrl+S save.
        </small>
      </div>

      <div className="side" style={{ position: "static" }}>
        <div className="panel stack">
          <Seg
            options={tabs.map(([v, label, I]) => ({ value: v, label: <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><I size={14} style={{ flexShrink: 0 }} />{label}</span> }))}
            value={tab}
            onChange={setTab}
          />

          {tab === "text" && (
            <>
              <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
                <button className="btn btn-sm" onClick={() => addLayer(makeText(doc.w, doc.h, "heading"))}><Type size={15} /> Heading</button>
                <button className="btn btn-sm" onClick={() => addLayer(makeText(doc.w, doc.h, "sub", { y: doc.h * 0.7 }))}>Subheading</button>
                <button className="btn btn-sm" onClick={() => addLayer(makeText(doc.w, doc.h, "small", { y: doc.h * 0.85, shadow: { on: false, color: "#000000", a: 0.5, blur: 0.1, dx: 0, dy: 0.04 } }))}>Small text</button>
              </div>
              {isText ? (
                <>
                  <Field label="Text">
                    <textarea ref={textRef} className="textarea" rows={3} value={selLayer.text} onChange={(e) => upd({ text: e.target.value }, `${sel}:text`)} />
                  </Field>
                  <Field label="Font">
                    <select className="select" value={selLayer.fontId} onChange={(e) => upd({ fontId: e.target.value })}>
                      {FONTS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
                    </select>
                  </Field>
                  <Range label="Font size" value={selLayer.fontSize} min={8} max={Math.round(doc.h * 0.5)} onChange={(v) => upd({ fontSize: v })} format={(v) => `${v}px`} />
                  <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
                    <button className={`btn btn-sm btn-icon ${selLayer.bold ? "btn-dark" : ""}`} onClick={() => upd({ bold: !selLayer.bold })} aria-label="Bold" title="Bold"><Bold size={15} /></button>
                    <button className={`btn btn-sm btn-icon ${selLayer.italic ? "btn-dark" : ""}`} onClick={() => upd({ italic: !selLayer.italic })} aria-label="Italic" title="Italic"><Italic size={15} /></button>
                    <button className={`btn btn-sm btn-icon ${selLayer.upper ? "btn-dark" : ""}`} onClick={() => upd({ upper: !selLayer.upper })} aria-label="Uppercase" title="UPPERCASE"><CaseUpper size={15} /></button>
                    <span style={{ width: 6 }} />
                    {[["left", AlignLeft], ["center", AlignCenter], ["right", AlignRight]].map(([a, I]) => (
                      <button key={a} className={`btn btn-sm btn-icon ${selLayer.align === a ? "btn-dark" : ""}`} onClick={() => upd({ align: a })} aria-label={`Align ${a}`} title={`Align ${a}`}><I size={15} /></button>
                    ))}
                  </div>
                  <ColorRow label="Text colour" value={selLayer.color} onChange={(c) => upd({ color: c }, `${sel}:color`)} />
                  <Toggle label="Outline" checked={selLayer.stroke.on} onChange={(v) => upd({ stroke: { ...selLayer.stroke, on: v, w: selLayer.stroke.w || 0.06 } })} />
                  {selLayer.stroke.on && (
                    <>
                      <ColorRow label="Outline colour" value={selLayer.stroke.color} onChange={(c) => upd({ stroke: { ...selLayer.stroke, color: c } }, `${sel}:sc`)} />
                      <Range label="Outline width" value={Math.round(selLayer.stroke.w * 100)} min={1} max={25} onChange={(v) => upd({ stroke: { ...selLayer.stroke, w: v / 100 } }, `${sel}:sw`)} />
                    </>
                  )}
                  <Toggle label="Shadow" checked={selLayer.shadow.on} onChange={(v) => upd({ shadow: { ...selLayer.shadow, on: v } })} />
                  {selLayer.shadow.on && (
                    <>
                      <ColorRow label="Shadow colour" value={selLayer.shadow.color} onChange={(c) => upd({ shadow: { ...selLayer.shadow, color: c } }, `${sel}:shc`)} />
                      <Range label="Shadow softness" value={Math.round(selLayer.shadow.blur * 100)} min={0} max={50} onChange={(v) => upd({ shadow: { ...selLayer.shadow, blur: v / 100 } }, `${sel}:shb`)} />
                      <Range label="Shadow distance" value={Math.round(selLayer.shadow.dy * 100)} min={0} max={20} onChange={(v) => upd({ shadow: { ...selLayer.shadow, dy: v / 100, dx: v / 160 } }, `${sel}:shd`)} />
                      <Range label="Shadow strength" value={Math.round((selLayer.shadow.a ?? 1) * 100)} min={10} max={100} onChange={(v) => upd({ shadow: { ...selLayer.shadow, a: v / 100 } }, `${sel}:sha`)} format={(v) => `${v}%`} />
                    </>
                  )}
                  <Toggle label="Highlight box behind text" checked={selLayer.box.on} onChange={(v) => upd({ box: { ...selLayer.box, on: v } })} />
                  {selLayer.box.on && (
                    <>
                      <ColorRow label="Box colour" value={selLayer.box.color} onChange={(c) => upd({ box: { ...selLayer.box, color: c } }, `${sel}:bc`)} />
                      <Range label="Box padding" value={Math.round(selLayer.box.pad * 100)} min={5} max={80} onChange={(v) => upd({ box: { ...selLayer.box, pad: v / 100 } }, `${sel}:bp`)} />
                    </>
                  )}
                  <CommonControls l={selLayer} upd={upd} sel={sel} />
                </>
              ) : (
                <small className="muted">Add a heading, or click any text on the canvas to edit it. Double-click text to jump straight to editing.</small>
              )}
            </>
          )}

          {tab === "images" && (
            <>
              <Dropzone compact onFiles={addImageFile} title="Add an image" hint="Photo, logo or screenshot — PNG keeps transparency" />
              <button className="btn btn-sm" onClick={() => setModal("video")}><Film size={15} /> Capture a frame from a video</button>
              {isImg ? (
                <>
                  <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
                    <button className="btn btn-sm" onClick={() => setModal("crop")}><CropIcon size={15} /> Crop</button>
                    <button className="btn btn-sm btn-icon" onClick={() => upd((l) => ({ rot: ((l.rot - 90 + 540) % 360) - 180 }))} aria-label="Rotate left" title="Rotate left 90°"><RotateCcw size={15} /></button>
                    <button className="btn btn-sm btn-icon" onClick={() => upd((l) => ({ rot: ((l.rot + 90 + 540) % 360) - 180 }))} aria-label="Rotate right" title="Rotate right 90°"><RotateCw size={15} /></button>
                    <button className={`btn btn-sm btn-icon ${selLayer.flipX ? "btn-dark" : ""}`} onClick={() => upd({ flipX: !selLayer.flipX })} aria-label="Flip horizontally" title="Flip horizontally"><FlipHorizontal size={15} /></button>
                    <button className={`btn btn-sm btn-icon ${selLayer.flipY ? "btn-dark" : ""}`} onClick={() => upd({ flipY: !selLayer.flipY })} aria-label="Flip vertically" title="Flip vertically"><FlipVertical size={15} /></button>
                  </div>
                  <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
                    <button className="btn btn-sm" onClick={() => {
                      const r = selLayer.crop.w / selLayer.crop.h;
                      const [w, hh] = doc.w / doc.h > r ? [doc.w, doc.w / r] : [doc.h * r, doc.h];
                      upd({ x: doc.w / 2, y: doc.h / 2, w, h: hh, rot: 0 });
                    }}>Fill canvas</button>
                    <button className="btn btn-sm" onClick={() => {
                      const r = selLayer.crop.w / selLayer.crop.h;
                      const [w, hh] = doc.w / doc.h > r ? [doc.h * r, doc.h] : [doc.w, doc.w / r];
                      upd({ x: doc.w / 2, y: doc.h / 2, w, h: hh, rot: 0 });
                    }}>Fit inside</button>
                    <button className="btn btn-sm" onClick={() => {
                      const d = docRef.current, ls = d.layers.filter((l) => l.id !== sel);
                      setDoc({ ...d, layers: [selLayer, ...ls] });
                    }}>Send to back</button>
                  </div>
                  <Dropzone compact onFiles={replaceImage} title="Replace image" hint="Keeps the size, position and effects" />
                  <Range label="Rounded corners" value={Math.round((selLayer.radius || 0) * 100)} min={0} max={50} onChange={(v) => upd({ radius: v / 100 }, `${sel}:rad`)} format={(v) => (v === 50 ? "circle" : `${v}%`)} />
                  <Toggle label="Border" checked={selLayer.border.on} onChange={(v) => upd({ border: { ...selLayer.border, on: v } })} />
                  {selLayer.border.on && (
                    <>
                      <ColorRow label="Border colour" value={selLayer.border.color} onChange={(c) => upd({ border: { ...selLayer.border, color: c } }, `${sel}:brc`)} />
                      <Range label="Border width" value={Math.round(selLayer.border.w * 100)} min={1} max={15} onChange={(v) => upd({ border: { ...selLayer.border, w: v / 100 } }, `${sel}:brw`)} />
                    </>
                  )}
                  <Toggle label="Drop shadow" checked={!!selLayer.shadow?.on} onChange={(v) => upd({ shadow: { on: v } })} />
                  <CommonControls l={selLayer} upd={upd} sel={sel} />
                </>
              ) : (
                <small className="muted">Click an image on the canvas to crop, rotate, flip, frame or replace it. Use the Effects tab for brightness and filters.</small>
              )}
            </>
          )}

          {tab === "shapes" && (
            <>
              <Field label="Shapes">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
                  {SHAPES.map(([s, n]) => <button key={s} className="btn btn-sm" onClick={() => addLayer(makeShape(s, doc.w, doc.h))}>{n}</button>)}
                </div>
              </Field>
              <Field label="Stickers">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
                  {STICKERS.map(([s, label, n], i) => (
                    <StickerButton key={i} shape={s} label={label} name={n} onClick={() => addLayer(makeShape(s, doc.w, doc.h, { label }))} />
                  ))}
                </div>
              </Field>
              {isShape ? (
                <>
                  <ColorRow label="Fill colour" value={selLayer.fill} onChange={(c) => upd({ fill: c }, `${sel}:fill`)} />
                  {!["check", "cross"].includes(selLayer.shape) && (
                    <>
                      <Range label="Outline width" value={Math.round(selLayer.strokeW)} min={0} max={Math.round(m * 0.03)} onChange={(v) => upd({ strokeW: v }, `${sel}:sw`)} format={(v) => `${v}px`} />
                      {selLayer.strokeW > 0 && <ColorRow label="Outline colour" value={selLayer.stroke} onChange={(c) => upd({ stroke: c }, `${sel}:sc`)} />}
                    </>
                  )}
                  {["rect", "badge"].includes(selLayer.shape) && (
                    <Range label="Corner radius" value={Math.round(selLayer.radius * 100)} min={0} max={50} onChange={(v) => upd({ radius: v / 100 }, `${sel}:rad`)} format={(v) => `${v}%`} />
                  )}
                  {["badge", "burst", "rect", "ellipse", "star"].includes(selLayer.shape) && (
                    <>
                      <Field label="Label text"><input className="input" value={selLayer.label} maxLength={24} onChange={(e) => upd({ label: e.target.value }, `${sel}:label`)} placeholder="e.g. NEW" /></Field>
                      {selLayer.label && <ColorRow label="Label colour" value={selLayer.labelColor} onChange={(c) => upd({ labelColor: c }, `${sel}:lc`)} />}
                    </>
                  )}
                  {selLayer.shape === "play" && <ColorRow label="Icon colour" value={selLayer.labelColor} onChange={(c) => upd({ labelColor: c }, `${sel}:lc`)} />}
                  <Toggle label="Drop shadow" checked={!!selLayer.shadow?.on} onChange={(v) => upd({ shadow: { on: v } })} />
                  <small className="muted">Drag the side handles to stretch a shape, or the corners to scale it.</small>
                  <CommonControls l={selLayer} upd={upd} sel={sel} />
                </>
              ) : (
                <small className="muted">Click a shape or sticker to add it, then drag it into place.</small>
              )}
            </>
          )}

          {tab === "background" && (
            <>
              <Seg options={[{ label: "Solid", value: "color" }, { label: "Gradient", value: "gradient" }, { label: "Transparent", value: "transparent" }]} value={doc.bg.type} onChange={(v) => setDoc({ ...doc, bg: { ...doc.bg, type: v } })} />
              {doc.bg.type === "color" && <ColorRow label="Background colour" value={doc.bg.color} onChange={(c) => setDoc({ ...doc, bg: { ...doc.bg, color: c } }, { key: "bgc" })} />}
              {doc.bg.type === "gradient" && (
                <>
                  <Field label="Presets">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
                      {GRADIENTS.map(([a, b]) => (
                        <button key={a + b} type="button" aria-label={`Gradient ${a} to ${b}`} onClick={() => setDoc({ ...doc, bg: { ...doc.bg, c1: a, c2: b } })}
                          style={{ height: 34, borderRadius: 9, border: "1px solid var(--border-strong)", cursor: "pointer", background: `linear-gradient(135deg, ${a}, ${b})` }} />
                      ))}
                    </div>
                  </Field>
                  <ColorRow label="First colour" value={doc.bg.c1} onChange={(c) => setDoc({ ...doc, bg: { ...doc.bg, c1: c } }, { key: "g1" })} />
                  <ColorRow label="Second colour" value={doc.bg.c2} onChange={(c) => setDoc({ ...doc, bg: { ...doc.bg, c2: c } }, { key: "g2" })} />
                  <Seg options={[{ label: "Linear", value: "linear" }, { label: "Radial", value: "radial" }]} value={doc.bg.kind || "linear"} onChange={(v) => setDoc({ ...doc, bg: { ...doc.bg, kind: v } })} />
                  {doc.bg.kind !== "radial" && <Range label="Angle" value={doc.bg.angle} min={0} max={360} onChange={(v) => setDoc({ ...doc, bg: { ...doc.bg, angle: v } }, { key: "ga" })} format={(v) => `${v}°`} />}
                </>
              )}
              {doc.bg.type === "transparent" && <small className="muted">The checkered area is see-through. Download as PNG or WebP to keep it transparent — JPG fills it with white.</small>}
              <div className="divider" style={{ margin: "6px 0" }} />
              <Field label="Canvas size">
                <select className="select" value="" onChange={(e) => { const s = allSizes[+e.target.value]; if (s) resizeCanvas(s[1], s[2]); }}>
                  <option value="">Change to a preset size…</option>
                  {allSizes.map(([n, w, hh], i) => <option key={n} value={i}>{n} — {w} × {hh}</option>)}
                </select>
              </Field>
              <CustomSize w={doc.w} h={doc.h} onApply={resizeCanvas} />
            </>
          )}

          {tab === "effects" && (
            isImg ? (
              <>
                <Field label="Quick filters">
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 6 }}>
                    {FILTER_PRESETS.map(([n, f]) => <button key={n} className="btn btn-sm" onClick={() => upd({ filters: { ...f } })}>{n}</button>)}
                  </div>
                </Field>
                {[["brightness", "Brightness", 0, 200, "%"], ["contrast", "Contrast", 0, 200, "%"], ["saturate", "Saturation", 0, 200, "%"], ["blur", "Blur", 0, 20, ""], ["grayscale", "Black & white", 0, 100, "%"], ["sepia", "Warm tone", 0, 100, "%"]].map(([k, label, min, max, unit]) => (
                  <Range key={k} label={label} value={selLayer.filters[k]} min={min} max={max} onChange={(v) => upd({ filters: { ...selLayer.filters, [k]: v } }, `${sel}:f:${k}`)} format={(v) => `${v}${unit}`} />
                ))}
                <button className="btn btn-sm" onClick={() => upd({ filters: { ...FILTERS0 } })}>Reset effects</button>
                <Range label="Image opacity" value={Math.round(selLayer.opacity * 100)} min={5} max={100} onChange={(v) => upd({ opacity: v / 100 }, `${sel}:op`)} format={(v) => `${v}%`} />
              </>
            ) : (
              <small className="muted">Select an image on the canvas to adjust its brightness, contrast, saturation and blur, or apply a quick filter.</small>
            )
          )}

          {tab === "layers" && (
            <>
              {!doc.layers.length && <small className="muted">No layers yet — add text, an image or a shape.</small>}
              <div className="stack" style={{ gap: 6 }}>
                {[...doc.layers].reverse().map((l) => (
                  <div key={l.id} className="row" onClick={() => setSel(l.id)}
                    style={{ gap: 8, alignItems: "center", padding: "6px 8px", borderRadius: 10, cursor: "pointer", border: `1px solid ${l.id === sel ? "var(--brand)" : "var(--border)"}`, background: "var(--elev)" }}>
                    {l.type === "text" ? <Type size={15} /> : l.type === "image" ? <ImageIcon size={15} /> : <ShapesIcon size={15} />}
                    <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: "0.88rem", opacity: l.hidden ? 0.5 : 1 }}>
                      {l.type === "text" ? l.text.split("\n")[0] || "Text" : l.label ? `${l.name} · ${l.label}` : l.name}
                    </span>
                    <button className="btn btn-sm btn-icon btn-ghost" aria-label={l.hidden ? "Show layer" : "Hide layer"} title={l.hidden ? "Show" : "Hide"}
                      onClick={(e) => { e.stopPropagation(); updateLayer(l.id, { hidden: !l.hidden }); }}>{l.hidden ? <EyeOff size={15} /> : <Eye size={15} />}</button>
                  </div>
                ))}
              </div>
              {sel && (
                <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
                  <button className="btn btn-sm" onClick={() => move(1)}><ArrowUp size={15} /> Forward</button>
                  <button className="btn btn-sm" onClick={() => move(-1)}><ArrowDown size={15} /> Backward</button>
                  <button className="btn btn-sm" onClick={duplicate}><Copy size={15} /> Duplicate</button>
                  <button className="btn btn-sm btn-danger" onClick={remove}><Trash2 size={15} /> Delete</button>
                </div>
              )}
            </>
          )}
        </div>

        <div className="panel stack">
          <div className="panel-title">Download</div>
          <Seg options={[{ label: "PNG", value: "png" }, { label: "JPG", value: "jpg" }, { label: "WebP", value: "webp" }]} value={format} onChange={setFormat} />
          {format !== "png" && <Range label="Quality" value={quality} min={50} max={100} onChange={setQuality} format={(v) => `${v}%`} />}
          <small className="muted">
            {format === "png" ? "Sharpest quality; keeps transparency." : format === "jpg" ? "Smallest files for photos; transparent areas become white." : "Small files for the web; keeps transparency."}
          </small>
          <button className="btn btn-primary btn-lg" onClick={download}><Download size={18} /> Download {format.toUpperCase()}</button>
        </div>
      </div>

      {modal === "crop" && isImg && (
        <CropModal l={selLayer} onClose={() => setModal(null)} onApply={(c) => { upd({ crop: c, h: selLayer.w * (c.h / c.w) }); setModal(null); }} />
      )}
      {modal === "video" && (
        <VideoModal onClose={() => setModal(null)} onCapture={async (a) => {
          await ensureAsset(a.src);
          const d = docRef.current, empty = !d.layers.some((l) => l.type === "image");
          addLayer({ ...makeImage(a.src, a.nat, d.w, d.h, empty ? "cover" : "fit"), name: "Video frame" });
          setTab("images"); setModal(null);
        }} />
      )}
      {modal === "preview" && <PreviewModal onClose={() => setModal(null)} make={smallPreview} ratio={doc.w / doc.h} />}
      {modal === "templates" && (
        <Modal title="Templates" onClose={() => setModal(null)} wide>
          <small className="muted">Applying a template replaces the current design. Your first image is placed into the template automatically.</small>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 12, marginTop: 12 }}>
            {TEMPLATES.map((t) => {
              const im = doc.layers.find((l) => l.type === "image");
              return (
                <TemplateCard key={t.id} t={t} W={doc.w} H={doc.h} img={im ? { src: im.src, nat: im.nat } : null} assets={assets.current} tick={tick}
                  onPick={() => {
                    if (doc.layers.length && !window.confirm("Replace your current design with this template? You can undo this.")) return;
                    setDoc({ w: doc.w, h: doc.h, ...t.build(doc.w, doc.h, im ? { src: im.src, nat: im.nat } : null) });
                    setSel(null); setModal(null);
                  }} />
              );
            })}
          </div>
        </Modal>
      )}
      {modal === "designs" && (
        <Modal title="My designs (saved on this device)" onClose={() => setModal(null)} wide>
          <small className="muted">Designs are stored only in this browser on this device. To move a design to another device, download it as a file.</small>
          <div className="row" style={{ gap: 8, flexWrap: "wrap", margin: "12px 0" }}>
            <button className="btn btn-sm" onClick={exportFile}><Download size={15} /> Download current design file</button>
            <label className="btn btn-sm" style={{ cursor: "pointer" }}>
              <Upload size={15} /> Open a design file
              <input type="file" accept=".json,application/json" hidden onChange={(e) => { importFile([...e.target.files]); e.target.value = ""; }} />
            </label>
          </div>
          {!designs.length && <p className="muted">No saved designs yet. Click Save in the editor to keep a design here.</p>}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
            {designs.map((r) => (
              <div key={r.id} className="panel stack" style={{ padding: 10, gap: 8, background: "var(--surface-2)" }}>
                <img src={r.thumb} alt="" style={{ width: "100%", borderRadius: 8 }} />
                <div><b style={{ fontSize: "0.9rem" }}>{r.name}</b><br /><small className="muted">{r.w} × {r.h} · {new Date(r.updated).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</small></div>
                <div className="row" style={{ gap: 6 }}>
                  <button className="btn btn-sm btn-primary" onClick={() => openDesign(r)}>Open</button>
                  <button className="btn btn-sm btn-danger" onClick={async () => { if (window.confirm(`Delete "${r.name}"?`)) { await deleteDesign(r.id); if (designId === r.id) setDesignId(null); refreshDesigns(); } }}><Trash2 size={15} /> Delete</button>
                </div>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ---------- small pieces ---------- */
function CommonControls({ l, upd, sel }) {
  return (
    <>
      {l.type !== "image" && <Range label="Opacity" value={Math.round((l.opacity ?? 1) * 100)} min={5} max={100} onChange={(v) => upd({ opacity: v / 100 }, `${sel}:op`)} format={(v) => `${v}%`} />}
      <Range label="Rotation" value={Math.round(l.rot)} min={-180} max={180} onChange={(v) => upd({ rot: v }, `${sel}:rot`)} format={(v) => `${v}°`} />
    </>
  );
}

function CustomSize({ w, h, onApply }) {
  const [v, setV] = useState({ w, h });
  useEffect(() => setV({ w, h }), [w, h]);
  return (
    <div className="stack" style={{ gap: 8 }}>
      <div className="grid-2">
        <Field label="Width (px)"><input className="input" type="number" min={50} max={MAX_SIDE} value={v.w} onChange={(e) => setV({ ...v, w: +e.target.value || 0 })} /></Field>
        <Field label="Height (px)"><input className="input" type="number" min={50} max={MAX_SIDE} value={v.h} onChange={(e) => setV({ ...v, h: +e.target.value || 0 })} /></Field>
      </div>
      <button className="btn btn-sm" disabled={v.w < 50 || v.h < 50 || v.w > MAX_SIDE || v.h > MAX_SIDE || (v.w === w && v.h === h)} onClick={() => onApply(Math.round(v.w), Math.round(v.h))}>
        Apply custom size
      </button>
      <small className="muted">Layers are scaled to fit the new size. Between 50 and {MAX_SIDE} px.</small>
    </div>
  );
}

function TemplateCard({ t, W, H, img, assets, tick, onPick }) {
  const doc = useMemo(() => ({ w: W, h: H, ...t.build(W, H, img) }), [t, W, H, img]);
  return (
    <button type="button" className="btn" onClick={onPick} style={{ height: "auto", padding: 8, flexDirection: "column", alignItems: "center", gap: 6 }}>
      <MiniCanvas doc={doc} assets={assets} tick={tick} maxW={200} maxH={130} />
      <b style={{ fontSize: "0.85rem" }}>{t.name}</b>
    </button>
  );
}

function StickerButton({ shape, label, name, onClick }) {
  const doc = useMemo(() => {
    const l = makeShape(shape, 100, 100, { label, x: 50, y: 50 });
    const k = 84 / Math.max(l.w, l.h);
    return { w: 100, h: 100, bg: { type: "transparent" }, layers: [{ ...l, w: l.w * k, h: l.h * k }] };
  }, [shape, label]);
  return (
    <button type="button" className="btn btn-sm" onClick={onClick} title={label ? `${name}: ${label}` : name} aria-label={label ? `${name} ${label}` : name} style={{ height: 52, padding: 4 }}>
      <MiniCanvas doc={doc} assets={null} tick={0} maxW={40} maxH={40} />
    </button>
  );
}

function CropModal({ l, onClose, onApply }) {
  const [crop, setCrop] = useState(l.crop);
  const [aspect, setAspect] = useState(null);
  const ratios = [{ label: "Free", value: "free" }, { label: "Original", value: "orig" }, { label: "1:1", value: 1 }, { label: "16:9", value: 16 / 9 }, { label: "4:3", value: 4 / 3 }, { label: "9:16", value: 9 / 16 }];
  const pick = (v) => {
    const a = v === "free" ? null : v === "orig" ? l.nat.w / l.nat.h : v;
    setAspect(v);
    if (!a) return;
    let w = l.nat.w, h = w / a;
    if (h > l.nat.h) { h = l.nat.h; w = h * a; }
    setCrop({ x: (l.nat.w - w) / 2, y: (l.nat.h - h) / 2, w, h });
  };
  const a = aspect === null || aspect === "free" ? null : aspect === "orig" ? l.nat.w / l.nat.h : aspect;
  return (
    <Modal title="Crop image" onClose={onClose} wide>
      <div className="stack" style={{ gap: 12 }}>
        <Seg options={ratios} value={aspect ?? "free"} onChange={pick} />
        <Cropper src={l.src} natW={l.nat.w} natH={l.nat.h} aspect={a} crop={crop} onChange={setCrop} maxHeight={420} />
        <div className="row" style={{ justifyContent: "flex-end", gap: 8 }}>
          <button className="btn" onClick={() => setCrop({ x: 0, y: 0, w: l.nat.w, h: l.nat.h })}>Reset</button>
          <button className="btn btn-primary" onClick={() => onApply({ x: Math.round(crop.x), y: Math.round(crop.y), w: Math.max(4, Math.round(crop.w)), h: Math.max(4, Math.round(crop.h)) })}>Apply crop</button>
        </div>
      </div>
    </Modal>
  );
}

function VideoModal({ onClose, onCapture }) {
  const [url, setUrl] = useState(null);
  const vRef = useRef(null);
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);
  const capture = () => {
    const v = vRef.current;
    if (!v || !v.videoWidth) return toast("Play or seek the video to the frame you want first");
    const k = Math.min(1, UPLOAD_MAX / Math.max(v.videoWidth, v.videoHeight));
    const c = makeCanvas(v.videoWidth * k, v.videoHeight * k);
    c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
    onCapture({ src: c.toDataURL("image/jpeg", 0.92), nat: { w: c.width, h: c.height } });
  };
  return (
    <Modal title="Capture a frame from a video" onClose={onClose}>
      {!url ? (
        <Dropzone accept="video/*" onFiles={([f]) => setUrl(URL.createObjectURL(f))} title="Choose a video" hint="MP4, WebM or MOV — it plays in your browser and is never uploaded." />
      ) : (
        <div className="stack" style={{ gap: 10 }}>
          <video ref={vRef} src={url} controls playsInline onError={() => toast("Your browser can't play this video format — try an MP4 or WebM file")} style={{ width: "100%", maxHeight: 360, borderRadius: 12, background: "#000" }} />
          <small className="muted">Pause on the exact moment you want — use the timeline to step through the video.</small>
          <div className="row" style={{ justifyContent: "space-between", gap: 8 }}>
            <button className="btn" onClick={() => setUrl(null)}>Choose another video</button>
            <button className="btn btn-primary" onClick={capture}><Film size={16} /> Use this frame</button>
          </div>
        </div>
      )}
    </Modal>
  );
}

/** Generic video-listing mock-up so creators can check readability at small sizes. No third-party branding. */
function PreviewModal({ onClose, make, ratio }) {
  const [src, setSrc] = useState(null);
  const [dark, setDark] = useState(true);
  useEffect(() => { make(640).then(setSrc); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- render once when opened
  const bg = dark ? "#0f0f12" : "#ffffff", fg = dark ? "#f1f1f1" : "#0f0f0f", sub = dark ? "#aaaaaa" : "#606060";
  const Thumb = ({ w }) => (
    <div style={{ position: "relative", width: w, flex: "none" }}>
      {src && <img src={src} alt="Thumbnail preview" style={{ width: "100%", aspectRatio: `${ratio}`, objectFit: "cover", borderRadius: w > 200 ? 12 : 8, display: "block" }} />}
      <span style={{ position: "absolute", right: 6, bottom: 6, background: "rgba(0,0,0,.8)", color: "#fff", fontSize: 12, fontWeight: 600, padding: "1px 5px", borderRadius: 4 }}>12:48</span>
    </div>
  );
  const Lines = ({ big }) => (
    <div style={{ minWidth: 0, flex: "1 1 0" }}>
      <div style={{ color: fg, fontWeight: 600, fontSize: big ? 16 : 14, lineHeight: 1.35 }}>Your video title appears here — check it reads well beside your thumbnail</div>
      <div style={{ color: sub, fontSize: big ? 14 : 12, marginTop: 4 }}>Your channel · 24K views · 3 days ago</div>
    </div>
  );
  return (
    <Modal title="Preview in a video feed" onClose={onClose} wide>
      <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
        <small className="muted">Thumbnails are often seen small. Check your title and face are still clear, and that nothing important hides under the time badge in the corner.</small>
        <Seg options={[{ label: "Dark", value: true }, { label: "Light", value: false }]} value={dark} onChange={setDark} />
      </div>
      <div style={{ background: bg, borderRadius: 14, padding: 18, display: "grid", gap: 22 }}>
        <div>
          <small style={{ color: sub }}>Home feed</small>
          <div style={{ maxWidth: 380, marginTop: 6 }}>
            <Thumb w="100%" />
            <div className="row" style={{ gap: 10, marginTop: 10, alignItems: "flex-start", flexWrap: "nowrap" }}>
              <span style={{ width: 36, height: 36, borderRadius: 99, background: dark ? "#3f3f46" : "#d4d4d8", flex: "none" }} />
              <Lines big />
            </div>
          </div>
        </div>
        <div>
          <small style={{ color: sub }}>Suggested videos (small)</small>
          <div className="row" style={{ gap: 10, marginTop: 6, alignItems: "flex-start", maxWidth: 420, flexWrap: "nowrap" }}>
            <Thumb w={168} />
            <Lines />
          </div>
        </div>
        <div>
          <small style={{ color: sub }}>Search results</small>
          <div className="row" style={{ gap: 14, marginTop: 6, alignItems: "flex-start", flexWrap: "wrap" }}>
            <Thumb w={300} />
            <div style={{ flex: "1 1 200px" }}><Lines big /></div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
