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

const CHANNELS = [
  { ico:"📧", label:"EMAIL",     val:"@fahryadityasetiawann@gmail.com",   href:"fahryadityasetiawann@gmail.com",      color:"#FF6B35" },
  { ico:"🐙", label:"GITHUB",    val:"@𝐇𝐚𝐫𝐮𝐱𝐚",                            href:"https://github.com/FahryAditya",      color:"#a78bfa" },
  { ico:"📸", label:"INSTAGRAM", val:"@Artemis Lunar",                         href:"https://www.instagram.com/stellarmission1?igsh=MW92MDFxNGdtM3d5ag==",     color:"#FF6B35" },
];

function TerminalForm() {
  const [fields, setFields] = useState({ name:"", email:"", message:"" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const set = (k) => (e) => setFields((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fields.name || !fields.email || !fields.message) return;
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1400)); // simulate API
    setStatus("sent");
  };

  if (status === "sent") return (
    <div style={{ textAlign:"center", padding:"36px 0" }}>
      <div style={{ fontSize:44, marginBottom:16 }}>✅</div>
      <p className="font-mono" style={{ fontSize:13, color:"#00ff64", marginBottom:8, letterSpacing:2 }}>TRANSMISSION SENT</p>
      <p className="font-mono" style={{ fontSize:10, color:"#6a6a8a" }}>MESSAGE RECEIVED BY GROUND CONTROL</p>
      <button
        onClick={() => { setStatus("idle"); setFields({ name:"", email:"", message:"" }); }}
        className="font-mono"
        style={{ marginTop:24, fontSize:10, color:"#FF6B35", background:"none", border:"1px solid rgba(255,107,53,0.3)", borderRadius:2, padding:"8px 18px", cursor:"pointer", letterSpacing:2 }}
      >
        SEND ANOTHER
      </button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* prompt */}
      <p className="font-mono" style={{ fontSize:11, color:"#6a6a8a", marginBottom:20 }}>
        <span style={{color:"#FF6B35"}}>fahry@mission-control</span>
        <span style={{color:"#00D4FF"}}>:~</span>
        <span style={{color:"#E8E8F0"}}>$ send_message --to=fahry</span>
        <span className="animate-type-cursor" style={{color:"#FF6B35"}}>▌</span>
      </p>

      {/* name */}
      <div style={{ marginBottom:4 }}>
        <label htmlFor="contact-name" className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:2, display:"block", marginBottom:2 }}>
          <span style={{color:"#FF6B35"}}>›</span>{" "}
          <span style={{color:"#00D4FF"}}>--name</span>
        </label>
        <input
          id="contact-name"
          type="text"
          className="terminal-input"
          placeholder="Nama kamu..."
          value={fields.name}
          onChange={set("name")}
          required
          autoComplete="name"
          style={{ marginBottom:18 }}
        />
      </div>

      {/* email */}
      <div style={{ marginBottom:4 }}>
        <label htmlFor="contact-email" className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:2, display:"block", marginBottom:2 }}>
          <span style={{color:"#FF6B35"}}>›</span>{" "}
          <span style={{color:"#00D4FF"}}>--email</span>
        </label>
        <input
          id="contact-email"
          type="email"
          className="terminal-input"
          placeholder="email@domain.com"
          value={fields.email}
          onChange={set("email")}
          required
          autoComplete="email"
          style={{ marginBottom:18 }}
        />
      </div>

      {/* message */}
      <div style={{ marginBottom:24 }}>
        <label htmlFor="contact-message" className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:2, display:"block", marginBottom:2 }}>
          <span style={{color:"#FF6B35"}}>›</span>{" "}
          <span style={{color:"#00D4FF"}}>--message</span>
        </label>
        <textarea
          id="contact-message"
          className="terminal-input"
          placeholder="Tulis pesanmu di sini..."
          value={fields.message}
          onChange={set("message")}
          rows={4}
          required
          style={{ resize:"none", display:"block", lineHeight:1.6 }}
        />
      </div>

      <button
        type="submit"
        className="btn-primary"
        disabled={status === "sending"}
        style={{ width:"100%", opacity: status==="sending"?0.7:1 }}
      >
        {status === "sending" ? "[ TRANSMITTING... ]" : "[ SEND TRANSMISSION ]"}
      </button>
    </form>
  );
}

