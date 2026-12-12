"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Icon from "./Icons";
import { EDITORIAL_EASE, SPRING_SNAPPY } from "@/lib/motion";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#album", label: "Album & Works" },
  { href: "#socials", label: "Socials" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const reduce = useReducedMotion();

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto max-w-6xl rounded-full border border-ink-800/90 bg-ink-950/85 px-5 py-2.5 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md"
      >
        <div className="flex items-center justify-between">
          <a
            href="#home"
            onClick={() => setActive("#home")}
            className="inline-flex items-center gap-2 font-serif text-lg italic text-cream transition-opacity hover:opacity-85"
          >
            <span className="h-2 w-2 rounded-full bg-crimson" aria-hidden="true" />
            Vasya
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <li key={l.href} className="relative">
                  <a
                    href={l.href}
                    onClick={() => setActive(l.href)}
                    className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive ? "text-cream" : "text-rose hover:text-cream"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={reduce ? { duration: 0 } : SPRING_SNAPPY}
                        className="absolute inset-0 -z-10 rounded-full border border-crimson/70 bg-crimson/90 shadow-sm"
                      />
                    )}
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="rounded-full p-2 text-cream transition-colors hover:bg-ink-800 md:hidden"
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              key="mobile-menu"
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="mt-2.5 flex flex-col gap-1 overflow-hidden border-t border-ink-800 pt-2.5 md:hidden"
            >
              {links.map((l) => {
                const isActive = active === l.href;
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => {
                        setActive(l.href);
                        setOpen(false);
                      }}
                      className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-crimson text-cream"
                          : "text-rose hover:bg-ink-800 hover:text-cream"
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
