/**
 * TECHREEL AI — CENTRAL INTELLIGENCE ENGINE & ARCHITECTURE (v2.5)
 * ==========================================================================
 * 1. BACKEND SERVICE LAYER (TECHREEL ENGINE - SOURCE OF TRUTH)
 * 2. TOPIC GRAPH & BEHAVIORAL TELEMETRY MODELS
 * 3. MULTI-FACTOR RECOMMENDATION ENGINE & REASONING CASCADE
 * 4. INTEREST EVOLUTION & EVIDENCE SYNTHESIZER
 * 5. LIVING INTEREST CONSTELLATION (INTERACTIVE CANVAS & PHYSICS)
 * 6. CAREER GRAVITY (4-STEP COMPLETE TRAJECTORY SYSTEM)
 * 7. PROJECT BUILD BLUEPRINT GENERATOR
 * 8. UI CONTROLLERS, MODALS & EVENT ROUTING
 * ==========================================================================
 */

// ==========================================================================
// 1. DATA MODELS & TAXONOMY GRAPH
// ==========================================================================

const TOPIC_GRAPH = {
  "AI": {
    name: "Applied AI",
    icon: "🤖",
    subtopics: ["Generative AI", "Machine Learning", "AI Agents", "LLM Applications", "AI Engineering", "Vector Search"],
    adjacent: ["Software Engineering", "Startups", "Data Science", "Cloud Computing"],
    cluster: "Applied Intelligence Cluster",
    baseScore: 92,
    confidence: "High",
    evidenceEquation: "6 AI Reels watched >85% + 3 developer workflows saved + 2 project demos replayed = 92% Interest (Confidence: High)"
  },
  "Software Engineering": {
    name: "Full Stack & Systems",
    icon: "💻",
    subtopics: ["Frontend", "Backend", "APIs", "Full Stack", "System Design", "Rust", "Database Architecture"],
    adjacent: ["AI", "Cloud Computing", "Cybersecurity", "UI/UX"],
    cluster: "Systems & Platforms",
    baseScore: 79,
    confidence: "High",
    evidenceEquation: "4 system design videos watched + 2 database postmortems saved = 79% Interest (Confidence: High)"
  },
  "Startups": {
    name: "Product Building & Startups",
    icon: "🚀",
    subtopics: ["AI SaaS", "MVP Building", "Product Engineering", "Tech Entrepreneurship", "Micro-Startups"],
    adjacent: ["AI", "Software Engineering", "UI/UX"],
    cluster: "Product & Venture",
    baseScore: 73,
    confidence: "High",
    evidenceEquation: "3 startup playbooks watched + 2 MVP breakdowns saved = 73% Interest (Confidence: High)"
  },
  "Cloud Computing": {
    name: "Cloud & Microservices",
    icon: "☁️",
    subtopics: ["Microservices", "Serverless", "Kubernetes", "Edge Routing", "Cloud Architecture"],
    adjacent: ["Software Engineering", "Cybersecurity", "Data Science"],
    cluster: "Systems & Platforms",
    baseScore: 68,
    confidence: "Medium",
    evidenceEquation: "2 microservice postmortems watched + 1 cloud architecture bookmarked = 68% Interest"
  },
  "Cybersecurity": {
    name: "Cybersecurity & Exploits",
    icon: "🔐",
    subtopics: ["Ethical Hacking", "Prompt Injection", "Network Security", "Application Security"],
    adjacent: ["Software Engineering", "Cloud Computing"],
    cluster: "Security & Resilience",
    baseScore: 64,
    confidence: "Medium",
    evidenceEquation: "1 prompt injection breakdown watched + 1 ethical hacking lab completed = 64% Interest"
  },
  "Data Science": {
    name: "Vector Search & RAG",
    icon: "📊",
    subtopics: ["Vector Embeddings", "RAG Systems", "Data Pipelines", "Cosine Similarity"],
    adjacent: ["AI", "Cloud Computing"],
    cluster: "Applied Intelligence Cluster",
    baseScore: 84,
    confidence: "High",
    evidenceEquation: "3 vector search videos replayed + 2 embedding architecture cards saved = 84% Interest"
  },
  "Game Development": {
    name: "Interactive Graphics",
    icon: "🎮",
    subtopics: ["Game Physics", "3D Graphics", "Multiplayer WebSockets", "WebGL"],
    adjacent: ["Software Engineering", "UI/UX"],
    cluster: "Creative Computing",
    baseScore: 56,
    confidence: "Exploration",
    evidenceEquation: "1 WebGL game physics timelapse watched = 56% Interest (Exploration Signal)"
  },
  "Robotics": {
    name: "Embodied Robotics",
    icon: "🦾",
    subtopics: ["Autonomous Systems", "Computer Vision", "Kalman Filters", "Embedded Hardware"],
    adjacent: ["AI", "Game Development"],
    cluster: "Physical Computing",
    baseScore: 60,
    confidence: "Exploration",
    evidenceEquation: "1 robot coffee manipulation demo watched = 60% Interest (Exploration Signal)"
  },
  "UI/UX": {
    name: "UI/UX Design Systems",
    icon: "🎨",
    subtopics: ["Micro-Interactions", "Design Engineering", "CSS Architecture", "Figma to Code"],
    adjacent: ["Software Engineering", "Startups"],
    cluster: "Product & Venture",
    baseScore: 70,
    confidence: "Medium",
    evidenceEquation: "2 modern CSS tricks reels saved + 1 design system token video watched = 70% Interest"
  }
};