export default function ContactSection() {
  const [ref, vis] = useReveal();

  return (
    <section
      id="contact"
      ref={ref}
      aria-label="Contact Fahry Aditya"
      className={`reveal${vis ? " visible" : ""}`}
      style={{ padding:"110px 28px 80px", position:"relative", zIndex:1 }}
    >
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        {/* header */}
        <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:16 }}>
          <span className="section-tag">SYS-06</span>
          <div style={{ flex:1, height:1, background:"rgba(255,107,53,0.1)" }} />
          <span className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:2 }}>CONTACT</span>
        </div>
        <p className="font-mono" style={{ fontSize:11, color:"#FF6B35", letterSpacing:4, marginBottom:8 }}>[ GROUND CONTROL ]</p>
        <h2 className="font-orbitron" style={{ fontSize:"clamp(22px,4vw,40px)", fontWeight:700, color:"#E8E8F0", letterSpacing:3, marginBottom:52 }}>
          ESTABLISH<br />
          <span style={{ color:"#FF6B35" }}>CONNECTION</span>
        </h2>

        <div
          className="grid-contact"
          style={{ display:"grid", gridTemplateColumns:"1.2fr 1fr", gap:48 }}
        >
          {/* Terminal form */}
          <div className="glass-card" style={{ padding:32, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:"linear-gradient(90deg,#FF6B35,#00D4FF,#a78bfa)" }} />
            <TerminalForm />
          </div>

          {/* Channels */}
          <div>
            <p className="font-mono" style={{ fontSize:10, color:"#6a6a8a", letterSpacing:3, marginBottom:16 }}>[ FREQUENCY CHANNELS ]</p>

            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:24 }}>
              {CHANNELS.map(({ ico, label, val, href, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={`${label}: ${val}`}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{ textDecoration:"none" }}
                >
                  <div
                    style={{ display:"flex", gap:14, alignItems:"center", padding:"16px 20px", background:"rgba(13,13,34,0.7)", border:"1px solid rgba(255,107,53,0.08)", borderRadius:3, transition:"all 0.22s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor=`${color}35`; e.currentTarget.style.transform="translateX(5px)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor="rgba(255,107,53,0.08)"; e.currentTarget.style.transform="translateX(0)"; }}
                  >
                    <span style={{ fontSize:18 }}>{ico}</span>
                    <div>
                      <p className="font-mono" style={{ fontSize:9, color:"#6a6a8a", letterSpacing:2 }}>{label}</p>
                      <p style={{ fontSize:13, color, marginTop:2 }}>{val}</p>
                    </div>
                    <span style={{ marginLeft:"auto", color:"#6a6a8a", fontSize:14 }}>→</span>
                  </div>
                </a>
              ))}
            </div>

            {/* NASA dream card */}
            <div style={{ padding:"22px 24px", background:"rgba(255,107,53,0.04)", border:"1px solid rgba(255,107,53,0.18)", borderRadius:3, textAlign:"center" }}>
              <div className="animate-float" style={{ fontSize:30, marginBottom:10 }}>🚀</div>
              <p className="font-orbitron" style={{ fontSize:11, color:"#FF6B35", letterSpacing:3, marginBottom:7 }}>DREAM DESTINATION</p>
              <p className="font-orbitron" style={{ fontSize:22, fontWeight:700, color:"#E8E8F0", marginBottom:4 }}>NASA</p>
              <p className="font-mono" style={{ fontSize:9, color:"#6a6a8a" }}>National Aeronautics and Space Administration</p>
            </div>

            {/* availability */}
            <div style={{ marginTop:16, padding:"14px 18px", background:"rgba(0,255,100,0.03)", border:"1px solid rgba(0,255,100,0.12)", borderRadius:3, display:"flex", alignItems:"center", gap:10 }}>
              <span className="animate-blink" style={{ display:"inline-block", width:7, height:7, borderRadius:"50%", background:"#00ff64", boxShadow:"0 0 8px #00ff64", flexShrink:0 }} />
              <p className="font-mono" style={{ fontSize:10, color:"#00ff64", letterSpacing:1.5 }}>AVAILABLE FOR FREELANCE &amp; COLLABORATION</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
