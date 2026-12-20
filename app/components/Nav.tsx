"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { freeCallUrl } from "../lib/links";

const links = [
  { label: "Portfolio", href: "/builds" },
  { label: "Speaking", href: "/speaking" },
  { label: "For brands", href: "/brands" },
  { label: "Learn", href: "/learn" },
  { label: "Work with me", href: "/#work-with-me" },
  { label: "Books & essays", href: "/hope" },
];

const callButton =
  "inline-flex items-center justify-center rounded bg-[var(--crimson)] text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--crimson-light)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--crimson)]";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);
  const isHome = pathname === "/";
  const useSolidNav = !isHome || scrolled || menuOpen;
  // Names the page in Calendly, so a booked call says where it came from.
  const page = isHome ? "home" : pathname.slice(1).replaceAll("/", "-");
  const bar = `block h-0.5 w-6 transition-[transform,opacity,background-color] duration-200 ${
    useSolidNav ? "bg-[var(--ink)]" : "bg-white"
  }`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setScrolled(window.scrollY > 40);
  }, [pathname]);

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-6 top-2 z-[60] -translate-y-24 rounded bg-white px-4 py-3 font-semibold text-[var(--crimson)] focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        data-tone={useSolidNav ? undefined : "ink"}
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
          useSolidNav
            ? "border-[var(--border)] bg-white/95 backdrop-blur-sm"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1 px-3 sm:px-6">
          <Link
            href="/"
            aria-label="Home" onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-12 shrink-0 items-center"
          >
            <Image
              src="/logo.png"
              alt="West III"
              width={80}
              height={80}
              className={`h-16 w-16 object-contain transition-[filter] sm:w-20 duration-300 ${
                useSolidNav ? "" : "brightness-0 invert"
              }`}
              preload
            />
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden items-center gap-5 lg:flex"
            aria-label="Primary"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={
                  pathname.startsWith(link.href) ? "page" : undefined
                }
                className={`inline-flex min-h-12 min-w-12 items-center justify-center text-sm font-medium transition-colors duration-200 ${
                  useSolidNav
                    ? "text-[var(--ink-secondary)] hover:text-[var(--crimson)]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={freeCallUrl(`nav-${page}`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${callButton} min-h-12 px-4 py-2`}
            >
              Book a free call
            </a>
          </nav>

          {/* Phone: the call button stays on the bar, next to the menu. */}
          <div className="flex items-center gap-1 lg:hidden">
            <a
              href={freeCallUrl(`nav-phone-${page}`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${callButton} min-h-12 px-3.5`}
            >
              Book a free call
            </a>
            <button
              type="button"
              className="flex h-12 w-12 flex-col items-center justify-center gap-1.5"
              onClick={() => setMenuOpen((open) => !open)}
              ref={menuButton}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <span
                className={`${bar} ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span className={`${bar} ${menuOpen ? "opacity-0" : ""}`} />
              <span
                className={`${bar} ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            className="flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-b border-[var(--border)] bg-white px-6 pb-4 lg:hidden"
            aria-label="Mobile"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={
                  pathname.startsWith(link.href) ? "page" : undefined
                }
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 shrink-0 items-center text-base font-medium text-[var(--ink-secondary)] hover:text-[var(--crimson)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      {!isHome && <div className="h-16" aria-hidden="true" />}
    </>
  );
}
