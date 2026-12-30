import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * "My recent Clients" strip — React + Tailwind CSS + Motion
 * npm i motion
 */

const EASE = [0.22, 1, 0.36, 1];

/* ---------- logo icons (swap with your real client logos) ---------- */

const BurstIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[0.8em] w-[0.8em]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i * Math.PI) / 6;
      return <line key={i} x1={12 + Math.cos(a) * 6} y1={12 + Math.sin(a) * 6} x2={12 + Math.cos(a) * 10} y2={12 + Math.sin(a) * 10} />;
    })}
  </svg>
);

const HalfSquareIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[0.7em] w-[0.7em]" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <path d="M2 5a3 3 0 0 1 3-3h7v20H5a3 3 0 0 1-3-3Z" fill="currentColor" />
  </svg>
);

const WaveIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[0.7em] w-[0.7em]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <path d="M2 8c3-3 5 3 10 0s7 3 10 0M2 16c3-3 5 3 10 0s7 3 10 0" />
  </svg>
);

const clients = [
  { name: "Logoipsum", Icon: BurstIcon },
  { name: "logoipsum", Icon: HalfSquareIcon },
  { name: "logoipsum", Icon: WaveIcon },
];

const Logo = ({ name, Icon }) => (
  <span className="flex items-center gap-2 whitespace-nowrap text-2xl font-extrabold tracking-tight sm:text-3xl">
    <Icon />
    {name}
  </span>
);

/* ---------- component ---------- */

export default function Clients() {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="clients-title" className="relative overflow-hidden border-t border-white/5 bg-[#141416] font-sans">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between md:py-14 lg:px-16 xl:px-24">
        {/* Title */}
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="shrink-0"
        >
          <h3 id="clients-title" className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
            My recent Clients
          </h3>
          <p className="mt-1.5 text-sm text-neutral-400 sm:text-base">Collaborations that brought ideas to life</p>
        </motion.div>

        {/* Desktop / tablet: static row with stagger + hover */}
        <ul className="hidden items-center gap-12 md:flex lg:gap-16 xl:gap-20">
          {clients.map((c, i) => (
            <motion.li
              key={i}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.12 }}
              whileHover={{ y: -4, scale: 1.04 }}
              className="cursor-default text-neutral-500 transition-colors duration-300 hover:text-neutral-300"
            >
              <Logo {...c} />
            </motion.li>
          ))}
        </ul>

        {/* Mobile: endless marquee so logos never wrap awkwardly */}
        <div
          className="relative -mx-6 overflow-hidden sm:-mx-10 md:hidden"
          style={{ maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)" }}
        >
          {reduce ? (
            <ul className="flex flex-wrap justify-center gap-x-10 gap-y-4 px-6 text-neutral-500">
              {clients.map((c, i) => (
                <li key={i}><Logo {...c} /></li>
              ))}
            </ul>
          ) : (
            <motion.ul
              className="flex w-max gap-12 pr-12 text-neutral-500"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 18, ease: "linear", repeat: Infinity }}
            >
              {[...clients, ...clients, ...clients, ...clients].map((c, i) => (
                <li key={i} aria-hidden={i >= clients.length}>
                  <Logo {...c} />
                </li>
              ))}
            </motion.ul>
          )}
        </div>
      </div>
    </section>
  );
}