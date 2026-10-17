export const projectsData = [
  {
    id: "smartresume-ai",
    title: "SmartResumeAI",
    category: "Full Stack",
    badge: "AI-Powered",
    highlight: true,
    tagline: "AI-Powered Full-Stack Resume Analysis & ATS Scoring Platform",
    problem:
      "Job seekers face high ATS rejection rates because they lack visibility into how automated screening systems evaluate their resumes against target job descriptions.",
    description:
      "A complete full-stack web platform where candidates upload PDF resumes, paste job descriptions, and receive instantaneous AI-driven compatibility scores, ATS checks, matched vs. missing skills, and actionable improvement recommendations.",
    techStack: [
      "React 19",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Cohere AI",
      "Firebase Auth",
      "Multer",
      "pdf-parse"
    ],
    features: [
      "Full-stack PDF parsing pipeline utilizing Multer and pdf-parse for text extraction without disk bloat",
      "Cohere AI LLM integration providing quantitative ATS compatibility scores, matched skills, and tailored suggestions",
      "Firebase Google authentication with MongoDB persistence for user analysis history and admin overview metrics"
    ],
    github: "https://github.com/bhupendrar1/SmartResumeAI",
    liveDemo: null,
    architecture:
      "Decoupled client-server architecture. The React 19 frontend communicates with an Express.js REST API. Uploaded PDF files are processed in-memory via Multer, parsed with pdf-parse into clean plaintext, and piped into Cohere AI with prompt engineering to return structured JSON evaluations.",
    implementationChoices:
      "Chose MongoDB via Mongoose to store historical evaluations indexed by Firebase user UID. This enables rapid historical review without re-querying third-party LLM endpoints, reducing latency and operational API costs.",
    keyChallenges:
      "Extracting text reliably from non-standard multi-column PDF layouts without losing keyword context, and structuring LLM prompt contracts to reliably return parseable JSON metrics rather than unstructured freeform text.",
    whatILearned:
      "Hands-on experience orchestrating multipart file streams, integrating third-party AI APIs with defensive fallback error handling, and implementing Firebase token authentication in custom Express middleware.",
    previewColor: "from-violet-600/30 via-indigo-600/20 to-slate-900",
    stats: [
      { label: "Evaluation", value: "Real-time" },
      { label: "Scoring Engine", value: "Cohere AI" },
      { label: "Auth Provider", value: "Firebase OAuth" }
    ]
  },
  {
    id: "finledger",
    title: "FinLedger",
    category: "Backend",
    badge: "FinTech API",
    highlight: true,
    tagline: "Secure Banking & Transaction Ledger Management API",
    problem:
      "Financial APIs require fault-tolerant, double-entry style accounting principles to prevent race conditions, negative balances, and unauthorized account access.",
    description:
      "A backend financial platform engineered with Node.js, Express, and MongoDB that simulates core banking workflows: user onboarding, secure account management, balance integrity, and immutable ledger record-keeping.",
    techStack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Bcrypt.js",
      "REST APIs"
    ],
    features: [
      "JWT-based authentication with bcrypt password hashing and token blacklisting for safe session revocation",
      "Modular database models separating Users, Bank Accounts, Transfers, and immutable Ledger records",
      "Transaction processing logic enforcing sender debit, receiver credit, and strict non-negative balance checks"
    ],
    github: "https://github.com/bhupendrar1/FinLedger",
    liveDemo: null,
    architecture:
      "Layered RESTful MVC backend pattern cleanly separating routes, controllers, middleware, and Mongoose schemas. Employs defensive data validation and custom centralized error handling with standard HTTP status codes.",
    implementationChoices:
      "Created an append-only Ledger schema alongside mutable Account balances to mirror professional banking audit logs, ensuring that every balance shift correlates to a verifiable transaction entry.",
    keyChallenges:
      "Ensuring atomic balance updates during money transfer operations so that sender debits and receiver credits remain perfectly synchronized without partial state failures.",
    whatILearned:
      "Deepened practical understanding of financial data modeling, security best practices (rate limiting concepts, password hashing salts, token blacklisting), and defensive REST API design.",
    previewColor: "from-blue-600/30 via-cyan-600/20 to-slate-900",
    stats: [
      { label: "Architecture", value: "Layered MVC" },
      { label: "Security", value: "JWT + Bcrypt" },
      { label: "Ledger", value: "Audit-Compliant" }
    ]
  },
  {
    id: "taskflow",
    title: "TaskFlow",
    category: "Full Stack",
    badge: "Productivity",
    highlight: true,
    tagline: "Full-Stack Task & Workflow Management Dashboard",
    problem:
      "Individuals and development teams require quick, responsive task tracking with intuitive filtering, status transitions, and zero unnecessary page reloads.",
    description:
      "A responsive productivity web application combining a React + Vite frontend with an Express and MongoDB backend, enabling seamless CRUD operations, category management, dynamic search, and status toggles.",
    techStack: [
      "React.js",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS"
    ],
    features: [
      "Full task lifecycle operations: creation, title/description updates, priority classification, and deletion",
      "Real-time client-side search and multi-state filtering by completion status and category",
      "Express REST API with Mongoose schema validation and responsive mobile-optimized UI"
    ],
    github: "https://github.com/bhupendrar1/TaskFlow",
    liveDemo: null,
    architecture:
      "Single-Page Application (SPA) architecture. The React frontend maintains active client state while synchronizing asynchronously with backend REST endpoints via Axios, providing immediate UI feedback.",
    implementationChoices:
      "Structured clean API resource endpoints under `/api/tasks` supporting query parameters for filtering and sorting, paired with responsive Tailwind CSS components.",
    keyChallenges:
      "Maintaining instantaneous UI response times during rapid status toggling while ensuring backend database persistence remains consistent without race conditions.",
    whatILearned:
      "Strengthened component state structuring in React, handling loading and empty states gracefully, and connecting full-stack CRUD pipelines cleanly.",
    previewColor: "from-emerald-600/30 via-teal-600/20 to-slate-900",
    stats: [
      { label: "Frontend", value: "React + Vite" },
      { label: "Data Store", value: "MongoDB Atlas" },
      { label: "Operations", value: "Full CRUD" }
    ]
  },
  {
    id: "skillgap-ai",
    title: "SkillGapAI",
    category: "Full Stack",
    badge: "Research & AI",
    highlight: false,
    tagline: "Explainable AI-Based System for Candidate Skill Gap Analysis",
    problem:
      "Students and job applicants rarely receive actionable, explainable insights regarding why their qualifications do not match industry requirements.",
    description:
      "An academic research platform and prototype implementing dense semantic matching and NLP techniques to classify skill gaps between candidate profiles and job roles, explaining classifications and recommending targeted learning curricula.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Auth",
      "NLP",
      "Cohere AI"
    ],
    features: [
      "Multi-stage NLP semantic matching pipeline comparing resume text with job requirements",
      "Deterministic learning curricula recommendations mapped directly to missing competencies",
      "User profile management with JWT authentication and historical assessment records"
    ],
    github: "https://github.com/bhupendrar1/SkillGapAI",
    liveDemo: null,
    architecture:
      "Modular full-stack prototype featuring a 7-step analysis methodology from document ingestion to dense semantic similarity computation and explainability output generation.",
    implementationChoices:
      "Coupled AI classification with deterministic, verified educational roadmaps to prevent hallucinated recommendations.",
    keyChallenges:
      "Balancing NLP semantic similarity thresholds to avoid false negatives on synonym technical terms (e.g., 'React' vs 'React.js').",
    whatILearned:
      "Applied principles of explainable artificial intelligence (XAI), semantic similarity matching, and complex prompt engineering.",
    previewColor: "from-purple-600/30 via-violet-600/20 to-slate-900",
    stats: [
      { label: "Pipeline", value: "7-Stage NLP" },
      { label: "Output", value: "Explainable XAI" },
      { label: "Learning Roadmaps", value: "Deterministic" }
    ]
  },
  {
    id: "tunesphere",
    title: "TuneSphere",
    category: "Backend",
    badge: "Media Streaming",
    highlight: false,
    tagline: "RESTful Music Streaming Backend & Media Catalog API",
    problem:
      "Media streaming services require secure user session handling, protected audio file delivery, and structured relational catalogs between artists, albums, and tracks.",
    description:
      "A Spotify-inspired RESTful backend built with Node.js, Express, and MongoDB. Features secure cookie-based JWT authentication, protected routes, and audio file management.",
    techStack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "HTTP Cookies",
      "Cloudinary"
    ],
    features: [
      "Secure authentication using HTTP-only cookies paired with JWT verification to protect against XSS",
      "Comprehensive music catalog management including album creation, track indexing, and artist linkages",
      "Protected routes ensuring unauthorized users cannot access privileged media streams or upload endpoints"
    ],
    github: "https://github.com/bhupendrar1/TuneSphere",
    liveDemo: null,
    architecture:
      "Service-oriented backend with designated layers for routing, controller logic, middleware token validation, and MongoDB schema queries.",
    implementationChoices:
      "Utilized HTTP-only cookies instead of localStorage for storing access tokens to protect client sessions against cross-site scripting vulnerabilities.",
    keyChallenges:
      "Designing clean data models in MongoDB that maintain relational consistency between albums, genres, and individual audio track entries.",
    whatILearned:
      "Acquired deep practical knowledge of cookie security flags (SameSite, Secure, HttpOnly), multipart media handling, and defensive backend routing.",
    previewColor: "from-amber-600/30 via-orange-600/20 to-slate-900",
    stats: [
      { label: "Auth Mechanism", value: "HTTP-Only Cookies" },
      { label: "Catalog", value: "Albums & Tracks" },
      { label: "Route Security", value: "JWT Protected" }
    ]
  },
  {
    id: "myapnidukaan",
    title: "MyApniDukaan",
    category: "Frontend",
    badge: "E-Commerce",
    highlight: false,
    tagline: "Responsive React E-Commerce Frontend with Dynamic Cart",
    problem:
      "Online shoppers require seamless, instantaneous cart interactions, theme flexibility, and fluid client-side navigation without disruptive page reloads.",
    description:
      "A responsive e-commerce web application developed in React.js featuring dynamic shopping cart state management, client-side routing, theme toggling, and structured product catalog browsing.",
    techStack: [
      "React.js",
      "React Router",
      "Context API",
      "CSS Modules",
      "Vite"
    ],
    features: [
      "Comprehensive cart operations with real-time price calculations, item quantity adjustments, and deletions",
      "Full client-side routing using React Router DOM for single-page browsing between catalog and checkout",
      "Theme toggle (dark/light) with responsive layout components tested across desktop and mobile screens"
    ],
    github: "https://github.com/bhupendrar1/MyApniDukaan",
    liveDemo: null,
    architecture:
      "Component-based React SPA utilizing Context API for global cart state distribution, eliminating prop-drilling across product grids and navigation counters.",
    implementationChoices:
      "Modularized reusable UI components for product cards, rating badges, and cart line items.",
    keyChallenges:
      "Managing optimistic state synchronization between the cart drawer badge counter and individual product quantity controls.",
    whatILearned:
      "Mastered React Context API for global state synchronization, client-side routing patterns, and responsive CSS styling.",
    previewColor: "from-rose-600/30 via-pink-600/20 to-slate-900",
    stats: [
      { label: "State Pattern", value: "Context API" },
      { label: "Routing", value: "React Router DOM" },
      { label: "Theming", value: "Dark / Light" }
    ]
  }
];

