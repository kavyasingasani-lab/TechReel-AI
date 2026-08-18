/**
 * TECHREEL AI — PRODUCTION SERVER (v2.5)
 * ==========================================================================
 * Express REST API + Static Asset Server
 * Production-ready for Render, Heroku, Railway, Docker, and Node environments.
 * ==========================================================================
 */

const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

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

// Active State
let userState = {
  interactions: JSON.parse(JSON.stringify(BASELINE_INTERACTIONS)),
  techDNA: { builder: 82, solver: 88, explorer: 74, creator: 69 },
  stats: { reelsWatched: 42, conceptsDiscovered: 18, interestsCount: 7, careersCount: 4, projectsCount: 3 },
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
  ]
};

function calculateScore(reel) {
  const topicWeight = TOPIC_GRAPH[reel.topic]?.baseScore || 60;
  const alignment = (topicWeight / 100) * 100;
  const predictedEngagement = (reel.entertainmentScore * 0.7) + (reel.educationalScore * 0.3);
  const eduValue = reel.educationalScore;
  const careerRelevance = reel.careerRelevance;
  const isAdjacent = TOPIC_GRAPH["AI"].adjacent.includes(reel.topic) ? 88 : 65;
  const hasInteracted = userState.interactions.some(i => i.reelId === reel.id);
  const novelty = hasInteracted ? 55 : 92;

  let score = (
    alignment * 0.30 +
    predictedEngagement * 0.20 +
    eduValue * 0.15 +
    careerRelevance * 0.15 +
    isAdjacent * 0.10 +
    novelty * 0.10
  );

  const interaction = userState.interactions.find(i => i.reelId === reel.id);
  if (interaction) {
    if (interaction.feedback === "positive") score += 8;
    if (interaction.feedback === "negative") score -= 25;
    if (interaction.liked) score += 4;
    if (interaction.saved) score += 5;
    if (interaction.replayed) score += 3;
  }

  return Math.min(99, Math.max(58, Math.round(score)));
}

function classifyType(reel, score) {
  if (reel.topic === "AI" || TOPIC_GRAPH[reel.topic]?.baseScore >= 80) {
    if (reel.careerRelevance >= 94) return "Career Discovery";
    return "Direct Interest";
  } else if (TOPIC_GRAPH["AI"].adjacent.includes(reel.topic)) {
    if (reel.educationalScore >= 92) return "Skill Building";
    return "Adjacent Interest";
  } else {
    return "Exploration";
  }
}

// ==========================================================================
// 2. REST API ENDPOINTS
// ==========================================================================

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "TechReel AI",
    version: "2.5.0",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString()
  });
});

// Recommendations Feed
app.get("/api/recommendations", (req, res) => {
  const scored = REELS_DATABASE.map(reel => {
    const matchScore = calculateScore(reel);
    const recType = classifyType(reel, matchScore);
    return { ...reel, matchScore, recType };
  });
  scored.sort((a, b) => b.matchScore - a.matchScore);
  res.json({ success: true, count: scored.length, data: scored });
});

// Topic Graph & Interests
app.get("/api/interests", (req, res) => {
  res.json({ success: true, data: TOPIC_GRAPH });
});

// Interest Evolution Timeline
app.get("/api/evolution", (req, res) => {
  res.json({ success: true, data: userState.evolution });
});

// Tech DNA & Stats
app.get("/api/dna", (req, res) => {
  res.json({
    success: true,
    data: {
      techDNA: userState.techDNA,
      stats: userState.stats
    }
  });
});

// Project Blueprints
app.get("/api/projects", (req, res) => {
  res.json({ success: true, count: PROJECTS_CATALOG.length, data: PROJECTS_CATALOG });
});

// Career Trajectories
app.get("/api/careers", (req, res) => {
  res.json({ success: true, count: CAREER_TRAJECTORIES.length, data: CAREER_TRAJECTORIES });
});

// AI Memory Observations
app.get("/api/memory", (req, res) => {
  res.json({ success: true, count: userState.aiMemory.length, data: userState.aiMemory });
});

