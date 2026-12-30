import React, { useState, useRef, useLayoutEffect } from "react";

/* ---------- Content ---------- */
const TABS = ["General", "Technical", "Pricing"];

const FAQS = {
  General: [
    {
      q: "How do you work with freelance clients?",
      a: "We agree a written scope, milestones, and timeline first. You get a private repo, a staging URL, and weekly demos. Final source, docs, and hosting access are handed over on last payment.",
    },
    {
      q: "Will I own the code and the product?",
      a: "Yes. You own the repository, the intellectual property, and the production accounts. I do not keep a license that blocks you from hiring someone else later.",
    },
    {
      q: "Can you sign an NDA?",
      a: "Yes. I sign NDAs before looking at confidential product details, customer data, or credentials.",
    },
    {
      q: "How do we communicate during the project?",
      a: "Email, chat, and short video calls. You get a written update each week with what shipped, what is next, and any blocker that needs a decision from you.",
    },
    {
      q: "What happens after launch?",
      a: "A bug-fix window is included after go-live. After that you can retain me for features and maintenance, or take the documented codebase in-house.",
    },
  ],
  Technical: [
    {
      q: "What stack do you actually ship with?",
      a: "Frontend: React, Next.js, JavaScript, Tailwind. Backend: Node.js, Python, Django, REST APIs. Data: PostgreSQL, MySQL, MongoDB, Redis, Firebase. Mobile: Flutter. Cloud: AWS, DigitalOcean, Docker.",
    },
    {
      q: "Do you deploy to production or only send files?",
      a: "I deploy. Staging first, then production with HTTPS, environment variables, and a backup plan. You get the steps written down so your team can repeat the deploy.",
    },
    {
      q: "Can you work with our existing codebase?",
      a: "Yes. I start with a short audit of the repo, then agree a safe change plan so we do not break what already works.",
    },
    {
      q: "How do you handle security?",
      a: "Secrets stay in env files, not in git. Auth, role checks, and input validation are part of the build. Client data is not reused on other projects.",
    },
    {
      q: "Do you write tests and documentation?",
      a: "Critical paths are covered, plus a README, env sample, and API notes. The goal is a handoff another developer can continue without guessing.",
    },
  ],
  Pricing: [
    {
      q: "How does pricing work?",
      a: "Fixed price per milestone for a defined scope. Hourly is only used for open-ended support. You approve the plan before work starts.",
    },
    {
      q: "When do I pay?",
      a: "A kickoff deposit, then payment at each milestone after you review the staging build. The last payment is due when production is live and source is transferred.",
    },
    {
      q: "What if the scope changes?",
      a: "New work is estimated in writing and added as a new milestone. I do not silently expand the original quote.",
    },
    {
      q: "How many revisions are included?",
      a: "Each milestone includes a review round on staging. Extra redesigns or new features are quoted separately so the original date stays honest.",
    },
  ],
};

/* ---------- Icons ---------- */
const Chevron = ({ open }) => (
  <svg
    viewBox="0 0 24 24"
    className={`h-5 w-5 shrink-0 stroke-white/50 transition-transform duration-300 ${
      open ? "rotate-180 stroke-white" : ""
    }`}
    fill="none"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/* ---------- Tabs with sliding pill ---------- */
function Tabs({ active, onChange }) {
  const refs = useRef([]);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const update = () => {
      const el = refs.current[TABS.indexOf(active)];
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [active]);

  return (
    <div
      role="tablist"
      className="relative inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1"
    >
      <span
        className="absolute top-1 bottom-1 rounded-full bg-gradient-to-b from-blue-500 to-blue-700
                   shadow-[0_6px_20px_rgba(37,99,235,0.45)] transition-all duration-300 ease-out"
        style={{ left: pill.left, width: pill.width }}
      />
      {TABS.map((t, i) => (
        <button
          key={t}
          ref={(el) => (refs.current[i] = el)}
          role="tab"
          aria-selected={active === t}
          onClick={() => onChange(t)}
          className={`relative z-10 rounded-full px-4 py-2 text-sm sm:px-6 sm:text-base transition-colors duration-300
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
                      ${active === t ? "text-white" : "text-white/60 hover:text-white"}`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

/* ---------- Accordion item ---------- */
function Item({ q, a, open, onToggle, index }) {
  return (
    <div
      style={{ animationDelay: `${index * 80}ms` }}
      className={`faq-in rounded-2xl border transition-all duration-500
        ${
          open
            ? "border-white/10 bg-gradient-to-b from-white/[0.04] to-blue-500/[0.14] shadow-[0_20px_50px_rgba(37,99,235,0.15)]"
            : "border-transparent hover:bg-white/[0.03]"
        }`}
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left sm:px-8 sm:py-6
                   focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        <span className="text-base font-medium text-white sm:text-lg">{q}</span>
        <Chevron open={open} />
      </button>

      {/* Smooth height animation using grid rows */}
      <div
        className={`grid transition-all duration-500 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-6 text-sm leading-relaxed text-white/55 sm:px-8 sm:text-base">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function FaqSection() {
  const [tab, setTab] = useState("General");
  const [openIndex, setOpenIndex] = useState(1);

  const switchTab = (t) => {
    setTab(t);
    setOpenIndex(0);
  };

  return (
    <main className="min-h-screen bg-black px-4 py-16 text-white sm:px-8 sm:py-24">
      <style>{`
        @keyframes faqIn {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes headIn {
          from { opacity: 0; transform: translateY(24px); filter: blur(6px); }
          to   { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .faq-in  { opacity: 0; animation: faqIn .6s cubic-bezier(.2,.7,.2,1) forwards; }
        .head-in { opacity: 0; animation: headIn .8s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .faq-in, .head-in { animation: none; opacity: 1; }
        }
      `}</style>

      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="head-in">
            <p className="text-sm font-medium text-blue-500 sm:text-base">FAQs</p>
            <h1 className="mt-3 text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Frequently
              <br />
              Asked Question
            </h1>
          </div>

          <div className="head-in" style={{ animationDelay: "150ms" }}>
            <Tabs active={tab} onChange={switchTab} />
          </div>
        </header>

        {/* Accordion — key remounts the list so items animate in on tab change */}
        <section
          key={tab}
          className="mt-10 rounded-3xl border border-white/10 bg-white/[0.02] p-2 sm:mt-14 sm:p-3"
        >
          <div className="flex flex-col gap-1">
            {FAQS[tab].map((item, i) => (
              <Item
                key={item.q}
                index={i}
                q={item.q}
                a={item.a}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}