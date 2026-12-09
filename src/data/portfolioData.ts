export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  logoUrl: string;
  logoAlt: string;
  workType?: string;
  description: string;
  technologies: string[];
  certificateUrl?: string;
  certificateType?: 'image' | 'pdf';
}

export type ProjectCategory = 'voice-genai' | 'vision-iot' | 'systems';
export type CertCategory = 'ai-llm' | 'cloud-dev' | 'security-data';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured?: boolean;
  badge?: string;
  logoUrl?: string;
  logoAlt?: string;
  description: string;
  problem: string;
  architectureSteps: { label: string; detail: string }[];
  technologies: string[];
  images: { src: string; alt: string }[];
  visualType: 'sarvagyan-featured' | 'mobile-screenshot' | 'photo' | 'gallery';
  githubUrl?: string;
  githubPlaceholder?: string;
  liveUrl?: string;
  liveLabel?: string;
  youtubeUrl?: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  category: CertCategory;
  detail?: string;
  assetUrl: string;
  assetType: 'image' | 'pdf';
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  tagline?: string;
  description: string;
  highlights?: string[];
  images?: { src: string; alt: string; caption: string }[];
  websiteUrl?: string;
  websiteLabel?: string;
}

export const SITE_CONFIG = {
  brandName: 'DHANUJA KSE',
  fullName: 'DHANUJA KSE',
  headline: 'Voice AI Engineer | Forward Deployed Engineer | AI & Software Engineer',
  heroIntro:
    'Never settling for less — I engineer Voice AI pipelines, multi-agent LLM systems, and full-stack software products built to move fast from prototype to real-world deployment.',
  availability:
    'Madurai, India · Open to Bangalore, Chennai & Pune · FDE & Voice AI Roles',
  email: 'dhanujakse@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/dhanuja-kse/',
  githubUrl: 'https://github.com/dhanujakse',
  resumeUrl: '/assets/Dhanuja-KSE-Resume.pdf',
  resumeFilename: 'Dhanuja-KSE-Resume.pdf',
  profileImageUrl: '/assets/dhanuja-profile.png',
};

