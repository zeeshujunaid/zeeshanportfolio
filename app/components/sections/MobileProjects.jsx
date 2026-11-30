import ProjectStack from "../ui/ProjectStack";
import { mobileProjects } from "../../data/projects";

export default function MobileProjects() {
  return (
    <ProjectStack
      id="mobile"
      title="Mobile apps"
      subtitle="Apps and games that run on your phone."
      projects={mobileProjects}
      device="phone"
    />
  );
}
