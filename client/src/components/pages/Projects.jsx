import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * "Featured projects" section — React + Tailwind CSS + Motion
 * npm i motion
 *
 * Project thumbnails are built with CSS (no images needed). They scale with the card using
 * container query units (cqw), so they look right on every screen size.
 */

const ORANGE = "#F0903A";
const EASE = [0.22, 1, 0.36, 1];

const fs = (n) => ({ fontSize: `${n}cqw` });

const ArrowUpRight = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 19 19 5M8 5h11v11" />
  </svg>
);

/* ---------- thumbnails ---------- */

function NovaThumb() {
  return (
    <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#d6a583 0%,#a9755f 45%,#5b3534 100%)" }}>
      <div
        className="absolute left-[12%] top-[9%] h-[84%] w-[76%] -rotate-[6deg] bg-[#ece5dc] shadow-2xl shadow-black/30"
        style={{ borderRadius: "2.5cqw", padding: "4cqw" }}
      >
        <div className="flex gap-[0.7cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="rounded-full bg-[#b8725a]" style={{ width: "0.9cqw", height: "0.9cqw" }} />
          ))}
        </div>
        <p className="mt-[3cqw] font-bold text-[#2a2420]" style={fs(4)}>Nova.</p>
        <p className="mt-[3cqw] font-extrabold leading-[1.05] tracking-tight text-[#2a2420]" style={fs(7.2)}>
          Design for
          <br />
          tomorrow.
        </p>
      </div>
    </div>
  );
}

const bars = [45, 70, 38, 100, 60, 92, 56];

function PulseThumb() {
  return (
    <div className="absolute inset-0 bg-[#2c2c4d]">
      <div
        className="absolute left-[11%] top-[11%] h-[78%] w-[78%] border border-white/15 bg-[#141429] shadow-2xl shadow-black/40"
        style={{ borderRadius: "2.2cqw", padding: "4cqw" }}
      >
        <p className="flex items-center gap-[0.8cqw] text-[#a79cf0]" style={fs(2.1)}>
          <span className="rounded-full bg-[#a79cf0]" style={{ width: "0.9cqw", height: "0.9cqw" }} />
          Analytics dashboard
        </p>
        <p className="mt-[3cqw] font-bold text-white" style={fs(4.3)}>Performance overview</p>

        <div className="absolute bottom-[8%] left-[4.5%] right-[4.5%] flex h-[34%] items-end" style={{ gap: "2cqw" }}>
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className="flex-1 origin-bottom bg-[#9f90f8]"
              style={{ height: `${h}%`, borderTopLeftRadius: "0.6cqw", borderTopRightRadius: "0.6cqw" }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.4 + i * 0.07 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function AtelierThumb() {
  return (
    <div className="absolute inset-0 bg-[#b3ac99]">
      <div
        className="absolute left-[14%] top-[1%] h-[96%] w-[72%] rotate-[4deg] bg-[#e8e5d9] shadow-2xl shadow-black/20"
        style={{ padding: "4cqw" }}
      >
        <p className="font-medium uppercase text-[#3a3a34]" style={{ ...fs(1.9), letterSpacing: "0.25em" }}>
          Atelier / Store
        </p>
        <p className="mt-[8cqw] font-extrabold leading-[1.05] tracking-tight text-[#2e2e29]" style={fs(7)}>
          Everyday
          <br />
          essentials.
        </p>
        <p className="absolute bottom-[10%] font-medium uppercase text-[#3a3a34]" style={{ ...fs(1.8), letterSpacing: "0.22em" }}>
          Explore collection ↗
        </p>
      </div>
    </div>
  );
}

function FocusThumb() {
  return (
    <div className="absolute inset-0 bg-[#94abc1]">
      <div
        className="absolute bottom-0 left-[17.5%] top-[5%] w-[65%] bg-[#f5f6f8]"
        style={{ borderTopLeftRadius: "5cqw", borderTopRightRadius: "5cqw", padding: "4.5cqw" }}
      >
        <p className="flex items-center gap-[0.8cqw] font-medium text-[#2a4057]" style={fs(2.8)}>
          <span className="rounded-full border-[0.45cqw] border-[#2a4057]" style={{ width: "2.2cqw", height: "2.2cqw", background: "radial-gradient(#2a4057 35%, transparent 40%)" }} />
          focus.
        </p>
        <p className="mt-[5cqw] font-bold leading-[1.15] tracking-tight text-[#2a4057]" style={fs(5.6)}>
          Make space
          <br />
          for better days.
        </p>
        <div className="mt-[4cqw] rounded-full bg-[#2a4057] text-center font-medium text-white" style={{ ...fs(2), padding: "2cqw 0" }}>
          Get Started →
        </div>
      </div>
    </div>
  );
}

const projects = [
  { title: "Nova — Creative Agency", meta: "Web Design · Development · 2026", Thumb: NovaThumb, href: "#" },
  { title: "Pulse — Analytics Dashboard", meta: "Product Design · React · 2026", Thumb: PulseThumb, href: "#" },
  { title: "Atelier — E-commerce Store", meta: "E-commerce · UI/UX · 2025", Thumb: AtelierThumb, href: "#" },
  { title: "Focus — Productivity App", meta: "App Design · Frontend · 2025", Thumb: FocusThumb, href: "#" },
];

/* ---------- variants ---------- */

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE } },
};