export const ABOUT_DATA = {
  paragraphs: [
    "Focused relentlessly on Forward Deployed Engineering and Voice AI — never settling for less. I'm a Computer Science and Engineering student specializing in Cybersecurity with Honours, driven to ship AI systems that perform reliably in production.",
    "My experience spans Machine Learning, Generative AI, NLP, Computer Vision, backend development, and application integration. Through internships and independent projects, I've worked on taking ideas from problem understanding and development to functional applications.",
    'I enjoy solving customer-facing engineering challenges, deploying practical AI workflows in the field, and building software that creates real impact across Bangalore, Chennai, Pune, and beyond.',
  ],
  education: {
    degree: 'B.E. Computer Science and Engineering',
    specialization: 'Cybersecurity Specialization with Honours in Cybersecurity',
    institution: 'SRM Madurai College of Engineering and Technology',
    cgpa: '8.64',
    graduation: 'Expected Graduation: June 2027',
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'dotcom-infoway',
    role: 'AI Developer Intern',
    company: 'Dotcom Infoway Pvt. Ltd.',
    duration: 'June 2026 – September 2026',
    logoUrl: '/assets/logos/dotcom-infoway.jpg',
    logoAlt: 'Dotcom Infoway (DCI) logo',
    description:
      'Developed an AI-powered recruitment platform that automates resume processing, candidate screening, and ranking using OpenAI embeddings and FAISS vector search. Integrated email monitoring and Google Calendar APIs and developed an HR dashboard.',
    technologies: ['React', 'FastAPI', 'PostgreSQL', 'OpenAI', 'FAISS', 'AWS', 'Docker'],
  },
  {
    id: 'pibi-technologies',
    role: 'R&D Intern',
    company: 'Pi Bi Technologies',
    duration: 'December 2025 – January 2026',
    logoUrl: '/assets/logos/pibi-technologies.png',
    logoAlt: 'Pi Bi Technologies logo',
    workType: 'Architecture Design & Proposal',
    description:
      'Designed a five-layer Vision AI architecture for factory asset monitoring, combining YOLOv8, OCR, predictive analytics, and a GenAI interface. Contributed to system architecture and the go-to-market plan.',
    technologies: ['YOLOv8', 'OCR', 'LSTM', 'XGBoost', 'Generative AI'],
    certificateUrl: '/assets/certificates/pibi.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'pratinik-infotech',
    role: 'Machine Learning Intern',
    company: 'Pratinik Infotech',
    duration: 'July 2025 – September 2025',
    logoUrl: '/assets/logos/pratinik-infotech.png',
    logoAlt: 'Pratinik Infotech logo',
    description:
      'Developed credit card fraud detection models using Logistic Regression, Random Forest, XGBoost, and SMOTE, achieving over 90% precision and recall. Built an NLP-based support chatbot using TF-IDF and machine learning classifiers.',
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'NLP', 'TF-IDF'],
    certificateUrl: '/assets/certificates/pratinik infotech.jpeg',
    certificateType: 'image',
  },
  {
    id: 'edunet-shell',
    role: 'AI & Data Analytics Intern',
    company: 'Edunet Foundation (Shell India Markets)',
    duration: 'August 2025 – September 2025',
    logoUrl: '/assets/logos/shell-edunet.jpg',
    logoAlt: 'Shell and Edunet Foundation logo',
    description:
      'Developed a machine learning classifier to identify avoidable after-hours energy consumption in hospital HVAC and lighting systems, identifying approximately 19% of non-critical usage as potential waste.',
    technologies: ['Python', 'Machine Learning', 'Data Analytics'],
    certificateUrl: '/assets/certificates/edunet.jpeg',
    certificateType: 'image',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sarvagyan',
    title: 'Sarvagyan',
    subtitle: 'Multilingual Voice AI Platform',
    category: 'voice-genai',
    featured: true,
    badge: 'Featured Project · 10 Indian Languages',
    logoUrl: '/assets/projects/sarvagyan-logo.jpg',
    logoAlt: 'Sarvagyan Voice AI app icon',
    description:
      'An Android voice communication application enabling conversations across 10 Indian languages using speech recognition, translation, and speech synthesis. Integrated speech AI services with a FastAPI backend to deliver translated audio and live subtitles.',
    problem:
      'Cross-regional voice communication across India often breaks down when speakers do not share a common language, creating friction in everyday and service conversations.',
    architectureSteps: [
      {
        label: 'Android Voice Client',
        detail: 'Built with Kotlin & Jetpack Compose for real-time audio capture, language selection, and live subtitle display.',
      },
      {
        label: 'Real-Time Media & FastAPI Backend',
        detail: 'Streams conversational audio over WebRTC into a Python FastAPI orchestration service.',
      },
      {
        label: 'Speech-to-Speech Pipeline',
        detail: 'Chains Speech Recognition (STT), cross-lingual text translation, and Text-to-Speech (TTS) across 10 Indian languages.',
      },
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'Python', 'FastAPI', 'WebRTC', 'STT', 'TTS'],
    images: [
      {
        src: '/assets/projects/sarvagyan-logo.jpg',
        alt: 'Sarvagyan glowing waveform brand mark',
      },
    ],
    visualType: 'sarvagyan-featured',
    liveUrl: 'https://gnani-ai-internship-challenge.vercel.app/',
    liveLabel: 'Visit Application',
    youtubeUrl: 'https://youtu.be/nSLd2FAb2qs',
    githubUrl: 'https://github.com/dhanujakse/gnani-ai-internship-challenge',
  },
  {
    id: 'janvaani',
    title: 'JanVaani',
    subtitle: 'AI-Powered Civic Intelligence Platform',
    category: 'voice-genai',
    description:
      'A multilingual civic reporting platform where citizens can submit issues through text, voice, and images. Integrated Gemini AI for duplicate detection, severity analysis, and issue prioritization.',
    problem:
      'Municipal grievances submitted through unstructured channels often arrive as duplicates, lack severity tagging, and create delays in routing to the right department.',
    architectureSteps: [
      {
        label: 'Multimodal Citizen Reporting',
        detail: 'React + TypeScript mobile-first web interface supporting voice descriptions, photo verification, and text submissions.',
      },
      {
        label: 'Gemini AI Triage Engine',
        detail: 'Analyzes incoming complaints for duplicate matching, severity scoring, and priority classification.',
      },
      {
        label: 'Firebase Data & Status Sync',
        detail: 'Routes reports and exposes real-time resolution status tracking across citizen and MP dashboards.',
      },
    ],
    technologies: ['React', 'TypeScript', 'Firebase', 'Gemini AI'],
    images: [
      {
        src: '/assets/projects/janvaani-app.jpg',
        alt: 'JanVaani citizen civic reporting mobile app screen',
      },
    ],
    visualType: 'mobile-screenshot',
    liveUrl: 'https://janvaani-bay.vercel.app/',
    liveLabel: 'Visit Live Project',
  },
  {
    id: 'water-contamination',
    title: 'AI-Based Water Contamination Detection',
    subtitle: 'Edge Computer Vision & IoT Alert System',
    category: 'vision-iot',
    badge: '95% Reported Accuracy',
    description:
      'Developed and optimized a YOLOv8-based computer vision model for water contamination detection, integrated with an ESP32-based system to generate real-time alerts. Achieved 95% reported accuracy.',
    problem:
      'Manual inspection of RO and storage water tanks misses physical contaminants until water quality degrades.',
    architectureSteps: [
      {
        label: 'Camera & Tank Capture',
        detail: 'ESP32 hardware setup illuminates the water tank and captures continuous visual frames.',
      },
      {
        label: 'YOLOv8 + OpenCV Inference',
        detail: 'Python computer vision pipeline detects foreign contaminants in real time with 95% reported accuracy.',
      },
      {
        label: 'Embedded Alert Actuation',
        detail: 'Triggers on-device status output and automated alert notifications when contamination is detected.',
      },
    ],
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'ESP32'],
    images: [
      {
        src: '/assets/projects/water-contamination-demo.jpg',
        alt: 'AI-Based Water Contamination Detection live demonstration setup with YOLOv8 feed and ESP32 hardware',
      },
    ],
    visualType: 'photo',
    githubUrl: 'https://github.com/dhanujakse/ai-powered-bio-contamination-detection-platform-in-water-tanks',
  },
  {
    id: 'hall-harmony',
    title: 'Hall Harmony',
    subtitle: 'Examination Management System',
    category: 'systems',
    description:
      'Developed a multi-tier examination management application for SRM MCET, automating examination hall allocation, student seating distribution, and invigilation duty scheduling.',
    problem:
      'Manual examination seating plans and invigilation duty charts across multiple departments and sessions are error-prone and time-consuming to coordinate.',
    architectureSteps: [
      {
        label: 'Institution Setup & Rules',
        detail: 'Configures available exam halls, capacities, timetables, faculty lists, and seating restrictions.',
      },
      {
        label: 'Automated Allocation Engine',
        detail: 'Generates bulk session seating distributions and invigilation schedules consistently across internal and university exams.',
      },
      {
        label: 'Admin Dashboard & Exports',
        detail: 'React/TypeScript interface with relational database backing for reviewing FINAL/DRAFT plans and exporting exam packages.',
      },
    ],
    technologies: ['React', 'JavaScript', 'TypeScript', 'Relational Database'],
    images: [
      {
        src: '/assets/projects/hall-harmony-seating.jpg',
        alt: 'Hall Harmony Internal Examination Seating bulk exam generation view',
      },
      {
        src: '/assets/projects/hall-harmony-admin.jpg',
        alt: 'Hall Harmony Admin Dashboard with exam package export and configured halls overview',
      },
    ],
    visualType: 'gallery',
    githubUrl: 'https://github.com/mackshema/SRM_hallplaner',
  },
  {
    id: 'shuddhikaar',
    title: 'Shuddhikaar',
    subtitle: 'Smart Public Toilet Automation',
    category: 'vision-iot',
    badge: 'Niral Thiruvizha Top 250 · ₹15,000 Prize',
    description:
      'An AI-powered IoT solution for automated public toilet monitoring, developed under Niral Thiruvizha across Tamil Nadu. Selected among the Top 250 teams and awarded ₹15,000 prize money.',
    problem:
      'Public and assistive sanitation facilities require continuous hygiene monitoring, ventilation control, and emergency responsiveness without constant manual checks.',
    architectureSteps: [
      {
        label: 'Multi-Sensor Acquisition',
        detail: 'Integrates PIR motion sensors, MQ gas sensors, load cells, and emergency SOS triggers via wall-mounted insulated wiring.',
      },
      {
        label: 'ESP32 Edge Controller & Firmware',
        detail: 'Embedded C firmware drives two-channel relay modules for exhaust fan ventilation, buzzer/audio guidance, and LCD readouts.',
      },
      {
        label: 'Monitoring & Alert Web Companion',
        detail: 'Pairs physical automation with AI-assisted status tracking and a live web dashboard.',
      },
    ],
    technologies: ['ESP32', 'IoT', 'C', 'AI'],
    images: [
      {
        src: '/assets/projects/shuddhikaar-architecture.jpg',
        alt: 'Shuddhikaar smart and assistive toilet system sensor integration diagram',
      },
      {
        src: '/assets/projects/shuddhikaar-hardware.jpg',
        alt: 'Shuddhikaar physical ESP32 hardware prototype with PIR, MQ gas, load cell, relay, and LCD modules',
      },
    ],
    visualType: 'gallery',
    liveUrl: 'https://shuddhikaar-web.vercel.app/',
    liveLabel: 'Visit Website',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    items: ['Python', 'Java', 'C', 'JavaScript', 'SQL'],
  },
  {
    id: 'ai-ml',
    category: 'AI / ML',
    items: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Computer Vision',
      'TensorFlow',
      'PyTorch',
      'Scikit-learn',
      'OpenCV',
      'YOLOv8',
    ],
  },
  {
    id: 'genai',
    category: 'Generative AI',
    items: ['LLMs', 'RAG', 'Prompt Engineering', 'OpenAI API', 'Gemini API', 'FAISS'],
  },
  {
    id: 'frameworks',
    category: 'Frameworks',
    items: ['React', 'FastAPI', 'Flask', 'Flutter'],
  },
  {
    id: 'databases',
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'Firebase'],
  },
  {
    id: 'cloud-tools',
    category: 'Cloud & Tools',
    items: ['AWS', 'Google Cloud', 'Docker', 'Git', 'GitHub Actions', 'Linux'],
  },
];

