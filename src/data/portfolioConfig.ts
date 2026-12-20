import type {
  CertificationItem,
  DumpedProjectItem,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
  StudyAreaGroup,
} from '../types/desktop';

export const WALLPAPER_ASSET = '/src/assets/images/forest_stream_wallpaper_1797763254196.jpg';

export const PROFILE_CONFIG = {
  fullName: 'Stephen Kariuki',
  shortName: 'Stephen',
  initials: 'SK',
  title: 'Software Developer | Technology Specialist | Digital Product Builder',
  location: 'Kenya',
  institution: 'Technical University of Mombasa',
  programme: 'Bachelor of Technology in Information Technology (BTIT)',
  venture: 'Alpha Tech',
  profilePhotoUrl: '',
  introductionParagraphs: [
    'Stephen Kariuki is a software developer and technology specialist based in Kenya, pursuing a Bachelor of Technology in Information Technology at the Technical University of Mombasa while building practical digital products across education, civic engagement, career technology, property discovery, and digital commerce.',
    'His work spans responsive web application development, frontend implementation, cloud database integration, deployment management, and applied artificial intelligence workflows. Through independent development and client-oriented freelance engagements, he focuses on translating real-world requirements into dependable, well-structured software.',
    'As Founder of Alpha Tech, he leads an independent technology initiative dedicated to digital product development, practical automation, and software solutions tailored to everyday business and societal challenges.',
  ],
  interests: [
    {
      heading: 'Digital Product Engineering',
      description:
        'Taking concepts from requirements analysis and interface architecture through implementation, cloud integration, testing, and production deployment.',
    },
    {
      heading: 'Web & Database Systems',
      description:
        'Building responsive interfaces and database-driven web applications using modern frontend standards alongside Firebase and Supabase.',
    },
    {
      heading: 'Applied Artificial Intelligence',
      description:
        'Integrating AI-assisted workflows and intelligent application concepts via Google AI Studio to support learning, career development, and productivity.',
    },
    {
      heading: 'Technology Entrepreneurship',
      description:
        'Advancing Alpha Tech as a platform for designing purposeful software solutions, exploring automation, and addressing practical market needs.',
    },
  ],
  cvSummary:
    'Software developer and technology specialist with practical experience designing, building, and deploying web-based digital solutions across education, civic engagement, career technology, property discovery, and digital commerce. Work spans responsive frontend engineering, application logic, cloud database integration with Firebase and Supabase, Vercel deployment workflows, domain and DNS management, and AI-powered application concepts. Through independent freelance engagements and the founding of Alpha Tech, Stephen Kariuki translates business and community requirements into functional, maintainable software products. Combines hands-on product development, Micro1 engineering certification, and ongoing Bachelor of Technology in Information Technology training at the Technical University of Mombasa to deliver practical solutions grounded in disciplined engineering practice.',
};

export const CONTACT_CONFIG = {
  email: 'stephenkariuki955@gmail.com',
  emailConfigured: true,
  whatsappDisplay: '0117334197 (+254 117 334 197)',
  whatsappNumber: '254117334197',
  whatsappConfigured: true,
  githubHandle: 'github.com/qariz264',
  githubUsername: 'qariz264',
  githubUrl: 'https://github.com/qariz264',
  githubConfigured: true,
  linkedinHandle: 'linkedin.com/in/stephen-kariuki-74492b247',
  linkedinUrl: 'https://www.linkedin.com/in/stephen-kariuki-74492b247',
  linkedinConfigured: true,
  endpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '',
};

