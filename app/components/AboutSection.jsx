"use client";
import { useEffect, useRef, useState } from "react";

function useReveal() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

export default function AboutSection() {
  const [ref, vis] = useReveal();

  const identity = [
    { ico: "🧑‍💻", label: "ROLE",         val: "Web & Mobile Developer" },
    { ico: "🔭",   label: "HOBBY",        val: "Astronomy" },
    { ico: "📍",   label: "BASE",         val: "Balikpapan, Kalimantan Timur" },
    { ico: "🎯",   label: "DREAM MISSION",val: "NASA — JPL Division" },
  ];

  const badges = [
    ["🚀", "Next.js & React"],
    ["📱", "React Native"],
    ["🌌", "Astronomi Amatir"],
    ["🛸", "Space Enthusiast"],
  ];

  return (
    <section
      id="about"
      ref={ref}
      aria-label="About Fahry Aditya"
      className={`reveal${vis ? " visible" : ""}`}
      style={{ padding: "110px 28px", position: "relative", zIndex: 1 }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* header */}
        <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:48 }}>
          <span className="section-tag">SYS-02</span>
          <div style={{ flex:1, height:1, background:"rgba(255,107,53,0.1)" }} />
          <span className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:2 }}>ABOUT</span>
        </div>

        <div
          className="grid-about"
          style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:52, alignItems:"start" }}
        >
          {/* ID Card */}
          <article
            className="glass-card"
            aria-label="Astronaut profile card"
            style={{ padding:36, position:"relative", overflow:"hidden" }}
          >
            {/* shimmer top bar */}
            <div
              className="animate-shimmer"
              style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"linear-gradient(90deg,#FF6B35,#00D4FF,#a78bfa,#FF6B35)", backgroundSize:"200% 100%" }}
            />

            {/* scan line */}
            <div style={{ position:"absolute", inset:0, overflow:"hidden", pointerEvents:"none" }} aria-hidden="true">
              <div className="animate-scan-line" style={{ position:"absolute", left:0, right:0, height:8, background:"linear-gradient(transparent,rgba(0,212,255,0.03),transparent)" }} />
            </div>

            <p className="font-mono" style={{ fontSize:10, color:"#FF6B35", letterSpacing:3, marginBottom:24, display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:"#FF6B35", display:"inline-block" }} />
              ASTRONAUT PROFILE
            </p>

            {/* avatar */}
            <div style={{ position:"relative", width:90, height:90, marginBottom:20 }}>
              <div style={{ width:90, height:90, borderRadius:"50%", border:"2px solid #FF6B35", background:"rgba(255,107,53,0.06)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:36 }}>
                👨‍🚀
              </div>
              <div className="animate-spin-slow" style={{ position:"absolute", inset:-5, borderRadius:"50%", border:"1px solid rgba(255,107,53,0.2)" }} />
              <div className="animate-spin-reverse" style={{ position:"absolute", inset:-12, borderRadius:"50%", border:"1px dashed rgba(0,212,255,0.1)" }} />
            </div>

            <h2 className="font-orbitron" style={{ fontSize:20, fontWeight:700, color:"#E8E8F0", marginBottom:4 }}>FAHRY ADITYA</h2>
            <p className="font-mono" style={{ fontSize:10, color:"#00D4FF", letterSpacing:2.5, marginBottom:26 }}>ID: FA-2024-WMD</p>

            {identity.map(({ ico, label, val }) => (
              <div key={label} style={{ display:"flex", gap:12, marginBottom:15, paddingBottom:15, borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
                <span style={{ fontSize:15, flexShrink:0 }}>{ico}</span>
                <div>
                  <p className="font-mono" style={{ fontSize:9, color:"#6a6a8a", letterSpacing:2, marginBottom:2 }}>{label}</p>
                  <p style={{ fontSize:13, color:"#E8E8F0" }}>{val}</p>
                </div>
              </div>
            ))}

            <div style={{ padding:"10px 14px", background:"rgba(0,212,255,0.04)", border:"1px solid rgba(0,212,255,0.15)", borderRadius:2, marginTop:8 }}>
              <span className="font-mono" style={{ fontSize:10, color:"#00D4FF" }}>STATUS: CLEARANCE LEVEL 7 — ACTIVE</span>
            </div>
          </article>

          {/* Bio */}
          <div>
            <p className="font-mono" style={{ fontSize:11, color:"#FF6B35", letterSpacing:4, marginBottom:14 }}>[ MISSION BRIEFING ]</p>
            <h2 className="font-orbitron" style={{ fontSize:"clamp(22px,4vw,40px)", fontWeight:700, color:"#E8E8F0", letterSpacing:2, marginBottom:24 }}>
              ABOUT THE<br />DEVELOPER
            </h2>
            <p style={{ color:"#9a9ab5", lineHeight:1.82, marginBottom:18, fontSize:15 }}>
              Saya adalah seorang <strong style={{color:"#E8E8F0"}}>Web &amp; Mobile Developer</strong> dengan passion mendalam
              terhadap teknologi dan alam semesta. Setiap baris kode yang saya tulis membawa
              saya selangkah lebih dekat ke mimpi besar: berkontribusi untuk{" "}
              <strong style={{ color:"#FF6B35" }}>NASA</strong>.
            </p>
            <p style={{ color:"#9a9ab5", lineHeight:1.82, marginBottom:32, fontSize:15 }}>
              Di luar layar monitor, saya menghabiskan malam dengan teleskop — mengamati
              bintang, planet, dan nebula yang mengingatkan betapa kecilnya kita, namun
              betapa besarnya potensi manusia untuk menjelajah kosmik.
            </p>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {badges.map(([ico, lbl]) => (
                <div
                  key={lbl}
                  style={{ display:"flex", gap:10, alignItems:"center", padding:"12px 16px", background:"rgba(255,107,53,0.03)", border:"1px solid rgba(255,107,53,0.1)", borderRadius:3 }}
                >
                  <span style={{ fontSize:18 }}>{ico}</span>
                  <span style={{ fontSize:13, color:"#ccd" }}>{lbl}</span>
                </div>
              ))}
            </div>

            {/* fun fact */}
            <div style={{ marginTop:28, padding:"18px 22px", background:"rgba(167,139,250,0.04)", border:"1px solid rgba(167,139,250,0.12)", borderRadius:3 }}>
              <p className="font-mono" style={{ fontSize:10, color:"#a78bfa", letterSpacing:2, marginBottom:6 }}>// FUN FACT</p>
              <p style={{ fontSize:13, color:"#9a9ab5", lineHeight:1.6 }}>
                Nama konstelasi favorit saya adalah <strong style={{color:"#a78bfa"}}>Orion</strong> — terlihat jelas dari Kalimantan
                di bulan November hingga Maret, tepat di atas cakrawala timur.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
