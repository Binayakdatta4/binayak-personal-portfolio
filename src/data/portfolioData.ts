export type SkillCategory = 'All' | 'Languages' | 'Web & Database' | 'Core CS & Tools';
export type ProjectCategory = 'All' | 'Systems & C' | 'Python & Web' | 'Embedded IoT';

export interface EducationEntry {
  id: string;
  degree: string;
  college: string;
  university: string;
  academicYear: string;
  location: string;
  status: string;
  coursework: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  proficiency: number;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  description: string;
  technologies: string[];
  highlights: string[];
  githubUrl: string;
  imageUrl: string;
  imageAlt: string;
  year: string;
}

export interface ContactLinks {
  email: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  linkedinHandle: string;
  location: string;
}

export const PROFILE_INFO = {
  name: 'Binayak Datta',
  department: 'Computer Science and Engineering',
  title: 'Computer Science and Engineering Student',
  roleSubtitle: 'Computer Science Student | Aspiring Software Developer',
  heroIntro:
    'Building reliable software systems, intuitive web applications, and connected hardware prototypes with clean architecture and strong algorithmic foundations.',
  profileImageUrl: '/images/profile_binayak_portrait_1796401459674.jpg',
  profileImageAlt: 'Portrait of Binayak Datta, Computer Science and Engineering student',
};

export const ABOUT_INFO = {
  heading: 'Engineering software from first principles to polished interfaces.',
  paragraphs: [
    'I am a Computer Science and Engineering student passionate about programming, full-stack web development, and software engineering. My academic journey balances low-level systems concepts like memory management in C and Data Structures with practical application building in Python and modern JavaScript.',
    'Beyond classroom theory, I enjoy solving algorithmic problems, designing relational schemas in MySQL, and exploring emerging technologies such as embedded IoT telemetry. I aim to write maintainable, well-tested code that solves real everyday workflows cleanly.',
  ],
  focusAreas: [
    {
      label: 'Software Development',
      detail: 'Structured application design in Python, C, and JavaScript with clean modular architecture.',
    },
    {
      label: 'Web Technologies',
      detail: 'Responsive interfaces using semantic HTML, modern CSS, React, and relational SQL storage.',
    },
    {
      label: 'Systems & Hardware',
      detail: 'Low-level graphics rendering in C and sensor-driven embedded telemetry with ESP8266.',
    },
    {
      label: 'Core CS Foundations',
      detail: 'Data Structures, algorithmic problem solving, and version-controlled collaboration via Git.',
    },
  ],
};

