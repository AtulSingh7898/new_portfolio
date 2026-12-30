import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * "Get in touch with our team" contact form — React + Tailwind CSS + Motion (black background)
 * npm i motion
 *
 * The form validates on the client and simulates sending. Replace the `sendForm` function
 * with a real request (fetch to your API, EmailJS, Formspree, Web3Forms, etc.).
 */

const ORANGE = "#F0903A";
const EASE = [0.22, 1, 0.36, 1];

const INFO = {
  office: "Metrotech Center, NY 11201",
  phone: "+1 4995 4919 4004",
  email: "hello@moniveo.com",
  hours: "Monday - Friday (07 am - 05 pm)",
};

/* ---------- icons ---------- */

const Svg = ({ children }) => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const BuildingIcon = () => (
  <Svg>
    <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 10h5a1 1 0 0 1 1 1v10M2 21h20M8 8h2M8 12h2M8 16h2M17 14h1M17 17h1" />
  </Svg>
);
const PhoneIcon = () => (
  <Svg>
    <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </Svg>
);
const MailIcon = () => (
  <Svg>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Svg>
);
const ClockIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);

const cards = [
  { title: "Head Office", text: INFO.office, Icon: BuildingIcon },
  { title: "Call Center", text: INFO.phone, Icon: PhoneIcon },
  { title: "Email", text: INFO.email, Icon: MailIcon },
  { title: "Working Hours", text: INFO.hours, Icon: ClockIcon },
];

/* ---------- variants ---------- */