export const EXPERIENCE_CONFIG: ExperienceItem[] = [
  {
    id: 'independent-software-developer',
    role: 'Independent Software Developer',
    organization: 'Freelance / Independent Projects',
    type: 'Software Development & Delivery',
    description:
      'Independently plans, engineers, deploys, and maintains websites and web applications across varied business and user requirements, managing the full cycle from requirements gathering through production hosting.',
    responsibilities: [
      'Designed and developed responsive websites and interactive web applications tailored to distinct user and business needs.',
      'Translated functional business requirements into structured, maintainable software solutions and user-facing workflows.',
      'Engineered frontend interfaces using HTML, CSS, and JavaScript with attention to layout clarity, usability, and cross-device responsiveness.',
      'Implemented core application logic, dynamic form handling, and interactive client-side functionality.',
      'Integrated cloud databases and backend services using Firebase and Supabase for structured application data management.',
      'Managed source code, branching, and version control workflows using Git and GitHub.',
      'Deployed, configured, and maintained production web applications on Vercel.',
      'Handled domain configuration, DNS record management, and website hosting administration.',
      'Conducted testing, debugging, and iterative refinements to improve stability and overall application quality.',
      'Delivered projects independently from initial scoping and interface planning through final launch.',
    ],
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'Firebase',
      'Supabase',
      'Vercel',
      'Git & GitHub',
      'DNS & Hosting',
      'Debugging',
    ],
  },
  {
    id: 'alpha-tech-founder',
    role: 'Founder',
    organization: 'Alpha Tech',
    type: 'Technology Initiative',
    description:
      'Established Alpha Tech as an independent technology initiative focused on software development, practical digital transformation, and building software products that solve real-world problems.',
    responsibilities: [
      'Conceptualized and developed original digital product ideas across education, career tools, and business workflows.',
      'Designed websites and web-based solutions tailored to operational and customer-facing business requirements.',
      'Explored applied AI-powered software applications and workflow automation using Google AI Studio.',
      'Identified practical everyday challenges suited for structured software solutions and rapid prototyping.',
      'Coordinated software development workflows, feature prioritization, and end-to-end technical implementation.',
      'Evaluated emerging web frameworks, cloud platforms, and intelligent system concepts for product feasibility.',
    ],
    skills: [
      'Digital Product Development',
      'AI Application Concepts',
      'Workflow Automation',
      'Technical Planning',
      'Entrepreneurship',
    ],
  },
];

