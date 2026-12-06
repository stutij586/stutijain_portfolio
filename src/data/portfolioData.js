/**
 * Central portfolio content for Stuti Jain.
 * Edit placeholders marked with `[Placeholder: ...]` or `url: null`
 * when you add your GitHub repositories, Figma links, coding handles,
 * or specific project contributions.
 */

export const profile = {
  monogram: 'SJ',
  name: 'Stuti Jain',
  firstName: 'Stuti',
  lastName: 'Jain',
  headline: 'Aspiring Software & Full Stack Developer',
  subheadline:
    'B.Tech Computer Science & Engineering student (3rd Year) at Indore Institute of Science and Technology, building foundational strength in Java, Python, DBMS, and the MERN stack.',
  editionNote: 'Vol. 01 · Indore, India',
  academicYear: '3rd Year · Class of 2028',
  location: 'Indore, Madhya Pradesh, India',
  email: 'stutij586@gmail.com',
  linkedin: 'https://www.linkedin.com/in/stuti-jain-2ab242365',
  github: 'https://github.com/stutij586',
  languages: ['Hindi', 'English'],
  interests: [
    'Software Development',
    'Web Development',
    'Artificial Intelligence',
    'Cybersecurity',
    'Teaching & Knowledge Sharing',
  ],
  personalNote:
    'Outside code and coursework, I enjoy discovering new places, travelling, and unwinding with a thoughtfully written series.',
  targetRoles: [
    'Software Development Intern',
    'Full Stack Developer Intern',
    'MERN Stack Intern',
    'Java Developer Intern',
  ],
};

export const proofPoints = [
  {
    value: '8.26 / 10',
    label: 'Current CGPA',
    detail: 'B.Tech CSE · IIST Indore (RGPV)',
  },
  {
    value: '100%',
    label: 'NPTEL Java Score',
    detail: 'Programming in Java Distinction',
  },
  {
    value: '7',
    label: 'Certifications',
    detail: 'NPTEL & Cisco Networking Academy',
  },
  {
    value: '2× SIH',
    label: 'Hackathon Exposure',
    detail: 'SIH 2025 & 2026 · MLSA Community',
  },
];

export const skillCategories = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'programming', label: 'Programming' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools & CS Core' },
];

export const skills = [
  // Programming
  { name: 'Java', category: 'programming', stage: 'Strong Foundation', note: 'NPTEL 100% score · DSA practice' },
  { name: 'Python', category: 'programming', stage: 'Core Foundation', note: 'Cisco Python Essentials 1 & 2' },
  { name: 'C / C++', category: 'programming', stage: 'Academic Foundation', note: 'Structured & procedural programming' },
  { name: 'DSA in Java', category: 'programming', stage: 'Currently Learning', note: 'Arrays, recursion, problem solving' },

  // Frontend
  { name: 'HTML5 & CSS3', category: 'frontend', stage: 'Currently Learning', note: 'Semantic markup & responsive layout' },
  { name: 'JavaScript (ES6+)', category: 'frontend', stage: 'Currently Learning', note: 'DOM, async logic & fundamentals' },
  { name: 'React.js', category: 'frontend', stage: 'Currently Learning', note: 'Component architecture & hooks' },

  // Backend
  { name: 'Node.js', category: 'backend', stage: 'Currently Learning', note: 'MERN stack runtime exploration' },
  { name: 'Express.js', category: 'backend', stage: 'Currently Learning', note: 'REST API routing & middleware' },
  { name: 'MERN Stack Integration', category: 'backend', stage: 'Currently Learning', note: 'End-to-end web application flow' },

  // Database
  { name: 'DBMS Concepts', category: 'database', stage: 'Core Foundation', note: 'Normalization, schemas & queries' },
  { name: 'MySQL / SQL', category: 'database', stage: 'Foundation & Practicing', note: 'Relational tables & joins' },
  { name: 'MongoDB', category: 'database', stage: 'Currently Learning', note: 'Document modeling for MERN apps' },

  // Tools & CS Core
  { name: 'Object-Oriented Programming', category: 'tools', stage: 'Core Foundation', note: 'Abstraction, inheritance & polymorphism' },
  { name: 'Operating Systems', category: 'tools', stage: 'Academic Core', note: 'Processes, memory & scheduling' },
  { name: 'Networking Basics', category: 'tools', stage: 'Foundation', note: 'Cisco Networking Academy certified' },
  { name: 'Git & GitHub', category: 'tools', stage: 'Practicing', note: 'Version control & collaboration' },
  { name: 'VS Code', category: 'tools', stage: 'Daily Environment', note: 'Primary code editor' },
];

