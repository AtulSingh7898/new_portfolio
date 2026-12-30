import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * "Skills & services" section — React + Tailwind CSS + Motion
 * npm i motion
 */

const ORANGE = "#F0903A";
const EASE = [0.22, 1, 0.36, 1];

/* ---------- icons ---------- */

const DiamondIcon = () => (
  <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" stroke={ORANGE} strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
    <path d="M24 3 45 24 24 45 3 24Z" />
    <path d="M24 12 36 24 24 36 12 24Z" fill={ORANGE} />
  </svg>
);

const CommandIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke={ORANGE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
  </svg>
);

const HexIcon = () => (
  <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" stroke={ORANGE} strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
    <path d="M24 4 41 14v20L24 44 7 34V14Z" />
  </svg>
);

const CloudIcon = () => (
  <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" stroke={ORANGE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 34h20a8 8 0 0 0 0-16 12 12 0 0 0-23 4A7 7 0 0 0 14 34Z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" stroke={ORANGE} strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
    <rect x="14" y="6" width="20" height="36" rx="4" />
    <path d="M22 36h4" />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" stroke={ORANGE} strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
    <path d="M24 6 40 12v12c0 10-7 16-16 20C15 40 8 34 8 24V12Z" />
    <path d="m18 24 5 5 8-10" />
  </svg>
);

const services = [
  {
    title: "UI/UX Design",
    text: "Wireframes, design systems, prototypes, and journeys your customers can actually use.",
    tags: ["Figma", "Prototyping", "UX Research"],
    Icon: DiamondIcon,
  },
  {
    title: "Frontend Development",
    text: "Fast, accessible, responsive interfaces — React and Next.js built for production.",
    tags: ["HTML/CSS", "JavaScript", "React", "Tailwind", "Next.js"],
    Icon: CommandIcon,
  },
  {
    title: "Backend Development",
    text: "APIs, auth, and databases with Python/Django or Node.js — documented and deployable.",
    tags: ["Node.js", "Python", "Django", "REST APIs", "PostgreSQL"],
    Icon: HexIcon,
  },
  {
    title: "Mobile Apps",
    text: "Flutter apps for iOS and Android that share the same API as your web product.",
    tags: ["Flutter", "Dart", "Firebase"],
    Icon: PhoneIcon,
  },
  {
    title: "Cloud & DevOps",
    text: "Dockerized deploys on AWS or DigitalOcean with HTTPS, backups, and a staging environment.",
    tags: ["Docker", "AWS", "DigitalOcean", "CI/CD"],
    Icon: CloudIcon,
  },
  {
    title: "Security & Handoff",
    text: "NDA-ready work, you own the source, env secrets stay out of git, and I document how to run it.",
    tags: ["NDA", "IP transfer", "Docs", "Staging"],
    Icon: ShieldIcon,
  },
];

/* ---------- animation variants ---------- */

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE } },
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: EASE, delay },
});

/* ---------- component ---------- */

export default function Skills() {
  const reduce = useReducedMotion();
  // the middle card is highlighted by default (like the design); hovering moves the highlight
  const [active, setActive] = useState(1);

  const headingWords = [
    { t: "Skills" },
    { t: "&" },
    { t: "services", accent: true },
  ];

  return (
    <section id="skills" className="relative overflow-hidden bg-[#101113] font-sans text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36 xl:px-24">
        {/* Header */}
        <motion.p
          {...fadeUp(0)}
          className="text-xs font-bold uppercase tracking-[0.25em] sm:text-sm"
          style={{ color: ORANGE }}
        >
          02 / Expertise
        </motion.p>

        <h2
          className="mt-5 text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.04em]"
          aria-label="Skills & services"
        >
          {headingWords.map((w, i) => (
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
              {i < headingWords.length - 1 && "\u00A0"}
            </span>
          ))}
        </h2>

        <motion.p {...fadeUp(0.2)} className="mt-6 max-w-2xl text-base text-neutral-400 sm:mt-8 sm:text-lg">
          End-to-end product work for freelance clients: design, code, deploy, and a clean handoff you own.
        </motion.p>

        {/* Cards */}
        <motion.ul
          className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          variants={gridVariants}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          onMouseLeave={() => setActive(1)}
        >
          {services.map(({ title, text, tags, Icon }, i) => {
            const isActive = active === i;
            return (
              <motion.li
                key={title}
                variants={cardVariants}
                className=""
              >
                <motion.article
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  tabIndex={0}
                  animate={{ y: isActive ? -8 : 0 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="group flex h-full min-h-[380px] flex-col rounded-[28px] border bg-[#1a1b1d] p-8 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-white/60 sm:p-10"
                  style={{
                    borderColor: isActive ? "rgba(240,144,58,0.55)" : "rgba(255,255,255,0.08)",
                    boxShadow: isActive ? "0 20px 60px -20px rgba(240,144,58,0.25)" : "none",
                  }}
                >
                  {/* icon */}
                  <motion.div
                    className="h-12 w-12 sm:h-14 sm:w-14"
                    animate={isActive && !reduce ? { rotate: [0, -8, 8, 0], scale: 1.08 } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <Icon />
                  </motion.div>

                  <h3 className="mt-10 text-2xl font-bold tracking-tight sm:mt-12 sm:text-[28px]">{title}</h3>

                  <p className="mt-5 text-base leading-8 text-neutral-400 sm:text-lg sm:leading-9">{text}</p>

                  {/* tags pinned to the bottom so all cards line up */}
                  <motion.ul
                    className="mt-auto flex flex-wrap gap-3 pt-8"
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.5 } } }}
                  >
                    {tags.map((t) => (
                      <motion.li
                        key={t}
                        variants={tagVariants}
                        whileHover={{ y: -2 }}
                        className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-[#F0903A]/60 hover:text-white sm:text-sm"
                      >
                        {t}
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}