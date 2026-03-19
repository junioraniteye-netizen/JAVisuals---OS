import { useState } from "react";
import DailyOS from "./DailyOS";
import BusinessOS from "./BusinessOS";

const FONT_URL = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Mono:wght@300;400;500&display=swap";
const CORRECT_PIN = "1312";

const T = {
  bg: "#08090C", s1: "#0D0F15", s2: "#121419", s3: "#181B22",
  border: "#1E2230", borderHi: "#2A2E40",
  text: "#E4DFD4", muted: "#6A6778", faint: "#2A2D3A",
  gold: "#C8A96A", blue: "#4A8FD4", green: "#00C47A",
};

function PinScreen({ onUnlock }) {
  const [pin, setPin] = useState("");
  const [shake, setShake] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  function handleDigit(d) {
    const next = pin + d;
    setPin(next);
    if (next.length === 4) {
      if (next === CORRECT_PIN) { setUnlocked(true); setTimeout(() => onUnlock(), 400); }
      else { setShake(true); setTimeout(() => { setPin(""); setShake(false); }, 600); }
    }
  }

  const btn = { height: 68, borderRadius: 10, background: T.s1, border: `1px solid ${T.border}`, color: T.text, fontFamily: "'DM Mono',monospace", fontSize: 20, cursor: "pointer", transition: "all .1s", width: "100%" };

  return (
    <div style={{ background: T.bg, minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'DM Mono',monospace" }}>
      <link rel="stylesheet" href={FONT_URL} />
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}`}</style>
      <div style={{ marginBottom: 36, textAlign: "center" }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, color: T.gold, letterSpacing: ".04em", marginBottom: 6 }}>JAV</div>
        <div style={{ fontSize: 10, color: T.muted, letterSpacing: ".16em", textTransform: "uppercase" }}>Consulting OS</div>
      </div>
      <div style={{ display: "flex", gap: 14, marginBottom: 36, animation: shake ? "shake .4s ease" : "none" }}>
        {[0,1,2,3].map(i => <div key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: i < pin.length ? (unlocked ? T.green : T.gold) : "transparent", border: `2px solid ${i < pin.length ? (unlocked ? T.green : T.gold) : T.borderHi}`, transition: "all .15s" }} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 68px)", gap: 10 }}>
        {[1,2,3,4,5,6,7,8,9].map(n => <button key={n} onClick={() => handleDigit(String(n))} style={btn} onMouseOver={e => e.currentTarget.style.background=T.s3} onMouseOut={e => e.currentTarget.style.background=T.s1}>{n}</button>)}
        <div />
        <button onClick={() => handleDigit("0")} style={btn} onMouseOver={e => e.currentTarget.style.background=T.s3} onMouseOut={e => e.currentTarget.style.background=T.s1}>0</button>
        <button onClick={() => setPin(p => p.slice(0,-1))} style={{...btn, color: T.muted, fontSize: 16}} onMouseOver={e => e.currentTarget.style.background=T.s3} onMouseOut={e => e.currentTarget.style.background=T.s1}>⌫</button>
      </div>
    </div>
  );
}

function ModeSelector({ onSelect }) {
  const modes = [
    { id: "daily",    icon: "⚡", title: "Daily OS",     sub: "Akquise · Funnel · Journey · Templates", tag: "Tägliches Werkzeug", color: T.gold },
    { id: "business", icon: "🏢", title: "Business OS",  sub: "CRM · Projekte · Finanzen · Team",       tag: "Vollständiges OS",   color: T.blue },
  ];
  return (
    <div style={{ background: T.bg, minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'DM Mono',monospace", padding: "0 24px" }}>
      <link rel="stylesheet" href={FONT_URL} />
      <div style={{ marginBottom: 48, textAlign: "center" }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, color: T.gold, letterSpacing: ".04em", marginBottom: 8 }}>JAVisuals</div>
        <div style={{ fontSize: 10, color: T.muted, letterSpacing: ".16em", textTransform: "uppercase" }}>Was möchtest du öffnen?</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: "100%", maxWidth: 520 }}>
        {modes.map(m => (
          <div key={m.id} onClick={() => onSelect(m.id)} style={{ background: T.s1, border: `1px solid ${T.border}`, borderRadius: 14, padding: "32px 20px", cursor: "pointer", transition: "all .2s", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, textAlign: "center" }}
            onMouseOver={e => { e.currentTarget.style.borderColor = m.color+"60"; e.currentTarget.style.background = T.s2; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = T.s1; }}>
            <div style={{ fontSize: 30 }}>{m.icon}</div>
            <div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, color: T.text, marginBottom: 6 }}>{m.title}</div>
              <div style={{ fontSize: 11, color: T.muted, lineHeight: 1.6 }}>{m.sub}</div>
            </div>
            <div style={{ fontSize: 10, padding: "4px 12px", borderRadius: 20, marginTop: 4, background: m.color+"20", color: m.color, border: `0.5px solid ${m.color}40`, letterSpacing: ".06em" }}>{m.tag}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 36, fontSize: 10, color: T.muted, letterSpacing: ".08em" }}>JAVisuals Consulting · Hamburg</div>
    </div>
  );
}

export default function App() {
  const [pinOk, setPinOk] = useState(false);
  const [mode, setMode] = useState(null);

  if (!pinOk) return <PinScreen onUnlock={() => setPinOk(true)} />;
  if (!mode)  return <ModeSelector onSelect={setMode} />;
  if (mode === "daily")    return <DailyOS />;
  if (mode === "business") return <BusinessOS />;
  return null;
}
