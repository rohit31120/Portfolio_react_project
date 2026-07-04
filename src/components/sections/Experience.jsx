import { FiBriefcase } from 'react-icons/fi';
import { EXPERIENCE } from '../../data/experience';
import Timeline from '../ui/Timeline.jsx';
import AnimatedSection from '../ui/AnimatedSection.jsx';

export default function Experience() {
  const items = EXPERIENCE.map((exp) => ({
    id: exp.id,
    title: exp.role,
    subtitle: exp.company,
    duration: exp.duration,
    description: exp.description,
  }));

  return (
    <section id="experience" className="section">
      <AnimatedSection className="text-center">
        <h2 className="section-title">
          Work <span className="text-secondary">Experience</span>
        </h2>
        <p className="section-subtitle">
          My professional journey so far, from fieldwork to full-stack development.
        </p>
      </AnimatedSection>

      <Timeline items={items} icon={FiBriefcase} />
    </section>
  );
}
