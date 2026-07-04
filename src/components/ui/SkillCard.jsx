import { motion } from 'framer-motion';
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiTailwindcss,
  SiNodedotjs, SiExpress, SiFastapi, SiMysql, SiGit, SiGithub, SiVite,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

// Only the icons actually used in data/skills.js are imported by name,
// keeping the bundle small instead of pulling in the entire icon pack.
const ICON_MAP = {
  SiHtml5, SiCss, SiJavascript, SiReact, SiTailwindcss,
  SiNodedotjs, SiExpress, SiFastapi, SiMysql, SiGit, SiGithub, SiVite,
  'vsc:VscVscode': VscVscode,
};

function resolveIcon(iconRef) {
  return ICON_MAP[iconRef];
}

/**
 * Renders a single skill as an animated icon card.
 * `skill.icon` is a key into ICON_MAP (see data/skills.js for the values used).
 */
export default function SkillCard({ skill, index = 0 }) {
  const Icon = resolveIcon(skill.icon);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.05 }}
      className="card flex flex-col items-center justify-center gap-3 p-6 cursor-default
        hover:shadow-glow-sm transition-shadow duration-300"
    >
      {Icon && (
        <Icon
          className="w-9 h-9 transition-transform duration-300"
          style={{ color: skill.color }}
          aria-hidden="true"
        />
      )}
      <span className="text-sm font-medium text-center">{skill.name}</span>
    </motion.div>
  );
}
