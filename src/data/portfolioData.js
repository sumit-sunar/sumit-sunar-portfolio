export const PROFILE = {
  name: 'Sumit Sunar',
  monogram: '<Sumit />',
  role: 'React.js Developer | MERN Stack Intern',
  availability: 'Available for React.js / MERN Stack Internships',
  location: 'Pokhara, Nepal',
  locationNote: 'Open to Remote & On-site Internships',
  email: 'sunarsumit011@gmail.com',
  phone: '+977 9702136105',
  avatar: '/assets/img/sumit.webp',
  resumeUrl: '/Sumit-Sunar-Resume.pdf',
  links: {
    github: 'https://github.com/sumit-sunar',
    linkedin: 'https://linkedin.com/in/sumit-sunar-b461ba2b3',
    portfolio: 'https://sumit-sunar.com.np',
  },
  summary:
    'Second-year BSc (Hons) Computing student with hands-on experience building responsive web applications and full-stack projects using React.js, JavaScript (ES6+), Node.js, Express.js, and MongoDB. Skilled in developing RESTful APIs, implementing JWT-based authentication, and managing application state using React Context API.',
  heroHighlights: [
    { label: 'Core Stack', value: 'MongoDB • Express • React • Node' },
    { label: 'Auth & State', value: 'JWT • RBAC • Context API • Axios' },
    { label: 'Cloud & Base', value: 'AWS Foundations • Pokhara, NP' },
  ],
  formspreeEndpoint: '',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_CODE_TABS = [
  {
    id: 'server',
    label: 'server.js',
    language: 'javascript',
    code: `import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { connectDB } from './config/db.js';
import jobRoutes from './routes/jobs.routes.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    auth: 'JWT + bcryptjs',
    developer: 'Sumit Sunar',
  });
});

app.use('/api/jobs', jobRoutes);
await connectDB(process.env.MONGO_URI);`,
  },
  {
    id: 'auth',
    label: 'axiosClient.js',
    language: 'javascript',
    code: `import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.dispatchEvent(new Event('auth:expired'));
    }
    return Promise.reject(error);
  }
);`,
  },
  {
    id: 'health',
    label: 'GET /api/health',
    language: 'json',
    code: `{
  "status": "200 OK",
  "service": "sumit-mern-portfolio-api",
  "candidate": "Sumit Sunar",
  "role": "React.js Developer | MERN Stack Intern",
  "capabilities": {
    "frontend": ["React.js", "Hooks", "Context API", "Tailwind CSS"],
    "backend": ["Node.js", "Express.js", "REST APIs", "MongoDB"],
    "security": ["JWT", "RBAC", "Helmet", "CORS", "bcryptjs"]
  },
  "availability": "Remote & On-site Internships"
}`,
  },
];

export const SKILL_TABS = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & DB' },
  { id: 'security-tools', label: 'Security & Tools' },
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    filterKey: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Component architecture, state management & responsive UI',
    accent: 'sky',
    items: [
      'React.js',
      'JavaScript (ES6+)',
      'React Hooks',
      'Context API',
      'React Router',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Responsive Web Design',
    ],
  },
  {
    id: 'backend',
    filterKey: 'backend',
    title: 'Backend & Databases',
    subtitle: 'RESTful services, schema design & relational/NoSQL storage',
    accent: 'emerald',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'Middleware',
      'MongoDB',
      'Mongoose',
      'SQL',
      'SQLite',
    ],
  },
  {
    id: 'security',
    filterKey: 'security-tools',
    title: 'Auth & Security',
    subtitle: 'Token-based authentication & Express hardening',
    accent: 'amber',
    items: ['JWT', 'bcryptjs', 'Password Hashing', 'Helmet', 'CORS'],
  },
  {
    id: 'tools',
    filterKey: 'security-tools',
    title: 'Tools & Cloud',
    subtitle: 'Version control, API verification, bundling & AWS basics',
    accent: 'violet',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'Thunder Client',
      'Axios',
      'Vite',
      'Nodemon',
      'dotenv',
      'AWS Cloud Foundations',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'jobconnect',
    featured: true,
    badge: 'Flagship MERN Stack Project',
    title: 'JobConnect — Full-Stack MERN Web Application',
    tagline:
      'Role-based job portal with debounced search, JWT session lifecycle, and Mongoose text indexing.',
    repoUrl: 'https://github.com/sumit-sunar/jobconnect-mern',
    stack: [
      'React.js',
      'Vite',
      'React Router',
      'Context API',
      'Tailwind CSS',
      'Axios',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
    ],
    highlights: [
      'Debounced job search & server-backed pagination for fast query performance',
      'Role-based access control (RBAC) separating Candidate and Recruiter workflows',
      'Global Auth Context with automatic JWT injection & 401 session recovery via Axios interceptors',
      'Mongoose text indexing & compound uniqueness constraints preventing duplicate applications',
      'API hardening with Helmet headers, strict CORS policy, and bcryptjs password hashing',
    ],
    architecture: {
      overview:
        'JobConnect separates concerns across a React + Vite client and a layered Express + MongoDB REST API. Authentication flows through signed JWT tokens attached by Axios request interceptors, while response interceptors catch 401 Unauthorized errors to clear stale sessions cleanly.',
      flow: [
        {
          layer: 'Client (React + Vite)',
          detail:
            'React Router v6 protected routes check user role from Context API; debounced search input delays API calls to prevent unnecessary renders and network chatter.',
        },
        {
          layer: 'API Gateway (Express.js)',
          detail:
            'Middleware pipeline enforces Helmet security headers, CORS rules, JSON body parsing, JWT verification, and role authorization guards before reaching controllers.',
        },
        {
          layer: 'Data Layer (MongoDB + Mongoose)',
          detail:
            'Compound unique index on (jobId, applicantId) prevents duplicate job applications at the database level; text indexes accelerate keyword filtering.',
        },
      ],
      decisions: [
        {
          title: 'Axios Interceptors for Auth Lifecycle',
          description:
            'Centralized Bearer token attachment and global 401 response handling keep components clean and eliminate duplicated auth headers across API calls.',
        },
        {
          title: 'Database-Level Uniqueness Constraints',
          description:
            'Rather than relying only on UI disabled states, Mongoose compound indexes guarantee one application per candidate per job even under concurrent requests.',
        },
        {
          title: 'Defense-in-Depth Security',
          description:
            'Passwords are salted and hashed with bcryptjs prior to persistence, paired with Helmet HTTP headers and environment-scoped CORS.',
        },
      ],
      endpoints: [
        'POST /api/auth/register & /api/auth/login — bcryptjs hashing + JWT issue',
        'GET /api/jobs?search=&page=&limit= — text-indexed search & pagination',
        'POST /api/jobs — Recruiter RBAC protected route',
        'POST /api/applications/:jobId — Candidate RBAC + unique constraint check',
      ],
    },
  },
  {
    id: 'admin-dashboard',
    featured: false,
    badge: 'Frontend Analytics UI',
    title: 'Admin Panel Dashboard — Frontend Web Application',
    tagline:
      'Interactive operations dashboard with Recharts visualizations, KPI tracking, and persisted theming.',
    repoUrl: 'https://github.com/sumit-sunar/admin-panal-dashboard-',
    stack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Lucide React',
      'JavaScript (ES6+)',
    ],
    highlights: [
      'Client-side analytics KPI cards tracking revenue, active users, orders, and page views',
      'Interactive Recharts visualizations with responsive containers and custom tooltips',
      'Recent orders data table, activity feed, collapsible sidebar, and persisted light/dark theme',
    ],
    architecture: {
      overview:
        'Designed as a modular admin interface using reusable card primitives, responsive layout shells, and data-driven chart components powered by Recharts and Tailwind CSS.',
      flow: [
        {
          layer: 'Layout Shell',
          detail:
            'Collapsible sidebar and responsive topbar adapt smoothly between mobile drawer and desktop rail breakpoints.',
        },
        {
          layer: 'Data Visualization',
          detail:
            'Recharts ResponsiveContainer wraps revenue and traffic charts so SVG scales cleanly across viewport sizes without overflow.',
        },
        {
          layer: 'Theme Persistence',
          detail:
            'Light/dark preference syncs with localStorage and root class tokens so charts, tables, and surfaces remain legible in both modes.',
        },
      ],
      decisions: [
        {
          title: 'Composable Widget Architecture',
          description:
            'KPI summary cards, order tables, and activity feeds accept structured props so mock data can be swapped for REST endpoints seamlessly.',
        },
        {
          title: 'Zero-Jank Responsive Sidebar',
          description:
            'State-driven sidebar collapse keeps main workspace width flexible on laptops and smaller viewports.',
        },
      ],
      endpoints: [
        'Structured client-side datasets for KPI metrics, revenue series, orders, and activity logs',
      ],
    },
  },
  {
    id: 'food-recipe-app',
    featured: false,
    badge: 'API-Driven React App',
    title: 'Food Recipe App — Frontend Web Application',
    tagline:
      'Asynchronous recipe discovery app parsing live REST API responses into clean preparation guides.',
    repoUrl: 'https://github.com/sumit-sunar/food-recipe.app',
    stack: ['React.js', 'JavaScript (ES6+)', 'REST APIs', 'HTML5', 'CSS3'],
    highlights: [
      'Asynchronous REST API integration using fetch with loading, empty, and error states',
      'Dynamic parsing and rendering of ingredient lists and step-by-step preparation details',
      'Mobile-first responsive layout optimized for readable cooking workflows on small screens',
    ],
    architecture: {
      overview:
        'Focused on clean asynchronous data fetching and normalizing third-party recipe API payloads into predictable React component props.',
      flow: [
        {
          layer: 'Async Data Fetching',
          detail:
            'Uses async/await with try/catch boundaries to manage loading indicators and graceful error messages when API queries return empty.',
        },
        {
          layer: 'Payload Normalization',
          detail:
            'Transforms nested API ingredient/measurement fields into clean, iterable arrays for consistent rendering.',
        },
        {
          layer: 'Mobile-First UI',
          detail:
            'Card grid and recipe detail view prioritize typography hierarchy and touch-friendly controls.',
        },
      ],
      decisions: [
        {
          title: 'Resilient UI States',
          description:
            'Explicit loading skeletons, empty-search feedback, and error handling prevent blank screens during network latency.',
        },
        {
          title: 'Clean Component Separation',
          description:
            'Search bar, recipe cards, and detailed instruction views are isolated into focused components.',
        },
      ],
      endpoints: [
        'External Recipe REST API — query by dish name/keyword and fetch detailed meal instructions',
      ],
    },
  },
];

