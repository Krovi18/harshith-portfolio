import Hero from "@/components/Hero";
import RaceCarousel from "@/components/RaceCarousel";
import GarageConsole from "@/components/GarageConsole";
import FeaturedWorks from "@/components/FeaturedWorks";
import Lab from "@/components/Lab";
import SkillsMarquee from "@/components/SkillsMarquee";
import AboutIntro from "@/components/AboutIntro";
import WorkingPrinciples from "@/components/WorkingPrinciples";
import ExtrasGrid from "@/components/ExtrasGrid";
import ProjectGallery from "@/components/ProjectGallery";
import Reveal from "@/components/Reveal";
import { experience } from "@/data/experience";
import { aboutGalleryImages } from "@/data/about-gallery";
import { getAllProjects } from "@/lib/projects";

export default function Home() {
  const projects = getAllProjects();

  return (
    <>
      <Hero />

      <section id="experience">
        <div className="container">
          <Reveal className="sec-head">
            <h2>Work Experience</h2>
            <p className="sec-note">
              {
                "// 3 years of product experience across B2B and B2C, building 0→1 products, driving adoption and growth, and solving problems across different stages of the product lifecycle. Developing strong product fundamentals and problem solving."
              }
            </p>
          </Reveal>
          <RaceCarousel roles={experience} />
        </div>
      </section>

      <section id="projects">
        <div className="container">
          <Reveal className="sec-head">
            <h2>Projects</h2>
            <p className="sec-note">
              {
                "// self-directed product builds, owned end to end. From identifying the problem to designing, building, and validating the solution."
              }
            </p>
          </Reveal>
          <GarageConsole projects={projects} />
        </div>
      </section>

      <section id="featured-works">
        <div className="container">
          <Reveal className="sec-head">
            <h2>Featured Works</h2>
            <p className="sec-note">
              {
                "// a deeper dive into the thinking behind the work. Explore the perspective, decisions, and approach that shaped each solution."
              }
            </p>
          </Reveal>
          <Reveal>
            <FeaturedWorks />
          </Reveal>
        </div>
      </section>

      <section id="lab">
        <div className="container">
          <Reveal className="sec-head">
            <h2>Lab</h2>
            <p className="sec-note">
              {
                "// product ideas, AI experiments, and builds from the sandbox — where curiosity turns into something tangible."
              }
            </p>
          </Reveal>
          <Reveal>
            <Lab />
          </Reveal>
        </div>
      </section>

      <section id="skills">
        <div className="container">
          <Reveal className="sec-head">
            <h2>Skills</h2>
            <p className="sec-note">
              {
                "// what I've built over time, and what I bring to the table. The skills, instincts, and ways of working shaped through experience."
              }
            </p>
          </Reveal>
          <Reveal>
            <SkillsMarquee />
          </Reveal>
        </div>
      </section>

      <section id="about">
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
          <Reveal>
            <ProjectGallery images={aboutGalleryImages} />
          </Reveal>
        </div>
      </section>

      <section id="contact">
        <div className="container contact-final">
          <Reveal>
            <h2>
              Ready when you are.
              <br />
              Let&apos;s talk.
            </h2>
            <p className="contact-info">
              <a href="mailto:harshith_krovi@pg26.mesaschool.co">
                harshith_krovi@pg26.mesaschool.co
              </a>
              <span className="mono">·</span>
              <a href="tel:+917386035444">+91 73860 35444</a>
            </p>
            <div className="social-row">
              <a href="https://www.linkedin.com/in/harshith-krovi-2057b1219/" target="_blank" rel="noopener" className="nav-btn">
                LinkedIn
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener" className="nav-btn">
                Download Resume
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
