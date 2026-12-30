import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import atul from '../../assets/Atul.png'

/**
 * Portfolio hero section — React + Tailwind CSS + Motion
 *
 * npm i motion
 *
 * Setup:
 *  1. Add Inter in your index.html <head>:
 *     <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
 *  2. Put your photo at /public/samir.jpg or change PHOTO below.
 */

const PHOTO = "/samir.jpg";
const ORANGE = "#F0903A";
const EASE = [0.22, 1, 0.36, 1];

/* ---------- icons ---------- */

const ArrowUpRight = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const Sparkle = () => (
  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
    <path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5Z" />
  </svg>
);

const RingDot = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3.5" fill="currentColor" />
  </svg>
);

const Ring = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
  </svg>
);

const socials = [
  { label: "GitHub", href: "#", content: <span className="text-sm font-bold sm:text-base">GH</span> },
  { label: "LinkedIn", href: "#", content: <span className="text-sm font-bold sm:text-base">in</span> },
  { label: "Dribbble", href: "#", content: <RingDot /> },
  { label: "Behance", href: "#", content: <Ring /> },
];

/* ---------- animation helpers ---------- */

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/**
 * Particle that stays NEAR its home position.
 * - outer span: positioned by Tailwind classes + small scroll shift (max a few px–dozens of px)
 * - inner span: tiny idle float so it feels alive
 * `range` = [x, y] pixels it may move in total while the hero scrolls away.
 */
