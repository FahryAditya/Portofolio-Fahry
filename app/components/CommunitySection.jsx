"use client";
import { useEffect, useRef, useState } from "react";

function useReveal() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold:0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

const PROGRAMS = [
  {
    ico:   "🎓",
    title: "Astronomy Education",
    desc:  "Kelas, modul, dan workshop astronomi dari dasar hingga astrofisika modern. Tersedia online dan offline.",
    tag:   "Kelas · Modul · Workshop",
  },
  {
    ico:   "🔭",
    title: "Space Explorer",
    desc:  "Observasi langsung, ekspedisi ke lokasi gelap, dan star party bersama komunitas yang berpengalaman.",
    tag:   "Observasi · Ekspedisi · Star Party",
  },
  {
    ico:   "🌌",
    title: "Ekspedisi Bima Sakti",
    desc:  "Perjalanan tahunan ke lokasi bebas polusi cahaya untuk menyaksikan inti galaksi secara langsung.",
    tag:   "Tahunan · Terbatas 30 Orang",
  },
  {
    ico:   "🤝",
    title: "Mentoring Junior",
    desc:  "Pendampingan 1-on-1 selama 3 bulan untuk anggota baru oleh senior berpengalaman. Sepenuhnya gratis.",
    tag:   "3 Bulan · 1-on-1 · Gratis",
  },
];

const STATS = [
  ["2.400+", "ACTIVE MEMBERS"],
  ["180+",   "EVENTS HELD"],
  ["48",     "EDU MODULES"],
  ["5 YRS",  "YEARS ACTIVE"],
];

export default function CommunitySection() {
  const [ref, vis] = useReveal();

  return (
    <section
      id="community"
      ref={ref}
      aria-label="Artemis Lunar Community"
      className={`reveal${vis ? " visible" : ""}`}
      style={{ padding:"110px 28px", background:"rgba(0,0,0,0.18)", position:"relative", zIndex:1 }}
    >
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        {/* header */}
        <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:16 }}>
          <span className="section-tag" style={{ color:"#00D4FF", borderColor:"rgba(0,212,255,0.4)" }}>SYS-05</span>
          <div style={{ flex:1, height:1, background:"rgba(0,212,255,0.1)" }} />
          <span className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:2 }}>COMMUNITY</span>
        </div>
        <p className="font-mono" style={{ fontSize:11, color:"#00D4FF", letterSpacing:4, marginBottom:8 }}>[ ALLIED SQUADRON ]</p>
        <h2 className="font-orbitron" style={{ fontSize:"clamp(22px,4vw,40px)", fontWeight:700, color:"#E8E8F0", letterSpacing:2, marginBottom:14 }}>
          ARTEMIS LUNAR<br />
          <span style={{ color:"#00D4FF" }}>COMMUNITY</span>
        </h2>
        <p style={{ color:"#9a9ab5", fontSize:15, lineHeight:1.75, maxWidth:520, marginBottom:52 }}>
          Komunitas pecinta astronomi Indonesia yang membawa langit lebih dekat —
          tempat saya menyalurkan passion luar angkasa bersama <strong style={{color:"#00D4FF"}}>2.400+</strong> anggota aktif
          dari seluruh Nusantara.
        </p>

        <div
          className="grid-community"
          style={{ display:"grid", gridTemplateColumns:"1fr 1.6fr", gap:32, alignItems:"start" }}
        >
          {/* Main card */}
          <a
            href="https://artemis-lunar.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Artemis Lunar Community website"
            style={{ textDecoration:"none" }}
          >
            <article
              className="glass-cyan"
              style={{ padding:32, position:"relative", overflow:"hidden", cursor:"pointer", transition:"transform 0.3s, border-color 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.borderColor="rgba(0,212,255,0.4)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.borderColor="rgba(0,212,255,0.15)"; }}
            >
              <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:"linear-gradient(90deg,#00D4FF,#0066ff,#00D4FF)", backgroundSize:"200% 100%", animation:"shimmer 3s linear infinite" }} />

              {/* logo + name */}
              <div style={{ display:"flex", gap:14, alignItems:"center", marginBottom:22 }}>
                <div style={{ width:54, height:54, borderRadius:"50%", background:"rgba(0,212,255,0.08)", border:"1px solid rgba(0,212,255,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>
                  🌙
                </div>
                <div>
                  <p className="font-orbitron" style={{ fontSize:16, fontWeight:700, color:"#E8E8F0", letterSpacing:2 }}>ARTEMIS LUNAR</p>
                  <p className="font-mono" style={{ fontSize:10, color:"#00D4FF", letterSpacing:2 }}>@artemis.lunar5</p>
                </div>
              </div>

              <p className="font-mono" style={{ fontSize:10, color:"#00D4FF", letterSpacing:3, marginBottom:10 }}>BRINGING SPACE CLOSER</p>
              <p style={{ color:"#8a8aaa", fontSize:13, lineHeight:1.65, marginBottom:22 }}>
                Komunitas astronomi terbuka yang menyatukan pecinta langit dari seluruh Indonesia —
                dari pelajar SMP hingga profesional.
              </p>

              {/* stats grid */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:22 }}>
                {STATS.map(([n, l]) => (
                  <div key={l} style={{ padding:"10px 12px", background:"rgba(0,212,255,0.04)", border:"1px solid rgba(0,212,255,0.1)", borderRadius:2 }}>
                    <p className="font-orbitron" style={{ fontSize:18, fontWeight:700, color:"#00D4FF" }}>{n}</p>
                    <p className="font-mono" style={{ fontSize:8, color:"#6a6a8a", letterSpacing:2, marginTop:2 }}>{l}</p>
                  </div>
                ))}
              </div>

              {/* status + cta */}
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <span className="animate-blink" style={{ display:"inline-block", width:6, height:6, borderRadius:"50%", background:"#00ff64", boxShadow:"0 0 6px #00ff64" }} />
                  <span className="font-mono" style={{ fontSize:9, color:"#00ff64" }}>OPERATIONAL</span>
                </div>
                <span className="font-mono" style={{ fontSize:10, color:"#00D4FF", letterSpacing:2 }}>VISIT SITE →</span>
              </div>
            </article>
          </a>

          {/* Programs */}
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            <p className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:3, marginBottom:4 }}>[ PROGRAM UNGGULAN ]</p>

            {PROGRAMS.map(({ ico, title, desc, tag }) => (
              <div
                key={title}
                style={{ display:"flex", gap:14, padding:"16px 20px", background:"rgba(13,13,34,0.65)", border:"1px solid rgba(0,212,255,0.07)", borderRadius:3, transition:"border-color 0.2s" }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor="rgba(0,212,255,0.28)"}
                onMouseLeave={(e) => e.currentTarget.style.borderColor="rgba(0,212,255,0.07)"}
              >
                <span style={{ fontSize:20, flexShrink:0 }}>{ico}</span>
                <div>
                  <p style={{ fontSize:14, fontWeight:600, color:"#E8E8F0", marginBottom:4 }}>{title}</p>
                  <p style={{ fontSize:12, color:"#7a7a9a", lineHeight:1.55, marginBottom:8 }}>{desc}</p>
                  <p className="font-mono" style={{ fontSize:9, color:"#00D4FF", letterSpacing:1.5 }}>{tag}</p>
                </div>
              </div>
            ))}

            <a
              href="https://artemis-lunar.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-cyan"
              aria-label="Explore Artemis Lunar website"
              style={{ textAlign:"center", display:"block", marginTop:4 }}
            >
              [ EXPLORE ARTEMIS LUNAR ↗ ]
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
