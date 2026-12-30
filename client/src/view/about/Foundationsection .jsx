import React, { useEffect, useRef, useState } from "react";

/* ---------- Icon glyphs (drawn on the front tile, centered near 43,55) ---------- */
const GLYPHS = {
  insights: (
    <g stroke="#fff" strokeWidth="4.5" strokeLinecap="round">
      <path d="M32 62V50" />
      <path d="M43 62V42" />
      <path d="M54 62V55" />
    </g>
  ),
  catalog: (
    <g>
      <path d="M52 36 62 36 62 46Z" fill="#fff" opacity=".9" transform="translate(-7 -2)" />
      <path d="M33 52H53M33 62H47" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
    </g>
  ),
  integrations: (
    <g stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M43 42V68" />
      <path d="M32 58 43 69 54 58" />
    </g>
  ),
  workflows: (
    <g>
      <path d="M35 62C42 62 42 48 52 48" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="33" cy="63" r="5" fill="#fff" />
      <circle cx="54" cy="47" r="5.5" fill="#fff" />
    </g>
  ),
  ai: (
    <g fill="#fff">
      <path d="M43 36Q45 52 59 55Q45 58 43 74Q41 58 27 55Q41 52 43 36Z" />
      <path d="M62 40 63.5 44 67.5 45.5 63.5 47 62 51 60.5 47 56.5 45.5 60.5 44Z" />
    </g>
  ),
};

function Icon({ name, dark, uid }) {
  return (
    <svg viewBox="0 0 96 96" className="h-20 w-20 sm:h-24 sm:w-24" aria-hidden="true">
      <defs>
        <linearGradient id={`b-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4c6ff" />
          <stop offset="1" stopColor="#6e72ee" />
        </linearGradient>
        <linearGradient id={`f-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={dark ? "#26264f" : "#7b7ff5"} />
          <stop offset="1" stopColor={dark ? "#07071a" : "#3a33b5"} />
        </linearGradient>
      </defs>
      <rect x="24" y="8" width="54" height="54" rx="17" fill={`url(#b-${uid})`} opacity=".9" transform="rotate(8 51 35)" />
      <rect x="14" y="26" width="58" height="58" rx="18" fill={`url(#f-${uid})`} stroke="#fff" strokeOpacity=".3" />
      {GLYPHS[name]}
    </svg>
  );
}

/* ---------- Content ---------- */
const ITEMS = [
  {
    key: "insights",
    title: "Insights",
    text: "Identify patterns, cut through the noise, and speed up response times.",
    rot: 4,
    cls: "lg:col-start-2",
  },
  {
    key: "catalog",
    title: "Catalog",
    text: "Access the right and relevant context for your team instantly.",
    rot: -5,
    cls: "",
  },
  {
    key: "integrations",
    title: "Integrations",
    text: "Bring together the tools you already use and take action from one place.",
    rot: -6,
    cls: "lg:-mt-10",
    dark: true,
  },
  {
    key: "workflows",
    title: "Workflows",
    text: "Automate incident handling and maintain consistency at scale.",
    rot: 0,
    cls: "lg:-mt-10",
    dark: true,
  },
  {
    key: "ai",
    title: "AI",
    text: "Intelligence, context, and power at the heart of every incident.",
    rot: 5,
    cls: "sm:col-span-2 sm:justify-self-center sm:w-[calc(50%-0.5rem)] lg:col-span-1 lg:justify-self-stretch lg:w-auto lg:-mt-10",
  },
];

/* ---------- Hook ---------- */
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

/* ---------- Page ---------- */
export default function FoundationSection() {
  const [ref, seen] = useInView();
  const [active, setActive] = useState(2); // Integrations highlighted by default

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-4 py-16 text-white sm:px-8 sm:py-24">
      <style>{`
        .fcard {
          --k: .5;
          transform: rotate(calc(var(--r) * var(--k) * 1deg));
          transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s;
        }
        @media (min-width: 1024px) { .fcard { --k: 1; } }
        .fcard:hover, .fcard:focus-visible {
          transform: rotate(0deg) translateY(-10px) scale(1.04);
          z-index: 20;
        }

        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-70px) rotate(calc(var(--r) * var(--k) * 4deg)) scale(.9); }
          to   { opacity: 1; transform: translateY(0) rotate(calc(var(--r) * var(--k) * 1deg)) scale(1); }
        }
        @keyframes headIn {
          from { opacity: 0; transform: translateY(24px); filter: blur(6px); }
          to   { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes bob {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-7px); }
        }
        @keyframes haze {
          0%, 100% { opacity: .5; transform: translate(-50%, 0) scale(1); }
          50%      { opacity: .9; transform: translate(-50%, 10px) scale(1.1); }
        }

        .fcard-in  { animation: dropIn .9s cubic-bezier(.2,.8,.2,1) backwards; }
        .head-in   { animation: headIn .9s cubic-bezier(.2,.7,.2,1) backwards; }
        .icon-bob  { animation: bob 4s ease-in-out infinite; }
        .haze      { animation: haze 8s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .fcard-in, .head-in, .icon-bob, .haze { animation: none; }
          .fcard, .fcard:hover { transition: none; }
        }
      `}</style>

      {/* Soft glow */}
      <div className="haze pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[130px] sm:h-[40rem] sm:w-[40rem]" />

      <div ref={ref} className="relative mx-auto max-w-6xl">
        <h1 className={`head-in text-center text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl ${seen ? "" : "opacity-0"}`}>
          Built on a solid foundation
        </h1>

        <ul className="mt-14 grid grid-cols-1 gap-4 sm:mt-20 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
          {ITEMS.map((item, i) => {
            const on = active === i;
            return (
              <li
                key={item.key}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                style={{ "--r": item.rot, animationDelay: `${300 + i * 130}ms` }}
                className={`fcard relative flex min-h-[17rem] flex-col items-center justify-center overflow-hidden
                            rounded-[2rem] border border-white/5 bg-gradient-to-b from-[#1b1b21] to-[#2b2a68]
                            p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.6)] outline-none
                            focus-visible:ring-2 focus-visible:ring-indigo-300
                            lg:col-span-2 lg:aspect-[1/0.98] lg:min-h-0 lg:p-8
                            ${seen ? "fcard-in" : "opacity-0"} ${item.cls}`}
              >
                {/* Highlight layer */}
                <span
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-[#4b56da] to-[#3b3fbd]
                              transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}
                />

                <div className="relative flex flex-col items-center">
                  <div className="icon-bob" style={{ animationDelay: `${-i * 0.8}s` }}>
                    <Icon name={item.key} dark={item.dark} uid={item.key} />
                  </div>
                  <h2 className="mt-4 text-lg font-medium sm:text-xl">{item.title}</h2>
                  <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-white/80">
                    {item.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}