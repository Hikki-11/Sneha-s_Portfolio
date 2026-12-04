export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  category: 'AI & ML' | 'IoT & Embedded' | 'Full-Stack & Java';
  status: 'Completed' | 'Ongoing';
  technologies: string[];
  summary: string;
  highlights: string[];
  image?: string;
  customVisual?: 'fruit-store' | 'digital-smell';
  githubUrl: string | null; // Editable placeholder: add actual repository URL when ready
  githubPlaceholderLabel: string;
  liveDemoUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  category: 'Hackathon' | 'Competition' | 'Presentation' | 'Workshop';
  organization: string;
  durationOrFormat: string;
  bullets: string[];
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  iconName:
    | 'code'
    | 'layout'
    | 'database'
    | 'brain'
    | 'cloud'
    | 'cpu'
    | 'wrench'
    | 'layers';
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  imageUrl: string | null; // Replace with actual certificate image path when ready
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface FutureExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
}

/**
 * Editable profile configuration.
 * Replace placeholder values (portraitUrl, githubUrl, linkedinUrl, phone)
 * with your final assets and links anytime.
 */
export const PROFILE = {
  name: 'Sneha R',
  displayNameUpper: 'SNEHA R',
  professionalTitle: 'Full Stack Developer | AI & ML Enthusiast',
  introTagline: 'A SOFTWARE DEVELOPER WHO BUILDS INTELLIGENT SOLUTIONS.',
  introSupporting:
    'Exploring the intersection of Software Development, Artificial Intelligence, Machine Learning and IoT.',
  introGreeting: "Hey, I'm Sneha. Welcome to my world.",
  homeIntroduction:
    'I am an aspiring Software Developer focused on Full Stack Development and Artificial Intelligence & Machine Learning. I enjoy designing and building dynamic web applications, developing intelligent solutions, and exploring emerging technologies. Passionate about innovation and problem-solving, I strive to transform creative ideas into scalable, efficient applications that address real-world challenges.',
  location: 'Madurai, Tamil Nadu, India',
  email: 'snehar5310@gmail.com',
  // Editable phone placeholder (can also be edited inline on the Contact page for preview)
  phonePlaceholder: '+91 [Add Phone Number]',
  // Replaceable portrait URL: set to e.g. '/portrait.jpg' after placing your photo in /public
  portraitUrl: null as string | null,
  // Editable social links: replace null with your actual profile URLs
  githubUrl: null as string | null,
  linkedinUrl: null as string | null,
  resumePath: '/SNEHA_RESUME.pdf',
  resumeFileName: 'SNEHA_RESUME.pdf',
};

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am a Computer Science and Engineering student at PSNA College of Engineering and Technology, interested in software engineering, AI/ML, IoT and full-stack development.',
    'I have worked on projects involving Java backend development, responsive frontend applications, sensor-based monitoring systems and machine learning applications.',
    'I enjoy learning new technologies, participating in hackathons, collaborating on technical projects and developing solutions to real-world challenges.',
  ],
  education: {
    institution: 'PSNA College of Engineering and Technology, Dindigul',
    degree: 'B.E. Computer Science and Engineering',
    period: '2024–2028',
    cgpa: '8.72',
  },
  pillars: [
    {
      index: '01',
      title: 'Professional Interests',
      description:
        'Focused on software engineering, Java backend systems, responsive web interfaces, IoT sensor ecosystems, and applied machine learning built for practical real-world environments.',
    },
    {
      index: '02',
      title: 'Technical Journey',
      description:
        'Progressed from core programming in C, C++, Python, and Java into full-stack web applications, ESP32 hardware monitoring prototypes, computer vision models, and national-level hackathon builds.',
    },
    {
      index: '03',
      title: 'Learning Approach',
      description:
        'Learn by building end-to-end systems—combining structured coursework, hands-on workshops in IoT and cloud data warehousing, consistent LeetCode practice, and collaborative engineering challenges.',
    },
    {
      index: '04',
      title: 'Career Interests',
      description:
        'Interested in software development, backend and full-stack engineering, AI/ML engineering, and intelligent IoT systems where clean architecture meets measurable real-world impact.',
    },
  ],
};

