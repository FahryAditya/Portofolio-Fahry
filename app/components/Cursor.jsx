"use client";
import { useState, useEffect } from "react";

export default function Cursor() {
  const [pos, setPos]     = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const onMove  = (e) => setPos({ x: e.clientX, y: e.clientY });
    const onDown  = () => setClicked(true);
    const onUp    = () => setClicked(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup",   onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup",   onUp);
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setTrail(pos), 90);
    return () => clearTimeout(t);
  }, [pos]);

  return (
    <>
      {/* dot */}
      <div
        className="cursor-dot"
        aria-hidden="true"
        style={{
          position:       "fixed",
          zIndex:         9999,
          pointerEvents: "none",
          left:           pos.x - 5,
          top:            pos.y - 5,
          width:          clicked ? 16 : 10,
          height:         clicked ? 16 : 10,
          border:         "1.5px solid #FF6B35",
          borderRadius:   "50%",
          background:     clicked ? "rgba(255,107,53,0.2)" : "transparent",
          transition:     "left .05s, top .05s, width .15s, height .15s",
        }}
      />
      {/* ring */}
      <div
        className="cursor-ring"
        aria-hidden="true"
        style={{
          position:       "fixed",
          zIndex:         9998,
          pointerEvents: "none",
          left:           trail.x - 20,
          top:            trail.y - 20,
          width:          40,
          height:         40,
          border:         "1px solid rgba(0,212,255,0.35)",
          borderRadius:   "50%",
          transition:     "left .18s ease, top .18s ease",
        }}
      />
    </>
  );
}
