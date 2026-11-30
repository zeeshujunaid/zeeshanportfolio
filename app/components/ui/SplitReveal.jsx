"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// Heading ke lafz neeche se mask ke andar se uthte hain.
// Dhyan: dekha poore heading ko jata hai (lafz mask mein chhupe hote hain)
export default function SplitReveal({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="sr-mask" aria-hidden="true">
          <motion.span
            className="sr-word"
            initial={{ y: "115%" }}
            animate={{ y: inView ? 0 : "115%" }}
            transition={{
              duration: 0.85,
              delay: delay + i * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {w}
          </motion.span>{" "}
        </span>
      ))}
    </Tag>
  );
}
