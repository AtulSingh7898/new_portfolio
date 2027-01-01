import React, { useEffect, useRef, useState } from "react";
import images1 from "../../assets/about/jeferson-da-paulino-1fhzUGpPk5I-unsplash.jpg";
import images2 from "../../assets/about/lee-campbell-DtDlVpy-vvQ-unsplash.jpg";
import images3 from "../../assets/about/joshua-aragon-BMnhuwFYr7w-unsplash.jpg";

/* ---------- Put your image URLs / imports here ---------- */
const IMAGES = {
  team: images1, // e.g. "/images/team.jpg"
  laptop: images2, // e.g. "/images/laptop.jpg"
  hands: images3, // e.g. "/images/hands.jpg"
};

/* ---------- Hooks ---------- */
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

function useCountUp(target, active, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return setValue(target);
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return value;
}

/* ---------- Small components ---------- */
function Reveal({ children, delay = 0, className = "" }) {
  const [ref, seen] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal ${seen ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Img({ src, alt, className = "" }) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400
                     transition-transform duration-700 group-hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="h-12 w-12 stroke-slate-500" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <circle cx="9" cy="10" r="1.8" />
            <path d="m21 16-5-5-9 9" />
          </svg>
        </div>
      )}
    </div>
  );
}

function Stat({ target, suffix, label, active }) {
  const n = useCountUp(target, active);
  return (
    <div className="text-center">
      <p className="bg-gradient-to-r from-[#3da0ff] to-[#6fc3ff] bg-clip-text text-4xl font-bold tabular-nums text-transparent sm:text-5xl">
        {n}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-white sm:text-lg">{label}</p>
    </div>
  );
}

function StatsCard() {
  const [ref, seen] = useInView(0.4);
  return (
    <div
      ref={ref}
      className="relative grid grid-cols-2 gap-4 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0058] px-4 py-10 sm:py-12"
    >
      <div className="blob-slide pointer-events-none absolute left-0 top-0 h-full w-1/3 bg-purple-500/40 blur-3xl" />
      <div className="relative"><Stat target={50} suffix="+" label="Projects Delivered" active={seen} /></div>
      <div className="relative"><Stat target={100} suffix="%" label="Client Satisfaction" active={seen} /></div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function AboutSection() {
  return (
    <main className="min-h-screen bg-black px-4 py-16 sm:px-8 sm:py-24">
      <style>{`
        .reveal { opacity: 0; transform: translateY(32px); transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }
        .reveal.in { opacity: 1; transform: none; }

        @keyframes blobA {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%      { transform: translate(24px, 30px) scale(1.15); }
        }
        @keyframes blobB {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%      { transform: translate(-28px, -24px) scale(1.12); }
        }
        @keyframes slide {
          0%, 100% { transform: translateX(40%); opacity: .5; }
          50%      { transform: translateX(160%); opacity: .9; }
        }
        .blob-a { animation: blobA 9s ease-in-out infinite; }
        .blob-b { animation: blobB 11s ease-in-out infinite; }
        .blob-slide { animation: slide 8s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .reveal { opacity: 1; transform: none; transition: none; }
          .blob-a, .blob-b, .blob-slide { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <Reveal className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">About Us</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/70 sm:mt-6 sm:text-lg">
            A forward-thinking tech company in Dhaka delivering modern, scalable, and
            high-impact software solutions that drive digital transformation.
          </p>
        </Reveal>

        {/* Cards */}
        <section className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-[1.65fr_1fr_1fr]">
          {/* Column 1: photo + stats */}
          <div className="flex flex-col gap-5 md:col-span-2 lg:col-span-1">
            <Reveal>
              <Img
                src={IMAGES.team}
                alt="Team collaborating around a laptop"
                className="aspect-[790/543] rounded-[2rem]"
              />
            </Reveal>
            <Reveal delay={150} className="flex-1">
              <StatsCard />
            </Reveal>
          </div>

          {/* Column 2: purple card */}
          <Reveal delay={200} className="h-full">
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#e5dbfb] to-[#e8dcfc] p-6 text-center sm:p-8">
              <div className="blob-a pointer-events-none absolute -left-16 -top-10 h-64 w-64 rounded-full bg-[#c99bf7]/70 blur-3xl" />
              <div className="blob-b pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[#c99bf7]/70 blur-3xl" />

              <div className="relative">
                <h2 className="text-2xl font-medium leading-snug text-[#12085a] sm:text-3xl">
                  Empowering
                  <br />
                  Businesses
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#1b1530]">
                  We build innovative technology solutions that create long-term value
                  and give companies a sustainable competitive advantage.
                </p>
              </div>

              <Img
                src={IMAGES.laptop}
                alt="Person working on a laptop"
                className="relative mt-8 aspect-square rounded-[1.75rem]"
              />
            </article>
          </Reveal>

          {/* Column 3: blue card */}
          <Reveal delay={350} className="h-full">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#c0e3fb] to-[#a6d3f6] p-6 text-center sm:p-8">
              <div className="blob-b pointer-events-none absolute -left-16 -top-10 h-64 w-64 rounded-full bg-[#5aa9ec]/60 blur-3xl" />
              <div className="blob-a pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[#5aa9ec]/60 blur-3xl" />

              <Img
                src={IMAGES.hands}
                alt="Team joining hands"
                className="relative aspect-[405/388] rounded-[1.75rem]"
              />

              <div className="relative mt-8 flex-1">
                <h2 className="text-2xl font-medium leading-snug text-[#173a5e] sm:text-3xl">
                  Proven, Reliable &amp;
                  <br />
                  Responsive Team
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#10182b]">
                  A skilled team with a strong track record, agile development workflow,
                  24/7 support, and dependable maintenance—ensuring smooth, successful
                  project delivery.
                </p>
              </div>
            </article>
          </Reveal>
        </section>
      </div>
    </main>
  );
}