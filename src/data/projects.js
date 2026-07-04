export const PROJECTS = [
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    description:
      'A personal portfolio built with React and Tailwind CSS, featuring dark mode, smooth animations, and a fully responsive layout.',
    image: '/projects/portfolio.svg',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    id: 'jarvis-ai',
    title: 'Jarvis AI',
    description:
      'A voice-controlled personal assistant that automates tasks, answers questions, and integrates with third-party APIs.',
    image: '/projects/jarvis.svg',
    tech: ['JavaScript', 'Node.js', 'OpenAI API'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    description:
      'A clean weather dashboard showing real-time conditions and forecasts with geolocation support.',
    image: '/projects/weather.svg',
    tech: ['React', 'JavaScript', 'OpenWeather API'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    description:
      'A budgeting tool for tracking income and expenses with visual charts and category breakdowns.',
    image: '/projects/expense.svg',
    tech: ['React', 'Node.js', 'MySQL'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    id: 'movie-app',
    title: 'Movie App',
    description:
      'A movie discovery app with search, trending titles, and detailed information powered by a public movie API.',
    image: '/projects/movie.svg',
    tech: ['React', 'Tailwind CSS', 'TMDB API'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    id: 'admin-dashboard',
    title: 'Admin Dashboard',
    description:
      'A responsive admin panel with data tables, charts, and role-based navigation for managing application data.',
    image: '/projects/dashboard.svg',
    tech: ['React', 'Express', 'MySQL'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
];

// Unique technology list used for the project filter buttons
export const PROJECT_FILTERS = [
  'All',
  ...Array.from(new Set(PROJECTS.flatMap((p) => p.tech))),
];
