"use client";

import { motion, useReducedMotion } from "framer-motion";
import CircularText from "./CircularText";
import Icon from "./Icons";
import { EDITORIAL_EASE } from "@/lib/motion";
import type { Profile } from "@/types/portfolio";

export default function HeroSection({ profile }: { profile: Profile }) {
  const reduce = useReducedMotion();

  const chips = [
    profile.education,
    profile.faculty,
    `Semester ${profile.semester}`,
    `IPK ${profile.gpa}`,
    profile.organization,
  ];

  return (
    <section id="home" className="panel overflow-hidden px-6 py-12 text-center sm:px-12 sm:py-16">
      {/* Aksen cahaya atmosferik */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-crimson/20 blur-3xl"
      />

      <motion.p
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className="editorial-kicker mb-6 justify-center"
      >
        <Icon name="sparkle" className="h-3.5 w-3.5 text-crimson-bright" />
        Portofolio Kreatif &amp; Informatika
        <Icon name="sparkle" className="h-3.5 w-3.5 text-crimson-bright" />
      </motion.p>

      <CircularText text={profile.name} avatar={profile.avatar} alt={`Foto ${profile.name}`} />

      <motion.h1
        initial={reduce ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
        className="mx-auto mt-10 max-w-3xl text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl"
      >
        {profile.headline[0]}
        <span className="mt-1 block font-serif font-medium italic text-rose">
          {profile.headline[1]}
        </span>
      </motion.h1>

      <motion.ul
        initial={reduce ? false : "hidden"}
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.055,
              delayChildren: 0.24,
            },
          },
        }}
        className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2"
      >
        {chips.map((c) => (
          <motion.li
            key={c}
            variants={{
              hidden: { opacity: 0, y: 12, scale: 0.96 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.45, ease: EDITORIAL_EASE },
              },
            }}
            className="pill transition-colors hover:border-crimson/60 hover:bg-ink-900"
          >
            {c}
          </motion.li>
        ))}
      </motion.ul>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.42, ease: EDITORIAL_EASE }}
        className="mt-8 flex flex-wrap justify-center gap-3"
      >
        <a
          href="#album"
          className="btn bg-crimson text-cream shadow-lg shadow-crimson/25 hover:bg-crimson-bright"
        >
          Lihat Album &amp; Works
          <Icon name="arrow" className="h-4 w-4" />
        </a>
        <a href="#socials" className="btn border border-rose/40 text-cream hover:bg-ink-800">
          Sosial Media
        </a>
      </motion.div>
    </section>
  );
}
