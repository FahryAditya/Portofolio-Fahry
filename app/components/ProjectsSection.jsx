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

const PROJECTS = [
  {
    code:  "MSN-001",
    name:  "StarMap App",
    status:"COMPLETED",
    year:  "2024",
    desc:  "Aplikasi pemetaan bintang real-time menggunakan device gyroscope dan NASA Star Catalog API. Tersedia di Android & iOS.",
    stack: ["React Native","Expo","NASA API","TypeScript"],
    color: "#FF6B35",
    link:  "#",
  },
  {
    code:  "MSN-002",
    name:  "AstroLog Dashboard",
    status:"IN PROGRESS",
    year:  "2025",
    desc:  "Web dashboard untuk pencatatan dan analisis observasi astronomi personal dengan visualisasi data interaktif.",
    stack: ["Next.js","PostgreSQL","Chart.js","Prisma"],
    color: "#00D4FF",
    link:  "#",
  },
  {
    code:  "MSN-003",
    name:  "LunarWatch",
    status:"COMPLETED",
    year:  "2024",
    desc:  "Platform tracking fase bulan, gerhana, dan fenomena langit dengan notifikasi push dan widget home screen.",
    stack: ["React","Node.js","Tailwind","FCM"],
    color: "#a78bfa",
    link:  "#",
  },
  {
    code:  "MSN-004",
    name:  "SpaceNews Feed",
    status:"COMPLETED",
    year:  "2023",
    desc:  "Aggregator berita luar angkasa dari NASA, ESA, dan SpaceX dengan filter topik dan mode offline via PWA.",
    stack: ["Next.js","REST API","TypeScript","PWA"],
    color: "#FF6B35",
    link:  "#",
  },
  {
    code:  "MSN-005",
    name:  "OrbitCalc",
    status:"IN PROGRESS",
    year:  "2025",
    desc:  "Kalkulator orbital interaktif untuk simulasi lintasan satelit dan benda langit dengan render 3D berbasis Three.js.",
    stack: ["React","Three.js","Python","FastAPI"],
    color: "#00D4FF",
    link:  "#",
  },
  {
    code:  "MSN-006",
    name:  "Project HELIOS",
    status:"CLASSIFIED",
    year:  "20??",
    desc:  "AKSES DITOLAK — Data misi ini bersifat rahasia. Hubungi Ground Control untuk otorisasi.",
    stack: ["???"],
    color: "#6a6a8a",
    link:  null,
  },
];

const STATUS_CONFIG = {
  COMPLETED:   { label:"COMPLETED",   bg:"rgba(0,255,100,0.07)",   color:"#00ff64", border:"rgba(0,255,100,0.25)"   },
  "IN PROGRESS":{ label:"IN PROGRESS", bg:"rgba(0,212,255,0.07)",   color:"#00D4FF", border:"rgba(0,212,255,0.25)"   },
  CLASSIFIED:  { label:"CLASSIFIED",  bg:"rgba(106,106,138,0.08)", color:"#6a6a8a", border:"rgba(106,106,138,0.2)" },
};

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  const sc  = project.status === "CLASSIFIED";
  const cfg = STATUS_CONFIG[project.status];

  return (
    <article
      className={`glass-card project-card`}
      aria-label={`Project: ${project.name}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding:     26,
        position:    "relative",
        overflow:    "hidden",
        borderColor: hovered && !sc ? `${project.color}40` : "rgba(255,107,53,0.15)",
      }}
    >
      {/* top accent */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:project.color, opacity:0.75 }} />

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
        <div>
          <span className="font-mono" style={{ fontSize:9, color:"#6a6a8a" }}>{project.code}</span>
          <span className="font-mono" style={{ fontSize:9, color:"#444", marginLeft:10 }}>{project.year}</span>
        </div>
        <span
          className="font-mono"
          style={{ fontSize:9, padding:"3px 8px", borderRadius:2, background:cfg.bg, color:cfg.color, border:`1px solid ${cfg.border}` }}
        >
          {cfg.label}
        </span>
      </div>

      <h3 className="font-orbitron" style={{ fontSize:14, fontWeight:700, color:sc?"#4a4a6a":"#E8E8F0", marginBottom:10, letterSpacing:1 }}>
        {project.name}
      </h3>

      <p style={{ fontSize:12, color:sc?"#3a3a5a":"#7a7a9a", lineHeight:1.65, marginBottom:18 }}>
        {project.desc}
      </p>

      <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:sc||!project.link ? 0 : 18 }}>
        {project.stack.map((s) => (
          <span
            key={s}
            className="font-mono"
            style={{ fontSize:9, padding:"3px 8px", background:`${project.color}0e`, color:sc?"#3a3a5a":project.color, border:`1px solid ${project.color}20`, borderRadius:2 }}
          >
            {s}
          </span>
        ))}
      </div>

      {project.link && !sc && (
        <a
          href={project.link}
          className="font-mono"
          aria-label={`View ${project.name}`}
          style={{ fontSize:10, color:project.color, letterSpacing:2, textDecoration:"none", display:"block", marginTop:16 }}
        >
          VIEW PROJECT →
        </a>
      )}
    </article>
  );
}

export default function ProjectsSection() {
  const [ref, vis] = useReveal();
  const [filter, setFilter] = useState("ALL");

  const filtered = filter === "ALL"
    ? PROJECTS
    : PROJECTS.filter((p) => p.status === filter);

  const filters = ["ALL", "COMPLETED", "IN PROGRESS", "CLASSIFIED"];

  return (
    <section
      id="projects"
      ref={ref}
      aria-label="Projects"
      className={`reveal${vis ? " visible" : ""}`}
      style={{ padding:"110px 28px", position:"relative", zIndex:1 }}
    >
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        {/* header */}
        <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:16 }}>
          <span className="section-tag">SYS-04</span>
          <div style={{ flex:1, height:1, background:"rgba(255,107,53,0.1)" }} />
          <span className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:2 }}>PROJECTS</span>
        </div>
        <p className="font-mono" style={{ fontSize:11, color:"#FF6B35", letterSpacing:4, marginBottom:8 }}>[ MISSION LOG ]</p>
        <h2 className="font-orbitron" style={{ fontSize:"clamp(22px,4vw,40px)", fontWeight:700, color:"#E8E8F0", letterSpacing:3, marginBottom:32 }}>
          PROJECT ARCHIVES
        </h2>

        {/* filter tabs */}
        <div role="tablist" aria-label="Filter projects" style={{ display:"flex", gap:8, marginBottom:36, flexWrap:"wrap" }}>
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className="font-mono"
              style={{
                fontSize:10, letterSpacing:2, padding:"6px 14px",
                borderRadius:2, border:"1px solid",
                background: filter === f ? "rgba(255,107,53,0.12)" : "transparent",
                borderColor: filter === f ? "rgba(255,107,53,0.5)" : "rgba(255,255,255,0.08)",
                color: filter === f ? "#FF6B35" : "#6a6a8a",
                cursor:"pointer", transition:"all 0.2s",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* grid */}
        <div
          className="grid-projects"
          style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18 }}
        >
          {filtered.map((p) => <ProjectCard key={p.code} project={p} />)}
        </div>
      </div>
    </section>
  );
}
