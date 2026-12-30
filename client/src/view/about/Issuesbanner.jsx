import React from "react";

/* ---------- Content ----------
   x   = horizontal position of the string (% of the right area)
   h   = string length (% of banner height)
   dx  = how far the tag sits left/right of the string (px)
   rot = static tilt of the tag (deg)
*/
const TAGS = [
  { text: "Incidents resolved", x: 20.6, h: 78, dx: 0, rot: 0, dur: 6.5, delay: -1 },
  { text: "All systems stable", x: 26.2, h: 46, dx: 31, rot: 8, dur: 5.5, delay: -3, active: true },
  { text: "Proof or it\u2019s not real", x: 33.5, h: 17, dx: -19, rot: -6, dur: 7, delay: -2 },
  { text: "Fix pushed", x: 60.7, h: 61, dx: 3, rot: -5, dur: 6, delay: -4 },
  { text: "Perfect rhythm", x: 70.5, h: 33, dx: -28, rot: 5, dur: 5, delay: -0.5 },
];

/* [left %, top %, size px, delay s] */
const STARS = [
  [8, 14, 3, 0], [18, 30, 2, 1.2], [31, 22, 3, 2.1], [14, 62, 2, 0.6],
  [27, 78, 2, 1.8], [38, 48, 2, 2.6], [46, 12, 2, 0.3], [52, 66, 3, 1.4],
  [62, 18, 2, 2.2], [78, 8, 3, 0.9], [88, 40, 2, 1.7], [93, 20, 3, 0.4],
  [84, 86, 2, 2.9], [5, 88, 2, 1.1],
];

/* ---------- Hanging tag ---------- */
function HangingTag({ tag, index }) {
  const base = 0.3 + index * 0.18;
  return (
    <div
      className="sway absolute top-0 w-0"
      style={{
        left: `${tag.x}%`,
        height: `${tag.h}%`,
        animationDuration: `${tag.dur}s`,
        animationDelay: `${tag.delay}s`,
      }}
    >
      {/* string */}
      <span
        className="string-in absolute inset-y-0 left-0 w-px bg-gradient-to-b from-indigo-300/0 via-indigo-300/40 to-indigo-200/80"
        style={{ animationDelay: `${base}s` }}
      />

      {/* knob + tag, fade in after the string drops */}
      <div className="tag-in absolute left-0 top-full" style={{ animationDelay: `${base + 0.7}s` }}>
        <span
          className="knob absolute left-0 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full
                     bg-gradient-to-b from-indigo-200 to-indigo-500 shadow-[0_0_14px_#818cf8]"
          style={{ animationDelay: `${-index * 0.7}s` }}
        />
        <div
          className="absolute left-0 top-0 -mt-1"
          style={{ transform: `translateX(calc(-50% + ${tag.dx}px)) rotate(${tag.rot}deg)` }}
        >
          <div
            className={`whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-medium text-white sm:px-4 sm:text-sm
              ${
                tag.active
                  ? "border-indigo-200/40 bg-gradient-to-b from-[#5a68ff] to-[#3f49e0] shadow-[0_8px_26px_rgba(79,93,245,0.55)]"
                  : "border-indigo-300/15 bg-gradient-to-b from-[#1c2070] to-[#12154d] shadow-[0_8px_22px_rgba(10,10,60,0.7)]"
              }`}
          >
            {tag.text}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function IssuesBanner() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black p-4 sm:p-8">
      <style>{`
        @keyframes swing {
          0%   { transform: rotate(-2.6deg); }
          100% { transform: rotate(2.6deg); }
        }
        @keyframes growDown {
          from { transform: scaleY(0); }
          to   { transform: scaleY(1); }
        }
        @keyframes tagIn {
          from { opacity: 0; translate: 0 -10px; }
          to   { opacity: 1; translate: 0 0; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: .15; transform: scale(.8); }
          50%      { opacity: .9;  transform: scale(1.2); }
        }
        @keyframes glowDrift {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: .8; }
          50%      { transform: translate(40px, -20px) scale(1.15); opacity: 1; }
        }
        @keyframes textIn {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes knobPulse {
          0%, 100% { box-shadow: 0 0 10px #818cf8; }
          50%      { box-shadow: 0 0 20px #a5b4fc; }
        }

        .sway      { transform-origin: top center; animation: swing 6s ease-in-out infinite alternate; }
        .string-in { transform-origin: top; animation: growDown 1s cubic-bezier(.2,.7,.2,1) backwards; }
        .tag-in    { animation: tagIn .7s ease-out backwards; }
        .star      { animation: twinkle 3.5s ease-in-out infinite; }
        .glow      { animation: glowDrift 10s ease-in-out infinite; }
        .knob      { animation: knobPulse 3s ease-in-out infinite; }
        .text-in   { animation: textIn .9s cubic-bezier(.2,.7,.2,1) backwards; }

        @media (prefers-reduced-motion: reduce) {
          .sway, .string-in, .tag-in, .star, .glow, .knob, .text-in { animation: none; }
        }
      `}</style>

      <section
        className="relative w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10
                   bg-gradient-to-br from-[#08081c] via-[#0c0b2e] to-[#050510] sm:rounded-[2.5rem]"
      >
        {/* Glow bottom-left */}
        <div className="glow pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-indigo-600/40 blur-[90px] sm:h-[26rem] sm:w-[26rem]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-indigo-900/20 via-transparent to-transparent" />

        {/* Stars */}
        {STARS.map(([l, t, s, d], i) => (
          <span
            key={i}
            className="star pointer-events-none absolute rounded-full bg-indigo-200"
            style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, animationDelay: `${d}s` }}
          />
        ))}

        {/* Hanging tags (top on mobile, right side on desktop) */}
        <div className="relative h-72 sm:h-80 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[55%]">
          {TAGS.map((tag, i) => (
            <HangingTag key={tag.text} tag={tag} index={i} />
          ))}
        </div>

        {/* Text */}
        <div className="relative z-10 px-6 pb-10 pt-2 sm:px-10 sm:pb-12 md:flex md:min-h-[27rem] md:max-w-[48%] md:flex-col md:justify-end md:px-14 md:pb-14 md:pt-10">
          <h1 className="text-in text-4xl font-medium leading-[1.15] tracking-tight text-[#dcd9ff] sm:text-5xl lg:text-6xl">
            Issues arise
            <br />
            every day
          </h1>
          <p
            className="text-in mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            Issues arise every day. Outages are inevitable, but with the right approach,
            chaos isn&rsquo;t.
          </p>
        </div>
      </section>
    </main>
  );
}