export const PROJECTS_CONFIG: ProjectItem[] = [
  {
    id: 'mwalimu',
    name: 'Mwalimu',
    category: 'Educational Technology / EdTech',
    tagline: 'Interactive learning platform centered on intelligent tutoring, content discovery, and student analytics.',
    overview:
      'Mwalimu is an educational technology platform designed to expand access to structured learning resources and support more interactive digital study experiences. The platform explores intelligent tutoring workflows, educational content discovery, dynamic question generation, and student learning analytics within a unified web environment.',
    problemSolved:
      'Learners frequently navigate fragmented study materials with limited feedback on comprehension and few interactive tools suited for self-paced revision and guided understanding.',
    solutionImplemented:
      'Architected a web-based learning environment combining organized educational resource discovery, interactive study interfaces, AI-assisted tutoring concepts, dynamic question workflows, and student dashboard structures for monitoring learning progress.',
    technicalFocus: [
      'Web application development',
      'Educational platform architecture',
      'Interactive learning interfaces',
      'AI-powered learning functionality',
      'Student dashboard concepts',
      'Learning resource management',
      'Database integration',
    ],
    features: [
      'Interactive learning interfaces designed for structured student revision',
      'Intelligent tutoring and dynamic question generation concepts',
      'Educational content discovery and learning resource organization',
      'Student analytics and progress-tracking dashboard concepts',
    ],
    technologies: [],
    contribution:
      'Led platform conceptualization, educational workflow architecture, interface design, and web application implementation, including data management integration and AI-assisted feature exploration.',
    image: '/src/assets/images/project_mwalimu_1797763253471.jpg',
    accentColor: '#1b6b4c',
    monogram: 'MW',
    liveUrl: '',
    githubUrl: '',
    statusNote: 'Portfolio Project',
    folderDate: 'EdTech',
    galleryNote: 'Mwalimu — Educational Technology Platform',
  },
  {
    id: 'fix-my-country',
    name: 'Fix My Country',
    category: 'Civic Technology / GovTech',
    tagline:
      'A civic engagement and accountability platform where citizens can report community challenges, share ideas and propose solutions for relevant authorities.',
    overview:
      'Fix My Country is a civic engagement and public accountability platform providing citizens with a structured digital channel to report community challenges, submit constructive ideas, and propose local solutions while encouraging transparent public communication.',
    problemSolved:
      'Community infrastructure issues and civic proposals are commonly scattered across informal channels without clear structure, reducing visibility and making constructive public engagement difficult to organize.',
    solutionImplemented:
      'Designed a structured, database-driven civic reporting web platform enabling organized issue submissions, community idea sharing, and clear communication pathways accessible across desktop and mobile devices.',
    technicalFocus: [
      'Civic reporting interfaces',
      'Database-driven applications',
      'Information management',
      'User-facing reporting workflows',
      'Digital engagement systems',
      'Application deployment',
    ],
    features: [
      'Structured citizen reporting workflow for documenting community challenges',
      'Idea-sharing and solution-proposal environment for public participation',
      'Organized information management for tracking civic concerns clearly',
      'Responsive web interface built for accessible public reporting',
    ],
    technologies: [],
    contribution:
      'Directed product scoping, civic reporting workflow design, frontend interface development, structured data modeling, and web deployment.',
    image: '/src/assets/images/project_fix_my_country_1797763255188.jpg',
    accentColor: '#255f5e',
    monogram: 'FM',
    liveUrl: 'https://fixmycountry.co.ke',
    githubUrl: '',
    statusNote: 'Portfolio Project',
    folderDate: 'GovTech',
    galleryNote: 'Fix My Country — Civic Engagement Platform',
  },
  {
    id: 'mycareer',
    name: 'MyCareer',
    category: 'Career Technology / Education',
    tagline:
      'A career and education assistance platform providing guidance and resources to help users navigate academic opportunities and career pathways.',
    overview:
      'MyCareer is a career and educational assistance platform designed to help students and early-career individuals navigate academic opportunities, career pathways, and education-related resources within a single organized digital environment.',
    problemSolved:
      'Students often lack centralized, clearly organized guidance when comparing educational pathways, skill expectations, and emerging career options.',
    solutionImplemented:
      'Created a structured web platform emphasizing clear information organization, intuitive navigation, and responsive resource presentation to simplify educational and career exploration.',
    technicalFocus: [
      'Web application development',
      'Information organization',
      'Interactive user interfaces',
      'Educational information systems',
      'Application deployment',
    ],
    features: [
      'Organized guidance hub covering education and career pathway information',
      'Structured resource discovery built for straightforward student navigation',
      'Interactive, responsive interface adapted for phone and desktop access',
      'Maintainable content structure supporting ongoing resource expansion',
    ],
    technologies: [],
    contribution:
      'Responsible for platform concept, information architecture, frontend UI development, and deployment configuration.',
    accentColor: '#3c5a47',
    monogram: 'MC',
    liveUrl: 'https://mycareer.co.ke',
    githubUrl: '',
    statusNote: 'Portfolio Project',
    folderDate: 'CareerTech',
    galleryNote: 'MyCareer — Education & Career Guidance',
  },
  {
    id: 'homehaven',
    name: 'HomeHaven',
    category: 'PropTech / Real Estate Technology',
    tagline:
      'A property listing platform connecting landlords with prospective tenants, making property discovery and listing easier.',
    overview:
      'HomeHaven is a property discovery and listing platform designed to connect landlords with prospective tenants through a centralized digital environment focused on clear property presentation and streamlined rental search.',
    problemSolved:
      'Prospective tenants and landlords often rely on informal, unorganized channels where property details, availability, and visual presentation are inconsistent or difficult to evaluate.',
    solutionImplemented:
      'Developed a responsive property listing web platform supporting structured property presentation, organized listing management, and database-backed discovery workflows.',
    technicalFocus: [
      'Property listing interfaces',
      'Database integration',
      'Listing management',
      'User experience design',
      'Web deployment',
    ],
    features: [
      'Clean property listing cards and structured detail views',
      'Database-backed listing organization and management workflows',
      'Direct connection pathways between landlords and prospective tenants',
      'Responsive experience tailored for mobile and desktop property search',
    ],
    technologies: [],
    contribution:
      'Designed the property discovery UX, implemented listing presentation interfaces, integrated database workflows, and managed web deployment.',
    image: '/src/assets/images/project_homehaven_1797763255652.jpg',
    accentColor: '#5c5346',
    monogram: 'HH',
    liveUrl: 'https://myhomehaven.co.ke',
    githubUrl: '',
    statusNote: 'Portfolio Project',
    folderDate: 'PropTech',
    galleryNote: 'HomeHaven — Property Listing Platform',
  },
  {
    id: 'fishing-with-nelson',
    name: 'Fishing With Nelson',
    category: 'E-commerce / Digital Business Solutions',
    tagline:
      'A digital fishing equipment catalogue that allows customers to explore available fishing gear and make enquiries.',
    overview:
      'Fishing With Nelson is a digital fishing equipment catalogue developed to improve online product visibility and provide customers with an accessible way to browse available gear and initiate direct enquiries.',
    problemSolved:
      'Specialty retail gear businesses lose reach when customers cannot preview inventory online or quickly enquire about product availability before visiting or ordering.',
    solutionImplemented:
      'Built a responsive digital catalogue featuring structured product image presentation, organized category browsing, database integration, and direct customer enquiry workflows.',
    technicalFocus: [
      'Product catalogue development',
      'Responsive web design',
      'Product image presentation',
      'Database integration',
      'Customer enquiry workflows',
      'Website deployment',
    ],
    features: [
      'Organized digital equipment catalogue with clean visual product cards',
      'Mobile-responsive browsing designed for convenient on-the-go discovery',
      'Structured product details supporting customer comparison',
      'Direct enquiry workflow linking buyers with the business',
    ],
    technologies: [],
    contribution:
      'Designed and built the responsive product catalogue interface, structured product presentation and enquiry workflows, and handled live deployment.',
    image: '/src/assets/images/project_fishing_nelson_1797763255376.jpg',
    accentColor: '#1f4e5f',
    monogram: 'FN',
    liveUrl: 'https://fishingwithnelson.co.ke',
    githubUrl: '',
    statusNote: 'Digital Business Solution',
    folderDate: 'Catalogue',
    galleryNote: 'Fishing With Nelson — Equipment Catalogue',
  },
];

