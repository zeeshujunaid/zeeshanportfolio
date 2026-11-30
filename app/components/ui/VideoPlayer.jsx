"use client";
import { useEffect, useRef } from "react";

// Video sirf tab chalti hai jab screen pe nazar aaye
export default function VideoPlayer({ src, title, color }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  if (!src) {
    return (
      <div className="vid-ph" style={{ "--c": color }}>
        <b>{title}</b>
        <small>Video coming soon</small>
      </div>
    );
  }
  return <video ref={ref} className="vid" src={src} muted loop playsInline preload="metadata" />;
}
