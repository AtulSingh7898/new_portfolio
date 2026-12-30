import React from "react";

/* ---------- Content ---------- */
const ITEMS = [
  { title: "Response", text: "Manage incidents from start to finish" },
  { title: "On-call", text: "Bring the right experts together" },
  { title: "AI SRE", text: "Fix incidents faster with AI-powered support" },
  { title: "Status Pages", text: "Keep users informed in real time" },
];

/* Desktop card positions (percent of a 1000 x 480 canvas) */
const POS = [
  { left: 0, top: 2.71 },
  { left: 30.5, top: 2.71 },
  { left: 0, top: 61.04 },
  { left: 30.5, top: 61.04 },
];

/* ---------- Card ---------- */
function Card({ item, delay = 0, className = "", style }) {
  return (
    <div
      className={`card-in flex flex-col items-center justify-center rounded-2xl border border-indigo-300/15
                  bg-gradient-to-b from-[#141a45] to-[#060818] px-5 py-6 text-center
                  shadow-[inset_0_1px_0_rgba(165,180,252,0.28),0_12px_40px_rgba(20,20,70,0.55)]
                  transition duration-300 hover:-translate-y-1 hover:border-indigo-300/45
                  hover:shadow-[inset_0_1px_0_rgba(165,180,252,0.4),0_14px_50px_rgba(99,102,241,0.35)]
                  ${className}`}
      style={{ animationDelay: `${delay}ms`, ...style }}
    >
      <h3 className="text-base font-medium text-white">{item.title}</h3>
      <p className="mt-2 text-sm leading-snug text-white/70">{item.text}</p>
    </div>
  );
}

/* ---------- Circuit traces (one side, rotated 4x) ---------- */
function makeTraces(seed) {
  const out = [];
  for (let i = 0; i < 8; i++) {
    const y = 150 + i * 14;
    const dy = [0, -8, 0, 8][i % 4];
    const x2 = 288 + ((i + seed) % 3) * 8;
    const x4 = 335 + ((i * 3 + seed * 2) % 5) * 10;
    out.push({
      y,
      d: `M270 ${y} H${x2} L${x2 + 12} ${y + dy} H${x4}`,
      end: [x4, y + dy],
      delay: -((i * 0.43 + seed * 0.8) % 3.5),
      draw: 0.5 + i * 0.07 + seed * 0.1,
    });
  }
  return out;
}

/* ---------- AI chip graphic ---------- */
function ChipGraphic({ uid, className = "" }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-label="AI chip">
      <defs>
        <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#6366f1" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#4f46e5" stopOpacity="0.14" />
          <stop offset="1" stopColor="#4f46e5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`chip-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0e7ff" />
          <stop offset="0.3" stopColor="#7b86f5" />
          <stop offset="0.7" stopColor="#4457e8" />
          <stop offset="1" stopColor="#5b4df0" />
        </linearGradient>
        <linearGradient id={`ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="200" fill={`url(#glow-${uid})`} className="chip-glow" />

      {[0, 90, 180, 270].map((rot, s) => (
        <g key={rot} transform={`rotate(${rot} 200 200)`}>
          {makeTraces(s)
            .filter((t) => !(rot === 180 && Math.abs(t.y - 200) < 14))
            .map((t, i) => (
              <g key={i}>
                <path
                  d={t.d}
                  pathLength="100"
                  fill="none"
                  stroke="#818cf8"
                  strokeOpacity="0.55"
                  strokeWidth="1.3"
                  className="trace-draw"
                  style={{ animationDelay: `${t.draw}s` }}
                />
                <path
                  d={t.d}
                  pathLength="100"
                  fill="none"
                  stroke="#c7d2fe"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="trace-pulse"
                  style={{ animationDelay: `${t.delay}s` }}
                />
                <circle
                  cx={t.end[0]}
                  cy={t.end[1]}
                  r="2.4"
                  fill="#c7d2fe"
                  className="trace-dot"
                  style={{ animationDelay: `${t.delay}s` }}
                />
              </g>
            ))}
        </g>
      ))}

      <rect x="121" y="121" width="158" height="158" rx="26" fill="rgba(255,255,255,0.07)" stroke={`url(#ring-${uid})`} strokeWidth="1.5" />
      <rect x="130" y="130" width="140" height="140" rx="20" fill={`url(#chip-${uid})`} />
      <rect x="131" y="131" width="138" height="138" rx="19" fill="none" stroke="#fff" strokeOpacity="0.35" />
      <text x="200" y="229" textAnchor="middle" fontSize="82" fontWeight="600" fill="#fff" fontFamily="ui-sans-serif, system-ui, sans-serif">
        AI
      </text>

      {[[148, 252, 1.8], [156, 258, 1.2], [164, 250, 1.4], [152, 262, 1], [172, 256, 1.1]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff" className="trace-dot" style={{ animationDelay: `${-i * 0.5}s` }} />
      ))}
    </svg>
  );
}

