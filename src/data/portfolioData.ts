import thumbDigitalTwin from '../assets/images/thumb_digital_twin_1796360416574.jpg';
import thumbSaferoadAi from '../assets/images/thumb_saferoad_ai_1796360418139.jpg';
import thumbSmartEnergy from '../assets/images/thumb_smart_energy_1796360420423.jpg';
import thumbCosmoChatbot from '../assets/images/thumb_cosmo_chatbot_1796360420097.jpg';
import thumbHospitalSystem from '../assets/images/thumb_hospital_system_1796360421107.jpg';
import thumbFruitStore from '../assets/images/thumb_fruit_store_1796360421365.jpg';
import thumbMicroFailure from '../assets/images/thumb_micro_failure_1796360421480.jpg';
import thumbInvpredictErp from '../assets/images/thumb_invpredict_erp_1796360422437.jpg';
import thumbCourseRegistration from '../assets/images/thumb_course_registration_1796360422463.jpg';

export type ArchitectureNodeIcon =
  | 'cpu'
  | 'monitor'
  | 'brain'
  | 'sparkles'
  | 'dashboard'
  | 'camera'
  | 'sliders'
  | 'activity'
  | 'radio'
  | 'server'
  | 'database'
  | 'code'
  | 'globe'
  | 'layout'
  | 'flame';

export interface ArchitectureNode {
  label: string;
  layer: string;
  icon: ArchitectureNodeIcon;
  edgeToNext?: string;
}

export interface ProjectArchitecture {
  title: string;
  caption: string;
  statusText: string;
  nodes: ArchitectureNode[];
}

export interface TrainedModelSpec {
  name: string;
  purpose: string;
  dataset: string;
  framework: string;
  deployment: string;
}

export interface RolePermissionSpec {
  role: string;
  badge: string;
  description: string;
}

export interface CoreModuleSpec {
  code: string;
  title: string;
  bullets: string[];
}