export const SKILLS_CONFIG: SkillCategory[] = [
  {
    id: 'programming-languages',
    name: 'Programming Languages',
    description: 'Web engineering languages used in practical development alongside foundational systems languages studied in BTIT coursework.',
    track: 'mixed',
    skills: [
      { name: 'HTML', abbr: 'HT', track: 'practical', note: 'Semantic markup and page structure' },
      { name: 'CSS', abbr: 'CS', track: 'practical', note: 'Responsive layouts and visual styling' },
      { name: 'JavaScript', abbr: 'JS', track: 'practical', note: 'Client-side logic and interactivity' },
      { name: 'C', abbr: 'C', track: 'academic', note: 'BTIT systems programming fundamentals' },
      { name: 'C++', abbr: 'C+', track: 'academic', note: 'Object-oriented programming coursework' },
      { name: 'C#', abbr: 'C#', track: 'academic', note: 'Programming language experience and study' },
      { name: 'Python', abbr: 'PY', track: 'academic', note: 'General-purpose programming and scripting' },
    ],
  },
  {
    id: 'frameworks-runtimes',
    name: 'Frameworks and Runtime Environments',
    description: 'Modern web application framework and JavaScript runtime environment.',
    track: 'practical',
    skills: [
      { name: 'Next.js', abbr: 'NX', track: 'practical', note: 'Modern React web framework' },
      { name: 'Node.js', abbr: 'ND', track: 'practical', note: 'JavaScript runtime and tooling' },
    ],
  },
  {
    id: 'databases-backend',
    name: 'Databases and Backend Services',
    description: 'Managed cloud databases and integration practices supporting data-driven applications.',
    track: 'practical',
    skills: [
      { name: 'Firebase', abbr: 'FB', track: 'practical', note: 'Cloud database and backend services' },
      { name: 'Supabase', abbr: 'SB', track: 'practical', note: 'Managed database and backend platform' },
      {
        name: 'Database integration',
        abbr: 'DB',
        track: 'practical',
        note: 'Connecting web interfaces to structured storage',
        relatedProjectIds: ['mwalimu', 'fix-my-country', 'homehaven', 'fishing-with-nelson'],
      },
      {
        name: 'Backend service integration',
        abbr: 'BE',
        track: 'practical',
        note: 'Integrating managed backend APIs and data workflows',
      },
    ],
  },
  {
    id: 'development-tools',
    name: 'Development Tools',
    description: 'Primary editing, package management, and Git-based version control tooling.',
    track: 'practical',
    skills: [
      { name: 'Visual Studio Code', abbr: 'VS', track: 'practical', note: 'Primary code editor' },
      { name: 'Git', abbr: 'GT', track: 'practical', note: 'Distributed version control' },
      { name: 'GitHub', abbr: 'GH', track: 'practical', note: 'Remote repositories and code hosting' },
      { name: 'npm', abbr: 'NP', track: 'practical', note: 'Package and script management' },
    ],
  },
  {
    id: 'deployment-infrastructure',
    name: 'Deployment and Infrastructure',
    description: 'Publishing, domain routing, DNS records, and live web hosting workflows.',
    track: 'practical',
    skills: [
      { name: 'Vercel', abbr: 'VC', track: 'practical', note: 'Modern web deployment platform' },
      {
        name: 'Website deployment',
        abbr: 'DP',
        track: 'practical',
        note: 'Building and launching production sites',
        relatedProjectIds: ['fix-my-country', 'mycareer', 'homehaven', 'fishing-with-nelson'],
      },
      { name: 'Domain configuration and management', abbr: 'DM', track: 'practical', note: 'Custom domain linking and upkeep' },
      { name: 'DNS configuration', abbr: 'DN', track: 'practical', note: 'Managing DNS records and routing' },
      { name: 'Web hosting', abbr: 'WH', track: 'practical', note: 'Live site hosting administration' },
    ],
  },
  {
    id: 'ai-automation',
    name: 'Artificial Intelligence and Automation',
    description: 'Applied AI prototyping, intelligent feature integration, and workflow automation.',
    track: 'practical',
    skills: [
      { name: 'Google AI Studio', abbr: 'GS', track: 'practical', note: 'AI prototyping and experimentation' },
      {
        name: 'AI-powered application development',
        abbr: 'AI',
        track: 'practical',
        note: 'Building software with intelligent capabilities',
        relatedProjectIds: ['mwalimu'],
      },
      {
        name: 'AI feature integration',
        abbr: 'FI',
        track: 'practical',
        note: 'Incorporating AI workflows into user interfaces',
        relatedProjectIds: ['mwalimu'],
      },
      {
        name: 'AI-assisted content generation',
        abbr: 'CG',
        track: 'practical',
        note: 'Supporting structured drafting and learning content',
        relatedProjectIds: ['mwalimu'],
      },
      { name: 'Workflow automation (n8n)', abbr: 'n8', track: 'practical', note: 'Visual workflow and process automation' },
    ],
  },
  {
    id: 'software-concepts',
    name: 'Software Development and Technical Concepts',
    description: 'Foundational computing concepts spanning BTIT academic study and applied software development principles.',
    track: 'academic',
    skills: [
      { name: 'Object-oriented programming', track: 'academic' },
      { name: 'Data structures and algorithms', track: 'academic' },
      { name: 'Problem-solving and logical thinking', track: 'academic' },
      { name: 'Database management concepts', track: 'academic' },
      { name: 'Systems analysis and design', track: 'academic' },
      {
        name: 'Web application development',
        track: 'practical',
        relatedProjectIds: ['mwalimu', 'fix-my-country', 'mycareer'],
      },
      {
        name: 'Responsive web design',
        track: 'practical',
        relatedProjectIds: ['fishing-with-nelson'],
      },
      { name: 'Networking fundamentals', track: 'academic' },
      { name: 'IP addressing and subnetting', track: 'academic' },
      { name: 'OSI and TCP/IP models', track: 'academic' },
      { name: 'Network devices, protocols and topologies', track: 'academic' },
      { name: 'Computer architecture', track: 'academic' },
      { name: 'Operating systems', track: 'academic' },
    ],
  },
];

