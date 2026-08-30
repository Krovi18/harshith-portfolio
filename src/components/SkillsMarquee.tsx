import { skillCategories } from "@/data/skills";

export default function SkillsMarquee() {
  return (
    <div className="skills-marquee">
      {skillCategories.map((cat) => (
        <div className="skills-row" key={cat.label}>
          <span className="skills-row-label mono">{cat.label}</span>
          <div className="skills-track-wrap">
            <div className="skills-track">
              {[...cat.skills, ...cat.skills].map((s, i) => (
                <span className="skill-pill mono" key={i}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