export const DEFAULT_EDUCATION: EducationEntry[] = [
  {
    id: 'btech-cse',
    degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering [Editable Degree Placeholder]',
    college: '[College Name Placeholder — e.g., Institute of Engineering & Technology]',
    university: '[University Name Placeholder — e.g., State Technological University]',
    academicYear: '[Academic Year Placeholder — e.g., 2023 – 2027]',
    location: '[City, State Placeholder]',
    status: 'Pursuing Undergraduate Degree',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems (MySQL)',
      'Computer Graphics in C',
      'Object-Oriented Programming',
      'Computer Networks & IoT',
    ],
  },
  {
    id: 'higher-secondary',
    degree: 'Higher Secondary Education (Class XII — Science & Mathematics) [Editable Placeholder]',
    college: '[Senior Secondary School Name Placeholder]',
    university: '[Education Board Placeholder — e.g., CBSE / ISC / State Board]',
    academicYear: '[Academic Year Placeholder — e.g., 2021 – 2023]',
    location: '[City, State Placeholder]',
    status: 'Completed',
    coursework: ['Computer Science', 'Mathematics', 'Physics', 'Chemistry'],
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'Languages',
    proficiency: 88,
    summary: 'Pointers, manual memory management, file I/O, and 2D graphics primitives.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    proficiency: 90,
    summary: 'Desktop GUI applications with Tkinter, scripting, and structured OOP logic.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    proficiency: 84,
    summary: 'Modern ES6+ syntax, asynchronous workflows, DOM state, and React interfaces.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web & Database',
    proficiency: 92,
    summary: 'Semantic document structure, accessible landmarks, forms, and SEO metadata.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web & Database',
    proficiency: 86,
    summary: 'Responsive Flexbox/Grid layouts, dark themes, custom properties, and motion.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Web & Database',
    proficiency: 82,
    summary: 'Normalized relational schemas, joins, indexing, and transactional queries.',
  },
  {
    id: 'git-github',
    name: 'Git and GitHub',
    category: 'Core CS & Tools',
    proficiency: 87,
    summary: 'Branching workflows, pull requests, commit hygiene, and repository hosting.',
  },
  {
    id: 'data-structures',
    name: 'Data Structures',
    category: 'Core CS & Tools',
    proficiency: 85,
    summary: 'Arrays, linked lists, stacks, queues, trees, hash tables, and graph traversal.',
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    category: 'Core CS & Tools',
    proficiency: 86,
    summary: 'Algorithmic decomposition, complexity analysis, and systematic debugging.',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'quiz-assessment-system',
    title: 'Smart Interactive Quiz Assessment System',
    category: 'Python & Web',
    year: '2025',
    summary:
      'Desktop assessment platform built with Python Tkinter supporting timed quizzes, automated grading, and instant performance analytics.',
    description:
      'A full desktop quiz and evaluation tool engineered in Python using Tkinter. Designed for classroom assessments and self-paced practice with randomized question banks, countdown timers, instant score computation, and topic-wise accuracy summaries.',
    technologies: ['Python', 'Tkinter', 'SQLite / MySQL', 'OOP'],
    highlights: [
      'Timed assessment engine with live countdown and automatic submission handling',
      'Dynamic question randomization with per-topic accuracy breakdown',
      'Clean desktop GUI built with modular Tkinter frames and persistent result logs',
    ],
    githubUrl: 'https://github.com/binayak-datta/smart-quiz-assessment-system',
    imageUrl: '/images/project_quiz_system_1796401457235.jpg',
    imageAlt: 'Smart Interactive Quiz Assessment System Python Tkinter desktop interface',
  },
  {
    id: 'contactless-patient-monitor',
    title: 'Contactless Patient Monitoring System',
    category: 'Embedded IoT',
    year: '2025',
    summary:
      'IoT healthcare telemetry prototype powered by NodeMCU ESP8266 for non-invasive temperature and vital sign tracking.',
    description:
      'An embedded health-monitoring prototype using NodeMCU ESP8266 and contactless infrared sensing to measure patient temperature without physical contact. Streams live readings to an on-device OLED screen and remote dashboard over Wi-Fi with threshold alerts.',
    technologies: ['NodeMCU ESP8266', 'Embedded C / Arduino', 'IR Sensor', 'IoT Wi-Fi'],
    highlights: [
      'Non-contact infrared temperature acquisition over I2C bus with calibration',
      'Real-time telemetry transmission over ESP8266 Wi-Fi with threshold alerting',
      'Local OLED readout paired with lightweight remote monitoring dashboard',
    ],
    githubUrl: 'https://github.com/binayak-datta/contactless-patient-monitoring-esp8266',
    imageUrl: '/images/project_patient_monitor_1796401458800.jpg',
    imageAlt: 'Contactless Patient Monitoring System using NodeMCU ESP8266 hardware prototype',
  },
  {
    id: '2d-graphics-editor',
    title: '2D Graphics Editor',
    category: 'Systems & C',
    year: '2024',
    summary:
      'Interactive 2D drawing and geometric transformation editor written in C implementing foundational computer graphics algorithms.',
    description:
      'A lightweight 2D graphics editor developed in C that implements classic rasterization and vector manipulation algorithms from scratch. Users can draw lines, circles, polygons, apply affine transformations, and manage canvas colors directly.',
    technologies: ['C Programming', 'Graphics Algorithms', 'Data Structures', 'File I/O'],
    highlights: [
      'Custom implementations of Bresenham line and midpoint circle drawing algorithms',
      'Interactive 2D translation, scaling, and rotation transforms on geometric shapes',
      'Undo/redo command stack and canvas state persistence to binary files',
    ],
    githubUrl: 'https://github.com/binayak-datta/2d-graphics-editor-c',
    imageUrl: '/images/project_graphics_editor_1796401458025.jpg',
    imageAlt: '2D Graphics Editor written in C showing geometric wireframe canvas',
  },
  {
    id: 'subscription-expense-tracker',
    title: 'Subscription Expense Tracker',
    category: 'Python & Web',
    year: '2025',
    summary:
      'Personal finance web tool to catalog recurring subscriptions, track billing cycles, and visualize monthly spending commitments.',
    description:
      'A responsive web application designed to eliminate forgotten renewals and clarify recurring expenses. Tracks monthly and annual billing cycles, categorizes services, highlights upcoming renewal dates, and computes projected yearly spend.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    highlights: [
      'Normalized tracking of monthly and annual billing cycles with auto-calculated totals',
      'Category-level spending breakdown and upcoming renewal schedule alerts',
      'Clean responsive layout optimized for desktop and mobile budgeting workflows',
    ],
    githubUrl: 'https://github.com/binayak-datta/subscription-expense-tracker',
    imageUrl: '/images/project_expense_tracker_1796401458687.jpg',
    imageAlt: 'Subscription Expense Tracker web interface showing recurring spend analytics',
  },
];

export const CONTACT_INFO: ContactLinks = {
  email: 'binayak.datta.cse@example.com',
  github: 'https://github.com/binayak-datta',
  githubHandle: 'github.com/binayak-datta',
  linkedin: 'https://linkedin.com/in/binayak-datta',
  linkedinHandle: 'linkedin.com/in/binayak-datta',
  location: 'India',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
] as const;
