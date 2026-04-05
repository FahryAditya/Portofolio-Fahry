"use client";

export default function HeroSection() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      aria-label="Introduction"
      style={{
        minHeight:      "100vh",
        display:        "flex",
        alignItems:     "center",
        padding:        "80px 28px 60px",
        position:       "relative",
        zIndex:         1,
      }}
    >
      {/* orbit rings decoration (desktop only) */}
      <div
        className="orbit-deco"
        aria-hidden="true"
        style={{
          display:  "none",
          position: "absolute",
          right:    "6%",
          top:      "50%",
          transform:"translateY(-50%)",
          width:    420,
          height:   420,
          pointerEvents: "none",
        }}
      >
        <div className="animate-spin-slow"    style={{ position:"absolute", inset:0,  border:"1px solid rgba(255,107,53,0.07)", borderRadius:"50%" }} />
        <div className="animate-spin-reverse" style={{ position:"absolute", inset:40, border:"1px solid rgba(0,212,255,0.05)",  borderRadius:"50%" }} />
        <div className="animate-spin-slow"    style={{ position:"absolute", inset:80, border:"1px solid rgba(167,139,250,0.04)", borderRadius:"50%", animationDuration:"30s" }} />
        {/* orbiting dot */}
        <div style={{ position:"absolute", inset:0, animation:"spin-slow 20s linear infinite" }}>
          <div style={{ position:"absolute", top:0, left:"50%", marginLeft:-5, marginTop:-5, width:10, height:10, background:"#FF6B35", borderRadius:"50%", boxShadow:"0 0 14px #FF6B35" }} />
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%" }}>
        <div style={{ maxWidth: 680 }}>
          {/* status */}
          <div className="fade-up fade-up-1" style={{ display:"flex", alignItems:"center", gap:10, marginBottom:24 }}>
            <span className="animate-blink" style={{ display:"inline-block", width:7, height:7, borderRadius:"50%", background:"#00D4FF", boxShadow:"0 0 10px #00D4FF" }} />
            <span className="font-mono" style={{ fontSize:11, color:"#6a6a8a", letterSpacing:3 }}>
              MISSION STATUS: ACTIVE // BALIKPAPAN, KALTIM
            </span>
          </div>

          {/* role */}
          <p className="font-mono fade-up fade-up-1" style={{ fontSize:11, color:"#FF6B35", letterSpacing:5, marginBottom:14 }}>
            [ WEB &amp; MOBILE DEVELOPER ]
          </p>

          {/* name */}
          <h1
            className="font-orbitron fade-up fade-up-2"
            style={{ lineHeight:0.92, letterSpacing:3, marginBottom:10 }}
          >
            <span style={{ display:"block", fontSize:"clamp(42px,9.5vw,96px)", fontWeight:900, color:"#E8E8F0" }}>
              FAHRY
            </span>
            <span
              className="animate-pulse-glow"
              style={{ display:"block", fontSize:"clamp(42px,9.5vw,96px)", fontWeight:900, color:"#FF6B35" }}
            >
              ADITYA
            </span>
          </h1>

          <div className="fade-up fade-up-2" style={{ width:90, height:2, background:"linear-gradient(90deg,#FF6B35,transparent)", marginBottom:26 }} />

          <p className="fade-up fade-up-3" style={{ fontSize:16, color:"#9a9ab5", lineHeight:1.78, maxWidth:520, marginBottom:38 }}>
            Membangun antarmuka dan aplikasi yang menghubungkan manusia dengan teknologi —
            sambil mengarahkan pandangan ke bintang.
            Tujuan akhir:{" "}
            <strong style={{ color:"#FF6B35" }}>NASA</strong>.
          </p>

          {/* CTAs */}
          <div className="fade-up fade-up-4" style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            <button className="btn-primary" onClick={() => scrollTo("projects")}>
              [ VIEW MISSIONS ]
            </button>
            <button className="btn-outline-cyan" onClick={() => scrollTo("contact")}>
              [ ESTABLISH LINK ]
            </button>
          </div>

          {/* stats */}
          <div className="fade-up fade-up-5" style={{ display:"flex", gap:44, marginTop:56, flexWrap:"wrap" }}>
            {[
              ["3+",  "YEARS EXP"],
              ["12+", "PROJECTS"],
              ["∞",   "CURIOSITY"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-orbitron" style={{ fontSize:30, fontWeight:900, color:"#FF6B35", lineHeight:1 }}>{n}</p>
                <p className="font-mono" style={{ fontSize:9, color:"#6a6a8a", letterSpacing:3, marginTop:5 }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