export const learningRoadmap = [
  {
    phase: 'Foundations Strengthened',
    status: 'Active Core',
    items: ['Java (NPTEL 100%)', 'Python', 'Object-Oriented Programming (OOP)', 'Database Management Systems (DBMS)'],
    summary: 'Core university and certified coursework forming the base of my engineering thinking.',
  },
  {
    phase: 'Web & MERN Stack Track',
    status: 'Currently Learning',
    items: ['HTML, CSS & JavaScript', 'React.js', 'Node.js & Express.js', 'SQL & MongoDB'],
    summary: 'Progressing from responsive frontend interfaces to full-stack REST APIs and databases.',
  },
  {
    phase: 'Problem Solving & Internship Prep',
    status: 'In Progress',
    items: ['Data Structures & Algorithms in Java', 'End-to-End Portfolio Projects', 'Git Workflows & Clean Code'],
    summary: 'Building consistent coding practice and translating hackathon ideas into working repositories.',
  },
];

export const projectFilters = [
  { id: 'all', label: 'All Case Studies (4)' },
  { id: 'hackathon', label: 'Hackathon Concepts (2)' },
  { id: 'ongoing', label: 'Ongoing / Academic Concepts (2)' },
];

export const projects = [
  {
    id: 'ai-habit-breaker',
    index: '01',
    filterType: 'ongoing',
    status: 'Ongoing Exploration',
    statusTone: 'amber',
    category: 'Academic Concept · Digital Wellness',
    year: '2025 – Present',
    title: 'AI Habit Breaker',
    subtitle: 'An AI-assisted digital wellness platform concept aimed at recognising and reducing compulsive screen habits.',
    summary:
      'Designed as an academic exploration into digital wellbeing—focusing on habit awareness, usage reflection, and supportive behavioural nudges rather than restrictive blockers.',
    problemStatement:
      'Students and young professionals often struggle with unconscious, repetitive digital consumption that fragments attention, impacts sleep, and creates screen fatigue without clear visibility into trigger patterns.',
    proposedSolution:
      'A web-based digital wellness concept that logs usage triggers, surfaces readable behavioural patterns, and introduces lightweight AI-assisted check-ins and personalized micro-interventions to encourage healthier digital routines.',
    architecture: [
      'Client Layer (Planned): Responsive web interface for habit check-ins, reflection logs, and wellness dashboard views.',
      'Application Logic (Planned): REST API handling user habit entries, streak tracking, and intervention scheduling.',
      'Intelligence & Data Layer (Planned): Pattern classification logic paired with structured user habit storage.',
    ],
    technologies: ['HTML / CSS / JS', 'React.js (Planned)', 'Node.js & Express (Planned)', 'AI / ML Concepts', 'SQL / MongoDB (Planned)'],
    myContribution:
      '[Placeholder: Add your exact contribution here — e.g., problem framing, UI wireframes, literature review, frontend prototype, or backend schema design.]',
    currentStatus:
      'Concept & Early Exploration — Not yet fully implemented. Currently using this idea to practice frontend structuring and full-stack architecture.',
    futureScope: [
      'Build a working MVP with user authentication and daily habit check-in logs.',
      'Add visual weekly insights showing focus windows vs. distraction triggers.',
      'Integrate lightweight rule-based or ML-assisted reflection prompts.',
    ],
    githubUrl: null,
    figmaUrl: null,
  },
  {
    id: 'sih-2026-ner-logistics',
    index: '02',
    filterType: 'hackathon',
    status: 'Hackathon Concept',
    statusTone: 'stone',
    category: 'Smart India Hackathon 2026 · Logistics & Accessibility',
    year: '2026',
    title: 'AI-Based Smart Logistics & Accessibility Intelligence Platform (NER)',
    subtitle: 'Anticipating landslide and flood route disruptions to support safer logistics across India’s North Eastern Region.',
    summary:
      'A Smart India Hackathon 2026 concept focused on terrain-aware route risk assessment and accessibility planning during extreme weather events in the North Eastern Region.',
    problemStatement:
      'Logistics and essential travel in the North Eastern Region (NER) frequently face sudden isolation due to landslides, heavy rainfall, and seasonal flooding, causing delayed supply chains and unsafe rerouting.',
    proposedSolution:
      'An intelligence platform concept that monitors road corridor vulnerability indicators, estimates disruption risk along terrain segments, and assists coordinators in identifying safer, accessible alternate routes.',
    architecture: [
      'Data Ingestion Concept: Weather alerts, historical terrain vulnerability zones, and road condition feeds.',
      'Risk Assessment Engine (Proposed): Corridor scoring model flagging high-risk stretches during monsoon or landslide warnings.',
      'Decision Dashboard (Proposed): Map-centric logistics interface displaying route status, advisories, and alternate paths.',
    ],
    technologies: ['AI-Based Risk Prediction', 'Route Intelligence Concepts', 'Web Dashboard (Planned)', 'Database Modeling', 'Geospatial APIs (Proposed)'],
    myContribution:
      '[Placeholder: Add your exact SIH 2026 team role here — e.g., problem statement breakdown, presentation deck, system flow design, or UI/data research.]',
    currentStatus:
      'Hackathon Concept (SIH 2026) — Ideated and structured for the Smart India Hackathon problem statement; not yet built into a deployed software product.',
    futureScope: [
      'Prototype a dashboard view using sample corridor datasets and mock weather disruption triggers.',
      'Design an alert notification workflow for transport operators and local authorities.',
      'Evaluate open geospatial routing libraries for interactive alternate-path visualization.',
    ],
    githubUrl: null,
    figmaUrl: null,
  },
  {
    id: 'apaar-student-platform',
    index: '03',
    filterType: 'ongoing',
    status: 'Academic Concept',
    statusTone: 'amber',
    category: 'AICTE / Institutional Data Systems',
    year: '2025 – 2026',
    title: 'APAAR-Based Smart Student Data Management & Verification Platform',
    subtitle: 'Organizing and streamlining academic record verification for AICTE-approved institutions using APAAR-linked student IDs.',
    summary:
      'An institutional workflow concept exploring how student academic records can be structured, indexed, and verified cleanly around India’s APAAR ID framework.',
    problemStatement:
      'Academic institutions often manage student credentials, transcripts, and verification requests across disconnected spreadsheets and manual steps, creating delays and inconsistency during audits or placements.',
    proposedSolution:
      'A centralized student data management and verification concept anchored to APAAR-linked student profiles, offering role-based views for students and institutional verifiers with clear audit trails.',
    architecture: [
      'Role-Based Interface (Planned): Separate portals for Student Profile View, Institution Admin, and Verification Desk.',
      'Relational Schema (Planned): Structured SQL/DBMS entities linking APAAR IDs, semester records, and document status.',
      'Verification Workflow (Proposed): Status state machine (Submitted → Under Review → Verified) with timestamped logs.',
    ],
    technologies: ['DBMS & Relational Modeling', 'MySQL / SQL', 'Java / Web Stack (Planned)', 'Verification Workflow Design'],
    myContribution:
      '[Placeholder: Add your exact contribution here — e.g., DBMS entity-relationship design, verification workflow mapping, or frontend form layout.]',
    currentStatus:
      'Academic Concept — Architecture and data flow defined as a conceptual platform; full implementation pending.',
    futureScope: [
      'Implement the core relational schema in MySQL with sample student & institution records.',
      'Build CRUD endpoints in Node.js/Express or Java to simulate verification state transitions.',
      'Add exportable verification summary slips for placement and scholarship checks.',
    ],
    githubUrl: null,
    figmaUrl: null,
  },
  {
    id: 'sih-2025-tourist-safety',
    index: '04',
    filterType: 'hackathon',
    status: 'Hackathon Achievement & Concept',
    statusTone: 'stone',
    category: 'Smart India Hackathon 2025 · Public Safety',
    year: '2025',
    title: 'Smart Tourist Safety Monitoring & Incident Response System',
    subtitle: 'Technology-driven approach to tourist safety monitoring, emergency alerting, and coordinated incident response.',
    summary:
      'Developed as a Smart India Hackathon 2025 participation effort, exploring how timely SOS escalation and location-aware monitoring can improve response coordination for travellers.',
    problemStatement:
      'Tourists visiting unfamiliar or remote regions can face safety risks, delayed emergency communication, and fragmented coordination between travellers, local authorities, and emergency responders.',
    proposedSolution:
      'A conceptual safety monitoring and response coordination system featuring quick SOS alerting, incident status tracking, and responder visibility to shorten response times during emergencies.',
    architecture: [
      'Traveller Companion View (Proposed): One-tap SOS trigger, safety advisories, and emergency contact sync.',
      'Incident Coordination Desk (Proposed): Live alert queue prioritizing active incidents by severity and region.',
      'Communication & Logging Layer (Proposed): Alert dispatch workflow and incident resolution audit log.',
    ],
    technologies: ['Incident Response Workflow', 'Web Application Concepts', 'Database Design', 'Alerting Architecture (Proposed)'],
    myContribution:
      '[Placeholder: Add your exact SIH 2025 contribution here — e.g., ideation, safety workflow research, pitch deck preparation, or UI concept design.]',
    currentStatus:
      'Hackathon Achievement & Concept (SIH 2025) — Completed hackathon ideation and presentation phase; software implementation remains conceptual.',
    futureScope: [
      'Build an interactive frontend prototype demonstrating the SOS trigger and responder queue.',
      'Explore offline-friendly fallback messaging concepts for low-connectivity tourist zones.',
      'Document API contracts for responder status updates.',
    ],
    githubUrl: null,
    figmaUrl: null,
  },
];

