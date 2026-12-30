import React, { useEffect, useRef, useState } from "react";

/* ---------- Content ---------- */
const SKILLS = [
  {
    name: "Full-stack web apps",
    detail: "React, Next.js, Node.js, and Django — from UI to database, ready for real users.",
  },
  {
    name: "REST APIs & integrations",
    detail: "Documented endpoints, webhooks, payments, and third-party tools wired cleanly.",
  },
  {
    name: "Databases & caching",
    detail: "PostgreSQL, MySQL, MongoDB, Redis, and Firebase modeled for scale and backups.",
  },
  {
    name: "Cloud & Docker deploys",
    detail: "AWS and DigitalOcean with containers, HTTPS, env secrets, and a staging URL.",
  },
  {
    name: "Flutter mobile apps",
    detail: "One Dart codebase for iOS and Android, talking to the same backend as the web app.",
  },
  {
    name: "Auth & security basics",
    detail: "Login, roles, input validation, and no secrets in the repo — client data stays protected.",
  },
  {
    name: "Performance & SEO",
    detail: "Fast loads, accessible UI, and pages that search engines and customers can actually use.",
  },
  {
    name: "Client communication",
    detail: "Weekly demos, written updates, and a milestone plan so you always know what ships next.",
  },
];

const NAV = ["Hero", "Skill", "Trust", "Project", "Experience", "Contact"];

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

/* ---------- Icons ---------- */
const Asterisk = () => (
  <svg viewBox="0 0 24 24" className="spin-slow h-5 w-5 stroke-white" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7" />
  </svg>
);

const LinkedIn = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
    <rect width="24" height="24" rx="4" fill="#fff" />
    <path
      fill="#111"
      d="M5.3 9.5h2.7V18H5.3V9.5Zm1.35-4.2a1.57 1.57 0 1 1 0 3.14 1.57 1.57 0 0 1 0-3.14ZM9.8 9.5h2.6v1.17h.04c.36-.69 1.25-1.41 2.57-1.41 2.75 0 3.26 1.81 3.26 4.16V18h-2.7v-4.03c0-.96-.02-2.2-1.34-2.2-1.34 0-1.55 1.05-1.55 2.13V18H9.8V9.5Z"
    />
  </svg>
);

/* ---------- Floating nav ---------- */
function FloatingNav() {
  const [active, setActive] = useState("Skill");
  return (
    <nav
      aria-label="Sections"
      className="nav-in fixed bottom-4 left-1/2 z-50 flex max-w-[94vw] -translate-x-1/2 items-center gap-3 rounded-full
                 border border-white/10 bg-white/[0.06] px-4 py-3 shadow-[0_10px_50px_rgba(90,90,200,0.25)]
                 backdrop-blur-xl sm:gap-6 sm:px-6"
    >
      <a href="#hero" className="flex shrink-0 items-center gap-2 text-white">
        <Asterisk />
        <span className="text-base font-medium">AS</span>
      </a>

      <ul className="no-scrollbar flex items-center gap-4 overflow-x-auto sm:gap-6">
        {NAV.map((item) => (
          <li key={item} className="shrink-0">
            <a
              href={`#${item.toLowerCase()}`}
              onClick={() => setActive(item)}
              className={`relative text-xs transition-colors duration-300 sm:text-sm ${
                active === item ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {item}
              <span
                className={`absolute -bottom-1.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-indigo-300 transition-all duration-300 ${
                  active === item ? "w-4 opacity-100" : "w-0 opacity-0"
                }`}
              />
            </a>
          </li>
        ))}
      </ul>

      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className="ml-1 shrink-0 transition-transform duration-300 hover:scale-110"
      >
        <LinkedIn />
      </a>
    </nav>
  );
}

/* ---------- Page ---------- */
export default function SkillsList() {
  const [active, setActive] = useState(0);
  const [gridRef, seen] = useInView(0.1);
  const sectionRef = useRef(null);

  /* Cursor spotlight */
  const onMove = (e) => {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <main
      ref={sectionRef}
      onMouseMove={onMove}
      id="skill"
      className="relative min-h-screen overflow-hidden bg-black px-4 pb-36 pt-16 text-white sm:px-8 sm:pt-20"
      style={{ "--mx": "20%", "--my": "35%" }}
    >
      <style>{`
        @keyframes rise {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          from { background-position: 0% 50%; }
          to   { background-position: 200% 50%; }
        }
        @keyframes navIn {
          from { opacity: 0; transform: translate(-50%, 40px); }
          to   { opacity: 1; transform: translate(-50%, 0); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .head-rise  { animation: rise .9s cubic-bezier(.2,.7,.2,1) backwards; }
        .shimmer    { background-size: 200% 100%; animation: shimmer 6s linear infinite; }
        .item-in    { animation: rise .8s cubic-bezier(.2,.7,.2,1) backwards; }
        .nav-in     { animation: navIn .9s cubic-bezier(.2,.7,.2,1) .6s backwards; }
        .spin-slow  { animation: spin 10s linear infinite; }
        .spotlight  { background: radial-gradient(420px circle at var(--mx) var(--my), rgba(120,120,255,0.12), transparent 70%); }
        .no-scrollbar { scrollbar-width: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }

        @media (prefers-reduced-motion: reduce) {
          .head-rise, .shimmer, .item-in, .nav-in, .spin-slow { animation: none; }
        }
      `}</style>

      {/* Spotlight that follows the cursor */}
      <div className="spotlight pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <header className="text-center">
          <h1
            className="head-rise shimmer bg-gradient-to-r from-white via-neutral-500 to-white bg-clip-text text-5xl font-semibold
                       tracking-tight text-transparent sm:text-6xl"
          >
            Skills
          </h1>
          <p
            className="head-rise mt-5 text-sm text-slate-300/80 [text-shadow:0_0_18px_rgba(120,160,255,0.35)] sm:text-base"
            style={{ animationDelay: "150ms" }}
          >
            Production skills I use on freelance projects — so you know exactly what you are hiring.
          </p>
        </header>

        {/* List */}
        <ul
          ref={gridRef}
          className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-x-16 sm:mt-20 md:grid-cols-2 lg:gap-x-[60px]"
        >
          {SKILLS.map((skill, i) => {
            const on = active === i;
            return (
              <li
                key={skill.name}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group relative cursor-default py-5 outline-none sm:py-7 ${seen ? "item-in" : "opacity-0"}`}
                style={{ animationDelay: `${i * 110}ms` }}
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span
                    className={`text-4xl font-light tabular-nums transition-colors duration-500 sm:text-6xl ${
                      on ? "text-white/80" : "text-white/35"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  <div className={`min-w-0 transition-transform duration-500 ${on ? "translate-x-2" : ""}`}>
                    <span className="text-lg sm:text-2xl">{skill.name}</span>
                    <p
                      className={`mt-2 max-w-md text-sm leading-relaxed text-slate-400 transition-opacity duration-500 sm:text-base ${
                        on ? "opacity-100" : "opacity-70"
                      }`}
                    >
                      {skill.detail}
                    </p>
                  </div>
                </div>

                {/* line: grey base + indigo fill that grows from the left */}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/20" />
                <span
                  className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-indigo-300 shadow-[0_0_12px_rgba(165,180,252,0.7)]
                              transition-transform duration-700 ease-out ${on ? "scale-x-100" : "scale-x-0"}`}
                />
              </li>
            );
          })}
        </ul>
      </div>

      <FloatingNav />
    </main>
  );
}