"use client";

import { motion, useReducedMotion } from "framer-motion";
import Icon from "./Icons";
import { EDITORIAL_EASE, SPRING_SNAPPY, VIEWPORT_ONCE } from "@/lib/motion";
import type { Skills } from "@/types/portfolio";

interface Props {
  skills: Skills;
  avatar: string;
  name: string;
}

function PillColumn({
  title,
  items,
  side,
}: {
  title: string;
  items: string[];
  side: "left" | "right";
}) {
  const reduce = useReducedMotion();
  const dir = side === "left" ? -32 : 32;
  const align = side === "left" ? "lg:items-end" : "lg:items-start";
  const alignRow = side === "left" ? "lg:justify-end" : "lg:justify-start";

  return (
    <motion.div
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.055,
            delayChildren: side === "left" ? 0.08 : 0.16,
          },
        },
      }}
      className={`flex flex-col items-center gap-3 ${align}`}
    >
      <motion.h3
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: EDITORIAL_EASE },
          },
        }}
        className="mb-1 inline-flex items-center gap-2 font-serif text-2xl italic text-cream"
      >
        {side === "right" && <span className="h-1.5 w-1.5 rounded-full bg-crimson-bright" aria-hidden="true" />}
        {title}
        {side === "left" && <span className="h-1.5 w-1.5 rounded-full bg-crimson-bright" aria-hidden="true" />}
      </motion.h3>

      <div className={`flex flex-wrap justify-center gap-2.5 lg:flex-col ${align} ${alignRow}`}>
        {items.map((item, i) => (
          <motion.span
            key={item}
            variants={{
              hidden: { opacity: 0, x: dir, scale: 0.95 },
              visible: {
                opacity: 1,
                x: 0,
                scale: 1,
                transition: { duration: 0.48, ease: EDITORIAL_EASE },
              },
            }}
            whileHover={
              reduce
                ? undefined
                : {
                    scale: 1.06,
                    x: side === "left" ? -4 : 4,
                    backgroundColor: "#8E1B2F",
                    borderColor: "#B3243D",
                  }
            }
            whileTap={reduce ? undefined : { scale: 0.97 }}
            transition={SPRING_SNAPPY}
            className="pill cursor-default gap-2.5 bg-ink-950/90 px-5 py-2.5 text-sm shadow-md shadow-black/30 sm:px-6 sm:py-3 sm:text-base"
          >
            <span className="font-serif text-xs italic text-rose/70" aria-hidden="true">
              0{i + 1}
            </span>
            <span>{item}</span>
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillsSection({ skills, avatar, name }: Props) {
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="panel overflow-hidden px-6 py-12 sm:px-12">
      <div className="mb-10 text-center">
        <p className="editorial-kicker mb-3 justify-center">
          <Icon name="sparkle" className="h-3.5 w-3.5 text-crimson-bright" />
          Tools &amp; Strengths
        </p>
        <h2 className="font-serif text-5xl italic text-cream sm:text-7xl">Skills</h2>
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
        <PillColumn title="Hard Skills" items={skills.hard} side="left" />

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.9, y: 16 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="relative mx-auto"
        >
          {/* Glow halus di belakang bingkai foto */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-full bg-crimson/25 blur-2xl"
          />

          {/* Sentuhan pita scrapbook editorial di atas arch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 left-1/2 z-10 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-sm border border-cream/25 bg-cream/15 backdrop-blur-sm"
          />

          <motion.div
            whileHover={reduce ? undefined : { scale: 1.02 }}
            transition={SPRING_SNAPPY}
            className="relative mx-auto aspect-[4/5] w-56 overflow-hidden rounded-t-full rounded-b-3xl border-4 border-crimson bg-ink-800 shadow-[0_22px_50px_-15px_rgba(0,0,0,0.8)] ring-1 ring-cream/20 sm:w-64"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={avatar} alt={`Foto ${name}`} className="h-full w-full object-cover" />
          </motion.div>
        </motion.div>

        <PillColumn title="Soft Skills" items={skills.soft} side="right" />
      </div>
    </section>
  );
}