export const journeyItems = [
  {
    period: '2026',
    badge: 'Hackathon',
    title: 'Smart India Hackathon (SIH) 2026',
    org: 'Logistics & Accessibility Track',
    description:
      'Worked on the problem statement "AI-Based Smart Logistics and Accessibility Intelligence Platform for North Eastern Region (NER)", researching route disruption risks from landslides and floods and framing safer route-intelligence workflows.',
  },
  {
    period: '2025',
    badge: 'Hackathon',
    title: 'Smart India Hackathon (SIH) 2025',
    org: 'Public Safety & Incident Response Track',
    description:
      'Participated on the problem statement "Smart Tourist Safety Monitoring and Incident Response System", exploring structured emergency alerting and coordinated response mechanisms for travellers.',
  },
  {
    period: 'Community',
    badge: 'Student Ecosystem',
    title: 'Microsoft Learn Student Ambassadors (MLSA)',
    org: 'Student Technology Community',
    description:
      'Part of the Microsoft Learn Student Ambassadors community—engaging with peers, exploring Microsoft learning pathways, and growing through collaborative student tech initiatives.',
  },
];

export const education = [
  {
    period: '2024 – 2028',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Indore Institute of Science and Technology (IIST), Indore',
    board: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal',
    score: 'Current CGPA: 8.26 / 10 (3rd Year)',
  },
  {
    period: '2024',
    degree: 'Higher Secondary (Class XII · CBSE)',
    institution: 'Nahar Global School (NGS)',
    board: 'Central Board of Secondary Education',
    score: '81%',
  },
  {
    period: '2022',
    degree: 'Secondary (Class X · CBSE)',
    institution: 'Nahar Global School (NGS)',
    board: 'Central Board of Secondary Education',
    score: '89%',
  },
];

