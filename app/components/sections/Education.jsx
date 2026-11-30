"use client";
import { motion } from "framer-motion";
import SplitReveal from "../ui/SplitReveal";

const items = [
  { year: "2022 – 2026", title: "Your Degree Name", place: "Your University" },
  { year: "2024", title: "Course or certificate", place: "Platform / Institute" },
  { year: "2023", title: "Course or certificate", place: "Platform / Institute" },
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
