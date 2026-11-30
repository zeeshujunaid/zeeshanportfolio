import ShineText from "../ui/ShineText";

export default function Intro() {
  return (
    <section className="intro">
      <ShineText text="I’m Zeeshan, a developer from Karachi, focused on building mobile apps, websites, and interactive experiences. I enjoy turning ideas into functional digital products, paying attention to the small details that make them smooth, intuitive, and enjoyable to use. From planning and design to development and testing, I love being involved in every step of bringing an idea to life." />
      <svg className="badge-spin" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path
            id="circ"
            d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
          />
        </defs>
        <text>
          <textPath href="#circ">
            Open for work • Open for work • Open for work •{" "}
          </textPath>
        </text>
      </svg>
    </section>
  );
}
