import type { Metadata } from "next";
import RaceCarousel from "@/components/RaceCarousel";
import Reveal from "@/components/Reveal";
import { experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Work Experience",
  description:
    "Five roles across fintech, health-tech, and enterprise SaaS — Even Healthcare, Done Deal, Darwinbox, MediBuddy, Paying Guest Online.",
};

export default function ExperiencePage() {
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="container">
        <Reveal className="sec-head">
          <h2>Work Experience</h2>
          <p className="sec-note">
            {
              "// all five roles, full bullet depth — fintech, health-tech, and enterprise SaaS, each closed out with a metric that held up under scrutiny."
            }
          </p>
        </Reveal>
        <RaceCarousel roles={experience} />
      </div>
    </section>
  );
}