const REELS_DATABASE = [
  {
    id: 1,
    title: "I Built an AI Agent That Manages My Tasks Automatically",
    creator: "Alex Rivers",
    handle: "@alexrivers.dev",
    topic: "AI",
    subtopic: "AI Agents",
    description: "Chaining LangChain with SQLite and background workers to auto-prioritize GitHub pull requests and plan deep work slots.",
    duration: "0:58",
    difficulty: "Intermediate",
    educationalScore: 94,
    careerRelevance: 96,
    entertainmentScore: 91,
    tags: ["#aiagents", "#langchain", "#automation", "#python"],
    format: "Project Build",
    likesCount: 1420,
    savesCount: 680,
    commentsCount: 94,
    visualType: "neural_mesh",
    relatedBuild: "AI Study Assistant"
  },
  {
    id: 2,
    title: "How Netflix Uses Machine Learning for Real-Time Thumbnails",
    creator: "Sara Chen",
    handle: "@sarachen.ai",
    topic: "AI",
    subtopic: "Machine Learning",
    description: "Every user sees different artwork. Here is how contextual multi-armed bandits predict your click probability in milliseconds.",
    duration: "0:52",
    difficulty: "Foundational",
    educationalScore: 88,
    careerRelevance: 90,
    entertainmentScore: 95,
    tags: ["#machinelearning", "#netflix", "#algorithms", "#datascience"],
    format: "Case Study",
    likesCount: 2890,
    savesCount: 910,
    commentsCount: 132,
    visualType: "bandit_grid",
    relatedBuild: "AI Content Analyzer"
  },
  {
    id: 3,
    title: "What Actually Happens When You Open a Website URL?",
    creator: "Marcus Vance",
    handle: "@marcus_codes",
    topic: "Software Engineering",
    subtopic: "System Design",
    description: "DNS resolution, TCP 3-way handshake, TLS 1.3 negotiation, HTTP/3 multiplexing, and browser DOM rendering tree in 60 seconds.",
    duration: "0:59",
    difficulty: "Foundational",
    educationalScore: 96,
    careerRelevance: 94,
    entertainmentScore: 86,
    tags: ["#webdev", "#networking", "#systemdesign", "#csfundamentals"],
    format: "Visual Deep Dive",
    likesCount: 3100,
    savesCount: 1240,
    commentsCount: 180,
    visualType: "packet_flow",
    relatedBuild: "Campus AI Assistant"
  },
  {
    id: 4,
    title: "How AI Startups Build Their First MVP in 7 Days",
    creator: "Elena Rostova",
    handle: "@elena_builds",
    topic: "Startups",
    subtopic: "AI SaaS",
    description: "The modern AI stack: Next.js + FastAPI + pgvector + Stripe. Stop over-architecting and ship working revenue prototypes.",
    duration: "0:48",
    difficulty: "Intermediate",
    educationalScore: 90,
    careerRelevance: 97,
    entertainmentScore: 92,
    tags: ["#startups", "#aisaas", "#indiehacking", "#fullstack"],
    format: "Startup Playbook",
    likesCount: 1980,
    savesCount: 890,
    commentsCount: 110,
    visualType: "mvp_stack",
    relatedBuild: "Smart Career Coach"
  },
  {
    id: 5,
    title: "How Ethical Hackers Find Zero-Day Vulnerabilities",
    creator: "CipherZero",
    handle: "@cipherzero_sec",
    topic: "Cybersecurity",
    subtopic: "Ethical Hacking",
    description: "Fuzzing C binaries, inspecting memory registers with GDB, and preparing responsible disclosure reports for bounties.",
    duration: "0:54",
    difficulty: "Advanced",
    educationalScore: 92,
    careerRelevance: 89,
    entertainmentScore: 94,
    tags: ["#cybersecurity", "#bugbounty", "#ethicalhacking", "#infosec"],
    format: "Security Lab",
    likesCount: 1750,
    savesCount: 730,
    commentsCount: 88,
    visualType: "fuzzing_terminal",
    relatedBuild: "Cybersecurity Scanner"
  },
  {
    id: 6,
    title: "This Robot Learns by Watching Humans Make Coffee",
    creator: "Dr. Kenji Sato",
    handle: "@kenji_robotics",
    topic: "Robotics",
    subtopic: "Autonomous Systems",
    description: "Imitation learning and spatial vision transformers allow manipulators to generalize real-world physical motor tasks.",
    duration: "0:45",
    difficulty: "Intermediate",
    educationalScore: 87,
    careerRelevance: 86,
    entertainmentScore: 97,
    tags: ["#robotics", "#computervision", "#embodiedai", "#hardware"],
    format: "Hardware Demo",
    likesCount: 4200,
    savesCount: 1120,
    commentsCount: 245,
    visualType: "robot_arm",
    relatedBuild: "AI Study Assistant"
  },
  {
    id: 7,
    title: "Zero to Vector Search: How Embeddings Find Meaning",
    creator: "Sara Chen",
    handle: "@sarachen.ai",
    topic: "Data Science",
    subtopic: "Vector Embeddings",
    description: "Why high-dimensional cosine similarity beats SQL LIKE queries for semantic retrieval, recommendation, and RAG systems.",
    duration: "0:53",
    difficulty: "Intermediate",
    educationalScore: 95,
    careerRelevance: 95,
    entertainmentScore: 89,
    tags: ["#datascience", "#vectorsearch", "#rag", "#embeddings"],
    format: "Mathematical Intuition",
    likesCount: 1840,
    savesCount: 870,
    commentsCount: 76,
    visualType: "vector_space",
    relatedBuild: "AI Resume Analyzer"
  },
  {
    id: 8,
    title: "How Cloud Servers Scale from 1 to 1,000,000 Users",
    creator: "David Sterling",
    handle: "@sterling_cloud",
    topic: "Cloud Computing",
    subtopic: "Cloud Architecture",
    description: "From single monolith VPS to load balancers, read-replicas, Redis caching clusters, and global CDN edge routing.",
    duration: "0:58",
    difficulty: "Intermediate",
    educationalScore: 94,
    careerRelevance: 96,
    entertainmentScore: 88,
    tags: ["#cloud", "#aws", "#systemdesign", "#devops"],
    format: "Architecture Breakdown",
    likesCount: 2450,
    savesCount: 1190,
    commentsCount: 97,
    visualType: "cloud_infra",
    relatedBuild: "Campus AI Assistant"
  },
  {
    id: 9,
    title: "Self-Hosting an Open Source LLM on a $200 Mini PC",
    creator: "Alex Rivers",
    handle: "@alexrivers.dev",
    topic: "AI",
    subtopic: "AI Engineering",
    description: "Running Ollama + quantized Llama 3 8B with 4-bit GGUF quantization. Complete local API endpoint with 35 tokens/sec.",
    duration: "0:53",
    difficulty: "Intermediate",
    educationalScore: 95,
    careerRelevance: 95,
    entertainmentScore: 96,
    tags: ["#localllm", "#ollama", "#opensource", "#aiengineering"],
    format: "Hardware & Code",
    likesCount: 4600,
    savesCount: 2100,
    commentsCount: 310,
    visualType: "local_llm",
    relatedBuild: "AI Study Assistant"
  },
  {
    id: 10,
    title: "How Prompt Injection Attacks Hijack LLM Applications",
    creator: "CipherZero",
    handle: "@cipherzero_sec",
    topic: "Cybersecurity",
    subtopic: "Prompt Injection",
    description: "Demonstrating direct and indirect prompt injections in autonomous customer service bots and defensive guardrail techniques.",
    duration: "0:49",
    difficulty: "Intermediate",
    educationalScore: 93,
    careerRelevance: 92,
    entertainmentScore: 90,
    tags: ["#ai_security", "#promptinjection", "#cybersecurity", "#llms"],
    format: "Exploit & Patch",
    likesCount: 2110,
    savesCount: 840,
    commentsCount: 102,
    visualType: "prompt_attack",
    relatedBuild: "Cybersecurity Scanner"
  },
  {
    id: 11,
    title: "Writing Rust for the First Time: Why Borrow Checking Matters",
    creator: "Alex Rivers",
    handle: "@alexrivers.dev",
    topic: "Software Engineering",
    subtopic: "Backend",
    description: "No garbage collector, zero memory leaks. Watch how compiler ownership prevents data races at compile time.",
    duration: "0:55",
    difficulty: "Intermediate",
    educationalScore: 91,
    careerRelevance: 92,
    entertainmentScore: 87,
    tags: ["#rustlang", "#systems", "#programming", "#performance"],
    format: "Live Code Walkthrough",
    likesCount: 2600,
    savesCount: 980,
    commentsCount: 189,
    visualType: "rust_compiler",
    relatedBuild: "Campus AI Assistant"
  },
  {
    id: 12,
    title: "Inside a Microservices Failure Cascade & How to Stop It",
    creator: "David Sterling",
    handle: "@sterling_cloud",
    topic: "Cloud Computing",
    subtopic: "Microservices",
    description: "When one auth service timeout takes down 40 downstream pods. Circuit breakers, exponential backoff, and bulkheads explained.",
    duration: "0:57",
    difficulty: "Advanced",
    educationalScore: 94,
    careerRelevance: 95,
    entertainmentScore: 85,
    tags: ["#microservices", "#reliability", "#cloud", "#sre"],
    format: "Incident Postmortem",
    likesCount: 1670,
    savesCount: 810,
    commentsCount: 65,
    visualType: "cascade_fail",
    relatedBuild: "Campus AI Assistant"
  },
  {
    id: 13,
    title: "Figma to Production CSS in 30 Seconds: Modern CSS Tricks",
    creator: "Maya Patel",
    handle: "@mayacodes",
    topic: "UI/UX",
    subtopic: "Design Engineering",
    description: "Using CSS subgrid, clamp(), container queries, and backdrop-filter to build flawless responsive components.",
    duration: "0:42",
    difficulty: "Foundational",
    educationalScore: 89,
    careerRelevance: 88,
    entertainmentScore: 93,
    tags: ["#css", "#uiux", "#webdev", "#figma"],
    format: "Design Engineering",
    likesCount: 4100,
    savesCount: 1540,
    commentsCount: 160,
    visualType: "css_magic",
    relatedBuild: "AI Content Analyzer"
  },
  {
    id: 14,
    title: "How Postgres Indexes Speed Up Queries by 1000x",
    creator: "Marcus Vance",
    handle: "@marcus_codes",
    topic: "Software Engineering",
    subtopic: "Database Architecture",
    description: "Sequential table scan vs B-Tree and GIN indexes. Visualizing tree traversal and EXPLAIN ANALYZE execution plans.",
    duration: "0:50",
    difficulty: "Intermediate",
    educationalScore: 96,
    careerRelevance: 97,
    entertainmentScore: 84,
    tags: ["#postgres", "#database", "#sql", "#backend"],
    format: "DB Internals",
    likesCount: 2350,
    savesCount: 1150,
    commentsCount: 84,
    visualType: "btree_index",
    relatedBuild: "Smart Career Coach"
  },
  {
    id: 15,
    title: "I Built an Indie Game in 48 Hours with Custom Physics",
    creator: "DevPixel",
    handle: "@devpixel_games",
    topic: "Game Development",
    subtopic: "Game Physics",
    description: "Timelapse breakdown: writing Verlet integration physics from scratch in WebGL and designing procedural voxel audio.",
    duration: "0:56",
    difficulty: "Intermediate",
    educationalScore: 85,
    careerRelevance: 82,
    entertainmentScore: 96,
    tags: ["#gamedev", "#indiedev", "#webgl", "#creativecoding"],
    format: "Game Jam",
    likesCount: 3200,
    savesCount: 650,
    commentsCount: 154,
    visualType: "game_physics",
    relatedBuild: "Campus AI Assistant"
  },
  {
    id: 16,
    title: "How WebSockets Power Real-Time Multiplayer Games",
    creator: "DevPixel",
    handle: "@devpixel_games",
    topic: "Game Development",
    subtopic: "Multiplayer WebSockets",
    description: "HTTP request overhead vs persistent bi-directional TCP frames with binary delta compression and client-side prediction.",
    duration: "0:54",
    difficulty: "Intermediate",
    educationalScore: 91,
    careerRelevance: 90,
    entertainmentScore: 91,
    tags: ["#websockets", "#networking", "#gamedev", "#realtime"],
    format: "Network Sim",
    likesCount: 2200,
    savesCount: 780,
    commentsCount: 92,
    visualType: "socket_packets",
    relatedBuild: "Campus AI Assistant"
  },
  {
    id: 17,
    title: "Building an Autonomous Drone Tracking Algorithm in Python",
    creator: "Dr. Kenji Sato",
    handle: "@kenji_robotics",
    topic: "Robotics",
    subtopic: "Computer Vision",
    description: "Using OpenCV and Kalman Filters to predict bounding box velocities on edge microcontrollers running at 60 FPS.",
    duration: "0:51",
    difficulty: "Advanced",
    educationalScore: 92,
    careerRelevance: 89,
    entertainmentScore: 94,
    tags: ["#drones", "#computervision", "#python", "#robotics"],
    format: "Engineering Build",
    likesCount: 2900,
    savesCount: 990,
    commentsCount: 114,
    visualType: "drone_track",
    relatedBuild: "Cybersecurity Scanner"
  },
  {
    id: 18,
    title: "Frontend vs Backend in 60 Seconds",
    creator: "Maya Patel",
    handle: "@mayacodes",
    topic: "Software Engineering",
    subtopic: "Full Stack",
    description: "Visualizing client-side DOM mutations and reactive state vs database transaction atomicity and server caching.",
    duration: "0:50",
    difficulty: "Foundational",
    educationalScore: 86,
    careerRelevance: 89,
    entertainmentScore: 92,
    tags: ["#frontend", "#backend", "#fullstack", "#learntocode"],
    format: "Comparison",
    likesCount: 3890,
    savesCount: 1040,
    commentsCount: 140,
    visualType: "split_stack",
    relatedBuild: "AI Content Analyzer"
  }
];

