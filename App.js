import { useState, useEffect } from "react";

const PHASES = [
  {
    id: "foundation",
    emoji: "🖤",
    label: "FOUNDATION",
    subtitle: "Lock in the legal",
    color: "#c084fc",
    glow: "rgba(192,132,252,0.35)",
    tasks: [
      { id: "t1", text: "Check USPTO trademark status", detail: "USPTO.gov → find your app → PAY the fee if active. First to file WINS.", urgent: true, link: "https://www.uspto.gov" },
      { id: "t2", text: "Get TIPS Certification", detail: "tipsglobal.org · ~$35–40 · 3–4 hrs online · valid 3 yrs nationwide", urgent: true, link: "https://www.tipsglobal.org" },
      { id: "t3", text: "File Tipsy Lotus LLC (NJ)", detail: "njportal.com · $125 filing fee · ~2–3 weeks processing", urgent: false, link: "https://www.njportal.com" },
      { id: "t4", text: "Get EIN Number", detail: "IRS.gov · FREE · 10 minutes online. Needed for banking + taxes.", urgent: false, link: "https://www.irs.gov/businesses/small-businesses-self-employed/apply-for-an-employer-identification-number-ein-online" },
      { id: "t5", text: "Open Business Bank Account", detail: "Bring LLC approval + EIN. Chase Business, Wells Fargo, or Relay (online, no fees).", urgent: false, link: null },
      { id: "t6", text: "NJ Sales Tax Certificate", detail: "NJ Division of Taxation · Free · Required for ticket + product sales.", urgent: false, link: "https://www.nj.gov/treasury/taxation" },
    ]
  },
  {
    id: "event",
    emoji: "🔥",
    label: "EVENT READY",
    subtitle: "Before you book anything",
    color: "#fb923c",
    glow: "rgba(251,146,60,0.35)",
    tasks: [
      { id: "t7", text: "Get Event Insurance", detail: "Markel / NEXT / Thimble · ~$50–150/event · Get this BEFORE any venue convos.", urgent: true, link: "https://www.thimble.com" },
      { id: "t8", text: "NJ ABC Permit Research", detail: "Option 1: Use venue's liquor license (easiest). Option 2: Special permit via nj.gov/oag/abc. Ask EVERY venue upfront.", urgent: false, link: "https://www.nj.gov/oag/abc" },
      { id: "t9", text: "Set Up Ticketing Platform", detail: "Eventbrite, Universe, or Luma · GA: $55–65 · VIP: $85–100", urgent: false, link: "https://www.eventbrite.com" },
      { id: "t10", text: "Source Venue", detail: "Needs: liquor license + min 40 cap. Ask the ABC question before signing anything.", urgent: false, link: null },
      { id: "t11", text: "Build Shopping Master List", detail: "Spirits · mixers · glassware · wristbands · shot glass keepsakes · table decor per vibe.", urgent: false, link: null },
    ]
  },
  {
    id: "launch",
    emoji: "🌸",
    label: "SOFT LAUNCH",
    subtitle: "Build the hype machine",
    color: "#f472b6",
    glow: "rgba(244,114,182,0.35)",
    tasks: [
      { id: "t12", text: "Influencer Outreach — Phase 1", detail: "5–10 micro-influencers · comp 2 tickets · content only, no $ yet. Ship the vibe first.", urgent: false, link: null },
      { id: "t13", text: "Social Media Tease Content", detail: "Villain Era aesthetic drops. Cryptic. No reveal yet — let the curiosity cook. 🖤", urgent: false, link: null },
      { id: "t14", text: "Friends & Family Proof Event", detail: "Phase 3: Full run of show. Document EVERYTHING. This is your content goldmine.", urgent: false, link: null },
      { id: "t15", text: "The Order Guide — outline draft", detail: "Cocktail education coloring book. Parallel build — doesn't need launch infrastructure.", urgent: false, link: null },
    ]
  },
  {
    id: "event_day",
    emoji: "👀",
    label: "EVENT DAY",
    subtitle: "Run of show locked",
    color: "#facc15",
    glow: "rgba(250,204,21,0.35)",
    tasks: [
      { id: "t16", text: "2 Days Before: Prep & print", detail: "Personality cards, challenge cards, scoring sheets, round instruction cards per table.", urgent: false, link: null },
      { id: "t17", text: "Day Before: Bar setup & batch", detail: "Batch what you can. Chill everything. Restock all supplies. Walk the venue.", urgent: false, link: null },
      { id: "t18", text: "4 Hours Before: Table setup", detail: "Wristbands, shot glasses, coloring pages, personality cards, vibe decor per table.", urgent: false, link: null },
      { id: "t19", text: "1 Hour Before: Final check", detail: "Music queue loaded, mic check done, bartenders briefed, scoring system confirmed.", urgent: false, link: null },
      { id: "t20", text: "Post-Event: Debrief & document", detail: "Review content, scoring, guest feedback. Note every single thing to improve.", urgent: false, link: null },
    ]
  }
];