export const EDUCATION = [
  {
    id: 'bsc-computing',
    period: '2024 — Expected 2028',
    status: '2nd Year Undergraduate',
    title: 'BSc (Hons) Computing',
    institution: 'Informatics College Pokhara, Nepal',
    description:
      'Building strong foundations in software engineering, database systems, computer networks, and full-stack web application development.',
    tags: ['Software Engineering', 'Databases & SQL', 'Web Architecture'],
  },
  {
    id: 'aws-cloud',
    period: 'Verified Credential',
    status: 'Amazon Web Services / Credly',
    title: 'AWS Academy Graduate — Cloud Foundations',
    institution: 'AWS Academy',
    description:
      'Completed foundational cloud training covering AWS core services, cloud architecture principles, security, pricing, and deployment concepts.',
    tags: ['Cloud Computing', 'AWS Core Services', 'Cloud Security'],
  },
];

export const LANGUAGES = [
  { name: 'Nepali', level: 'Native' },
  { name: 'Hindi', level: 'Fluent' },
  { name: 'English', level: 'Intermediate' },
];

export const ENGINEERING_MINDSET = [
  {
    title: 'Clean, Maintainable Code',
    description:
      'Modular React components, custom hooks, and predictable Context state so features stay easy to extend.',
  },
  {
    title: 'Security-First APIs',
    description:
      'Never trusting client input—enforcing JWT auth, RBAC guards, password hashing, Helmet, and Mongoose constraints.',
  },
  {
    title: 'Recruiter & User Empathy',
    description:
      'Accessible semantic HTML, responsive layouts across breakpoints, and crisp UX states for loading, empty, and error paths.',
  },
];