/* ---------- Desktop connector lines ---------- */
const PATH_A = "M565 100 H600 Q625 100 625 125 V215 Q625 240 650 240 H756";
const PATH_B = "M565 380 H600 Q625 380 625 355 V265 Q625 240 650 240 H756";

function Connectors() {
  return (
    <svg viewBox="0 0 1000 480" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      {/* short bars between card pairs */}
      <rect x="258" y="90" width="49" height="20" fill="rgba(129,140,248,0.18)" />
      <rect x="258" y="370" width="49" height="20" fill="rgba(129,140,248,0.18)" />

      {[PATH_A, PATH_B].map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(129,140,248,0.16)" strokeWidth="18" strokeLinejoin="round" />
          <path d={d} fill="none" stroke="rgba(165,180,252,0.45)" strokeWidth="1.5" />
          <path
            d={d}
            pathLength="100"
            fill="none"
            stroke="#c7d2fe"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="trace-pulse"
            style={{ animationDelay: `${i * -1.7}s` }}
          />
        </g>
      ))}
    </svg>
  );
}

/* ---------- Page ---------- */
export default function IncidentPlatform() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-4 py-16 text-white sm:px-8 sm:py-24">
      <style>{`
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes drawIn {
          from { stroke-dashoffset: 100; }
          to   { stroke-dashoffset: 0; }
        }
        @keyframes pulseMove {
          from { stroke-dashoffset: 0; }
          to   { stroke-dashoffset: -100; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: .3; }
          50%      { opacity: 1; }
        }
        @keyframes chipGlow {
          0%, 100% { opacity: .75; transform: scale(.96); }
          50%      { opacity: 1;   transform: scale(1.05); }
        }
        @keyframes chipIn {
          from { opacity: 0; transform: scale(.85); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes beamDrop {
          from { transform: translateY(-100%); }
          to   { transform: translateY(300%); }
        }

        .rise     { opacity: 0; animation: riseIn .9s cubic-bezier(.2,.7,.2,1) forwards; }
        .card-in  { animation: riseIn .8s cubic-bezier(.2,.7,.2,1) backwards; }
        .chip-in  { animation: chipIn 1s cubic-bezier(.2,.7,.2,1) .3s backwards; }
        .chip-glow { transform-origin: 200px 200px; animation: chipGlow 4s ease-in-out infinite; }
        .trace-draw  { stroke-dasharray: 100; animation: drawIn 1.2s ease-out backwards; }
        .trace-pulse {
          stroke-dasharray: 8 92;
          animation: pulseMove 3.5s linear infinite;
          filter: drop-shadow(0 0 4px #818cf8);
        }
        .trace-dot { animation: twinkle 3s ease-in-out infinite; }
        .beam::after {
          content: ""; position: absolute; left: 0; right: 0; height: 33%;
          background: linear-gradient(#c7d2fe, transparent);
          animation: beamDrop 1.8s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .rise, .card-in, .chip-in, .chip-glow, .trace-draw, .trace-pulse, .trace-dot, .beam::after {
            animation: none; opacity: 1;
          }
          .trace-pulse { stroke-dasharray: none; opacity: .3; }
        }
      `}</style>

      {/* Page glow behind chip */}
      <div className="pointer-events-none absolute right-[-10%] top-1/2 h-[38rem] w-[38rem] -translate-y-1/3 rounded-full bg-indigo-700/20 blur-[140px]" />

      {/* Heading */}
      <header className="relative mx-auto max-w-3xl text-center">
        <h1 className="rise text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Unified incident platform
        </h1>
        <p
          className="rise mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:mt-6 sm:text-lg"
          style={{ animationDelay: "150ms" }}
        >
          From first alert to full resolution, equip your team with the tools to act fast,
          minimize disruptions, and keep customers informed.
        </p>
      </header>

      {/* Desktop diagram */}
      <div className="relative mx-auto mt-16 hidden aspect-[1000/480] w-full max-w-6xl lg:block">
        <Connectors />
        {ITEMS.map((item, i) => (
          <Card
            key={item.title}
            item={item}
            delay={300 + i * 120}
            className="absolute"
            style={{ left: `${POS[i].left}%`, top: `${POS[i].top}%`, width: "26%", height: "36.46%" }}
          />
        ))}
        <ChipGraphic uid="d" className="chip-in absolute right-0 top-1/2 aspect-square w-[36%] -translate-y-1/2" />
      </div>

      {/* Mobile / tablet diagram */}
      <div className="relative mx-auto mt-12 flex max-w-2xl flex-col items-center lg:hidden">
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          {ITEMS.map((item, i) => (
            <Card key={item.title} item={item} delay={300 + i * 120} />
          ))}
        </div>

        <div className="beam relative my-4 h-16 w-0.5 overflow-hidden rounded-full bg-indigo-400/30" />

        <ChipGraphic uid="m" className="chip-in w-full max-w-sm" />
      </div>
    </main>
  );
}