const VIBES = [
  { name: "The Soft Life", emoji: "🌸", color: "#f472b6", spirits: "Vodka + Prosecco", energy: "Soft, luxe, unbothered", drinks: "Butterfly Effect · Cloud Nine" },
  { name: "Savage", emoji: "🔥", color: "#fb923c", spirits: "Tequila + Rum", energy: "Bold, chaotic, unfiltered", drinks: "The Audacity · Plot Twist" },
  { name: "Villain Era", emoji: "🖤", color: "#c084fc", spirits: "Hennessy + Soju", energy: "Dark, dramatic, iconic", drinks: "Sweet Revenge · Final Form" },
  { name: "The On Sights", emoji: "👀", color: "#facc15", spirits: "4 light + 3 dark spirits", energy: "Wild card, power plays, chaos", drinks: "The Setup · Kicking The Bucket" },
];

const ROUNDS = [
  { r: "Round 1", name: "Sip or Know It", desc: "Drink trivia + vibe advantage cards", emoji: "🧠", color: "#f472b6" },
  { r: "Round 2", name: "One Shot One Cup", desc: "Speed shot + blind build challenge", emoji: "⚡", color: "#fb923c" },
  { r: "Round 3", name: "Who's Got It", desc: "Scavenger hunt relay race", emoji: "🏃", color: "#c084fc" },
  { r: "Round 4", name: "The Vibe Council", desc: "30-sec vibe rep · snack break first · champion crowned", emoji: "👑", color: "#facc15" },
];

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

