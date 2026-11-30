"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Custom cursor: link pe bara hota hai, data-cursor="Text" wale element pe text dikhata hai
export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [mode, setMode] = useState("idle");
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target.closest && e.target.closest("[data-cursor],a,button");
      if (!t) { setMode("idle"); setLabel(""); }
      else if (t.dataset.cursor) { setMode("label"); setLabel(t.dataset.cursor); }
      else { setMode("link"); setLabel(""); }
    };
    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  return (
    <>
      <motion.div className="cur-dot" style={{ x, y }} />
      <motion.div className={"cur-ring " + mode} style={{ x: sx, y: sy }}>
        {label && <span>{label}</span>}
      </motion.div>
    </>
  );
}
