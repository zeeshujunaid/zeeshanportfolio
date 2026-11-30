"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState(2026);

  // Saal browser mein set hota hai, render ke waqt nahi
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="footer">
      <span>© {year} Zeeshan Junaid</span>
      <a href="#top">Back to top</a>
    </footer>
  );
}
