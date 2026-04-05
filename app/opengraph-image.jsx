import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt     = "Fahry Aditya — Web & Mobile Developer";
export const size    = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width:          "100%",
          height:         "100%",
          background:     "#05050f",
          display:        "flex",
          flexDirection:  "column",
          alignItems:     "flex-start",
          justifyContent: "center",
          padding:        "72px 80px",
          fontFamily:     "sans-serif",
          position:       "relative",
          overflow:       "hidden",
        }}
      >
        {/* grid lines */}
        <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(255,107,53,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,107,53,0.04) 1px,transparent 1px)", backgroundSize:"60px 60px", display:"flex" }} />

        {/* glow */}
        <div style={{ position:"absolute", bottom:-120, right:-120, width:480, height:480, borderRadius:"50%", background:"radial-gradient(circle,rgba(255,107,53,0.18),transparent 70%)", display:"flex" }} />
        <div style={{ position:"absolute", top:-80, left:-80, width:320, height:320, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,212,255,0.12),transparent 70%)", display:"flex" }} />

        {/* top badge */}
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:32 }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:"#00D4FF" }} />
          <span style={{ color:"#6a6a8a", fontSize:14, letterSpacing:4 }}>MISSION STATUS: ACTIVE</span>
        </div>

        {/* name */}
        <div style={{ fontSize:88, fontWeight:900, lineHeight:0.95, letterSpacing:4, marginBottom:16, display:"flex", flexDirection:"column" }}>
          <span style={{ color:"#E8E8F0" }}>FAHRY</span>
          <span style={{ color:"#FF6B35" }}>ADITYA</span>
        </div>

        {/* divider */}
        <div style={{ width:100, height:3, background:"#FF6B35", marginBottom:24, display:"flex" }} />

        {/* subtitle */}
        <p style={{ color:"#9a9ab5", fontSize:22, letterSpacing:2, marginBottom:40 }}>
          Web &amp; Mobile Developer · Astronomi · NASA Dreamer
        </p>

        {/* tags */}
        <div style={{ display:"flex", gap:12 }}>
          {["React / Next.js", "React Native", "Balikpapan, KALTIM"].map((t) => (
            <span key={t} style={{ padding:"6px 16px", border:"1px solid rgba(255,107,53,0.4)", borderRadius:2, color:"#FF6B35", fontSize:13, letterSpacing:2 }}>{t}</span>
          ))}
        </div>

        {/* domain */}
        <p style={{ position:"absolute", bottom:40, right:80, color:"#444", fontSize:16, letterSpacing:3 }}>
          fahryaditya.dev
        </p>
      </div>
    ),
    { ...size }
  );
}
