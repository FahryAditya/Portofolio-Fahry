"use client";
import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { id: "hero",      label: "Home" },
  { id: "about",     label: "About" },
  { id: "skills",    label: "Skills" },
  { id: "projects",  label: "Projects" },
  { id: "community", label: "Community" },
  { id: "contact",   label: "Contact" },
];

function MissionClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const n   = new Date();
      const pad = (v) => String(v).padStart(2, "0");
      setTime(`${pad(n.getUTCHours())}:${pad(n.getUTCMinutes())}:${pad(n.getUTCSeconds())} UTC`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="font-mono" style={{ color: "#00D4FF", fontSize: 11, letterSpacing: 2 }}>
      MET: {time}
    </span>
  );
}

export default function Navbar() {
  const [active,    setActive]    = useState("hero");
  const [scrolled,  setScrolled]  = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id);
        if (el) {
          const { top, bottom } = el.getBoundingClientRect();
          if (top <= 100 && bottom > 100) { setActive(id); break; }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      role="banner"
      style={{
        position:      "fixed",
        top:           0,
        left:          0,
        right:         0,
        zIndex:        100,
        background:    scrolled ? "rgba(5,5,15,0.95)" : "rgba(5,5,15,0.7)",
        backdropFilter:"blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom:  "1px solid rgba(255,107,53,0.1)",
        transition:    "background 0.3s",
      }}
    >
      <nav
        aria-label="Primary navigation"
        style={{
          maxWidth:   1100,
          margin:     "0 auto",
          padding:    "0 28px",
          display:    "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height:     60,
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("hero")}
          aria-label="Back to top"
          style={{
            background: "none",
            border:     "none",
            cursor:     "pointer",
            padding:    0,
          }}
        >
          <span className="font-orbitron" style={{ fontSize: 15, fontWeight: 700, letterSpacing: 3, color: "#FF6B35" }}>
            FA<span style={{ color: "#00D4FF" }}>.</span>DEV
          </span>
        </button>

        {/* Desktop nav */}
        <ul
          className="nav-items"
          role="list"
          style={{ display: "flex", gap: 2, listStyle: "none", margin: 0, padding: 0 }}
        >
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                aria-current={active === id ? "page" : undefined}
                className={`nav-link${active === id ? " active" : ""}`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Clock */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <MissionClock />
          {/* Mobile toggle */}
          <button
            className="nav-mobile-toggle"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display:        "none",
              background:     "none",
              border:         "1px solid rgba(255,107,53,0.3)",
              borderRadius:   2,
              padding:        "6px 10px",
              cursor:         "pointer",
              flexDirection:  "column",
              gap:            4,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ display: "block", width: 18, height: 1.5, background: "#FF6B35" }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          style={{
            background:  "rgba(5,5,15,0.98)",
            borderTop:   "1px solid rgba(255,107,53,0.1)",
            padding:     "16px 28px 24px",
          }}
        >
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="nav-link"
              style={{ display: "block", width: "100%", textAlign: "left", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
