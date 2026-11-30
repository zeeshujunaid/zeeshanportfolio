"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function Word({ word, i, total, progress }) {
  const s = i / total;
  const e = (i + 2) / total;
  const opacity = useTransform(progress, [s, e], [0.16, 1]);
  const glow = useTransform(
    progress,
    [s, (s + e) / 2, e],
    ["0 0 0px rgba(255,255,255,0)", "0 0 24px rgba(255,255,255,0.95)", "0 0 0px rgba(255,255,255,0)"]
  );
  return (
    <motion.span style={{ opacity, textShadow: glow }}>
      {word}{" "}
    </motion.span>
  );
}

// Scroll karo to paragraph pe safed roshni lafz ba lafz chalti hai
export default function ShineText({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="shine">
      {words.map((w, i) => (
        <Word key={i} word={w} i={i} total={words.length + 2} progress={scrollYProgress} />
      ))}
    </p>
  );
}
