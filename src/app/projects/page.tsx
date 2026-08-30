import type { Metadata } from "next";
import GarageConsole from "@/components/GarageConsole";
import Reveal from "@/components/Reveal";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects — The Garage",
  description:
    "Self-directed builds owned end to end: Medora AI, Headout PLG plan, and Sipnova.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <section style={{ paddingTop: 160 }}>
      <div className="container">
        <Reveal className="sec-head">
          <h2>The Garage</h2>
          <p className="sec-note">
            {
              "// self-directed product builds, owned end to end. From identifying the problem to designing, building, and validating the solution."
            }
          </p>
        </Reveal>
        <GarageConsole projects={projects} />
      </div>
    </section>
  );
}
