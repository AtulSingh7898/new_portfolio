import React, { useEffect, useRef, useState } from "react";

const COLUMNS = [
  {
    title: "For Candidates",
    links: ["Explore Jobs", "Discover Companies", "Browse Collections", "The Career Blog"],
  },
  
  {
    title: "Skills We Teach",
    links: ["Python", "Machine Learning", "Deep Learning", "Blockchain", "Web Development"],
  },
  {
    title: "My Services",
    links: ["Python Development", "Machine Learning", "Deep Learning", "Computer Vision", "Web Development"],
  },
];

const LEGAL = ["Term Of Use", "Privacy Policy", "Licencing"];

/* ---------- Social icons ---------- */
const SOCIALS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <path fill="currentColor" d="M14 8h2V5h-2.5C11.3 5 10 6.4 10 8.6V11H8v3h2v6h3v-6h2.2l.4-3H13V8.8c0-.5.2-.8 1-.8Z" />
    ),
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    icon: (
      <path
        fill="currentColor"
        d="M22 5.9c-.7.3-1.5.5-2.4.6.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7C8.4 8.7 5.4 7.1 3.4 4.6a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.8.1.5 1.6 2 2.8 3.8 2.8A8.3 8.3 0 0 1 2 18.5a11.7 11.7 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.300 2-2.200Z"
      />
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <path
        fill="currentColor"
        d="M5.3 9.5h2.7V18H5.3V9.5Zm1.35-4.2a1.57 1.57 0 1 1 0 3.14 1.57 1.57 0 0 1 0-3.14ZM9.8 9.5h2.6v1.17h.04c.36-.69 1.25-1.41 2.57-1.41 2.75 0 3.26 1.81 3.26 4.16V18h-2.7v-4.03c0-.96-.02-2.2-1.34-2.2-1.34 0-1.55 1.05-1.55 2.13V18H9.8V9.5Z"
      />
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" />
        <circle cx="12" cy="12" r="3.4" />
        <circle cx="16.6" cy="7.4" r="0.6" fill="currentColor" />
      </g>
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

/* ---------- Pieces ---------- */
function FooterLink({ children }) {
  return (
    <a
      href="#"
      className="group relative inline-block text-base text-white/50 transition-all duration-300 hover:translate-x-1.5 hover:text-white sm:text-lg"
    >
      {children}
      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#e4f56a] transition-transform duration-300 group-hover:scale-x-100" />
    </a>
  );
}

/* ---------- Footer ---------- */
export default function Footer() {
  const [ref, seen] = useInView();

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <main className="flex min-h-[500px] items-end bg-black">
      <style>{`
        @keyframes rise {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes wordUp {
          from { transform: translateY(105%); }
          to   { transform: translateY(0); }
        }
        @keyframes pop {
          from { opacity: 0; transform: scale(.4); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes arrowBob {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-3px); }
        }
        @keyframes ring {
          0%   { transform: scale(1); opacity: .5; }
          100% { transform: scale(1.7); opacity: 0; }
        }

        .col-in    { animation: rise .8s cubic-bezier(.2,.7,.2,1) backwards; }
        .word-up   { animation: wordUp 1.1s cubic-bezier(.2,.8,.2,1) .3s backwards; }
        .bar-in    { animation: rise .8s cubic-bezier(.2,.7,.2,1) .7s backwards; }
        .btn-pop   { animation: pop .7s cubic-bezier(.2,.9,.3,1.3) 1s backwards; }
        .arrow-bob { animation: arrowBob 2s ease-in-out infinite; }
        .btn-ring::before {
          content: ""; position: absolute; inset: 0; border-radius: 9999px;
          background: #e4f56a; animation: ring 2.4s ease-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .col-in, .word-up, .bar-in, .btn-pop, .arrow-bob, .btn-ring::before { animation: none; }
        }
      `}</style>

      <footer ref={ref} className="relative w-full overflow-hidden bg-black px-5 pb-6 pt-14 sm:px-10 lg:px-16 lg:pt-20">
        {/* Giant wordmark: background layer, takes no layout space */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-28 z-0 select-none px-5 sm:bottom-40 sm:px-10 lg:px-16"
        >
          <div className="mx-auto max-w-[1400px]">
            <svg
              viewBox="0 0 1100 270"
              className={`block w-full ${seen ? "word-up blur-[3px] opacity-[0.45] " : "opacity-0"}`}
            >
              <defs>
                <linearGradient id="shine" gradientUnits="userSpaceOnUse" x1="-400" y1="0" x2="0" y2="0">
                  <stop offset="0" stopColor="#" />
                  <stop offset="0.5" stopColor="#87CEEB" />
                  <stop offset="1" stopColor="#" />
                  <animate attributeName="x1" values="-500;1100;1100" keyTimes="0;0.5;1" dur="7s" repeatCount="indefinite" />
                  <animate attributeName="x2" values="-100;1500;1500" keyTimes="0;0.5;1" dur="7s" repeatCount="indefinite" />
                </linearGradient>
              </defs>
              <text
                x="0"
                y="228"
                fontSize="270"
                fontWeight="600"
                fill="url(#shine)"
                textLength="1100"
                lengthAdjust="spacing"
                fontFamily="ui-sans-serif, system-ui, 'Helvetica Neue', Arial, sans-serif"
               
              >
               
               Manihar's
            
              </text>
            </svg>
          </div>
        </div>

        {/* Frosted gray layer: sits over the watermark, under all content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5]  backdrop-blur-[6px]"
        />

        {/* Back to top */}
        <button
          onClick={toTop}
          aria-label="Back to top"
          className={`btn-ring group absolute right-5 top-5 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[#e4f56a]
                      text-black shadow-[0_10px_30px_rgba(228,245,106,0.25)] transition-transform duration-300
                      hover:-translate-y-1 hover:scale-110 active:scale-95 sm:right-8 sm:top-8 sm:h-16 sm:w-16
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black
                      ${seen ? "btn-pop" : "opacity-0"}`}
        >
          <svg viewBox="0 0 24 24" className="arrow-bob relative h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 15 6-6 6 6" />
          </svg>
        </button>

        {/* Content sits above the watermark */}
        <div className="relative z-10 mx-auto max-w-[1400px]">
          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 pt-14 sm:pt-4 lg:grid-cols-4">
            {COLUMNS.map((col, i) => (
              <nav
                key={col.title}
                aria-label={col.title}
                className={seen ? "col-in" : "opacity-0"}
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <h3 className="text-lg font-bold text-white sm:text-xl">{col.title}</h3>
                <ul className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <FooterLink>{l}</FooterLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className={seen ? "col-in" : "opacity-0"} style={{ animationDelay: "360ms" }}>
              <h3 className="text-lg font-bold text-white sm:text-xl">Social Media</h3>
              <ul className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                {SOCIALS.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.name}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1f1f1f] text-white
                                 transition-all duration-300 hover:-translate-y-1 hover:bg-[#e4f56a] hover:text-black
                                 hover:shadow-[0_8px_22px_rgba(228,245,106,0.35)] sm:h-14 sm:w-14"
                    >
                      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true">
                        {s.icon}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar (semi-transparent so the watermark shows through) */}
          <div
            className={`mt-24 flex flex-col gap-4 rounded-[1.75rem] bg-[#1c1c1c]/40 px-6 py-6 sm:mt-32 sm:flex-row sm:items-center sm:justify-between sm:px-12 sm:py-9 ${
              seen ? "bar-in" : "opacity-0"
            }`}
          >
            <p className="text-sm text-white/50 sm:text-lg">Copyright &copy;2026 Atul Singh</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 sm:gap-x-8">
              {LEGAL.map((l) => (
                <li key={l}>
                  <FooterLink>{l}</FooterLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}