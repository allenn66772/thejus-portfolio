export const personalInfo = {
  name: "Thejus",
  title: "Senior UI/UX Designer & Product Strategist",
  tagline: "Designing intuitive digital products, scalable design systems, and delightful human-centered experiences.",
  location: "Bangalore, India (Available Worldwide)",
  experienceYears: 6,
  projectsCompleted: 45,
  satisfactionRate: 99,
  awardsCount: 8,
  bio: "I'm Thejus, a multidisciplinary UI/UX Designer with 6+ years of experience transforming complex problem spaces into simple, beautiful, and accessible web & mobile interfaces. I bridge product strategy, deep user research, and pixel-perfect craftsmanship to build products people love.",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
  resumeUrl: "#",
  availableForWork: true,
  email: "thejus.design@example.com",
  socials: {
    dribbble: "https://dribbble.com",
    behance: "https://behance.net",
    figma: "https://figma.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    twitter: "https://twitter.com"
  }
};

export const caseStudies = [
  {
    id: "finpulse-app",
    title: "FinPulse — Next-Gen AI Wealth Management",
    category: "Mobile Apps",
    tags: ["Mobile UX", "AI Interface", "Design System", "Fintech"],
    summary: "Reimagined intelligent investment tracking for 250k+ Gen-Z and millennial investors, reducing portfolio onboarding drop-offs by 42%.",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    client: "FinPulse Global Inc.",
    role: "Lead UI/UX Designer",
    duration: "4 Months",
    year: "2025",
    metrics: [
      { label: "Onboarding Conversion", value: "+42%" },
      { label: "Daily Active Users", value: "180K+" },
      { label: "App Store Rating", value: "4.9 ★" }
    ],
    overview: "FinPulse needed a fresh, intuitive mobile platform that demystifies complex financial analytics with automated AI portfolio insights.",
    problem: "Traditional wealth apps overload users with cryptic tables and technical jargon. Over 65% of first-time investors abandoned the registration process halfway.",
    solution: "Designed a conversational AI onboarding flow, visual heatmaps for risk distribution, and quick micro-investing widgets with dark glassmorphism aesthetics.",
    researchInsights: [
      "82% of surveyed users preferred visual charts over numerical spreadsheets.",
      "Instant micro-feedback during trade execution built user trust by 38%.",
      "Users wanted seamless dark mode for night trading sessions."
    ],
    deliverables: ["User Personas", "Wireframes", "High-Fidelity UI", "Figma Design System", "Interactive Prototype"],
    wireframePreview: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "nexus-design-system",
    title: "Nexus — Enterprise Design System",
    category: "Design Systems",
    tags: ["Design System", "Figma Tokens", "Accessibility", "SaaS"],
    summary: "Created a unified design system of 180+ WCAG AAA compliant components used across 14 product teams, accelerating feature release cycles by 3x.",
    coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1000",
    client: "CloudSphere Tech",
    role: "Design System Architect",
    duration: "6 Months",
    year: "2024",
    metrics: [
      { label: "Design Time Saved", value: "65%" },
      { label: "UI Consistency", value: "100%" },
      { label: "Engineers Onboarded", value: "120+" }
    ],
    overview: "CloudSphere's suite of SaaS applications suffered from inconsistent UI patterns and redundant codebases across multi-regional engineering teams.",
    problem: "Designers were re-creating button components, modals, and tables from scratch. Engineering spent 30% of sprint time resolving visual regressions.",
    solution: "Engineered Nexus — a tokenized, accessible component framework in Figma synced with React Tailwind UI libraries.",
    researchInsights: [
      "Established strict WCAG 2.1 AAA contrast ratios for enterprise accessibility.",
      "Implemented light & dark mode token variables for instant theme switching.",
      "Created interactive Storybook documentation for developer handoff."
    ],
    deliverables: ["Typography & Color Tokens", "Figma Component Library", "Accessibility Guidelines", "Developer Handoff Kit"],
    wireframePreview: "https://images.unsplash.com/photo-1542744094-3a3172720449?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "aura-health-dashboard",
    title: "Aura Health — Clinical Telemedicine Platform",
    category: "SaaS & Web",
    tags: ["Web Dashboard", "Healthcare", "User Research", "Data Viz"],
    summary: "Streamlined clinical patient workflows for doctors and nurses, cutting consultation record entry times from 12 mins down to 4.5 mins.",
    coverImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000",
    client: "AuraCare Health",
    role: "Senior Product Designer",
    duration: "5 Months",
    year: "2024",
    metrics: [
      { label: "Record Entry Speed", value: "2.6x Faster" },
      { label: "Clinician Satisfaction", value: "96%" },
      { label: "User Errors", value: "-78%" }
    ],
    overview: "AuraCare provides AI-assisted diagnostic tools for hospitals. The legacy medical EHR software was cumbersome and visually cluttered.",
    problem: "Clinicians experienced high cognitive fatigue during 12-hour shifts due to dense data layouts and poor hierarchy.",
    solution: "Structured a contextual workspace with auto-suggesting prescription cards, voice-to-text dictation UI, and clean data hierarchy.",
    researchInsights: [
      "Shadowed 15 ER doctors to observe high-stress operational workflows.",
      "Discovered high contrast typography drastically reduced medication reading errors.",
      "One-click action shortcuts saved 20+ clicks per patient chart."
    ],
    deliverables: ["Contextual Inquiry", "Information Architecture", "Desktop Dashboard UI", "Usability Testing Report"],
    wireframePreview: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "horizon-vr-studio",
    title: "Horizon — 3D Spatial Canvas & AR Editor",
    category: "AI & Spatial",
    tags: ["Spatial UI", "3D Interface", "Prototyping", "AR/VR"],
    summary: "Conceptualized gesture-based spatial interfaces for real-time 3D collaborative modeling in WebXR.",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000",
    client: "Horizon Spatial Labs",
    role: "UX Researcher & UI Designer",
    duration: "3 Months",
    year: "2025",
    metrics: [
      { label: "Task Completion", value: "94%" },
      { label: "Spatial Ergonomics", value: "Top Rated" },
      { label: "Community Adoption", value: "45K+" }
    ],
    overview: "An experimental spatial design environment allowing creators to manipulate 3D wireframes with hand gestures and voice triggers.",
    problem: "Standard 2D UI paradigms do not translate directly to 3D spatial environments, causing disorientation and spatial fatigue.",
    solution: "Formulated depth-aware floating palettes, haptic gesture feedback states, and adaptive lighting focus zones.",
    researchInsights: [
      "Kept interactive UI elements within comfortable arm-reach radiuses.",
      "Used subtle parallax glass surfaces to indicate interactive depth.",
      "Minimized visual occlusion of 3D canvas assets."
    ],
    deliverables: ["Spatial Motion Specs", "3D Prototype Scenes", "Gesture Guidelines", "UI Component Kit"],
    wireframePreview: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=800"
  }
];