export const CORE_COMPETENCIES_CONFIG: string[] = [
  'Software development',
  'Technical problem-solving',
  'Application development',
  'Independent project execution',
  'Requirements analysis',
  'Digital product conceptualization',
  'Database integration',
  'Client-oriented development',
  'Technical research',
  'Software testing and debugging',
  'Technology entrepreneurship',
];

export const EDUCATION_CONFIG = {
  institution: 'Technical University of Mombasa',
  programme: 'Bachelor of Technology in Information Technology (BTIT)',
  shortProgramme: 'B.Tech. in Information Technology',
  status: 'In Progress',
  timeframe: '2025 – Present',
  overview:
    'Undergraduate degree programme developing foundational competency in software engineering principles, programming, computer networking, database and information systems, computer architecture, and web technologies, complemented by independent software development.',
  studyAreas: [
    {
      id: 'programming-sw',
      title: 'Programming and Software Development',
      topics: [
        'Programming fundamentals',
        'C programming',
        'C++ programming',
        'Object-oriented programming concepts',
        'Software development principles',
        'Algorithms and problem-solving',
      ],
    },
    {
      id: 'networking',
      title: 'Computer Networking',
      topics: [
        'Computer network fundamentals',
        'Network architectures',
        'OSI and TCP/IP models',
        'Network topologies',
        'IP addressing and subnetting',
        'Network devices',
        'Network protocols',
        'Wireless networking',
      ],
    },
    {
      id: 'databases',
      title: 'Database and Information Systems',
      topics: [
        'Database management concepts',
        'Data organization',
        'Information systems',
        'Systems analysis and design',
      ],
    },
    {
      id: 'systems',
      title: 'Computer Systems',
      topics: [
        'Computer architecture',
        'Operating systems',
        'Digital electronics',
        'Computer hardware fundamentals',
      ],
    },
    {
      id: 'web',
      title: 'Web Technologies',
      topics: [
        'HTML',
        'CSS',
        'JavaScript',
        'Responsive web development',
      ],
    },
  ] as StudyAreaGroup[],
  academicProjects: [
    'Mwalimu — Educational technology platform focused on interactive learning and tutoring concepts',
    'Fix My Country — Civic engagement and public accountability reporting platform',
    'MyCareer — Career and educational pathway guidance platform',
  ],
};

