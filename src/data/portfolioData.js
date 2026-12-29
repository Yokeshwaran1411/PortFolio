const currentDate = new Date();
const buildVersion = `${currentDate.getFullYear()}.${String(currentDate.getMonth() + 1).padStart(2, "0")}`;

export const portfolioData = {
  viewerCountDefault: 1,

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
    email: "devyokeshwaran@gmail.com",
    github: "https://github.com/Yokeshwaran1411",
    linkedin: "https://www.linkedin.com/in/1411yokeshwaran/",
    resumeUrl: "/Yokeshwaran_S.pdf",
  },
  
  navLinks: [
    { label: "./about", href: "#about" },
    { label: "./journey", href: "#journey" },
    { label: "./stack", href: "#stack" },
    { label: "./projects", href: "#projects" },
    { label: "./certs", href: "#certifications" },
    { label: "./contact", href: "#contact" }
  ],

  certifications: [
    {
      id: "cert-1",
      title: "Foundational C# with Microsoft",
      issuer: "Microsoft",
      description:
        "Completed foundational training in C# programming, covering core programming concepts, object-oriented programming, data types, control flow, methods, and application development fundamentals.",
      credentialUrl:
        "https://www.freecodecamp.org/certification/ykyokeshwaran/foundational-c-sharp-with-microsoft"
    },
    {
      id: "cert-2",
      title: "Full Stack Development with Python",
      issuer: "GUVI",
      description:
        "Completed full-stack development training covering frontend and backend development, REST APIs, database integration, web application architecture, and building end-to-end applications using Python-based technologies.",
      credentialUrl: "https://www.guvi.in/share-certificate/0698c9502l6yWfP18v"
    },
        {
      id: "cert-2",
      title: "Javascript",
      issuer: "GUVI",
      description:
        "Completed full-stack development training covering frontend and backend development, REST APIs, database integration, web application architecture, and building end-to-end applications using Python-based technologies.",
      credentialUrl: "https://www.guvi.in/share-certificate/0698c9502l6yWfP18v"
    }
  ],

  developerConfig: [
    { label: "ROLE", value: "FULL-STACK DEVELOPER" },
    { label: "FOCUS", value: "PRODUCT ENGINEERING" },
    { label: "FRONTEND", value: "REACT · JAVASCRIPT" },
    { label: "BACKEND", value: "NODE · PYTHON · JAVA" },
    { label: "DATABASE", value: "MYSQL" },
    { label: "WORKFLOW", value: "GIT · DOCKER · LINUX" },
    { label: "BASED IN", value: "INDIA" }
  ],

  journey: [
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
    }
  ],

  projects: [
    {
      id: 1,
      name: "Blog Platform",
      description: "A dynamic blog management platform powered by Strapi CMS, allowing administrators to create, manage, and publish blog content.",
      category: "Content Management System",
      features: [
        "Blog creation and management",
        "Author management",
        "Tag and category management",
        "Content verification and publishing workflow",
        "Blog page views tracking",
        "Dynamic content rendering"
      ],
      technologies: [
        "React",
        "JavaScript",
        "Strapi CMS",
        "Node.js",
        "REST API"
      ],
      github: "https://github.com/Yokeshwaran1411/blog-ui",
      liveUrl: "https://blog-ui-two-gray.vercel.app/",
      status: "Completed",
      image: "/projects/blog.png"
    },
    {
      id: 2,
      name: "KEPT",
      description: "A subscription management platform designed to help users organize, monitor, and manage their recurring subscriptions.",
      category: "Web Application",
      features: [
        "User authentication",
        "Google Sign-In integration",
        "Subscription management",
        "Recurring payment tracking",
        "Subscription dashboard",
        "Backend API integration",
        "MySQL database management"
      ],
      technologies: [
        "React",
        "Vite",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MySQL",
        "REST API",
        "CSS"
      ],
      github: "https://github.com/Yokeshwaran1411/Kept",
      liveUrl: "https://kept-demo.example.com",
      status: "In Development",
      image: "/projects/kept.png"
    },
    {
      id: 3,
      name: "StockGPT",
      description: "An AI-powered Indian stock market price prediction platform that integrates AI providers to generate stock market insights and price predictions.",
      category: "AI / FinTech",
      features: [
        "Indian stock market analysis",
        "AI-powered stock price prediction",
        "AI provider integration",
        "Prompt-based prediction workflows",
        "Automated scheduled tasks using Cron",
        "Backend middleware for AI requests",
        "REST API integration",
        "Stock prediction dashboard"
      ],
      technologies: [
        "React",
        "JavaScript",
        "Tailwind CSS",
        "Node.js",
        "REST API",
        "AI Provider Integration",
        "Cron Jobs"
      ],
      github: "https://github.com/Yokeshwaran1411/price-prediction",
      liveUrl: "https://price-prediction-bay.vercel.app/",
      status: "Completed",
      image: "/projects/price prediction.png"
    },
    {
      id: 4,
      name: "Personal Portfolio",
      description: "A personal developer portfolio showcasing professional experience, technical skills, projects, and development achievements.",
      category: "Portfolio Website",
      features: [
        "Professional introduction",
        "Technical skills showcase",
        "Project portfolio",
        "Work experience section",
        "Contact information",
        "Responsive user interface"
      ],
      technologies: [
        "React",
        "Vite",
        "JavaScript",
        "CSS",
        "HTML"
      ],
      github: "https://github.com/Yokeshwaran1411/PortFolio",
      liveUrl: "https://updated-portfolio-opal-zeta.vercel.app/",
      status: "Completed",
      image: "/projects/portfolio.png"
    }
  ],

  projectDetails: [
    {
      id: 1,
      name: "Blog Platform",
      slug: "blog-platform",
      overview: "A dynamic content management and publishing platform built using Strapi CMS. The platform provides a centralized content management system where administrators can create, organize, verify, and publish blog articles. It integrates CMS APIs with a frontend application to deliver structured and dynamically rendered content.",
      problemStatement: "Managing blog content manually can become difficult when dealing with multiple authors, categories, tags, and publishing workflows. This project simplifies content administration through a centralized CMS.",
      detailedDescription: "The Blog Platform uses Strapi as its headless CMS to manage blog content and provide structured data through REST APIs. It supports content creation, editing, author management, tag management, and content verification before publishing. The frontend consumes CMS APIs to dynamically display published articles and related information. Additional functionality includes tracking blog page views and organizing content for better discoverability.",
      keyFeatures: [
        {
          title: "Content Management",
          description: "Create, edit, update, and manage blog articles through the Strapi administration panel."
        },
        {
          title: "Author Management",
          description: "Maintain author information and associate authors with their respective blog posts."
        },
        {
          title: "Tag Management",
          description: "Organize blog content using tags to improve categorization and content discovery."
        },
        {
          title: "Content Verification",
          description: "Implement a content verification and publishing workflow to ensure articles are reviewed before publication."
        },
        {
          title: "Dynamic Content Rendering",
          description: "Fetch blog content from Strapi REST APIs and dynamically render it on the frontend."
        },
        {
          title: "Page View Tracking",
          description: "Track blog article views to monitor content engagement."
        }
      ],
      technicalImplementation: {
        frontend: "React and JavaScript",
        cms: "Strapi Headless CMS",
        backend: "Strapi and Node.js",
        communication: "REST API",
        architecture: "Headless CMS architecture"
      },
      technologies: [
        "React",
        "JavaScript",
        "Strapi",
        "Node.js",
        "REST API"
      ],
      github: "https://github.com/Yokeshwaran1411/blog-ui",
      liveUrl: "https://blog-ui-two-gray.vercel.app/"
    },
    {
      id: 2,
      name: "KEPT",
      slug: "kept",
      overview: "KEPT is a subscription management web application designed to help users organize and monitor their recurring subscriptions from a centralized dashboard. It provides user authentication, subscription management, and a structured interface for managing subscription-related information.",
      problemStatement: "Users often manage multiple subscriptions across different platforms, making it difficult to keep track of recurring expenses and subscription details. KEPT aims to simplify subscription organization through a centralized management platform.",
      detailedDescription: "KEPT is developed using React and Vite for the frontend, with Node.js and Express.js powering the backend services. The application follows a client-server architecture where frontend components communicate with backend REST APIs. MySQL is used to store user information, authentication-related data, and subscription records. Google Sign-In integration provides an additional authentication option. The dashboard is designed with a clean black-and-green visual theme, providing users with a centralized interface to manage their subscription information.",
      keyFeatures: [
        {
          title: "User Authentication",
          description: "Provide secure user authentication and account management through backend authentication APIs."
        },
        {
          title: "Google Sign-In",
          description: "Integrate Google authentication to allow users to access the application using their Google accounts."
        },
        {
          title: "Subscription Management",
          description: "Allow users to create, view, update, and organize their subscription records."
        },
        {
          title: "Centralized Dashboard",
          description: "Present subscription information through a unified dashboard for easier management."
        },
        {
          title: "Database Integration",
          description: "Use MySQL to persist user accounts and subscription-related information."
        },
        {
          title: "REST API Architecture",
          description: "Connect frontend operations with backend services through structured REST API endpoints."
        }
      ],
      technicalImplementation: {
        frontend: "React with Vite",
        backend: "Node.js with Express.js",
        database: "MySQL",
        authentication: "Google Sign-In and backend authentication",
        communication: "REST API",
        architecture: "Client-server architecture"
      },
      technologies: [
        "React",
        "Vite",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MySQL",
        "REST API",
        "CSS"
      ],
      github: "https://github.com/Yokeshwaran1411/Kept",
      liveUrl: "https://kept-demo.example.com"
    },
    {
      id: 3,
      name: "StockGPT",
      slug: "stockgpt",
      overview: "StockGPT is an AI-powered Indian stock market analysis and price prediction platform designed to generate stock-related insights using artificial intelligence. It integrates AI providers with backend services to process stock-related information and generate prediction outputs through structured prompt workflows.",
      problemStatement: "Analyzing stock market information and interpreting market trends can require significant research. StockGPT explores the use of AI-powered workflows to simplify stock analysis and provide users with accessible stock-related insights.",
      detailedDescription: "StockGPT combines a React-based frontend with a Node.js backend to provide an interface for AI-powered Indian stock market analysis and price prediction. The backend integrates external AI providers through a middleware layer, allowing AI requests and responses to be managed independently of the frontend. Prompt-based workflows are used to structure stock-related inputs and generate prediction outputs. Automated scheduled processes using Cron help execute predefined background tasks. The frontend is designed using React and Tailwind CSS to present prediction results and stock-related information through an interactive dashboard.",
      keyFeatures: [
        {
          title: "AI-Powered Stock Prediction",
          description: "Use AI provider integrations and structured prompts to generate Indian stock-related prediction outputs."
        },
        {
          title: "AI Provider Integration",
          description: "Connect external AI services through backend middleware rather than exposing provider integrations directly to the frontend."
        },
        {
          title: "Prompt Engineering",
          description: "Design structured prompts and workflows to process stock-related inputs and generate relevant AI responses."
        },
        {
          title: "Automated Background Tasks",
          description: "Use Cron jobs to execute predefined scheduled backend operations."
        },
        {
          title: "Interactive Dashboard",
          description: "Display AI-generated prediction results and stock-related information through a React interface."
        },
        {
          title: "Backend Middleware",
          description: "Handle AI requests, provider communication, and response processing through dedicated backend services."
        }
      ],
      technicalImplementation: {
        frontend: "React and Tailwind CSS",
        backend: "Node.js",
        aiIntegration: "External AI provider integration",
        processing: "Prompt-based AI workflows",
        automation: "Cron Jobs",
        communication: "REST API",
        architecture: "Frontend, backend middleware, and external AI provider architecture"
      },
      technologies: [
        "React",
        "JavaScript",
        "Tailwind CSS",
        "Node.js",
        "REST API",
        "AI Integration",
        "Prompt Engineering",
        "Cron Jobs"
      ],
      github: "https://github.com/Yokeshwaran1411/price-prediction",
      liveUrl: "https://price-prediction-bay.vercel.app/",
      disclaimer: "AI-generated predictions are experimental outputs and should not be treated as guaranteed financial forecasts."
    },
    {
      id: 4,
      name: "Personal Portfolio",
      slug: "personal-portfolio",
      overview: "A personal developer portfolio designed to showcase professional experience, technical expertise, projects, and development achievements through a responsive web interface.",
      problemStatement: "A developer needs a centralized online presence to present technical skills, professional experience, and completed projects to recruiters, clients, and the development community.",
      detailedDescription: "The Personal Portfolio is a frontend web application built using React and Vite. It provides dedicated sections for professional introduction, technical skills, project showcases, work experience, and contact information. The application focuses on presenting technical information in a structured and visually accessible format. Its responsive interface is designed to provide a consistent browsing experience across desktop and mobile devices.",
      keyFeatures: [
        {
          title: "Professional Introduction",
          description: "Present a developer introduction, professional background, and career interests."
        },
        {
          title: "Technical Skills",
          description: "Showcase programming languages, frameworks, databases, and development tools."
        },
        {
          title: "Project Showcase",
          description: "Display projects with descriptions, technology stacks, and GitHub repository links."
        },
        {
          title: "Work Experience",
          description: "Highlight professional experience, responsibilities, and technical contributions."
        },
        {
          title: "Responsive Design",
          description: "Provide an accessible layout across desktop, tablet, and mobile screen sizes."
        },
        {
          title: "Contact Section",
          description: "Provide contact information and links to professional platforms."
        }
      ],
      technicalImplementation: {
        frontend: "React with Vite",
        styling: "CSS",
        markup: "HTML",
        architecture: "Component-based frontend architecture"
      },
      technologies: [
        "React",
        "Vite",
        "JavaScript",
        "HTML",
        "CSS"
      ],
      github: "https://github.com/Yokeshwaran1411/PortFolio",
      liveUrl: "https://updated-portfolio-opal-zeta.vercel.app/"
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
    availability: "OPEN FOR OPPORTUNITIES",
    location: "INDIA · UTC+5:30",
    stackLabel: "REACT + VITE",
    backToTopLabel: "TOP",
    navLinks: [
      { label: "01. About", href: "#about" },
      { label: "02. Journey", href: "#journey" },
      { label: "03. Tech Stack", href: "#skills" },
      { label: "04. Projects", href: "#projects" },
      { label: "05. Contact", href: "#contact" },
    ],
    socialLinks: [
      { label: "GitHub", href: "https://github.com/Yokeshwaran1411", icon: "github" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/1411yokeshwaran/", icon: "linkedin" },
      { label: "Email", href: "mailto:devyokeshwaran@gmail.com", icon: "mail" },
    ],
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
    about: `Yokesh | Full-stack developer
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
