export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  group: 'languages' | 'fullstack' | 'ai' | 'cloud';
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  score: string;
  status: string;
}

export const PERSONAL_INFO = {
  fullName: 'M. Tanishq Abhilash Shastri',
  heroName: 'TANISHQ ABHILASH SHASTRI',
  brandMark: 'TS',
  brandName: 'TANISHQ.',
  title: 'Aspiring Forward Deployed Engineer | Python Full Stack Developer | AI Enthusiast',
  location: 'Hyderabad, Telangana, India',
  email: 'tanishqabhi627@gmail.com',
  phone: '+91-6303176471',
  phoneHref: 'tel:+916303176471',
  resumePath: '/assets/Tanishq_Abhilash_Shastri_Resume.pdf',
  profileImagePath: '/assets/tanishq-profile.webp',
  socials: {
    github: 'https://github.com/TanishqAbhi',
    linkedin: 'https://www.linkedin.com/in/mattam-tanishq-abhilash-shastri-68997b372/',
    leetcode: 'https://leetcode.com/u/gDAsO9MGZg/',
    existingPortfolio: 'https://tanishqabhi.github.io/Portfolio/',
  },
} as const;

export const HERO_COPY = {
  eyebrow: "HELLO, I'M",
  name: 'TANISHQ ABHILASH SHASTRI',
  headline: 'Building Intelligent Digital Experiences.',
  description:
    'Aspiring Forward Deployed Engineer and Python Full Stack Developer passionate about building scalable applications, integrating AI capabilities, and solving real-world engineering problems.',
} as const;

