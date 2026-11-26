const currentDate = new Date();
const buildVersion = `${currentDate.getFullYear()}.${String(currentDate.getMonth() + 1).padStart(2, "0")}`;

export const portfolioData = {
  personal: {
    name: "Yokeshwaran S",
    brandPrefix: "YOKESH",
    brandSuffix: "DEV",
    role: "Full-Stack Developer",
    statusText: "AVAILABLE FOR THE RIGHT OPPORTUNITY",
    buildVersion,
    tagline: "Building ideas into real-world software.",
    bio: "I'm Yokeshwaran S — a full-stack developer focused on building thoughtful digital products, dependable backend systems and interfaces that feel as good as they work.",
    basedIn: "India",
    email: "ykyokeshwaran@gmail.com",
    github: "https://github.com/Yokeshwaran1411",
    linkedin: "https://www.linkedin.com/in/1411yokeshwaran/",
    resumeUrl: "https://drive.google.com/file/d/1DI76tw3u5-hMgkJAS2Ibrgt8Rn1h9GPX/view?usp=sharing",
  },
  
  navLinks: [
    { label: "./about", href: "#about" },
    { label: "./journey", href: "#journey" },
    { label: "./stack", href: "#stack" },
    { label: "./projects", href: "#projects" },
    { label: "./contact", href: "#contact" }
  ],

  developerConfig: [
    { label: "ROLE", value: "FULL-STACK DEVELOPER" },
    { label: "FOCUS", value: "PRODUCT ENGINEERING" },
    { label: "FRONTEND", value: "REACT · JAVASCRIPT" },
    { label: "BACKEND", value: "NODE · PYTHON · JAVA" },
    { label: "DATABASE", value: "MYSQL · SQL" },
    { label: "WORKFLOW", value: "GIT · DOCKER · LINUX" },
    { label: "BASED IN", value: "INDIA" }
  ],

  journey: [
    {
      period: "NOV 2024 — NOW",
      type: "experience",
      badge: "Full-time",
      title: "Junior Software Developer",
      subtitle: "Giottus Crypto Platform · Chennai, Tamilnadu",
      description: "Building and shipping product features across the full stack — from AI-powered prediction systems and CMS workflows to INR Futures trading and cloud infrastructure.",
      highlights: [
        "Built an AI-powered Price Prediction system by integrating an external AI provider with configurable prompts and backend workflows to deliver market prediction insights to users.",
        "Automated recurring data and AI-processing workflows with Node.js and Cron jobs, removing manual execution and keeping prediction data up to date.",
        "Extended Strapi CMS workflows for content publishing, author management, tagging, and blog administration.",
        "Developed Authors, Tags, and new content pages for the Giottus Blog, improving content organization and discoverability.",
        "Revamped existing React.js pages and improved UI components, enhancing usability across user-facing screens.",
        "Implemented features for INR Futures trading, enabling leveraged crypto trading with INR-based pricing for Indian users.",
        "Set up and maintained Docker-based development environments and wrote Linux shell scripts to automate setup, testing, and routine operational tasks.",
        "Worked with Amazon S3 for cloud file and object storage in application workflows."
      ],
      chips: ["React", "Node.js", "Strapi", "MySQL", "Docker", "AWS S3", "AI APIs", "Cron Jobs","JSP", "Java", "Spring Boot","Flask", "Python"]
    },
    {
      period: "2023 — 2024",
      type: "experience",
      badge: "Internship",
      title: "Intern — IoT Domain",
      subtitle: "Vaayusastra, IIT",
      description: "Worked on IoT-related projects during the final year internship, gaining hands-on experience with connected systems and embedded workflows.",
      highlights: [
        "Worked on IoT-related projects during the internship."
      ],
      chips: ["IoT", "Embedded Systems"]
    },
    {
      period: "AUG 2021 — JUN 2024",
      type: "education",
      badge: "CGPA: 7.63",
      title: "Bachelor of Engineering in Computer Science",
      subtitle: "Government College of Engineering, Dharmapuri",
      description: "Built a strong foundation in programming, data structures, databases, software engineering and problem-solving while exploring full-stack development through hands-on projects.",
      highlights: [],
      chips: ["Computer Science", "Java", "Python", "Web Development", "DSA","HTML", "CSS", "JavaScript", "React"]
    },
    {
      period: "ONGOING",
      type: "growth",
      badge: "∞",
      title: "Continuous learning loop",
      subtitle: "Self-driven · Side projects · Open source",
      description: "Experimenting with new technologies, strengthening engineering fundamentals and building side projects to turn ideas into working software.",
      highlights: [],
      chips: ["LEARN", "BUILD", "ITERATE"]
    }
  ],

  techStack: [
    {
      category: "/01 — INTERFACE",
      title: "Frontend Engineering",
      details: ["React.js · JavaScript (ES6+) · HTML5 · CSS3", "Tailwind CSS · Bootstrap · jQuery · DataTables"]
    },
    {
      category: "/02 — APPLICATION",
      title: "Backend & Microservices",
      details: ["Node.js · Express.js · Python · Flask", "Java · Spring Boot · REST APIs · Middleware"]
    },
    {
      category: "/03 — DATA",
      title: "Databases & Headless CMS",
      details: ["MySQL · MongoDB · Strapi CMS", "Schema design, queries & CRUD architectures"]
    },
    {
      category: "/04 — OPERATIONS",
      title: "DevOps & Cloud Tools",
      details: ["Docker · Linux · AWS S3 · Postman", "Git · Bitbucket · Cron Jobs · Shell Scripting"]
    },
    {
      category: "/05 — AI & AUTOMATION",
      title: "AI Systems & Integrations",
      details: ["AI API Integration · Prompt Engineering", "AI Stock Price Prediction · Configurable Workflows · Third-Party APIs"]
    },
    {
      category: "/06 — PRINCIPLES",
      title: "Engineering Execution",
      details: ["Clean Architecture · System Reliability", "Performance optimization · Iterative delivery"]
    }
  ],

  detailedSkills: [
    {
      id: "react",
      name: "React.js",
      category: "frontend",
      badge: "Core UI",
      level: 70,
      desc: "Component lifecycle, custom hooks, context state & high-performance single page apps."
    },
    {
      id: "javascript",
      name: "JavaScript (ES6+)",
      category: "frontend",
      badge: "Core Lang",
      level: 70,
      desc: "Async/await, closures, prototypes, event loop mechanics & DOM optimization."
    },
    {
      id: "html5",
      name: "HTML5",
      category: "frontend",
      badge: "Markup",
      level: 72,
      desc: "Semantic elements, web accessibility standards, modern form controls & SEO structure."
    },
    {
      id: "css3",
      name: "CSS3",
      category: "frontend",
      badge: "Styles",
      level: 68,
      desc: "Flexbox, CSS Grid systems, keyframe animations, CSS variables & fluid layouts."
    },
    {
      id: "tailwind",
      name: "Tailwind CSS",
      category: "frontend",
      badge: "Utility CSS",
      level: 67,
      desc: "Utility-first design architecture, custom theme configurations & rapid responsive UI."
    },
    {
      id: "bootstrap",
      name: "Bootstrap",
      category: "frontend",
      badge: "Framework",
      level: 65,
      desc: "Responsive grid systems, modular components, utilities & custom Sass overrides."
    },
    {
      id: "jquery",
      name: "jQuery",
      category: "frontend",
      badge: "DOM Tool",
      level: 58,
      desc: "DOM manipulation, cross-browser compatibility handling, AJAX helpers & plugins."
    },
    {
      id: "datatables",
      name: "DataTables",
      category: "frontend",
      badge: "Data Grid",
      level: 60,
      desc: "Interactive data visualization, server-side pagination, sorting, filtering & exports."
    },

    // BACKEND (8) — Medium only (50% - 60%)
    {
      id: "nodejs",
      name: "Node.js",
      category: "backend",
      badge: "Runtime",
      level: 58,
      desc: "Asynchronous event-driven backend services, stream processing & high-throughput I/O."
    },
    {
      id: "express",
      name: "Express.js",
      category: "backend",
      badge: "Framework",
      level: 57,
      desc: "Scalable routing, custom middleware stacks, authentication & JSON microservices."
    },
    {
      id: "python",
      name: "Python",
      category: "backend",
      badge: "Core Lang",
      level: 56,
      desc: "Backend services, data parsing, machine learning pipelines & scripting automation."
    },
    {
      id: "flask",
      name: "Flask",
      category: "backend",
      badge: "Microframework",
      level: 53,
      desc: "Lightweight modular Python APIs, application blueprints & REST microservices."
    },
    {
      id: "java",
      name: "Java",
      category: "backend",
      badge: "OOP Lang",
      level: 52,
      desc: "Object-oriented programming, data structures, multithreading & enterprise design patterns."
    },
    {
      id: "springboot",
      name: "Spring Boot",
      category: "backend",
      badge: "Enterprise",
      level: 50,
      desc: "Enterprise REST controllers, dependency injection, JPA repository patterns & security."
    },
    {
      id: "restapi",
      name: "REST API Development",
      category: "backend",
      badge: "Architecture",
      level: 60,
      desc: "Stateless API design, contract definitions, HTTP semantics, JSON validation & rate limiting."
    },
    {
      id: "middleware",
      name: "Backend Middleware",
      category: "backend",
      badge: "Pipeline",
      level: 55,
      desc: "Request interceptors, JWT authorization, centralized error handling & CORS management."
    },

    // DATABASE & CMS (3) — Medium (52% - 58%)
    {
      id: "mysql",
      name: "MySQL",
      category: "database",
      badge: "RDBMS",
      level: 58,
      desc: "Relational schema modeling, multi-table joins, indexing strategies & ACID transactions."
    },
    {
      id: "mongodb",
      name: "MongoDB",
      category: "database",
      badge: "NoSQL",
      level: 52,
      desc: "Document-oriented schemas, aggregation pipelines, BSON queries & flexible JSON stores."
    },
    {
      id: "strapi",
      name: "Strapi CMS",
      category: "database",
      badge: "Headless CMS",
      level: 56,
      desc: "Headless content modeling, role-based access control, custom endpoints & webhooks."
    },

    // DEVOPS & TOOLS (8) — (50% - 64%)
    {
      id: "docker",
      name: "Docker",
      category: "devops",
      badge: "Containers",
      level: 52,
      desc: "Containerizing services, multi-stage Dockerfiles, image optimization & docker-compose."
    },
    {
      id: "linux",
      name: "Linux",
      category: "devops",
      badge: "OS & Shell",
      level: 56,
      desc: "Unix system navigation, permissions, process monitoring, systemd services & SSH management."
    },
    {
      id: "awss3",
      name: "AWS S3",
      category: "devops",
      badge: "Cloud Storage",
      level: 50,
      desc: "Cloud object storage, presigned upload URLs, bucket access policies & CDN distribution."
    },
    {
      id: "git",
      name: "Git",
      category: "devops",
      badge: "VCS",
      level: 64,
      desc: "Atomic commits, interactive rebasing, merge workflows & repository maintenance."
    },
    {
      id: "bitbucket",
      name: "Bitbucket",
      category: "devops",
      badge: "Collab",
      level: 55,
      desc: "Code reviews, pull request workflows, branch protection policies & team management."
    },
    {
      id: "cron",
      name: "Cron Jobs",
      category: "devops",
      badge: "Automation",
      level: 54,
      desc: "Automated recurring schedules, database backups, log rotations & background workers."
    },
    {
      id: "shell",
      name: "Shell Scripting",
      category: "devops",
      badge: "CLI Script",
      level: 52,
      desc: "Bash automation, deployment sequences, log parsing & environment orchestration."
    },
    {
      id: "postman",
      name: "Postman",
      category: "devops",
      badge: "API Testing",
      level: 62,
      desc: "Automated API test collections, pre-request scripts, mock servers & documentation."
    },

    // AI & INTEGRATIONS (5) — (55% - 63%)
    {
      id: "aiapi",
      name: "AI API Integration",
      category: "ai",
      badge: "LLM Systems",
      level: 62,
      desc: "Connecting leading AI providers (OpenAI, Gemini, Anthropic) into web apps and services."
    },
    {
      id: "stockai",
      name: "AI-Powered Stock Price Prediction",
      category: "ai",
      badge: "Predictive",
      level: 58,
      desc: "Financial data aggregation, prompt-conditioned inference models & prediction dashboards."
    },
    {
      id: "prompteng",
      name: "Prompt Engineering",
      category: "ai",
      badge: "Reasoning",
      level: 63,
      desc: "Structured schema outputs, few-shot prompting, system guardrails & context optimization."
    },
    {
      id: "aiworkflows",
      name: "Configurable AI Workflows",
      category: "ai",
      badge: "Orchestration",
      level: 56,
      desc: "Dynamic pipeline stages, fallback policies, streaming responses & agentic hooks."
    },
    {
      id: "thirdparty",
      name: "Third-Party API Integration",
      category: "ai",
      badge: "Ecosystem",
      level: 60,
      desc: "Payment processing, authentication providers, webhooks & external service integrations."
    }
  ],

  projects: [
    {
      id: "01",
      badge: "[ AI SERVICE / CONCEPT ]",
      title: "Stock GPT",
      description: "An AI-assisted Indian stock market prediction experience, connecting an AI provider, configurable prompt workflows and a focused interface through backend services.",
      chips: ["React", "Node.js", "AI API"],
      visualType: "orb",
      link: "#contact",
      linkLabel: "Inspect Project"
    },
    {
      id: "02",
      badge: "[ WEB APPLICATION ]",
      title: "KEPT",
      description: "A subscription management application concept with authentication, backend APIs, MySQL data and a clean dashboard direction.",
      chips: ["Express", "MySQL", "React"],
      visualType: "code",
      codeSnippet: "const plan = await getSubscriptions();\nrenderDashboard(plan);\n// keep everything in sync",
      link: "#contact",
      linkLabel: "Inspect Project"
    },
    {
      id: "03",
      badge: "[ CONTENT PLATFORM ]",
      title: "Blog & publishing workflows",
      description: "CMS-powered blog experiences with author and tag management, publishing workflows, content discovery and SEO improvements.",
      chips: ["Strapi", "JavaScript", "SEO"],
      visualType: "orb-small",
      link: "#contact",
      linkLabel: "Inspect Project"
    },
    {
      id: "04",
      badge: "[ ADD YOUR NEXT PROJECT ]",
      title: "More in the pipeline",
      description: "Use this slot for another strong project with a clear problem statement, your contribution and measurable impact.",
      chips: ["YOUR STACK", "YOUR IMPACT"],
      visualType: "code",
      codeSnippet: "POST /api/v1/feature\n200 OK · response_time: optimized\n// your next build goes here",
      link: "#contact",
      linkLabel: "Get in Touch"
    }
  ],

  processSteps: [
    {
      id: "stage-1",
      step: "01 / ANALYZE",
      title: "Understand",
      subtitle: "Discovery & Scope",
      status: "VERIFIED",
      command: "$ spec-check --scope=production --benchmark",
      description: "Clarify user needs, system bottlenecks, constraints and measurable success criteria before writing code.",
      artifacts: ["Scope Matrix", "Latency < 200ms", "User Flows"],
      metric: "100% ALIGNED",
      logs: [
        "[00:01] Parsing requirements.md ... OK",
        "[00:02] Establishing API contract definitions & edge cases ... OK",
        "[00:03] Discovery complete — 0 ambiguities found."
      ]
    },
    {
      id: "stage-2",
      step: "02 / DESIGN",
      title: "Architect",
      subtitle: "Schema & System Design",
      status: "VERIFIED",
      command: "$ schema-validate --db=mysql --api=rest",
      description: "Plan database schemas, state management, security boundaries and responsive component hierarchy.",
      artifacts: ["Normalized Tables", "REST Endpoints", "Component Tree"],
      metric: "ZERO TECH DEBT",
      logs: [
        "[00:04] Validating database schemas & indexing strategies ... OK",
        "[00:05] Designing modular React component hierarchy ... OK",
        "[00:06] Architecture blueprint signed off."
      ]
    },
    {
      id: "stage-3",
      step: "03 / BUILD",
      title: "Implement",
      subtitle: "Engineering & Testing",
      status: "VERIFIED",
      command: "$ vite build && test-runner --coverage",
      description: "Develop in focused test-driven iterations, write defensive middleware, and optimize bundle assets.",
      artifacts: ["Clean Codebase", "Zero Lint Errors", "Optimized Build"],
      metric: "0 ERRORS",
      logs: [
        "[00:07] Compiling frontend & backend services ... OK",
        "[00:08] Running integration test suites ... ALL PASS",
        "[00:09] Build assets minified & tree-shaken."
      ]
    },
    {
      id: "stage-4",
      step: "04 / SHIP",
      title: "Improve",
      subtitle: "Deploy & Observe",
      status: "ACTIVE",
      command: "$ docker-compose up -d --healthcheck",
      description: "Deploy with zero downtime, monitor error metrics, collect telemetry and continuously iterate.",
      artifacts: ["Dockerized App", "Live Telemetry", "Iteration Loop"],
      metric: "99.9% HEALTH",
      logs: [
        "[00:10] Container image tagged & pushed ... OK",
        "[00:11] Health check probe /healthz returned 200 OK ... ACTIVE",
        "[00:12] Continuous telemetry streaming live."
      ]
    }
  ],

  footer: {
    year: new Date().getFullYear(),
    tagline: "BUILT WITH INTENT",
    statusText: "DEPLOYED WITH CURIOSITY",
  },

  terminalResponses: {
    help: `Available commands:
  ls             — list directories & files
  cd <dir>       — navigate to section (e.g. cd about, cd projects)
  cat <file>     — print file content (e.g. cat about.txt)
  about          — developer profile overview
  projects       — inspect selected binaries
  journey        — view git career timeline
  skills         — list technology stack
  contact        — view contact endpoints
  whoami         — print current identity
  pwd            — print current working directory
  theme          — toggle light / dark mode
  clear          — clear terminal screen`,
    about: `Yokesh Potter | Full-stack developer
I build useful products across frontend, backend and APIs.
(Tip: Run "cd about" to navigate to this section on the page)`,
    projects: `Loading executable binaries...
• Stock GPT       [ AI / DATA PRODUCT ]
• KEPT            [ WEB APPLICATION ]
• Publishing      [ CMS WORKFLOW ]
(Tip: Run "cd projects" to navigate to this section on the page)`,
    journey: `Loading git history...
• NOV 2024 — NOW : Junior Software Developer @ Giottus Crypto Platform
• 2023 — 2024    : Intern (IoT) @ Vaayusastra, IIT
• 2021 — 2024    : B.E. Computer Science, GCE Dharmapuri
• ONGOING        : Learn · Build · Iterate
(Tip: Run "cd journey" to navigate to this section on the page)`,
    skills: `Tech Stack:
• Frontend : HTML, CSS, JavaScript, React, Tailwind
• Backend  : Node.js, Express, Python, Flask, Java
• Data     : MySQL, Strapi
• Tools    : Docker, Linux, Git, AWS fundamentals
(Tip: Run "cd stack" to navigate to this section on the page)`,
    contact: `Connection endpoints available:
• Email    : your.email@example.com
• GitHub   : github.com/your-username
• LinkedIn : linkedin.com/in/your-profile
(Tip: Run "cd contact" to navigate to this section on the page)`,
    ls: `about/   projects/   journey/   stack/   contact/
README.md   about.txt   journey.log   stack.json   contact.txt
(Tip: Run "cd about" or "cd projects" to navigate)`,
    whoami: `yokesh — full-stack developer [authorized / root]`,
    date: () => new Date().toUTCString()
  }
};
