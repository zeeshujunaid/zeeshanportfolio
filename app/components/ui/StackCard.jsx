"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SplitReveal from "./SplitReveal";
import TiltDevice from "./TiltDevice";
import Magnetic from "./Magnetic";

export default function StackCard({ project, index, total, progress, reverse, children }) {
  const ref = useRef(null);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start start"] });

  const y = useTransform(enter, [0, 1], [340, 0]);
  const rotate = useTransform(enter, [0, 1], [reverse ? -10 : 10, 0]);
  const rotateY = useTransform(enter, [0, 1], [reverse ? -40 : 40, 0]);
  const bgX = useTransform(enter, [0, 1], [reverse ? "30%" : "-30%", "0%"]);
  const textY = useTransform(enter, [0, 1], [90, 0]);
  const textOpacity = useTransform(enter, [0, 0.7], [0, 1]);

  const last = index === total - 1;
  const d = Math.max(1, total - 1);
  const scale = useTransform(
    progress,
    last ? [0, 1] : [index / d, (index + 1) / d],
    last ? [1, 1] : [1, 0.93]
  );

  return (
    <div ref={ref} className="stack-card" style={{ zIndex: index + 1 }}>
      <motion.div className="stack-inner" style={{ scale, "--c": project.color }}>
        <div className="card-glow" />
        <motion.span className="card-bgword" style={{ x: bgX }}>{project.tech[0]}</motion.span>

        <div className={"card-grid" + (reverse ? " rev" : "")}>
          <motion.div className="card-text" style={{ y: textY, opacity: textOpacity }}>
            <span className="card-count">{index + 1} of {total}</span>
            <SplitReveal as="h3" text={project.title} />
            <p>{project.desc}</p>
            <div className="chips">
              {project.tech.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 260, damping: 16 }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
            <Magnetic>
              <a className="btn" href={project.link} target="_blank" rel="noreferrer" data-cursor="Open">
                View project
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="card-device" style={{ y, rotate, rotateY, transformPerspective: 900 }}>
            <TiltDevice>{children}</TiltDevice>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
