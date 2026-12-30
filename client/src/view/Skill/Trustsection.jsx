import React, { useEffect, useRef, useState } from "react";

const PROCESS = [
  {
    step: "01",
    title: "Scope & contract",
    text: "Written brief, milestone plan, and NDA if you need one. You know the stack, timeline, and what “done” means before any code is written.",
  },
  {
    step: "02",
    title: "Build in the open",
    text: "Private Git repo, staging URL, and weekly demos. You review working software — not slide decks — and can request changes at each milestone.",
  },
  {
    step: "03",
    title: "Ship to production",
    text: "Deployed on AWS or DigitalOcean with Docker, HTTPS, backups, and env-based secrets. I hand over source, docs, and admin access.",
  },
  {
    step: "04",
    title: "Support after launch",
    text: "Bug-fix window after go-live, optional retainer for features, and a clean handoff so your team (or the next freelancer) can continue.",
  },
];

const GUARANTEES = [
  {
    title: "You own the code",
    text: "Full source, repository, and IP transfer on final payment. No lock-in, no hidden licenses.",
  },
  {
    title: "NDA & confidentiality",
    text: "Client data, credentials, and product ideas stay private. I never reuse your business logic in other work.",
  },
  {
    title: "Milestone payments",
    text: "Pay per agreed milestone, not a vague hourly dump. Work pauses only if a milestone is unpaid — never mid-sprint surprises.",
  },
  {
    title: "Documented delivery",
    text: "README, env sample, API notes, and deploy steps so you are not dependent on me to run the product.",
  },
];

const PRACTICES = [
  {
    title: "Source control",
    points: [
      "Private Git repository from day one, with you as owner or admin",
      "Feature branches and readable commits so history is reviewable",
      "No force-push on main, and no client code sitting only on my laptop",
    ],
  },
  {
    title: "Environments",
    points: [
      "Separate local, staging, and production configs",
      ".env.example checked in; real secrets never committed",
      "Staging URL for review before anything hits production",
    ],
  },
  {
    title: "APIs & auth",
    points: [
      "REST endpoints with validation and consistent error responses",
      "Passwords hashed; sessions or JWTs with expiry and role checks",
      "CORS limited to your domains, not left open to the public internet",
    ],
  },
  {
    title: "Data safety",
    points: [
      "PostgreSQL, MySQL, or MongoDB chosen for the product, not by habit",
      "Schema changes through migrations, with a backup before risky updates",
      "Redis or Firebase only where caching or realtime actually helps",
    ],
  },
  {
    title: "Deploy & recovery",
    points: [
      "Dockerized app on AWS or DigitalOcean, HTTPS on by default",
      "Deploy from a known Git commit so a release can be rolled back",
      "Health check, env-based config, and a written restore path for backups",
    ],
  },
  {
    title: "Quality bar",
    points: [
      "Input validation, explicit error handling, and no silent failures",
      "Responsive UI, basic accessibility, and performance checked before launch",
      "README, API notes, and deploy steps included in the handoff",
    ],
  },
];

const LAYERS = [
  {
    layer: "Frontend",
    items: ["React", "Next.js", "JavaScript", "Tailwind CSS", "Accessible, responsive UI"],
  },
  {
    layer: "Backend",
    items: ["Node.js", "Python", "Django", "REST APIs", "Auth (JWT / sessions)"],
  },
  {
    layer: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase"],
  },
  {
    layer: "Mobile",
    items: ["Flutter", "Dart", "iOS + Android from one codebase"],
  },
  {
    layer: "Cloud & DevOps",
    items: ["AWS", "DigitalOcean", "Docker", "CI-ready deploys", "HTTPS & backups"],
  },
  {
    layer: "Quality",
    items: ["Code review", "Error handling", "Input validation", "Performance & SEO", "Staging before prod"],
  },
];

function useInView(threshold = 0.12) {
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

export default function TrustSection() {
  const [headRef, headSeen] = useInView();
  const [procRef, procSeen] = useInView(0.1);
  const [gridRef, gridSeen] = useInView(0.08);

  return (
    <section id="trust" className="relative overflow-hidden bg-[#050505] px-4 py-20 text-white sm:px-8 sm:py-28">
      <style>{`
        @keyframes rise {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .t-rise { animation: rise .85s cubic-bezier(.2,.7,.2,1) backwards; }
        @media (prefers-reduced-motion: reduce) {
          .t-rise { animation: none; }
        }
      `}</style>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <header ref={headRef} className="mx-auto max-w-3xl text-center">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.35em] text-emerald-400 sm:text-sm ${
              headSeen ? "t-rise" : "opacity-0"
            }`}
          >
            Freelance delivery
          </p>
          <h2
            className={`mt-4 text-3xl font-medium tracking-tight sm:text-5xl ${
              headSeen ? "t-rise" : "opacity-0"
            }`}
            style={{ animationDelay: "120ms" }}
          >
            Technical work you can trust
          </h2>
          <p
            className={`mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base ${
              headSeen ? "t-rise" : "opacity-0"
            }`}
            style={{ animationDelay: "220ms" }}
          >
            Clear process, production-grade stack, and a handoff that leaves you in control of the product —
            the way serious freelance clients expect to work.
          </p>
        </header>

        <ol ref={procRef} className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((item, i) => (
            <li
              key={item.step}
              className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 ${
                procSeen ? "t-rise" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <p className="text-sm font-medium tabular-nums text-indigo-300">{item.step}</p>
              <h3 className="mt-3 text-lg font-medium">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{item.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {GUARANTEES.map((g, i) => (
            <article
              key={g.title}
              className={`rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-indigo-500/[0.08] p-6 sm:p-8 ${
                procSeen ? "t-rise" : "opacity-0"
              }`}
              style={{ animationDelay: `${280 + i * 80}ms` }}
            >
              <h3 className="text-xl font-medium">{g.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">{g.text}</p>
            </article>
          ))}
        </div>

        <div ref={gridRef} className="mt-16 sm:mt-20">
          <h3
            className={`text-center text-2xl font-medium tracking-tight sm:text-3xl ${
              gridSeen ? "t-rise" : "opacity-0"
            }`}
          >
            Stack I use in client work
          </h3>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LAYERS.map((group, i) => (
              <li
                key={group.layer}
                className={`rounded-2xl border border-white/10 bg-black/40 p-6 ${
                  gridSeen ? "t-rise" : "opacity-0"
                }`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-300">{group.layer}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80 sm:text-sm"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 sm:mt-20">
          <h3 className="text-center text-2xl font-medium tracking-tight sm:text-3xl">
            How the engineering is run
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-white/60 sm:text-base">
            The same technical rules on every freelance engagement — so you can audit the work, keep the
            product after I leave, and hand it to another developer without starting over.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICES.map((group) => (
              <li key={group.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h4 className="text-lg font-medium">{group.title}</h4>
                <ul className="mt-4 space-y-3">
                  {group.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-white/65">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