// driven by the card's `animate="active" | "idle"`
const liftVariants = { idle: { y: 0 }, active: { y: -6 } };
const zoomVariants = { idle: { scale: 1 }, active: { scale: 1.06 } };
const arrowVariants = { idle: { x: 0, y: 0 }, active: { x: 4, y: -4 } };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: EASE, delay },
});

/* ---------- component ---------- */

export default function Projects() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0); // first card is highlighted by default

  const words = [{ t: "Featured" }, { t: "projects", accent: true }];

  return (
    <section id="portfolio" className="relative overflow-hidden bg-[#080808] font-sans text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36 xl:px-24">
        {/* Header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <motion.p {...fadeUp(0)} className="text-xs font-bold uppercase tracking-[0.25em] sm:text-sm" style={{ color: ORANGE }}>
              03 / Selected Work
            </motion.p>

            <h2 className="mt-5 text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.04em]" aria-label="Featured projects">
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
          </div>

          <motion.a
            {...fadeUp(0.2)}
            href="#contact"
            className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-white transition-colors hover:text-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:self-end sm:text-base"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </div>

        {/* Grid */}
        <motion.ul
          className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2 lg:gap-8"
          variants={gridVariants}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          onMouseLeave={() => setActive(0)}
        >
          {projects.map(({ title, meta, Thumb, href }, i) => {
            const isActive = active === i;
            return (
              <motion.li key={title} variants={cardVariants}>
                <motion.a
                  href={href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  initial={false}
                  animate={isActive ? "active" : "idle"}
                  variants={liftVariants}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  whileTap={{ scale: 0.985 }}
                  className="group block overflow-hidden rounded-[24px] border bg-[#151515] outline-none transition-[border-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-white/60 sm:rounded-[28px]"
                  style={{
                    borderColor: isActive ? "rgba(240,144,58,0.5)" : "rgba(255,255,255,0.08)",
                    boxShadow: isActive ? "0 24px 60px -24px rgba(240,144,58,0.3)" : "none",
                  }}
                  aria-label={`${title} — ${meta}`}
                >
                  {/* thumbnail */}
                  <div className="relative aspect-[1.86/1] w-full overflow-hidden" style={{ containerType: "inline-size" }}>
                    <motion.div className="absolute inset-0" variants={zoomVariants} transition={{ duration: 0.7, ease: EASE }}>
                      <Thumb />
                    </motion.div>
                  </div>

                  {/* caption */}
                  <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8 sm:py-6">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-bold tracking-tight sm:text-2xl">{title}</h3>
                      <p className="mt-1 text-xs text-neutral-400 sm:text-sm">{meta}</p>
                    </div>
                    <motion.span variants={arrowVariants} transition={{ duration: 0.4, ease: EASE }} className="shrink-0" style={{ color: ORANGE }}>
                      <ArrowUpRight className="h-8 w-8 sm:h-10 sm:w-10" />
                    </motion.span>
                  </div>
                </motion.a>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}