export const designProcess = [
  {
    step: "01",
    title: "Empathize & Discover",
    subtitle: "Understanding users & business goals",
    description: "Deep dive into user needs through qualitative interviews, competitive benchmarking, user journey mapping, and analytics audit.",
    activities: ["User Interviews", "Stakeholder Alignment", "Competitor Analysis", "Heuristic Evaluation"],
    icon: "Search"
  },
  {
    step: "02",
    title: "Define & Strategy",
    subtitle: "Structuring Information & Flow",
    description: "Transform raw insights into actionable problem statements, user personas, site maps, and task flow diagrams.",
    activities: ["User Personas", "Information Architecture", "User Flow Diagrams", "Jobs-to-be-Done"],
    icon: "Layout"
  },
  {
    step: "03",
    title: "Wireframe & Prototype",
    subtitle: "Bringing ideas to visual life",
    description: "Rapid low-fidelity sketching evolving into pixel-perfect high-fidelity UI components, micro-interactions, and motion prototypes.",
    activities: ["Low-Fi Sketches", "Interactive Prototypes", "Design Systems", "Motion & Animation"],
    icon: "Figma"
  },
  {
    step: "04",
    title: "Test & Validate",
    subtitle: "Continuous refinement & handover",
    description: "Rigorously validate designs with real users through unmoderated usability tests, accessibility audits, and developer handoffs.",
    activities: ["Usability Testing", "A/B Testing", "WCAG Audit", "Developer Handoff"],
    icon: "CheckCircle2"
  }
];

export const skillsData = {
  coreSkills: [
    { name: "User Experience (UX) Design", level: 96 },
    { name: "User Interface (UI) Design", level: 98 },
    { name: "Design Systems & Tokenization", level: 94 },
    { name: "Interactive Prototyping", level: 92 },
    { name: "User Research & Usability Testing", level: 88 },
    { name: "Information Architecture", level: 90 }
  ],
  tools: [
    { name: "Figma & FigJam", category: "Primary Tool", icon: "Figma" },
    { name: "Framer", category: "Interactive Web", icon: "Layout" },
    { name: "Adobe Creative Suite", category: "Graphics & Asset", icon: "Image" },
    { name: "Principle & Lottie", category: "Micro-Animations", icon: "Zap" },
    { name: "Maze & Useberry", category: "Usability Testing", icon: "BarChart3" },
    { name: "Tailwind CSS & HTML5", category: "Front-end Basics", icon: "Code2" }
  ]
};

export const experiences = [
  {
    period: "2023 — Present",
    role: "Lead UI/UX Designer",
    company: "Apex Product Studio",
    location: "Bangalore, India",
    description: "Leading end-to-end design for B2B SaaS platforms and consumer mobile apps. Mentoring 4 junior designers and championing accessibility standards.",
    highlights: ["Created 3 flagship design systems", "Increased product NPS by +28 points", "Reduced design-to-dev handoff times by 40%"]
  },
  {
    period: "2021 — 2023",
    role: "Senior Product Designer",
    company: "Veloce Technologies",
    location: "Remote / Singapore",
    description: "Spearheaded user research and UI refresh for a fintech application serving over 1M+ active users.",
    highlights: ["Redesigned main mobile dashboard", "Conducted 50+ usability test sessions", "Co-authored design system documentation"]
  },
  {
    period: "2019 — 2021",
    role: "UI/UX Designer",
    company: "Pixel Craft Media",
    location: "Bangalore, India",
    description: "Crafted landing pages, mobile apps, and interactive web experiences for e-commerce and healthtech clients.",
    highlights: ["Designed 20+ responsive web projects", "Won Best Digital Agency Design Award 2020"]
  }
];

export const testimonials = [
  {
    quote: "Thejus has an extraordinary ability to translate complex product requirements into visual designs that feel effortless to navigate. He completely elevated our core product.",
    author: "Ananya Sharma",
    role: "VP of Product, FinPulse",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
  },
  {
    quote: "Working with Thejus was a game-changer for our engineering team. His design system structure saved us hundreds of hours and made developer handoff completely seamless.",
    author: "Marcus Vance",
    role: "CTO, CloudSphere Tech",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    quote: "Thejus's attention to subtle micro-interactions and visual hierarchy is world-class. He doesn't just design screens — he crafts unforgettable user experiences.",
    author: "Elena Rostova",
    role: "Design Director, Horizon Spatial Labs",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200"
  }
];