/**
 * Editable professional certification entries.
 * Leave optional fields blank (`''`) rather than entering unverified dates, IDs, or URLs.
 */
export const CERTIFICATIONS_CONFIG: CertificationItem[] = [
  {
    id: 'micro1-frontier-2026',
    title: 'Frontier Engineering Challenge 2026',
    credential: 'Certificate of Participation',
    issuer: 'micro1',
    recognition: 'Certificate of Participation',
    description:
      'Awarded to Stephen Kariuki in recognition of participation in the micro1 Frontier Engineering Challenge 2026 for contributing ideas, engineering skill, and creativity throughout the challenge.',
    exactCredentialTitle: 'Frontier Engineering Challenge 2026 — Certificate of Participation',
    credentialId: '',
    date: 'Sep 10, 2026',
    expiryDate: '',
    credentialUrl: '/assets/aistudio/m1_6fc96c88.pdf',
    previewPdfUrl: '/assets/aistudio/m1_6fc96c88.pdf',
    signatory: 'Ali Ansari, Founder/CEO',
  },
  {
    id: 'sovrano-ai-cert',
    title: 'Sovrano AI Certificate',
    credential: 'Verified Online Credential',
    issuer: 'Sovrano AI',
    recognition: 'Verified Credential',
    description:
      'Verified credential issued through the Sovrano AI platform. Use the verification link to view the full official certificate record.',
    exactCredentialTitle: 'Sovrano AI Certificate',
    credentialId: 'SOV-DGSJH1DY',
    date: '',
    expiryDate: '',
    credentialUrl:
      'https://app.sovrano.ai/certificate?certId=SOV-DGSJH1DY&utm_source=user&utm_medium=referral&utm_campaign=certificateShare',
  },
];

export const ACHIEVEMENTS_CONFIG: string[] = [];

export const DUMPED_PROJECT_POOL_DESCRIPTION =
  "Ideas built, experiments explored, and projects that didn't make it to the finish line.";

