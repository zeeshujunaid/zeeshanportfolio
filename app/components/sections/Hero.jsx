"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { INTRO_DELAY } from "../ui/Preloader";

const badges = [
  { t: "React Native", c: "b1", d: 40 },
  { t: "Expo", c: "b2", d: -50 },
  { t: "Firebase", c: "b3", d: 60 },
  { t: "Next.js", c: "b4", d: -60 },
  { t: "Node.js", c: "b5", d: 40 },
  { t: "React", c: "b6", d: -30 },
];

// Scroll ka kitna hissa name ke split hone mein lagta hai (0.85 = 85%)
const END = 0.85;
// Pic scroll pe kitni bari hoti hai
const PIC_SCALE = 1.08;
const ease = (p) => {
  const t = Math.min(1, Math.max(0, p / END));
  return t * t * (3 - 2 * t);
};

function Badge({ b, i, mx, my }) {
  const x = useTransform(mx, [-0.5, 0.5], [-b.d, b.d]);
  const y = useTransform(my, [-0.5, 0.5], [-b.d * 0.6, b.d * 0.6]);
  return (
    <motion.span
      className={"badge " + b.c}
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: INTRO_DELAY + 0.9 + i * 0.12,
        type: "spring",
        stiffness: 200,
        damping: 14,
      }}
    >
      <motion.span
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 3 + i * 0.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {b.t}
      </motion.span>
    </motion.span>
  );
}

function Line({ text, second, offset, x, y, scale }) {
  return (
    <motion.span
      className={"hero-line" + (second ? " second" : "")}
      style={{ x, y, scale }}
    >
      {text.split("").map((c, i) => (
        <span className="mask" key={i}>
          <motion.span
            className="char"
            initial={{ y: "115%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.95,
              delay: INTRO_DELAY + offset + i * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {c}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export default function Hero() {
  const ref = useRef(null);
  // Screen ke hisab se naap: kitna chhota hona hai aur kahan jana hai
  const g = useRef({ tx: 300, ty1: 80, ty2: -80, s: 0.6 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const calc = () => {
      if (!ref.current) return;
      const ls = ref.current.querySelectorAll(".hero-line");
      if (ls.length < 2) return;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const mobile = W <= 800;
      const F = Math.min(230, Math.max(60, W * 0.14));
      const lineW = Math.max(ls[0].offsetWidth, ls[1].offsetWidth) || F * 4.5;
      const pitch = ls[1].offsetTop - ls[0].offsetTop || F * 0.88;
      const P = Math.min(360, W * 0.66); // pic ki chorai
      if (!mobile) {
        // Desktop: naam pic ke left/right mein, beech se barabar
        const sideW = (W - P * PIC_SCALE) / 2;
        const s = Math.min(1, (sideW * 0.86) / lineW);
        g.current = {
          tx: (P * PIC_SCALE + W) / 4,
          ty1: pitch / 2 + H * 0.03,
          ty2: -pitch / 2 + H * 0.03,
          s,
        };
      } else {
        // Mobile: left/right jagah nahi, is liye ek naam pic ke upar, ek neeche
        const s = 0.55;
        const picH = ((P * 4) / 3) * PIC_SCALE;
        const off = picH / 2 + (pitch * s) / 2 + 14;
        g.current = {
          tx: 0,
          ty1: -off + pitch / 2 + H * 0.01,
          ty2: off - pitch / 2 + H * 0.01,
          s,
        };
      }
    };
    calc();
    window.addEventListener("resize", calc);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  // mouse parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 20 });
  const my = useSpring(rawY, { stiffness: 60, damping: 20 });
  const onMove = (e) => {
    rawX.set(e.clientX / window.innerWidth - 0.5);
    rawY.set(e.clientY / window.innerHeight - 0.5);
  };

  const line1X = useTransform(scrollYProgress, (p) => -g.current.tx * ease(p));
  const line2X = useTransform(scrollYProgress, (p) => g.current.tx * ease(p));
  const line1Y = useTransform(scrollYProgress, (p) => g.current.ty1 * ease(p));
  const line2Y = useTransform(scrollYProgress, (p) => g.current.ty2 * ease(p));
  const lineScale = useTransform(
    scrollYProgress,
    (p) => 1 + (g.current.s - 1) * ease(p),
  );

  const picScale = useTransform(
    scrollYProgress,
    (p) => 1 + (PIC_SCALE - 1) * ease(p),
  );
  const picX = useTransform(mx, [-0.5, 0.5], [-20, 20]);
  const imgScale = useTransform(scrollYProgress, [0, END], [1, 1.2]);
  const nameMouseX = useTransform(mx, [-0.5, 0.5], [14, -14]);

  return (
    <section ref={ref} id="top" className="hero" onMouseMove={onMove}>
      <div className="hero-stick">
        <motion.h1 className="hero-name" style={{ x: nameMouseX }}>
          <Line
            text="Zeeshan"
            x={line1X}
            y={line1Y}
            scale={lineScale}
            offset={0}
          />
          <Line
            text="Junaid"
            second
            x={line2X}
            y={line2Y}
            scale={lineScale}
            offset={0.35}
          />
        </motion.h1>

        <motion.div
          className="hero-pic"
          style={{ x: picX, scale: picScale }}
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{
            duration: 1.3,
            delay: INTRO_DELAY,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <motion.div className="hero-img" style={{ scale: imgScale }}>
            <Image
              src="/me.jpg"
              alt="Zeeshan Junaid"
              fill
              priority
              sizes="(max-width: 760px) 70vw, 380px"
            />
          </motion.div>
        </motion.div>

        {badges.map((b, i) => (
          <Badge key={b.c} b={b} i={i} mx={mx} my={my} />
        ))}

        <motion.p
          className="hero-side left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: INTRO_DELAY + 1.4, duration: 1 }}
        >
          Mobile, web and
          <br />
          game developer
        </motion.p>
        <motion.p
          className="hero-side right"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: INTRO_DELAY + 1.4, duration: 1 }}
        >
          Based in Karachi, PK
          <br />
          Open for work
        </motion.p>
        <motion.span
          className="scroll-line"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: [0, 1, 1, 0], originY: [0, 0, 1, 1] }}
          transition={{
            delay: INTRO_DELAY + 1.6,
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </section>
  );
}
