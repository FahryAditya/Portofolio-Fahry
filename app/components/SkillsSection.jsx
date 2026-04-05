"use client";
import { useEffect, useRef, useState } from "react";

function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

function SkillBar({ label, value, color, triggered }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    if (triggered) {
      const t = setTimeout(() => setW(value), 250);
      return () => clearTimeout(t);
    }
  }, [triggered, value]);

  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
        <span className="font-mono" style={{ fontSize:11, color:"#aab", letterSpacing:1 }}>{label}</span>
        <span className="font-mono" style={{ fontSize:10, color }}>{value}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{ width:`${w}%`, background:`linear-gradient(90deg,${color},${color}88)`, boxShadow:`0 0 8px ${color}55` }}
        />
      </div>
    </div>
  );
}

function SkillGroup({ group, color, items, triggered }) {
  return (
    <article
      className="glass-card"
      aria-label={`${group} skills`}
      style={{ padding:28, position:"relative", overflow:"hidden" }}
    >
      <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:color }} />
      <p className="font-mono" style={{ fontSize:10, color, letterSpacing:3, marginBottom:24 }}>{group}</p>
      {items.map(([lbl, v]) => (
        <SkillBar key={lbl} label={lbl} value={v} color={color} triggered={triggered} />
      ))}
    </article>
  );
}

const SKILLS = [
  {
    group: "FRONTEND",
    color: "#FF6B35",
    items: [
      ["React / Next.js", 90],
      ["TypeScript",       82],
      ["Tailwind CSS",     88],
      ["Vue.js",           70],
    ],
  },
  {
    group: "BACKEND",
    color: "#00D4FF",
    items: [
      ["Node.js / Express", 80],
      ["Laravel / PHP",     75],
      ["PostgreSQL",         72],
      ["REST API Design",   86],
    ],
  },
  {
    group: "MOBILE",
    color: "#a78bfa",
    items: [
      ["React Native", 78],
      ["Flutter",       65],
      ["Expo",          76],
      ["Firebase",      70],
    ],
  },
];

const TOOLS = [
  "Git & GitHub", "Docker", "Figma", "VS Code",
  "Vercel", "Supabase", "AWS S3", "Postman",
  "Telescope 🔭", "NASA Open APIs", "Three.js", "Framer Motion",
];

export default function SkillsSection() {
  const [ref, vis] = useReveal(0.12);

  return (
    <section
      id="skills"
      ref={ref}
      aria-label="Skills and technologies"
      className={`reveal${vis ? " visible" : ""}`}
      style={{ padding:"110px 28px", background:"rgba(0,0,0,0.15)", position:"relative", zIndex:1 }}
    >
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        {/* header */}
        <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:16 }}>
          <span className="section-tag">SYS-03</span>
          <div style={{ flex:1, height:1, background:"rgba(255,107,53,0.1)" }} />
          <span className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:2 }}>SKILLS</span>
        </div>
        <p className="font-mono" style={{ fontSize:11, color:"#FF6B35", letterSpacing:4, marginBottom:8 }}>[ MISSION EQUIPMENT ]</p>
        <h2 className="font-orbitron" style={{ fontSize:"clamp(22px,4vw,40px)", fontWeight:700, color:"#E8E8F0", letterSpacing:3, marginBottom:48 }}>
          TECH ARSENAL
        </h2>

        {/* skill groups */}
        <div
          className="grid-skills"
          style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:22, marginBottom:40 }}
        >
          {SKILLS.map((s) => <SkillGroup key={s.group} {...s} triggered={vis} />)}
        </div>

        {/* tool pills */}
        <div>
          <p className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:3, marginBottom:16 }}>// ADDITIONAL TOOLS &amp; INTERESTS</p>
          <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
            {TOOLS.map((t) => (
              <span
                key={t}
                className="font-mono"
                style={{
                  fontSize:11, padding:"5px 14px",
                  background:"rgba(255,107,53,0.04)",
                  border:"1px solid rgba(255,107,53,0.12)",
                  borderRadius:2, color:"#9a9ab5",
                  letterSpacing:1,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
