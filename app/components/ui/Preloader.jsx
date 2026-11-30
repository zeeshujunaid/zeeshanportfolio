"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Hero ki animations itne second baad shuru hoti hain
export const INTRO_DELAY = 1.9;

export default function Preloader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let v = 0;
    const id = setInterval(() => {
      v += Math.ceil(Math.random() * 7);
      if (v >= 100) {
        v = 100;
        clearInterval(id);
        setTimeout(() => {
          setDone(true);
          document.body.style.overflow = "";
        }, 350);
      }
      setN(v);
    }, 45);
    return () => {
      clearInterval(id);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="pre" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
          <span className="pre-n">{n}</span>
          <p>Zeeshan Junaid, loading portfolio</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