// Simulate 10 Scrolls Telemetry
app.post("/api/simulate", (req, res) => {
  userState.techDNA.builder = Math.min(96, userState.techDNA.builder + 4);
  userState.techDNA.solver = Math.min(94, userState.techDNA.solver + 3);
  userState.techDNA.explorer = Math.min(88, userState.techDNA.explorer + 5);
  userState.techDNA.creator = Math.min(84, userState.techDNA.creator + 4);

  TOPIC_GRAPH["AI"].baseScore = Math.min(98, TOPIC_GRAPH["AI"].baseScore + 3);
  TOPIC_GRAPH["Software Engineering"].baseScore = Math.min(92, TOPIC_GRAPH["Software Engineering"].baseScore + 4);
  TOPIC_GRAPH["Cloud Computing"].baseScore = Math.min(88, TOPIC_GRAPH["Cloud Computing"].baseScore + 5);

  userState.evolution.current[0].score = Math.min(98, userState.evolution.current[0].score + 3);
  userState.evolution.current[1].score = Math.min(94, userState.evolution.current[1].score + 4);
  userState.evolution.current[2].score = Math.min(90, userState.evolution.current[2].score + 3);
  userState.evolution.current[3].score = Math.min(86, userState.evolution.current[3].score + 4);

  userState.evolution.narrative = "Your latest scroll stream reinforced applied systems building: your interest in autonomous agent loops and cloud edge orchestration jumped by +34%.";

  userState.stats.reelsWatched += 10;
  userState.stats.conceptsDiscovered = Math.min(28, userState.stats.conceptsDiscovered + 4);
  userState.stats.interestsCount = Math.min(12, userState.stats.interestsCount + 1);

  userState.interactions.push({
    reelId: 8,
    watchedPercentage: 98,
    liked: true,
    saved: true,
    shared: true,
    replayed: true,
    feedback: "positive"
  });

  userState.aiMemory.unshift({
    quote: "You engaged deeply with cloud edge scalability and microservice bulkheads in your latest session.",
    tag: "✦ Recent Telemetry Leap"
  });

  res.json({
    success: true,
    message: "Simulated 10 scrolls successfully.",
    data: {
      techDNA: userState.techDNA,
      stats: userState.stats,
      evolution: userState.evolution
    }
  });
});

// Reset Demo Profile
app.post("/api/reset", (req, res) => {
  userState.interactions = JSON.parse(JSON.stringify(BASELINE_INTERACTIONS));
  userState.techDNA = { builder: 82, solver: 88, explorer: 74, creator: 69 };
  userState.stats = { reelsWatched: 42, conceptsDiscovered: 18, interestsCount: 7, careersCount: 4, projectsCount: 3 };

  TOPIC_GRAPH["AI"].baseScore = 92;
  TOPIC_GRAPH["Software Engineering"].baseScore = 79;
  TOPIC_GRAPH["Startups"].baseScore = 73;
  TOPIC_GRAPH["Cloud Computing"].baseScore = 68;

  userState.evolution.current = [
    { name: "Applied AI", score: 91 },
    { name: "AI Agents", score: 84 },
    { name: "Full Stack Systems", score: 79 },
    { name: "Product Building", score: 73 }
  ];
  userState.evolution.narrative = "Your curiosity appears to be shifting from passively watching conceptual AI content toward understanding how real AI products and agent workflows are built.";

  userState.aiMemory = [
    { quote: "You tend to finish practical demonstrations until the end.", tag: "✦ High Retention Signal" },
    { quote: "You frequently save videos showing real project builds and code repositories.", tag: "✦ Builder Preference" },
    { quote: "Your AI interest is shifting from conceptual overviews toward building autonomous applications.", tag: "✦ Latent Evolution" },
    { quote: "You're increasingly exploring AI agents and vector embeddings.", tag: "✦ Emerging Frontier" }
  ];

  res.json({
    success: true,
    message: "Demo profile reset to baseline state.",
    data: {
      techDNA: userState.techDNA,
      stats: userState.stats,
      evolution: userState.evolution
    }
  });
});

// User Feedback / Like / Save
app.post("/api/feedback", (req, res) => {
  const { reelId, type } = req.body;
  if (!reelId) return res.status(400).json({ error: "reelId is required" });

  let item = userState.interactions.find(i => i.reelId === reelId);
  if (!item) {
    item = { reelId, watchedPercentage: 85, liked: false, saved: false, shared: false, replayed: false, feedback: null };
    userState.interactions.push(item);
  }

  if (type === "like") item.liked = !item.liked;
  else if (type === "save") item.saved = !item.saved;
  else if (type === "positive" || type === "negative") item.feedback = type;

  res.json({ success: true, interaction: item });
});

// Catch-all: serve index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Start Server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 TechReel AI Production Server running on port ${PORT}`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🌐 Application:  http://localhost:${PORT}`);
});
