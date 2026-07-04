# Alex Rivera — Developer Portfolio

A modern, animated, fully responsive personal portfolio built with React, Vite, and Tailwind CSS.

## ✨ Features

- **Hero section** with typing animation, animated gradient/blob background, and scroll indicator
- **About, Skills, Projects, Experience, Education, Contact** — a complete single-page portfolio
- **Dark / Light mode** with preference persisted to `localStorage` (defaults to system preference)
- **Sticky, scroll-spy navbar** with active-link highlighting and a mobile menu
- **Scroll progress bar** and **back-to-top** button
- **Project filtering** by technology
- **Contact form** wired for [EmailJS](https://www.emailjs.com/) with client-side validation
- **Loading screen** and **custom cursor** (desktop only, respects `prefers-reduced-motion`)
- **Framer Motion** entrance and scroll-reveal animations throughout
- Fully responsive from **320px to 1440px+**, mobile-first
- Semantic HTML, `aria-*` labeling, visible focus states, and reduced-motion support
- Code-split sections via `React.lazy` to keep the initial bundle small
- SEO-ready: meta description, Open Graph, and Twitter card tags

## 🛠 Tech Stack

| Category   | Tools |
|------------|-------|
| Framework  | React 19, Vite |
| Styling    | Tailwind CSS |
| Routing    | React Router |
| Icons      | React Icons |
| Animation  | Framer Motion |
| Contact form | EmailJS |

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure EmailJS (for the contact form)
Open `src/constants/siteConfig.js` and replace the placeholders with your own EmailJS credentials:
```js
export const EMAILJS_CONFIG = {
  serviceId: 'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID',
  publicKey: 'YOUR_PUBLIC_KEY',
};
```
Create a free account at [emailjs.com](https://www.emailjs.com/), set up an email service and template with `name`, `email`, and `message` variables, then copy the IDs above.

### 3. Personalize your content
All personal content lives in `src/data/` and `src/constants/siteConfig.js` — no need to touch component code:
- `constants/siteConfig.js` — name, role, tagline, social links, resume path
- `data/skills.js` — skill categories and icons
- `data/projects.js` — project cards
- `data/experience.js` — work experience timeline
- `data/education.js` — education timeline, quick facts, interests

Add your resume PDF to `public/resume.pdf` and a real profile photo if you'd like to replace the initials placeholder in `Hero.jsx`.

### 4. Run locally
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
npm run preview   # preview the production build locally
```

## 📁 Folder Structure

```
src/
├── assets/            # Images and icons
├── components/
│   ├── common/        # Shared low-level building blocks
│   ├── layout/        # Navbar, Footer
│   ├── sections/      # Hero, About, Skills, Projects, Experience, Education, Contact
│   └── ui/            # ThemeToggle, ProjectCard, SkillCard, Timeline, AnimatedSection, etc.
├── constants/         # siteConfig.js (nav links, personal info, EmailJS config)
├── data/              # Content data (skills, projects, experience, education)
├── hooks/             # useTheme, useActiveSection, useScrollProgress
├── layouts/           # Reserved for page-level layout wrappers
├── pages/             # Reserved for route-level pages
├── styles/            # Global CSS (Tailwind layers, theme variables)
├── utils/             # Small reusable helpers
├── App.jsx
└── main.jsx
```

## 🎨 Design Tokens

| Token       | Value      |
|-------------|------------|
| Primary     | `#2563EB`  |
| Secondary   | `#38BDF8`  |
| Background  | `#0F172A`  |
| Card        | `#1E293B`  |
| Accent      | `#22C55E`  |

Fonts: **Poppins** (display) and **Inter** (body).

## ☁️ Deployment

This is a static Vite build, deployable anywhere that serves static files:

- **Vercel** — import the repo, framework preset "Vite", zero config needed
- **Netlify** — build command `npm run build`, publish directory `dist`
- **GitHub Pages** — run `npm run build`, deploy the `dist` folder (set the `base` option in `vite.config.js` to your repo name if using a project page)

## 📄 License

This project is open source and available under the MIT License.