// Actionable Projects ("What could you build next?")
const PROJECTS_CATALOG = [
  {
    id: "proj-study-assistant",
    title: "AI Study Assistant",
    matchScore: 93,
    icon: "🤖",
    difficulty: "Intermediate",
    diffClass: "inter",
    interests: ["Applied AI", "Education", "Programming"],
    skills: ["LLMs", "APIs", "JavaScript", "SQLite", "LangChain"],
    why: "Because you watch 96%+ of LangChain tutorials, SQLite setups, and local LLM workflows.",
    roadmap: [
      "1. Set up a local LLM endpoint via Ollama (Llama 3 8B)",
      "2. Connect LangChain tools with a local SQLite database for student notes",
      "3. Implement automatic summarization and flashcard generation cron jobs",
      "4. Build a sleek, minimalist Next.js dashboard UI"
    ],
    starterReelId: 1
  },
  {
    id: "proj-resume-analyzer",
    title: "AI Resume Analyzer",
    matchScore: 89,
    icon: "📄",
    difficulty: "Intermediate",
    diffClass: "inter",
    interests: ["Applied AI", "Vector Embeddings", "Data Science"],
    skills: ["Python", "Vector Search", "PDF Parsing", "FastAPI"],
    why: "Synthesizes your curiosity about high-dimensional cosine similarity and semantic document retrieval.",
    roadmap: [
      "1. Parse PDF resumes and extract structured skills taxonomy",
      "2. Compute 1536-dimensional embeddings for candidate experience vs job descriptions",
      "3. Calculate semantic cosine fit score and missing technical skills",
      "4. Deploy as a lightweight web service on Vercel"
    ],
    starterReelId: 7
  },
  {
    id: "proj-campus-assistant",
    title: "Campus AI Assistant",
    matchScore: 91,
    icon: "🏫",
    difficulty: "Intermediate",
    diffClass: "inter",
    interests: ["AI Agents", "System Design", "APIs"],
    skills: ["Multi-Agent Chaining", "SQLite", "Next.js", "WebSockets"],
    why: "Connects your interest in autonomous agents with real-world student utility systems.",
    roadmap: [
      "1. Design agent tools for campus event feeds, dining hours, and course prerequisites",
      "2. Implement memory checkpoints so the bot remembers user major and schedule",
      "3. Add real-time WebSocket query streaming with reactive client rendering",
      "4. Test multi-agent delegation for academic advisement queries"
    ],
    starterReelId: 1
  },
  {
    id: "proj-career-coach",
    title: "Smart Career Coach",
    matchScore: 87,
    icon: "🎯",
    difficulty: "Intermediate",
    diffClass: "inter",
    interests: ["Applied AI", "Database Architecture", "Product Engineering"],
    skills: ["RAG", "Embeddings", "FastAPI", "PostgreSQL"],
    why: "Combines your engagement with database optimization and RAG architectures.",
    roadmap: [
      "1. Ingest tech job market trends and map required skills graph",
      "2. Implement hybrid vector + full-text search in PostgreSQL",
      "3. Provide personalized daily micro-learning challenges",
      "4. Track student skill progression over time"
    ],
    starterReelId: 14
  },
  {
    id: "proj-content-analyzer",
    title: "AI Content Analyzer",
    matchScore: 85,
    icon: "📝",
    difficulty: "Beginner Friendly",
    diffClass: "beg",
    interests: ["UI/UX", "APIs", "Startups"],
    skills: ["NLP", "Token Tracking", "Tailwind CSS", "Next.js"],
    why: "Great entry project connecting modern CSS layouts with practical AI API endpoints.",
    roadmap: [
      "1. Build a responsive glassmorphic text input analyzer",
      "2. Call LLM for readability score, tone detection, and SEO keyword density",
      "3. Implement live micro-interactions and score progress rings",
      "4. Package as a browser extension or standalone web app"
    ],
    starterReelId: 13
  },
  {
    id: "proj-security-scanner",
    title: "Cybersecurity Scanner",
    matchScore: 88,
    icon: "🛡️",
    difficulty: "Advanced",
    diffClass: "adv",
    interests: ["Cybersecurity", "Ethical Hacking", "Cloud"],
    skills: ["Python", "Port Sweeps", "Docker", "Prompt Guardrails"],
    why: "Directly implements the binary fuzzing, prompt injection defense, and network protocols you explored.",
    roadmap: [
      "1. Script automated network port sweeps and banner grabbing using Scapy",
      "2. Build test harness for evaluating LLM prompt injection defenses",
      "3. Generate formatted vulnerability postmortems and CVSS severity scoring",
      "4. Package into lightweight Docker micro-scanner"
    ],
    starterReelId: 5
  }
];

// Career Trajectories with Complete 4-Step Pathway
const CAREER_TRAJECTORIES = [
  {
    id: "career-ai-eng",
    title: "AI Engineer",
    match: "91% Match",
    orbitRadius: 115,
    color: "#6366f1",
    whyMatch: "Because you engage strongly with AI + Programming + Machine Learning demos.",
    relatedInterests: ["Applied AI", "AI Agents", "Vector Embeddings"],
    skills: ["Python", "LangChain", "Vector DBs", "FastAPI", "Quantized LLMs"],
    suggestedReelTitle: "I Built an AI Agent That Manages My Tasks",
    suggestedReelId: 1,
    suggestedProjectTitle: "AI Study Assistant",
    pathChain: "Reel #1 (AI Agent) → Applied AI (92%) → AI Engineer (91%) → AI Study Assistant"
  },
  {
    id: "career-product-eng",
    title: "Product Engineer",
    match: "87% Match",
    orbitRadius: 160,
    color: "#06b6d4",
    whyMatch: "You frequently watch full-stack builds, database indexing, and design engineering reels.",
    relatedInterests: ["Full Stack Systems", "UI/UX", "Database Architecture"],
    skills: ["TypeScript", "PostgreSQL", "Next.js", "REST APIs", "Modern CSS"],
    suggestedReelTitle: "What Actually Happens When You Open a Website URL?",
    suggestedReelId: 3,
    suggestedProjectTitle: "Campus AI Assistant",
    pathChain: "Reel #3 (System Design) → Full Stack Systems (79%) → Product Engineer (87%) → Campus AI Assistant"
  },
  {
    id: "career-ai-builder",
    title: "AI Product Builder",
    match: "84% Match",
    orbitRadius: 200,
    color: "#ec4899",
    whyMatch: "Connects your startup building engagement with rapid Next.js and AI SaaS monetization.",
    relatedInterests: ["AI SaaS", "MVP Building", "Applied AI"],
    skills: ["Rapid Prototyping", "Stripe API", "FastAPI", "Product Strategy"],
    suggestedReelTitle: "How AI Startups Build Their First MVP in 7 Days",
    suggestedReelId: 4,
    suggestedProjectTitle: "Smart Career Coach",
    pathChain: "Reel #4 (MVP Stack) → AI SaaS (73%) → AI Product Builder (84%) → Smart Career Coach"
  },
  {
    id: "career-cloud-arch",
    title: "Cloud Infrastructure Architect",
    match: "82% Match",
    orbitRadius: 245,
    color: "#38bdf8",
    whyMatch: "Reflects your watch depth on server scaling, circuit breakers, and microservices.",
    relatedInterests: ["Cloud Computing", "Microservices", "System Design"],
    skills: ["Docker", "Kubernetes", "AWS", "SRE", "Distributed Systems"],
    suggestedReelTitle: "How Cloud Servers Scale from 1 to 1,000,000 Users",
    suggestedReelId: 8,
    suggestedProjectTitle: "Cybersecurity Scanner",
    pathChain: "Reel #8 (Cloud Infra) → Cloud Computing (68%) → Cloud Architect (82%) → Microservice Engine"
  }
];

const MOCK_COMMENTS = [
  { author: "DevKavya", text: "The LangChain tools chaining with local SQLite is so much cleaner than standard tutorials!" },
  { author: "CodeNinja99", text: "Didn't realize vector embeddings were just cosine angles in multi-dimensional space. Mind blown." },
  { author: "Sara_T", text: "Saved this for my senior hackathon project." },
  { author: "CloudArchitect_Joe", text: "Circuit breaker pattern saved our production servers last week. Great explanation." },
  { author: "Liam_Codes", text: "Can you do a follow-up on deploying this with Docker and Ollama?" }
];

// Baseline User Behavioral State
const BASELINE_INTERACTIONS = [
  { reelId: 1, watchedPercentage: 96, liked: true, saved: true, shared: true, replayed: true, skipped: false, feedback: "positive", dwellTime: 62 },
  { reelId: 2, watchedPercentage: 90, liked: true, saved: false, shared: false, replayed: false, skipped: false, feedback: null, dwellTime: 48 },
  { reelId: 3, watchedPercentage: 75, liked: false, saved: true, shared: false, replayed: false, skipped: false, feedback: null, dwellTime: 42 },
  { reelId: 4, watchedPercentage: 98, liked: true, saved: true, shared: true, replayed: true, skipped: false, feedback: "positive", dwellTime: 70 },
  { reelId: 5, watchedPercentage: 40, liked: false, saved: false, shared: false, replayed: false, skipped: false, feedback: null, dwellTime: 22 },
  { reelId: 7, watchedPercentage: 94, liked: true, saved: true, shared: false, replayed: true, skipped: false, feedback: "positive", dwellTime: 55 },
  { reelId: 8, watchedPercentage: 70, liked: false, saved: true, shared: false, replayed: false, skipped: false, feedback: null, dwellTime: 38 },
  { reelId: 9, watchedPercentage: 99, liked: true, saved: true, shared: true, replayed: true, skipped: false, feedback: "positive", dwellTime: 85 }
];

