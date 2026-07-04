import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowUp } from 'react-icons/fi';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../constants/siteConfig';

const ICONS = {
  FiGithub: FiGithub,
  FiLinkedin: FiLinkedin,
  FiTwitter: FiTwitter,
  FiMail: FiMail,
};

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      className="px-6 sm:px-10 lg:px-24 py-10 border-t"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-display font-semibold text-lg">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {PERSONAL_INFO.name.split(' ')[0]}
          </span>
          .dev
        </p>

        <ul className="flex items-center gap-4" aria-label="Social links">
          {SOCIAL_LINKS.map((link) => {
            const Icon = ICONS[link.icon];
            return (
              <li key={link.name}>
                <a
                  href={link.url}
                  target={link.url.startsWith('http') ? '_blank' : undefined}
                  rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={link.name}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5
                    hover:bg-gradient-to-r hover:from-primary hover:to-secondary transition-all duration-300"
                >
                  {Icon && <Icon className="w-4 h-4" />}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={scrollTop}
          aria-label="Back to top"
          className="flex items-center gap-2 text-sm hover:text-secondary transition-colors duration-300"
          style={{ color: 'var(--color-muted)' }}
        >
          Back to top <FiArrowUp className="w-4 h-4" />
        </button>
      </div>

      <p
        className="text-center text-sm mt-8"
        style={{ color: 'var(--color-muted)' }}
      >
        &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
      </p>
    </footer>
  );
}
