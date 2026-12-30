import React, { useEffect, useRef, useState } from "react";

/* ---------- Hook ---------- */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

/* ---------- Shared field styles ---------- */
const FIELD =
  "w-full bg-white/60 px-6 text-[0.95rem] text-neutral-900 placeholder:text-neutral-500 outline-none " +
  "transition-all duration-300 focus:bg-white/90 focus:shadow-[0_8px_24px_rgba(99,102,241,0.18)] " +
  "focus-visible:ring-2 focus-visible:ring-indigo-300";

/* ---------- Page ---------- */
export default function Contacts() {
  const [ref, seen] = useInView();
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    // Replace this timeout with your real request (fetch / emailjs / API route)
    setTimeout(() => {
      setStatus("sent");
      setValues({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 900);
  };

  const label = status === "sending" ? "Sending..." : status === "sent" ? "Sent, thank you!" : "Submit";

  return (
    <main className="flex min-h-screen items-center bg-black p-3 sm:p-6">
      <style>{`
        @keyframes panelIn {
          from { opacity: 0; transform: translateY(40px) scale(.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(32px); filter: blur(10px); }
          to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
        }
        @keyframes rise {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes drift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50%      { transform: translate3d(-6%, 4%, 0) scale(1.12); }
        }

        .panel-in { animation: panelIn .9s cubic-bezier(.2,.7,.2,1) backwards; }
        .card-in  { animation: cardIn 1s cubic-bezier(.2,.7,.2,1) .2s backwards; }
        .rise-in  { animation: rise .8s cubic-bezier(.2,.7,.2,1) backwards; }
        .drift    { animation: drift 12s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .panel-in, .card-in, .rise-in, .drift { animation: none; }
        }
      `}</style>

      <section
        ref={ref}
        aria-label="Contact"
        className={`mx-auto w-full max-w-[1400px] rounded-[1.75rem] bg-[#f7f7f7] p-3 sm:rounded-[2.5rem] sm:p-6 lg:p-8
                    shadow-[0_20px_60px_rgba(255,255,255,0.06)] ${seen ? "panel-in" : "opacity-0"}`}
      >
        {/* Gradient card */}
        <div
          className={`relative overflow-hidden rounded-[1.5rem] bg-gradient-to-r from-white via-[#e6e6fb] to-[#cbcbf6]
                      px-5 py-14 sm:rounded-[2rem] sm:px-10 sm:py-20 lg:py-28 ${seen ? "card-in" : "opacity-0"}`}
        >
          {/* Soft drifting glow (ambient motion) */}
          <div
            aria-hidden="true"
            className="drift pointer-events-none absolute -right-[10%] top-[10%] h-[120%] w-[55%] rounded-full bg-[#b9b9f5]/60 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[5%] top-0 h-full w-[35%] bg-gradient-to-r from-white to-transparent"
          />

          <div className="relative mx-auto w-full max-w-[860px]">
            <h2
              className="rise-in text-center text-3xl font-medium leading-[1.1] tracking-tight text-neutral-900 sm:text-5xl lg:text-[3.4rem]"
              style={{ animationDelay: "450ms" }}
            >
              Contact with me to sizzle your project
            </h2>

            <p
              className="rise-in mx-auto mt-5 max-w-[640px] text-center text-sm leading-6 text-neutral-800 sm:mt-6 sm:text-base"
              style={{ animationDelay: "560ms" }}
            >
              Feel free to contact me if having any questions. I'm available for new projects or just for chatting.
            </p>

            <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-4 sm:mt-12 sm:gap-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={onChange}
                  placeholder="Name"
                  aria-label="Name"
                  required
                  autoComplete="name"
                  className={`${FIELD} rise-in h-14 rounded-full sm:h-[62px]`}
                  style={{ animationDelay: "680ms" }}
                />
                <input
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={onChange}
                  placeholder="Email"
                  aria-label="Email"
                  required
                  autoComplete="email"
                  className={`${FIELD} rise-in h-14 rounded-full sm:h-[62px]`}
                  style={{ animationDelay: "780ms" }}
                />
              </div>

              <textarea
                name="message"
                value={values.message}
                onChange={onChange}
                placeholder="Work Description..."
                aria-label="Work description"
                required
                rows={6}
                className={`${FIELD} rise-in min-h-[160px] resize-none rounded-[1.5rem] py-5 sm:min-h-[236px] sm:py-6`}
                style={{ animationDelay: "880ms" }}
              />

              <button
                type="submit"
                disabled={status === "sending"}
                className={`rise-in mt-2 h-14 w-full rounded-full text-sm font-semibold text-white sm:mt-3 sm:h-[62px] sm:text-base
                            shadow-[0_14px_30px_rgba(0,0,0,0.25)] transition-all duration-300
                            hover:-translate-y-1 hover:shadow-[0_20px_38px_rgba(0,0,0,0.32)]
                            active:translate-y-0 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80
                            focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2
                            ${status === "sent" ? "bg-emerald-700" : "bg-[#363838] hover:bg-neutral-900"}`}
                style={{ animationDelay: "980ms" }}
              >
                {label}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}