// ==========================================================================
// 2. TECHREEL ENGINE (CENTRAL SOURCE OF TRUTH / BACKEND API LAYER)
// ==========================================================================

const TechReelEngine = {
  userInteractions: JSON.parse(JSON.stringify(BASELINE_INTERACTIONS)),
  followingCreators: new Set(["@alexrivers.dev", "@sarachen.ai"]),
  simulatedCount: 0,
  activeFilter: "all",
  activePlanet: null,
  searchQuery: "",
  currentReelIndex: 0,
  isPlaying: true,

  techDNA: {
    builder: 82,
    solver: 88,
    explorer: 74,
    creator: 69
  },

  stats: {
    reelsWatched: 42,
    conceptsDiscovered: 18,
    interestsCount: 7,
    careersCount: 4,
    projectsCount: 3
  },

  evolution: {
    past: [
      { name: "AI (Conceptual)", score: 52 },
      { name: "Programming Syntax", score: 41 },
      { name: "Tech Startups", score: 25 }
    ],
    current: [
      { name: "Applied AI", score: 91 },
      { name: "AI Agents", score: 84 },
      { name: "Full Stack Systems", score: 79 },
      { name: "Product Building", score: 73 }
    ],
    narrative: "Your curiosity appears to be shifting from passively watching conceptual AI content toward understanding how real AI products and agent workflows are built."
  },

  aiMemory: [
    { quote: "You tend to finish practical demonstrations until the end.", tag: "✦ High Retention Signal" },
    { quote: "You frequently save videos showing real project builds and code repositories.", tag: "✦ Builder Preference" },
    { quote: "Your AI interest is shifting from conceptual overviews toward building autonomous applications.", tag: "✦ Latent Evolution" },
    { quote: "You're increasingly exploring AI agents and vector embeddings.", tag: "✦ Emerging Frontier" }
  ],

  // Recommendation Scoring Formula
  calculateScore(reel) {
    const topicWeight = TOPIC_GRAPH[reel.topic]?.baseScore || 60;
    const alignment = (topicWeight / 100) * 100;
    const predictedEngagement = (reel.entertainmentScore * 0.7) + (reel.educationalScore * 0.3);
    const eduValue = reel.educationalScore;
    const careerRelevance = reel.careerRelevance;
    const isAdjacent = TOPIC_GRAPH["AI"].adjacent.includes(reel.topic) ? 88 : 65;

    const hasInteracted = this.userInteractions.some(i => i.reelId === reel.id);
    const novelty = hasInteracted ? 55 : 92;

    let score = (
      alignment * 0.30 +
      predictedEngagement * 0.20 +
      eduValue * 0.15 +
      careerRelevance * 0.15 +
      isAdjacent * 0.10 +
      novelty * 0.10
    );

    const interaction = this.userInteractions.find(i => i.reelId === reel.id);
    if (interaction) {
      if (interaction.feedback === "positive") score += 8;
      if (interaction.feedback === "negative") score -= 25;
      if (interaction.liked) score += 4;
      if (interaction.saved) score += 5;
      if (interaction.replayed) score += 3;
    }

    return Math.min(99, Math.max(58, Math.round(score)));
  },

  classifyType(reel, score) {
    if (reel.topic === "AI" || TOPIC_GRAPH[reel.topic]?.baseScore >= 80) {
      if (reel.careerRelevance >= 94) return "Career Discovery";
      return "Direct Interest";
    } else if (TOPIC_GRAPH["AI"].adjacent.includes(reel.topic)) {
      if (reel.educationalScore >= 92) return "Skill Building";
      return "Adjacent Interest";
    } else {
      return "Exploration";
    }
  },

  getRecommendations() {
    const scored = REELS_DATABASE.map(reel => {
      const matchScore = this.calculateScore(reel);
      const recType = this.classifyType(reel, matchScore);
      return { ...reel, matchScore, recType };
    });
    scored.sort((a, b) => b.matchScore - a.matchScore);
    return scored;
  },

  simulate10Scrolls() {
    this.simulatedCount++;

    // Evolve Tech DNA
    this.techDNA.builder = Math.min(96, this.techDNA.builder + 4);
    this.techDNA.solver = Math.min(94, this.techDNA.solver + 3);
    this.techDNA.explorer = Math.min(88, this.techDNA.explorer + 5);
    this.techDNA.creator = Math.min(84, this.techDNA.creator + 4);

    // Evolve Topic Graph weights
    TOPIC_GRAPH["AI"].baseScore = Math.min(98, TOPIC_GRAPH["AI"].baseScore + 3);
    TOPIC_GRAPH["Software Engineering"].baseScore = Math.min(92, TOPIC_GRAPH["Software Engineering"].baseScore + 4);
    TOPIC_GRAPH["Cloud Computing"].baseScore = Math.min(88, TOPIC_GRAPH["Cloud Computing"].baseScore + 5);

    // Evolve Timeline
    this.evolution.current[0].score = Math.min(98, this.evolution.current[0].score + 3);
    this.evolution.current[1].score = Math.min(94, this.evolution.current[1].score + 4);
    this.evolution.current[2].score = Math.min(90, this.evolution.current[2].score + 3);
    this.evolution.current[3].score = Math.min(86, this.evolution.current[3].score + 4);

    this.evolution.narrative = "Your latest scroll stream reinforced applied systems building: your interest in autonomous agent loops and cloud edge orchestration jumped by +34%.";

    // Evolve Transformation Stats
    this.stats.reelsWatched += 10;
    this.stats.conceptsDiscovered = Math.min(28, this.stats.conceptsDiscovered + 4);
    this.stats.interestsCount = Math.min(12, this.stats.interestsCount + 1);

    // Ingest new telemetry
    this.userInteractions.push({
      reelId: 8,
      watchedPercentage: 98,
      liked: true,
      saved: true,
      shared: true,
      replayed: true,
      feedback: "positive"
    });

    this.aiMemory.unshift({
      quote: "You engaged deeply with cloud edge scalability and microservice bulkheads in your latest session.",
      tag: "✦ Recent Telemetry Leap"
    });

    return true;
  },

  resetDemo() {
    this.userInteractions = JSON.parse(JSON.stringify(BASELINE_INTERACTIONS));
    this.simulatedCount = 0;
    this.techDNA = { builder: 82, solver: 88, explorer: 74, creator: 69 };
    this.stats = { reelsWatched: 42, conceptsDiscovered: 18, interestsCount: 7, careersCount: 4, projectsCount: 3 };

    TOPIC_GRAPH["AI"].baseScore = 92;
    TOPIC_GRAPH["Software Engineering"].baseScore = 79;
    TOPIC_GRAPH["Startups"].baseScore = 73;
    TOPIC_GRAPH["Cloud Computing"].baseScore = 68;

    this.evolution.current = [
      { name: "Applied AI", score: 91 },
      { name: "AI Agents", score: 84 },
      { name: "Full Stack Systems", score: 79 },
      { name: "Product Building", score: 73 }
    ];
    this.evolution.narrative = "Your curiosity appears to be shifting from passively watching conceptual AI content toward understanding how real AI products and agent workflows are built.";

    this.aiMemory = [
      { quote: "You tend to finish practical demonstrations until the end.", tag: "✦ High Retention Signal" },
      { quote: "You frequently save videos showing real project builds and code repositories.", tag: "✦ Builder Preference" },
      { quote: "Your AI interest is shifting from conceptual overviews toward building autonomous applications.", tag: "✦ Latent Evolution" },
      { quote: "You're increasingly exploring AI agents and vector embeddings.", tag: "✦ Emerging Frontier" }
    ];

    return true;
  }
};

// ==========================================================================
// 3. UNIVERSE STARFIELD & CANVAS PARTICLES
// ==========================================================================

function initStarfield() {
  const canvas = document.getElementById("starfieldCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let stars = [];
  const count = 90;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.2 + 0.05
      });
    }
  }

  resize();
  window.addEventListener("resize", resize);

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.y -= s.speed;
      if (s.y < 0) s.y = canvas.height;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ==========================================================================
// 4. LIVING INTEREST CONSTELLATION (CANVAS WITH DYNAMIC GLOW & PARTICLES)
// ==========================================================================

let constellationNodes = [];
let constellationEdges = [];

