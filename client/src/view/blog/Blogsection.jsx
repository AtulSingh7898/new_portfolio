import { useCallback, useEffect, useRef, useState } from "react";

const tagStyles = {
  blue: "bg-blue-900/70 text-blue-300",
  red: "bg-red-900/70 text-red-300",
  green: "bg-green-900/70 text-green-300",
};

const posts = [
  {
    img: "https://picsum.photos/seed/blog-tech/800/520",
    tags: [["Ui Design", "blue"], ["Graphic design", "red"], ["Design", "blue"]],
    title: "The Intersection of Design and Technology",
    text: "The convergence of design and technology has revolutionized the way we create, communicate, and interact with the world around us.",
  },
  {
    img: "https://picsum.photos/seed/blog-designers/800/520",
    tags: [["Ui Design", "green"], ["Graphic design", "red"], ["Design", "blue"]],
    title: "10 Inspiring Designers Who Changed the Game",
    text: "In the world of design, certain individuals stand out for their revolutionary ideas, groundbreaking creations, and profound influence on the industry.",
  },
  {
    img: "https://picsum.photos/seed/blog-creativity/800/520",
    tags: [["Ui Design", "green"], ["Graphic design", "red"], ["Design", "blue"]],
    title: "Nurturing Creativity in Design: Strategies for Unleashing Ideas",
    text: "Creativity lies at the heart of design, problem-solving, and artistic expression, yet nurturing creativity is not always easy.",
  },
  {
    img: "https://picsum.photos/seed/blog-future/800/520",
    tags: [["Ui Design", "blue"], ["Graphic design", "red"], ["Design", "green"]],
    title: "Designing for the Future: Trends to Watch",
    text: "From adaptive interfaces to expressive typography, the next wave of design trends is reshaping how products feel and behave.",
  },
];

const Arrow = ({ dir = "right", className = "" }) => (
  <svg viewBox="0 0 24 24" className={`h-6 w-6 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === "right" ? <path d="M4 12h16M14 6l6 6-6 6" /> : <path d="M20 12H4M10 6l-6 6 6 6" />}
  </svg>
);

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

function PostCard({ post, index, show }) {
  return (
    <article
      style={{ transitionDelay: show ? `${index * 120}ms` : "0ms" }}
      className={`group w-[82vw] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#0d1117] transition-all duration-700
        ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-15px_rgba(52,211,153,0.35)] motion-reduce:transition-none
        sm:w-[360px] lg:w-[400px] xl:w-[430px]
        ${show ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={post.img}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none"
        />
      </div>
      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap gap-3">
          {post.tags.map(([label, color]) => (
            <span key={label} className={`rounded-full px-3.5 py-1 text-sm ${tagStyles[color]}`}>
              {label}
            </span>
          ))}
        </div>
        <p className="mt-6 text-sm text-neutral-400">March 20, 2024 — 9 min read</p>
        <h3 className="mt-2 text-xl font-medium leading-snug text-white transition-colors group-hover:text-emerald-300 sm:text-2xl">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-neutral-400">{post.text}</p>
      </div>
    </article>
  );
}

export default function BlogSection() {
  const [sectionRef, shown] = useInView();
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const stepSize = () => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };

  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const step = stepSize();
    const max = track.scrollWidth - track.clientWidth;
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft >= max - 4);
    setActive(track.scrollLeft >= max - 4 ? posts.length - 1 : Math.round(track.scrollLeft / step));
  }, []);

  useEffect(() => {
    onScroll();
    window.addEventListener("resize", onScroll);
    return () => window.removeEventListener("resize", onScroll);
  }, [onScroll]);

  const goTo = (i) => trackRef.current?.scrollTo({ left: i * stepSize(), behavior: "smooth" });
  const next = () => trackRef.current?.scrollBy({ left: stepSize(), behavior: "smooth" });
  const prev = () => trackRef.current?.scrollBy({ left: -stepSize(), behavior: "smooth" });

  return (
    <section ref={sectionRef} className="min-h-screen bg-black py-12 font-sans text-white sm:py-16 lg:py-20">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600&display=swap');
        .font-sans { font-family: 'Manrope', ui-sans-serif, system-ui, sans-serif; }
        @keyframes riseIn { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        .rise { animation: riseIn .8s cubic-bezier(.2,.7,.2,1) both; }
        @keyframes nudge { 0%,100% { transform: translate(0,0); } 50% { transform: translate(3px,-3px); } }
        .nudge { animation: nudge 1.6s ease-in-out infinite; }
        .track { scrollbar-width: thin; scrollbar-color: #34d399 #161b22; }
        .track::-webkit-scrollbar { height: 6px; }
        .track::-webkit-scrollbar-track { background: #161b22; border-radius: 999px; }
        .track::-webkit-scrollbar-thumb { background: #34d399; border-radius: 999px; }
        .track::-webkit-scrollbar-thumb:hover { background: #6ee7b7; }
        @media (prefers-reduced-motion: reduce) { .rise, .nudge { animation: none !important; } .track { scroll-behavior: auto; } }
      `}</style>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <button className="rise rounded-md bg-neutral-800 px-2.5 py-1 text-sm text-neutral-100 transition hover:bg-neutral-700" style={{ animationDelay: "50ms" }}>
              View all blogs
            </button>
            <h2 className="rise mt-6 text-3xl font-semibold tracking-tight sm:text-4xl" style={{ animationDelay: "150ms" }}>
              Blog and Article
            </h2>
            <p className="rise mt-4 text-base leading-relaxed text-neutral-300 sm:text-xl" style={{ animationDelay: "250ms" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
            </p>
          </div>
          <a
            href="#"
            className="rise group inline-flex items-center gap-2 text-emerald-300 transition hover:text-emerald-200 md:pb-2"
            style={{ animationDelay: "350ms" }}
          >
            Learn more
            <svg viewBox="0 0 24 24" className="nudge h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </a>
        </div>

        {/* Scrolling track */}
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="track mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 sm:mt-14 sm:gap-8"
        >
          {posts.map((p, i) => (
            <PostCard key={p.title} post={p} index={i} show={shown} />
          ))}
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-center justify-between px-1 sm:mt-8">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Blog slides">
            {posts.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={active === i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                  active === i ? "w-6 bg-white" : "w-2 bg-neutral-600 hover:bg-neutral-400"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={prev}
              disabled={atStart}
              aria-label="Previous"
              className="text-white transition hover:-translate-x-1 disabled:pointer-events-none disabled:text-neutral-600"
            >
              <Arrow dir="left" />
            </button>
            <button
              onClick={next}
              disabled={atEnd}
              aria-label="Next"
              className="text-white transition hover:translate-x-1 disabled:pointer-events-none disabled:text-neutral-600"
            >
              <Arrow dir="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}