"use client";
import { useState, useEffect } from "react";

function MissionClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const n = new Date();
      const p = (v) => String(v).padStart(2, "0");
      setTime(`${p(n.getUTCHours())}:${p(n.getUTCMinutes())}:${p(n.getUTCSeconds())} UTC`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="font-mono" style={{ color:"#00D4FF", fontSize:11, letterSpacing:2 }}>MET: {time}</span>;
}

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });

  const links = [
    { id:"hero",      label:"Home" },
    { id:"about",     label:"About" },
    { id:"skills",    label:"Skills" },
    { id:"projects",  label:"Projects" },
    { id:"community", label:"Community" },
    { id:"contact",   label:"Contact" },
  ];

  return (
    <footer
      role="contentinfo"
      style={{ borderTop:"1px solid rgba(255,107,53,0.1)", position:"relative", zIndex:1 }}
    >
      {/* top bar */}
      <div style={{ background:"rgba(0,0,0,0.2)", padding:"48px 28px 32px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:40 }}>
          {/* Brand */}
          <div>
            <button onClick={() => scrollTo("hero")} style={{ background:"none", border:"none", cursor:"pointer", padding:0, textAlign:"left" }}>
              <p className="font-orbitron" style={{ fontSize:16, fontWeight:700, color:"#FF6B35", letterSpacing:3, marginBottom:6 }}>
                FA<span style={{color:"#00D4FF"}}>.</span>DEV
              </p>
            </button>
            <p style={{ fontSize:13, color:"#6a6a8a", lineHeight:1.65, maxWidth:220, marginBottom:16 }}>
              Web &amp; Mobile Developer dari Balikpapan yang bermimpi menjelajah antariksa bersama NASA.
            </p>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <span className="animate-blink" style={{ display:"inline-block", width:6, height:6, borderRadius:"50%", background:"#00ff64", boxShadow:"0 0 6px #00ff64" }} />
              <span className="font-mono" style={{ fontSize:9, color:"#00ff64", letterSpacing:2 }}>MISSION: ACTIVE</span>
            </div>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <p className="font-mono" style={{ fontSize:9, color:"#6a6a8a", letterSpacing:3, marginBottom:16 }}>[ NAVIGATION ]</p>
            <ul role="list" style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:8 }}>
              {links.map(({ id, label }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    className="font-mono"
                    style={{ background:"none", border:"none", cursor:"pointer", color:"#7a7a9a", fontSize:11, letterSpacing:1.5, padding:0, transition:"color 0.2s" }}
                    onMouseEnter={(e) => e.currentTarget.style.color="#FF6B35"}
                    onMouseLeave={(e) => e.currentTarget.style.color="#7a7a9a"}
                  >
                    › {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mission data */}
          <div>
            <p className="font-mono" style={{ fontSize:9, color:"#6a6a8a", letterSpacing:3, marginBottom:16 }}>[ MISSION DATA ]</p>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {[
                ["CALLSIGN",  "Haruxa"],
                ["LOCATION",  "Balikpapan, KALTIM"],
                ["COORDS",    "0°32′S · 117°08′E"],
                ["CLEARANCE", "Level 7"],
              ].map(([k, v]) => (
                <div key={k} style={{ display:"flex", gap:12 }}>
                  <span className="font-mono" style={{ fontSize:9, color:"#6a6a8a", letterSpacing:2, minWidth:72 }}>{k}</span>
                  <span className="font-mono" style={{ fontSize:9, color:"#aab", letterSpacing:1 }}>{v}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop:20, padding:"12px 14px", background:"rgba(255,107,53,0.04)", border:"1px solid rgba(255,107,53,0.1)", borderRadius:2 }}>
              <MissionClock />
            </div>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div style={{ padding:"18px 28px", borderTop:"1px solid rgba(255,255,255,0.03)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
          <p className="font-mono" style={{ fontSize:9, color:"#6a6a8a", letterSpacing:2 }}>
            © 2026 FAHRY ADITYA SPACE AGENCY — ALL MISSIONS RESERVED
          </p>
          <p className="font-mono" style={{ fontSize:9, color:"#6a6a8a", letterSpacing:1.5 }}>
            BUILT WITH{" "}
            <span style={{color:"#FF6B35"}}>NEXT.JS</span>{" · "}
            <span style={{color:"#00D4FF"}}>TAILWIND</span>{" · "}
            <span style={{color:"#a78bfa"}}>❤️</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
