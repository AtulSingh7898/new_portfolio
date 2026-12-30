import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * "Work experience" section — React + Tailwind CSS + Motion
 * npm i motion
 */

const ORANGE = "#F0903A";
const EASE = [0.22, 1, 0.36, 1];

const ArrowUpRight = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 19 19 5M8 5h11v11" />
  </svg>
);

const jobs = [
  { period: "2024 — Present", role: "Senior Creative Developer", company: "Independent / Freelance", href: "#contact" },
  { period: "2022 — 2024", role: "Frontend Developer", company: "Digital Product Studio", href: "#contact" },
  { period: "2020 — 2022", role: "UI Designer", company: "Creative Agency", href: "#contact" },
];

/* ---------- variants ---------- */

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};

const rowVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

// hover / focus states (driven from the row link)
const dateVariants = { idle: { x: 0 }, hover: { x: 6 } };
const textVariants = { idle: { x: 0 }, hover: { x: 14 } };
const arrowVariants = { idle: { x: 0, y: 0, scale: 1 }, hover: { x: 6, y: -6, scale: 1.15 } };
const sweepVariants = { idle: { scaleX: 0 }, hover: { scaleX: 1 } };
const bgVariants = { idle: { opacity: 0 }, hover: { opacity: 1 } };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: EASE, delay },
});

/* ---------- component ---------- */

export default function Experience() {
  const reduce = useReducedMotion();
  const words = [{ t: "Work" }, { t: "experience", accent: true }];

  return (
    <section id="history" className="relative overflow-hidden bg-[#101113] font-sans text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36 xl:px-24">
        {/* Header */}
        <motion.p {...fadeUp(0)} className="text-xs font-bold uppercase tracking-[0.25em] sm:text-sm" style={{ color: ORANGE }}>
          04 / My Journey
        </motion.p>

        <h2 className="mt-5 text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.04em]" aria-label="Work experience">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
              <motion.span
                className="inline-block"
                style={w.accent ? { color: ORANGE } : undefined}
                initial={reduce ? false : { y: "110%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
              >
                {w.t}
              </motion.span>
              {i < words.length - 1 && "\u00A0"}
            </span>
          ))}
        </h2>

        {/* List */}
        <motion.ul
          className="mt-12 sm:mt-16 lg:mt-20"
          variants={listVariants}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {jobs.map((job, i) => (
            <motion.li key={job.role} variants={rowVariants} className="relative">
              <motion.a
                href={job.href}
                initial="idle"
                whileHover="hover"
                whileFocus="hover"
                whileTap={{ scale: 0.99 }}
                className="relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-8 outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] md:py-12 lg:py-14"
                aria-label={`${job.role}, ${job.company}, ${job.period}`}
              >
                {/* hover background wash */}
                <motion.span
                  variants={bgVariants}
                  transition={{ duration: 0.3 }}
                  className="pointer-events-none absolute inset-x-[-1rem] inset-y-0 rounded-2xl bg-white/[0.03] sm:inset-x-[-1.5rem]"
                />

                {/* period */}
                <motion.p
                  variants={dateVariants}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative col-span-2 text-base font-medium sm:text-lg md:col-span-1 md:text-xl"
                  style={{ color: ORANGE }}
                >
                  {job.period}
                </motion.p>

                {/* role + company */}
                <motion.div variants={textVariants} transition={{ duration: 0.4, ease: EASE }} className="relative min-w-0">
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl md:text-[28px]">{job.role}</h3>
                  <p className="mt-2 text-sm text-neutral-400 sm:text-base md:text-lg">{job.company}</p>
                </motion.div>

                {/* arrow */}
                <motion.span
                  variants={arrowVariants}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative shrink-0"
                  style={{ color: ORANGE }}
                >
                  <ArrowUpRight className="h-7 w-7 sm:h-9 sm:w-9" />
                </motion.span>

                {/* orange sweep line on hover */}
                <motion.span
                  variants={sweepVariants}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute bottom-0 left-0 h-px w-full origin-left"
                  style={{ backgroundColor: ORANGE }}
                />
              </motion.a>

              {/* divider that draws itself in */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left bg-white/10"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.18 }}
              />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}