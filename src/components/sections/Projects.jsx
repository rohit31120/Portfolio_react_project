import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PROJECTS, PROJECT_FILTERS } from '../../data/projects';
import ProjectCard from '../ui/ProjectCard.jsx';
import AnimatedSection from '../ui/AnimatedSection.jsx';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.tech.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="section">
      <AnimatedSection className="text-center">
        <h2 className="section-title">
          Featured <span className="text-secondary">Projects</span>
        </h2>
        <p className="section-subtitle">
          A selection of things I've built — from AI assistants to full-stack dashboards.
        </p>
      </AnimatedSection>

      {/* Filter buttons */}
      <div
        className="flex flex-wrap justify-center gap-3 mb-12"
        role="group"
        aria-label="Filter projects by technology"
      >
        {PROJECT_FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={isActive}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                ${isActive
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow-sm'
                  : 'glass hover:text-secondary'}`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </AnimatePresence>
      </div>

      {filteredProjects.length === 0 && (
        <p className="text-center mt-10" style={{ color: 'var(--color-muted)' }}>
          No projects found for this filter.
        </p>
      )}
    </section>
  );
}
