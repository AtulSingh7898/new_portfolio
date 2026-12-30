import React from "react";

/* ---------- Icons (inline SVG, no extra packages) ---------- */
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="h-10 w-10 fill-white" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="h-10 w-10 fill-white" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="h-10 w-10" aria-hidden="true">
    <defs>
      <linearGradient id="ig" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#fd5" />
        <stop offset="0.45" stopColor="#ff543e" />
        <stop offset="0.75" stopColor="#c837ab" />
        <stop offset="1" stopColor="#5b51d8" />
      </linearGradient>
    </defs>
    <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#ig)" />
    <circle cx="12" cy="12" r="4.6" fill="none" stroke="#fff" strokeWidth="2" />
    <circle cx="17.9" cy="6.1" r="1.3" fill="#fff" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="h-10 w-10" aria-hidden="true">
    <rect x="1" y="1" width="22" height="22" rx="3" fill="#2f6fb5" />
    <path
      fill="#fff"
      d="M5.3 9.5h2.7V18H5.3V9.5Zm1.35-4.2a1.57 1.57 0 1 1 0 3.14 1.57 1.57 0 0 1 0-3.14ZM9.8 9.5h2.6v1.17h.04c.36-.69 1.25-1.41 2.57-1.41 2.75 0 3.26 1.81 3.26 4.16V18h-2.7v-4.03c0-.96-.02-2.2-1.34-2.2-1.34 0-1.55 1.05-1.55 2.13V18H9.8V9.5Z"
    />
  </svg>
);

/* ---------- Content ---------- */
const items = [
  {
    icon: <GithubIcon />,
    title: "Build with us",
    text: "Explore our open-source tools and templates.",
    cta: "Visit GitHub",
    href: "https://github.com",
  },
  {
    icon: <XIcon />,
    title: "Stay in the loop",
    text: "Get the latest updates and insights.",
    cta: "Follow on X",
    href: "https://x.com",
  },
  {
    icon: <InstagramIcon />,
    title: "See the journey",
    text: "Behind the scenes of AI in action.",
    cta: "Follow on Instagram",
    href: "https://instagram.com",
  },
  {
    icon: <LinkedinIcon />,
    title: "Grow with us",
    text: "Connect for ideas, updates, and stories.",
    cta: "Connect on LinkedIn",
    href: "https://linkedin.com",
  },
];

/* ---------- Page ---------- */
export default function SocialSection() {
  return (
    <main className="min-h-[500px] bg-black text-white flex items-center">
      {/* Keyframes + reduced-motion handling */}
      <style>{`
        @keyframes rise {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }
        @keyframes sheen {
          from { transform: translateX(-120%); }
          to   { transform: translateX(120%); }
        }
        .anim-rise  { opacity: 0; animation: rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
        .anim-float { animation: float 4s ease-in-out infinite; }
        .btn-sheen::after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(100deg, transparent 30%, rgba(0,0,0,.08) 50%, transparent 70%);
          transform: translateX(-120%);
        }
        .group:hover .btn-sheen::after { animation: sheen .9s ease; }
        @media (prefers-reduced-motion: reduce) {
          .anim-rise, .anim-float { animation: none; opacity: 1; }
          .group:hover .btn-sheen::after { animation: none; }
        }
      `}</style>

      <section className="w-full border-y border-white/10">
        <div className="mx-auto max-w-7xl border-x border-white/10">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item, i) => (
              <li
                key={item.title}
                style={{ animationDelay: `${i * 140}ms` }}
                className="anim-rise group relative flex flex-col items-center text-center
                           px-6 py-10 sm:py-12 lg:py-14
                           border-b border-white/10 last:border-b-0
                           sm:[&:nth-child(odd)]:border-r sm:border-white/10
                           lg:border-b-0 lg:border-r lg:last:border-r-0
                           sm:[&:nth-last-child(-n+2)]:border-b-0
                           transition-colors duration-300 hover:bg-white/[0.04]"
              >
                {/* Icon */}
                <div
                  className="anim-float mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ animationDelay: `${i * 400}ms` }}
                >
                  {item.icon}
                </div>

                {/* Text */}
                <h3 className="text-lg sm:text-xl font-medium tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-white/50">
                  {item.text}
                </p>

                {/* Button */}
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-sheen relative mt-8 inline-flex w-full max-w-[14rem] items-center justify-center
                             overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-medium text-black
                             shadow-[0_6px_20px_rgba(255,255,255,0.08)]
                             transition-all duration-300 hover:-translate-y-0.5
                             hover:shadow-[0_10px_30px_rgba(255,255,255,0.22)]
                             focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black
                             active:scale-95"
                >
                  {item.cta}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}