"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Icon, { type IconName } from "./Icons";
import { EDITORIAL_EASE, SPRING_SNAPPY, VIEWPORT_ONCE } from "@/lib/motion";
import type { Profile, SocialLink } from "@/types/portfolio";

const iconFor: Record<SocialLink["id"], IconName> = {
  instagram: "instagram",
  linkedin: "linkedin",
  email: "mail",
  whatsapp: "whatsapp",
};

export default function SocialsFooterSection({
  profile,
  socials,
}: {
  profile: Profile;
  socials: SocialLink[];
}) {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    if (success) {
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } else {
      window.prompt("Salin email:", profile.email);
    }
  }

  return (
    <>
      <section id="socials" className="panel overflow-hidden px-6 py-12 sm:px-12">
        <p className="editorial-kicker mb-3">
          <Icon name="sparkle" className="h-3.5 w-3.5 text-crimson-bright" />
          Let&apos;s Connect
        </p>
        <h2 className="font-serif text-5xl italic text-cream sm:text-7xl">Socials</h2>
        <p className="mt-3 max-w-xl text-rose">
          Langsung klik tautan di bawah untuk terhubung denganku.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {socials.map((s, i) => {
            const external = s.href.startsWith("http");
            return (
              <motion.li
                key={s.id}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.48, delay: i * 0.07, ease: EDITORIAL_EASE }}
                className="flex gap-2"
              >
                <motion.a
                  href={s.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  whileHover={reduce ? undefined : { y: -3 }}
                  whileTap={reduce ? undefined : { scale: 0.985 }}
                  transition={SPRING_SNAPPY}
                  className="group flex min-w-0 flex-1 items-center gap-4 rounded-3xl border border-ink-800 bg-ink-950/75 p-5 transition-colors duration-200 hover:border-crimson hover:bg-crimson"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-crimson text-cream transition-colors duration-200 group-hover:bg-ink-950">
                    <Icon name={iconFor[s.id]} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-rose transition-colors group-hover:text-cream/85">
                      {s.label}
                    </span>
                    <span className="block truncate font-semibold text-cream">{s.handle}</span>
                  </span>
                  <Icon
                    name="arrow"
                    className="h-5 w-5 shrink-0 text-rose transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cream"
                  />
                </motion.a>

                {s.id === "email" && (
                  <motion.button
                    type="button"
                    onClick={copyEmail}
                    whileHover={reduce ? undefined : { y: -3 }}
                    whileTap={reduce ? undefined : { scale: 0.96 }}
                    transition={SPRING_SNAPPY}
                    aria-label="Salin alamat email"
                    title="Salin email"
                    className={`grid w-14 shrink-0 place-items-center rounded-3xl border transition-colors duration-200 ${
                      copied
                        ? "border-crimson bg-crimson text-cream"
                        : "border-ink-800 bg-ink-950/75 text-cream hover:border-rose/40 hover:bg-ink-800"
                    }`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "check" : "copy"}
                        initial={reduce ? false : { opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduce ? undefined : { opacity: 0, scale: 0.75 }}
                        transition={{ duration: 0.16 }}
                      >
                        <Icon name={copied ? "check" : "copy"} />
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>
                )}
              </motion.li>
            );
          })}
        </ul>

        <p className="mt-4 min-h-5 text-sm text-rose" role="status" aria-live="polite">
          {copied ? `Email ${profile.email} disalin ke clipboard.` : ""}
        </p>
      </section>

      <footer className="px-2 pb-6 pt-2 text-center">
        <p className="font-serif text-2xl italic text-cream">{profile.name}</p>
        <p className="mt-1 text-sm text-rose">
          {profile.education} · {profile.faculty}
        </p>
      </footer>
    </>
  );
}