export const codingProfiles = [
  {
    platform: 'GitHub',
    handle: '@stutij586',
    status: 'Active Profile',
    url: 'https://github.com/stutij586',
    note: 'Source repositories & upcoming full-stack builds',
  },
  {
    platform: 'LeetCode',
    handle: '[Placeholder: Add LeetCode handle]',
    status: 'Profile Link Pending',
    url: null,
    note: 'Practicing Data Structures & Algorithms in Java',
  },
  {
    platform: 'GeeksforGeeks',
    handle: '[Placeholder: Add GfG handle]',
    status: 'Profile Link Pending',
    url: null,
    note: 'Core CS subjects, Java & problem-solving practice',
  },
  {
    platform: 'HackerRank',
    handle: '[Placeholder: Add HackerRank handle]',
    status: 'Profile Link Pending',
    url: null,
    note: 'Java, Python & SQL fundamentals practice',
  },
];

export const certifications = [
  {
    id: 'nptel-java',
    featured: true,
    title: 'Programming in Java',
    issuer: 'NPTEL (IIT Kharagpur / SWAYAM)',
    highlight: '100% Score',
    credentialUrl: null,
    summary:
      'Achieved a 100% score covering core Java syntax, object-oriented design, exception handling, collections, and foundational software engineering practices.',
  },
  {
    id: 'cisco-networking',
    featured: false,
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    highlight: 'Verified Course',
    credentialUrl: null,
  },
  {
    id: 'cisco-python-1',
    featured: false,
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    highlight: 'Verified Course',
    credentialUrl: null,
  },
  {
    id: 'cisco-python-2',
    featured: false,
    title: 'Python Essentials 2',
    issuer: 'Cisco Networking Academy',
    highlight: 'Verified Course',
    credentialUrl: null,
  },
  {
    id: 'cisco-ai',
    featured: false,
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    highlight: 'Verified Course',
    credentialUrl: null,
  },
  {
    id: 'cisco-cyber',
    featured: false,
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    highlight: 'Verified Course',
    credentialUrl: null,
  },
  {
    id: 'cisco-ds',
    featured: false,
    title: 'Introduction to Data Science',
    issuer: 'Cisco Networking Academy',
    highlight: 'Verified Course',
    credentialUrl: null,
  },
];
