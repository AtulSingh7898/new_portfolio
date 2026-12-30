import React, { useEffect, useRef, useState } from "react";

/* ---------- Content ---------- */
const EXPERIENCE = [
  {
    company: "Google",
    role: "Full-time UI designer at Google",
    period: "2016-2019",
    logo: (
      <span className="text-[1.65rem] font-medium tracking-tight sm:text-3xl">Google</span>
    ),
  },
  {
    company: "Grammarly",
    role: "Part-time Developer designer at Grammarly",
    period: "2016-2019",
    logo: (
      <span className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true">
          <circle cx="16" cy="16" r="16" fill="currentColor" />
          <path
            d="M19.4 21.6a6.4 6.4 0 1 1 2-9.2l-2.1 1.7a3.7 3.7 0 1 0 .6 4.2h-3.2v-2.6h6.1c.2 2.4-.3 4.3-1.4 5.9Z"
            fill="#fff"
          />
        </svg>
        <span className="text-xl font-semibold tracking-tight sm:text-2xl">grammarly</span>
      </span>
    ),
  },
  {
    company: "Airbnb",
    role: "Full-time UI designer at airbnb",
    period: "2016-2019",
    logo: (
      <span className="flex items-center gap-2">
        <svg
          viewBox="0 0 32 32"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 3.5c-1.5 0-2.6 1-3.4 2.6L5.4 20.5c-1.5 3.1.4 6 3.5 6 2.3 0 4.7-1.700 7.100-4.300 2.400 2.600 4.800 4.300 7.100 4.300 3.100 0 5-2.900 3.500-6L19.400 6.100C18.600 4.500 17.500 3.500 16 3.500Z" />
          <path d="M16 20.200c-2.200-2.700-3.300-4.700-3.300-6.500a3.300 3.300 0 0 1 6.600 0c0 1.800-1.100 3.800-3.300 6.500Z" />
        </svg>
        <span className="text-xl font-semibold tracking-tight sm:text-2xl">airbnb</span>
      </span>
    ),
  },
];

/* ---------- Hook ---------- */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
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
export default function Experience2() {
  const [ref, seen] = useInView();

  return (
    <main className="flex min-h-screen items-center bg-black p-3 sm:p-6">
      <style>{`
        @keyframes panelIn {
          from { opacity: 0; transform: translateY(40px) scale(.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(32px); filter: blur(10px); }
          to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
        }
        @keyframes lineGrow {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }

        .panel-in { animation: panelIn .9s cubic-bezier(.2,.7,.2,1) backwards; }
        .card-in  { animation: cardIn .9s cubic-bezier(.2,.7,.2,1) backwards; }
        .line-in  { animation: lineGrow .8s cubic-bezier(.2,.7,.2,1) .9s backwards; }

        @media (prefers-reduced-motion: reduce) {
          .panel-in, .card-in, .line-in { animation: none; }
        }
      `}</style>

      <section
        ref={ref}
        aria-label="Experience"
        className={`mx-auto w-full max-w-[1400px] rounded-[1.75rem] px-3 py-10 shadow-[0_20px_60px_rgba(255,255,255,0.06)]
                    sm:rounded-[2.5rem] sm:px-6 sm:py-16 lg:px-8 lg:py-24 ${seen ? "panel-in" : "opacity-0"}`}
      >
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
          {/* Intro card */}
          <div
            className={`flex flex-col justify-between rounded-[1.5rem] bg-white p-7 sm:rounded-[2rem] sm:p-12 ${
              seen ? "card-in" : "opacity-0"
            }`}
            style={{ animationDelay: "150ms" }}
          >
            <h2 className="text-4xl font-medium leading-[1.05] tracking-tight text-neutral-900 sm:text-5xl lg:text-[3.4rem]">
              Wanna see
              <br />
              my experience?
            </h2>

            <div className="mt-10 sm:mt-14">
              <a
                href="#contact"
                className="inline-flex items-center rounded-full bg-neutral-900 px-7 py-4 text-sm font-medium text-white
                           shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-all duration-300
                           hover:-translate-y-1 hover:bg-black hover:shadow-[0_16px_32px_rgba(0,0,0,0.3)]
                           active:translate-y-0 active:scale-95
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                Book a call
              </a>
            </div>
          </div>

          {/* Experience cards */}
          {EXPERIENCE.map((item, i) => (
            <article
              key={item.company}
              className={`group relative flex flex-col justify-center overflow-hidden rounded-[1.5rem] bg-white p-7 transition-all duration-500
                          hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] sm:rounded-[2rem] sm:p-12
                          ${seen ? "card-in" : "opacity-0"}`}
              style={{ animationDelay: `${300 + i * 150}ms` }}
            >
              <div className="text-neutral-400 transition-colors duration-500 group-hover:text-neutral-900">
                {item.logo}
              </div>

              <h3 className="mt-8 text-xl font-medium tracking-tight text-neutral-800 sm:mt-10 sm:text-2xl">
                {item.role}
              </h3>

              <p className="mt-6 text-sm text-neutral-600 sm:mt-8">{item.period}</p>

              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-neutral-900 transition-transform duration-500 group-hover:scale-x-100`}
              />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}