import SplitReveal from "../ui/SplitReveal";
import Magnetic from "../ui/Magnetic";

const EMAIL = "you@email.com"; // apni email yahan likho

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <SplitReveal as="h2" className="big-title" text="Have an idea? Let’s build it." />
      <a className="contact-mail" href={`mailto:${EMAIL}`} data-cursor="Email">
        {EMAIL.split("").map((c, i) => (
          <span key={i} className="ml">{c}</span>
        ))}
      </a>
      <div className="socials">
        {[
          ["GitHub", "https://github.com/zeeshujunaid"],
          ["LinkedIn", "#"],
          ["Instagram", "#"],
        ].map(([n, h]) => (
          <Magnetic key={n}>
            <a href={h} target="_blank" rel="noreferrer">{n}</a>
          </Magnetic>
        ))}
      </div>
    </section>
  );
}
