import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiDownload, FiChevronDown } from 'react-icons/fi';
import { PERSONAL_INFO } from '../../constants/siteConfig';
import { scrollToSection } from '../../utils/helpers';
import AnimatedBackground from '../ui/AnimatedBackground.jsx';
import TypingText from '../ui/TypingText.jsx';

const ROLES = ['Full-Stack Developer', 'React Specialist', 'UI/UX Enthusiast', 'Problem Solver'];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 sm:px-10 lg:px-24 pt-24 pb-16"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <AnimatedBackground />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-5xl w-full flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16"
      >
        {/* Text content */}
        <div className="flex-1 text-center md:text-left">
          <motion.p
            variants={item}
            className="inline-block mb-4 px-4 py-1.5 rounded-full text-sm font-medium glass text-secondary"
          >
            👋 Welcome to my portfolio
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              {PERSONAL_INFO.name}
            </span>
          </motion.h1>

          <motion.h2
            variants={item}
            className="mt-4 text-xl sm:text-2xl font-display font-semibold h-8"
            style={{ color: 'var(--color-muted)' }}
          >
            <TypingText phrases={ROLES} />
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-6 max-w-lg mx-auto md:mx-0 text-base sm:text-lg"
            style={{ color: 'var(--color-muted)' }}
          >
            {PERSONAL_INFO.tagline} I turn ideas into performant, accessible, and visually
            polished products from front to back.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4"
          >
            <a
              href={PERSONAL_INFO.resumeUrl}
              download
              className="btn-primary"
              aria-label="Download resume"
            >
              <FiDownload /> Download Resume
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              aria-label="Visit GitHub profile"
            >
              <FiGithub /> GitHub
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              aria-label="Visit LinkedIn profile"
            >
              <FiLinkedin /> LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Profile photo placeholder */}
        <motion.div variants={item} className="flex-shrink-0">
          <div className="relative w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 animate-float">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-secondary blur-2xl opacity-40" />
            <div className="relative w-full h-full rounded-full p-1.5 bg-gradient-to-br from-primary via-secondary to-accent">
              <div
                className="w-full h-full rounded-full flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: 'var(--color-card)' }}
              >
                <span className="font-display text-5xl sm:text-6xl font-bold text-white/40" aria-hidden="true">
                  {PERSONAL_INFO.name.split(' ').map((n) => n[0]).join('')}
                </span>
                <span className="sr-only">Photo of {PERSONAL_INFO.name}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll down indicator */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('#about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: 'var(--color-muted)' }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiChevronDown className="w-5 h-5" />
        </motion.span>
      </motion.button>
    </section>
  );
}
