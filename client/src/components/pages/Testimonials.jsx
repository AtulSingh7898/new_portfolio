import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * "What clients say" section — React + Tailwind CSS + Motion
 * npm i motion
 */

const ORANGE = "#F0903A";
const EASE = [0.22, 1, 0.36, 1];

const testimonials = [
  {
    quote: "The attention to detail was outstanding. Our new website feels modern, fast, and perfectly aligned with our brand.",
    author: "Alex Morgan, Founder",
  },
  {
    quote: "A thoughtful collaborator who understands both design and development. The whole process was seamless.",
    author: "Jordan Lee, Product Lead",
  },
];

/* ---------- variants ---------- */

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const quoteVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.35 } },
};

const wordVariants = {
  hidden: { opacity: 0.12, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: EASE, delay },
});

/* ---------- component ---------- */

export default function Testimonials() {
  const reduce = useReducedMotion();
  const words = [{ t: "What" }, { t: "clients" }, { t: "say", accent: true }];

  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#070707] font-sans text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36 xl:px-24">
        {/* Header */}
        <motion.p {...fadeUp(0)} className="text-xs font-bold uppercase tracking-[0.25em] sm:text-sm" style={{ color: ORANGE }}>
          05 / Kind Words
        </motion.p>

        <h2 className="mt-5 text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.04em]" aria-label="What clients say">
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

        {/* Cards */}
        <motion.ul
          className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2 lg:mx-[3%] lg:gap-16 xl:gap-24"
          variants={gridVariants}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {testimonials.map(({ quote, author }) => (
            <motion.li key={author} variants={cardVariants}>
              <motion.figure
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="group relative flex h-full flex-col rounded-[28px] border border-white/10 bg-[#1a1b1d] p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#F0903A]/50 hover:shadow-[0_24px_60px_-24px_rgba(240,144,58,0.3)] sm:p-10"
              >
                {/* decorative quote mark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-7 top-3 select-none text-[90px] font-serif leading-none opacity-0 transition-opacity duration-500 group-hover:opacity-20 sm:right-10 sm:text-[110px]"
                  style={{ color: ORANGE }}
                >
                  ”
                </span>

                {/* quote: words fade in one by one */}
                <motion.blockquote
                  className="relative text-lg leading-8 text-white sm:text-xl sm:leading-9 lg:text-[22px] lg:leading-[1.75]"
                  variants={quoteVariants}
                  initial={reduce ? false : "hidden"}
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                  aria-label={`“${quote}”`}
                >
                  <span aria-hidden="true">“</span>
                  {quote.split(" ").map((w, i, arr) => (
                    <motion.span key={i} variants={wordVariants} className="inline-block" aria-hidden="true">
                      {w}
                      {i < arr.length - 1 && "\u00A0"}
                    </motion.span>
                  ))}
                  <span aria-hidden="true">”</span>
                </motion.blockquote>

                <figcaption className="mt-auto flex items-center gap-3 pt-10 text-sm sm:pt-12 sm:text-base" style={{ color: ORANGE }}>
                  <motion.span
                    aria-hidden="true"
                    className="block h-px w-4 origin-left sm:w-5"
                    style={{ backgroundColor: ORANGE }}
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE, delay: 1 }}
                  />
                  <motion.span
                    initial={reduce ? false : { opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE, delay: 1.1 }}
                  >
                    {author}
                  </motion.span>
                </figcaption>
              </motion.figure>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}