"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Lock, Unlock, RefreshCw, Maximize, Crop as CropIcon, Scaling } from "lucide-react";
import { Dropzone, Field, Seg, Range, NumInput } from "@/components/ui";
import Cropper, { initCrop } from "@/components/Cropper";
import { loadImage, makeCanvas, canvasToBlob, downloadBlob, baseName, extFor } from "@/lib/file";

const ratios = [
  { label: "Free", value: "free" }, { label: "1:1", value: 1 }, { label: "4:3", value: 4 / 3 },
  { label: "3:2", value: 3 / 2 }, { label: "16:9", value: 16 / 9 }, { label: "9:16", value: 9 / 16 }, { label: "4:5", value: 4 / 5 },
];

const MAX_SIDE = 16000; // browsers can't create canvases much larger than this
const PREVIEW_MAX = 1200;
const STAGE_MAX_H = 540;

// Resize mode: the cropped image is drawn at its output size, and dragging a corner handle scales it.
// The on-screen scale stays fixed while dragging, so the image visibly shrinks or grows with the handle.
function ResizeStage({ img, crop, outW, outH, lock, onResize }) {
  const boxRef = useRef(null);
  const [boxW, setBoxW] = useState(0);
  const [anchor, setAnchor] = useState(null); // corner that stays still while dragging (null = centred)
  const frozen = useRef(null);
  const [, force] = useState(0);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const w = outW > 0 ? outW : crop.w, h = outH > 0 ? outH : crop.h;
  const base = frozen.current || { w: Math.max(crop.w, w), h: Math.max(crop.h, h) };
  const k = boxW ? Math.min(1, (boxW - 32) / base.w, STAGE_MAX_H / base.h) : 0;
  const dw = w * k, dh = h * k;

  const start = (e, corner) => {
    e.preventDefault();
    e.stopPropagation();
    frozen.current = base;
    setAnchor(corner);
    force((n) => n + 1);
    const sx = e.clientX, sy = e.clientY, w0 = dw, h0 = dh;
    const fx = corner.includes("e") ? 1 : -1, fy = corner.includes("s") ? 1 : -1;
    const maxW = base.w * k, maxH = base.h * k;
    const move = (ev) => {
      let nw = w0 + fx * (ev.clientX - sx), nh = h0 + fy * (ev.clientY - sy);
      if (lock) {
        // follow whichever direction moved more, keeping the shape
        const r = w0 / h0;
        if (Math.abs(nw - w0) / w0 >= Math.abs(nh - h0) / h0) nh = nw / r; else nw = nh * r;
        const fit = Math.min(1, maxW / nw, maxH / nh);
        nw *= fit; nh *= fit;
      } else {
        nw = Math.min(nw, maxW); nh = Math.min(nh, maxH);
      }
      onResize(Math.min(MAX_SIDE, Math.max(1, Math.round(nw / k))), Math.min(MAX_SIDE, Math.max(1, Math.round(nh / k))));
    };
    const up = () => {
      frozen.current = null;
      force((n) => n + 1);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const sx = dw / crop.w, sy = dh / crop.h;
  const place = { nw: ["flex-end", "flex-end"], ne: ["flex-start", "flex-end"], sw: ["flex-end", "flex-start"], se: ["flex-start", "flex-start"] }[anchor] || ["center", "center"];
  return (
    <div ref={boxRef} style={{ background: "var(--checker)", borderRadius: 18, padding: 16, overflow: "hidden" }}>
      {k > 0 && (
        <div style={{ width: base.w * k, height: base.h * k, margin: "0 auto", display: "flex", justifyContent: place[0], alignItems: place[1] }}>
          <div
            style={{
              position: "relative", width: dw, height: dh, flex: "none", border: "2px solid #fff", boxShadow: "var(--shadow)", touchAction: "none",
              backgroundImage: `url(${img.src})`, backgroundRepeat: "no-repeat",
              backgroundSize: `${img.naturalWidth * sx}px ${img.naturalHeight * sy}px`,
              backgroundPosition: `${-crop.x * sx}px ${-crop.y * sy}px`,
            }}
            role="img"
            aria-label={`Resized image, ${w} by ${h} pixels`}
          >
            <span className="crop-size" style={{ bottom: "auto", top: 8 }}>{w} × {h}</span>
            {["nw", "ne", "sw", "se"].map((c) => <span key={c} className={`crop-h ${c}`} onPointerDown={(e) => start(e, c)} />)}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CropResize() {
  const [file, setFile] = useState(null);
  const [img, setImg] = useState(null);
  const [ratio, setRatio] = useState("free");
  const [mode, setMode] = useState("crop"); // crop: handles crop the image · resize: handles scale the image
  const [crop, setCrop] = useState(null);
  const [outW, setOutW] = useState(0);
  const [outH, setOutH] = useState(0);
  const [lock, setLock] = useState(true);
  const [format, setFormat] = useState("image/png");
  const [quality, setQuality] = useState(92);

  const open = async ([f]) => {
    const im = await loadImage(f);
    setFile(f);
    setImg(im);
    setFormat(f.type === "image/jpeg" ? "image/jpeg" : f.type === "image/webp" ? "image/webp" : "image/png");
    setRatio("free");
    setMode("crop");
    setCrop({ x: 0, y: 0, w: im.naturalWidth, h: im.naturalHeight });
  };

  // keep the output size in sync with the crop box
  useEffect(() => {
    if (!crop) return;
    setOutW(Math.round(crop.w));
    setOutH(Math.round(crop.h));
  }, [crop]);

  const pickRatio = (r) => {
    setRatio(r);
    setCrop(initCrop(img.naturalWidth, img.naturalHeight, r === "free" ? null : r, r === "free" ? 1 : 0.9));
  };

  // The fields may be empty while the user is typing; the other side only follows once a real number is entered.
  const setW = (v) => {
    if (v === "" || !(+v > 0)) { setOutW(v === "" ? "" : 0); return; }
    const w = Math.min(MAX_SIDE, Math.round(+v));
    setOutW(w);
    if (lock && crop) setOutH(Math.min(MAX_SIDE, Math.max(1, Math.round((w * crop.h) / crop.w))));
  };
  const setH = (v) => {
    if (v === "" || !(+v > 0)) { setOutH(v === "" ? "" : 0); return; }
    const h = Math.min(MAX_SIDE, Math.round(+v));
    setOutH(h);
    if (lock && crop) setOutW(Math.min(MAX_SIDE, Math.max(1, Math.round((h * crop.w) / crop.h))));
  };
  const scale = (p) => {
    setOutW(Math.min(MAX_SIDE, Math.max(1, Math.round((crop.w * p) / 100))));
    setOutH(Math.min(MAX_SIDE, Math.max(1, Math.round((crop.h * p) / 100))));
  };

  // live preview of the final cropped + resized image, so size changes are visible before downloading
  const previewRef = useRef(null);
  useEffect(() => {
    const c = previewRef.current;
    if (!c || !img || !crop || !(outW > 0) || !(outH > 0)) return;
    const t = setTimeout(() => {
      const k = Math.min(1, PREVIEW_MAX / Math.max(outW, outH)); // big outputs are previewed at lower resolution
      c.width = Math.max(1, Math.round(outW * k));
      c.height = Math.max(1, Math.round(outH * k));
      const ctx = c.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.clearRect(0, 0, c.width, c.height);
      if (format === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); }
      ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, c.width, c.height);
    }, 120);
    return () => clearTimeout(t);
  }, [img, crop, outW, outH, format]);
  const valid = outW > 0 && outH > 0;

  const download = async () => {
    const c = makeCanvas(outW, outH);
    const ctx = c.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    if (format === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); }
    ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, c.width, c.height);
    const blob = await canvasToBlob(c, format, quality / 100);
    downloadBlob(blob, `${baseName(file.name)}-${c.width}x${c.height}.${extFor(format)}`);
  };

  if (!img) return <Dropzone onFiles={open} title="Drop an image to crop & resize" hint="JPG, PNG, WebP, GIF — processed locally" />;

  return (
    <div className="tool-cols">
      <div className="stack">
        <Seg
          options={[
            { label: <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><CropIcon size={16} style={{ flexShrink: 0 }} /> Crop</span>, value: "crop" },
            { label: <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Scaling size={16} style={{ flexShrink: 0 }} /> Resize</span>, value: "resize" },
          ]}
          value={mode}
          onChange={setMode}
        />
        {mode === "crop" ? (
          <Cropper src={img.src} natW={img.naturalWidth} natH={img.naturalHeight} aspect={ratio === "free" ? null : ratio} crop={crop} onChange={setCrop} />
        ) : (
          <ResizeStage img={img} crop={crop} outW={outW} outH={outH} lock={lock} onResize={(w, h) => { setOutW(w); setOutH(h); }} />
        )}
        <div className="row" style={{ justifyContent: "space-between" }}>
          <small className="muted">
            Original: {img.naturalWidth} × {img.naturalHeight}px ·{" "}
            {mode === "crop" ? "Drag the box or its corners to crop" : `Drag a corner to make the image smaller or larger${lock ? " (shape locked)" : ""}`}
          </small>
          <div className="actions">
            <button className="btn btn-sm" onClick={() => setCrop({ x: 0, y: 0, w: img.naturalWidth, h: img.naturalHeight })}><Maximize size={15} /> Full image</button>
            <button className="btn btn-sm" onClick={() => setImg(null)}><RefreshCw size={15} /> New image</button>
          </div>
        </div>
        <div className="panel stack">
          <div className="toolbar" style={{ margin: 0 }}>
            <div className="panel-title">Result preview</div>
            <small className="muted">
              {valid ? `${outW} × ${outH}px${crop ? ` · ${Math.round((outW / crop.w) * 100)}% of the crop` : ""}` : "Enter a width and height"}
            </small>
          </div>
          {valid && (
            <div style={{ background: "var(--checker)", borderRadius: 14, padding: 12, display: "grid", placeItems: "center", overflow: "hidden" }}>
              {/* shown at its real pixel size (smaller images look smaller), scaled down only if wider than the panel */}
              <canvas ref={previewRef} style={{ width: outW, maxWidth: "100%", height: "auto", maxHeight: 420, objectFit: "contain", boxShadow: "var(--shadow)" }} />
            </div>
          )}
          {valid && outW > 0 && <small className="muted">The preview is shown at its real size on screen; large results are scaled down to fit.</small>}
        </div>
      </div>
      <div className="side">
        <div className="panel stack">
          <div className="panel-title">Crop ratio</div>
          <Seg options={ratios} value={ratio} onChange={pickRatio} />
        </div>
        <div className="panel stack">
          <div className="panel-title">Resize output</div>
          <div className="row" style={{ alignItems: "flex-end", flexWrap: "nowrap" }}>
            <Field label="Width"><NumInput value={outW} onChange={setW} suffix="px" /></Field>
            <button className="btn btn-icon" onClick={() => setLock(!lock)} title="Lock aspect ratio" style={{ flex: "none" }}>
              {lock ? <Lock size={16} /> : <Unlock size={16} />}
            </button>
            <Field label="Height"><NumInput value={outH} onChange={setH} suffix="px" /></Field>
          </div>
          <div className="seg">
            {[25, 50, 75, 100, 200].map((p) => <button key={p} onClick={() => scale(p)}>{p}%</button>)}
          </div>
        </div>
        <div className="panel stack">
          <div className="panel-title">Format</div>
          <Seg options={[{ label: "PNG", value: "image/png" }, { label: "JPG", value: "image/jpeg" }, { label: "WebP", value: "image/webp" }]} value={format} onChange={setFormat} />
          {format !== "image/png" && <Range label="Quality" value={quality} min={40} max={100} onChange={setQuality} format={(v) => `${v}%`} />}
        </div>
        <button className="btn btn-primary btn-lg" onClick={download} disabled={!valid}>
          <Download size={18} /> {valid ? `Download ${outW}×${outH}` : "Enter a size"}
        </button>
      </div>
    </div>
  );
}
