import ShineText from "../ui/ShineText";

export default function Intro() {
  return (
    <section className="intro">
      <ShineText text="I’m Zeeshan, a developer from Karachi. I build mobile apps, websites and games, and I care about the small details that make them feel smooth. From the first sketch to the store release, I handle the whole journey." />
      <svg className="badge-spin" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="circ" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text>
          <textPath href="#circ">Open for work • Open for work • Open for work • </textPath>
        </text>
      </svg>
    </section>
  );
}