export const RESEARCH_DATA = {
  title: 'CIFNet-Pest – Hybrid Convolution, Involution & Fourier Network for Plant Pest Classification',
  status: 'Manuscript Submitted – Under Review',
  authors: 'T. Saranya, G. Selva Jeba, K. S. E. Dhanuja, T. Siva Sanjay Muthu',
  overview:
    'CIFNet-Pest proposes a hybrid convolution, involution, and Fourier network designed for adaptive spatial and global feature learning in plant pest classification. The architecture captures local leaf and pest micro-textures via lightweight convolutional layers, refines coordinate-dependent spatial responses with involution kernels, and models global context through parameter-free Fourier mixing (FNet) rather than computationally heavy self-attention.',
  highlights: [
    '10.07M total parameters tailored for resource-constrained edge inference.',
    'Combines local VGG-style convolution, spatial-adaptive involution kernels, and spectral FNet mixing.',
    'Evaluated on Jute Pests, Tomato Pests, and Xie standard plant pest benchmarks.',
  ],
  pdfUrl: undefined as string | undefined,
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'niral-thiruvizha',
    title: 'Top 250 Finalist – Niral Thiruvizha (Shuddhikaar)',
    context: 'Tamil Nadu State Innovation Program · ₹15,000 Prize Money',
  },
  {
    id: 'whcl-2025',
    title: 'National Qualifier – WHCL 2025',
    context: 'ICP Blockchain Development',
  },
  {
    id: 'cyberlinks',
    title: '1st Place – Cyberlinks',
    context: 'SRM MCET',
  },
  {
    id: 'engineering-day',
    title: '1st Place – Engineering Day Contest',
    context: 'SRM MCET',
  },
  {
    id: 'nit-trichy',
    title: '3rd Place – Research Paper Presentation',
    context: 'NIT Trichy',
  },
  {
    id: 'psg-ideathon',
    title: '2nd Place – Ideathon',
    context: 'PSG College of Technology',
  },
  {
    id: 'mini-project-expo',
    title: '1st Place – Mini Project Expo',
    context: 'SRM MCET',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ms-agent',
    name: 'Develop an Agent with Integrated Tools',
    issuer: 'Microsoft Applied Skills',
    category: 'ai-llm',
    detail: 'Applied Skills · ID: 95422190D8BBDC02',
    assetUrl: '/assets/certificates/microsoft-agent-skills.png',
    assetType: 'image',
  },
  {
    id: 'nptel-llm',
    name: 'Introduction to Large Language Models (LLMs)',
    issuer: 'NPTEL · IIT Madras',
    category: 'ai-llm',
    detail: 'Elite Certification · 65%',
    assetUrl: '/assets/certificates/nptel-intro-llms.jpg',
    assetType: 'image',
  },
  {
    id: 'ey-ai-passport',
    name: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    category: 'ai-llm',
    detail: 'Certificate of Completion',
    assetUrl: '/assets/certificates/ai-skills-passport.pdf',
    assetType: 'pdf',
  },
  {
    id: 'nptel-blockchain',
    name: 'Blockchain and its Applications',
    issuer: 'NPTEL · IIT Kharagpur',
    category: 'security-data',
    detail: 'Elite Certification · 72%',
    assetUrl: '/assets/certificates/nptel-blockchain.pdf',
    assetType: 'pdf',
  },
  {
    id: 'google-cloud-program',
    name: 'Fundamentals of Google Cloud Program',
    issuer: 'Google Cloud & GeeksforGeeks',
    category: 'cloud-dev',
    detail: '5 Cloud Skill Badges',
    assetUrl: '/assets/certificates/google-cloud-program.png',
    assetType: 'image',
  },
  {
    id: 'tata-iam',
    name: 'Cybersecurity Analyst Job Simulation (IAM)',
    issuer: 'Tata & Forage',
    category: 'security-data',
    detail: 'Identity & Access Management Simulation',
    assetUrl: '/assets/certificates/tata-cybersecurity-iam.pdf',
    assetType: 'pdf',
  },
  {
    id: 'hr-swe',
    name: 'Software Engineer Intern',
    issuer: 'HackerRank',
    category: 'cloud-dev',
    detail: 'Role Skill Certification',
    assetUrl: '/assets/certificates/hackerrank-swe-intern.png',
    assetType: 'image',
  },
  {
    id: 'hr-go',
    name: 'Go (Basic)',
    issuer: 'HackerRank',
    category: 'cloud-dev',
    detail: 'Programming Assessment',
    assetUrl: '/assets/certificates/hackerrank-go-basic.pdf',
    assetType: 'pdf',
  },
  {
    id: 'ibm-cognos',
    name: 'Introduction to Cognos Analytics',
    issuer: 'IBM Career Education Program',
    category: 'security-data',
    detail: 'Course DA0104EN',
    assetUrl: '/assets/certificates/ibm-cognos-analytics.pdf',
    assetType: 'pdf',
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: 'dashrudra',
    organization: 'DashRudhra',
    role: 'Founder & CEO',
    tagline: 'Less manual work. More room to grow.',
    description:
      'Founded DashRudhra to help small businesses, schools, and growing organizations simplify everyday operations through thoughtful automation, custom business applications, and practical AI technology—connecting intake, documents, tools, and follow-ups into structured workflows.',
    highlights: [
      'Business process & customer communication automation',
      'AI-powered enquiry summarization, classification & staff-review workflows',
      'Order & operational management systems and custom internal portals',
      'Cybersecurity & reliable system protection with clear access controls',
    ],
    websiteUrl: 'https://dashrudra-website-neon.vercel.app/',
    websiteLabel: 'Visit DashRudhra Website',
  },
  {
    id: 'cyber-nexus',
    organization: 'Cyber Nexus',
    role: 'President, SRM MCET',
    description:
      'Founded and led the campus cybersecurity association at SRM MCET, organizing 10+ technical events, workshops, and security competitions for students.',
    highlights: [
      'Organized 10+ technical workshops, security challenges, and symposium tracks',
      'Mentored student teams in cybersecurity fundamentals and practical defense',
    ],
  },
  {
    id: 'ai-cyber-community',
    organization: 'AI × Cybersecurity Community',
    role: 'Founder',
    tagline: 'The digital home for the next generation of AI and cybersecurity professionals.',
    description:
      'Founded and leading a student technical community focused on practical AI engineering, RAG architectures, cybersecurity defense, and hands-on workshops through peer-led lab sessions and live online classes.',
    highlights: [
      'Conducted in-person computer lab sessions & hands-on engineering classes',
      'Delivered live workshops on RAG Architecture (Retrieval & Generation pipelines)',
      'Hosted community platform at CyberBase for student builders',
    ],
    images: [
      {
        src: '/assets/leadership/ai-cyber-lab-session.jpg',
        alt: 'Dhanuja conducting an in-person hands-on lab session for students',
        caption: 'Hands-on technical lab session',
      },
      {
        src: '/assets/leadership/ai-cyber-rag-workshop.jpg',
        alt: 'Dhanuja presenting Stage 1 Retrieval and Stage 2 Generation RAG Architecture in a live online workshop',
        caption: 'Live online RAG Architecture session',
      },
    ],
    websiteUrl: 'https://cyberbase-nine.vercel.app/',
    websiteLabel: 'Visit AI × Cyber Community',
  },
];
