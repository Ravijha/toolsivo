"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ZoomIn, ZoomOut, Maximize2, Hand } from "lucide-react";

const LEVELS = [1, 1.5, 2, 3, 4, 6, 8];

/**
 * Zoomable, scrollable image viewer shared by the image tools.
 * The child really is drawn larger (not CSS-transformed), so tools that map pointer
 * positions to image pixels keep working at every zoom level.
 *
 * Usage: <ZoomView natW={w} natH={h} maxHeight={560}>{({ width, height, scale }) => <canvas style={{ width, height }} />}</ZoomView>
 * `scale` is display pixels per image pixel.
 */
export default function ZoomView({ natW, natH, maxHeight = 560, padding = 16, resetKey, children }) {
  const boxRef = useRef(null);
  const [boxW, setBoxW] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState(false);
  const anchor = useRef(null); // keeps the centre of the view in place while zooming
  const drag = useRef(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // a new image starts at "fit" (tools whose output size changes while editing pass a stable resetKey)
  const key = resetKey ?? `${natW}x${natH}`;
  useEffect(() => { setZoom(1); setPan(false); }, [key]);

  const fit = natW && natH && boxW ? Math.min(1, (boxW - padding * 2) / natW, maxHeight / natH) : 0;
  const scale = fit * zoom;
  const width = Math.max(1, Math.round(natW * scale));
  const height = Math.max(1, Math.round(natH * scale));

  const setLevel = (z) => {
    const el = boxRef.current;
    if (el) {
      anchor.current = {
        rx: (el.scrollLeft + el.clientWidth / 2) / el.scrollWidth,
        ry: (el.scrollTop + el.clientHeight / 2) / el.scrollHeight,
      };
    }
    setZoom(z);
    if (z === 1) setPan(false);
  };
  const step = (dir) => {
    const i = LEVELS.findIndex((l) => l >= zoom - 1e-6);
    setLevel(LEVELS[Math.min(LEVELS.length - 1, Math.max(0, i + dir))]);
  };

  useLayoutEffect(() => {
    const el = boxRef.current, a = anchor.current;
    if (!el || !a) return;
    el.scrollLeft = a.rx * el.scrollWidth - el.clientWidth / 2;
    el.scrollTop = a.ry * el.scrollHeight - el.clientHeight / 2;
    anchor.current = null;
  }, [zoom]);

  // Ctrl/⌘ + mouse wheel (or trackpad pinch) zooms; plain scrolling still scrolls the page
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      step(e.deltaY < 0 ? 1 : -1);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  });

  const panDown = (e) => {
    const el = boxRef.current;
    drag.current = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const panMove = (e) => {
    if (!drag.current) return;
    const el = boxRef.current;
    el.scrollLeft = drag.current.l - (e.clientX - drag.current.x);
    el.scrollTop = drag.current.t - (e.clientY - drag.current.y);
  };

  const pct = Math.round(scale * 100);
  return (
    <div className="stack" style={{ gap: 8 }}>
      <div
        ref={boxRef}
        style={{
          position: "relative", overflow: "auto", maxHeight: maxHeight + padding * 2, background: "var(--checker)", borderRadius: 18,
          display: "flex", padding, overscrollBehavior: "contain",
        }}
      >
        {fit > 0 && (
          <div style={{ margin: "auto", position: "relative", flex: "none", lineHeight: 0 }}>
            {children({ width, height, scale })}
            {pan && (
              <div
                onPointerDown={panDown}
                onPointerMove={panMove}
                onPointerUp={() => (drag.current = null)}
                onPointerCancel={() => (drag.current = null)}
                style={{ position: "absolute", inset: 0, cursor: drag.current ? "grabbing" : "grab", touchAction: "none", zIndex: 5 }}
                aria-label="Drag to move around the zoomed image"
              />
            )}
          </div>
        )}
      </div>
      <div className="row" style={{ justifyContent: "flex-end", gap: 6, flexWrap: "wrap" }}>
        {zoom > 1 && (
          <button type="button" className={`btn btn-sm ${pan ? "btn-dark" : ""}`} onClick={() => setPan(!pan)} title="Drag to move around the zoomed image">
            <Hand size={15} /> {pan ? "Moving" : "Move"}
          </button>
        )}
        <button type="button" className="btn btn-sm btn-icon" onClick={() => step(-1)} disabled={zoom <= 1} title="Zoom out" aria-label="Zoom out"><ZoomOut size={16} /></button>
        <span className="muted" style={{ minWidth: 48, textAlign: "center", fontSize: "0.85rem", fontWeight: 700, fontVariantNumeric: "tabular-nums" }} title="Size on screen compared with the real image">{pct}%</span>
        <button type="button" className="btn btn-sm btn-icon" onClick={() => step(1)} disabled={zoom >= LEVELS[LEVELS.length - 1]} title="Zoom in (Ctrl + scroll)" aria-label="Zoom in"><ZoomIn size={16} /></button>
        <button type="button" className="btn btn-sm" onClick={() => setLevel(1)} disabled={zoom === 1} title="Fit the whole image"><Maximize2 size={15} /> Fit</button>
      </div>
    </div>
  );
}