const stagger = (gap = 0.1, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

const rise = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/* ---------- form field ---------- */

const inputBase =
  "w-full rounded-xl border bg-[#0d0d0f] px-4 py-3.5 text-sm text-white placeholder:text-neutral-600 outline-none transition-[border-color,box-shadow] duration-200 focus:border-[#F0903A] focus:shadow-[0_0_0_3px_rgba(240,144,58,0.18)] sm:text-[15px]";

function Field({ id, label, error, children, className = "" }) {
  return (
    <motion.div variants={rise} className={className}>
      <label htmlFor={id} className="mb-2 block text-xs font-medium text-neutral-300 sm:text-sm">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 text-xs text-red-400"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ---------- component ---------- */

const empty = { first: "", last: "", email: "", code: "+1", phone: "", job: "", company: "", message: "" };

// replace with a real API call
const sendForm = (data) => new Promise((res) => setTimeout(res, 1400));

export default function ContactForm() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.first.trim()) er.first = "Please enter your first name";
    if (!form.last.trim()) er.last = "Please enter your last name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Please enter a valid email";
    if (form.phone && !/^[\d\s\-()]{6,}$/.test(form.phone)) er.phone = "Please enter a valid phone number";
    if (form.message.trim().length < 10) er.message = "Message should be at least 10 characters";
    return er;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus("sending");
    try {
      await sendForm(form);
      setStatus("sent");
      setForm(empty);
    } catch {
      setStatus("idle");
      setErrors({ message: "Something went wrong. Please try again." });
    }
  };

  const heading = [
    { t: "Get", accent: true }, { t: "In", accent: true }, { t: "Touch", accent: true },
    { t: "With" }, { t: "Our" }, { t: "Team" },
  ];

  return (
    <section id="get-in-touch" className="relative overflow-hidden bg-black font-sans text-white">
      {/* soft glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 h-[70%] w-[60%] -translate-y-1/2"
        style={{ background: "radial-gradient(ellipse at center, rgba(240,144,58,0.10), transparent 65%)" }}
      />

      <div className="relative mx-auto grid max-w-[1300px] items-center gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-32 xl:px-24">
        {/* LEFT */}
        <motion.div variants={stagger(0.1)} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, margin: "-80px" }}>
          <motion.span
            variants={rise}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] font-bold uppercase tracking-wider sm:text-xs"
            style={{ color: ORANGE }}
          >
            <span className="h-3.5 w-3.5"><PhoneIcon /></span>
            Contact us
          </motion.span>

          <h2 className="mt-6 text-[clamp(2.4rem,5.5vw,4.25rem)] font-medium leading-[1.08] tracking-[-0.03em]" aria-label="Get In Touch With Our Team">
            {[heading.slice(0, 3), heading.slice(3)].map((line, li) => (
              <span key={li} className="block" aria-hidden="true">
                {line.map((w, i) => (
                  <span key={w.t} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                    <motion.span
                      className="inline-block"
                      style={w.accent ? { color: ORANGE } : undefined}
                      initial={reduce ? false : { y: "110%" }}
                      whileInView={{ y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.8, ease: EASE, delay: (li * 3 + i) * 0.07 }}
                    >
                      {w.t}
                    </motion.span>
                    {i < line.length - 1 && "\u00A0"}
                  </span>
                ))}
              </span>
            ))}
          </h2>

          <motion.p variants={rise} className="mt-6 max-w-md text-base leading-8 text-neutral-400 sm:text-lg">
            Fill out the form and our team will get back to you within 1–2 business days.
          </motion.p>

          {/* info cards */}
          <motion.ul variants={stagger(0.1, 0.1)} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {cards.map(({ title, text, Icon }) => (
              <motion.li key={title} variants={rise}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="group h-full rounded-2xl border border-white/10 bg-[#111113] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#F0903A]/50 hover:shadow-[0_20px_50px_-25px_rgba(240,144,58,0.35)] sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-6 w-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon />
                    </span>
                    <h3 className="text-base font-medium sm:text-lg">{title}</h3>
                  </div>
                  <p className="mt-4 break-words text-sm leading-6 text-neutral-400">{text}</p>
                </motion.div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* RIGHT: form card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#141416]"
        >
          {/* orange band peeking above the card */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-10" style={{ background: `linear-gradient(90deg, ${ORANGE}, #ffb36b)` }} />

          <div className="relative mt-5 rounded-t-[24px] bg-[#141416] p-5 pt-7 sm:p-8 sm:pt-9">
            <AnimatePresence mode="wait" initial={false}>
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="flex min-h-[460px] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <svg viewBox="0 0 52 52" className="h-20 w-20" fill="none" stroke={ORANGE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <motion.circle cx="26" cy="26" r="23" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: EASE }} />
                    <motion.path d="m15 27 8 8 14-16" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, ease: EASE, delay: 0.5 }} />
                  </svg>
                  <h3 className="mt-6 text-2xl font-semibold">Message sent!</h3>
                  <p className="mt-2 max-w-xs text-neutral-400">Thanks for reaching out. We&apos;ll get back to you within 1–2 business days.</p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium transition hover:border-[#F0903A] hover:text-[#F0903A] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  variants={stagger(0.06, 0.3)}
                  initial={reduce ? false : "hidden"}
                  whileInView="show"
                  viewport={{ once: true, margin: "-60px" }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2"
                >
                  <Field id="first" label="First Name" error={errors.first}>
                    <input id="first" value={form.first} onChange={set("first")} placeholder="Enter first name" autoComplete="given-name" className={`${inputBase} ${errors.first ? "border-red-500/70" : "border-white/10"}`} />
                  </Field>

                  <Field id="last" label="Last Name" error={errors.last}>
                    <input id="last" value={form.last} onChange={set("last")} placeholder="Enter last name" autoComplete="family-name" className={`${inputBase} ${errors.last ? "border-red-500/70" : "border-white/10"}`} />
                  </Field>

                  <Field id="email" label="Work Email" error={errors.email}>
                    <input id="email" type="email" value={form.email} onChange={set("email")} placeholder="Enter work email" autoComplete="email" className={`${inputBase} ${errors.email ? "border-red-500/70" : "border-white/10"}`} />
                  </Field>

                  <Field id="phone" label="Phone Number" error={errors.phone}>
                    <div className={`flex overflow-hidden rounded-xl border bg-[#0d0d0f] transition-[border-color,box-shadow] duration-200 focus-within:border-[#F0903A] focus-within:shadow-[0_0_0_3px_rgba(240,144,58,0.18)] ${errors.phone ? "border-red-500/70" : "border-white/10"}`}>
                      <select
                        aria-label="Country code"
                        value={form.code}
                        onChange={set("code")}
                        className="w-[76px] shrink-0 cursor-pointer bg-transparent py-3.5 pl-3 text-sm text-neutral-300 outline-none"
                      >
                        {["+1", "+44", "+61", "+91", "+49", "+81"].map((c) => (
                          <option key={c} value={c} className="bg-[#141416]">{c}</option>
                        ))}
                      </select>
                      <input id="phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="Enter phone number" autoComplete="tel-national" className="min-w-0 flex-1 bg-transparent px-2 py-3.5 text-sm text-white outline-none placeholder:text-neutral-600 sm:text-[15px]" />
                    </div>
                  </Field>

                  <Field id="job" label="Job Title">
                    <input id="job" value={form.job} onChange={set("job")} placeholder="Enter job title" autoComplete="organization-title" className={`${inputBase} border-white/10`} />
                  </Field>

                  <Field id="company" label="Company Name">
                    <input id="company" value={form.company} onChange={set("company")} placeholder="Enter company name" autoComplete="organization" className={`${inputBase} border-white/10`} />
                  </Field>

                  <Field id="message" label="Message" error={errors.message} className="sm:col-span-2">
                    <textarea id="message" rows={6} value={form.message} onChange={set("message")} placeholder="Enter message" className={`${inputBase} min-h-[150px] resize-y sm:min-h-[170px] ${errors.message ? "border-red-500/70" : "border-white/10"}`} />
                  </Field>

                  <motion.div variants={rise} className="sm:col-span-2">
                    <motion.button
                      type="submit"
                      disabled={status === "sending"}
                      whileHover={status === "sending" ? undefined : { y: -3, scale: 1.01 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="relative mt-2 flex w-full items-center justify-center gap-3 overflow-hidden rounded-full py-4 text-base font-semibold text-white shadow-lg shadow-[#F0903A]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:cursor-wait disabled:opacity-90"
                      style={{ background: `linear-gradient(180deg, #ffa24f, ${ORANGE})` }}
                    >
                      {status === "sending" ? (
                        <>
                          <motion.span
                            className="block h-5 w-5 rounded-full border-2 border-white/40 border-t-white"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, ease: "linear", repeat: Infinity }}
                          />
                          Sending...
                        </>
                      ) : (
                        "Submit"
                      )}
                    </motion.button>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}