import React, { useEffect, useRef, useState } from "react";

/* ---------- Put your own media here ---------- */
const POSTER_IMAGE = ""; // e.g. "/images/learners.jpg"
const VIDEO_SRC = ""; // e.g. "/videos/outcomes.mp4" (plays when the button is clicked)

const TITLE = "What Clients Get On Every Project";

/* ---------- Hook ---------- */
function useInView(threshold = 0.2) {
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

/* ---------- Page ---------- */
export default function OutcomesSection() {
  const [videoRef, seen] = useInView();
  const [playing, setPlaying] = useState(false);

  return (
    <main className="min-h-screen bg-black p-3 sm:p-6">
      <style>{`
        .hand { font-family: "Caveat", "Segoe Script", "Bradley Hand", "Comic Sans MS", cursive; }

        @keyframes cardIn {
          from { opacity: 0; transform: translateY(40px) scale(.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes pillIn {
          from { opacity: 0; transform: scale(.7); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes wordUp {
          from { transform: translateY(110%); }
          to   { transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes expand {
          from { clip-path: inset(0 28% round 9999px); opacity: .4; }
          to   { clip-path: inset(0 0% round 9999px); opacity: 1; }
        }
        @keyframes ring {
          0%   { transform: scale(1); opacity: .55; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @keyframes nudge {
          0%, 100% { transform: rotate(-10deg) translateY(0); }
          50%      { transform: rotate(-10deg) translateY(-5px); }
        }
        @keyframes drawArrow {
          from { stroke-dashoffset: 100; }
          to   { stroke-dashoffset: 0; }
        }
        @keyframes drift {
          0%, 100% { transform: translate(0, 0); }
          50%      { transform: translate(20px, -14px); }
        }

        .card-in   { animation: cardIn 1s cubic-bezier(.2,.7,.2,1) backwards; }
        .pill-in   { animation: pillIn .7s cubic-bezier(.2,.9,.3,1.3) .3s backwards; }
        .word-up   { display: inline-block; animation: wordUp .9s cubic-bezier(.2,.8,.2,1) backwards; }
        .fade-up   { animation: fadeUp .9s cubic-bezier(.2,.7,.2,1) .9s backwards; }
        .vid-in    { animation: expand 1.3s cubic-bezier(.2,.8,.2,1) backwards; }
        .play-ring::before, .play-ring::after {
          content: ""; position: absolute; inset: 0; border-radius: 9999px;
          border: 1.5px solid rgba(255,255,255,.7); animation: ring 2.6s ease-out infinite;
        }
        .play-ring::after { animation-delay: 1.3s; }
        .label-nudge { animation: nudge 3.5s ease-in-out infinite; }
        .arrow-draw  { stroke-dasharray: 100; animation: drawArrow 1.4s ease-out 1.4s backwards; }
        .blob        { animation: drift 12s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .card-in, .pill-in, .word-up, .fade-up, .vid-in, .play-ring::before, .play-ring::after,
          .label-nudge, .arrow-draw, .blob { animation: none; }
        }
      `}</style>

      <section className="card-in mx-auto w-full max-w-[1500px] rounded-[2rem] bg-white px-4 pb-14 pt-14 sm:rounded-[3.5rem] sm:px-10 sm:pb-20 sm:pt-20 lg:rounded-[5rem] lg:px-16 lg:pb-24 lg:pt-28">
        {/* Header */}
        <header className="mx-auto max-w-3xl text-center">
          <span className="pill-in inline-block rounded-full border border-black px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-black sm:px-8 sm:text-sm">
            Freelance delivery
          </span>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-black sm:mt-8 sm:text-5xl lg:text-6xl">
            {TITLE.split(" ").map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                <span className="word-up" style={{ animationDelay: `${0.5 + i * 0.1}s` }}>
                  {w}
                </span>
              </span>
            ))}
          </h1>

          <p className="fade-up mx-auto mt-5 max-w-xl text-sm leading-relaxed text-black/80 sm:mt-7 sm:text-lg">
            Working software, source you own, a staging link to review, and a production deploy — not just a zip of unfinished files.
          </p>
        </header>

        {/* Pill video */}
        <div
          ref={videoRef}
          className={`group relative mx-auto mt-12 aspect-[16/9] w-full max-w-[1100px] overflow-hidden rounded-full border border-black
                      bg-[#2a2522] sm:mt-16 sm:aspect-[2.2/1] lg:mt-24 lg:aspect-[2.75/1] lg:max-w-[1620px]
                      ${seen ? "vid-in" : "opacity-0"}`}
        >
          {/* Poster or placeholder */}
          {POSTER_IMAGE ? (
            <img
              src={POSTER_IMAGE}
              alt="Learners looking at a phone together"
              className="h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
            />
          ) : (
            <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#4a423d] via-[#2a2522] to-[#101826]">
              <div className="blob absolute -left-10 top-1/4 h-2/3 w-1/3 rounded-full bg-amber-100/10 blur-3xl" />
              <div className="blob absolute right-0 top-0 h-full w-1/3 rounded-full bg-sky-200/20 blur-3xl" style={{ animationDelay: "-5s" }} />
            </div>
          )}
          <div className="absolute inset-0 bg-black/10" />

          {/* Video (shown after clicking play) */}
          {playing && VIDEO_SRC && (
            <video
              src={VIDEO_SRC}
              autoPlay
              controls
              className="absolute inset-0 h-full w-full bg-black object-cover"
            />
          )}

          {/* Play button + label */}
          {!playing && (
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              {/* label */}
              <div className="label-nudge pointer-events-none absolute right-full top-1/2 mr-1 hidden -translate-y-[85%] text-white sm:block">
                <p className="hand whitespace-nowrap text-xl sm:text-2xl">Play for More</p>
                <svg viewBox="0 0 90 40" className="ml-3 h-8 w-20 sm:h-10 sm:w-24" fill="none" stroke="#ffffffcc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path className="arrow-draw" pathLength="100" d="M4 6c6 24 40 30 80 8M70 6l15 8-12 10" />
                </svg>
              </div>

              <button
                onClick={() => (VIDEO_SRC ? setPlaying(true) : undefined)}
                aria-label="Play video"
                className="play-ring relative flex h-20 w-20 items-center justify-center rounded-full border border-white/30
                           bg-white/25 shadow-[0_10px_40px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-300
                           hover:scale-110 hover:bg-white/40 active:scale-95 sm:h-28 sm:w-28 lg:h-[7.5rem] lg:w-[7.5rem]
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <svg viewBox="0 0 24 24" className="relative h-7 w-7 translate-x-0.5 fill-white sm:h-10 sm:w-10" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}