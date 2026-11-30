"use client";
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { tech } from "../../data/tech";

const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

// Patti apni raftaar se chalti hai, aur scroll karo to tez ho jati hai
// (neeche scroll = aage, upar scroll = ulti taraf)
function Row({ base, alt }) {
  const x = useMotionValue(0);
  const dir = useRef(1);
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const sv = useSpring(vel, { damping: 50, stiffness: 400 });
  const vf = useTransform(sv, [0, 1000], [0, 5], { clamp: false });
  const xp = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((t, delta) => {
    let mv = dir.current * base * (delta / 1000);
    if (vf.get() < 0) dir.current = -1;
    else if (vf.get() > 0) dir.current = 1;
    mv += dir.current * mv * vf.get();
    x.set(x.get() + mv);
  });

  const items = [...tech, ...tech, ...tech, ...tech];
  return (
    <div className={"marquee-row" + (alt ? " alt" : "")}>
      <motion.div className="marquee-track" style={{ x: xp }}>
        {items.map((t, i) => (
          <span key={i}>{t}<i>✦</i></span>
        ))}
      </motion.div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="marquee" aria-label="Technologies I use">
      <Row base={-3} />
      <Row base={3} alt />
    </div>
  );
}