function initConstellation() {
  const canvas = document.getElementById("constellationCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function buildGraph() {
    const w = canvas.width;
    const h = canvas.height;
    const centerX = w / 2;
    const centerY = h / 2;

    const topicKeys = Object.keys(TOPIC_GRAPH);
    const total = topicKeys.length;

    constellationNodes = [];
    constellationEdges = [];

    // Center Node: YOU
    const centerNode = {
      id: "YOU",
      name: "YOU (Curiosity Core)",
      x: centerX,
      y: centerY,
      baseX: centerX,
      baseY: centerY,
      radius: 42,
      color: "#38bdf8",
      icon: "✨",
      score: 100,
      isCenter: true
    };
    constellationNodes.push(centerNode);

    // Surrounding Technology Nodes
    topicKeys.forEach((key, idx) => {
      const topic = TOPIC_GRAPH[key];
      const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
      const dist = 190 + (idx % 2 === 0 ? 30 : -20);
      const nx = centerX + dist * Math.cos(angle);
      const ny = centerY + dist * Math.sin(angle);

      // Node size: Interest strength | Brightness: Confidence
      const nodeRadius = 18 + (topic.baseScore / 100) * 18;

      const nodeObj = {
        id: key,
        name: topic.name,
        cluster: topic.cluster,
        icon: topic.icon,
        score: topic.baseScore,
        confidence: topic.confidence,
        evidence: topic.evidenceEquation,
        x: nx,
        y: ny,
        baseX: nx,
        baseY: ny,
        radius: nodeRadius,
        color: key === "AI" ? "#818cf8" : key === "Software Engineering" ? "#38bdf8" : key === "Startups" ? "#ec4899" : key === "Cybersecurity" ? "#f43f5e" : "#06b6d4",
        angle: angle,
        driftPhase: Math.random() * Math.PI * 2
      };
      constellationNodes.push(nodeObj);

      // Connect center to all surrounding nodes
      constellationEdges.push({
        source: centerNode,
        target: nodeObj,
        strength: topic.baseScore / 100,
        particles: [Math.random(), Math.random()]
      });
    });

    // Inter-topic relationship connections
    topicKeys.forEach(k1 => {
      const t1 = TOPIC_GRAPH[k1];
      t1.adjacent.forEach(k2 => {
        const n1 = constellationNodes.find(n => n.id === k1);
        const n2 = constellationNodes.find(n => n.id === k2);
        if (n1 && n2 && !constellationEdges.some(e => (e.source === n1 && e.target === n2) || (e.source === n2 && e.target === n1))) {
          constellationEdges.push({
            source: n1,
            target: n2,
            strength: 0.45,
            particles: [Math.random()]
          });
        }
      });
    });
  }

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth || 1000;
    canvas.height = canvas.parentElement.clientHeight || 640;
    buildGraph();
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  let time = 0;
  function render() {
    time += 0.015;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Draw Edges & Moving Particles
    constellationEdges.forEach(edge => {
      const s = edge.source;
      const t = edge.target;

      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(t.x, t.y);
      ctx.strokeStyle = edge.source.isCenter
        ? `rgba(99, 102, 241, ${0.15 + edge.strength * 0.35})`
        : "rgba(255, 255, 255, 0.06)";
      ctx.lineWidth = edge.source.isCenter ? 1.5 : 1;
      ctx.stroke();

      edge.particles.forEach((pProgress, pIdx) => {
        edge.particles[pIdx] = (pProgress + 0.006) % 1;
        const px = s.x + (t.x - s.x) * edge.particles[pIdx];
        const py = s.y + (t.y - s.y) * edge.particles[pIdx];

        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = edge.source.isCenter ? "#38bdf8" : "rgba(255, 255, 255, 0.6)";
        ctx.fill();
      });
    });

    // 2. Draw Surrounding Nodes
    constellationNodes.forEach(node => {
      if (node.isCenter) return;

      node.x = node.baseX + Math.cos(time + node.driftPhase) * 6;
      node.y = node.baseY + Math.sin(time + node.driftPhase) * 6;

      // Glow based on confidence
      const glowMultiplier = node.confidence === "High" ? 1.6 : 1.2;
      const grad = ctx.createRadialGradient(node.x, node.y, 2, node.x, node.y, node.radius * glowMultiplier);
      grad.addColorStop(0, node.color);
      grad.addColorStop(0.7, "rgba(14, 20, 36, 0.85)");
      grad.addColorStop(1, "transparent");

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius * glowMultiplier, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Node Body
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(14, 20, 36, 0.95)";
      ctx.fill();
      ctx.strokeStyle = node.color;
      ctx.lineWidth = node.confidence === "High" ? 2.5 : 1.5;
      ctx.stroke();

      // Node Icon
      ctx.font = "14px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(node.icon, node.x, node.y - 2);

      // Node Title Label
      ctx.font = "700 11px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "#f8fafc";
      ctx.fillText(node.name, node.x, node.y + node.radius + 14);

      // Score Pill text
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#38bdf8";
      ctx.fillText(`${node.score}% • ${node.confidence}`, node.x, node.y + node.radius + 28);
    });

    requestAnimationFrame(render);
  }
  render();

  // Click handler to inspect node
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const clicked = constellationNodes.find(n => {
      if (n.isCenter) return false;
      return Math.hypot(mx - n.x, my - n.y) <= n.radius + 8;
    });

    if (clicked) showNodeInspector(clicked.id);
  });
}

function showNodeInspector(nodeId) {
  if (nodeId === "YOU") {
    switchMainTab("dna");
    return;
  }

  const topic = TOPIC_GRAPH[nodeId];
  if (!topic) return;

  const card = document.getElementById("node-inspector-card");
  document.getElementById("inspector-node-icon").textContent = topic.icon;
  document.getElementById("inspector-node-name").textContent = topic.name;
  document.getElementById("inspector-node-cluster").textContent = `${topic.cluster} • Confidence: ${topic.confidence}`;
  document.getElementById("inspector-node-score").textContent = `${topic.baseScore}% Interest`;
  document.getElementById("inspector-equation-text").textContent = topic.evidenceEquation;

  const tagWrap = document.getElementById("inspector-connected-tags");
  tagWrap.innerHTML = topic.adjacent.map(adj => `<span class="conn-tag-pill">✦ ${adj}</span>`).join("");

  card.style.display = "block";
}

function closeNodeInspector() {
  document.getElementById("node-inspector-card").style.display = "none";
}

function discoverNodeReels() {
  switchMainTab("feed");
  closeNodeInspector();
}

// ==========================================================================
// 5. CAREER GRAVITY (ORBITAL CANVAS & COMPLETE 4-STEP PATHWAYS)
// ==========================================================================

function initCareerGravity() {
  const canvas = document.getElementById("careerGravityCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = canvas.parentElement.clientWidth || 840;
    canvas.height = canvas.parentElement.clientHeight || 520;
  }
  resize();
  window.addEventListener("resize", resize);

  let angleTime = 0;
  function render() {
    angleTime += 0.008;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    CAREER_TRAJECTORIES.forEach((career, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, career.orbitRadius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      const orbitSpeed = 0.6 - idx * 0.08;
      const angle = angleTime * orbitSpeed + idx * (Math.PI * 2 / CAREER_TRAJECTORIES.length);
      const px = cx + career.orbitRadius * Math.cos(angle);
      const py = cy + career.orbitRadius * Math.sin(angle);

      ctx.beginPath();
      ctx.arc(px, py, 14, 0, Math.PI * 2);
      ctx.fillStyle = career.color;
      ctx.shadowColor = career.color;
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();

      ctx.font = "700 10px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "#f8fafc";
      ctx.textAlign = "center";
      ctx.fillText(career.title, px, py + 22);

      ctx.font = "600 9px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#38bdf8";
      ctx.fillText(career.match, px, py + 34);
    });

    requestAnimationFrame(render);
  }
  render();

  // Render Career Pathway Cards with Complete 4-Step Journey
  const cardsGrid = document.getElementById("career-planets-grid");
  if (cardsGrid) {
    cardsGrid.innerHTML = CAREER_TRAJECTORIES.map(c => `
      <div class="career-path-card">
        <div class="career-path-top">
          <span class="career-path-title">${c.title}</span>
          <span class="career-orbit-badge">${c.match}</span>
        </div>
        <p class="career-why-match">${c.whyMatch}</p>

        <!-- Complete 4-Step Pathway -->
        <div class="career-trajectory-chain">
          <span class="chain-label">COMPLETE 4-STEP DISCOVERY PATHWAY:</span>
          <div class="chain-steps">
            <strong>Reel:</strong> ${c.suggestedReelTitle} ➔<br>
            <strong>Interest:</strong> ${c.relatedInterests.join(" + ")} ➔<br>
            <strong>Career:</strong> ${c.title} ➔<br>
            <strong>Project:</strong> ${c.suggestedProjectTitle}
          </div>
        </div>

        <div class="career-skill-row">
          ${c.skills.map(s => `<span class="stack-tag">${s}</span>`).join("")}
        </div>
      </div>
    `).join("");
  }
}

// ==========================================================================
// 6. DYNAMIC REEL VISUAL SHADERS (CANVAS)
// ==========================================================================

