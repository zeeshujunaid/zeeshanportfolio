"use client";
import { useRef } from "react";
import { useScroll } from "framer-motion";
import StackCard from "./StackCard";
import SplitReveal from "./SplitReveal";
import PhoneMockup from "../mockups/PhoneMockup";
import LaptopMockup from "../mockups/LaptopMockup";

export default function ProjectStack({ id, title, subtitle, projects, device }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const Device = device === "laptop" ? LaptopMockup : PhoneMockup;

  return (
    <section id={id} className="stack-section">
      <div className="stack-head">
        <SplitReveal as="h2" className="big-title" text={title} />
        <p>{subtitle}</p>
      </div>
      <div ref={ref} className="stack">
        {projects.map((p, i) => (
          <StackCard
            key={p.title}
            project={p}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
            reverse={i % 2 === 1}
          >
            <Device src={p.video} title={p.title} color={p.color} />
          </StackCard>
        ))}
      </div>
    </section>
  );
}