const STORAGE_KEY = "tipsylotus_tasks_v1";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    const defaults = {};
    PHASES.forEach(p => p.tasks.forEach(t => { defaults[t.id] = false; }));
    return defaults;
  });

  const [activePhase, setActivePhase] = useState("foundation");
  const [confetti, setConfetti] = useState([]);
  const [view, setView] = useState("board");
  const [justChecked, setJustChecked] = useState(null);

  // Persist to localStorage on every change
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); } catch (e) {}
  }, [tasks]);

  const toggle = (id) => {
    setTasks(prev => {
      const next = { ...prev, [id]: !prev[id] };
      if (!prev[id]) {
        spawnConfetti();
        setJustChecked(id);
        setTimeout(() => setJustChecked(null), 1000);
      }
      return next;
    });
  };

  const spawnConfetti = () => {
    const colors = ["#f472b6", "#c084fc", "#fb923c", "#facc15", "#34d399", "#ffffff"];
    const pieces = Array.from({ length: 22 }, (_, i) => ({
      id: Date.now() + i,
      x: 35 + Math.random() * 30,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 5 + Math.random() * 9,
      tx: (Math.random() - 0.5) * 240,
      ty: -(80 + Math.random() * 140),
      rot: Math.random() * 720,
    }));
    setConfetti(pieces);
    setTimeout(() => setConfetti([]), 1400);
  };

  const totalTasks = PHASES.reduce((a, p) => a + p.tasks.length, 0);
  const doneTasks = Object.values(tasks).filter(Boolean).length;
  const pct = Math.round((doneTasks / totalTasks) * 100);
  const currentPhase = PHASES.find(p => p.id === activePhase);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'DM Sans', sans-serif",
      color: "#f0e6ff",
      position: "relative",
      overflowX: "hidden",
    }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #0a0a0f; }

        @keyframes confettiFloat {
          0%   { opacity: 1; transform: translate(0, 0) rotate(0deg) scale(1); }
          100% { opacity: 0; transform: translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(0.5); }
        }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes checkPop {
          0%   { transform: scale(1); }
          50%  { transform: scale(1.12); }
          100% { transform: scale(1); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .task-row {
          transition: background 0.18s ease, transform 0.15s ease, border-color 0.18s ease;
          cursor: pointer;
        }
        .task-row:hover { transform: translateX(4px); }
        .task-row:active { transform: scale(0.99); }

        .phase-pill {
          transition: all 0.18s ease;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        .phase-pill:hover { transform: translateY(-2px); }
        .phase-pill:active { transform: scale(0.97); }

        .view-btn {
          transition: all 0.18s ease;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        .view-btn:active { transform: scale(0.96); }

        .progress-bar {
          background: linear-gradient(90deg, #c084fc, #f472b6, #fb923c, #facc15);
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
        }

        /* Mobile touch targets */
        @media (max-width: 600px) {
          .task-row { padding: 16px 14px !important; }
          .phase-pill { padding: 10px 14px !important; }
        }
      `}</style>

      {/* Ambient background blobs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-15%", left: "-8%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(192,132,252,0.13) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "0%", right: "-8%", width: 450, height: 450, borderRadius: "50%", background: "radial-gradient(circle, rgba(251,146,60,0.1) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", top: "45%", left: "25%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(244,114,182,0.07) 0%, transparent 70%)" }} />
      </div>

      {/* Confetti layer */}
      {confetti.map(c => (
        <div key={c.id} style={{
          position: "fixed", bottom: "35%", left: `${c.x}%`,
          width: c.size, height: c.size,
          background: c.color, borderRadius: Math.random() > 0.5 ? "50%" : 2,
          zIndex: 9999, pointerEvents: "none",
          animation: "confettiFloat 1.4s ease-out forwards",
          "--tx": `${c.tx}px`, "--ty": `${c.ty}px`, "--rot": `${c.rot}deg`,
        }} />
      ))}

      <div style={{ position: "relative", zIndex: 1, maxWidth: 860, margin: "0 auto", padding: "28px 16px 80px" }}>

        {/* ── Header ── */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 11, letterSpacing: 5, color: "#c084fc", textTransform: "uppercase", marginBottom: 6 }}>
            Tipsy Lotus presents
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(30px, 8vw, 44px)",
            fontWeight: 800, margin: 0, letterSpacing: 2,
            background: "linear-gradient(135deg, #f472b6 0%, #c084fc 45%, #fb923c 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            POUR DECISIONS
          </h1>
          <div style={{ fontSize: 11, color: "#4a3f5c", marginTop: 6, letterSpacing: 4, textTransform: "uppercase" }}>
            Command Center · by Koko Hill
          </div>
        </div>

        {/* ── Progress ── */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 99, height: 8, overflow: "hidden", marginBottom: 8 }}>
            <div className="progress-bar" style={{
              height: "100%", borderRadius: 99,
              width: `${pct}%`, transition: "width 0.6s cubic-bezier(.4,0,.2,1)",
              boxShadow: "0 0 14px rgba(192,132,252,0.7)",
            }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#5a4f6c" }}>
            <span>{doneTasks} of {totalTasks} complete</span>
            <span style={{ color: pct === 100 ? "#34d399" : "#c084fc", fontWeight: 600 }}>
              {pct}% {pct === 100 ? "🏆 DONE THAT" : pct >= 50 ? "👑 halfway" : "🌸 building"}
            </span>
          </div>
        </div>

        {/* ── View Toggle ── */}
        <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
          {[
            { key: "board", label: "📋 Tasks" },
            { key: "vibes", label: "🎭 Vibes" },
          ].map(({ key, label }) => (
            <button key={key} className="view-btn" onClick={() => setView(key)} style={{
              padding: "9px 20px", borderRadius: 99, border: "none",
              background: view === key ? "rgba(192,132,252,0.22)" : "rgba(255,255,255,0.05)",
              color: view === key ? "#c084fc" : "#5a4f6c",
              fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase",
              outline: view === key ? "1.5px solid rgba(192,132,252,0.4)" : "none",
            }}>{label}</button>
          ))}
        </div>

        {/* ══════════════ TASKS VIEW ══════════════ */}
        {view === "board" && (
          <>
            {/* Phase tabs */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
              {PHASES.map(p => {
                const done = p.tasks.filter(t => tasks[t.id]).length;
                const isActive = activePhase === p.id;
                const allDone = done === p.tasks.length;
                return (
                  <button key={p.id} className="phase-pill" onClick={() => setActivePhase(p.id)} style={{
                    padding: "10px 16px", borderRadius: 12,
                    border: `1.5px solid ${isActive ? p.color : "rgba(255,255,255,0.08)"}`,
                    background: isActive ? `rgba(${hexToRgb(p.color)},0.14)` : "rgba(255,255,255,0.03)",
                    color: isActive ? p.color : "#5a4f6c",
                    fontWeight: 600, fontSize: 13,
                    display: "flex", alignItems: "center", gap: 8,
                    boxShadow: isActive ? `0 0 20px ${p.glow}` : "none",
                    outline: "none",
                  }}>
                    <span>{p.emoji}</span>
                    <span style={{ letterSpacing: 0.5 }}>{p.label}</span>
                    <span style={{
                      background: allDone ? p.color : "rgba(255,255,255,0.08)",
                      color: allDone ? "#000" : "#5a4f6c",
                      borderRadius: 99, padding: "2px 8px", fontSize: 11, fontWeight: 700,
                      transition: "all 0.3s",
                    }}>{done}/{p.tasks.length}</span>
                  </button>
                );
              })}
            </div>

            {/* Phase task card */}
            {currentPhase && (
              <div key={currentPhase.id} style={{
                background: "rgba(255,255,255,0.025)",
                border: `1px solid rgba(${hexToRgb(currentPhase.color)},0.2)`,
                borderRadius: 20, padding: "22px 20px",
                animation: "fadeSlide 0.25s ease",
                boxShadow: `0 8px 50px ${currentPhase.glow}`,
              }}>
                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 11, letterSpacing: 3, color: currentPhase.color, textTransform: "uppercase", marginBottom: 4 }}>
                    {currentPhase.subtitle}
                  </div>
                  <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#f0e6ff", fontFamily: "'Playfair Display', serif" }}>
                    {currentPhase.emoji} {currentPhase.label}
                  </h2>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {currentPhase.tasks.map((task, i) => {
                    const done = tasks[task.id];
                    const isPopping = justChecked === task.id;
                    return (
                      <div key={task.id} className="task-row" onClick={() => toggle(task.id)} style={{
                        display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 16px",
                        borderRadius: 14,
                        background: done ? "rgba(52,211,153,0.06)" : "rgba(255,255,255,0.03)",
                        border: `1px solid ${done ? "rgba(52,211,153,0.18)" : "rgba(255,255,255,0.06)"}`,
                        animation: `fadeSlide ${0.18 + i * 0.04}s ease both`,
                      }}>
                        {/* Checkbox */}
                        <div style={{
                          width: 24, height: 24, borderRadius: 7, flexShrink: 0, marginTop: 1,
                          background: done ? currentPhase.color : "transparent",
                          border: `2px solid ${done ? currentPhase.color : "rgba(255,255,255,0.18)"}`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "all 0.25s cubic-bezier(.4,0,.2,1)",
                          boxShadow: done ? `0 0 14px ${currentPhase.glow}` : "none",
                          animation: isPopping ? "checkPop 0.4s ease" : "none",
                        }}>
                          {done && <span style={{ color: "#000", fontSize: 14, fontWeight: 900, lineHeight: 1 }}>✓</span>}
                        </div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                            <span style={{
                              fontSize: 15, fontWeight: 600,
                              color: done ? "#4a3f5c" : "#f0e6ff",
                              textDecoration: done ? "line-through" : "none",
                              transition: "all 0.25s",
                            }}>
                              {task.text}
                            </span>
                            {task.urgent && !done && (
                              <span style={{
                                fontSize: 9, fontWeight: 800, letterSpacing: 2,
                                color: "#fb923c", background: "rgba(251,146,60,0.15)",
                                borderRadius: 99, padding: "3px 9px", textTransform: "uppercase",
                                border: "1px solid rgba(251,146,60,0.3)",
                              }}>NOW</span>
                            )}
                          </div>
                          <div style={{ fontSize: 13, color: "#6a5f7c", lineHeight: 1.55 }}>
                            {task.detail}
                          </div>
                          {task.link && !done && (
                            <a href={task.link} target="_blank" rel="noreferrer"
                              onClick={e => e.stopPropagation()}
                              style={{
                                fontSize: 12, color: currentPhase.color, marginTop: 6,
                                display: "inline-block", textDecoration: "none", opacity: 0.75,
                                borderBottom: `1px solid rgba(${hexToRgb(currentPhase.color)},0.3)`,
                              }}>
                              → {task.link.replace("https://www.", "").replace("https://", "")}
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Reset hint */}
            {doneTasks > 0 && (
              <div style={{ textAlign: "center", marginTop: 20 }}>
                <button onClick={() => {
                  if (window.confirm("Reset all checkmarks?")) {
                    const reset = {};
                    PHASES.forEach(p => p.tasks.forEach(t => { reset[t.id] = false; }));
                    setTasks(reset);
                  }
                }} style={{
                  background: "none", border: "none", color: "#3a2f4a",
                  fontSize: 12, cursor: "pointer", letterSpacing: 1,
                }}>reset progress</button>
              </div>
            )}
          </>
        )}

        {/* ══════════════ VIBES VIEW ══════════════ */}
        {view === "vibes" && (
          <div style={{ animation: "fadeSlide 0.25s ease" }}>

            {/* Tagline */}
            <div style={{
              background: "rgba(255,255,255,0.03)",
              border: "1.5px solid rgba(192,132,252,0.2)",
              borderRadius: 20, padding: "24px 28px", textAlign: "center", marginBottom: 20,
            }}>
              <div style={{ fontSize: 10, letterSpacing: 4, color: "#4a3f5c", textTransform: "uppercase", marginBottom: 10 }}>The Tagline</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 4vw, 20px)", fontStyle: "italic", color: "#c084fc", fontWeight: 500, lineHeight: 1.5 }}>
                "Pick your vibe. Sip your truth.<br />Color outside the lines."
              </div>
            </div>

            {/* Vibe cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 14, marginBottom: 24 }}>
              {VIBES.map((v, i) => (
                <div key={v.name} style={{
                  background: "rgba(255,255,255,0.03)",
                  border: `1.5px solid rgba(${hexToRgb(v.color)},0.28)`,
                  borderRadius: 20, padding: "22px 18px", textAlign: "center",
                  boxShadow: `0 4px 30px rgba(${hexToRgb(v.color)},0.12)`,
                  animation: `fadeSlide ${0.15 + i * 0.07}s ease`,
                }}>
                  <div style={{ fontSize: 34, marginBottom: 10 }}>{v.emoji}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: v.color, marginBottom: 5, letterSpacing: 0.3 }}>{v.name}</div>
                  <div style={{ fontSize: 12, color: "#8a7a9c", marginBottom: 6 }}>{v.spirits}</div>
                  <div style={{ fontSize: 11, color: "#5a4f6c", fontStyle: "italic", marginBottom: 8 }}>{v.energy}</div>
                  <div style={{ fontSize: 11, color: "#4a3f5c", borderTop: `1px solid rgba(${hexToRgb(v.color)},0.15)`, paddingTop: 8 }}>{v.drinks}</div>
                </div>
              ))}
            </div>

            {/* Rounds */}
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 10, letterSpacing: 4, color: "#4a3f5c", textTransform: "uppercase", marginBottom: 14 }}>The 4 Rounds</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {ROUNDS.map((rd, i) => (
                  <div key={rd.r} style={{
                    background: "rgba(255,255,255,0.03)",
                    borderLeft: `3px solid ${rd.color}`,
                    borderRadius: 14, padding: "14px 18px",
                    display: "flex", alignItems: "center", gap: 14,
                    animation: `fadeSlide ${0.15 + i * 0.06}s ease`,
                  }}>
                    <div style={{ fontSize: 26, flexShrink: 0 }}>{rd.emoji}</div>
                    <div>
                      <div style={{ fontSize: 10, letterSpacing: 2, color: rd.color, textTransform: "uppercase", marginBottom: 3 }}>{rd.r}</div>
                      <div style={{ fontWeight: 700, color: "#f0e6ff", fontSize: 15, marginBottom: 3 }}>{rd.name}</div>
                      <div style={{ fontSize: 12, color: "#6a5f7c" }}>{rd.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prizes reminder */}
            <div style={{
              marginTop: 20, background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(250,204,21,0.2)", borderRadius: 16, padding: "16px 20px",
            }}>
              <div style={{ fontSize: 10, letterSpacing: 3, color: "#facc15", textTransform: "uppercase", marginBottom: 8 }}>🏆 Prizes & Takeaways</div>
              <div style={{ fontSize: 13, color: "#6a5f7c", lineHeight: 1.7 }}>
                <span style={{ color: "#facc15" }}>Champion:</span> Glassware set + gift bag 🏆<br />
                <span style={{ color: "#c084fc" }}>All guests:</span> Wristband + shot glass keepsake 🌸
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: 50, fontSize: 11, color: "#2a1f3a", letterSpacing: 3, textTransform: "uppercase" }}>
          Tipsy Lotus · Koko Hill · Spring 2026
        </div>
      </div>
    </div>
  );
}
