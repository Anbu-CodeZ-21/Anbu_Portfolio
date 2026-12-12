import profilePhoto from '../assets/anbu-profile.jpg';

export const PROFILE = {
  logo: 'ANBU',
  name: 'Anbu A',
  displayName: 'ANBU',
  title: 'Full Stack Developer',
  roleCycle: [
    'Full Stack Developer',
    'React & .NET Developer',
    'UI Motion Architect',
    'SQL Server Builder',
  ],
  experienceLevel: 'BCA Graduate • Fresher',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, Tamil Nadu',
  email: 'anbuchandru21@gmail.com',
  phone: '+91 7339518794',
  linkedin: 'https://www.linkedin.com/in/anbu21/',
  github: 'https://github.com/Anbu-CodeZ-21',
  profileImage: profilePhoto,
  heroTagline: 'Building Modern Web Experiences with React & .NET',
  heroIntro:
    'I am a BCA graduate and passionate Full Stack Developer interested in building modern, responsive and user-friendly web applications.',
  aboutIntro:
    'Motivated and enthusiastic Full Stack Developer with strong foundational knowledge across React front-end interfaces and .NET back-end systems. Passionate about writing clean, maintainable code, learning modern technologies, and solving real-world problems with responsive web applications.',
  careerGoals:
    'Seeking a dynamic software engineering role where I can contribute full-stack React and .NET development skills, collaborate with experienced engineers, and grow into a versatile application architect.',
  codingInterests:
    'Designing interactive UI motion systems in React + Tailwind CSS, structuring clean MVC controllers in ASP.NET & C#, and modeling reliable relational schemas in SQL Server.',
  education: {
    degree: 'Bachelor of Computer Application (BCA)',
    college: 'Sanghamam College of Arts and Science',
    university: 'Annamalai University',
    duration: '2023–2026',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const TECHNICAL_SKILLS = [
  {
    category: 'Frontend',
    subtitle: 'Modern Interfaces & Motion UI',
    accent: '#00D4FF',
    skills: [
      { id: 'html', name: 'HTML', detail: 'Semantic Structure & Accessibility', tag: 'Core Web' },
      { id: 'css', name: 'CSS', detail: 'Flexbox, Grid & Keyframe Motion', tag: 'Styling' },
      { id: 'javascript', name: 'JavaScript', detail: 'ES6+, DOM & Async Logic', tag: 'Interactive' },
      { id: 'bootstrap', name: 'Bootstrap', detail: 'Responsive Grid & Components', tag: 'UI Framework' },
      { id: 'tailwind', name: 'Tailwind CSS', detail: 'Utility-First Design Systems', tag: 'Modern CSS' },
      { id: 'react', name: 'React.js', detail: 'Hooks, Components & SPA Routing', tag: 'Frontend Library' },
    ],
  },
  {
    category: 'Backend',
    subtitle: '.NET Architecture & Logic',
    accent: '#FF2E88',
    skills: [
      { id: 'csharp', name: 'C#', detail: 'Object-Oriented Programming', tag: 'Language' },
      { id: 'aspnetmvc', name: 'ASP.NET MVC', detail: 'Model-View-Controller Web Apps', tag: 'Web Pattern' },
      { id: 'aspnet', name: 'ASP.NET', detail: 'Server-Side Web Engineering', tag: 'Framework' },
      { id: 'adonet', name: 'ADO.NET', detail: 'Connected & Disconnected Data Access', tag: 'Data Layer' },
    ],
  },
  {
    category: 'Database',
    subtitle: 'Structured Data & Queries',
    accent: '#00D4FF',
    skills: [
      { id: 'sqlserver', name: 'SQL Server', detail: 'Relational Tables, Keys & Procedures', tag: 'RDBMS' },
      { id: 'sql', name: 'SQL', detail: 'CRUD Queries, Joins & Filtering', tag: 'Query Language' },
    ],
  },
];

export const PROFESSIONAL_SKILLS = [
  {
    id: 'teamwork',
    title: 'Teamwork and Collaboration',
    description:
      'Collaborating across design, frontend, and backend workflows to deliver cohesive features in team projects and codeathons.',
  },
  {
    id: 'motivation',
    title: 'Self-Motivation',
    description:
      'Proactively mastering modern React UI patterns and .NET backend practices to turn ideas into working software.',
  },
  {
    id: 'communication',
    title: 'Communication',
    description:
      'Explaining architecture and product ideas clearly to teammates, mentors, and judges during project demonstrations.',
  },
  {
    id: 'time-management',
    title: 'Time Management',
    description:
      'Balancing BCA academics, hands-on training, and competitive build deadlines with structured priorities.',
  },
  {
    id: 'critical-thinking',
    title: 'Critical Thinking',
    description:
      'Breaking complex requirements into clean database tables, modular React components, and maintainable C# logic.',
  },
];

export const INTERNSHIP_TRAINING = {
  type: 'Training & Certification Program',
  organization: 'Foursteps Training Solutions, Chennai',
  course: 'Implementing AI Tools Using Digital Marketing',
  duration: '02 June 2025 – 17 June 2025',
  year: '2025',
  highlights: [
    'Completed intensive hands-on training applying modern AI tools within digital marketing workflows.',
    'Explored practical content generation, campaign optimization, and AI-assisted productivity strategies.',
    'Strengthened cross-functional awareness connecting software applications with real-world digital audiences.',
  ],
};

export const PROJECTS = [
  {
    id: 'spark',
    number: '01',
    name: 'SPARK – Freelance Marketplace',
    category: 'Frontend Development',
    status: 'Frontend Project',
    technologies: ['React.js', 'JavaScript', 'CSS', 'HTML'],
    description:
      'A freelance marketplace concept built with React to connect clients and freelancers through an intuitive, modern, and responsive user interface.',
    highlights: [
      'Talent discovery cards and category filtering UI',
      'Clean reusable React component structure',
      'Responsive multi-device marketplace layout',
    ],
    githubUrl: 'https://github.com/Anbu-CodeZ-21',
    liveUrl: null,
  },
  {
    id: 'student-management-system',
    number: '02',
    name: 'Student Management System',
    category: 'Desktop & Database',
    status: 'Desktop Application',
    technologies: ['C#', '.NET Windows Forms', 'ADO.NET', 'SQL Server'],
    description:
      'A desktop student management application engineered with .NET Windows Forms and SQL Server to organize records and streamline essential administrative operations.',
    highlights: [
      'Structured Windows Forms interface in C#',
      'Reliable SQL Server persistence via ADO.NET',
      'Validated student registration, search, and record updates',
    ],
    githubUrl: 'https://github.com/Anbu-CodeZ-21',
    liveUrl: null,
  },
  {
    id: 'moneytrack',
    number: '03',
    name: 'MoneyTrack – Donation Transparency Platform',
    category: 'Full Stack Architecture',
    status: 'Planned Full Stack Project',
    technologies: ['React.js', 'ASP.NET', 'C#', 'SQL Server'],
    description:
      'A planned full-stack transparency platform designed to track charitable donations from contribution to allocation using React, ASP.NET, and SQL Server.',
    highlights: [
      'Planned React donor dashboard with live fund breakdown',
      'ASP.NET & C# API layer for verified ledger tracking',
      'Auditable SQL Server schema for donation accountability',
    ],
    githubUrl: 'https://github.com/Anbu-CodeZ-21',
    liveUrl: null,
  },
  {
    id: 'student-crud-app',
    number: '04',
    name: 'Student CRUD & Frontend Showcase',
    category: 'Full Stack & Web Practice',
    status: 'Completed Project',
    technologies: ['ASP.NET MVC', 'C#', 'SQL Server', 'HTML / CSS'],
    description:
      'A web application demonstrating full Create, Read, Update, and Delete workflows for student records alongside live frontend practice modules.',
    highlights: [
      'Complete CRUD lifecycle using ASP.NET MVC controllers',
      'Relational SQL Server storage and clean routing',
      'Published frontend showcase available for live preview',
    ],
    githubUrl: 'https://github.com/Anbu-CodeZ-21',
    liveUrl: 'https://anbu-codez-21.github.io/My-Frontend-class/',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'startup-empire',
    badge: '2nd Place • Top 25 Teams',
    year: '2026',
    title: 'Startup Empire Competition',
    team: 'Team Bridge • Project Talara',
    description:
      'Secured Second Place among 25 teams in the Startup Empire Competition – Team Bridge, Project Talara (2026).',
  },
  {
    id: 'sla-codeathon',
    badge: 'Codeathon Presentation',
    year: '2026',
    title: 'SLA Codeathon 2026',
    team: 'Team 404 Not Founders',
    description:
      'Participated in SLA Codeathon 2026, presenting a React Full Stack project as part of Team 404 Not Founders.',
  },
];

export const CERTIFICATIONS_COMPACT = [
  'HTML, CSS, and JavaScript for Beginners – IBM SkillsNetwork (2026)',
  'Exploratory Data Analysis – Infosys Springboard (2025)',
  'Introduction to Data Science – Infosys Springboard (2025)',
  'Python for Data Science – Infosys Springboard (2025)',
  'Implementing AI Tools Using Digital Marketing – Foursteps Training Solutions (2025)',
];
