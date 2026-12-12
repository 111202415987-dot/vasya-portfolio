"use client";

import { motion, useReducedMotion } from "framer-motion";
import Icon from "./Icons";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import type { Profile } from "@/types/portfolio";

export default function AboutSection({ profile }: { profile: Profile }) {
  const reduce = useReducedMotion();

  const facts = [
    { k: "Domisili", v: profile.city },
    { k: "Lahir", v: profile.birth },
    { k: "Angkatan", v: String(profile.entryYear) },
    { k: "Semester", v: String(profile.semester) },
    { k: "IPK", v: profile.gpa },
    { k: "Organisasi", v: profile.organization },
  ];

  return (
    <section id="about" className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="panel p-8 sm:p-12"
      >
        <p className="editorial-kicker mb-4">
          <Icon name="sparkle" className="h-3.5 w-3.5 text-crimson-bright" />
          Cerita Singkat
        </p>
        <h2 className="font-serif text-5xl italic leading-none text-cream sm:text-7xl">
          Tentang
          <br />
          saya
        </h2>
        <div className="mt-8 max-w-prose space-y-4 text-base leading-relaxed text-rose">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
        className="relative overflow-hidden rounded-[2rem] border border-crimson-bright/30 bg-crimson p-8 shadow-[0_24px_60px_-28px_rgba(142,27,47,0.75)] sm:p-10"
      >
        {/* Sentuhan scrapbook sudut lembut */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cream/10 blur-xl"
        />
        <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream/75">
          <Icon name="sparkle" className="h-3 w-3" />
          Quick Notes
        </p>
        <h3 className="mb-6 text-2xl font-extrabold text-cream">Ringkasan profil</h3>
        <dl className="divide-y divide-cream/20">
          {facts.map((f, i) => (
            <motion.div
              key={f.k}
              initial={reduce ? false : { opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: 0.14 + i * 0.045, ease: EDITORIAL_EASE }}
              className="flex items-baseline justify-between gap-6 py-3"
            >
              <dt className="text-sm text-cream/75">{f.k}</dt>
              <dd className="text-right text-sm font-semibold text-cream">{f.v}</dd>
            </motion.div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
