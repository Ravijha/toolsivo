"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Download, RefreshCw, Pencil, Highlighter, MoveUpRight, Square, Circle, Type, MousePointer2, Undo2, Redo2, Trash2, Eraser,
} from "lucide-react";
import { Dropzone, Field, Seg, Range } from "@/components/ui";
import ZoomView from "@/components/ZoomView";
import { loadImage, canvasToBlob, downloadBlob, baseName, makeCanvas, toast } from "@/lib/file";

// Image Annotator: draw pencil lines, highlights, arrows, rectangles, circles and text on an image.
// Everything happens on a <canvas> in the browser — the image is never uploaded or stored.

const TOOLS = [
  { value: "select", label: "Select", icon: MousePointer2 },
  { value: "pen", label: "Pencil", icon: Pencil },
  { value: "highlight", label: "Highlight", icon: Highlighter },
  { value: "arrow", label: "Arrow", icon: MoveUpRight },
  { value: "rect", label: "Rectangle", icon: Square },
  { value: "ellipse", label: "Circle", icon: Circle },
  { value: "text", label: "Text", icon: Type },
];
const COLORS = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#0ea5e9", "#7c3aed", "#ec4899", "#ffffff", "#111827"];
const MAX_SIDE = 4000; // very large photos are scaled down so drawing stays smooth

let nextId = 1;

// Stroke width and font size scale with the image, so "size 5" looks similar on a small screenshot and a big photo.
const unitFor = (W, H) => Math.max(W, H) / 800;
const fontFor = (s, u) => Math.round(s * u * 5);

function drawArrow(ctx, x1, y1, x2, y2, w) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = Math.max(w * 4, 10);
  const bx = x2 - Math.cos(ang) * head * 0.8, by = y2 - Math.sin(ang) * head * 0.8;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx, by); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 7), y2 - head * Math.sin(ang - Math.PI / 7));
  ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 7), y2 - head * Math.sin(ang + Math.PI / 7));
  ctx.closePath(); ctx.fill();
}

