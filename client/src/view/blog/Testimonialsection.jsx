import { useCallback, useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "We had an opportunity to make significant investments in our technology. That required engineering talent beyond our capacity. Recognizing that the projects spanned different aspects of our business, it was important that we engage with a firm that had significant Education Technology expertise. Magic offered a mix of domain and technical expertise to meet our needs that has helped us on several projects.",
    name: "Mike Rodbell",
    role: "Vice President, Technology at Explore Learning",
    avatar: "https://i.pravatar.cc/240?img=12",
    logo: "explore",
  },
  // Placeholder slides: replace with your real testimonials
  {
    quote:
      "Replace this with another client testimonial. The layout adapts to short and long quotes, keeping the logo, divider and author block aligned.",
    name: "Client Name",
    role: "Job Title at Company",
    avatar: "https://i.pravatar.cc/240?img=32",
    logo: "Company",
  },
  {
    quote:
      "Replace this with a third testimonial. Add as many slides as you like and the dots and scrollbar will update automatically.",
    name: "Client Name",
    role: "Job Title at Company",
    avatar: "https://i.pravatar.cc/240?img=47",
    logo: "Company",
  },
];

function Logo({ type }) {
  if (type === "explore") {
    return (
      <span className="select-none text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-[2.6rem] xl:text-5xl">
        Explor
        <span className="font-serif italic text-orange-400">el</span>
        earning
        <sup className="text-[0.3em] align-top">®</sup>
      </span>
    );
  }
  return <span className="text-3xl font-semibold tracking-tight text-white/80 sm:text-4xl">{type}</span>;
}

function useInView(threshold = 0.2) {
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

function Slide({ t, show }) {
  return (
    <article className="grid w-full shrink-0 snap-center items-center gap-8 px-4 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,2.4fr)] md:gap-10 lg:gap-14 lg:px-12">
      {/* Logo */}
      <div
        className={`flex justify-start transition-all duration-700 motion-reduce:transition-none md:justify-center
        ${show ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}
      >
        <Logo type={t.logo} />
      </div>

      {/* Divider: draws itself */}
      <div
        className={`h-px w-full origin-left bg-white/70 transition-transform duration-1000 delay-200 motion-reduce:transition-none
        md:h-full md:min-h-[22rem] md:w-px md:origin-top
        ${show ? "scale-100" : "scale-0"}`}
      />

      {/* Quote + author */}
      <div className="py-2 md:py-6">
        <blockquote
          className={`font-['Poppins'] text-lg font-light leading-relaxed text-neutral-200 transition-all duration-1000 delay-300
          motion-reduce:transition-none sm:text-xl lg:text-2xl lg:leading-[1.55]
          ${show ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          “{t.quote}”
        </blockquote>

        <div
          className={`group mt-10 flex items-center gap-5 transition-all duration-1000 delay-500 motion-reduce:transition-none
          ${show ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          <img
            src={t.avatar}
            alt={t.name}
            loading="lazy"
            className="h-20 w-20 rounded-full border-2 border-white/40 object-cover transition duration-500 group-hover:scale-110 group-hover:border-orange-400 sm:h-24 sm:w-24"
          />
          <div>
            <h3 className="font-['Poppins'] text-xl font-semibold text-white sm:text-2xl">{t.name}</h3>
            <p className="mt-1 font-['Barlow'] text-base text-neutral-300 sm:text-xl">{t.role}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialSection() {
  const [sectionRef, shown] = useInView();
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  useEffect(() => {
    window.addEventListener("resize", onScroll);
    return () => window.removeEventListener("resize", onScroll);
  }, [onScroll]);

  const goTo = (i) => {
    const el = trackRef.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="flex min-h-screen flex-col justify-center bg-black py-14 text-white sm:py-20">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;500&family=Poppins:wght@300;400;500;600&display=swap');
        .t-track { scrollbar-width: thin; scrollbar-color: #fb923c #1a1a1a; }
        .t-track::-webkit-scrollbar { height: 6px; }
        .t-track::-webkit-scrollbar-track { background: #1a1a1a; border-radius: 999px; }
        .t-track::-webkit-scrollbar-thumb { background: #fb923c; border-radius: 999px; }
        .t-track::-webkit-scrollbar-thumb:hover { background: #fdba74; }
        @media (prefers-reduced-motion: reduce) { .t-track { scroll-behavior: auto; } }
      `}</style>

      <div className="mx-auto w-full max-w-[1400px] px-2 sm:px-6">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="t-track flex snap-x snap-mandatory overflow-x-auto scroll-smooth pb-6"
        >
          {testimonials.map((t, i) => (
            <Slide key={i} t={t} show={shown} />
          ))}
        </div>

        {/* Dots */}
        <div className="mt-6 flex justify-center gap-2.5" role="tablist" aria-label="Testimonials">
          {testimonials.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={active === i}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                active === i ? "w-7 bg-orange-400" : "w-2 bg-neutral-600 hover:bg-neutral-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}