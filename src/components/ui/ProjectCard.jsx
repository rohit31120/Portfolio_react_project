import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -6 }}
      className="card overflow-hidden group flex flex-col hover:shadow-glow transition-shadow duration-300"
    >
      <div className="relative aspect-video overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-lg font-semibold mb-2">{project.title}</h3>
        <p className="text-sm flex-1" style={{ color: 'var(--color-muted)' }}>
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-2 mt-4" aria-label={`${project.title} technologies`}>
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-secondary font-medium"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 mt-5 pt-5 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub`}
            className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-secondary transition-colors duration-300"
          >
            <FiGithub className="w-4 h-4" /> Code
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} live demo`}
            className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-secondary transition-colors duration-300"
          >
            <FiExternalLink className="w-4 h-4" /> Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}
