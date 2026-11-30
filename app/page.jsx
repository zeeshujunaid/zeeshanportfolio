import Hero from "./components/sections/Hero";
import TechMarquee from "./components/sections/TechMarquee";
import Intro from "./components/sections/Intro";
import MobileProjects from "./components/sections/MobileProjects";
import WebProjects from "./components/sections/WebProjects";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechMarquee />
      <Intro />
      <MobileProjects />
      <WebProjects />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
