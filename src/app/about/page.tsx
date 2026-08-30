import type { Metadata } from "next";
import AboutIntro from "@/components/AboutIntro";
import WorkingPrinciples from "@/components/WorkingPrinciples";
import ExtrasGrid from "@/components/ExtrasGrid";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Harshith Krovi — product-first builder, education, and what I do outside of shipping.",
};

export default function AboutPage() {
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="container">
        <Reveal className="sec-head">
          <h2>About Me</h2>
          <p className="sec-note">
            {"// the person behind the product — background, education, and what I do outside of shipping."}
          </p>
        </Reveal>
        <Reveal>
          <AboutIntro />
        </Reveal>
        <ExtrasGrid />
        <Reveal>
          <WorkingPrinciples />
        </Reveal>
      </div>
    </section>
  );
}
