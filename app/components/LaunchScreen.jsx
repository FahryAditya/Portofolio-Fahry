"use client";
import { useState, useEffect } from "react";
import Starfield from "./Starfield";

export default function LaunchScreen({ onComplete }) {
  const [count, setCount] = useState(5);

  useEffect(() => {
    if (count > 0) {
      const t = setTimeout(() => setCount((c) => c - 1), 700);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(onComplete, 400);
      return () => clearTimeout(t);
    }
  }, [count, onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Launch countdown: T-${count}`}
      style={{
        position:       "fixed",
        inset:          0,
        background:     "#05050f",
        zIndex:         9000,
        display:        "flex",
        flexDirection:  "column",
        alignItems:     "center",
        justifyContent: "center",
        gap:            24,
      }}
    >
      <Starfield />

      <div style={{ position:"relative", zIndex:1, textAlign:"center" }}>
        <p
          className="font-mono"
          style={{ fontSize:12, color:"#FF6B35", letterSpacing:4, marginBottom:28 }}
        >
          [ INITIATING LAUNCH SEQUENCE ]
        </p>

        <div
          className="font-orbitron animate-pulse-glow"
          aria-hidden="true"
          style={{
            fontSize:     "clamp(100px,22vw,180px)",
            fontWeight:   900,
            color:        "#FF6B35",
            lineHeight:   1,
          }}
        >
          T-{count}
        </div>

        <p className="font-mono" style={{ fontSize:12, color:"#6a6a8a", marginTop:22, letterSpacing:3 }}>
          FAHRY ADITYA // MISSION CONTROL
        </p>

        {/* progress bar */}
        <div style={{ width:260, height:2, background:"rgba(255,255,255,0.05)", borderRadius:2, margin:"28px auto 0", overflow:"hidden" }}>
          <div
            className="animate-loader"
            style={{ height:"100%", background:"#FF6B35", boxShadow:"0 0 10px #FF6B35" }}
          />
        </div>

        {/* sub text */}
        <p className="font-mono" style={{ fontSize:10, color:"#444", marginTop:16, letterSpacing:2 }}>
          PREPARING MISSION DASHBOARD...
        </p>
      </div>
    </div>
  );
}