export const VERIFIED_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'hackxtreme-26',
    title: "HACKXTREME'26",
    category: 'Hackathon',
    organization: 'K. Ramakrishnan College of Engineering, Trichy',
    durationOrFormat: '24-Hour National-Level Hackathon',
    bullets: [
      'Developed an AI-powered Digital Twin model.',
      'Simulated urban infrastructure using IoT data.',
      'Worked on traffic congestion, energy demand and pollution prediction.',
      'Recognized by Media Wave for technical performance.',
      'Shortlisted for an internship opportunity.',
    ],
  },
  {
    id: 'sih',
    title: 'Smart India Hackathon (SIH)',
    category: 'Competition',
    organization: 'National Innovation Initiative',
    durationOrFormat: 'Hackathon Participation',
    bullets: [
      'Conceptualized a Disaster Response Drone.',
      'Focused on improving emergency response and situational awareness.',
    ],
  },
  {
    id: 'msme',
    title: 'MSME',
    category: 'Presentation',
    organization: 'MSME Technical Idea Presentation',
    durationOrFormat: 'Industrial Safety & Predictive Maintenance',
    bullets: [
      'Presented Micro Failure Whisperer and Digital Smell as solutions for industrial safety and predictive maintenance.',
    ],
  },
  {
    id: 'snowflake-workshop',
    title: 'Snowflake Workshop',
    category: 'Workshop',
    organization: 'Cloud Data Warehousing Program',
    durationOrFormat: 'One-Week Hands-On Workshop',
    bullets: [
      'One-week hands-on workshop.',
      'Learned Snowflake fundamentals and cloud data warehousing.',
    ],
  },
  {
    id: 'iot-workshop',
    title: 'IoT Workshop',
    category: 'Workshop',
    organization: 'Embedded Systems & Hardware Track',
    durationOrFormat: 'One-Month Workshop',
    bullets: [
      'One-month workshop.',
      'Learned sensor integration, embedded systems and real-time data monitoring.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'digital-ai-twin',
    slug: 'digital-ai-twin',
    index: '01',
    name: 'DIGITAL AI TWIN',
    subtitle: 'Virtual Urban Infrastructure & Sensor Simulation Platform',
    category: 'AI & ML',
    status: 'Completed',
    technologies: ['IoT', 'Python', 'AI/ML'],
    summary:
      'A digital twin platform that models physical systems using real-time IoT sensor streams and prediction engines for traffic, energy demand, and environmental monitoring.',
    highlights: [
      'Built a digital twin platform that simulates physical systems using real-time IoT sensor data.',
      'Integrated prediction engines for traffic, energy consumption and environmental monitoring.',
      'Enabled data-driven analysis and intelligent decision support through virtual system modelling.',
    ],
    image: '/src/assets/images/project_digital_twin_1796291265088.jpg',
    githubUrl: null,
    githubPlaceholderLabel: 'Add Digital AI Twin GitHub URL in portfolioData.ts',
    featured: true,
  },
  {
    id: 'saferoad-ai',
    slug: 'saferoad-ai',
    index: '02',
    name: 'SAFEROAD AI',
    subtitle: 'Deep Learning Pothole Detection & Road Safety Assessment',
    category: 'AI & ML',
    status: 'Completed',
    technologies: [
      'Python',
      'TensorFlow',
      'MobileNetV2',
      'Deep Learning',
      'Computer Vision',
      'Streamlit',
    ],
    summary:
      'An AI-based pothole detection and visual severity analysis application powered by MobileNetV2 transfer learning and deployed live on Streamlit.',
    highlights: [
      'Developed an AI-based pothole detection system.',
      'Used transfer learning with MobileNetV2.',
      'Classifies road images into Normal and Pothole categories.',
      'Performs visual severity analysis.',
      'Estimates road-user risk levels.',
      'Generates safety recommendations.',
      'Deployed the application using Streamlit.',
    ],
    image: '/src/assets/images/project_saferoad_ai_1796291269964.jpg',
    githubUrl: null,
    githubPlaceholderLabel: 'Add SafeRoad AI GitHub URL in portfolioData.ts',
    liveDemoUrl: 'https://saferoad-ai-9kbm8x2egfncby2eym4a8j.streamlit.app/',
    featured: true,
  },
  {
    id: 'smart-energy-meter',
    slug: 'smart-energy-meter',
    index: '03',
    name: 'SMART ENERGY METER',
    subtitle: 'ESP32 Real-Time Power & Energy Telemetry Prototype',
    category: 'IoT & Embedded',
    status: 'Completed',
    technologies: ['ESP32', 'LCD', 'Embedded Systems', 'IoT'],
    summary:
      'A real-time energy monitoring system built with ESP32, LCD display, and potentiometer to calculate Current, Power, and Energy Consumption aligned with SDG 7.',
    highlights: [
      'Developed a real-time energy monitoring system using ESP32, LCD display and potentiometer.',
      'Simulated live current measurement.',
      'Calculated and displayed Current (A), Power (W) and Energy Consumption (kWh).',
      'Demonstrated smart metering concepts aligned with SDG 7 – Affordable and Clean Energy.',
    ],
    image: '/src/assets/images/project_smart_energy_1796291265521.jpg',
    githubUrl: null,
    githubPlaceholderLabel: 'Add Smart Energy Meter GitHub URL in portfolioData.ts',
    featured: true,
  },
  {
    id: 'cosmo-ai-chatbot',
    slug: 'cosmo-ai-chatbot-assistant',
    index: '04',
    name: 'COSMO – AI CHATBOT ASSISTANT',
    subtitle: 'Full-Stack Real-Time Messaging & Conversational Interface',
    category: 'Full-Stack & Java',
    status: 'Completed',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'REST API'],
    summary:
      'A full-stack conversational web assistant featuring real-time messaging, REST API response generation, and MongoDB persistence.',
    highlights: [
      'Developed a full-stack chatbot with real-time messaging.',
      'Integrated REST APIs for dynamic response generation.',
      'Used MongoDB to manage chat data and user information.',
      'Developed a responsive and interactive frontend.',
    ],
    image: '/src/assets/images/project_cosmo_chatbot_1796291266703.jpg',
    githubUrl: null,
    githubPlaceholderLabel: 'Add Cosmo Chatbot GitHub URL in portfolioData.ts',
  },
  {
    id: 'hospital-management-system',
    slug: 'hospital-management-system',
    index: '05',
    name: 'HOSPITAL MANAGEMENT SYSTEM',
    subtitle: 'Java & MongoDB Clinical Records and Billing Application',
    category: 'Full-Stack & Java',
    status: 'Completed',
    technologies: ['Java', 'JDBC', 'MongoDB'],
    summary:
      'A structured Java application built with OOP architecture and exception handling to manage patient, doctor, appointment, and billing workflows.',
    highlights: [
      'Developed a Java-based hospital management application.',
      'Managed patient, doctor, appointment and billing information.',
      'Implemented CRUD operations.',
      'Applied OOP concepts and exception handling.',
    ],
    image: '/src/assets/images/project_hospital_system_1796291267965.jpg',
    githubUrl: null,
    githubPlaceholderLabel: 'Add Hospital Management System GitHub URL in portfolioData.ts',
  },
  {
    id: 'fruit-store-website',
    slug: 'fruit-store-website',
    index: '06',
    name: 'FRUIT STORE WEBSITE',
    subtitle: 'Responsive E-Commerce Storefront Interface',
    category: 'Full-Stack & Java',
    status: 'Completed',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
    summary:
      'A mobile-friendly responsive e-commerce frontend built with clean grid architecture and interactive web components, published on GitHub.',
    highlights: [
      'Developed a responsive e-commerce frontend.',
      'Built mobile-friendly layouts.',
      'Added interactive web components.',
      'Published the project on GitHub.',
    ],
    customVisual: 'fruit-store',
    githubUrl: null,
    githubPlaceholderLabel: 'Add Fruit Store Website GitHub URL in portfolioData.ts',
  },
  {
    id: 'micro-failure-whisperer',
    slug: 'micro-failure-whisperer',
    index: '07',
    name: 'MICRO FAILURE WHISPERER',
    subtitle: 'Predictive Maintenance & Vibration Anomaly Diagnostics',
    category: 'AI & ML',
    status: 'Ongoing',
    technologies: ['Python', 'Machine Learning', 'Predictive Maintenance'],
    summary:
      'An ongoing industrial diagnostics system designed to detect micro-level equipment anomalies from vibration and sensor streams before breakdowns occur.',
    highlights: [
      'Developing an industrial machine diagnosis system.',
      'Detects micro-level failures using sensor and vibration data.',
      'Applies anomaly detection and predictive maintenance.',
      'Aims to identify faults before equipment breakdowns.',
    ],
    image: '/src/assets/images/project_micro_failure_1796291268439.jpg',
    githubUrl: null,
    githubPlaceholderLabel: 'Add Micro Failure Whisperer GitHub URL in portfolioData.ts',
  },
  {
    id: 'digital-smell',
    slug: 'digital-smell',
    index: '08',
    name: 'DIGITAL SMELL',
    subtitle: 'High-Sensitivity Gas Leakage Detection with Embedded AI',
    category: 'IoT & Embedded',
    status: 'Ongoing',
    technologies: ['IoT', 'Gas Sensors', 'Embedded AI'],
    summary:
      'An ongoing safety-critical embedded AI system pairing high-sensitivity gas sensors with real-time anomaly detection to flag minute gas leakages.',
    highlights: [
      'Designing a system to detect minute gas leakages.',
      'Uses high-sensitivity gas sensors and embedded AI models.',
      'Implements real-time alerting and anomaly detection for safety-critical environments.',
    ],
    customVisual: 'digital-smell',
    githubUrl: null,
    githubPlaceholderLabel: 'Add Digital Smell GitHub URL in portfolioData.ts',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    index: '01',
    title: 'Programming Languages',
    iconName: 'code',
    skills: ['Java', 'Python', 'C', 'C++'],
  },
  {
    id: 'frontend-web',
    index: '02',
    title: 'Frontend and Web Technologies',
    iconName: 'layout',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
  },
  {
    id: 'backend-databases',
    index: '03',
    title: 'Backend and Databases',
    iconName: 'database',
    skills: [
      'Core Java',
      'Spring Boot',
      'MongoDB',
      'MySQL',
      'CRUD Operations',
      'JDBC',
    ],
  },
  {
    id: 'ai-ml',
    index: '04',
    title: 'AI and Machine Learning',
    iconName: 'brain',
    skills: [
      'Machine Learning Fundamentals',
      'Anomaly Detection',
      'Predictive Maintenance',
      'Deep Learning',
      'Computer Vision',
    ],
  },
  {
    id: 'cloud-data',
    index: '05',
    title: 'Cloud and Data',
    iconName: 'cloud',
    skills: ['Snowflake'],
  },
  {
    id: 'iot-embedded',
    index: '06',
    title: 'IoT and Embedded Systems',
    iconName: 'cpu',
    skills: [
      'ESP32',
      'Sensor Integration',
      'Embedded AI',
      'Gas Sensors',
      'Vibration Sensors',
    ],
  },
  {
    id: 'tools-platforms',
    index: '07',
    title: 'Tools and Platforms',
    iconName: 'wrench',
    skills: ['VS Code', 'IntelliJ IDEA', 'Eclipse', 'Git', 'GitHub'],
  },
  {
    id: 'core-concepts',
    index: '08',
    title: 'Core Concepts',
    iconName: 'layers',
    skills: [
      'Object-Oriented Programming',
      'Data Structures and Algorithms',
      'DOM Manipulation',
      'Responsive Web Design',
      'Anomaly Detection',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'media-wave',
    index: '01',
    title: "Media Wave Recognition at HACKXTREME'26",
    description:
      "Recognized by Media Wave at HACKXTREME'26 for technical performance and shortlisted for an internship opportunity.",
  },
  {
    id: 'leetcode',
    index: '02',
    title: 'Consistent Algorithmic Problem Solving',
    description:
      'Consistently solving LeetCode problems to improve algorithmic thinking.',
  },
  {
    id: 'ieee',
    index: '03',
    title: 'IEEE Association Membership',
    description: 'Active member of IEEE Association.',
  },
  {
    id: 'ideathons',
    index: '04',
    title: 'Ideathons & Collaborative Builds',
    description:
      'Participated in ideathons and team-based technical projects.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-genai',
    title: 'AWS Certification – Gen AI',
    issuer: 'Amazon Web Services',
    focus: 'Generative Artificial Intelligence',
    imageUrl: null,
  },
  {
    id: 'mongodb',
    title: 'MongoDB Certification',
    issuer: 'MongoDB',
    focus: 'NoSQL Database Architecture & Operations',
    imageUrl: null,
  },
  {
    id: 'cisco-iot',
    title: 'IoT – Cisco',
    issuer: 'Cisco',
    focus: 'Internet of Things & Connected Systems',
    imageUrl: null,
  },
  {
    id: 'csc-languages',
    title: 'Python, C and C++ – CSC Institution',
    issuer: 'CSC Institution',
    focus: 'Core Programming Foundations',
    imageUrl: null,
  },
  {
    id: 'oracle-java-dbms',
    title: 'Oracle Certification – Java and DBMS',
    issuer: 'Oracle',
    focus: 'Java Development & Database Management Systems',
    imageUrl: null,
  },
];

export const NAVIGATION_ITEMS = [
  { label: 'Home', path: '/', sectionId: 'home' },
  { label: 'About', path: '/about', sectionId: 'about' },
  { label: 'Experience', path: '/experience', sectionId: 'experience' },
  { label: 'Projects', path: '/projects', sectionId: 'projects' },
  { label: 'Skills', path: '/skills', sectionId: 'skills' },
  { label: 'Achievements', path: '/achievements', sectionId: 'achievements' },
  { label: 'Contact', path: '/contact', sectionId: 'contact' },
] as const;

export type SectionId = (typeof NAVIGATION_ITEMS)[number]['sectionId'];
