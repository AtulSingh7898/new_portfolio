import React from "react";

export default function Finalsection() {
  return (
    <main className="min-h-[700px] bg-black">
      <style>{`
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(28px); filter: blur(8px); }
          to   { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes glowDrift {
          0%, 100% { transform: translateX(-50%) translateY(0) scale(1); opacity: .9; }
          50%      { transform: translateX(-40%) translateY(20px) scale(1.12); opacity: 1; }
        }
        @keyframes shapeFloatA {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-14px); }
        }
        @keyframes shapeFloatB {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(14px); }
        }
        @keyframes dotsPan {
          from { background-position: 0 0; }
          to   { background-position: 28px 28px; }
        }
        @keyframes textShine {
          0%   { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes btnSheen {
          from { transform: translateX(-130%) skewX(-20deg); }
          to   { transform: translateX(230%) skewX(-20deg); }
        }
        @keyframes btnPulse {
          0%, 100% { box-shadow: 0 10px 30px rgba(37,99,235,.45), 0 0 0 0 rgba(96,140,255,.45); }
          50%      { box-shadow: 0 10px 30px rgba(37,99,235,.45), 0 0 0 12px rgba(96,140,255,0); }
        }

        .rise     { opacity: 0; animation: riseIn .9s cubic-bezier(.2,.7,.2,1) forwards; }
        .glow     { animation: glowDrift 9s ease-in-out infinite; }
        .shape-a  { animation: shapeFloatA 8s ease-in-out infinite; }
        .shape-b  { animation: shapeFloatB 9s ease-in-out infinite; }
        .dots {
          background-image: radial-gradient(rgba(255,255,255,.22) 1px, transparent 1px);
          background-size: 28px 28px;
          animation: dotsPan 14s linear infinite;
          -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 85%);
                  mask-image: radial-gradient(ellipse at center, #000 30%, transparent 85%);
        }
        .gradient-text {
          background: linear-gradient(90deg, #4f7dff, #8fb0ff, #4f7dff);
          background-size: 200% 100%;
          -webkit-background-clip: text;
                  background-clip: text;
          color: transparent;
          animation: textShine 5s linear infinite;
        }
        .cta { animation: btnPulse 2.8s ease-in-out infinite; }
        .cta::after {
          content: ""; position: absolute; top: 0; bottom: 0; width: 40%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.35), transparent);
          transform: translateX(-130%) skewX(-20deg);
        }
        .cta:hover::after { animation: btnSheen .8s ease; }

        @media (prefers-reduced-motion: reduce) {
          .rise, .glow, .shape-a, .shape-b, .dots, .gradient-text, .cta { animation: none; opacity: 1; filter: none; }
          .cta:hover::after { animation: none; }
        }
      `}</style>

      <section className="relative isolate flex min-h-[500px] items-center justify-center overflow-hidden bg-gradient-to-b from-[#0b1a4a] via-[#0a1436] to-black px-5 py-24 sm:px-8">
        {/* Top glow */}
        <div
          className="glow pointer-events-none absolute -top-40 left-[60%] -z-10 h-[28rem] w-[28rem] rounded-full
                     bg-black blur-[110px] sm:h-[36rem] sm:w-[36rem] lg:h-[44rem] lg:w-[44rem]"
        />

        {/* Dot grid */}
        <div className="dots pointer-events-none absolute inset-0 -z-10" />

        {/* Left parallelogram */}
        <div
          className="shape-a pointer-events-none absolute -left-16 -top-10 -z-10 h-56 w-56 border border-white/10
                     bg-black/[0.05] sm:-left-10 sm:h-80 sm:w-80 lg:left-0 lg:h-[26rem] lg:w-[26rem]"
          style={{ clipPath: "polygon(0 0, 85% 0, 100% 18%, 65% 100%, 0 100%)" }}
        />

        {/* Right parallelogram */}
        <div
          className="shape-b pointer-events-none absolute -bottom-10 -right-10 -z-10 h-56 w-48 border border-white/10
                     bg-white/[0.05] sm:h-80 sm:w-64 lg:right-0 lg:h-[24rem] lg:w-[22rem]"
          style={{ clipPath: "polygon(25% 0, 100% 0, 100% 100%, 0 100%)" }}
        />

        {/* Content */}
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <h1
            className="rise text-4xl font-medium leading-[1.1] tracking-tight text-white
                       sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Turn workflow into
            <br />
            <span className="gradient-text">AI agent</span> automations.
          </h1>

          <p
            className="rise mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:mt-8 sm:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            Powerful and production-ready, our cloud platform has the solutions
            you need to succeed.
          </p>

          <a
            href="#get-started"
            className="rise cta group relative mt-10 inline-flex items-center gap-2 overflow-hidden rounded-full
                       bg-gradient-to-b from-blue-500 to-blue-700 px-8 py-4 text-base font-medium text-white
                       transition-transform duration-300 hover:-translate-y-0.5 active:scale-95
                       focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black
                       sm:mt-12"
            style={{ animationDelay: "400ms" }}
          >
            Get started
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 stroke-white transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 6 6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>
    </main>
  );
}