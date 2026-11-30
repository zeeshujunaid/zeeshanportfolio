"use client";
import { motion } from "framer-motion";

// Heading ke lafz neeche se mask ke andar se uthte hain
export default function SplitReveal({ text, as: Tag = "span", className = "", delay = 0 }) {
  return (
    <Tag className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="sr-mask" aria-hidden="true">
          <motion.span
            className="sr-word"
            initial={{ y: "115%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.85, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>{" "}
        </span>
      ))}
    </Tag>
  );
}
