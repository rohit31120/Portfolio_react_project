import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../../hooks/useTheme.jsx';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      style={{ border: '1px solid var(--color-border)' }}
      className={`relative flex items-center justify-center w-10 h-10 rounded-full
        bg-white/5 hover:bg-white/10 transition-colors duration-300 ${className}`}
    >
      <FiSun
        className={`absolute w-5 h-5 text-secondary transition-all duration-300
          ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}
      />
      <FiMoon
        className={`absolute w-5 h-5 text-primary transition-all duration-300
          ${!isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`}
      />
    </button>
  );
}