function initReelShader(canvas, visualType) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let animId;
  let t = Math.random() * 50;

  function resize() {
    canvas.width = canvas.parentElement.clientWidth || 440;
    canvas.height = canvas.parentElement.clientHeight || 740;
  }
  resize();

  function draw() {
    t += 0.02;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#080c18");
    bg.addColorStop(1, "#03050a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    if (visualType === "neural_mesh" || visualType === "local_llm") {
      const nodes = 15;
      for (let i = 0; i < nodes; i++) {
        const nx = (w * 0.2) + Math.sin(t + i) * (w * 0.3) + (i % 3) * (w * 0.2);
        const ny = (h * 0.2) + (i / nodes) * (h * 0.55) + Math.cos(t * 0.8 + i) * 18;

        ctx.beginPath();
        ctx.arc(nx, ny, 3.5 + Math.sin(t + i), 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? "#818cf8" : "#22d3ee";
        ctx.fill();

        for (let j = i + 1; j < nodes; j++) {
          const mx = (w * 0.2) + Math.sin(t + j) * (w * 0.3) + (j % 3) * (w * 0.2);
          const my = (h * 0.2) + (j / nodes) * (h * 0.55) + Math.cos(t * 0.8 + j) * 18;
          if (Math.hypot(nx - mx, ny - my) < 120) {
            ctx.beginPath();
            ctx.moveTo(nx, ny);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = "rgba(99, 102, 241, 0.25)";
            ctx.stroke();
          }
        }
      }
    } else if (visualType === "fuzzing_terminal" || visualType === "rust_compiler") {
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(52, 211, 153, 0.45)";
      for (let y = 40; y < h - 140; y += 24) {
        const addr = `0x${Math.floor((Math.sin(t + y) + 1) * 899999).toString(16)}`;
        ctx.fillText(`> [MEM_OK] ${addr} : MOV RAX, [RSP+${Math.floor(y % 16)}]`, 24, y);
      }
    } else if (visualType === "cloud_infra" || visualType === "cascade_fail") {
      const racks = 5;
      for (let r = 0; r < racks; r++) {
        const rx = w * 0.22 + r * 38;
        const rh = 100 + Math.sin(t * 2 + r) * 40;
        const ry = h * 0.45 - rh / 2;

        ctx.fillStyle = "rgba(6, 182, 212, 0.18)";
        ctx.fillRect(rx, ry, 26, rh);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
        ctx.strokeRect(rx, ry, 26, rh);

        ctx.fillStyle = Math.sin(t * 3 + r) > 0 ? "#10b981" : "#ec4899";
        ctx.fillRect(rx + 6, ry + 12, 4, 4);
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(0, h * 0.45);
      for (let x = 0; x < w; x += 10) {
        const y = h * 0.45 + Math.sin(x * 0.02 + t * 2) * 35 + Math.cos(x * 0.04 + t) * 15;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    animId = requestAnimationFrame(draw);
  }
  draw();
  return () => cancelAnimationFrame(animId);
}

// ==========================================================================
// 7. CINEMATIC FEED & PROJECT BLUEPRINTS RENDERING
// ==========================================================================

function renderCinematicFeed() {
  const container = document.getElementById("cinematic-reels-container");
  if (!container) return;

  container.innerHTML = "";
  const reels = TechReelEngine.getRecommendations();

  document.getElementById("stepper-total").textContent = reels.length;

  reels.forEach((reel, idx) => {
    const isLiked = TechReelEngine.userInteractions.some(i => i.reelId === reel.id && i.liked);
    const isSaved = TechReelEngine.userInteractions.some(i => i.reelId === reel.id && i.saved);
    const isFollowing = TechReelEngine.followingCreators.has(reel.handle);

    const typeClass = reel.recType === "Direct Interest" ? "direct" :
                      reel.recType === "Adjacent Interest" ? "adjacent" :
                      reel.recType === "Skill Building" ? "skill" :
                      reel.recType === "Career Discovery" ? "career" : "exploration";

    const card = document.createElement("article");
    card.className = "reel-card";
    card.id = `reel-${reel.id}`;
    card.dataset.index = idx;
    card.dataset.topic = reel.topic;

    card.innerHTML = `
      <div class="reel-visual-layer" onclick="togglePlayPause(${reel.id})">
        <canvas class="reel-canvas-visual" id="reel-shader-${reel.id}"></canvas>
        <div class="reel-overlay-gradient"></div>
        <div class="reel-play-toggle-indicator" id="play-ind-${reel.id}">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </div>
      </div>

      <div class="reel-card-top-bar">
        <div class="reel-badge-group">
          <span class="rec-type-badge ${typeClass}">● ${reel.recType}</span>
          <span class="difficulty-pill">${reel.difficulty}</span>
        </div>
        <div class="match-pct-pill">
          <span>⚡</span>
          <span>${reel.matchScore}% Match</span>
        </div>
      </div>

      <!-- Action Sidebar -->
      <div class="reel-sidebar-actions">
        <button class="reel-action-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike(${reel.id})" title="Like">
          <div class="btn-icon-bubble">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>
          <span>${reel.likesCount + (isLiked ? 1 : 0)}</span>
        </button>

        <button class="reel-action-btn ${isSaved ? 'saved' : ''}" onclick="toggleSave(${reel.id})" title="Save to Project Library">
          <div class="btn-icon-bubble">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </div>
          <span>${reel.savesCount + (isSaved ? 1 : 0)}</span>
        </button>

        <button class="reel-action-btn" onclick="openCommentsModal(${reel.id})" title="Comments">
          <div class="btn-icon-bubble">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
          <span>${reel.commentsCount}</span>
        </button>

        <button class="reel-action-btn" onclick="shareReel(${reel.id})" title="Share">
          <div class="btn-icon-bubble">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m4 12 8-8 8 8M12 4v16"/></svg>
          </div>
          <span>Share</span>
        </button>

        <button class="reel-action-btn why-this-action-btn" onclick="openReasoningModal(${reel.id})" title="Open AI Reasoning Trail">
          <div class="btn-icon-bubble">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <span>Why this?</span>
        </button>
      </div>

      <!-- Bottom Meta -->
      <div class="reel-content-bottom">
        <div class="reel-creator-row">
          <div class="creator-avatar">${reel.creator.substring(0, 2).toUpperCase()}</div>
          <div class="creator-info">
            <span class="creator-handle">${reel.creator}</span>
            <span class="creator-title">${reel.handle}</span>
          </div>
          <button class="btn-follow ${isFollowing ? 'following' : ''}" onclick="toggleFollow('${reel.handle}')">
            ${isFollowing ? 'Following' : '+ Follow'}
          </button>
        </div>

        <h2 class="reel-title">${reel.title}</h2>
        <p class="reel-description">${reel.description}</p>

        <div class="reel-tags-row">
          ${reel.tags.map(t => `<span class="reel-tag">${t}</span>`).join("")}
        </div>

        <div class="reel-feedback-bar">
          <span>Interest Feedback Loop:</span>
          <div class="feedback-btn-group">
            <button class="feedback-pill" onclick="giveReelFeedback(${reel.id}, 'positive')">👍 More like this</button>
            <button class="feedback-pill" onclick="giveReelFeedback(${reel.id}, 'negative')">👎 Not interested</button>
          </div>
        </div>
      </div>

      <div class="reel-progress-track">
        <div class="reel-progress-fill" id="reel-pbar-${reel.id}"></div>
      </div>
    `;

    container.appendChild(card);
    const canvas = document.getElementById(`reel-shader-${reel.id}`);
    initReelShader(canvas, reel.visualType);
  });

  // Render Mini DNA in Left HUD
  const dnaBars = document.getElementById("feed-dna-mini-bars");
  if (dnaBars) {
    dnaBars.innerHTML = `
      <div class="dna-mini-row">
        <div class="dna-mini-top"><span>Builder</span><strong>${TechReelEngine.techDNA.builder}%</strong></div>
        <div class="dna-mini-track"><div class="dna-mini-fill fill-indigo" style="width: ${TechReelEngine.techDNA.builder}%;"></div></div>
      </div>
      <div class="dna-mini-row">
        <div class="dna-mini-top"><span>Problem Solver</span><strong>${TechReelEngine.techDNA.solver}%</strong></div>
        <div class="dna-mini-track"><div class="dna-mini-fill fill-cyan" style="width: ${TechReelEngine.techDNA.solver}%;"></div></div>
      </div>
      <div class="dna-mini-row">
        <div class="dna-mini-top"><span>Explorer</span><strong>${TechReelEngine.techDNA.explorer}%</strong></div>
        <div class="dna-mini-track"><div class="dna-mini-fill fill-amber" style="width: ${TechReelEngine.techDNA.explorer}%;"></div></div>
      </div>
    `;
  }
}

function renderProjectBlueprints() {
  const grid = document.getElementById("project-blueprints-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS_CATALOG.map(p => `
    <div class="project-blueprint-card">
      <div class="project-card-top">
        <span class="project-icon-badge">${p.icon}</span>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="match-pct-pill">⚡ ${p.matchScore}% Match</span>
          <span class="difficulty-tag ${p.diffClass}">${p.difficulty}</span>
        </div>
      </div>
      <h3 class="project-title">${p.title}</h3>
      <div class="project-why-box">
        <strong>✦ Why for you:</strong> ${p.why}
      </div>
      <div class="project-stack-tags">
        ${p.skills.map(s => `<span class="stack-tag">${s}</span>`).join("")}
      </div>
      <button class="btn-explore-project" onclick="openBlueprintModal('${p.id}')">
        <span>Explore Project Roadmap</span>
        <span>➔</span>
      </button>
    </div>
  `).join("");
}

function renderGalaxy() {
  const planetContainer = document.getElementById("galaxy-planets-container");
  const reelsGrid = document.getElementById("galaxy-reels-grid");

  if (planetContainer && planetContainer.children.length === 0) {
    const planets = [
      { name: "AI & ML", icon: "🤖", topic: "AI", count: "8 reels" },
      { name: "Code & Systems", icon: "💻", topic: "Software Engineering", count: "6 reels" },
      { name: "Security", icon: "🔐", topic: "Cybersecurity", count: "4 reels" },
      { name: "Cloud", icon: "☁️", topic: "Cloud Computing", count: "5 reels" },
      { name: "Data & RAG", icon: "📊", topic: "Data Science", count: "3 reels" },
      { name: "Game Physics", icon: "🎮", topic: "Game Development", count: "4 reels" },
      { name: "Robotics", icon: "🦾", topic: "Robotics", count: "3 reels" },
      { name: "AI SaaS", icon: "🚀", topic: "Startups", count: "5 reels" }
    ];

    planetContainer.innerHTML = planets.map(p => `
      <div class="galaxy-planet-item" onclick="filterGalaxyPlanet('${p.topic}')" id="planet-${p.topic.replace(/\s+/g, '-')}">
        <div class="planet-orb">${p.icon}</div>
        <span class="planet-name">${p.name}</span>
        <span class="planet-count">${p.count}</span>
      </div>
    `).join("");
  }

  const allReels = TechReelEngine.getRecommendations();
  let filtered = allReels;
  const q = TechReelEngine.searchQuery.toLowerCase().trim();

  if (q) {
    filtered = allReels.filter(r => {
      return r.title.toLowerCase().includes(q) ||
             r.description.toLowerCase().includes(q) ||
             r.tags.some(t => t.toLowerCase().includes(q)) ||
             (q.includes("ai") && (r.topic === "AI" || r.topic === "Data Science")) ||
             (q.includes("web") && r.topic === "Software Engineering") ||
             (q.includes("hack") && r.topic === "Cybersecurity");
    });
  } else if (TechReelEngine.activePlanet) {
    filtered = allReels.filter(r => r.topic === TechReelEngine.activePlanet);
  }

  document.getElementById("galaxy-results-count").textContent = `${filtered.length} reels surfaced`;

  if (reelsGrid) {
    reelsGrid.innerHTML = filtered.map(reel => `
      <div class="galaxy-reel-card">
        <div class="galaxy-thumb" onclick="jumpToReel(${reel.id})">
          <canvas class="galaxy-thumb-canvas" id="galaxy-canvas-${reel.id}"></canvas>
          <div class="match-pct-pill" style="position: absolute; top: 10px; right: 10px;">
            <span>${reel.matchScore}% Match</span>
          </div>
        </div>
        <div class="galaxy-card-body">
          <span class="rec-type-badge direct" style="width: fit-content;">${reel.subtopic}</span>
          <h4 class="galaxy-card-title">${reel.title}</h4>
          <p class="galaxy-card-desc">${reel.description}</p>
          <div class="galaxy-card-footer">
            <span style="font-size: 0.74rem; color: var(--text-muted);">${reel.creator}</span>
            <button class="btn-galaxy-why" onclick="openReasoningModal(${reel.id})">AI Trail ➔</button>
          </div>
        </div>
      </div>
    `).join("");

    filtered.forEach(reel => {
      const c = document.getElementById(`galaxy-canvas-${reel.id}`);
      if (c) initReelShader(c, reel.visualType);
    });
  }
}

// ==========================================================================
// 8. EVIDENCE-BASED AI REASONING TRAIL ("Why this Reel?")
// ==========================================================================

function openReasoningModal(reelId) {
  const reels = TechReelEngine.getRecommendations();
  const reel = reels.find(r => r.id === reelId) || REELS_DATABASE.find(r => r.id === reelId);
  if (!reel) return;

  const modal = document.getElementById("modal-ai-reasoning");
  document.getElementById("trail-reel-title").textContent = reel.title;
  document.getElementById("trail-match-score").textContent = `${reel.matchScore}%`;
  document.getElementById("trail-eng-score").textContent = `${reel.entertainmentScore}%`;
  document.getElementById("trail-edu-score").textContent = `${reel.educationalScore}%`;
  document.getElementById("trail-career-score").textContent = `${reel.careerRelevance}%`;
  document.getElementById("trail-rec-type").textContent = `${reel.recType} (70% Target)`;
  document.getElementById("trail-conf-val").textContent = `High (${reel.matchScore}%)`;

  const cascade = document.getElementById("reasoning-trail-cascade");
  cascade.innerHTML = `
    <div class="trail-step-item" style="animation-delay: 50ms;">
      <span class="trail-step-label">STAGE 1: RAW BEHAVIORAL SIGNALS</span>
      <span class="trail-step-text">6 high-completion AI videos watched (>85% completion rate)</span>
    </div>
    <div class="trail-step-item" style="animation-delay: 150ms;">
      <span class="trail-step-label">STAGE 2: INTENT EXTRACTION</span>
      <span class="trail-step-text">3 saved programming videos + 2 project demonstrations replayed</span>
    </div>
    <div class="trail-step-item" style="animation-delay: 250ms;">
      <span class="trail-step-label">STAGE 3: TOPOLOGY ADJACENCY MAPPING</span>
      <span class="trail-step-text">Cross-referenced ${reel.topic} with startup building & API orchestration graph</span>
    </div>
    <div class="trail-step-item" style="animation-delay: 350ms;">
      <span class="trail-step-label">STAGE 4: LATENT INTEREST INFERRED</span>
      <span class="trail-step-text"><strong>Applied AI + AI Engineering + Product Building</strong> (Not simple keyword matching)</span>
    </div>
    <div class="trail-step-item" style="animation-delay: 450ms;">
      <span class="trail-step-label">STAGE 5: REEL SURFACED</span>
      <span class="trail-step-text">Matched "${reel.title}" with 94% confidence rating.</span>
    </div>
  `;

  modal.classList.add("open");
}

function closeReasoningModal() {
  document.getElementById("modal-ai-reasoning").classList.remove("open");
}

function openBlueprintModal(projId) {
  const proj = PROJECTS_CATALOG.find(p => p.id === projId);
  if (!proj) return;

  const modal = document.getElementById("modal-project-blueprint");
  const body = document.getElementById("blueprint-modal-body");

  body.innerHTML = `
    <div class="trail-intro-box">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
        <h4>${proj.icon} ${proj.title}</h4>
        <span class="match-pct-pill">⚡ ${proj.matchScore}% Match</span>
      </div>
      <p>${proj.why}</p>
    </div>

    <div style="margin-bottom: 16px;">
      <span class="reason-label">✦ RECOMMENDED TECH STACK:</span>
      <div class="project-stack-tags" style="margin-top: 6px;">
        ${proj.skills.map(s => `<span class="stack-tag">${s}</span>`).join("")}
      </div>
    </div>

    <div style="margin-bottom: 20px;">
      <span class="reason-label">✦ STEP-BY-STEP BUILD ROADMAP:</span>
      <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 8px;">
        ${proj.roadmap.map(step => `
          <div style="background: rgba(8, 12, 24, 0.6); padding: 10px 14px; border-radius: 8px; font-size: 0.84rem; color: var(--text-high); border-left: 2px solid var(--neon-cyan);">
            ${step}
          </div>
        `).join("")}
      </div>
    </div>

    <button class="action-pill-btn primary" style="width: 100%;" onclick="jumpToReel(${proj.starterReelId}); closeBlueprintModal();">
      <span>Watch Recommended Starter Reel #${proj.starterReelId} ➔</span>
    </button>
  `;

  modal.classList.add("open");
}

function closeBlueprintModal() {
  document.getElementById("modal-project-blueprint").classList.remove("open");
}

function openCommentsModal(reelId) {
  const modal = document.getElementById("modal-comments");
  const list = document.getElementById("comments-stream-list");

  list.innerHTML = MOCK_COMMENTS.map(c => `
    <div class="comment-bubble-item">
      <div class="comment-avatar-bubble">${c.author.substring(0, 2).toUpperCase()}</div>
      <div class="comment-body-box">
        <span class="comment-author-name">${c.author}</span>
        <span class="comment-msg-text">${c.text}</span>
      </div>
    </div>
  `).join("");

  modal.classList.add("open");
}

function closeCommentsModal() {
  document.getElementById("modal-comments").classList.remove("open");
}

function postNewComment() {
  const input = document.getElementById("comment-text-input");
  const text = input.value.trim();
  if (!text) return;

  MOCK_COMMENTS.unshift({ author: "You (Learner)", text });
  input.value = "";
  openCommentsModal(1);
  showToast("Comment posted to learning thread!", "success");
}

function openAIMemoryDrawer() {
  const container = document.getElementById("memory-cards-container");
  if (container) {
    container.innerHTML = TechReelEngine.aiMemory.map(m => `
      <div class="memory-card">
        <span class="memory-quote">"${m.quote}"</span>
        <span class="memory-tag">${m.tag}</span>
      </div>
    `).join("");
  }
  document.getElementById("ai-memory-drawer").classList.add("open");
}

function closeAIMemoryDrawer() {
  document.getElementById("ai-memory-drawer").classList.remove("open");
}

// ==========================================================================
// 9. SIMULATE 10 SCROLLS & RESET DEMO
// ==========================================================================

async function triggerSimulateScrolls() {
  TechReelEngine.simulate10Scrolls();

  // Update DNA UI
  document.getElementById("score-builder").textContent = `${TechReelEngine.techDNA.builder}%`;
  document.getElementById("score-solver").textContent = `${TechReelEngine.techDNA.solver}%`;
  document.getElementById("score-explorer").textContent = `${TechReelEngine.techDNA.explorer}%`;
  document.getElementById("score-creator").textContent = `${TechReelEngine.techDNA.creator}%`;
  document.getElementById("bar-builder").style.width = `${TechReelEngine.techDNA.builder}%`;
  document.getElementById("bar-solver").style.width = `${TechReelEngine.techDNA.solver}%`;
  document.getElementById("bar-explorer").style.width = `${TechReelEngine.techDNA.explorer}%`;
  document.getElementById("bar-creator").style.width = `${TechReelEngine.techDNA.creator}%`;

  // Update Evolution Timeline UI
  document.getElementById("evo-today-ai").textContent = `${TechReelEngine.evolution.current[0].score}%`;
  document.getElementById("evo-bar-today-ai").style.width = `${TechReelEngine.evolution.current[0].score}%`;
  document.getElementById("evo-today-agents").textContent = `${TechReelEngine.evolution.current[1].score}%`;
  document.getElementById("evo-bar-today-agents").style.width = `${TechReelEngine.evolution.current[1].score}%`;
  document.getElementById("evo-today-prog").textContent = `${TechReelEngine.evolution.current[2].score}%`;
  document.getElementById("evo-bar-today-prog").style.width = `${TechReelEngine.evolution.current[2].score}%`;
  document.getElementById("evo-today-prod").textContent = `${TechReelEngine.evolution.current[3].score}%`;
  document.getElementById("evo-bar-today-prod").style.width = `${TechReelEngine.evolution.current[3].score}%`;
  document.getElementById("evolution-narrative-text").textContent = `"${TechReelEngine.evolution.narrative}"`;

  // Update Transformation Stats UI
  document.getElementById("trans-reels-count").textContent = TechReelEngine.stats.reelsWatched;
  document.getElementById("trans-concepts-count").textContent = TechReelEngine.stats.conceptsDiscovered;
  document.getElementById("trans-interests-count").textContent = TechReelEngine.stats.interestsCount;

  renderCinematicFeed();
  renderGalaxy();

  // Async sync with Express API
  try {
    fetch("/api/simulate", { method: "POST" }).catch(() => {});
  } catch (err) {}

  showToast("✦ Simulated 10 scrolls: Constellation morphed & timeline evolved!", "success");
}

async function triggerResetDemo() {
  TechReelEngine.resetDemo();

  // Reset DNA UI
  document.getElementById("score-builder").textContent = `${TechReelEngine.techDNA.builder}%`;
  document.getElementById("score-solver").textContent = `${TechReelEngine.techDNA.solver}%`;
  document.getElementById("score-explorer").textContent = `${TechReelEngine.techDNA.explorer}%`;
  document.getElementById("score-creator").textContent = `${TechReelEngine.techDNA.creator}%`;
  document.getElementById("bar-builder").style.width = `${TechReelEngine.techDNA.builder}%`;
  document.getElementById("bar-solver").style.width = `${TechReelEngine.techDNA.solver}%`;
  document.getElementById("bar-explorer").style.width = `${TechReelEngine.techDNA.explorer}%`;
  document.getElementById("bar-creator").style.width = `${TechReelEngine.techDNA.creator}%`;

  // Reset Evolution Timeline UI
  document.getElementById("evo-today-ai").textContent = "91%";
  document.getElementById("evo-bar-today-ai").style.width = "91%";
  document.getElementById("evo-today-agents").textContent = "84%";
  document.getElementById("evo-bar-today-agents").style.width = "84%";
  document.getElementById("evo-today-prog").textContent = "79%";
  document.getElementById("evo-bar-today-prog").style.width = "79%";
  document.getElementById("evo-today-prod").textContent = "73%";
  document.getElementById("evo-bar-today-prod").style.width = "73%";
  document.getElementById("evolution-narrative-text").textContent = `"${TechReelEngine.evolution.narrative}"`;

  // Reset Transformation Stats UI
  document.getElementById("trans-reels-count").textContent = 42;
  document.getElementById("trans-concepts-count").textContent = 18;
  document.getElementById("trans-interests-count").textContent = 7;

  renderCinematicFeed();
  renderGalaxy();

  // Async sync with Express API
  try {
    fetch("/api/reset", { method: "POST" }).catch(() => {});
  } catch (err) {}

  showToast("↺ Demo profile reset to baseline state.", "info");
}

// ==========================================================================
// 10. SOCIAL INTERACTIONS, FEEDBACK & NAVIGATION
// ==========================================================================

function switchMainTab(tabId) {
  document.querySelectorAll(".pill-link, .dock-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });

  document.querySelectorAll(".universe-panel").forEach(panel => {
    panel.classList.remove("active");
  });

  const target = document.getElementById(`view-${tabId}`);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  closeAIMemoryDrawer();
}

function toggleLike(reelId) {
  let item = TechReelEngine.userInteractions.find(i => i.reelId === reelId);
  if (!item) {
    item = { reelId, watchedPercentage: 90, liked: true, saved: false, shared: false, replayed: false, feedback: null };
    TechReelEngine.userInteractions.push(item);
  } else {
    item.liked = !item.liked;
  }

  renderCinematicFeed();
  try {
    fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reelId, type: "like" })
    }).catch(() => {});
  } catch (e) {}

  showToast(item.liked ? "❤️ Liked! Synapse weight boosted in Constellation." : "Like removed.", "info");
}

function toggleSave(reelId) {
  let item = TechReelEngine.userInteractions.find(i => i.reelId === reelId);
  if (!item) {
    item = { reelId, watchedPercentage: 90, liked: false, saved: true, shared: false, replayed: false, feedback: null };
    TechReelEngine.userInteractions.push(item);
  } else {
    item.saved = !item.saved;
  }

  renderCinematicFeed();
  try {
    fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reelId, type: "save" })
    }).catch(() => {});
  } catch (e) {}

  showToast(item.saved ? "🔖 Reel saved to Project Blueprint library!" : "Removed from library.", "success");
}

function toggleFollow(handle) {
  if (TechReelEngine.followingCreators.has(handle)) {
    TechReelEngine.followingCreators.delete(handle);
    showToast(`Unfollowed ${handle}`, "info");
  } else {
    TechReelEngine.followingCreators.add(handle);
    showToast(`✓ Following ${handle}! High priority in feed.`, "success");
  }
  renderCinematicFeed();
}

function togglePlayPause(reelId) {
  TechReelEngine.isPlaying = !TechReelEngine.isPlaying;
  const ind = document.getElementById(`play-ind-${reelId}`);
  if (ind) {
    ind.classList.add("show");
    setTimeout(() => ind.classList.remove("show"), 500);
  }
}

function giveReelFeedback(reelId, type) {
  let item = TechReelEngine.userInteractions.find(i => i.reelId === reelId);
  if (!item) {
    item = { reelId, watchedPercentage: 80, liked: false, saved: false, shared: false, replayed: false, feedback: type };
    TechReelEngine.userInteractions.push(item);
  } else {
    item.feedback = type;
  }

  renderCinematicFeed();
  try {
    fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reelId, type })
    }).catch(() => {});
  } catch (e) {}

  showToast(type === "positive" ? "Got it! Increased weight for practical builds." : "Adjusted: Lowered frequency for this subtopic.", "info");
}

function shareReel(reelId) {
  showToast("↗ Link copied to clipboard! Share with your cohort.", "info");
}

function filterGalaxyPlanet(topic) {
  TechReelEngine.activePlanet = TechReelEngine.activePlanet === topic ? null : topic;
  TechReelEngine.searchQuery = "";
  document.getElementById("galaxy-search-input").value = "";

  document.querySelectorAll(".galaxy-planet-item").forEach(p => p.classList.remove("active-planet"));
  if (TechReelEngine.activePlanet) {
    const el = document.getElementById(`planet-${topic.replace(/\s+/g, '-')}`);
    if (el) el.classList.add("active-planet");
  }

  renderGalaxy();
}

function jumpToReel(reelId) {
  switchMainTab("feed");
  const card = document.getElementById(`reel-${reelId}`);
  if (card) {
    card.scrollIntoView({ behavior: "smooth" });
  }
}

function showToast(msg, type = "info") {
  const hub = document.getElementById("toast-hub");
  if (!hub) return;

  const bubble = document.createElement("div");
  bubble.className = "toast-bubble";
  bubble.innerHTML = `<span class="toast-spark">✦</span><span>${msg}</span>`;
  hub.appendChild(bubble);

  setTimeout(() => {
    bubble.classList.add("closing");
    setTimeout(() => bubble.remove(), 240);
  }, 3200);
}

// ==========================================================================
// 11. INITIALIZATION & LIFECYCLE
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initStarfield();
  initConstellation();
  initCareerGravity();
  renderCinematicFeed();
  renderProjectBlueprints();
  renderGalaxy();

  document.getElementById("btn-post-comment")?.addEventListener("click", postNewComment);
  document.getElementById("comment-text-input")?.addEventListener("keypress", (e) => {
    if (e.key === "Enter") postNewComment();
  });

  const searchInput = document.getElementById("galaxy-search-input");
  const clearBtn = document.getElementById("btn-clear-galaxy-search");

  searchInput?.addEventListener("input", (e) => {
    TechReelEngine.searchQuery = e.target.value;
    clearBtn.style.display = TechReelEngine.searchQuery ? "block" : "none";
    renderGalaxy();
  });

  clearBtn?.addEventListener("click", () => {
    searchInput.value = "";
    TechReelEngine.searchQuery = "";
    clearBtn.style.display = "none";
    renderGalaxy();
  });

  document.querySelectorAll(".galaxy-tag-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const q = btn.dataset.query;
      searchInput.value = q;
      TechReelEngine.searchQuery = q;
      clearBtn.style.display = "block";
      renderGalaxy();
    });
  });

  document.getElementById("btn-stepper-next")?.addEventListener("click", () => {
    const cards = document.querySelectorAll(".reel-card");
    TechReelEngine.currentReelIndex = Math.min(cards.length - 1, TechReelEngine.currentReelIndex + 1);
    cards[TechReelEngine.currentReelIndex]?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("stepper-curr").textContent = TechReelEngine.currentReelIndex + 1;
  });

  document.getElementById("btn-stepper-prev")?.addEventListener("click", () => {
    const cards = document.querySelectorAll(".reel-card");
    TechReelEngine.currentReelIndex = Math.max(0, TechReelEngine.currentReelIndex - 1);
    cards[TechReelEngine.currentReelIndex]?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("stepper-curr").textContent = TechReelEngine.currentReelIndex + 1;
  });
});
