import ProjectStack from "../ui/ProjectStack";
import { webProjects } from "../../data/projects";

export default function WebProjects() {
  return (
    <ProjectStack
      id="web"
      title="Websites"
      subtitle="Fast, animated sites and web apps."
      projects={webProjects}
      device="laptop"
    />
  );
}