function drawShape(ctx, s, u) {
  const w = s.size * u;
  ctx.save();
  ctx.strokeStyle = ctx.fillStyle = s.color;
  ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (s.type === "pen" || s.type === "highlight") {
    if (s.type === "highlight") { ctx.globalAlpha = 0.38; ctx.lineWidth = w * 4; ctx.lineCap = "butt"; ctx.globalCompositeOperation = "multiply"; }
    ctx.beginPath();
    s.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    if (s.pts.length === 1) ctx.lineTo(s.pts[0][0] + 0.1, s.pts[0][1]);
    ctx.stroke();
  } else if (s.type === "arrow") {
    drawArrow(ctx, s.x1, s.y1, s.x2, s.y2, w);
  } else if (s.type === "rect") {
    ctx.strokeRect(Math.min(s.x1, s.x2), Math.min(s.y1, s.y2), Math.abs(s.x2 - s.x1), Math.abs(s.y2 - s.y1));
  } else if (s.type === "ellipse") {
    ctx.beginPath();
    ctx.ellipse((s.x1 + s.x2) / 2, (s.y1 + s.y2) / 2, Math.abs(s.x2 - s.x1) / 2, Math.abs(s.y2 - s.y1) / 2, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (s.type === "text") {
    const fs = fontFor(s.size, u);
    ctx.font = `700 ${fs}px system-ui, "Segoe UI", sans-serif`;
    ctx.textBaseline = "top";
    // a thin contrasting outline keeps text readable on busy photos
    ctx.lineWidth = Math.max(2, fs / 9);
    ctx.strokeStyle = isLight(s.color) ? "rgba(0,0,0,.55)" : "rgba(255,255,255,.75)";
    s.text.split("\n").forEach((line, i) => { ctx.strokeText(line, s.x, s.y + i * fs * 1.2); ctx.fillText(line, s.x, s.y + i * fs * 1.2); });
  }
  ctx.restore();
}

function isLight(hex) {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 160;
}

// Bounding box of a shape in image pixels (used for selecting, moving and the selection outline).
function bounds(s, u, ctx) {
  if (s.type === "pen" || s.type === "highlight") {
    const xs = s.pts.map((p) => p[0]), ys = s.pts.map((p) => p[1]);
    const pad = (s.size * u * (s.type === "highlight" ? 4 : 1)) / 2;
    return { x: Math.min(...xs) - pad, y: Math.min(...ys) - pad, w: Math.max(...xs) - Math.min(...xs) + pad * 2, h: Math.max(...ys) - Math.min(...ys) + pad * 2 };
  }
  if (s.type === "text") {
    const fs = fontFor(s.size, u);
    ctx.save(); ctx.font = `700 ${fs}px system-ui, "Segoe UI", sans-serif`;
    const lines = s.text.split("\n");
    const w = Math.max(...lines.map((l) => ctx.measureText(l).width));
    ctx.restore();
    return { x: s.x, y: s.y, w, h: lines.length * fs * 1.2 };
  }
  const pad = s.size * u * (s.type === "arrow" ? 3 : 1);
  return { x: Math.min(s.x1, s.x2) - pad, y: Math.min(s.y1, s.y2) - pad, w: Math.abs(s.x2 - s.x1) + pad * 2, h: Math.abs(s.y2 - s.y1) + pad * 2 };
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1, len = dx * dx + dy * dy;
  const t = len ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len)) : 0;
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function hit(s, x, y, u, ctx) {
  const tol = Math.max(8 * u, s.size * u);
  if (s.type === "arrow") return distToSegment(x, y, s.x1, s.y1, s.x2, s.y2) <= tol * 1.5;
  if (s.type === "pen" || s.type === "highlight") {
    const t = tol * (s.type === "highlight" ? 2.5 : 1.5);
    for (let i = 1; i < s.pts.length; i++) if (distToSegment(x, y, ...s.pts[i - 1], ...s.pts[i]) <= t) return true;
    return s.pts.length === 1 && Math.hypot(x - s.pts[0][0], y - s.pts[0][1]) <= t;
  }
  const b = bounds(s, u, ctx);
  return x >= b.x - tol && x <= b.x + b.w + tol && y >= b.y - tol && y <= b.y + b.h + tol;
}

function moved(s, dx, dy) {
  if (s.type === "pen" || s.type === "highlight") return { ...s, pts: s.pts.map(([x, y]) => [x + dx, y + dy]) };
  if (s.type === "text") return { ...s, x: s.x + dx, y: s.y + dy };
  return { ...s, x1: s.x1 + dx, y1: s.y1 + dy, x2: s.x2 + dx, y2: s.y2 + dy };
}

export default function ImageAnnotator() {
  const [file, setFile] = useState(null);
  const [img, setImg] = useState(null);
  const [dims, setDims] = useState({ W: 0, H: 0 });
  const [tool, setTool] = useState("arrow");
  const [color, setColor] = useState(COLORS[0]);
  const [size, setSize] = useState(5);
  const [shapes, setShapes] = useState([]);
  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editor, setEditor] = useState(null); // { x, y, text, id? } while typing text
  const [format, setFormat] = useState("png");
  const [quality, setQuality] = useState(92);

  const canvasRef = useRef(null);
  const [canvasEl, setCanvasEl] = useState(null); // the canvas mounts after the zoom viewer measures its space
  const setCanvas = useCallback((el) => { canvasRef.current = el; setCanvasEl(el); }, []);
  const draft = useRef(null); // shape being drawn
  const drag = useRef(null); // { id, x, y, start } while moving a shape
  const textRef = useRef(null);
  const editorRef = useRef(null); // mirrors `editor` synchronously so blur + click can't add the same text twice
  const openEditor = (v) => { editorRef.current = v; setEditor(v); };

  const u = unitFor(dims.W, dims.H);

  const open = async ([f]) => {
    try {
      const im = await loadImage(f);
      const k = Math.min(1, MAX_SIDE / Math.max(im.naturalWidth, im.naturalHeight));
      setDims({ W: Math.round(im.naturalWidth * k), H: Math.round(im.naturalHeight * k) });
      setFile(f); setImg(im);
      setShapes([]); setPast([]); setFuture([]); setSelected(null); cancelText();
      setFormat(f.type === "image/jpeg" ? "jpg" : "png");
    } catch (e) {
      toast(e.message);
    }
  };

  const commit = useCallback((next, before = shapes) => {
    setPast((p) => [...p.slice(-99), before]);
    setFuture([]);
    setShapes(next);
  }, [shapes]);

  const undo = useCallback(() => {
    if (!past.length) return;
    setFuture((f) => [shapes, ...f]);
    setShapes(past[past.length - 1]);
    setPast((p) => p.slice(0, -1));
    setSelected(null);
  }, [past, shapes]);

  const redo = useCallback(() => {
    if (!future.length) return;
    setPast((p) => [...p, shapes]);
    setShapes(future[0]);
    setFuture((f) => f.slice(1));
    setSelected(null);
  }, [future, shapes]);

  const removeSelected = useCallback(() => {
    if (selected == null) return;
    commit(shapes.filter((s) => s.id !== selected));
    setSelected(null);
  }, [selected, shapes, commit]);

  const render = useCallback((withSelection = true) => {
    const c = canvasRef.current;
    if (!c || !img) return;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    for (const s of shapes) {
      if (drag.current && s.id === drag.current.id) drawShape(ctx, moved(s, drag.current.dx || 0, drag.current.dy || 0), u);
      else if (!(editor?.id === s.id)) drawShape(ctx, s, u);
    }
    if (draft.current) drawShape(ctx, draft.current, u);
    const sel = withSelection && shapes.find((s) => s.id === selected);
    if (sel) {
      const b = bounds(drag.current ? moved(sel, drag.current.dx || 0, drag.current.dy || 0) : sel, u, ctx);
      ctx.save();
      ctx.setLineDash([6 * u, 4 * u]); ctx.lineWidth = Math.max(1.5, 1.5 * u); ctx.strokeStyle = "#7c5cff";
      ctx.strokeRect(b.x - 4 * u, b.y - 4 * u, b.w + 8 * u, b.h + 8 * u);
      ctx.restore();
    }
  }, [img, shapes, selected, editor, u]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c || !img) return;
    c.width = dims.W; c.height = dims.H;
    render();
  }, [img, dims, canvasEl]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { render(); }, [render]);

  // keyboard shortcuts: Ctrl/Cmd+Z undo, Ctrl+Y or Ctrl+Shift+Z redo, Delete removes the selected annotation
  useEffect(() => {
    if (!img) return;
    const onKey = (e) => {
      if (editor || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); }
      else if (mod && e.key.toLowerCase() === "y") { e.preventDefault(); redo(); }
      else if ((e.key === "Delete" || e.key === "Backspace") && selected != null) { e.preventDefault(); removeSelected(); }
      else if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [img, editor, selected, undo, redo, removeSelected]);

  useEffect(() => { if (editor) textRef.current?.focus(); }, [editor?.x, editor?.y]); // eslint-disable-line react-hooks/exhaustive-deps

  // Changing colour or size while an annotation is selected updates that annotation.
  const restyle = (patch) => {
    if (patch.color) setColor(patch.color);
    if (patch.size) setSize(patch.size);
    if (selected == null) return;
    commit(shapes.map((s) => (s.id === selected ? { ...s, ...patch } : s)));
  };

  const pos = (e) => {
    const c = canvasRef.current, r = c.getBoundingClientRect();
    return [((e.clientX - r.left) * c.width) / r.width, ((e.clientY - r.top) * c.height) / r.height];
  };

  const finishText = () => {
    const ed = editorRef.current;
    if (!ed) return;
    editorRef.current = null;
    const text = ed.text.replace(/\s+$/, "");
    if (ed.id != null) {
      const next = text ? shapes.map((s) => (s.id === ed.id ? { ...s, text, color, size } : s)) : shapes.filter((s) => s.id !== ed.id);
      commit(next);
    } else if (text) {
      commit([...shapes, { id: nextId++, type: "text", x: ed.x, y: ed.y, text, color, size }]);
    }
    setEditor(null);
  };
  const cancelText = () => { editorRef.current = null; setEditor(null); };

  const onDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    // stop the browser's default mousedown (focus change / text selection), which would instantly close the text box
    e.preventDefault();
    const [x, y] = pos(e);
    if (editorRef.current) { finishText(); return; }
    const ctx = canvasRef.current.getContext("2d");
    if (tool === "select") {
      const target = [...shapes].reverse().find((s) => hit(s, x, y, u, ctx));
      setSelected(target ? target.id : null);
      if (target) {
        setColor(target.color); setSize(target.size);
        drag.current = { id: target.id, x, y, dx: 0, dy: 0 };
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      return;
    }
    if (tool === "text") {
      setSelected(null);
      openEditor({ x, y: y - fontFor(size, u) / 2, text: "" });
      return;
    }
    setSelected(null);
    e.currentTarget.setPointerCapture(e.pointerId);
    draft.current = tool === "pen" || tool === "highlight"
      ? { id: nextId++, type: tool, pts: [[x, y]], color, size }
      : { id: nextId++, type: tool, x1: x, y1: y, x2: x, y2: y, color, size };
    render();
  };

  const onMove = (e) => {
    if (!draft.current && !drag.current) return;
    const [x, y] = pos(e);
    if (drag.current) {
      drag.current.dx = x - drag.current.x; drag.current.dy = y - drag.current.y;
    } else if (draft.current.pts) {
      draft.current.pts.push([x, y]);
    } else {
      let x2 = x, y2 = y;
      if (e.shiftKey && (tool === "rect" || tool === "ellipse")) {
        // Shift draws a perfect square / circle
        const d = Math.max(Math.abs(x - draft.current.x1), Math.abs(y - draft.current.y1));
        x2 = draft.current.x1 + Math.sign(x - draft.current.x1 || 1) * d;
        y2 = draft.current.y1 + Math.sign(y - draft.current.y1 || 1) * d;
      }
      draft.current.x2 = x2; draft.current.y2 = y2;
    }
    render();
  };

  const onUp = () => {
    if (drag.current) {
      const { id, dx, dy } = drag.current;
      drag.current = null;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) commit(shapes.map((s) => (s.id === id ? moved(s, dx, dy) : s)));
      else render();
      return;
    }
    const d = draft.current;
    if (!d) return;
    draft.current = null;
    const tiny = d.pts ? false : Math.hypot(d.x2 - d.x1, d.y2 - d.y1) < 3 * u;
    if (tiny) { render(); return; }
    commit([...shapes, d]);
  };

  const onDouble = (e) => {
    if (tool !== "select") return;
    const [x, y] = pos(e);
    const ctx = canvasRef.current.getContext("2d");
    const t = [...shapes].reverse().find((s) => s.type === "text" && hit(s, x, y, u, ctx));
    if (t) { setSelected(null); setColor(t.color); setSize(t.size); openEditor({ x: t.x, y: t.y, text: t.text, id: t.id }); }
  };

  const download = async () => {
    const c = canvasRef.current;
    const type = format === "jpg" ? "image/jpeg" : "image/png";
    const out = makeCanvas(c.width, c.height);
    const ctx = out.getContext("2d");
    if (format === "jpg") { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, out.width, out.height); } // JPG has no transparency
    ctx.drawImage(img, 0, 0, out.width, out.height);
    shapes.forEach((s) => drawShape(ctx, s, u));
    downloadBlob(await canvasToBlob(out, type, format === "jpg" ? quality / 100 : undefined), `${baseName(file.name)}-annotated.${format}`);
  };

  if (!img) return <Dropzone onFiles={open} title="Drop an image to annotate, or click to browse" hint="JPG, PNG, WebP or screenshots. Your image stays on your device and is never uploaded." />;

  const sel = shapes.find((s) => s.id === selected);
  const cursor = tool === "select" ? "default" : tool === "text" ? "text" : "crosshair";

  return (
    <div className="tool-cols wide-side">
      <div className="stack">
        <div className="panel" style={{ padding: 10 }}>
          <Seg
            options={TOOLS.map(({ value, label, icon: I }) => ({ value, label: <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><I size={16} style={{ flexShrink: 0 }} /> {label}</span> }))}
            value={tool}
            onChange={(t) => { finishText(); setTool(t); if (t !== "select") setSelected(null); }}
          />
        </div>
        <ZoomView natW={dims.W} natH={dims.H} maxHeight={620}>
          {({ width, height, scale }) => (
          <div style={{ position: "relative", display: "inline-block", lineHeight: 0 }}>
            <canvas
              ref={setCanvas}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onDoubleClick={onDouble}
              aria-label="Image annotation canvas"
              style={{ width, height, display: "block", boxShadow: "var(--shadow)", touchAction: "none", cursor }}
            />
            {editor && (
              <textarea
                ref={textRef}
                autoFocus
                value={editor.text}
                rows={Math.max(1, editor.text.split("\n").length)}
                placeholder="Type, then press Enter"
                onChange={(e) => openEditor({ ...editor, text: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); finishText(); }
                  if (e.key === "Escape") cancelText();
                }}
                onBlur={finishText}
                style={{
                  position: "absolute", left: editor.x * scale, top: editor.y * scale, minWidth: 140, resize: "none", overflow: "hidden",
                  font: `700 ${Math.max(12, fontFor(size, u) * scale)}px system-ui, "Segoe UI", sans-serif`, lineHeight: 1.2,
                  color, background: "rgba(0,0,0,.25)", border: "1px dashed #7c5cff", borderRadius: 6, padding: 2, outline: "none",
                }}
              />
            )}
          </div>
          )}
        </ZoomView>
        <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <div className="row" style={{ gap: 8 }}>
            <button className="btn btn-sm" onClick={undo} disabled={!past.length} title="Undo (Ctrl+Z)"><Undo2 size={15} /> Undo</button>
            <button className="btn btn-sm" onClick={redo} disabled={!future.length} title="Redo (Ctrl+Y)"><Redo2 size={15} /> Redo</button>
            <button className="btn btn-sm btn-danger" onClick={removeSelected} disabled={selected == null} title="Delete selected (Del)"><Trash2 size={15} /> Delete</button>
            <button className="btn btn-sm btn-danger" onClick={() => { if (shapes.length) { commit([]); setSelected(null); } }} disabled={!shapes.length}><Eraser size={15} /> Clear all</button>
          </div>
          <button className="btn btn-sm" onClick={() => { setImg(null); setFile(null); }}><RefreshCw size={15} /> New image</button>
        </div>
      </div>

      <div className="side">
        <div className="panel stack">
          <Field label={sel ? "Colour of selected annotation" : "Colour"}>
            <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => restyle({ color: c })}
                  aria-label={`Colour ${c}`}
                  style={{ width: 30, height: 30, borderRadius: 99, background: c, cursor: "pointer", border: color === c ? "3px solid var(--text)" : "1px solid var(--border-strong)" }}
                />
              ))}
              <input type="color" value={color} onChange={(e) => restyle({ color: e.target.value })} aria-label="Custom colour" />
            </div>
          </Field>
          <Range label={sel ? "Size of selected annotation" : tool === "text" ? "Text size" : "Size"} value={size} min={1} max={20} onChange={(v) => restyle({ size: v })} />
          <p className="muted" style={{ fontSize: "0.85rem", lineHeight: 1.6, margin: 0 }}>
            {tool === "select" && "Click an annotation to select it, drag to move it, change its colour or size, or press Delete. Double-click text to edit it."}
            {(tool === "pen" || tool === "highlight") && "Click and drag on the image to draw freehand."}
            {tool === "arrow" && "Drag from the start point to where the arrow should point."}
            {(tool === "rect" || tool === "ellipse") && "Drag to draw. Hold Shift for a perfect square or circle."}
            {tool === "text" && "Click on the image where the text should go, type, then press Enter. Shift+Enter adds a new line."}
          </p>
        </div>
        <div className="panel stack">
          <Field label="Download format">
            <Seg options={[{ label: "PNG", value: "png" }, { label: "JPG", value: "jpg" }]} value={format} onChange={setFormat} />
          </Field>
          {format === "jpg" && <Range label="JPG quality" value={quality} min={50} max={100} onChange={setQuality} format={(v) => `${v}%`} />}
          <small className="muted">{dims.W} × {dims.H} px · {shapes.length} annotation{shapes.length === 1 ? "" : "s"}</small>
        </div>
        <button className="btn btn-primary btn-lg" onClick={download}>
          <Download size={18} /> Download {format.toUpperCase()}
        </button>
      </div>
    </div>
  );
}
