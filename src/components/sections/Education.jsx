import { FiAward } from 'react-icons/fi';
import { EDUCATION } from '../../data/education';
import Timeline from '../ui/Timeline.jsx';
import AnimatedSection from '../ui/AnimatedSection.jsx';

export default function Education() {
  const items = EDUCATION.map((edu) => ({
    id: edu.id,
    title: edu.degree,
    subtitle: edu.institution,
    duration: edu.duration,
    description: edu.description,
  }));

  return (
    <section id="education" className="section">
      <AnimatedSection className="text-center">
        <h2 className="section-title">
          My <span className="text-secondary">Education</span>
        </h2>
        <p className="section-subtitle">
          The academic foundation behind my technical skills.
        </p>
      </AnimatedSection>

      <Timeline items={items} icon={FiAward} />
    </section>
  );
}
