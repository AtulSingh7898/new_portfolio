import React, { useEffect, useRef, useState } from "react";

/* ---------- Content ---------- */
const FEED = [
  { status: "Investigating", blue: true, id: "INC-0000", time: "7h 7m", msg: "Looks like the system\u2019s a bit slow right now", name: "Elizabeth Belle", email: "eliebelle@gmail.com", hue: "from-pink-400 to-rose-600" },
  { status: "Fixing", blue: false, id: "INC-0001", time: "7h 7m", msg: "High error rate in user service and checkout API", name: "Marcus Chen", email: "marcus.c@gmail.com", hue: "from-sky-400 to-indigo-600" },
  { status: "Resolved", blue: false, id: "INC-0002", time: "2h 41m", msg: "Service is back online \u2013 thank you.", name: "Nick Wilson", email: "nickkyyy@gmail.com", hue: "from-amber-300 to-orange-500" },
  { status: "Investigating", blue: true, id: "INC-0003", time: "1h 12m", msg: "Payments are timing out for some customers", name: "Priya Nair", email: "priya.n@gmail.com", hue: "from-emerald-300 to-teal-600" },
];

/* [left %, top %, size px, delay s] */
const STARS = [
  [6, 10, 2, 0], [14, 26, 3, 1.2], [24, 8, 2, 2.1], [36, 34, 2, 0.6], [48, 14, 3, 1.8],
  [58, 28, 2, 2.6], [68, 6, 2, 0.3], [78, 22, 3, 1.4], [88, 12, 2, 2.2], [94, 36, 2, 0.9],
  [10, 52, 2, 1.7], [30, 64, 3, 0.4], [52, 58, 2, 2.9], [72, 66, 2, 1.1], [90, 60, 3, 2.4],
];

const CONSTELLATION = [
  [18, 62, 4], [27, 66, 3], [14, 69, 3], [34, 70, 2], [56, 66, 3], [60, 80, 2], [66, 74, 3],
  [72, 62, 2], [77, 56, 3], [82, 52, 2], [88, 60, 3], [52, 84, 4], [41, 88, 3], [68, 90, 2],
  [62, 72, 2], [80, 72, 2], [90, 82, 3], [30, 80, 2],
];

/* ---------- Hook + helpers ---------- */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const initials = (n) => n.split(" ").map((w) => w[0]).join("");

