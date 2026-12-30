import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/**
 * Responsive Navbar — React + Tailwind CSS
 *
 * Font (add to index.html <head>):
 * <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
 */

const ORANGE = "#E38F3A";

// hrefs must match the section ids exactly (ids are lowercase)
const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Experience", href: "/experience" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const LogoMark = () => (
  <span
    className="flex h-9 w-9 items-center justify-center rounded-lg border sm:h-10 sm:w-10"
    style={{ borderColor: ORANGE, backgroundColor: "rgba(227,143,58,0.12)" }}
    aria-hidden="true"
  >
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill={ORANGE}>
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="11" y="3" width="10" height="6" rx="1.5" />
      <rect x="3" y="11" width="6" height="10" rx="1.5" />
      <rect x="11" y="11" width="10" height="3.5" rx="1.5" />
      <rect x="11" y="17.5" width="10" height="3.5" rx="1.5" />
    </svg>
  </span>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  // close the mobile menu on Escape or when resizing up to desktop
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header
      className="sticky top-0 z-50 bg-black px-3 py-3 sm:px-6 sm:py-4 xl:px-10"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <nav
        aria-label="Main"
        className="relative mx-auto max-w-[1300px] rounded-2xl border border-white/10 bg-[#141416] px-4 py-3 sm:px-6 sm:py-4"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 text-xl font-bold text-white sm:text-2xl">
            <LogoMark />
            Atul's
          </a>

          {/* Desktop links (xl and up, so 7 links always fit) */}
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 xl:flex 2xl:gap-10">
            {links.map((l) => {
              const isActive = active === l.label;
              return (
                <li key={l.label} className="relative">
                  <Link
                    to={l.href}
                    onClick={() => setActive(l.label)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block py-3 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                      isActive ? "" : "text-neutral-300 hover:text-white"
                    }`}
                    style={isActive ? { color: ORANGE } : undefined}
                  >
                    {l.label}
                  </Link>
                  {isActive && (
                    <span
                      className="absolute -bottom-[17px] left-1/2 h-px w-[calc(100%+24px)] -translate-x-1/2"
                      style={{ backgroundColor: ORANGE }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:px-6 sm:text-base"
              style={{ backgroundColor: ORANGE }}
            >
              Hire Me
            </a>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-white transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:h-12 sm:w-12 xl:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile / tablet menu */}
        <div
          id="mobile-menu"
          className={`grid transition-all duration-300 ease-out xl:hidden ${
            open ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <ul className="overflow-hidden">
            {links.map((l) => {
              const isActive = active === l.label;
              return (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => {
                      setActive(l.label);
                      setOpen(false);
                    }}
                    tabIndex={open ? 0 : -1}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-4 text-base font-medium transition-colors hover:bg-white/5 sm:text-lg ${
                      isActive ? "" : "text-neutral-200"
                    }`}
                    style={isActive ? { color: ORANGE } : undefined}
                  >
                    {l.label}
                    {isActive && <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ORANGE }} />}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}