/**
 * Archived, paused, shelved, or discontinued projects and product concepts.
 * Append new entries here to expand the Dumped Project Pool.
 * Only populate `dateAdded` when the date is verified, and only mark status
 * as abandoned if explicitly confirmed.
 */
export const DUMPED_PROJECTS_CONFIG: DumpedProjectItem[] = [
  {
    id: 'alphacv-ai',
    name: 'AlphaCV AI',
    category: 'AI / Career Technology',
    domain: 'ai',
    status: 'Paused / Set Aside',
    dateAdded: '',
    shortDescription:
      'An AI-powered CV creation platform designed to help job seekers build professional, ATS-friendly resumes with 30+ templates and PDF export.',
    descriptionParagraphs: [
      'An AI-powered CV creation platform designed to help job seekers build professional, ATS-friendly resumes. The platform features over 30 professional templates, AI-assisted writing and rewriting, content expansion and shortening, smart professional summaries, skills and keyword optimization, real-time resume previews and PDF export.',
    ],
    featuresHeading: 'Key Features',
    features: [
      { title: 'AI-powered CV generation.' },
      { title: 'ATS-friendly resume optimization.' },
      { title: '30+ professional templates.' },
      { title: 'AI writing and content enhancement.' },
      { title: 'Professional summary generation.' },
      { title: 'Skills and keyword optimization.' },
      { title: 'Real-time preview.' },
      { title: 'PDF export.' },
    ],
    reflection:
      'Exploring structured document workflows, template systems, and AI-assisted writing laid practical groundwork for designing clean, ATS-conscious resume layouts.',
    image: '/src/assets/images/project_alphacv_1797763254498.jpg',
    accentColor: '#374c5c',
    monogram: 'AC',
  },
  {
    id: 'alpha-arena',
    name: 'Alpha Arena',
    category: 'Gaming / Competitive Gaming Platform',
    domain: 'gaming',
    status: 'Concept / Set Aside',
    dateAdded: '',
    shortDescription:
      'A competitive gaming platform concept built around shared lobbies and contribution-based player-versus-player matches.',
    descriptionParagraphs: [
      'Alpha Arena was a competitive gaming platform concept designed to bring players together through contribution-based matches. Players would meet in a shared gaming lobby, find opponents, agree to participate in a match and each contribute a predetermined amount to the match pool.',
      "After the match, the winner would receive 90% of the total pooled contribution, while the remaining 10% would represent the platform's share.",
    ],
    featuresHeading: 'Original Concept and Intended Features',
    features: [
      {
        title: 'Gaming Lobby',
        description:
          'A central virtual meeting place where players could find and meet opponents.',
      },
      {
        title: 'Player Contributions',
        description:
          'Each participating player contributes an agreed amount before a match begins.',
      },
      {
        title: 'Matchmaking',
        description:
          'Players connect with opponents who are ready to compete.',
      },
      {
        title: 'Competitive Matches',
        description:
          'Players compete against each other in supported games.',
      },
      {
        title: 'Winner Takes 90%',
        description:
          'The winner receives 90% of the total match pool.',
      },
      {
        title: 'Platform Share',
        description:
          "The remaining 10% is retained as the platform's share.",
      },
      {
        title: 'Competitive Community',
        description:
          'A gaming environment built around player-versus-player competition.',
      },
    ],
    exampleMatch: {
      heading: 'Example Match',
      summary: 'Two players each contribute KSh100 to illustrate the proposed split.',
      rows: [
        { label: 'Contribution per player', value: 'KSh100', note: '2 players' },
        { label: 'Total match pool', value: 'KSh200' },
        { label: 'Winner receives', value: 'KSh180', note: '90%' },
        { label: 'Platform share', value: 'KSh20', note: '10%' },
      ],
    },
    disclaimer:
      'Important: This was the original proposed business model, not a currently operational betting or payment system. Payment processing, automatic payouts, matchmaking, and game integrations were not completed.',
    reflection:
      'Mapping out Alpha Arena sharpened thinking around marketplace mechanics, fairness rules, platform economics, and the operational complexity required before bringing a real-time competitive platform to production.',
    accentColor: '#3b4252',
    monogram: 'AA',
  },
];
