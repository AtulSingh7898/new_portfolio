/*
  Needs one package for the brand icons:
    npm install react-icons
*/
import React, { useEffect, useRef, useState } from "react";
import {
  SiPython,
  SiDjango,
  SiDocker,
  SiMysql,
  SiMongodb,
  SiDart,
  SiFlutter,
  SiRedis,
  SiJavascript,
//   AwsIcon,
  SiDigitalocean,
  SiNodedotjs,
  SiFirebase,
  SiPostgresql,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
} from "react-icons/si";

const AwsIcon = (props) => (
    <svg viewBox="0 0 48 48" {...props}>
      <text
        x="24"
        y="26"
        textAnchor="middle"
        fontSize="24"
        fontWeight="700"
        fill="currentColor"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        aws
      </text>
      <path d="M8 33c9 6 23 6 32 0" fill="none" stroke="#ff9900" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M36 30.5 40.5 33 37 37" fill="none" stroke="#ff9900" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
/* ---------- Put your hero photo here (e.g. "/images/hands-typing.jpg") ---------- */
const HERO_IMAGE = "";

/* ---------- Custom "Rest API" icon ---------- */
const RestIcon = (props) => (
  <svg viewBox="0 0 48 48" {...props}>
    <text
      x="24"
      y="33"
      textAnchor="middle"
      fontSize="34"
      fontWeight="300"
      fill="currentColor"
      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
    >
      {"{R}"}
    </text>
  </svg>
);

/* ---------- Content ---------- */
const TECH = [
  { name: "Python", Icon: SiPython, color: "#ffd43b" },
  { name: "Django", Icon: SiDjango, color: "#ffffff" },
  { name: "Rest Api", Icon: RestIcon, color: "#4aa3d8" },
  { name: "Docker", Icon: SiDocker, color: "#2496ed" },
  { name: "MySQL", Icon: SiMysql, color: "#e8eef5" },
  { name: "Mongo DB", Icon: SiMongodb, color: "#47a248" },
  { name: "Dart", Icon: SiDart, color: "#4aa8e8" },
  { name: "Flutter", Icon: SiFlutter, color: "#47c5fb" },
  { name: "Redis", Icon: SiRedis, color: "#dc382d" },
  { name: "Javascript", Icon: SiJavascript, color: "#f7df1e" },
  { name: "AWS", Icon: AwsIcon, color: "#ff9900" },
  { name: "Digital Ocean", Icon: SiDigitalocean, color: "#0080ff" },
  { name: "Node JS", Icon: SiNodedotjs, color: "#5fa04e" },
  { name: "Firebase", Icon: SiFirebase, color: "#ffca28" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#6a93c4" },
  { name: "React", Icon: SiReact, color: "#61dafb" },
  { name: "Next JS", Icon: SiNextdotjs, color: "#ffffff" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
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
export default function SkillsSection() {
  const [headRef, headSeen] = useInView();
  const [gridRef, gridSeen] = useInView(0.1);

  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <style>{`
        @keyframes kenburns {
          from { transform: scale(1.02); }
          to   { transform: scale(1.12) translate(-1.5%, -1%); }
        }
        @keyframes rise {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes spaceIn {
          from { opacity: 0; letter-spacing: .8em; }
          to   { opacity: 1; letter-spacing: .35em; }
        }
        @keyframes pop {
          from { opacity: 0; transform: translateY(24px) scale(.7); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes bob {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-5px); }
        }
        @keyframes scan {
          0%, 100% { opacity: .25; }
          50%      { opacity: .6; }
        }

        .hero-img  { animation: kenburns 22s ease-in-out infinite alternate; }
        .eyebrow   { animation: spaceIn 1.2s cubic-bezier(.2,.7,.2,1) backwards; }
        .head-rise { animation: rise .9s cubic-bezier(.2,.7,.2,1) backwards; }
        .tech-pop  { animation: pop .7s cubic-bezier(.2,.9,.3,1.2) backwards; }
        .icon-bob  { animation: bob 5s ease-in-out infinite; }
        .hero-glow { animation: scan 7s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .hero-img, .eyebrow, .head-rise, .tech-pop, .icon-bob, .hero-glow { animation: none; }
        }
      `}</style>

      {/* Hero image */}
      <div className="relative h-[42vh] min-h-[16rem] w-full overflow-hidden sm:h-[52vh]">
        {HERO_IMAGE ? (
          <img
            src={HERO_IMAGE}
            alt=""
            className="hero-img h-full w-full object-cover object-center"
          />
        ) : (
          <div className="hero-img h-full w-full bg-[radial-gradient(ellipse_at_70%_30%,rgba(255,200,140,0.25),transparent_55%),radial-gradient(ellipse_at_20%_20%,rgba(40,80,200,0.35),transparent_55%)] bg-[#0a0d18]" />
        )}
        <div className="hero-glow pointer-events-none absolute right-[10%] top-[15%] h-40 w-72 rounded-full bg-amber-200/20 blur-3xl" />
        {/* Fade into the page */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/40 to-[#050505]" />
      </div>

      {/* Content */}
      <section className="relative mx-auto -mt-10 max-w-5xl px-4 pb-20 sm:-mt-16 sm:px-8 sm:pb-28">
        <div ref={headRef} className="text-center">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.35em] text-emerald-400 sm:text-sm ${
              headSeen ? "eyebrow" : "opacity-0"
            }`}
          >
            Skills &amp; Experience
          </p>
          <h1
            className={`mx-auto mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl ${
              headSeen ? "head-rise" : "opacity-0"
            }`}
            style={{ animationDelay: "200ms" }}
          >
            Working with production technologies clients can hire with confidence
          </h1>
        </div>

        <ul
          ref={gridRef}
          className="mx-auto mt-12 grid max-w-4xl grid-cols-3 gap-x-4 gap-y-10 sm:mt-16 sm:grid-cols-6 sm:gap-y-12"
        >
          {TECH.map(({ name, Icon, color }, i) => (
            <li
              key={name}
              className={`group relative flex flex-col items-center text-center ${
                gridSeen ? "tech-pop" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              {/* hover glow (sits behind the icon) */}
              <span
                className="pointer-events-none absolute left-1/2 top-0 h-12 w-12 -translate-x-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-50"
                style={{ background: color }}
              />
              <span
                className="icon-bob relative block transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-125"
                style={{ animationDelay: `${-i * 0.35}s` }}
              >
                <Icon
                  aria-hidden="true"
                  className="h-10 w-10 transition-[filter] duration-300 sm:h-12 sm:w-12"
                  style={{ color }}
                />
              </span>
              <span className="mt-3 text-xs text-white/85 transition-colors duration-300 group-hover:text-white sm:text-sm">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}