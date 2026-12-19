const BASE = import.meta.env.BASE_URL;

export const PROFILE = {
  brand: 'ANBU',
  name: 'Anbu A',
  role: '.NET Full Stack Developer (Fresher)',
  typingRoles: [
    '.NET Full Stack Developer (Fresher)',
    'React Frontend Developer',
    'ASP.NET MVC & C# Developer',
  ],
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai',
  email: 'anbuchandru21@gmail.com',
  phone: '+91 73395 18794',
  phoneHref: 'tel:+917339518794',
  linkedin: 'https://www.linkedin.com/in/anbu21/',
  github: 'https://github.com/Anbu-CodeZ-21',
  profileImage: `${BASE}images/profile.png`,
  heroIntro:
    'Motivated and enthusiastic Full Stack Developer with knowledge of front-end and back-end technologies. Passionate about building responsive, user-friendly applications and solving real-world problems.',
  aboutSummary:
    'I am a BCA student (2023–2026) at Sanghamam College of Arts and Science (Annamalai University) based in Chennai. I enjoy building responsive React interfaces and structured .NET applications.',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    college: 'Sanghamam College of Arts and Science',
    university: 'Annamalai University',
    duration: '2023–2026',
    location: 'Chennai',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'learning', label: 'Learning' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SKILLS_LIST = [
  { name: 'HTML', category: 'Frontend', color: '#22D3EE' },
  { name: 'CSS', category: 'Frontend', color: '#7C3AED' },
  { name: 'JavaScript', category: 'Frontend', color: '#22D3EE' },
  { name: 'Bootstrap', category: 'Frontend', color: '#7C3AED' },
  { name: 'Tailwind CSS', category: 'Frontend', color: '#22D3EE' },
  { name: 'React.js', category: 'Frontend', color: '#22D3EE' },
  { name: 'C#', category: 'Backend', color: '#7C3AED' },
  { name: '.NET', category: 'Backend', color: '#7C3AED' },
  { name: 'ASP.NET MVC', category: 'Backend', color: '#22D3EE' },
  { name: 'ASP.NET Core', category: 'Backend', color: '#22D3EE' },
  { name: 'Windows Forms', category: 'Desktop', color: '#7C3AED' },
  { name: 'SQL Server', category: 'Database', color: '#22D3EE' },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'desktop', label: 'Desktop' },
];

export const PROJECTS = [
  {
    id: 'spark',
    title: 'SPARK – Freelance Marketplace',
    filterGroup: 'frontend',
    description:
      'SPARK is a freelance marketplace platform that connects clients with skilled freelancers. It helps clients find freelancers for their projects and allows freelancers to showcase their skills and services.',
    technologies: ['React'],
    liveUrl: 'https://project-red-sigma-88.vercel.app/',
  },
  {
    id: 'smart-store',
    title: 'Smart Store – Second-Hand Product Marketplace',
    filterGroup: 'frontend',
    description:
      'Smart Store is an online marketplace designed for buying and selling second-hand products. It provides a user-friendly platform for users to list used products and explore affordable pre-owned items.',
    technologies: ['React'],
    liveUrl: 'https://project-store-rho.vercel.app/',
  },
  {
    id: 'money-track',
    title: 'MoneyTrack – Fund Transparency Platform',
    filterGroup: 'fullstack',
    description:
      'MoneyTrack is a fund transparency platform designed to track donations, financial transactions, and fund utilization. It helps organizations maintain transparent financial records and build trust through clear fund management.',
    technologies: ['React', 'ASP.NET Core'],
    liveUrl: null,
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    filterGroup: 'desktop',
    description:
      'A desktop application developed to manage student records efficiently using C# and SQL Server. It supports adding, viewing, searching, and updating student information.',
    technologies: ['C#', 'Windows Forms', 'SQL Server'],
    liveUrl: null,
  },
  {
    id: 'student-management-web',
    title: 'Student Management Web Application',
    filterGroup: 'fullstack',
    description:
      'A web-based application developed using ASP.NET MVC and SQL Server to manage student records. It provides complete CRUD operations through a user-friendly interface.',
    technologies: ['ASP.NET MVC', 'C#', 'SQL Server'],
    liveUrl: null,
  },
];

export const LEARNING_JOURNEY = {
  title: 'Frontend Practice',
  subtitle: 'Classwork & Exercises',
  description: 'Frontend development work completed during my class.',
  url: 'https://anbu-codez-21.github.io/My-Frontend-class/',
};

export const CERTIFICATE_CATEGORIES = [
  'All',
  'Web Development',
  'Achievement',
  'Training',
  'Data & Python',
  'Academic',
];

