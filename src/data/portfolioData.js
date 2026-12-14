export const PROFILE = {
  name: 'Sumit Sunar',
  monogram: '<Sumit />',
  role: 'MERN Stack Developer | React.js & Node.js Developer',
  availability: 'Open to MERN Stack / React.js Internships & Junior Roles',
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
    'Second-year BSc (Hons) Computing student who builds and ships full-stack web applications across frontend, backend, and database layers. Recent work includes a MERN job portal built end-to-end with JWT authentication, role-based access control, and Mongoose data modeling, an e-commerce storefront powered by Redux Toolkit and React Router, and responsive analytics and recipe applications.',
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
    code: `{
  "status": "200 OK",
  "service": "sumit-mern-portfolio-api",
  "candidate": "Sumit Sunar",
  "role": "MERN Stack Developer | React.js & Node.js Developer",
  "capabilities": {
    "frontend": ["React.js", "Redux Toolkit", "Router v6", "Tailwind CSS"],
    "backend": ["Node.js", "Express.js", "REST APIs", "MongoDB"],
    "security": ["JWT", "RBAC", "Helmet", "CORS", "bcryptjs"]
  },
  "availability": "Internships & Junior Developer Roles"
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
    items: [
      'React.js',
      'Redux Toolkit',
      'React Router v6',
      'Context API',
      'React Hooks',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Recharts',
      'HTML5',
      'CSS3',
      'Responsive Web Design',
    ],
  },
  {
    id: 'backend',
    filterKey: 'backend',
    title: 'Backend & Databases',
    subtitle: 'RESTful services, middleware architecture & relational/NoSQL storage',
    items: [
      'Node.js',
      'Express.js',
      'RESTful API Design',
      'Middleware Architecture',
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
    items: [
      'JWT',
      'bcryptjs',
      'Role-Based Access Control (RBAC)',
      'Helmet',
      'CORS',
    ],
  },
  {
    id: 'tools',
    filterKey: 'security-tools',
    title: 'Tools & Cloud',
    subtitle: 'Version control, API verification, bundling & AWS basics',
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
    badge: 'Flagship MERN Stack Project · Solo Developer',
    title: 'JobConnect — Full-Stack MERN Job Portal',
    tagline:
      'Built end-to-end solo: role-based job portal with debounced search, pagination, JWT session lifecycle, and Mongoose text indexing.',
    repoUrl: 'https://github.com/sumit-sunar/jobconnect-mern',
    stack: [
      'React 18',
      'Vite',
      'React Router v6',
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
      'Debounced job search, pagination, and role-aware job application flows',
      'Express REST API (/api/auth, /api/jobs, /api/applications) with Mongoose text search indexing',
      'Compound uniqueness constraints preventing duplicate candidate applications',
      'JWT authentication, bcryptjs password hashing, Helmet/CORS headers, and RBAC routes',
      'React Context API session state and Axios interceptors for automatic token injection & 401 recovery',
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
    },
  },
  {
    id: 'mini-product-store',
    featured: false,
    badge: 'E-Commerce Web Application · Solo Developer',
    title: 'Mini Product Store — E-Commerce Web Application',
    tagline:
      'E-commerce storefront powered by Redux Toolkit, React Router v6, URL-synced filtering, and memoized rendering.',
    repoUrl: 'https://github.com/sumit-sunar/mini-product-store',
    stack: [
      'React.js',
      'Redux Toolkit',
      'React Router v6',
      'JavaScript (ES6+)',
      'REST APIs',
      'CSS3',
    ],
    highlights: [
      'Global product and cart state with Redux Toolkit (createAsyncThunk) fetching from Fake Store API',
      'Resilient UX with local fallback catalog data, skeleton loaders, and error handling',
      'Dynamic product detail routes (/products/:id) and URL-synced search & category filtering (useSearchParams)',
      'Full cart checkout flows with memoized rendering via React.memo, useMemo, and useCallback',
    ],
    architecture: {
      overview:
        'Mini Product Store centralizes catalog and cart state in Redux Toolkit slices while keeping search and category filters synchronized with browser URL query parameters.',
      flow: [
        {
          layer: 'State Management (Redux Toolkit)',
          detail:
            'Async thunks (createAsyncThunk) load catalog items from Fake Store API with automatic fallback to local mock data when offline or rate-limited.',
        },
        {
          layer: 'Routing & URL Sync',
          detail:
            'React Router v6 powers dynamic /products/:id pages and syncs category/search filters via useSearchParams for shareable filter states.',
        },
        {
          layer: 'Performance Optimization',
          detail:
            'Product cards and derived cart totals use React.memo, useMemo, and useCallback to avoid unnecessary re-renders during cart updates.',
        },
      ],
    },
  },
  {
    id: 'admin-dashboard',
    featured: false,
    badge: 'Analytics Web Interface · Solo Developer',
    title: 'Admin Panel Dashboard — Analytics Web Interface',
    tagline:
      'Interactive operations dashboard with Recharts visualizations, KPI tracking, and persisted theming.',
    repoUrl: 'https://github.com/sumit-sunar/admin-panal-dashboard-',
    stack: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Lucide React',
      'JavaScript (ES6+)',
    ],
    highlights: [
      'Client-side KPI summary cards tracking revenue, active users, orders, and page views',
      'Interactive Recharts revenue and sales visualizations with responsive containers',
      'Recent orders data table, activity feed, and collapsible sidebar navigation layout',
      'Persistent light/dark theme switching saved in browser localStorage',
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
    },
  },
  {
    id: 'food-recipe-app',
    featured: false,
    badge: 'API-Driven React App · Solo Developer',
    title: 'Food Recipe App — Frontend Web Application',
    tagline:
      'Responsive recipe discovery web app integrating external REST APIs via async/await to dynamically render meal ingredients and preparation instructions.',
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
    },
  },
];

export const EDUCATION = [
  {
    id: 'bsc-computing',
    period: '2025 — Expected 2028',
    status: 'Second Year Undergraduate · Expected Graduation: 2028',
    title: 'BSc (Hons) Computing',
    institution:
      'Informatics College Pokhara · Awarded by London Metropolitan University, UK',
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