/* ---------- Dashboard mockup (designed at 760px wide, scaled by the parent) ---------- */
function Mockup() {
  const pills = [
    ["On-call shifts", "20%", "bg-pink-500 text-white w-24"],
    ["Status pages", "25%", "bg-white text-black w-24"],
    ["Alerts used", "40%", "bg-white/15 text-white w-28"],
    ["Reports", "15%", "bg-white/10 text-white w-20"],
  ];
  return (
    <div className="w-[760px] rounded-2xl border-l-[5px] border-t-[5px] border-[#9aa8ff] bg-[#0f0f17] p-6 text-[11px] text-white/60 shadow-[0_0_70px_rgba(99,102,241,0.4)]">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-white">Resq.io</span>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-white/15 px-3 py-1 text-white">Overview</span>
          {["Incidents", "Metrics", "History", "Teams"].map((t) => (
            <span key={t} className="px-2">{t}</span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-start justify-between">
        <div>
          <h4 className="text-2xl font-medium text-white">
            Welcome in, <span className="text-white/70">Caroline</span>
          </h4>
          <div className="mt-4 flex gap-3">
            {pills.map(([label, pct, cls]) => (
              <div key={label}>
                <p className="mb-1 text-[10px]">{label}</p>
                <div className={`rounded-full px-3 py-1.5 text-[10px] ${cls}`}>{pct}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-right">
          <p className="text-5xl font-light text-white">38</p>
          <p className="mt-1">Critical issues</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-[220px_1fr] gap-4">
        <div className="rounded-xl bg-white/5 p-3">
          <p className="mb-2 text-white">Summary</p>
          {[["Triage", "1234"], ["Fixing", "0"], ["Resolved", "24"]].map(([k, v]) => (
            <div key={k} className="mb-2 flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
              <span>{k}</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-white">{v}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-white/5 p-3">
          <div className="flex items-center justify-between">
            <p className="text-white">Incident frequency</p>
            <div className="flex gap-1.5">
              <span className="rounded-full bg-white/10 px-2 py-0.5">12 months</span>
              <span className="rounded-full bg-white/25 px-2 py-0.5 text-white">30 days</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5">1 week</span>
            </div>
          </div>
          <svg viewBox="0 0 400 140" className="mt-2 w-full" aria-hidden="true">
            {[20, 55, 90, 125].map((y) => (
              <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgba(255,255,255,0.07)" />
            ))}
            <path d="M0 90 C40 60 60 20 90 80 S140 130 170 60 S220 10 250 70 S320 120 400 40" pathLength="100" fill="none" stroke="#f472b6" strokeWidth="2" className="chart-draw" />
            <path d="M0 100 C50 120 80 90 120 70 S190 40 230 90 S300 70 340 50 S380 60 400 30" pathLength="100" fill="none" stroke="#818cf8" strokeWidth="2" className="chart-draw" style={{ animationDelay: "0.4s" }} />
            <circle cx="230" cy="90" r="5" fill="#a5b4fc" />
            <circle cx="230" cy="90" r="5" fill="none" stroke="#a5b4fc" className="ping" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ---------- Feed card ---------- */
function FeedCard({ c }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#14141f]/90 p-4">
      <div className="flex items-start justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            c.blue ? "bg-[#4b56e8] text-white" : "bg-white text-[#14141f]"
          }`}
        >
          {c.status}
        </span>
        <div className="text-right text-xs text-white/70">
          <p>{c.id}</p>
          <p className="mt-0.5">{c.time}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-snug text-white/85">{c.msg}</p>
      <div className="mt-4 flex items-center gap-3">
        <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br text-xs font-semibold text-white ${c.hue}`}>
          {initials(c.name)}
        </span>
        <div className="text-xs">
          <p className="text-sm text-white">{c.name}</p>
          <p className="text-white/60">{c.email}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function CapabilitiesSection() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-4 py-16 text-white sm:px-8 sm:py-24">
      <style>{`
        .reveal { opacity: 0; transform: translateY(32px); transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }
        .reveal.in { opacity: 1; transform: none; }

        @keyframes twinkle { 0%,100% { opacity: .15; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.3); } }
        @keyframes floaty  { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes scrollUp { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @keyframes drawLoop { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
        @keyframes ping { 0% { transform: scale(1); opacity: .9; } 100% { transform: scale(3.2); opacity: 0; } }
        @keyframes beam { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
        @keyframes drift { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes btnGlow { 0%,100% { box-shadow: 0 8px 24px rgba(79,93,245,.35); } 50% { box-shadow: 0 8px 36px rgba(110,125,255,.7); } }

        .star      { animation: twinkle 3.5s ease-in-out infinite; }
        .float     { animation: floaty 7s ease-in-out infinite; }
        .feed      { animation: scrollUp 26s linear infinite; }
        .feed-wrap:hover .feed { animation-play-state: paused; }
        .chart-draw { stroke-dasharray: 100; animation: drawLoop 5s ease-in-out infinite alternate; }
        .ping      { transform-box: fill-box; transform-origin: center; animation: ping 2.2s ease-out infinite; }
        .beam      { animation: beam 6s ease-in-out infinite; }
        .drift     { animation: drift 6s ease-in-out infinite; }
        .btn-glow  { animation: btnGlow 3s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .reveal { opacity: 1; transform: none; transition: none; }
          .star, .float, .feed, .chart-draw, .ping, .beam, .drift, .btn-glow { animation: none; }
          .chart-draw { stroke-dasharray: none; }
        }
      `}</style>

      {/* Page stars */}
      {STARS.map(([l, t, s, d], i) => (
        <span
          key={i}
          className="star pointer-events-none absolute rounded-full bg-indigo-100"
          style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, animationDelay: `${d}s` }}
        />
      ))}

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <h1 className="mx-auto max-w-3xl text-center text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            All-in-one platform capabilities
          </h1>
        </Reveal>

        <section className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-8 lg:gap-5">
          {/* A: blue card */}
          <Reveal className="lg:col-span-3" delay={100}>
            <article className="relative h-full min-h-[22rem] overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#7b7ef6] via-[#5560f2] to-[#4a54ef] p-6 sm:p-8 lg:min-h-[32rem] lg:p-10">
              <h2 className="text-3xl font-medium leading-tight sm:text-4xl">
                Your world, simplified in one dashboard.
              </h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-white/80 sm:text-lg">
                Gain full visibility across your systems with real-time insights and effortless control.
              </p>
              {CONSTELLATION.map(([l, t, s], i) => (
                <span
                  key={i}
                  className="star absolute rounded-full bg-white"
                  style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, animationDelay: `${(i * 0.37) % 3}s` }}
                />
              ))}
            </article>
          </Reveal>

          {/* B: dashboard mockup */}
          <Reveal className="lg:col-span-5" delay={200}>
            <article className="relative h-full min-h-[20rem] overflow-hidden rounded-[2rem] border border-indigo-300/15 bg-gradient-to-br from-[#0a0a22] via-[#0d0c30] to-[#05050f] sm:min-h-[28rem] md:min-h-[32rem]">
              <div className="beam pointer-events-none absolute -left-[10%] top-[28%] h-24 w-[140%] -rotate-[20deg] bg-gradient-to-r from-transparent via-indigo-300/30 to-transparent blur-2xl" />
              {STARS.slice(0, 9).map(([l, t, s, d], i) => (
                <span key={i} className="star absolute rounded-full bg-white" style={{ left: `${l}%`, top: `${t * 0.7}%`, width: s, height: s, animationDelay: `${d}s` }} />
              ))}
              <div className="absolute left-[10%] top-[48%] origin-top-left -rotate-[20deg] scale-[.45] sm:scale-[.75] md:scale-[.9] lg:scale-[.85] xl:scale-100">
                <div className="float">
                  <Mockup />
                </div>
              </div>
            </article>
          </Reveal>

          {/* C: quick issue resolution */}
          <Reveal className="lg:col-span-5" delay={150}>
            <article className="relative h-full overflow-hidden rounded-[2rem] border border-indigo-300/15 bg-gradient-to-b from-[#0e0e2c] to-[#1a1a52] md:min-h-[30rem] lg:min-h-[32rem]">
              <div className="beam pointer-events-none absolute -left-10 top-10 h-24 w-[120%] -rotate-[18deg] bg-gradient-to-r from-transparent via-indigo-300/20 to-transparent blur-2xl" />

              <div className="feed-wrap relative h-72 px-4 sm:px-8 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[52%] md:px-0 md:pr-6">
                <div className="h-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]">
                  <div className="feed flex flex-col gap-4">
                    {[...FEED, ...FEED].map((c, i) => (
                      <FeedCard key={i} c={c} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative z-10 p-6 pt-2 sm:p-8 md:absolute md:bottom-0 md:left-0 md:max-w-[48%] lg:p-10">
                <h2 className="text-3xl font-medium leading-tight sm:text-4xl">Quick issue resolution</h2>
              </div>
            </article>
          </Reveal>

          {/* D: AI SRE */}
          <Reveal className="lg:col-span-3" delay={250}>
            <article className="relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-[2rem] border border-indigo-300/15 bg-gradient-to-b from-[#090920] to-[#17174a] p-6 sm:p-8 lg:min-h-[32rem] lg:p-10">
              <div className="drift pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-600/25 blur-3xl" />
              <div className="relative">
                <h2 className="text-2xl font-medium leading-snug sm:text-3xl">
                  AI SRE fixes issues like your best engineer &ndash; automatically.
                </h2>
                <p className="mt-6 max-w-sm text-base leading-relaxed text-white/75 sm:text-lg">
                  Detects problems, suggests fixes, and restores systems fast.
                </p>
              </div>
              <a
                href="#discover"
                className="btn-glow relative mt-10 inline-flex w-fit items-center rounded-full bg-gradient-to-b from-[#5b66f5] to-[#3f49df] px-8 py-3.5 text-base
                           transition-transform duration-300 hover:-translate-y-0.5 active:scale-95
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Discover
              </a>
            </article>
          </Reveal>
        </section>
      </div>
    </main>
  );
}