export const ABOUT_COPY = {
  heading: 'ABOUT ME',
  subtitle: 'Engineer by education. Developer by passion.',
  paragraphs: [
    'I am an aspiring Forward Deployed Engineer with a background in Electronics and Communication Engineering and hands-on experience building full-stack web applications using Python, Django, React.js, JavaScript, and SQL.',
    'I enjoy developing backend systems, integrating REST APIs, managing databases, and creating responsive user interfaces. I am also exploring Generative AI, Large Language Models, Retrieval-Augmented Generation, AI agents, and prompt engineering.',
    'I am passionate about building practical, AI-powered solutions that solve real-world business problems. My interests include software engineering, system design, application development, and emerging AI technologies.',
  ],
  pillars: [
    {
      title: 'Engineering Background',
      detail:
        'B.Tech in Electronics and Communication Engineering, combining analytical systems thinking with hands-on software architecture.',
    },
    {
      title: 'Technical Interests',
      detail:
        'Full-stack Python & React architectures, REST API engineering, relational & vector databases, and applied Generative AI.',
    },
    {
      title: 'Problem-Solving Mindset',
      detail:
        'Focused on structured debugging, requirement analysis, and turning ambiguous problems into clean, maintainable systems.',
    },
    {
      title: 'Continuous Learning',
      detail:
        'Actively building with LLMs, RAG pipelines, LangChain, LangGraph, and Model Context Protocol (MCP) workflows.',
    },
  ],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    code: 'A',
    title: 'Programming Languages',
    group: 'languages',
    description: 'Core languages for backend logic, frontend interactivity, and relational querying.',
    skills: ['Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    code: 'B',
    title: 'Frontend Development',
    group: 'fullstack',
    description: 'Responsive, component-driven interfaces with modern utility styling.',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    code: 'C',
    title: 'Backend Development',
    group: 'fullstack',
    description: 'Scalable server-side architectures, authentication, and RESTful services.',
    skills: ['Django', 'FastAPI', 'REST API Development'],
  },
  {
    id: 'genai',
    code: 'D',
    title: 'AI & Generative AI',
    group: 'ai',
    description: 'Integrating foundation models, retrieval pipelines, and structured prompting.',
    skills: ['Large Language Models (LLMs)', 'Prompt Engineering', 'OpenAI API', 'Gemini API', 'RAG'],
  },
  {
    id: 'agents',
    code: 'E',
    title: 'AI Agent Development',
    group: 'ai',
    description: 'Orchestrating autonomous multi-step reasoning, tool use, and protocol integrations.',
    skills: ['LangChain', 'LangGraph', 'AI Agents', 'Tool Calling', 'Model Context Protocol (MCP)'],
  },
  {
    id: 'databases',
    code: 'F',
    title: 'Databases',
    group: 'cloud',
    description: 'Structured relational persistence and semantic embedding retrieval.',
    skills: ['MySQL', 'PostgreSQL', 'SQLite', 'Vector Databases'],
  },
  {
    id: 'cloud',
    code: 'G',
    title: 'Cloud & DevOps',
    group: 'cloud',
    description: 'Containerization, cloud deployment fundamentals, and version control workflows.',
    skills: ['AWS Fundamentals', 'Docker', 'Git', 'GitHub'],
  },
  {
    id: 'tools',
    code: 'H',
    title: 'Development Tools & Core Competencies',
    group: 'languages',
    description: 'API testing, system design fundamentals, and engineering collaboration.',
    skills: [
      'VS Code',
      'Postman',
      'Problem Solving',
      'API Integration',
      'System Design Fundamentals',
      'Debugging',
      'Requirement Analysis',
      'Technical Communication',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'it-flow-3d',
    index: '01',
    title: 'IT Flow 3D',
    category: 'Enterprise Full-Stack Platform',
    summary:
      'A full-stack enterprise management platform featuring role-based access control for Admin and Staff users, with dedicated dashboards and structured management workflows.',
    highlights: [
      'Designed and integrated RESTful APIs, authentication, and PostgreSQL database operations to manage clients, projects, tasks, requirements, issues, and support tickets.',
      'Integrated Cloudinary for cloud-based image and 3D model storage.',
      'Deployed in production using Render with managed PostgreSQL database connectivity.',
    ],
    technologies: ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'SQLAlchemy', 'REST APIs', 'Cloudinary'],
    githubUrl: 'https://github.com/TanishqAbhi/ITFlow-3D',
    liveUrl: 'https://itflow3d-frontend.onrender.com',
  },
  {
    id: 'moviedb',
    index: '02',
    title: 'MovieDB',
    category: 'API-Driven React Web Application',
    summary:
      'A responsive movie discovery application powered by the TMDB REST API with dynamic routing, reusable UI modules, and seamless pagination.',
    highlights: [
      'Implemented Popular, Top-Rated, Upcoming, Search, and Movie Detail views with reusable React components.',
      'Engineered clean external API integration and paginated browsing across large catalogs.',
    ],
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS', 'TMDB REST API'],
    githubUrl: 'https://github.com/TanishqAbhi/MovieDB',
    liveUrl: 'https://movie-db-blue-two.vercel.app/',
  },
  {
    id: 'resume-builder',
    index: '03',
    title: 'Resume Builder Web Application',
    category: 'Interactive Client-Side Utility',
    summary:
      'A responsive web-based Resume Builder enabling users to craft professional resumes through an intuitive interface and live document preview.',
    highlights: [
      'Implemented dynamic form handling for multi-section resume authoring.',
      'Built real-time resume generation and instant preview rendering using vanilla JavaScript, HTML, and CSS.',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/TanishqAbhi/ResumeBuilder',
    liveUrl: 'https://tanishqabhi.github.io/ResumeBuilder/',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    institution: 'JNTUH College of Engineering Rajanna Sircilla',
    degree: 'B.Tech in Electronics and Communication Engineering',
    period: '2022 – 2026',
    location: 'Sircilla, India',
    score: 'CGPA: 7.2 / 10',
    status: 'Undergraduate Engineering',
  },
  {
    id: 'mpc',
    institution: 'Excel Defence Academy',
    degree: 'Intermediate (MPC)',
    period: '2020 – 2022',
    location: 'Hyderabad, India',
    score: 'CGPA: 9.2 / 10',
    status: 'Higher Secondary',
  },
  {
    id: 'ssc',
    institution: 'Natco High School',
    degree: 'Secondary School Certificate (SSC)',
    period: '2020',
    location: 'Hyderabad, India',
    score: 'CGPA: 10 / 10',
    status: 'Secondary Education',
  },
];

export const ACHIEVEMENT = {
  title: 'First Prize — State-Level Technical Exhibition',
  credential: 'Best Project Certification',
  description:
    'Secured First Prize at a State-Level Technical Exhibition and received a Best Project Certification for an innovative technical project.',
} as const;