export const CERTIFICATES = [
  {
    id: 'ibm-web-dev',
    title: 'HTML, CSS, and JavaScript for Beginners',
    subtitle: 'WD0102EN • IBM SkillsNetwork',
    issuer: 'IBM Developer Skills Network / SLA Institute',
    date: 'November 26, 2026',
    category: 'Web Development',
    file: `${BASE}certificates/ibm-html-css-js.pdf`,
    isPdf: true,
    verifyUrl:
      'https://courses.slainstitute.skillsnetwork.site/certificates/cdc5b571e5544a82a2fd1e185b60c85d',
    description:
      'Earned the IBM SkillsNetwork (WD0102EN) credential through SLA Institute, demonstrating practical foundations in semantic HTML5 structure, responsive CSS3 styling, and core JavaScript web interactivity.',
    highlights: ['HTML5 Semantics', 'CSS3 Layouts', 'JavaScript Fundamentals'],
  },
  {
    id: 'sla-startup-empire',
    title: 'Startup Empire Competition — Second Place',
    subtitle: 'Team Bridge • Project Talara',
    issuer: 'SLA Institute',
    date: 'September 19, 2026',
    category: 'Achievement',
    file: `${BASE}certificates/sla-startup-empire.jpg`,
    isPdf: false,
    verifyUrl: null,
    description:
      'Awarded Certificate of Achievement for securing Second Place among 25 competing teams at the Startup Empire Competition as part of Team Bridge (Project Talara), recognized for innovation, entrepreneurial thinking, and teamwork.',
    highlights: ['2nd Place / 25 Teams', 'Entrepreneurship', 'Team Collaboration'],
  },
  {
    id: 'sla-codeathon-2026',
    title: 'SLA Codeathon 2026 — React Fullstack',
    subtitle: 'Team 404 Not Founders',
    issuer: 'SLA Institute',
    date: '2026',
    category: 'Achievement',
    file: `${BASE}certificates/sla-codeathon-2026.jpg`,
    isPdf: false,
    verifyUrl: null,
    description:
      'Presented a React Fullstack project as part of Team 404 Not Founders at SLA Codeathon 2026, recognized for technical execution, innovation, and team collaboration.',
    highlights: ['React Fullstack', 'Team 404 Not Founders', 'Live Pitch'],
  },
  {
    id: 'foursteps-ai-training',
    title: 'Implementing AI Tools Using Digital Marketing',
    subtitle: 'Hands-On Industry Training',
    issuer: 'Foursteps Training Solutions, Chennai',
    date: '02 June 2025 – 17 June 2025',
    category: 'Training',
    file: `${BASE}certificates/foursteps-ai-training.jpg`,
    isPdf: false,
    verifyUrl: null,
    description:
      'Completed intensive hands-on training in Implementing AI Tools Using Digital Marketing, recognized for responsibility, coordination, communication skills, and strong attention to detail.',
    highlights: ['AI Tools', 'Digital Marketing', 'Communication & Detail'],
  },
  {
    id: 'infosys-eda',
    title: 'Exploratory Data Analysis',
    subtitle: 'Course Completion Certificate',
    issuer: 'Infosys Springboard',
    date: 'March 21, 2025',
    category: 'Data & Python',
    file: `${BASE}certificates/infosys-eda.jpg`,
    isPdf: false,
    verifyUrl: null,
    description:
      'Completed the Exploratory Data Analysis certification on Infosys Springboard, covering data inspection, cleaning workflows, summary statistics, and pattern discovery.',
    highlights: ['Data Inspection', 'Pattern Discovery', 'Analytical Thinking'],
  },
  {
    id: 'infosys-intro-ds',
    title: 'Introduction to Data Science',
    subtitle: 'Course Completion Certificate',
    issuer: 'Infosys Springboard',
    date: 'March 21, 2025',
    category: 'Data & Python',
    file: `${BASE}certificates/infosys-intro-ds.jpg`,
    isPdf: false,
    verifyUrl: null,
    description:
      'Completed the Introduction to Data Science course on Infosys Springboard, building core concepts across data pipelines, analytical reasoning, and real-world data science applications.',
    highlights: ['Data Lifecycle', 'Analytics Concepts', 'Problem Solving'],
  },
  {
    id: 'infosys-python-ds',
    title: 'Python for Data Science',
    subtitle: 'Course Completion Certificate',
    issuer: 'Infosys Springboard',
    date: 'March 21, 2025',
    category: 'Data & Python',
    file: `${BASE}certificates/infosys-python-ds.jpg`,
    isPdf: false,
    verifyUrl: null,
    description:
      'Completed Python for Data Science on Infosys Springboard, strengthening Python programming fundamentals, data structures, and scripting for data analysis.',
    highlights: ['Python Scripting', 'Data Structures', 'Data Analysis'],
  },
  {
    id: 'bca-course-completion',
    title: 'Bachelor of Computer Applications (BCA)',
    subtitle: 'Course Completion Certificate (2023–2026)',
    issuer: 'Sanghamam College of Arts and Science (Annamalai University)',
    date: 'June 11, 2026',
    category: 'Academic',
    file: `${BASE}certificates/bca-course-completion.jpg`,
    isPdf: false,
    verifyUrl: null,
    description:
      'Official Course Completion Certificate from Sanghamam College of Arts and Science (affiliated to Annamalai University) confirming completion of the three-year BCA program (2023–2026).',
    highlights: ['BCA Degree', '2023–2026 Batch', 'Annamalai University'],
  },
];
