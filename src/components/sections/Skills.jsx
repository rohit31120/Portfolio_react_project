import { SKILLS } from '../../data/skills';
import SkillCard from '../ui/SkillCard.jsx';
import AnimatedSection from '../ui/AnimatedSection.jsx';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <AnimatedSection className="text-center">
        <h2 className="section-title">
          My <span className="text-secondary">Skills</span>
        </h2>
        <p className="section-subtitle">
          Technologies and tools I use to design, build, and ship complete web applications.
        </p>
      </AnimatedSection>

      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        {Object.entries(SKILLS).map(([category, skills]) => (
          <div key={category}>
            <h3 className="font-display text-lg font-semibold mb-5 flex items-center gap-3">
              <span className="w-8 h-px bg-gradient-to-r from-primary to-secondary" />
              {category}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {skills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
