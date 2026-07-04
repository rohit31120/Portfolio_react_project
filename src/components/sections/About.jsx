import { FiBookOpen, FiTarget, FiHeart, FiZap } from 'react-icons/fi';
import { EDUCATION, QUICK_FACTS, INTERESTS } from '../../data/education';
import AnimatedSection from '../ui/AnimatedSection.jsx';

export default function About() {
  const latestEducation = EDUCATION[0];

  return (
    <section id="about" className="section">
      <AnimatedSection className="text-center">
        <h2 className="section-title">
          About <span className="text-secondary">Me</span>
        </h2>
        <p className="section-subtitle">
          A quick look at who I am, what I've studied, and what drives me.
        </p>
      </AnimatedSection>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Introduction */}
        <AnimatedSection delay={0.1} className="card p-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
              <FiBookOpen className="w-5 h-5" />
            </span>
            <h3 className="font-display text-xl font-semibold">Introduction</h3>
          </div>
          <p style={{ color: 'var(--color-muted)' }}>
            I'm a full-stack developer who enjoys turning complex problems into simple,
            intuitive interfaces. With hands-on experience across the stack, I focus on
            writing clean code, building accessible interfaces, and shipping products that
            people genuinely enjoy using.
          </p>
        </AnimatedSection>

        {/* Career objective */}
        <AnimatedSection delay={0.2} className="card p-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary">
              <FiTarget className="w-5 h-5" />
            </span>
            <h3 className="font-display text-xl font-semibold">Career Objective</h3>
          </div>
          <p style={{ color: 'var(--color-muted)' }}>
            To grow as a full-stack engineer on a product-driven team, contributing to
            meaningful projects while continuously sharpening my skills in modern web
            technologies, system design, and collaborative development.
          </p>
        </AnimatedSection>

        {/* Education snapshot */}
        <AnimatedSection delay={0.3} className="card p-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center text-accent">
              <FiBookOpen className="w-5 h-5" />
            </span>
            <h3 className="font-display text-xl font-semibold">Education</h3>
          </div>
          <p className="font-medium">{latestEducation.degree}</p>
          <p style={{ color: 'var(--color-muted)' }}>
            {latestEducation.institution} &middot; {latestEducation.duration}
          </p>
        </AnimatedSection>

        {/* Interests */}
        <AnimatedSection delay={0.4} className="card p-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
              <FiHeart className="w-5 h-5" />
            </span>
            <h3 className="font-display text-xl font-semibold">Interests</h3>
          </div>
          <ul className="flex flex-wrap gap-2">
            {INTERESTS.map((interest) => (
              <li
                key={interest}
                className="px-3 py-1.5 rounded-full text-sm glass"
                style={{ color: 'var(--color-text)' }}
              >
                {interest}
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </div>

      {/* Quick facts */}
      <AnimatedSection delay={0.2} className="max-w-5xl mx-auto mt-8">
        <div className="card p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {QUICK_FACTS.map((fact) => (
            <div key={fact.label}>
              <p className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent flex items-center justify-center gap-1">
                <FiZap className="w-5 h-5 text-accent" aria-hidden="true" />
                {fact.value}
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--color-muted)' }}>
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