function Particle({ className, range = [0, 0], float = 8, duration = 4, delay = 0, progress, reduce, children }) {
  const x = useTransform(progress, [0, 1], [0, range[0]]);
  const y = useTransform(progress, [0, 1], [0, range[1]]);

  return (
    <motion.span className={`absolute ${className}`} style={reduce ? undefined : { x, y }}>
      <motion.span
        className="block h-full w-full"
        initial={reduce ? false : { opacity: 0, scale: 0 }}
        animate={
          reduce
            ? undefined
            : {
                opacity: 1,
                scale: 1,
                y: [0, -float, 0, float, 0],
                x: [0, float / 2, 0, -float / 2, 0],
              }
        }
        transition={{
          opacity: { duration: 0.6, delay: 0.6 + delay },
          scale: { duration: 0.6, delay: 0.6 + delay, ease: EASE },
          y: { duration, repeat: Infinity, ease: "easeInOut", delay },
          x: { duration: duration * 1.3, repeat: Infinity, ease: "easeInOut", delay },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/* ---------- component ---------- */

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);

  // 0 when hero is at top, 1 when it has scrolled out of view
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
// home 
  // small, bounded movements only
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const greetY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const expY = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-[#080808] font-sans text-white"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "88px 88px",
      }}
    >
      <div className="mx-auto grid min-h-screen max-w-[1400px] items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:px-16 xl:px-24">
        {/* LEFT */}
        <motion.div
          className="flex flex-col"
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          {/* Status */}
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-200 sm:text-sm">
              Available for work
            </span>
          </motion.div>

          {/* Heading — line-by-line masked reveal */}
          <h1 className="mt-6 text-[clamp(2.75rem,8.5vw,5.5rem)] font-extrabold leading-[1.02] tracking-[-0.05em] sm:mt-8">
            {[
              { t: "Build" },
              { t: "Seamless Web " },
              { t: "Experiences", accent: true },
            ].map((line, i) => (
              <span key={line.t} className="block overflow-hidden pb-[0.1em] ">
                <motion.span
                  className="block"
                  style={line.accent ? { color: ORANGE } : undefined}
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.12 }}
                >
                  {line.t}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Sub */}
          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-8 text-neutral-400 sm:mt-8 sm:text-lg sm:leading-9">
            I build intuitive, user-focused digital experiences that turn ideas into beautiful and
            functional products.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10 sm:gap-8">
            <motion.a
              href="#contact"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:px-7 sm:py-4 sm:text-base"
              style={{ backgroundColor: ORANGE }}
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.a>
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:text-base"
            >
              Portfolio
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div variants={item} className="mt-12 sm:mt-20 lg:mt-28">
            <p className="text-xs uppercase tracking-wide text-neutral-300 sm:text-sm">Connect with me</p>
            <ul className="mt-4 flex gap-3 sm:gap-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <motion.a
                    href={s.href}
                    aria-label={s.label}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.94 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1c1c1e] text-white transition-colors hover:bg-[#2a2a2d] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:h-14 sm:w-14"
                  >
                    {s.content}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <div className="relative mx-auto flex w-full max-w-[460px] justify-center py-10 sm:py-14 lg:max-w-none lg:py-0">
          {/* floating particles: they drift slightly around their own spot, never across the page */}
          <Particle
            progress={scrollYProgress}
            reduce={reduce}
            range={[14, -30]}
            float={8}
            duration={4}
            className="left-[8%] top-[4%] h-4 w-4 sm:h-5 sm:w-5 lg:left-[2%] lg:top-[8%]"
          >
            <span className="block h-full w-full rounded-full bg-green-500" />
          </Particle>

          <Particle
            progress={scrollYProgress}
            reduce={reduce}
            range={[-10, 40]}
            float={10}
            duration={5}
            delay={0.4}
            className="right-[10%] top-0 h-4 w-4 sm:h-5 sm:w-5 lg:right-[8%]"
          >
            <span className="block h-full w-full rounded-full border-[3px] border-blue-500" />
          </Particle>

          <Particle
            progress={scrollYProgress}
            reduce={reduce}
            range={[-18, -24]}
            float={7}
            duration={3.6}
            delay={0.8}
            className="right-[2%] top-[34%] h-4 w-4 sm:h-5 sm:w-5 lg:right-[0%]"
          >
            <span className="block h-full w-full rounded-full bg-rose-500" />
          </Particle>

          {/* photo */}
          <motion.div
            className="relative w-[72%] max-w-[420px] lg:w-[68%]"
            style={reduce ? undefined : { y: photoY }}
            initial={reduce ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          >
            <div className="aspect-[4/5.6] w-full overflow-hidden rounded-t-[999px] rounded-b-[40%] bg-gradient-to-b from-slate-400 to-slate-700 shadow-2xl shadow-black/60">
              <img
                src={atul}
                alt="Portrait of Atul"
                className="h-full w-full object-cover object-top"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            {/* greeting chip */}
            <motion.div
              className="absolute -left-[22%] top-[52%] lg:-left-[28%]"
              style={reduce ? undefined : { y: greetY }}
            >
              <motion.div
                initial={reduce ? false : { opacity: 0, x: -30 }}
                animate={reduce ? undefined : { opacity: 1, x: 0, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.7, delay: 0.9 },
                  x: { duration: 0.7, ease: EASE, delay: 0.9 },
                  y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.6 },
                }}
                className="whitespace-nowrap rounded-2xl bg-white px-4 py-3 text-xs font-semibold text-neutral-900 shadow-xl sm:px-5 sm:py-4 sm:text-sm"
              >
                Hi, I&apos;m Atul <span aria-hidden="true">👋</span>
              </motion.div>
            </motion.div>

            {/* experience chip */}
            <motion.div
              className="absolute -right-[16%] bottom-[10%] lg:-right-[22%]"
              style={reduce ? undefined : { y: expY }}
            >
              <motion.div
                initial={reduce ? false : { opacity: 0, x: 30 }}
                animate={reduce ? undefined : { opacity: 1, x: 0, y: [0, 6, 0] }}
                transition={{
                  opacity: { duration: 0.7, delay: 1.1 },
                  x: { duration: 0.7, ease: EASE, delay: 1.1 },
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.8 },
                }}
                className="flex max-w-[150px] items-start gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-bold leading-snug text-neutral-900 shadow-xl sm:max-w-[190px] sm:px-5 sm:py-4 sm:text-sm"
              >
                <span className="mt-0.5">
                  <Sparkle />
                </span>
                <span>
                  1+ Years of
                  <br />
                  Experience
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}