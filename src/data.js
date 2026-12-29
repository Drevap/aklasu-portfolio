// Centralized site content — update links or copy in one place.
export const site = {
  name: 'Aklasu Kwesi Christopher',
  shortName: 'Kwesi Christopher',
  initials: 'AKC',
  role: 'Frontend Web Developer',
  location: 'Nsawam / Accra, Ghana',
  email: 'christopherkwesiaklasu@gmail.com',
  github: 'https://github.com',
  linkedin: 'https://www.linkedin.com/in/christopher-kwesi-aklasu-a1797b360',
  cvFile: './aklasu-kwesi-christopher-cv.pdf',
};

export const skills = [
  'HTML5',
  'CSS3',
  'JavaScript (ES6+)',
  'React',
  'AI-Assisted Workflows',
];

export const filters = ['All', 'React', 'Flutter', 'HTML/CSS'];

export const projects = [
  {
    id: 'react-todo',
    title: 'React To-Do List App',
    category: 'React',
    summary:
      'A clean, responsive task manager with full CRUD functionality, local storage persistence, and thoughtful React state management.',
    tags: ['React', 'JavaScript ES6+', 'State Management', 'CRUD'],
    link: 'https://github.com',
    linkLabel: 'View on GitHub',
    art: 'todo',
    featured: false,
  },
  {
    id: 'traffic-app',
    title: 'Mobile Traffic Management App',
    category: 'Flutter',
    summary:
      'Final-year project built for Accra drivers to report congestion, discover smarter routes, and move through the city with confidence.',
    tags: ['Flutter', 'Dart', 'Mobile UI', 'Accra Mobility'],
    link: '#contact',
    linkLabel: 'Request a Demo',
    art: 'traffic',
    featured: true,
  },
  {
    id: 'responsive-blog',
    title: 'Responsive Blog Page',
    category: 'HTML/CSS',
    summary:
      'An editorial blog layout built on the Bootstrap grid with fluid typography, responsive navigation, and a clear content hierarchy.',
    tags: ['HTML5', 'CSS3', 'Bootstrap', 'Responsive Grid'],
    link: 'https://github.com',
    linkLabel: 'View on GitHub',
    art: 'blog',
    featured: false,
  },
  {
    id: 'css-revision',
    title: 'CSS Revision Project',
    category: 'HTML/CSS',
    summary:
      'A hands-on collection of custom layouts, flexbox and grid experiments, hover interactions, and visual effects sharpening front-end craft.',
    tags: ['CSS3', 'Flexbox', 'CSS Grid', 'Visual Effects'],
    link: 'https://github.com',
    linkLabel: 'View on GitHub',
    art: 'css',
    featured: false,
  },
];

export const services = [
  {
    id: 'web-development',
    number: '01',
    title: 'Responsive Website Development',
    description:
      'Modern, mobile-first websites built with semantic HTML5, clean CSS3, JavaScript (ES6+), and React — designed to look sharp on every screen.',
    points: [
      'Custom, accessible UI implementation',
      'Mobile-first responsive layouts',
      'Fast loading & clean, maintainable code',
    ],
    icon: 'layout',
  },
  {
    id: 'maintenance',
    number: '02',
    title: 'Website Maintenance & Bug Fixes',
    description:
      'Keep your website secure, current, and working smoothly across browsers and devices with reliable ongoing support.',
    points: [
      'Debugging & cross-browser fixes',
      'Content, plugin & dependency updates',
      'Performance and layout clean-ups',
    ],
    icon: 'wrench',
  },
  {
    id: 'technical-support',
    number: '03',
    title: 'Technical Support / Network Setup',
    description:
      'Practical IT support backed by hands-on internship experience, from hardware troubleshooting to dependable network configuration.',
    points: [
      'Hardware & software troubleshooting',
      'Router, Wi-Fi & small-office LAN setup',
      'Clear user support & documentation',
    ],
    icon: 'network',
  },
];

export const timeline = [
  {
    id: 'drevap',
    type: 'Experience',
    title: 'Technical Support & Web Intern',
    organization: 'Drevap',
    period: '2023 – 2025',
    description:
      'Supported day-to-day technical operations, workstation and network troubleshooting, while contributing to web development and site maintenance tasks.',
    tags: ['Technical Support', 'Network Setup', 'Web Maintenance'],
  },
  {
    id: 'claude-academy',
    type: 'Certifications',
    title: 'Claude Academy Certifications',
    organization: 'Claude Academy',
    period: '2025',
    description:
      'Completed a three-part certification track in AI-assisted development workflows, pairing modern engineering practices with Claude Code to plan, build, and ship faster.',
    tags: ['Claude 101', 'Claude Code 101', 'Claude Code in Action'],
  },
  {
    id: 'atu',
    type: 'Education',
    title: 'HND in Computer Science',
    organization: 'Accra Technical University',
    period: 'Expected 2026',
    description:
      'Higher National Diploma programme covering software development, web technologies, networking, databases, and applied computing.',
    tags: ['Computer Science', 'Web Technologies', 'Networking'],
  },
];