export interface AdvancedIntegrationSpec {
  title: string;
  badge: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  category: 'AI & ML' | 'IoT & Embedded' | 'Full-Stack & Java';
  domainLabel?: string;
  status: 'Completed' | 'Ongoing';
  statusLabel?: string;
  metaSuffix?: string;
  badgeLabel?: string;
  technologies: string[];
  summary: string;
  projectOverview?: string;
  highlights: string[];
  architecture: ProjectArchitecture;
  trainedModels?: TrainedModelSpec[];
  keyFeatures: string[];
  problemStatement?: string;
  solutionArchitecture?: string;
  rbacBadge?: string;
  rbacRoles?: RolePermissionSpec[];
  coreModules?: CoreModuleSpec[];
  advancedIntegrations?: AdvancedIntegrationSpec[];
  technicalLimitations?: string[];
  outcomes: string[];
  image?: string;
  customVisual?: 'fruit-store' | 'invpredict';
  githubUrl: string | null; // Editable placeholder: add actual repository URL when ready
  githubPlaceholderLabel: string;
  hideGithubButton?: boolean;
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
  pdfUrl?: string | null; // Static PDF certificate path in /public
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  description: string;
  imageUrl?: string | null;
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
  // Contact phone number
  phonePlaceholder: '+91 6381315310',
  // Permanent portrait photo path in /public
  portraitUrl:
    '/assets/aistudio/Gemini_Generated_Image_6wwwn86wwwn86www__1__27e09486.png' as
      | string
      | null,
  // Social profile URLs
  githubUrl: 'https://github.com/sneha-cosmo' as string | null,
  linkedinUrl: 'https://www.linkedin.com/in/sneha-r-tech' as string | null,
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
    name: 'Digital AI Twin & Smart Infrastructure',
    subtitle:
      'IoT-Driven Urban Infrastructure Simulator for Traffic, Energy & Pollution Forecasting',
    category: 'AI & ML',
    domainLabel: 'IoT & Embedded AI',
    status: 'Completed',
    badgeLabel: 'Award Winner',
    technologies: [
      'IoT',
      'Python',
      'ESP32',
      'AI/ML',
      'LCD Telemetry',
      'Digital Twin',
      'SDG 7 Analytics',
    ],
    summary:
      'Modern urban municipalities lack real-time digital replicas that synthesize energy consumption, vehicular congestion, and ambient pollution to proactively allocate city power grids and emergency services.',
    highlights: [
      'Integrated Smart Energy Meter measuring current, voltage, active power, and kWh.',
      'Real-time simulation of traffic congestion patterns and urban pollution spikes.',
      'LCD physical output display paired with web-based 3D digital twin mirror.',
      'Energy usage trajectory projection mapped to UN Sustainable Development Goal 7.',
    ],
    architecture: {
      title: 'Digital Twin Hardware-to-Cloud Mirror Architecture',
      caption: 'Sub-second End-to-End Latency Pipeline',
      statusText: 'Real-time Sensor Stream Validated',
      nodes: [
        {
          label: 'ESP32 Sensor Matrix (Current, Gas, Traffic)',
          layer: 'HARDWARE',
          icon: 'cpu',
          edgeToNext: 'I2C / SPI Local Bus',
        },
        {
          label: 'Local LCD Real-Time Display',
          layer: 'UI',
          icon: 'monitor',
          edgeToNext: 'Wi-Fi / Telemetry Stream',
        },
        {
          label: 'Python Digital Twin State Machine',
          layer: 'AI',
          icon: 'brain',
          edgeToNext: 'Simulated Load Inputs',
        },
        {
          label: 'Predictive Energy Demand Model',
          layer: 'AI',
          icon: 'sparkles',
          edgeToNext: 'Grid Optimization Signals',
        },
        {
          label: 'Urban Analytics Command Center',
          layer: 'UI',
          icon: 'dashboard',
        },
      ],
    },
    keyFeatures: [
      'Integrated Smart Energy Meter measuring current, voltage, active power, and kWh',
      'Real-time simulation of traffic congestion patterns and urban pollution spikes',
      'LCD physical output display paired with web-based 3D digital twin mirror',
      'Energy usage trajectory projection mapped to UN Sustainable Development Goal 7',
    ],
    problemStatement:
      'Modern urban municipalities lack real-time digital replicas that synthesize energy consumption, vehicular congestion, and ambient pollution to proactively allocate city power grids and emergency services.',
    solutionArchitecture:
      'Constructed an AI-powered Digital Twin model using ESP32 sensor hardware and Python analytics to mirror real-time city infrastructure parameters, simulating traffic flow density, energy load surges, and air quality indexes.',
    outcomes: [
      "Shortlisted for Internship opportunity & Recognized by Media Wave at HACKXTREME'26 (24-Hour National Hackathon)",
      'Demonstrated 18% potential energy savings through dynamic city grid load balancing',
    ],
    image: thumbDigitalTwin,
    githubUrl: null,
    githubPlaceholderLabel: 'Add Digital AI Twin GitHub URL in portfolioData.ts',
    hideGithubButton: true,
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
    architecture: {
      title: 'MobileNetV2 Computer Vision Inference Architecture',
      caption: 'End-to-End Image Classification & Risk Scoring Pipeline',
      statusText: 'Live Streamlit Deployment Active',
      nodes: [
        {
          label: 'Road Image Upload Interface',
          layer: 'UI',
          icon: 'camera',
          edgeToNext: 'RGB Image Payload',
        },
        {
          label: 'TensorFlow Image Preprocessing',
          layer: 'AI',
          icon: 'sliders',
          edgeToNext: 'Normalized 224x224 Tensor',
        },
        {
          label: 'MobileNetV2 Transfer Learning Model',
          layer: 'AI',
          icon: 'brain',
          edgeToNext: 'Normal / Pothole Scores',
        },
        {
          label: 'Visual Severity & Risk Estimator',
          layer: 'AI',
          icon: 'activity',
          edgeToNext: 'Safety Advisory Payload',
        },
        {
          label: 'Streamlit Road Safety Dashboard',
          layer: 'UI',
          icon: 'monitor',
        },
      ],
    },
    keyFeatures: [
      'Binary road surface classification separating Normal roads from Pothole hazards',
      'Transfer learning pipeline built on lightweight MobileNetV2 and TensorFlow',
      'Visual severity analysis paired with structured road-user risk estimation',
      'Automated safety recommendations served through an interactive Streamlit web app',
    ],
    problemStatement:
      'Manual road surface inspection is slow and inconsistent, leaving hazardous potholes unassessed and increasing risk for commuters and municipal maintenance teams.',
    solutionArchitecture:
      'Engineered a deep learning computer vision pipeline using MobileNetV2 transfer learning in TensorFlow to classify road images, analyze visual damage severity, estimate road-user risk levels, and deliver actionable safety recommendations via Streamlit.',
    outcomes: [
      'Successfully deployed as a publicly accessible live Streamlit web application',
      'Provides instant automated pothole classification, severity estimation, and road-user safety guidance',
    ],
    image: thumbSaferoadAi,
    githubUrl: 'https://github.com/sneha-cosmo/SafeRoad-AI',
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
    architecture: {
      title: 'ESP32 Embedded Smart Metering Architecture',
      caption: 'Continuous Real-Time Sensor Sampling Loop',
      statusText: 'Hardware Telemetry Prototype Verified',
      nodes: [
        {
          label: 'Potentiometer Load Simulator',
          layer: 'HARDWARE',
          icon: 'sliders',
          edgeToNext: 'Analog Current Signal',
        },
        {
          label: 'ESP32 ADC Acquisition Unit',
          layer: 'HARDWARE',
          icon: 'cpu',
          edgeToNext: 'Sampled Current Stream',
        },
        {
          label: 'Power & kWh Telemetry Engine',
          layer: 'EMBEDDED',
          icon: 'activity',
          edgeToNext: 'I2C Display Bus',
        },
        {
          label: 'Local LCD Real-Time Readout',
          layer: 'UI',
          icon: 'monitor',
          edgeToNext: 'SDG 7 Energy Metrics',
        },
        {
          label: 'Clean Energy Usage Insights',
          layer: 'ANALYTICS',
          icon: 'dashboard',
        },
      ],
    },
    keyFeatures: [
      'Simulated live current sensing driven by an ESP32 microcontroller and potentiometer',
      'Real-time computation of Current (A), Power (W), and cumulative Energy Consumption (kWh)',
      'Direct physical output to an integrated LCD readout for immediate load visibility',
      'Demonstrates practical smart metering aligned with UN SDG 7 – Affordable and Clean Energy',
    ],
    problemStatement:
      'Conventional electricity meters offer delayed, opaque billing feedback, making it difficult for households and small facilities to track live power draw and manage consumption efficiently.',
    solutionArchitecture:
      'Built an embedded ESP32 metering prototype that reads simulated current inputs through analog channels, computes active power and kWh accumulation in real time, and renders transparent consumption telemetry on an LCD display.',
    outcomes: [
      'Foundation hardware layer used in the Digital AI Twin hackathon project',
      'Delivered a working hardware prototype demonstrating live Current, Power, and kWh calculation',
      'Showcased accessible IoT metering principles aligned with SDG 7 – Affordable and Clean Energy',
    ],
    image: thumbSmartEnergy,
    githubUrl: null,
    githubPlaceholderLabel: 'Add Smart Energy Meter GitHub URL in portfolioData.ts',
    hideGithubButton: true,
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
    architecture: {
      title: 'Full-Stack Conversational REST & Persistence Architecture',
      caption: 'Asynchronous Request-Response Messaging Pipeline',
      statusText: 'MongoDB Chat Persistence Active',
      nodes: [
        {
          label: 'Responsive HTML / CSS / JS Chat UI',
          layer: 'UI',
          icon: 'monitor',
          edgeToNext: 'JSON Prompt Request',
        },
        {
          label: 'REST API Messaging Controller',
          layer: 'BACKEND',
          icon: 'server',
          edgeToNext: 'Dynamic Query Dispatch',
        },
        {
          label: 'Conversational Response Generator',
          layer: 'AI',
          icon: 'brain',
          edgeToNext: 'Structured Reply & Meta',
        },
        {
          label: 'MongoDB Chat & User Database',
          layer: 'DATABASE',
          icon: 'database',
          edgeToNext: 'Session History Sync',
        },
        {
          label: 'Live Interactive Message Stream',
          layer: 'UI',
          icon: 'dashboard',
        },
      ],
    },
    keyFeatures: [
      'Real-time interactive chat experience built with responsive HTML, CSS, and JavaScript',
      'REST API integration enabling dynamic conversational response generation',
      'MongoDB document storage for managing user information and chat history',
      'Clean, mobile-friendly frontend layout tailored for continuous messaging sessions',
    ],
    problemStatement:
      'Static web forms and disconnected support widgets fail to provide fluid, stateful conversations or preserve user context across interactions.',
    solutionArchitecture:
      'Developed a full-stack web chatbot connecting a responsive JavaScript frontend to REST API endpoints for dynamic reply generation, backed by MongoDB collections to persist chat threads and user records.',
    outcomes: [
      'Delivered an end-to-end conversational web application combining frontend UI, REST APIs, and NoSQL storage',
      'Established clean separation between messaging UI, API response orchestration, and MongoDB persistence',
    ],
    image: thumbCosmoChatbot,
    githubUrl: 'https://github.com/sneha-cosmo/CosmoAI-ChatBot',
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
    architecture: {
      title: 'Java OOP Clinical Records & Billing Architecture',
      caption: 'Structured CRUD & Exception-Handled Application Flow',
      statusText: 'Core Clinical Modules Validated',
      nodes: [
        {
          label: 'Hospital Operations Input Console',
          layer: 'UI',
          icon: 'monitor',
          edgeToNext: 'Validated Entity Actions',
        },
        {
          label: 'Java OOP Domain & Service Layer',
          layer: 'BACKEND',
          icon: 'code',
          edgeToNext: 'Exception-Safe CRUD',
        },
        {
          label: 'JDBC Database Connectivity Layer',
          layer: 'BACKEND',
          icon: 'server',
          edgeToNext: 'Query & Record Sync',
        },
        {
          label: 'MongoDB Clinical Records Store',
          layer: 'DATABASE',
          icon: 'database',
          edgeToNext: 'Patient & Billing Data',
        },
        {
          label: 'Appointments & Billing Summary',
          layer: 'UI',
          icon: 'dashboard',
        },
      ],
    },
    keyFeatures: [
      'Dedicated modules for patient registration, doctor directory, appointments, and billing',
      'Complete Create, Read, Update, and Delete (CRUD) workflow implementation',
      'Clean Object-Oriented Programming (OOP) class hierarchy for maintainable domain logic',
      'Defensive exception handling safeguarding database operations and user inputs',
    ],
    problemStatement:
      'Managing patient profiles, doctor schedules, appointments, and billing manually introduces record inconsistencies, lookup delays, and administrative overhead.',
    solutionArchitecture:
      'Architected a modular Java application applying core OOP principles and structured exception handling, connecting operational CRUD workflows to persistent clinical records via JDBC and MongoDB.',
    outcomes: [
      'Unified patient, doctor, appointment, and billing management within one structured Java application',
      'Strengthened backend software design patterns through OOP modeling and reliable CRUD operations',
    ],
    image: thumbHospitalSystem,
    githubUrl: 'https://github.com/sneha-cosmo/HospitalManagementSystem',
    githubPlaceholderLabel:
      'Add Hospital Management System GitHub URL in portfolioData.ts',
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
    architecture: {
      title: 'Responsive Frontend Storefront Architecture',
      caption: 'Mobile-First Grid & Interactive DOM Pipeline',
      statusText: 'Published on GitHub',
      nodes: [
        {
          label: 'HTML5 Semantic Storefront Structure',
          layer: 'UI',
          icon: 'globe',
          edgeToNext: 'Bootstrap 5 Grid System',
        },
        {
          label: 'CSS3 Responsive Layout & Styling',
          layer: 'UI',
          icon: 'layout',
          edgeToNext: 'DOM Event Bindings',
        },
        {
          label: 'JavaScript Interactive Components',
          layer: 'FRONTEND',
          icon: 'code',
          edgeToNext: 'Live UI State Updates',
        },
        {
          label: 'Mobile-Friendly Product Showcase',
          layer: 'UI',
          icon: 'monitor',
        },
      ],
    },
    keyFeatures: [
      'Responsive e-commerce storefront designed for desktop, tablet, and mobile viewports',
      'Structured Bootstrap 5 grid system ensuring clean visual alignment across screen sizes',
      'Interactive JavaScript web components enhancing product browsing and engagement',
      'Clean, version-controlled frontend codebase published directly on GitHub',
    ],
    problemStatement:
      'Local retail storefronts often rely on non-responsive pages that break on mobile devices and lack clean, accessible product navigation.',
    solutionArchitecture:
      'Built a lightweight, mobile-first e-commerce frontend using semantic HTML5, custom CSS3 styling, Bootstrap 5 responsive grids, and interactive JavaScript components.',
    outcomes: [
      'Delivered a polished, mobile-friendly e-commerce interface across standard viewport breakpoints',
      'Published clean frontend source code publicly on GitHub for versioned collaboration',
    ],
    image: thumbFruitStore,
    customVisual: 'fruit-store',
    githubUrl: 'https://github.com/sneha-cosmo/fruit-store-website',
    githubPlaceholderLabel:
      'Add Fruit Store Website GitHub URL in portfolioData.ts',
  },
  {
    id: 'micro-failure-whisperer',
    slug: 'micro-failure-whisperer',
    index: '07',
    name: 'Micro Failure Whisperer',
    subtitle: 'AI-Powered Predictive Maintenance using Multi-Sensor Deep Learning',
    category: 'AI & ML',
    domainLabel: 'AI & Deep Learning',
    status: 'Completed',
    technologies: [
      'Python',
      'TensorFlow',
      'Keras',
      'TensorFlow Lite',
      'NumPy',
      'Pandas',
      'OpenCV',
      'ESP32',
      'Raspberry Pi',
      'Deep Learning',
      'Autoencoder',
      '1D CNN',
      'Signal Processing',
      'Industrial IoT',
      'Predictive Maintenance',
      'Machine Condition Monitoring',
      'Edge AI',
    ],
    summary:
      'Micro Failure Whisperer is an AI-powered predictive maintenance system that detects early mechanical failures using vibration, machine sound, and temperature monitoring. The system applies deep learning models to identify anomalies before catastrophic machine failures occur, enabling proactive maintenance and reducing industrial downtime.',
    highlights: [
      'Developed and trained Autoencoder and 1D CNN deep learning models for industrial anomaly detection.',
      'Built a complete multi-sensor predictive maintenance pipeline combining vibration, machine sound, and temperature monitoring.',
      'Converted trained models to TensorFlow Lite for lightweight edge deployment on ESP32 and Raspberry Pi.',
      'Presented the completed project at the MSME Technical Idea Presentation as an Industry 4.0 AI solution.',
    ],
    architecture: {
      title: 'Multi-Sensor Deep Learning Predictive Maintenance Architecture',
      caption: 'TensorFlow Lite Edge AI Inference & Sensor Fusion Pipeline',
      statusText: 'Completed · CWRU & SUBF Models Validated',
      nodes: [
        {
          label: 'Industrial Machine',
          layer: 'HARDWARE',
          icon: 'cpu',
          edgeToNext: 'Multi-Sensor Capture',
        },
        {
          label: 'Vibration Sensor, Microphone & Temperature Sensor',
          layer: 'HARDWARE',
          icon: 'radio',
          edgeToNext: 'Raw Sensor Streams',
        },
        {
          label: 'Signal Preprocessing',
          layer: 'DATA',
          icon: 'sliders',
          edgeToNext: 'Filtered Signals',
        },
        {
          label: 'Feature Extraction',
          layer: 'DATA',
          icon: 'activity',
          edgeToNext: 'Vibration & Audio Features',
        },
        {
          label: 'Autoencoder (Vibration)',
          layer: 'AI',
          icon: 'brain',
          edgeToNext: 'Vibration Anomaly Score',
        },
        {
          label: '1D CNN (Machine Sound)',
          layer: 'AI',
          icon: 'brain',
          edgeToNext: 'Acoustic Anomaly Score',
        },
        {
          label: 'Temperature Monitoring',
          layer: 'HARDWARE',
          icon: 'flame',
          edgeToNext: 'Thermal Assessment',
        },
        {
          label: 'Sensor Fusion',
          layer: 'AI',
          icon: 'sparkles',
          edgeToNext: 'Fused Health Index',
        },
        {
          label: 'Machine Health Prediction',
          layer: 'AI',
          icon: 'activity',
          edgeToNext: 'Real-Time State Output',
        },
        {
          label: 'Normal · Warning · Failure',
          layer: 'UI',
          icon: 'dashboard',
        },
      ],
    },
    trainedModels: [
      {
        name: 'Autoencoder',
        purpose: 'Vibration Anomaly Detection',
        dataset: 'Case Western Reserve University (CWRU) Bearing Dataset',
        framework: 'TensorFlow / Keras',
        deployment: 'TensorFlow Lite',
      },
      {
        name: '1D Convolutional Neural Network (1D CNN)',
        purpose: 'Machine Sound Anomaly Detection',
        dataset: 'SUBF Machine Sound Dataset',
        framework: 'TensorFlow / Keras',
        deployment: 'TensorFlow Lite',
      },
    ],
    keyFeatures: [
      'Multi-sensor monitoring',
      'Autoencoder-based vibration anomaly detection',
      '1D CNN machine sound classification',
      'Real-time machine health prediction',
      'TensorFlow Lite edge deployment',
      'Predictive maintenance',
      'Early fault detection',
      'Industry 4.0 architecture',
    ],
    problemStatement:
      'Industrial machines often develop subtle vibration and acoustic anomalies before critical failures occur. Traditional maintenance methods rely on scheduled servicing or reactive repairs, leading to increased downtime, maintenance costs, and safety risks. This project addresses these challenges by applying deep learning-based anomaly detection for early fault identification and predictive maintenance.',
    solutionArchitecture:
      'Developed a complete AI-powered predictive maintenance pipeline that continuously monitors industrial machines using vibration sensors, microphones, and temperature sensors. The system preprocesses sensor data and performs vibration anomaly detection using a trained Autoencoder, machine sound anomaly detection using a trained 1D Convolutional Neural Network (1D CNN), and temperature monitoring for additional health assessment. The outputs are combined through sensor fusion to determine the overall health of industrial equipment in real time.',
    outcomes: [
      'Successfully developed and trained deep learning models for industrial anomaly detection.',
      'Built a complete predictive maintenance pipeline integrating vibration, machine sound, and temperature monitoring.',
      'Converted trained models to TensorFlow Lite for lightweight edge deployment.',
      'Enabled early detection of mechanical faults before catastrophic equipment failure.',
      'Presented the completed project at the MSME Technical Idea Presentation as an Industry 4.0 AI solution.',
    ],
    image: thumbMicroFailure,
    githubUrl: null,
    githubPlaceholderLabel:
      'Add Micro Failure Whisperer GitHub URL in portfolioData.ts',
  },
  {
    id: 'invpredict-inventory-management',
    slug: 'invpredict-inventory-management',
    index: '08',
    name: 'InvPredict – Inventory Management System',
    subtitle: 'QIXARC | Enterprise Inventory & Business Management Platform',
    category: 'Full-Stack & Java',
    domainLabel: 'Full Stack',
    status: 'Ongoing',
    statusLabel: 'In Progress',
    metaSuffix: 'QIXARC',
    technologies: [
      'React 18',
      'Vite',
      'TypeScript',
      'Tailwind CSS',
      'RBAC',
      'GST Invoicing',
      'FIFO Valuation',
      'Bilingual UI (EN/TA)',
    ],
    summary:
      'InvPredict is a React 18 + Vite-based inventory management application developed for QIXARC. It manages the complete business workflow, from inventory and purchasing to production, sales, GST invoicing, and financial reporting.',
    projectOverview:
      'InvPredict is a React 18 + Vite-based inventory management application developed for QIXARC. It manages the complete business workflow, from inventory and purchasing to production, sales, GST invoicing, and financial reporting.',
    highlights: [
      'Role-based access management with Admin, Inventory Manager, and Billing Clerk permissions.',
      'Centralized item master with HSN codes, GST tax rates, batch expiry monitoring, and warehouse transfers.',
      'End-to-end procurement, production run cost tracking, sales fulfillment, and GST invoicing.',
    ],
    architecture: {
      title: 'InvPredict End-to-End Inventory & Financial Workflow',
      caption: 'Enterprise Business Workflow Execution Pipeline',
      statusText: 'Role-Gated Modular Architecture',
      nodes: [
        {
          label: 'Inventory Management',
          layer: 'UI',
          icon: 'monitor',
          edgeToNext: 'Item Master & Stock',
        },
        {
          label: 'Item Master & Batch Tracking',
          layer: 'DATABASE',
          icon: 'database',
          edgeToNext: 'PO Receipts & Expiry',
        },
        {
          label: 'Warehouse & Procurement',
          layer: 'BACKEND',
          icon: 'server',
          edgeToNext: 'Material Allocation',
        },
        {
          label: 'Production & Cost Tracking',
          layer: 'BACKEND',
          icon: 'sliders',
          edgeToNext: 'Order Fulfillment',
        },
        {
          label: 'Sales, GST Invoicing & Reports',
          layer: 'UI',
          icon: 'dashboard',
        },
      ],
    },
    keyFeatures: [],
    rbacBadge: 'English & Tamil Language Switching',
    rbacRoles: [
      {
        role: 'Admin',
        badge: 'Full Access',
        description:
          'Complete system access, user role provisioning, configuration settings, activity audit logging, and financial report oversight.',
      },
      {
        role: 'Inventory Manager',
        badge: 'Operational Control',
        description:
          'Item master management, stock adjustments with mandatory reasons, batch expiry & quarantine control, warehouse transfers, and production orders.',
      },
      {
        role: 'Billing Clerk',
        badge: 'Sales & Billing',
        description:
          'Customer profiles, sales order creation (Pending → Shipped → Delivered), GST invoice generation (CGST/SGST/IGST), payment logging, and dispatch notes.',
      },
    ],
    coreModules: [
      {
        code: 'A',
        title: 'Role-Based Access Management',
        bullets: [
          'Three distinct roles: Admin, Inventory Manager, and Billing Clerk',
          'Strict permission-based access control and module gating',
          'Tamper-evident activity audit logging for critical stock & financial actions',
          'Seamless bilingual English and Tamil language switching',
        ],
      },
      {
        code: 'B',
        title: 'Inventory & Stock Management',
        bullets: [
          'Centralized item master with HSN codes, GST tax rates, and unit codes',
          'Automated reorder point calculations and stock-days depletion warnings',
          'Inventory aging buckets for proactive slow-moving stock identification',
          'Audited stock adjustments with mandatory reason attribution',
          'Strict overselling prevention logic during order entry',
        ],
      },
      {
        code: 'C',
        title: 'Batch & Expiry Management',
        bullets: [
          'Expired, Critical, Near Expiry, and Healthy classification tiers',
          'Critical expiry threshold alerting for batches with 7 days or fewer',
          'Automated quarantined batch filtering preventing accidental dispatch',
          'Batch recall simulation with clear simulation labeling',
        ],
      },
      {
        code: 'D',
        title: 'Warehouse Management',
        bullets: [
          'Warehouse-to-warehouse multi-facility stock transfers',
          'Strict transfer state lifecycle: Pending → In Transit → Received',
          'Rigorous stock conservation accounting during transit states',
          'Simulated branch synchronization engine with state reconciliation',
        ],
      },
      {
        code: 'E',
        title: 'Procurement & Production',
        bullets: [
          'Comprehensive vendor and supplier management directory',
          'Purchase order lifecycle management with status tracking',
          'Partial purchase-order receipts directly into tracked inventory batches',
          'Single-item production run tracking and material consumption',
          'Planned versus actual production cost tracking and variance analysis',
        ],
      },
      {
        code: 'F',
        title: 'Sales & Financial Management',
        bullets: [
          'Customer account profiles, credit terms, and transaction histories',
          'Sales order fulfillment lifecycle: Pending → Shipped → Delivered',
          'Compliant GST invoices with dual CGST + SGST and inter-state IGST calculations',
          'Payment tracking, receivables aging, and partial payment reconciliation',
          'FIFO (First-In, First-Out) inventory valuation methodology',
          'GST summary reports and Tally accounting format exports (clearly marked as not certified for statutory tax filing)',
        ],
      },
    ],
    advancedIntegrations: [
      {
        title: 'E-Way Bill Integration',
        badge: 'Mock Mode',
        bullets: [
          'E-way bill functionality currently operates in mock mode for simulated logistics workflows.',
          'Triggered automatically through shipped sales orders and warehouse transfers.',
          'Transfer dispatch parameters capture transporter details, vehicle number, and distance (km).',
          'Explicit notice: Mock simulation; not connected to live government NIC e-Way bill portal.',
        ],
      },
    ],
    technicalLimitations: [
      'Data persistence is currently in-memory; persistent database storage is not yet implemented.',
      'Live GST credential integration requires server-side hosting.',
      'GSP account integration is pending.',
      'E-invoice IRN integration is pending.',
      'GSTR-2B reconciliation integration is pending.',
      'External API integration and real branch synchronization are pending.',
      'Multi-level Bill of Materials (BOM) is not implemented.',
    ],
    outcomes: [
      'Delivered full-featured enterprise inventory ERP for QIXARC covering all operational stages',
      'Eliminated inventory stockout blindspots through proactive 7-day expiry and reorder alerts',
      'Validated end-to-end business workflows from vendor PO receipt to customer GST billing and dispatch',
    ],
    image: thumbInvpredictErp,
    customVisual: 'invpredict',
    githubUrl: null,
    githubPlaceholderLabel: 'Add InvPredict GitHub URL in portfolioData.ts',
  },
  {
    id: 'course-registration-system',
    slug: 'course-registration-system',
    index: '09',
    name: 'Course Registration System',
    subtitle:
      'Full-Stack Course Registration Platform using Spring Boot & Hibernate ORM',
    category: 'Full-Stack & Java',
    domainLabel: 'Backend & Cloud',
    status: 'Completed',
    technologies: [
      'Java',
      'Spring Boot',
      'Hibernate ORM',
      'MySQL',
      'JPA',
      'REST API',
      'HTML/CSS/JS',
    ],
    summary:
      'A modern web-based Course Registration System that enables students to browse, register, and manage courses while allowing administrators to efficiently manage course offerings, student records, and registrations.',
    highlights: [
      'Interactive Student Portal for browsing course catalogs, seat availability, and schedule conflict validation.',
      'Administrator Dashboard for managing course offerings, prerequisites, student enrollment limits, and instructor assignments.',
      'Hibernate ORM relational mapping with JPA entity lifecycle management and custom repository queries.',
      'Transaction-safe registration workflow preventing over-enrollment and duplicate course registration.',
    ],
    architecture: {
      title: 'Course Registration System Layered Architecture',
      caption: 'Layered Spring Boot MVC & Hibernate ORM Pipeline',
      statusText: 'Transaction-Safe Enrollment Validated',
      nodes: [
        {
          label: 'HTML/CSS/JS Student & Admin Portal',
          layer: 'UI',
          icon: 'monitor',
          edgeToNext: 'HTTP Form / REST',
        },
        {
          label: 'Spring Boot MVC REST Controllers',
          layer: 'BACKEND',
          icon: 'server',
          edgeToNext: 'Service Invocation',
        },
        {
          label: 'Course Registration Service Layer',
          layer: 'BACKEND',
          icon: 'server',
          edgeToNext: 'Entity Management',
        },
        {
          label: 'Hibernate ORM & JPA Repository',
          layer: 'BACKEND',
          icon: 'code',
          edgeToNext: 'SQL Transactions',
        },
        {
          label: 'MySQL Relational Database',
          layer: 'DATABASE',
          icon: 'database',
        },
      ],
    },
    keyFeatures: [
      'Interactive Student Portal for browsing course catalogs, seat availability, and schedule conflict validation',
      'Administrator Dashboard for managing course offerings, prerequisites, student enrollment limits, and instructor assignments',
      'Hibernate ORM relational mapping with JPA entity lifecycle management and custom repository queries',
      'Transaction-safe registration workflow preventing over-enrollment and duplicate course registration',
    ],
    problemStatement:
      'A modern web-based Course Registration System that enables students to browse, register, and manage courses while allowing administrators to efficiently manage course offerings, student records, and registrations. The application follows a layered architecture using Spring Boot, Hibernate ORM, and MySQL for secure, scalable, and efficient data management.',
    solutionArchitecture:
      'Designed and implemented a full-stack web application featuring layered architecture (Controller, Service, Repository) powered by Spring Boot and Hibernate ORM. Provided role-based functionality for students to view course catalogs, check seat availability, register for modules, and drop courses in real time, alongside admin management tools for curriculum and student record control.',
    outcomes: [
      'Delivered a robust, end-to-end full-stack course registration system with seamless data persistence',
      'Achieved zero double-booking or seat over-allocation under simulated concurrent user traffic',
    ],
    image: thumbCourseRegistration,
    githubUrl: null,
    githubPlaceholderLabel:
      'Add Course Registration System GitHub URL in portfolioData.ts',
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
      'TensorFlow',
      'Keras',
      'Streamlit',
      'Deep Learning',
      'Computer Vision',
      'Machine Learning Fundamentals',
      'Anomaly Detection',
      'Predictive Maintenance',
    ],
  },
  {
    id: 'cloud-data',
    index: '05',
    title: 'Cloud and Data',
    iconName: 'cloud',
    skills: [
      'AWS',
      'Snowflake',
      'Cloud Data Warehousing',
      'MongoDB Atlas',
      'Supabase Cloud',
      'Streamlit Cloud',
    ],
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
    skills: ['VS Code', 'IntelliJ IDEA', 'Eclipse', 'Git', 'GitHub', 'Google Colab'],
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
  {
    id: 'typewriting-english',
    index: '09',
    title: 'Typewriting – English',
    iconName: 'layers',
    skills: [
      'English Typewriting',
      'Touch Typing Proficiency',
      'Technical Documentation',
      'High-Accuracy Speed Typing',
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
    imageUrl:
      '/assets/aistudio/WhatsApp_Image_2026-12-04_at_12.27.27_PM_b94bb0ea.jpeg',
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
    focus: 'Generative Artificial Intelligence & AWS Academy Foundations',
    imageUrl: null,
    pdfUrl: '/assets/aistudio/sneha_aws__2__merged_2c454093.pdf',
  },
  {
    id: 'mongodb',
    title: 'MongoDB Certification',
    issuer: 'MongoDB',
    focus: 'NoSQL Database Architecture, RAG, Vector Search & Operations',
    imageUrl: null,
    pdfUrl: '/assets/aistudio/ilovepdf_merged__3__803a1d17.pdf',
  },
  {
    id: 'cisco-iot',
    title: 'IoT – Cisco',
    issuer: 'Cisco Networking Academy',
    focus: 'Internet of Things & Connected Systems',
    imageUrl: null,
    pdfUrl: '/assets/aistudio/IntrotoIoTUpdate20250802-30-bvjz0x_849552ec.pdf',
  },
  {
    id: 'csc-languages',
    title: 'Python, C and C++ – CSC Institution',
    issuer: 'CSC Computer Software College',
    focus: 'Advanced Diploma in Python Programming (ADPP) — C, C++ & Python',
    imageUrl: null,
    pdfUrl: '/assets/aistudio/ADPP_a5d0d0c0.pdf',
  },
  {
    id: 'oracle-java-dbms',
    title: 'Oracle Certification – Java and DBMS',
    issuer: 'Oracle Academy',
    focus: 'Java Programming & Database Management Systems',
    imageUrl: null,
    pdfUrl:
      '/assets/aistudio/SNEHA_R_Java_Programming___English_Award_Of_Completion_on_the_12th_of_October__2025_2455b7e6.pdf',
  },
  {
    id: 'snowflake',
    title: 'Snowflake Certification',
    issuer: 'Snowflake',
    focus: 'Cloud Data Warehousing, Data Lake, Data Science & Engineering',
    imageUrl: null,
    pdfUrl: '/assets/aistudio/sneha_snowflake_2d89fe65.pdf',
  },
  {
    id: 'ml-with-python',
    title: 'ML with Python',
    issuer: 'Cognitive Class · IBM',
    focus: 'Machine Learning with Python (ML0101EN)',
    imageUrl: null,
    pdfUrl: '/assets/aistudio/ML_with_Python__-_Sneha_R_9b685622.pdf',
  },
  {
    id: 'microsoft',
    title: 'Microsoft Certificates',
    issuer: 'Microsoft Learn',
    focus: 'Azure AI Foundry, Generative AI, Cloud & Networking Credentials',
    imageUrl: null,
    pdfUrl: '/assets/aistudio/1_merged_6eb8fe9a.pdf',
  },
  {
    id: 'livewire-chatbot-internship',
    title: 'Certificate of Internship – Chatbot Using Python',
    issuer: 'Livewire, Madurai, Anna Nagar',
    focus: 'Internship on Chatbot Using Python · January 2026',
    imageUrl: null,
    pdfUrl:
      '/assets/aistudio/Internship_on_CHATBOT_Using_Python_116696__1__c96f4b2e.pdf',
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
