"use client";
import { motion } from "framer-motion";
import SplitReveal from "../ui/SplitReveal";

const items = [
  { year: "2024", title: "Web and Mobile App developer", place: "SMIT" },
  { year: "2023", title: "Intermediate In Commerce", place: "Sindh Private College" },
];

export default function Education() {
  return (
    <section className="edu" id="education">
      <SplitReveal as="h2" className="big-title" text="Education" />
      <ul>
        {items.map((e, i) => (
          <motion.li
            key={e.title + e.year}
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>{e.year}</span>
            <b>{e.title}</b>
            <em>{e.place}</em>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
