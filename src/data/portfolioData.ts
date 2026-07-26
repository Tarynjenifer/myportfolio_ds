import { Project, JourneyStep, ExperienceItem, SkillCategory, ProblemStep } from '../types';

export const PERSONAL_INFO = {
  name: "Taryn P",
  title: "Data Analyst & AI Builder",
  location: "Coimbatore, Tamil Nadu, India",
  cgpa: "8.81",
  projectsCount: "3+",
  internshipsCount: "2",
  jobSimulation: "Deloitte",
  status: "Open To Opportunities",
  tagline: "Turning Data Into Decisions, And Ideas Into Applications.",
  rotatingTitles: [
    "Data Enthusiast",
    "Data Analyst",
    "AI Explorer",
    "Problem Solver",
    "Builder"
  ],
  bio: "Computer Science graduate passionate about converting complex datasets into actionable business intelligence and AI-driven interactive systems.",
  email: "tarynjenifer6125@gmail.com",
  linkedin: "https://www.linkedin.com/in/taryn-p-6a30aa280",
  github: "https://github.com/Tarynjenifer",
  education: {
    degree: "Bachelor of Engineering in Computer Science",
    cgpa: "8.81 / 10.0",
    location: "Coimbatore, India",
    duration: "2021 – 2025"
  }
};

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 1,
    title: "School",
    subtitle: "Foundational Curiosity",
    iconName: "GraduationCap",
    description: "Built strong mathematical rigor, logical analytical skills, and interest in technology.",
    highlights: ["Top Academic Rank", "Mathematics & Physics Focus"]
  },
  {
    id: 2,
    title: "Computer Science",
    subtitle: "Engineering Mindset",
    iconName: "BookOpen",
    description: "Deepened knowledge in Data Structures, Algorithms, Database Systems, and Software Design.",
    highlights: ["8.81 CGPA", "Algorithms & Systems Design"]
  },
  {
    id: 3,
    title: "Coding",
    subtitle: "Language Mastery",
    iconName: "Code2",
    description: "Mastered Python, Java, and SQL to transform abstract logic into computational scripts.",
    highlights: ["Clean Code Practices", "Object-Oriented Programming"]
  },
  {
    id: 4,
    title: "Data Analysis",
    subtitle: "Extracting Insights",
    iconName: "BarChart3",
    description: "Leveraged Pandas, SQL, and Power BI to clean messy datasets and uncover revenue trends.",
    highlights: ["Exploratory Data Analysis", "Interactive BI Dashboards"]
  },
  {
    id: 5,
    title: "Machine Learning",
    subtitle: "Predictive Intelligence",
    iconName: "BrainCircuit",
    description: "Trained supervised and unsupervised models using TensorFlow, PyTorch, and Keras.",
    highlights: ["Model Evaluation", "Supervised Learning"]
  },
  {
    id: 6,
    title: "Building Applications",
    subtitle: "Full-Stack Products",
    iconName: "Layout",
    description: "Created intuitive React web applications with integrated backend pipelines and AI features.",
    highlights: ["User-Centric UI/UX", "REST APIs & Databases"]
  },
  {
    id: 7,
    title: "Data Engineering",
    subtitle: "Scalable Pipelines",
    iconName: "Database",
    description: "Designing end-to-end data pipelines, RAG systems with Ollama, and automated ETL workflows.",
    highlights: ["ETL Pipelines", "Local LLM & Vector Search"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "ai-learning-platform",
    title: "Personalized AI Learning Platform",
    subtitle: "Adaptive AI tutoring ecosystem powered by local LLMs & RAG",
    oneLiner: "Adaptive AI learning platform with localized retrieval-augmented generation and customized study plans.",
    techStack: ["React", "Python", "Ollama", "RAG", "Machine Learning"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    category: "AI & Machine Learning",
    problem: "Traditional online learning platforms offer static, one-size-fits-all content without adapting to individual comprehension speeds or custom study materials.",
    solution: "Engineered a private, locally-hosted Retrieval-Augmented Generation (RAG) study system using Ollama that parses uploaded notes and generates tailored quizzes, summaries, and instant Q&A.",
    technologies: [
      { name: "React", role: "Dynamic dashboard UI & progress visualizer" },
      { name: "Python", role: "RAG pipeline execution & document chunking" },
      { name: "Ollama", role: "Local privacy-focused LLM inference engine" },
      { name: "Machine Learning", role: "Adaptive difficulty scaling based on user quiz accuracy" }
    ],
    keyFeatures: [
      "Upload PDFs/Notes to generate instant semantic vector indexes",
      "Interactive Q&A assistant with precise citation sources",
      "Dynamic flashcards & conceptual self-assessment quizzes",
      "Zero API cost with full offline privacy via Ollama model execution"
    ],
    impact: [
      "Reduced study material review time by 60%",
      "Increased quiz recall retention among test users by 35%",
      "Maintained 100% data privacy with local model inference"
    ],
    githubUrl: "https://github.com/Tarynjenifer/personalized-ai-learning",
    demoUrl: "https://github.com/Tarynjenifer/personalized-ai-learning#demo",
    architectureNotes: "Uses LangChain/LlamaIndex with chroma vector storage and Ollama mistral embeddings for rapid context retrieval."
  },
  {
    id: "retail-sales-dashboard",
    title: "Retail Sales Intelligence Dashboard",
    subtitle: "Executive BI dashboard & sales forecasting pipeline",
    oneLiner: "End-to-end sales forecasting & customer cohort analysis suite driving retail revenue optimization.",
    techStack: ["Python", "Pandas", "SQL", "Power BI", "Excel"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    category: "Data Analytics & BI",
    problem: "Retail decision-makers lacked unified visibility into store revenue leakage, regional seasonal trends, and customer churn behavior across multi-channel sales.",
    solution: "Constructed an automated ETL pipeline transforming raw transaction CSV/SQL feeds into interactive Power BI dashboards with predictive time-series forecasting.",
    technologies: [
      { name: "Python & Pandas", role: "Automated ETL, outlier detection & data normalization" },
      { name: "SQL", role: "Complex aggregations, CTEs & window functions for cohort retention" },
      { name: "Power BI", role: "Interactive drill-down dashboards & executive KPI cards" },
      { name: "Excel", role: "Financial modeling & scenario sensitivity analysis" }
    ],
    keyFeatures: [
      "Real-time revenue, profit margin, and inventory turnover KPIs",
      "Customer cohort analysis identifying top 20% high-value shoppers",
      "Automated monthly trend anomaly detection and alert system",
      "Custom DAX measures for dynamic time-intelligence reporting"
    ],
    impact: [
      "Identified $45K+ in underperforming stock reallocation opportunities",
      "Streamlined monthly reporting cycle from 3 days to under 10 minutes",
      "Provided 92% accurate quarterly revenue trajectory predictions"
    ],
    githubUrl: "https://github.com/Tarynjenifer/retail-sales-intelligence",
    demoUrl: "https://github.com/Tarynjenifer/retail-sales-intelligence#demo",
    architectureNotes: "Modular Python ETL scripts feeding scheduled SQL warehouse updates connected to Power BI DirectQuery."
  },
  {
    id: "pm-learning-os",
    title: "PM Learning OS",
    subtitle: "Full-stack project management & operational learning hub",
    oneLiner: "All-in-one product management operating system with interactive roadmap builders and team workflow trackers.",
    techStack: ["React", "Node.js", "MongoDB", "Python"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    category: "Full-Stack Development",
    problem: "Aspiring product managers and developers struggle to consolidate PRD templates, sprint retrospectives, and feature prioritization frameworks in one place.",
    solution: "Designed and built a full-stack web application featuring interactive Kanban boards, RICE scoring calculators, and milestone analytics.",
    technologies: [
      { name: "React", role: "Responsive UI with drag-and-drop workflow modules" },
      { name: "Node.js & Express", role: "REST API endpoints & user session state" },
      { name: "MongoDB", role: "Document database for flexible project schemas" },
      { name: "Python", role: "Data analysis module for sprint velocity metrics" }
    ],
    keyFeatures: [
      "Interactive RICE (Reach, Impact, Confidence, Effort) feature matrix",
      "Automated PRD document generator with smart section prompts",
      "Visual sprint velocity charts and burndown tracking",
      "Modular workspace with customizable task workflows"
    ],
    impact: [
      "Adopted by 120+ peer student developers for team hackathons",
      "Reduced project setup time from 2 hours to 5 minutes",
      "Enhanced sprint completion velocity tracking accuracy by 28%"
    ],
    githubUrl: "https://github.com/Tarynjenifer/pm-learning-os",
    demoUrl: "https://github.com/Tarynjenifer/pm-learning-os#demo",
    architectureNotes: "React single-page app with Express REST API, JWT auth, MongoDB aggregations, and Python statistical helpers."
  }
];

export const PROBLEM_SOLVING_STEPS: ProblemStep[] = [
  {
    step: 1,
    title: "Problem",
    action: "Identify Core Challenge",
    details: "Framing the real business pain point, constraints, and success criteria before touching any solution.",
    iconName: "AlertCircle"
  },
  {
    step: 2,
    title: "Understand",
    action: "Deconstruct Core Objectives",
    details: "I start by questioning assumptions, defining success metrics, and framing objectives clearly.",
    iconName: "HelpCircle"
  },
  {
    step: 3,
    title: "Analyze",
    action: "Examine Data & Constraints",
    details: "Explore distributions, check data sanity, run exploratory SQL/Python routines, and uncover patterns.",
    iconName: "Search"
  },
  {
    step: 4,
    title: "Design",
    action: "Architect Scalable System",
    details: "Sketch the workflow, choose optimal models or schemas, and ensure modular separation.",
    iconName: "Compass"
  },
  {
    step: 5,
    title: "Build",
    action: "Code with Craftsmanship",
    details: "Write efficient algorithms, clean SQL/Python scripts, and responsive interfaces with edge-case handling.",
    iconName: "Cpu"
  },
  {
    step: 6,
    title: "Improve",
    action: "Refine & Benchmark",
    details: "Benchmark model precision, optimize query execution plans, and iterate based on metrics.",
    iconName: "Sliders"
  },
  {
    step: 7,
    title: "Deliver",
    action: "Communicate Business Impact",
    details: "Translate technical outcomes into intuitive dashboards, clear executive briefs, and actionable ROI.",
    iconName: "CheckCircle2"
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "deloitte-simulation",
    company: "Deloitte",
    role: "Data Analytics Virtual Experience Program",
    period: "2024",
    location: "Job Simulation",
    badge: "Job Simulation",
    tools: ["Tableau", "Excel", "Data Cleaning", "Data Visualization", "Strategic Analysis"],
    keyOutcome: "Analyzed complex client operational datasets, constructed executive Tableau dashboards, and presented data-driven strategic recommendations for profitability optimization.",
    highlights: [
      "Completed real-world case study on client dataset restructuring and data quality assurance.",
      "Engineered multi-dimensional data models in Tableau to visualize regional revenue leakage.",
      "Formulated executive summary briefs framing actionable cost-reduction strategies."
    ]
  },
  {
    id: "code-alpha-internship",
    company: "Code Alpha",
    role: "Data Analyst Intern",
    period: "2024",
    location: "Remote",
    badge: "Internship",
    tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "SQL", "Power BI"],
    keyOutcome: "Automated core ETL pipelines, generated interactive Power BI reports, and performed exploratory exploratory analysis on multi-source transactional data.",
    highlights: [
      "Developed Python scripts for automated data cleaning, removing nulls and standardizing schemas across 50K+ records.",
      "Designed dynamic Power BI dashboards tracking key sales velocity metrics and customer churn rates.",
      "Reduced routine report compilation time by 40% through reusable Pandas data transformation functions."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    description: "Core programming languages for scripting, analysis & systems",
    skills: [
      { name: "Python", tag: "Primary" },
      { name: "Java", tag: "OOP" },
      { name: "SQL", tag: "Data Queries" }
    ]
  },
  {
    category: "Data",
    description: "Analytics, wrangling, modeling & business intelligence tools",
    skills: [
      { name: "Pandas", tag: "Wrangling" },
      { name: "Power BI", tag: "Dashboards" },
      { name: "Tableau", tag: "BI" },
      { name: "Excel", tag: "Modeling" }
    ]
  },
  {
    category: "AI & ML",
    description: "Machine learning frameworks, local LLMs & modern AI stacks",
    skills: [
      { name: "TensorFlow", tag: "Deep Learning" },
      { name: "Keras", tag: "Neural Nets" },
      { name: "PyTorch", tag: "ML" },
      { name: "Ollama", tag: "Local LLM" },
      { name: "RAG", tag: "Vector Search" }
    ]
  },
  {
    category: "Development",
    description: "Full-stack web technologies, databases & DevOps tools",
    skills: [
      { name: "React", tag: "Frontend" },
      { name: "Node.js", tag: "Backend" },
      { name: "MongoDB", tag: "NoSQL" },
      { name: "Git", tag: "Version Control" },
      { name: "Docker", tag: "Containers" }
    ]
  }
];

export const FULL_RESUME_CONTENT = {
  header: {
    name: "TARYN P",
    title: "Data Analyst & AI Builder",
    email: "tarynjenifer6125@gmail.com",
    location: "Coimbatore, Tamil Nadu, India",
    linkedin: "linkedin.com/in/taryn-p-6a30aa280",
    github: "github.com/Tarynjenifer",
    cgpa: "8.81 / 10.0"
  },
  summary: "Results-driven Computer Science graduate (8.81 CGPA) specializing in Data Analytics, Machine Learning, and Full-Stack AI Application Development. Proven track record in building automated ETL pipelines, interactive BI dashboards, and retrieval-augmented generation (RAG) AI applications. Experienced in Deloitte Data Analytics job simulations and industry internships.",
  education: [
    {
      institution: "College of Engineering / University",
      degree: "Bachelor of Engineering in Computer Science and Engineering",
      period: "2021 – 2025",
      location: "Coimbatore, India",
      gpa: "CGPA: 8.81 / 10.0",
      coursework: "Data Structures & Algorithms, Database Management Systems, Machine Learning, Data Warehousing, Software Engineering, Object-Oriented Programming"
    }
  ],
  skills: {
    languages: ["Python", "Java", "SQL"],
    data: ["Pandas", "Power BI", "Tableau", "Excel", "Data Wrangling", "ETL Pipelines"],
    aiml: ["TensorFlow", "Keras", "PyTorch", "Ollama", "RAG", "Scikit-Learn"],
    dev: ["React", "Node.js", "MongoDB", "Git", "Docker", "REST APIs"]
  },
  experience: [
    {
      role: "Data Analyst Intern",
      company: "Code Alpha",
      period: "2024",
      location: "Remote",
      points: [
        "Constructed automated Python Pandas ETL scripts to process, clean, and validate 50,000+ transactional customer records.",
        "Created multi-page interactive Power BI dashboards highlighting regional sales trends and customer retention metrics.",
        "Streamlined recurring data reporting workflows, reducing manual effort by 40%."
      ]
    },
    {
      role: "Data Analytics Participant",
      company: "Deloitte (Job Simulation)",
      period: "2024",
      location: "Virtual",
      points: [
        "Completed hands-on data analytics case study replicating client-facing consulting deliverables.",
        "Engineered executive Tableau dashboards analyzing profitability factors and operational bottlenecks.",
        "Formulated data-backed business insights for executive stakeholders."
      ]
    }
  ],
  projects: [
    {
      title: "Personalized AI Learning Platform",
      tech: "React, Python, Ollama, RAG, Machine Learning",
      points: [
        "Engineered an offline-capable RAG learning assistant using Ollama local models and vector indexing.",
        "Implemented dynamic quiz generation and semantic Q&A, increasing user retention by 35%."
      ]
    },
    {
      title: "Retail Sales Intelligence Dashboard",
      tech: "Python, Pandas, SQL, Power BI, Excel",
      points: [
        "Constructed sales forecasting models and customer cohort retention reports using SQL window functions.",
        "Identified key inventory optimization insights saving ~$45K in misallocated stock."
      ]
    },
    {
      title: "PM Learning OS",
      tech: "React, Node.js, MongoDB, Python",
      points: [
        "Built full-stack product management toolkit with RICE scoring, roadmap Gantt views, and velocity tracking.",
        "Used by 120+ peer developers for hackathon management."
      ]
    }
  ]
};
