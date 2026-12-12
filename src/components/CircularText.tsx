"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_EASE, SPRING_GENTLE } from "@/lib/motion";

interface Props {
  text: string;
  avatar: string;
  alt: string;
}

/** Teks melingkar yang berputar halus mengelilingi foto di tengah. */
export default function CircularText({ text, avatar, alt }: Props) {
  const reduce = useReducedMotion();
  const rawId = useId();
  const pathId = `name-circle-${rawId.replace(/:/g, "")}`;
  const R = 85;
  const circumference = 2 * Math.PI * R;
  const label = `${text} ✦ ${text} ✦ `;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      className="group relative mx-auto aspect-square w-[min(80vw,25.5rem)]"
    >
      {/* Ring cahaya burgundy lembut di belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[10%] rounded-full bg-crimson/20 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
      />

      {/* Ring dekoratif tipis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14.5%] rounded-full border border-dashed border-rose/25"
      />

      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={
          reduce
            ? undefined
            : { duration: 30, ease: "linear", repeat: Infinity }
        }
        role="img"
        aria-label={text}
      >
        <defs>
          <path
            id={pathId}
            d={`M 100,100 m -${R},0 a ${R},${R} 0 1,1 ${2 * R},0 a ${R},${R} 0 1,1 -${2 * R},0`}
          />
        </defs>
        <text
          fill="#F5EFEA"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.35"
          opacity={0.94}
        >
          <textPath
            href={`#${pathId}`}
            textLength={Math.round(circumference - 4)}
            lengthAdjust="spacing"
          >
            {label.toUpperCase()}
          </textPath>
        </text>
      </motion.svg>

      <motion.div
        whileHover={reduce ? undefined : { scale: 1.03 }}
        transition={SPRING_GENTLE}
        className="absolute inset-[19.5%] overflow-hidden rounded-full border-4 border-crimson bg-ink-800 shadow-[0_18px_45px_-12px_rgba(0,0,0,0.75)] ring-1 ring-cream/20"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={avatar} alt={alt} className="h-full w-full object-cover" />
      </motion.div>
    </motion.div>
  );
}
