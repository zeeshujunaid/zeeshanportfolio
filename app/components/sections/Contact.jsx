"use client";
import { useState } from "react";
import SplitReveal from "../ui/SplitReveal";
import Magnetic from "../ui/Magnetic";

const EMAIL = "zeeshanjunaid.dev@gmail.com";
const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent("Hello Zeeshan")}`;

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // purane browsers ke liye
      const t = document.createElement("textarea");
      t.value = EMAIL;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="contact" id="contact">
      <SplitReveal
        as="h2"
        className="big-title"
        text="Have an idea? Let’s build it."
      />

      <button
        className="contact-mail"
        onClick={copy}
        data-cursor="Copy"
        aria-label={`Copy email ${EMAIL}`}
      >
        {EMAIL.split("").map((c, i) => (
          <span key={i} className="ml">
            {c}
          </span>
        ))}
      </button>

      <div className="contact-actions">
        <span className="copy-note" aria-live="polite">
          {copied ? "Email copied ✓" : "Click the email to copy it"}
        </span>
        <a className="btn" href={GMAIL} target="_blank" rel="noreferrer">
          Open in Gmail
        </a>
        <a className="contact-alt" href={`mailto:${EMAIL}`}>
          Open mail app
        </a>
      </div>

      <div className="socials">
        {[
          ["GitHub", "https://github.com/zeeshujunaid"],
          ["LinkedIn", "https://www.linkedin.com/in/zeeshu-junaid/"],
          ["Instagram", "https://www.instagram.com/zeeshu_developer/"],
        ].map(([n, h]) => (
          <Magnetic key={n}>
            <a href={h} target="_blank" rel="noreferrer">
              {n}
            </a>
          </Magnetic>
        ))}
      </div>
    </section>
  );
}
