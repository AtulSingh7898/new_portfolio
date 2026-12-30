import React, { useEffect, useRef, useState } from "react";

/* ---------- Content ---------- */
const BRAND = {
  name: "COZYDIADORA",
  email: "HELLO@COZY.COM",
  year: 2026,
};

/**
 * Pills are placed on a 1044 x 639 stage.
 * x / y = centre of the pill in % of the stage, w / h = size in % of the stage,
 * r = rotation in degrees.
 */
const PILLS = [
  { label: "FOLLOW ME!", href: "#", x: 47.7, y: 31.6, w: 34.5, h: 17.7, r: 0 },
  { label: "👀🤩", href: "#", x: 73.6, y: 34.3, w: 16, h: 17.7, r: 30, emoji: true },
  { label: "INSTAGRAM", href: "https://instagram.com", x: 36, y: 49.6, w: 31, h: 17.7, r: 18 },
  { label: "DRIBBBLE", href: "https://dribbble.com", x: 66.2, y: 53.5, w: 28, h: 17.5, r: 0 },
  { label: "BEHANCE", href: "https://behance.net", x: 30.5, y: 71, w: 28.2, h: 17.5, r: 0 },
  { label: "LINKEDIN", href: "https://linkedin.com", x: 58.2, y: 71, w: 27.5, h: 17.5, r: 0 },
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

/* ---------- Pieces ---------- */
function Logo() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 sm:h-10 sm:w-10" fill="none" aria-hidden="true">
      <path
        d="M31 9.5A15 15 0 1 0 31 30.500"
        stroke="#262626"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M31 30.500A15 15 0 0 1 20 35" stroke="#a3a3a3" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Page ---------- */
export default function Connect() {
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
        @keyframes rise {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pillPop {
          from { opacity: 0; transform: scale(.3) rotate(calc(var(--r) - 25deg)); }
          to   { opacity: 1; transform: scale(1) rotate(var(--r)); }
        }
        @keyframes pillFloat {
          0%, 100% { transform: translateY(0) rotate(var(--r)); }
          50%      { transform: translateY(-7px) rotate(calc(var(--r) + 1.5deg)); }
        }

        .panel-in { animation: panelIn .9s cubic-bezier(.2,.7,.2,1) backwards; }
        .card-in  { animation: cardIn .9s cubic-bezier(.2,.7,.2,1) backwards; }
        .rise-in  { animation: rise .8s cubic-bezier(.2,.7,.2,1) backwards; }
        .pill {
          transform: rotate(var(--r));
          animation:
            pillPop .8s cubic-bezier(.2,.9,.3,1.3) var(--d) backwards,
            pillFloat var(--f) ease-in-out calc(var(--d) + .9s) infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .panel-in, .card-in, .rise-in, .pill { animation: none; }
        }
      `}</style>

      <section
        ref={ref}
        aria-label="Connect"
        className={`mx-auto w-full max-w-[1400px] rounded-[1.75rem] bg-[#f7f7f7] p-3 shadow-[0_20px_60px_rgba(255,255,255,0.06)]
                    sm:rounded-[2.5rem] sm:p-6 lg:p-8 ${seen ? "panel-in" : "opacity-0"}`}
      >
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-[0.68fr_1fr]">
          {/* Left: headline + email */}
          <div
            className={`flex min-h-[380px] flex-col justify-between gap-16 rounded-[1.5rem] bg-white p-7 sm:rounded-[2rem] sm:p-12 lg:min-h-0 ${
              seen ? "card-in" : "opacity-0"
            }`}
            style={{ animationDelay: "150ms" }}
          >
            <h2 className="text-[3.2rem] font-medium leading-[0.95] tracking-tighter text-neutral-900 sm:text-7xl lg:text-[5.2rem]">
              Let’s connect and chat
            </h2>

            <a
              href={`mailto:${BRAND.email}`}
              className="group inline-flex w-fit items-center gap-3 text-base text-neutral-800 sm:text-xl
                         focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-4"
            >
              <span className="tracking-tight">{BRAND.email}</span>
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-white
                           shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition-all duration-300
                           group-hover:-translate-y-0.5 group-hover:rotate-45 group-hover:bg-black sm:h-12 sm:w-12"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
          </div>

          {/* Right: teal card with floating pills */}
          <div
            className={`relative aspect-[1/0.72] overflow-hidden rounded-[1.5rem] bg-[#5aa7ba] sm:rounded-[2rem] lg:aspect-auto lg:min-h-[420px] ${
              seen ? "card-in" : "opacity-0"
            }`}
            style={{ animationDelay: "300ms" }}
          >
            <div className="absolute left-1/2 top-1/2 aspect-[1044/639] w-[138%] -translate-x-1/2 -translate-y-1/2 [container-type:inline-size] sm:w-[110%] lg:w-full lg:max-h-full">
              {PILLS.map((p, i) => (
                <div
                  key={p.label}
                  className="absolute"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: `${p.w}%`,
                    height: `${p.h}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <a
                    href={p.href}
                    target={p.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={p.emoji ? "Say hi" : p.label}
                    className={`pill flex h-full w-full items-center justify-center rounded-full border-[0.3cqw] border-white text-white
                                transition-colors duration-300 hover:bg-white hover:text-[#5aa7ba]
                                focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#5aa7ba]
                                ${seen ? "" : "opacity-0"}`}
                    style={{
                      "--r": `${p.r}deg`,
                      "--d": `${600 + i * 130}ms`,
                      "--f": `${4.5 + (i % 3) * 0.9}s`,
                      fontSize: p.emoji ? "4.2cqw" : "4.1cqw",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {p.label}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className={`mt-3 grid grid-cols-2 items-center gap-y-3 rounded-[1.5rem] bg-white/70 px-4 py-4 sm:mt-4 sm:grid-cols-3 sm:rounded-[2rem] sm:px-6 sm:py-5 ${
            seen ? "rise-in" : "opacity-0"
          }`}
          style={{ animationDelay: "900ms" }}
        >
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="text-xs font-semibold tracking-tight text-neutral-800 sm:text-sm">{BRAND.name}</span>
          </div>

          <p className="order-3 col-span-2 text-center text-xs text-neutral-600 sm:order-none sm:col-span-1 sm:text-sm">
            &copy;{BRAND.year}
          </p>

          <a
            href="#contact"
            className="justify-self-end rounded-full bg-[#363838] px-5 py-3 text-sm font-medium text-white
                       shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition-all duration-300
                       hover:-translate-y-1 hover:bg-black active:translate-y-0 active:scale-95
                       focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            Book a call
          </a>
        </div>
      </section>
    </main>
  );
}