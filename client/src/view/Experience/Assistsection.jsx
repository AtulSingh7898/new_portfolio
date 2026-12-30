import { useEffect, useRef, useState } from "react";

const brands = [
  { name: "Jeep", cls: "font-extrabold tracking-tight text-2xl" },
  { name: "amazon", cls: "font-semibold text-xl" },
  { name: "●bitcoin", cls: "italic font-semibold text-lg" },
  { name: "HubSpot", cls: "font-medium text-lg tracking-wide" },
  { name: "stripe", cls: "font-extrabold text-2xl tracking-tight" },
  { name: "Google", cls: "font-serif text-2xl" },
];

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
    {children}
  </svg>
);

const services = [
  {
    title: "UI Design",
    text: "We create intuitive, visually appealing interfaces that enhance user experience and navigation, ensuring your app is both beautiful and functional across all devices.",
    icon: (
      <Icon>
        <circle cx="9" cy="8" r="3.2" />
        <circle cx="15.5" cy="8" r="3.2" />
        <circle cx="9" cy="15" r="3.2" />
        <path d="M12.5 11.8a3.2 3.2 0 1 1 3.2 3.2 3.2 3.2 0 0 1-3.2-3.2z" />
      </Icon>
    ),
  },
  {
    title: "Development",
    text: "Our team builds reliable, scalable solutions, delivering clean code that powers websites and mobile apps with top-notch performance and security.",
    icon: (
      <Icon>
        <path d="M6 4h12v4.5h-7V11h6v4h-6v5H6z" />
      </Icon>
    ),
  },
  {
    title: "Graphic Design",
    text: "We design responsive, user-friendly websites that blend aesthetics with functionality, providing a seamless experience across devices and reflecting your brand's identity.",
    icon: (
      <Icon>
        <path d="M5 19l1.2-5 7.8-9 4 3.5-8 9.3L5 19zm9.6-14.4l1.3-1.5a1 1 0 0 1 1.4-.1l2.3 2a1 1 0 0 1 .1 1.4L18.4 8z" />
      </Icon>
    ),
  },
  {
    title: "Branding",
    text: "We craft memorable brand identities, from logos to complete strategies, ensuring consistency and a strong connection with your audience across all platforms.",
    icon: (
      <Icon>
        <path d="M5 5h14v3.5h-5.2V19h-3.6V8.5H5z" />
      </Icon>
    ),
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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

function ServiceCard({ item, index, show }) {
  return (
    <article
      style={{ transitionDelay: show ? `${index * 120}ms` : "0ms" }}
      className={`group flex min-h-[220px] flex-col justify-between rounded-3xl bg-white p-6 shadow-lg
        transition-all duration-700 ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-12px_rgba(87,165,184,0.45)]
        motion-reduce:transition-none
        ${show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
    >
      <div className="flex items-start gap-5">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-500
          transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-110 motion-reduce:transition-none"
        >
          {item.icon}
        </span>
        <p className="text-sm leading-relaxed text-neutral-500 sm:text-[15px]">{item.text}</p>
      </div>
      <div className="mt-8 flex items-end justify-between">
        <h3 className="text-xl font-medium text-neutral-900">{item.title}</h3>
        <span className="text-xl text-neutral-400 transition-colors duration-300 group-hover:text-indigo-500">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </article>
  );
}

export default function AssistSection() {
  const [cardsRef, cardsShown] = useInView();

  return (
    <main className="min-h-screen bg-black px-4 py-4 font-sans text-white sm:px-6 lg:px-8">
      <style>{`
        @keyframes heroIn { from { opacity: 0; transform: translateY(28px) scale(.98); } to { opacity: 1; transform: none; } }
        @keyframes lineIn { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes drift { 0%,100% { transform: translate(0,0); } 50% { transform: translate(30px,-20px); } }
        .hero-in { animation: heroIn .9s cubic-bezier(.2,.7,.2,1) both; }
        .line-in { display:block; animation: lineIn .8s cubic-bezier(.2,.7,.2,1) both; }
        .marquee { animation: marquee 22s linear infinite; }
        .drift { animation: drift 10s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-in, .line-in, .marquee, .drift { animation: none !important; }
        }
      `}</style>

      {/* Hero */}
      <section className="hero-in relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-[#57a5b8] px-6 py-12 sm:px-10 sm:py-16 lg:px-[4.5rem] lg:py-20">
        <div className="drift pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <h1 className="relative max-w-5xl text-3xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-[4.2rem]">
          <span className="line-in" style={{ animationDelay: "250ms" }}>
            My mission is to assist startups and enterprises in
          </span>
          <span className="line-in" style={{ animationDelay: "400ms" }}>
            creating an emotional bond between their products and
          </span>
          <span className="line-in" style={{ animationDelay: "550ms" }}>
            satisfied, engaged customers.
          </span>
        </h1>

        {/* Logo marquee */}
        <div
          className="relative mt-10 overflow-hidden sm:mt-14"
          style={{ maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)" }}
        >
          <div className="marquee flex w-max items-center gap-12 text-white/60 sm:gap-16">
            {[...brands, ...brands].map((b, i) => (
              <span key={i} className={`whitespace-nowrap ${b.cls}`}>
                {b.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        ref={cardsRef}
        className="mx-auto mt-16 grid max-w-[1400px] gap-8 pb-16 sm:mt-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,3.2fr)] lg:gap-10"
      >
        <h2
          className={`text-4xl font-medium leading-[1.05] tracking-tight transition-all duration-700 sm:text-5xl lg:text-[3.4rem]
          motion-reduce:transition-none ${cardsShown ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
        >
          How Can I Assist You?
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => (
            <ServiceCard key={s.title} item={s} index={i} show={cardsShown} />
          ))}
        </div>
      </section>
    </main>
  );
}