import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * "Get in touch" CTA section — React + Tailwind CSS + Motion
 * npm i motion
 */

const ORANGE = "#F0903A";
const EASE = [0.22, 1, 0.36, 1];
const EMAIL = "maniharatul@gmail.com";

const ArrowUpRight = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const lines = [
  { text: "Have a project in mind?", accent: false },
  { text: "Let's make it happen.", accent: true },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: EASE, delay },
});

export default function Contact() {
  const reduce = useReducedMotion();
  const ref = useRef(null);

  // glow drifts slightly as the section scrolls past
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  let wordIndex = 0;

  return (
    <section
      id="contact"
      ref={ref}
      className="relative isolate overflow-hidden bg-[#070707] font-sans text-white"
    >
      {/* glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 sm:h-[120%] sm:w-[100%]"
        style={{
          y: reduce ? 0 : glowY,
          background: "radial-gradient(ellipse at center, rgba(240,144,58,0.16) 0%, rgba(240,144,58,0.05) 35%, transparent 65%)",
        }}
        animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto flex max-w-[1100px] flex-col items-center px-6 py-24 text-center sm:px-10 sm:py-32 lg:py-44">
        <motion.p {...fadeUp(0)} className="text-xs font-bold uppercase tracking-[0.25em] sm:text-sm" style={{ color: ORANGE }}>
          07 / Get in Touch
        </motion.p>

        {/* Heading — word by word masked reveal */}
        <h2
          className="mt-6 text-[clamp(2.5rem,8vw,5.75rem)] font-extrabold leading-[1.05] tracking-[-0.045em] sm:mt-8"
          aria-label="Have a project in mind? Let's make it happen."
        >
          {lines.map((line) => (
            <span key={line.text} className="block" aria-hidden="true">
              {line.text.split(" ").map((w, i, arr) => {
                const idx = wordIndex++;
                return (
                  <span key={i} className="inline-block overflow-hidden pb-[0.14em] align-bottom">
                    <motion.span
                      className="inline-block"
                      style={line.accent ? { color: ORANGE } : undefined}
                      initial={reduce ? false : { y: "110%" }}
                      whileInView={{ y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.8, ease: EASE, delay: idx * 0.07 }}
                    >
                      {w}
                    </motion.span>
                    {i < arr.length - 1 && "\u00A0"}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>

        <motion.p {...fadeUp(0.5)} className="mt-6 max-w-2xl text-base leading-8 text-neutral-400 sm:mt-8 sm:text-lg sm:leading-9">
          I&apos;m open to new collaborations and interesting opportunities. Tell me what you&apos;re building.
        </motion.p>

        {/* Button */}
        <motion.div {...fadeUp(0.65)} className="relative mt-10 sm:mt-12">
          {/* pulsing ring */}
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-xl border-2"
              style={{ borderColor: ORANGE }}
              animate={{ scale: [1, 1.25], opacity: [0.5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <motion.a
            href={`mailto:${EMAIL}`}
            whileHover={{ y: -4, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="group relative inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:px-10 sm:py-5 sm:text-lg"
            style={{ backgroundColor: ORANGE }}
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
          </motion.a>
        </motion.div>

        {/* Email */}
        <motion.a
          {...fadeUp(0.8)}
          href={`mailto:${EMAIL}`}
          className="group relative mt-8 break-all text-sm text-neutral-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:mt-10 sm:text-base"
        >
          {EMAIL}
          <span
            className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
            style={{ backgroundColor: ORANGE }}
          />
        </motion.a>
      </div>
    </section>
  );
}