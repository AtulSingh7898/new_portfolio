import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * "Trusted by company driving change" bento testimonials — React + Tailwind CSS + Motion
 * npm i motion
 *
 * Avatars fall back to coloured initials. To use photos, add `photo: "/people/samuel.jpg"` to a review.
 * Company logos are text wordmarks; replace the `logo` fields with <img> tags if you have real logos.
 */

const ORANGE = "#F0903A";
const EASE = [0.22, 1, 0.36, 1];

// `place` = desktop grid position (3 columns x 3 rows)
const reviews = [
  {
    id: "forter",
    variant: "featured",
    logo: <span className="text-3xl font-black italic tracking-tight sm:text-4xl" style={{ color: ORANGE }}>FORTER</span>,
    quote: "Before using Moniveo, our operations team spent hours every week juggling spreadsheets, exporting data, and sending manual updates.",
    name: "Jamierson Silva",
    role: "Product Manager at",
    company: "Forter",
    place: "md:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:row-span-2",
  },
  {
    id: "jordan",
    quote: "Our response time improved dramatically. Incidents are now resolved 5x faster. The automation workflows practically run the system for us.",
    name: "Jordan M",
    role: "Infrastructure Lead at",
    company: "Forter",
    place: "lg:col-start-1 lg:row-start-3",
  },
  {
    id: "samuel",
    quote: "Routine system checks, report generation, even forecasting — all handled automatically. It's like having an extra teammate that never sleeps.",
    name: "Samuel",
    role: "System Architect at",
    company: "Slack",
    place: "lg:col-start-2 lg:row-start-1",
  },
  {
    id: "daniel",
    quote: "We connected over 15+ apps in less than a day — no coding, no downtime. The setup experience was refreshingly simple. Thanks to faster response times and reliable uptime.",
    name: "Daniel",
    role: "Cloud Engineer at",
    company: "Google",
    place: "lg:col-start-2 lg:row-start-2",
  },
  {
    id: "emma",
    quote: "Monitoring multiple environments used to be chaos. Now everything's centralized, live, and accessible.",
    name: "Emma Watson",
    role: "Ops Director at",
    company: "Salesforce",
    place: "lg:col-start-2 lg:row-start-3",
  },
  {
    id: "alex",
    quote: "We automated our ticket triaging process and saved over 2,000+ hours per quarter. That's more time for innovation and growth.",
    name: "Alex R",
    role: "IT Manager at",
    company: "Hubspot",
    place: "lg:col-start-3 lg:row-start-1",
  },
  {
    id: "hubspot",
    variant: "accent",
    logo: <span className="text-2xl font-bold tracking-tight text-white sm:text-3xl">HubSpot</span>,
    quote: "Integrating this AI automation platform transformed how our team works. Tasks that used to take hours now run automatically in minutes — giving us more time to focus on strategy and innovation.",
    name: "Sarah Tan",
    role: "Operations Lead at",
    company: "HubSpot",
    place: "md:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-start-2 lg:row-span-2",
  },
];

/* ---------- avatar ---------- */

const gradients = [
  "linear-gradient(135deg,#F0903A,#b8561a)",
  "linear-gradient(135deg,#8b8b95,#44444c)",
  "linear-gradient(135deg,#ffb36b,#c46a22)",
  "linear-gradient(135deg,#6e6e78,#2b2b31)",
];

function Avatar({ name, photo, index }) {
  const initials = name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  if (photo) return <img src={photo} alt={name} className="h-11 w-11 shrink-0 rounded-lg object-cover sm:h-12 sm:w-12" />;
  return (
    <span
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white sm:h-12 sm:w-12"
      style={{ background: gradients[index % gradients.length] }}
    >
      {initials}
    </span>
  );
}

/* ---------- variants ---------- */

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: EASE, delay },
});

/* ---------- card ---------- */

const styles = {
  default: "border-white/10 bg-[#111113] hover:border-[#F0903A]/40",
  featured: "border-[#F0903A]/25 bg-gradient-to-b from-[#1b1209] via-[#141416] to-[#1a140d] hover:border-[#F0903A]/60",
  accent: "border-transparent bg-gradient-to-b from-[#F0903A] via-[#c8672a] to-[#6e3412]",
};

function ReviewCard({ r, index }) {
  const big = r.variant === "featured" || r.variant === "accent";
  const accent = r.variant === "accent";

  return (
    <motion.li variants={cardVariants} className={`${r.place} h-full`}>
      <motion.figure
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] border p-6 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_24px_60px_-24px_rgba(240,144,58,0.35)] sm:p-7 ${styles[r.variant || "default"]}`}
      >
        {/* shine sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100"
        />

        {r.logo && <div className="relative mb-8">{r.logo}</div>}

        <blockquote
          className={`relative ${r.logo ? "mt-auto" : ""} ${
            big ? "text-lg leading-8 sm:text-xl sm:leading-9" : "text-sm leading-6 sm:text-[15px] sm:leading-7"
          } ${accent ? "text-white" : "text-neutral-200"}`}
        >
          “{r.quote}”
        </blockquote>

        <figcaption className={`relative flex items-center gap-3 ${big ? "mt-8" : "mt-6"} ${r.logo ? "" : "mt-auto pt-6"}`}>
          <motion.div whileHover={{ scale: 1.1, rotate: -4 }} transition={{ type: "spring", stiffness: 300, damping: 15 }}>
            <Avatar name={r.name} photo={r.photo} index={index} />
          </motion.div>
          <div className="min-w-0">
            <p className={`truncate text-sm font-semibold sm:text-base ${accent ? "text-white" : "text-white"}`}>{r.name}</p>
            <p className={`truncate text-xs sm:text-sm ${accent ? "text-white/75" : "text-neutral-500"}`}>
              {r.role} <span className={`font-semibold ${accent ? "text-white" : "text-neutral-300"}`}>{r.company}</span>
            </p>
          </div>
        </figcaption>
      </motion.figure>
    </motion.li>
  );
}

/* ---------- component ---------- */

export default function TestimonialsGrid() {
  const reduce = useReducedMotion();
  const words = "Trusted by company driving change with AI".split(" ");

  return (
    <section id="reviews" className="relative overflow-hidden bg-black font-sans text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[80%] -translate-x-1/2"
        style={{ background: "radial-gradient(ellipse at top, rgba(240,144,58,0.10), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-[1300px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32 xl:px-24">
        {/* Header */}
        <div className="text-center">
          <motion.p {...fadeUp(0)} className="text-xs font-bold uppercase tracking-[0.25em] sm:text-sm" style={{ color: ORANGE }}>
            Testimonial
          </motion.p>

          <h2
            className="mx-auto mt-5 max-w-3xl text-[clamp(2rem,5vw,3.75rem)] font-medium leading-[1.12] tracking-[-0.03em]"
            aria-label={words.join(" ")}
          >
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "110%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
                >
                  {w}
                </motion.span>
                {i < words.length - 1 && "\u00A0"}
              </span>
            ))}
          </h2>
        </div>

        {/* Bento grid */}
        <motion.ul
          className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr"
          variants={gridVariants}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {reviews.map((r, i) => (
            <ReviewCard key={r.id} r={r} index={i} />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}