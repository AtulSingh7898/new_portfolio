import React, { useEffect, useRef } from "react";
import {
  motion,
  animate,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const ORANGE = "#F0903A";
const EASE = [0.22, 1, 0.36, 1];

/* ---------- helpers ---------- */

const ArrowUpRight = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/** Word-by-word masked reveal for headings. `words` = [{ t, accent? }] */
function RevealHeading({ words, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <h2 className={className} aria-label={words.map((w) => w.t).join(" ")}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            style={w.accent ? { color: ORANGE } : undefined}
            initial={reduce ? false : { y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.07 }}
          >
            {w.t}
          </motion.span>
          {i < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </h2>
  );
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: EASE, delay },
});

/** Counts 0 -> to when scrolled into view, zero-padded ("05") */
function CountUp({ to = 5, suffix = "+" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const write = (v) => (el.textContent = String(Math.round(v)).padStart(2, "0") + suffix);
    if (reduce) return write(to);
    const controls = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: write });
    return () => controls.stop();
  }, [inView, to, suffix, reduce]);

  return <span ref={ref}>{String(0).padStart(2, "0") + suffix}</span>;
}

/* ---------- Clients strip ---------- */

const clients = [
  { name: "Logoipsum", icon: "✺", cls: "" },
  { name: "logoipsum", icon: "◧", cls: "" },
  { name: "logoipsum", icon: "≋", cls: "" },
];

export function Clients() {
  return (
    <section aria-labelledby="clients-title" className="border-t border-white/5 bg-[#141416]">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 py-8 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-16 xl:px-24">
        <motion.div {...fadeUp(0)}>
          <h3 id="clients-title" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            My recent Clients
          </h3>
          <p className="mt-1 text-sm text-neutral-400 sm:text-base">Collaborations that brought ideas to life</p>
        </motion.div>

        <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 sm:gap-x-12 lg:gap-x-16">
          {clients.map((c, i) => (
            <motion.li
              key={i}
              {...fadeUp(0.1 + i * 0.12)}
              whileHover={{ y: -3, color: "#a3a3a3" }}
              className="flex cursor-default items-center gap-2 text-xl font-bold tracking-tight text-neutral-500 sm:text-2xl lg:text-[28px]"
            >
              <span className="text-base opacity-80 sm:text-lg" aria-hidden="true">{c.icon}</span>
              {c.name}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- About ---------- */

const Asterisk = () => (
  <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
    <g stroke={ORANGE} strokeWidth="8" strokeLinecap="butt">
      <line x1="100" y1="6" x2="100" y2="194" />
      <line x1="6" y1="100" x2="194" y2="100" />
      <line x1="34" y1="34" x2="166" y2="166" />
      <line x1="166" y1="34" x2="34" y2="166" />
    </g>
  </svg>
);

export function About() {
  const reduce = useReducedMotion();
  const cardRef = useRef(null);

  // gentle parallax of the asterisk while scrolling past the card
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] });
  const starY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const starRotate = useTransform(scrollYProgress, [0, 1], [-25, 25]);

  return (
    <section id="about" className="relative overflow-hidden bg-[#060606] text-white">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-36 xl:px-24">
        {/* Visual card */}
        <motion.div
          ref={cardRef}
          initial={reduce ? false : { opacity: 0, scale: 0.94, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: EASE }}
          className="relative aspect-[4/3.1] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#111] sm:rounded-[40px]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 55%, rgba(240,144,58,0.14) 0%, rgba(240,144,58,0.04) 40%, transparent 70%)",
          }}
        >
          {/* asterisk */}
          <motion.div
            style={reduce ? undefined : { y: starY, rotate: starRotate }}
            className="absolute left-1/2 top-[46%] h-[30%] w-[27%] -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              className="h-full w-full"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 40, ease: "linear", repeat: Infinity }}
            >
              <Asterisk />
            </motion.div>
          </motion.div>

          {/* stat chip */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
            whileHover={{ scale: 1.03 }}
            className="absolute bottom-[6%] left-[5%] flex items-center gap-3 rounded-2xl border border-white/10 bg-[#202020] px-4 py-3 sm:gap-4 sm:px-8 sm:py-5"
          >
            <span className="text-3xl font-bold leading-none tracking-tight sm:text-5xl lg:text-6xl" style={{ color: ORANGE }}>
              <CountUp to={5} />
            </span>
            <span className="text-xs leading-snug text-neutral-300 sm:text-sm lg:text-base">
              Years creating
              <br />
              digital products
            </span>
          </motion.div>
        </motion.div>

        {/* Copy */}
        <div>
          <motion.p
            {...fadeUp(0)}
            className="text-xs font-bold uppercase tracking-[0.25em] sm:text-sm"
            style={{ color: ORANGE }}
          >
            01 / About Me
          </motion.p>

          <RevealHeading
            className="mt-5 text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1.05] tracking-[-0.04em]"
            words={[
              { t: "Passionate" },
              { t: "about" },
              { t: "creating" },
              { t: "meaningful", accent: true },
              { t: "experiences." },
            ]}
          />

          <motion.p {...fadeUp(0.15)} className="mt-8 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg sm:leading-9">
            I&apos;m a creative developer and designer focused on making the web feel effortless. From early
            concepts to polished interfaces, I combine thoughtful design with clean, performant code.
          </motion.p>

          <motion.p {...fadeUp(0.25)} className="mt-5 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg sm:leading-9">
            My goal is simple: make products that look great, work beautifully, and solve real problems.
          </motion.p>

          <motion.div {...fadeUp(0.35)} className="mt-10">
            <motion.a
              href="#contact"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:text-base"
              style={{ backgroundColor: ORANGE }}
            >
              Work With Me
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <Clients />
      <About />
    </>
  );
}