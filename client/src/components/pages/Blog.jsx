import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * "Latest thoughts" blog section — React + Tailwind CSS + Motion
 * npm i motion
 */

const ORANGE = "#F0903A";
const EASE = [0.22, 1, 0.36, 1];

/* ---------- icons ---------- */

const AsteriskIcon = () => (
  <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" stroke={ORANGE} strokeWidth="3" strokeLinecap="butt" aria-hidden="true">
    <path d="M24 3v42M3 24h42M9 9l30 30M39 9 9 39" />
  </svg>
);

const CommandIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke={ORANGE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
  </svg>
);

const DiamondIcon = () => (
  <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" stroke={ORANGE} strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
    <path d="M24 3 45 24 24 45 3 24Z" />
    <path d="M24 12 36 24 24 36 12 24Z" fill={ORANGE} />
  </svg>
);

const ArrowUpRight = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 19 19 5M8 5h11v11" />
  </svg>
);

const posts = [
  { category: "Design", read: "5 min read", title: "Designing interfaces that feel effortless", Icon: AsteriskIcon, href: "#" },
  { category: "Development", read: "7 min read", title: "Building fast, accessible React experiences", Icon: CommandIcon, href: "#" },
  { category: "Process", read: "4 min read", title: "From first sketch to finished product", Icon: DiamondIcon, href: "#" },
];

/* ---------- variants ---------- */

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

// hover / focus states, driven from the card link
const liftVariants = { idle: { y: 0 }, hover: { y: -8 } };
const iconVariants = { idle: { rotate: 0, scale: 1 }, hover: { rotate: 90, scale: 1.1 } };
const arrowVariants = { idle: { x: 0, y: 0 }, hover: { x: 4, y: -4 } };
const underlineVariants = { idle: { scaleX: 0 }, hover: { scaleX: 1 } };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: EASE, delay },
});

/* ---------- component ---------- */

export default function Blog() {
  const reduce = useReducedMotion();
  const words = [{ t: "Latest" }, { t: "thoughts", accent: true }];

  return (
    <section id="blog" className="relative overflow-hidden bg-[#101113] font-sans text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36 xl:px-24">
        {/* Header */}
        <motion.p {...fadeUp(0)} className="text-xs font-bold uppercase tracking-[0.25em] sm:text-sm" style={{ color: ORANGE }}>
          06 / Insights
        </motion.p>

        <h2 className="mt-5 text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.04em]" aria-label="Latest thoughts">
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
          className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          variants={gridVariants}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {posts.map(({ category, read, title, Icon, href }, i) => (
            <motion.li key={title} variants={cardVariants} className={i === 2 ? "md:col-span-2 lg:col-span-1" : ""}>
              <motion.a
                href={href}
                initial="idle"
                whileHover="hover"
                whileFocus="hover"
                whileTap={{ scale: 0.985 }}
                variants={liftVariants}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="group flex h-full min-h-[360px] flex-col rounded-[28px] border border-white/10 bg-[#1a1b1d] p-7 outline-none transition-[border-color,box-shadow] duration-300 hover:border-[#F0903A]/50 hover:shadow-[0_24px_60px_-24px_rgba(240,144,58,0.3)] focus-visible:ring-2 focus-visible:ring-white/60 sm:min-h-[430px] sm:p-10 lg:min-h-[470px]"
              >
                {/* icon */}
                <motion.div
                  variants={iconVariants}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="h-12 w-12 sm:h-14 sm:w-14"
                >
                  <Icon />
                </motion.div>

                {/* text pinned to bottom so all cards line up */}
                <div className="mt-auto pt-10">
                  <p className="text-xs font-medium uppercase tracking-wide sm:text-sm lg:text-base" style={{ color: ORANGE }}>
                    {category} · {read}
                  </p>

                  <h3 className="mt-5 text-xl font-bold leading-snug tracking-tight sm:text-2xl lg:text-[28px] lg:leading-[1.2]">
                    {title}
                  </h3>

                  <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold sm:mt-8 sm:text-base">
                    Read more
                    <motion.span variants={arrowVariants} transition={{ duration: 0.4, ease: EASE }} className="inline-flex">
                      <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
                    </motion.span>
                    {/* underline draws on hover */}
                    <motion.span
                      variants={underlineVariants}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="absolute -bottom-1 left-0 h-px w-full origin-left"
                      style={{ backgroundColor: ORANGE }}
                    />
                  </span>
                </div>
              </motion.a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}