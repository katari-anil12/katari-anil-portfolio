export interface ProjectItem {
  id: string;
  name: string;
  repoName: string;
  category: 'Web Apps' | 'Portfolios' | 'Interactive';
  shortDescription: string;
  detailedSummary: string;
  highlights: string[];
  technologies: string[];
  repoUrl: string;
  liveUrl?: string;
  imageSrc: string;
  imageAlt: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: {
    name: string;
    role: string;
    code: string;
  }[];
}

export interface AchievementItem {
  id: 'pull-shark' | 'yolo' | 'quickdraw';
  title: string;
  subtitle: string;
  description: string;
}

/**
 * To add your personal photograph later:
 * 1. Place your image file inside the `public/` folder (e.g., `public/profile.jpg`),
 *    and set `PROFILE_PHOTO_URL = '/profile.jpg'`.
 * 2. Or paste a direct image URL here.
 * Leave as an empty string "" to display the minimalist architectural monogram frame.
 */
export const PROFILE_PHOTO_URL = '/assets/aistudio/image_fe1389f6.png';

export const PERSONAL_INFO = {
  name: 'Katari Anil',
  initials: 'KA',
  role: 'Computer Science and Engineering Student',
  aspiringRole: 'Aspiring Software Developer',
  college: 'CBIT, Proddatur, Andhra Pradesh',
  location: 'Mydukur, Andhra Pradesh, India',
  githubUsername: 'katari-Anil',
  githubUrl: 'https://github.com/katari-Anil',
  linkedinUrl: 'https://www.linkedin.com/in/katari-anil-b95157314',
  instagramUrl: 'https://www.instagram.com/katari_anil_/',
  githubBio:
    "CSE Student | Eager to learn, build, and contribute to open-source projects. Let's collaborate on something cool!",
  heroHeadline: 'Building ideas into digital experiences.',
  heroIntro:
    'I am a Computer Science and Engineering undergraduate at CBIT, Proddatur, focused on programming, clean web interfaces, and continuous learning through hands-on software projects.',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming Languages',
    subtitle: 'Core foundations and application logic',
    items: [
      { name: 'C++', role: 'Problem solving & algorithmic foundations', code: 'C++' },
      { name: 'Python', role: 'Scripting & general-purpose programming', code: 'PY' },
      { name: 'Java', role: 'Object-oriented programming concepts', code: 'JV' },
      { name: 'JavaScript', role: 'Interactive web logic & browser APIs', code: 'JS' },
    ],
  },
  {
    title: 'Web & Databases',
    subtitle: 'Interface structure, styling, and data storage',
    items: [
      { name: 'HTML5', role: 'Semantic document architecture', code: 'H5' },
      { name: 'CSS3', role: 'Responsive layouts, typography & motion', code: 'C3' },
      { name: 'MySQL', role: 'Relational schemas & structured queries', code: 'SQL' },
    ],
  },
  {
    title: 'Tools & Workflow',
    subtitle: 'Daily development environment and collaboration',
    items: [
      { name: 'Visual Studio Code', role: 'Primary code editor & debugging workflow', code: 'VSC' },
      { name: 'Git', role: 'Version control & branching', code: 'GIT' },
      { name: 'GitHub', role: 'Open-source hosting & collaboration', code: 'GH' },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'katari-anil-portfolio',
    name: 'Katari Anil Portfolio',
    repoName: 'katari-Anil-portfolio',
    category: 'Portfolios',
    shortDescription: 'Interactive React portfolio with a modern book-style design.',
    detailedSummary:
      'A personal developer portfolio structured like an interactive digital book, built with React, TypeScript, and Vite for smooth page-inspired navigation.',
    highlights: [
      'Book-inspired interactive reading flow for projects and bio',
      'Built using React, TypeScript, Vite, and modular CSS',
      'Deployed live on Vercel with responsive layout support',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
    repoUrl: 'https://github.com/katari-Anil/katari-Anil-portfolio',
    liveUrl: 'https://katari-anil-portfolio-aq2f.vercel.app',
    imageSrc: '/src/assets/images/project_book_portfolio_1796632306907.jpg',
    imageAlt: 'Minimalist studio composition of an open architectural white hardcover book with geometric grid lines',
  },
  {
    id: 'quantumcalc',
    name: 'QuantumCalc',
    repoName: 'quantumcalc',
    category: 'Web Apps',
    shortDescription:
      'Browser scientific calculator combining glassmorphism UI, voice math input, procedural audio cues, and calculation history.',
    detailedSummary:
      'A web-based scientific calculator built with HTML5, CSS3, and JavaScript, pairing a Three.js particle backdrop with native Web Speech API voice input and LocalStorage calculation logs.',
    highlights: [
      'Voice expression input using the browser Web Speech API',
      'Procedural UI sound cues generated via the Web Audio API',
      'Searchable local calculation history stored in LocalStorage',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Three.js', 'Web Speech API'],
    repoUrl: 'https://github.com/katari-Anil/quantumcalc',
    liveUrl: 'https://quantumcalc-beta.vercel.app',
    imageSrc: '/src/assets/images/project_quantum_calc_1796632307311.jpg',
    imageAlt: 'Minimalist macro photograph of anodized aluminum and frosted glass geometric blocks on dark slate',
  },
  {
    id: 'tictacx',
    name: 'TicTacX',
    repoName: 'tictacx',
    category: 'Interactive',
    shortDescription:
      'Browser arcade Tic-Tac-Toe powered by an unbeatable Minimax AI opponent, SVG winning strikes, and light/dark themes.',
    detailedSummary:
      'An interactive game built with HTML5, CSS3, and vanilla JavaScript featuring an adaptive Minimax algorithm, dynamic SVG winning path lines, Web Audio feedback, and persistent score tracking.',
    highlights: [
      'Unbeatable Minimax algorithm mode alongside casual play',
      'Dynamic SVG vector strike animation across winning grid lines',
      'Light and dark theme switching with LocalStorage preference saving',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Minimax Algorithm', 'Web Audio API'],
    repoUrl: 'https://github.com/katari-Anil/tictacx',
    liveUrl: 'https://tictacx.vercel.app',
    imageSrc: '/src/assets/images/project_tictacx_grid_1796632307581.jpg',
    imageAlt: 'Minimalist studio photograph of a brushed silver and matte black 3x3 grid sculpture with metallic tokens',
  },
  {
    id: 'katari-portfolio',
    name: 'Katari Portfolio',
    repoName: 'katari-portfolio',
    category: 'Portfolios',
    shortDescription:
      'Responsive personal portfolio site presenting early web projects, foundational skills, and CSE student profile.',
    detailedSummary:
      'A clean, responsive portfolio iteration created to organize foundational student projects—including TicTacX and an Age Calculator utility—alongside contact links.',
    highlights: [
      'Responsive layout built with TypeScript, CSS, and JavaScript',
      'Showcases early student web development experiments',
      'Includes direct links to GitHub and LinkedIn profiles',
    ],
    technologies: ['TypeScript', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/katari-Anil/katari-portfolio',
    liveUrl: 'https://katari-portfolio.vercel.app',
    imageSrc: '/src/assets/images/project_katari_web_1796632308492.jpg',
    imageAlt: 'Minimalist composition of layered frosted glass planes and brushed aluminum sheets on soft pale grey',
  },
  {
    id: 'nova-ai-voice-assistant',
    name: 'Nova AI Voice Assistant',
    repoName: 'nova-ai-voice-assistant',
    category: 'Web Apps',
    shortDescription:
      'Browser voice assistant with real-time speech recognition, spoken responses, and built-in utility commands.',
    detailedSummary:
      'A spacecraft-inspired browser assistant built with React, Vite, Tailwind CSS, and Framer Motion, leveraging the Web Speech API and Speech Synthesis API for hands-free voice commands.',
    highlights: [
      'Real-time voice command recognition and synthesized spoken replies',
      'Built-in commands for time, date, quick calculations, and opening links',
      'Responsive interface animated with Framer Motion',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Web Speech API'],
    repoUrl: 'https://github.com/katari-Anil/nova-ai-voice-assistant',
    liveUrl: 'https://nova-ai-voice-assistant-ruby.vercel.app',
    imageSrc: '/src/assets/images/project_nova_voice_1796632308666.jpg',
    imageAlt: 'Minimalist product photograph of a matte obsidian acoustic sphere inside a brushed silver ring',
  },
];

export const GITHUB_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'pull-shark',
    title: 'Pull Shark',
    subtitle: 'GitHub Achievement',
    description: 'Earned by opening pull requests that have been merged on GitHub.',
  },
  {
    id: 'yolo',
    title: 'YOLO',
    subtitle: 'GitHub Achievement',
    description: 'Earned by merging a pull request without waiting for a formal review.',
  },
  {
    id: 'quickdraw',
    title: 'Quickdraw',
    subtitle: 'GitHub Achievement',
    description: 'Earned by closing an issue or pull request within five minutes of opening.',
  },
];

export const EDUCATION_INFO = {
  degree: 'Bachelor of Technology — Computer Science and Engineering',
  institution: 'CBIT, Proddatur, Andhra Pradesh',
  focus:
    'Building strong fundamentals in data structures, algorithms, object-oriented programming, databases, and modern web engineering.',
};
