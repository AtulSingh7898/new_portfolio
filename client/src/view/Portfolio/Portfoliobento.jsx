import React, { useEffect, useRef, useState } from "react";

/* ---------- Put your own media here ----------
   PORTRAIT: a transparent PNG cut-out of the person works best
   FLAMINGO: the large feature image   VIDEO_SRC: optional, plays when you click the play button
*/
const PORTRAIT = "";
const FLAMINGO = "";
const VIDEO_SRC = "";

const NAME = "Atul Singh";
const EMAIL = "maniharatul@icloud.com";
const SIDE_NAV = ["Clients", "Research", "Portfolio", "Podcast"];

/* ---------- Hooks ---------- */
function useInView(threshold = 0.1) {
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

function useCountUp(target, active, duration = 1600) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return setV(target);
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return v;
}

/* ---------- Small pieces ---------- */
const Corner = ({ className = "" }) => (
  <svg viewBox="0 0 12 12" className={`corner absolute right-4 top-4 h-3 w-3 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M1 1h10v10" />
  </svg>
);

const Apple = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
  </svg>
);

function Stat({ value, label, active }) {
  const n = useCountUp(value, active);
  return (
    <>
      <p className="text-4xl font-extrabold tabular-nums sm:text-5xl">{n}</p>
      <p className="mt-1 text-base sm:text-xl">{label}</p>
    </>
  );
}

function Silhouette() {
  return (
    <svg viewBox="0 0 200 220" className="h-full w-full" aria-label="Portrait placeholder">
      <path d="M20 220c0-44 34-66 80-66s80 22 80 66z" fill="#8c8c8c" />
      <rect x="86" y="120" width="28" height="40" rx="12" fill="#a3a3a3" />
      <ellipse cx="100" cy="95" rx="40" ry="46" fill="#b0b0b0" />
      <path d="M58 88c-6-40 24-56 50-54 28 2 44 24 34 54-8-18-28-26-46-24-16 2-30 8-38 24z" fill="#4a4a4a" />
    </svg>
  );
}

/* ---------- Page ---------- */
export default function PortfolioBento() {
  const [ref, seen] = useInView();
  const [playing, setPlaying] = useState(false);

  const pop = (i) =>
    seen ? { className: "pop", style: { animationDelay: `${i * 110}ms` } } : { className: "opacity-0", style: {} };

  return (
    <main className="min-h-screen bg-black p-3 sm:p-6">
      <style>{`
        @keyframes pop {
          from { opacity: 0; transform: translateY(34px) scale(.92); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes shellIn {
          from { opacity: 0; transform: translateY(40px) scale(.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes headIn {
          from { opacity: 0; transform: translateY(40px); clip-path: inset(0 0 100% 0); }
          to   { opacity: 1; transform: translateY(0); clip-path: inset(0 0 0 0); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes bob {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes ring {
          0%   { transform: scale(1); opacity: .6; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @keyframes swirl { to { transform: rotate(360deg); } }
        @keyframes drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%      { transform: translate(14px, -10px) scale(1.08); }
        }

        .shell     { animation: shellIn 1s cubic-bezier(.2,.7,.2,1) backwards; }
        .pop       { animation: pop .8s cubic-bezier(.2,.8,.2,1) backwards; }
        .head-in   { animation: headIn 1.1s cubic-bezier(.2,.8,.2,1) .2s backwards; }
        .spin-slow { animation: spin 16s linear infinite; }
        .bob       { animation: bob 5s ease-in-out infinite; }
        .play-ring::before {
          content: ""; position: absolute; inset: 0; border-radius: 9999px;
          background: rgba(255,255,255,.7); animation: ring 2.4s ease-out infinite;
        }
        .sphere-swirl { animation: swirl 14s linear infinite; }
        .blob         { animation: drift 10s ease-in-out infinite; }
        .no-scrollbar { scrollbar-width: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .tile:hover .corner { transform: translate(2px, -2px); }
        .corner { transition: transform .3s; }

        @media (prefers-reduced-motion: reduce) {
          .shell, .pop, .head-in, .spin-slow, .bob, .play-ring::before, .sphere-swirl, .blob { animation: none; }
        }
      `}</style>

      <section
        ref={ref}
        className="shell mx-auto w-full max-w-[1500px] rounded-[1.75rem] bg-[#f5f5f5] p-4 text-black sm:rounded-[2.5rem] sm:p-8 lg:p-12"
      >
        {/* Mobile nav */}
        <ul className="no-scrollbar mb-5 flex gap-5 overflow-x-auto text-sm lg:hidden">
          {SIDE_NAV.map((n) => (
            <li key={n} className="shrink-0"><a href={`#${n.toLowerCase()}`}>{n}</a></li>
          ))}
        </ul>

        <div className="grid gap-4 lg:grid-cols-[auto_1fr_1.45fr] lg:gap-8">
          {/* Vertical nav (desktop) */}
          <ul className="hidden flex-col items-center justify-center gap-16 lg:flex">
            {SIDE_NAV.map((n) => (
              <li key={n}>
                <a
                  href={`#${n.toLowerCase()}`}
                  className="block text-sm transition-colors duration-300 [writing-mode:vertical-rl] rotate-180 hover:text-[#7f7fcf]"
                >
                  {n}
                </a>
              </li>
            ))}
          </ul>

          {/* ---------- Profile card ---------- */}
          <article
            {...pop(0)}
            className={`${pop(0).className} relative flex min-h-[34rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-[#8383cf] p-5 pt-20 text-white sm:p-8 sm:pt-24 lg:min-h-0`}
          >
            {/* notch */}
            <div
              className="absolute left-0 top-0 flex h-14 w-[62%] items-center gap-3 bg-[#f5f5f5] pl-0 text-black sm:h-16 sm:w-[48%]"
              style={{ clipPath: "polygon(0 0, 100% 0, 72% 100%, 0 100%)" }}
            >
              <svg viewBox="0 0 24 24" className="ml-0 h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="12" cy="6" r="3.2" /><circle cx="12" cy="18" r="3.2" /><circle cx="6" cy="12" r="3.2" /><circle cx="18" cy="12" r="3.2" />
              </svg>
              <span className="text-base font-medium sm:text-lg">About Me</span>
            </div>

            {/* portrait */}
            <div className="relative mx-auto w-[64%] max-w-[26rem] aspect-square lg:w-[70%]">
              <div className="absolute inset-0 rounded-full border-[6px] border-white sm:border-8" />
              <div className="absolute inset-[7%] rounded-full bg-[#e3a9f8]" />
              <div className="bob absolute -bottom-[10%] left-1/2 h-[96%] w-[92%] -translate-x-1/2">
                {PORTRAIT ? (
                  <img src={PORTRAIT} alt={NAME} className="h-full w-full object-contain object-bottom" />
                ) : (
                  <Silhouette />
                )}
              </div>
            </div>

            {/* name + badge + email */}
            <div className="mt-8">
              <div className="flex items-end justify-between gap-4">
                <h1 className="leading-[1.05]">
                  <span className="block text-4xl font-light sm:text-6xl">Im,</span>
                  <span className="block text-5xl font-semibold sm:text-7xl">Atul Singh</span>
                  <span className="block text-5xl font-semibold sm:text-7xl">Manihar</span>
                </h1>

                <svg viewBox="0 0 120 120" className="spin-slow h-24 w-24 shrink-0 sm:h-32 sm:w-32" aria-label="2023 My design portfolio">
                  <circle cx="60" cy="60" r="59" fill="none" stroke="rgba(0,0,0,.35)" />
                  <circle cx="60" cy="60" r="52" fill="#000" />
                  <defs>
                    <path id="circ" d="M60 60 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                  </defs>
                  <text fill="#fff" fontSize="9.5" fontWeight="700" letterSpacing="2.4" fontFamily="ui-sans-serif, system-ui, sans-serif">
                    <textPath href="#circ">
                      <tspan fill="#7de8c8">2023 </tspan>MY DESIGN PORTFOLIO ·
                    </textPath>
                  </text>
                  <circle cx="60" cy="60" r="9" fill="#fff" />
                </svg>
              </div>

              <a
                href={`mailto:${EMAIL}`}
                className="group mt-6 inline-flex items-center gap-3 border-b border-dashed border-white/70 pb-2 text-sm sm:text-base"
              >
                <span className="transition-opacity group-hover:opacity-70">{EMAIL}</span>
                <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 13V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M4 13h5l1 2h4l1-2h5M4 13v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
                </svg>
              </a>
            </div>
          </article>

          {/* ---------- Right side ---------- */}
          <div className="flex min-w-0 flex-col gap-4 lg:gap-5">
            {/* Giant heading (SVG so it always fits the width) */}
            <svg viewBox="0 0 880 160" className={`block w-full ${seen ? "head-in" : "opacity-0"}`} role="img" aria-label="Portfolio">
              <text x="0" y="148" fontSize="200" fontWeight="800" textLength="850" lengthAdjust="spacingAndGlyphs" fill="#000" fontFamily="ui-sans-serif, system-ui, 'Helvetica Neue', Arial, sans-serif">
                Portfolio
              </text>
              <path d="M845 14h28v28" fill="none" stroke="#000" strokeWidth="7" />
            </svg>

            <div className="grid grid-cols-6 gap-3 lg:grid-cols-12 lg:gap-5">
              {/* Feature image */}
              <div
                className={`${pop(1).className} tile group relative col-span-6 aspect-[16/11] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#7fc4cf] to-[#a9d8d3] lg:col-span-9 lg:aspect-auto lg:h-[24rem]`}
                style={pop(1).style}
              >
                {FLAMINGO ? (
                  <img src={FLAMINGO} alt="Featured project" className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                ) : (
                  <>
                    <div className="blob absolute -left-6 top-6 h-2/3 w-1/4 rounded-full bg-[#e9806f]/70 blur-2xl" />
                    <div className="blob absolute right-4 top-2 h-1/2 w-1/4 rounded-full bg-[#9fc29b]/80 blur-2xl" style={{ animationDelay: "-4s" }} />
                    <div className="blob absolute bottom-0 left-1/3 h-1/2 w-1/3 rounded-full bg-[#f2a9a1]/80 blur-2xl" style={{ animationDelay: "-7s" }} />
                  </>
                )}
                {playing && VIDEO_SRC && (
                  <video src={VIDEO_SRC} autoPlay controls className="absolute inset-0 h-full w-full bg-black object-cover" />
                )}
                {!playing && (
                  <button
                    onClick={() => VIDEO_SRC && setPlaying(true)}
                    aria-label="Play video"
                    className="play-ring absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full
                               bg-white/90 shadow-lg transition-transform duration-300 hover:scale-110 active:scale-95 sm:h-[4.5rem] sm:w-[4.5rem]
                               focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  >
                    <svg viewBox="0 0 24 24" className="relative h-6 w-6 translate-x-0.5 fill-black sm:h-7 sm:w-7" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Stats (joined) */}
              <div
                className={`${pop(2).className} col-span-6 flex overflow-hidden rounded-[1.75rem] lg:col-span-3 lg:flex-col`}
                style={pop(2).style}
              >
                <div className="tile relative flex flex-1 flex-col justify-center bg-[#b8dcd8] p-5 pt-8 sm:p-7 lg:p-6">
                  <Corner />
                  <Stat value={251} label="Projects" active={seen} />
                </div>
                <div className="tile relative flex flex-1 flex-col justify-center bg-[#8c73bb] p-5 pt-8 text-white sm:p-7 lg:p-6">
                  <Corner />
                  <Stat value={156} label="Awards" active={seen} />
                </div>
              </div>

              {/* Clients */}
              <div
                className={`${pop(3).className} tile group relative col-span-6 flex h-44 flex-col items-center justify-center gap-4 rounded-[1.75rem] bg-[#595959] text-white transition-colors duration-300 hover:bg-[#4a4a4a] sm:col-span-3 lg:col-span-4 lg:h-60`}
                style={pop(3).style}
              >
                <Corner />
                <Apple className="h-10 w-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 sm:h-12 sm:w-12" />
                <p className="text-lg sm:text-2xl">Clients</p>
              </div>

              {/* Sphere + yellow card */}
              <div
                className={`${pop(4).className} tile relative col-span-6 flex h-44 overflow-hidden rounded-[1.75rem] bg-black sm:col-span-3 lg:col-span-8 lg:h-60`}
                style={pop(4).style}
              >
                <div className="flex w-[40%] items-center justify-center sm:w-[44%]">
                  <div className="relative h-20 w-20 overflow-hidden rounded-full shadow-[0_0_40px_rgba(140,150,255,0.35)] sm:h-28 sm:w-28">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#cfd8ff,#8aa0e8_45%,#e58fb0_80%)]" />
                    <div className="sphere-swirl absolute -inset-1/4 bg-[repeating-conic-gradient(from_0deg,rgba(255,255,255,.35)_0deg_12deg,rgba(60,70,160,.35)_12deg_26deg)] mix-blend-overlay" />
                    <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_70%_75%,rgba(0,0,0,.45),transparent_60%)]" />
                  </div>
                </div>
                <div className="relative flex flex-1 flex-col justify-center rounded-[1.75rem] bg-[#f5c677] p-4 sm:p-6 lg:p-8">
                  <Corner />
                  <GlobalStat active={seen} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function GlobalStat({ active }) {
  const n = useCountUp(172, active);
  return (
    <>
      <p className="text-4xl font-extrabold tabular-nums sm:text-5xl">{n}</p>
      <p className="mt-2 text-sm sm:text-lg">Global Design</p>
      <p className="text-base sm:text-2xl">Awards.</p>
    </>
  );
}