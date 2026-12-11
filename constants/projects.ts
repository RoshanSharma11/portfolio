export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  highlights: string[];
  techStack: string[];
  repository?: string;
  liveLink?: string;
  /** Fit the whole thumbnail in the frame instead of cropping it. */
  imageFit?: "contain";
  /** Platform-aware store links (iOS → App Store, else → Play Store). */
  storeLinks?: {
    ios: string;
    android: string;
  };
}

export const projects: Project[] = [
  {
    id: "upmentor",
    title: "UpMentor — Mentorship Marketplace",
    category: "Transactional Systems",
    description:
      "A production mentorship marketplace where students book verified JEE, NEET, CAT, CLAT, and UPSC mentors for paid 30-minute video sessions.",
    longDescription:
      "UpMentor connects students preparing for Indian competitive exams with verified mentors for paid one-to-one video consultations. I built the student and mentor site, a separate admin console, and an Expo app for iOS and Android on one Supabase backend, so the booking rules live in a single place. Checkout holds each 30-minute slot with Postgres row locks, charges up to three mentors in one Razorpay payment, and stores every amount in integer paise so discounts, commission, refunds, and penalties stay exact. A confirmed payment opens a LiveKit room with a server-issued join token, ends the call at 30 minutes, and keeps a private audio recording for seven days.",
    image: "/projects/upmentor.png",
    highlights: [
      "Built the student site, admin console, and Expo iOS and Android app on one Supabase backend",
      "Stopped double-booking with Postgres row locks and holds that release if payment never completes",
      "Charged up to three mentors in one Razorpay payment and split it in integer paise per session",
      "Confirmed payment once from either the webhook or the client, so a retry cannot create a second booking",
      "Ran LiveKit sessions with server-issued tokens, a hard stop at 30 minutes, and private audio kept for 7 days",
    ],
    techStack: [
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "Supabase",
      "Razorpay",
      "LiveKit",
      "React Native",
      "Expo",
    ],
    liveLink: "https://www.upmentor.co.in/",
  },

  {
    id: "genzfit",
    title: "GenZFit — Personalized Fitness & Nutrition App",
    category: "Mobile & Backend",
    description:
      "Production nutrition platform with hybrid database architecture and subscription management.",
    longDescription:
      "GenZFit is a production nutrition platform on iOS, Android, and web. I architected a hybrid backend that uses Firebase Firestore for real-time operations and Supabase PostgreSQL as the billing ledger, so live product data and subscription state do not share one store. Subscriptions run through Firebase Cloud Functions: Razorpay webhooks are HMAC-verified, activation is idempotent, and the same path covers stacked renewals and offline grants. Chat media uploads survive restarts with a persistent queue, bounded concurrency, and idempotent retries.",
    image: "/projects/genzfit.png",
    highlights: [
      "Split real-time operations onto Firebase Firestore and billing onto Supabase PostgreSQL",
      "Built a serverless subscription engine with HMAC-verified Razorpay webhooks and idempotent activation",
      "Handled stacked renewals and offline subscription grants without double-applying a payment",
      "Kept multimedia chat uploads restart-safe with a persistent queue and bounded concurrency",
      "Shipped the production app on iOS, Android, and web",
    ],
    techStack: [
      "React Native",
      "Firebase",
      "Cloud Functions",
      "Supabase",
      "PostgreSQL",
      "Razorpay",
      "TypeScript",
    ],
    storeLinks: {
      ios: "https://apps.apple.com/us/app/genzfit/id6761322807",
      android: "https://play.google.com/store/apps/details?id=com.genzfit.app",
    },
  },

  {
    id: "hyve",
    title: "Hyve — NSUT Hostel Platform",
    category: "Production Platform",
    description:
      "NSUT’s production hostel platform for complaints, mess menus, meal ratings, and notices, used by 800+ residents and scoped to each hostel’s staff.",
    longDescription:
      "Hyve replaces office visits and paper notices for hostels at Netaji Subhas University of Technology. I built the installable PWA that 800+ students use to file complaints, read the weekly mess menu, rate meals, and receive notices, along with the admin tools attendants, caretakers, wardens, and the chief warden use to run their own hostel. Signup does not trust a self-declared roll number: students authenticate against the university IMS portal, Hyve parses allotment history, and only a resident with an active room can register. Staff APIs resolve a hostel before they return data and deny the request when that scope is missing.",
    image: "/projects/hyve.png",
    highlights: [
      "Shipped a production PWA used by 800+ NSUT hostel students and their hostel staff",
      "Verified residency against the university IMS portal and rejected signup without an active room",
      "Scoped every staff API by hostel across attendant, caretaker, warden, and chief warden",
      "Pushed complaint updates and notices only to the staff and students of that hostel",
      "Rate-limited per email rather than per IP, because a hostel shares one public address",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Prisma",
      "Redis",
      "Web Push",
    ],
    liveLink: "https://hyvensut.com/",
  },

  {
    id: "matchloop",
    title: "Matchloop – High-Performance Matching Engine",
    category: "Backend & Systems",
    description:
      "High-throughput concurrent matching engine built in Go, benchmarked at 2.5M+ intents/sec.",
    longDescription:
      "Matchloop is a single-owner matching engine in Go. An event loop and channels handle intents without application-level shared mutable state, and hash-based sharding keeps key affinity when the same workload is spread across instances. The numbers on this page are the same benchmark as my resume: matching latency on one engine instance under concurrent load. That run sustained 2.5M+ intents/sec, with P50 between 150 and 180 µs and P99 of approximately 274 µs. Those figures are in-engine match time. They do not include network round-trip, persistence, or time spent waiting in a queue.",
    image: "/projects/matchloop.png",
    highlights: [
      "Sustained 2.5M+ intents/sec on a single engine instance under concurrent load",
      "Measured P50 of 150–180 µs and P99 of approximately 274 µs for in-engine matching",
      "Kept the hot path on a single-owner event loop, with no shared mutable state",
      "Sharded work by hash with key affinity so extra instances do not change match results",
      "Profiled allocation and GC so the engine stayed queue-bound rather than compute-bound",
    ],
    techStack: [
      "Go",
      "Concurrent Programming",
      "Event-Driven Architecture",
      "Profiling",
      "System Design",
    ],
    repository: "https://github.com/RoshanSharma11/matchloop",
    liveLink: "https://matchloop.roshansharma.net/",
  },

  {
    id: "one-line-one-shot",
    title: "One Line One Shot — Live Coding Contests",
    category: "Contest Infrastructure",
    description:
      "A containerized contest platform that evaluated code for 500+ concurrent participants across 60+ programming languages.",
    longDescription:
      "One Line One Shot ran live coding contests for 500+ concurrent participants. I deployed four containerized services with Docker Compose on Linux. Submissions went through a Judge0 evaluation pipeline that supports 60+ programming languages, caches work in Redis, checks test cases, and synchronizes the leaderboard as results come back. The stack is Node.js, FastAPI, MongoDB, Redis, and Docker.",
    image: "/projects/one-line-one-shot.png",
    highlights: [
      "Deployed 4 containerized services with Docker Compose on Linux for live contests",
      "Supported 500+ concurrent participants submitting code during events",
      "Ran a Judge0 evaluation pipeline across 60+ programming languages",
      "Cached evaluation work in Redis and validated submissions against test cases",
      "Synchronized the leaderboard automatically as results came in",
    ],
    techStack: ["Node.js", "FastAPI", "MongoDB", "Redis", "Docker", "Judge0"],
  },

  {
    id: "toolsnitch",
    title: "Tool Snitch — Device Repair Marketplace",
    category: "Full-Stack / Marketplace",
    description:
      "A multi-role platform that matches broken devices with nearby repair shops, appointments, carts, and seller workflows.",
    longDescription:
      "Tool Snitch helps people with broken smartphones, laptops, and other devices find local repair stores and book fixes in a few steps. I built APIs and backend workflows for seller onboarding, appointments, cart management, invoices, and repair order handling in Node.js, and developed user, seller, and admin panel features in Next.js and Tailwind CSS — including authentication, map-based shop discovery, and multi-role access across the platform.",
    image: "/projects/toolsnitch.png",
    highlights: [
      "Built seller onboarding, appointments, cart, invoice, and repair-order APIs in Node.js",
      "Developed user, seller, and admin portal features with Next.js and Tailwind CSS",
      "Implemented authentication and multi-role access across the marketplace",
      "Integrated map-based shop discovery to match users with nearby repair stores",
      "Supported end-to-end repair flows from issue intake through booking and order handling",
    ],
    techStack: [
      "Next.js",
      "React",
      "Node.js",
      "Tailwind CSS",
      "Maps Integration",
      "TypeScript",
    ],
    liveLink: "https://www.toolsnitch.com/",
  },

  {
    id: "asr-interior",
    title: "ASR Interior — Full-Stack Multi-Role E-Commerce Platform",
    category: "Full-Stack / Backend Systems",
    description:
      "A production-grade multi-role e-commerce platform with authentication, payments, inventory, and admin workflows.",
    longDescription:
      "ASR Interior is a complete full-stack e-commerce platform built for an interior design business, supporting users, sellers, and administrators with end-to-end workflows. The backend handles secure authentication, role-based access control, product catalogs, inventory management, order processing, real-time notifications, and Razorpay payment integration. The system is designed as a scalable SaaS backend with production security, modular APIs, and transactional consistency.",
    image: "/projects/asr-interiors.png",
    highlights: [
      "Designed a multi-role system with users, sellers, and administrators",
      "Implemented secure JWT authentication with bcrypt and role-based access",
      "Built complete e-commerce workflows: products, inventory, carts, orders",
      "Integrated Razorpay payments with transactional order state handling",
      "Added real-time notifications using Pusher and email automation",
    ],
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Razorpay",
      "Pusher",
      "Docker",
    ],
    repository: "https://github.com/blaze-centurion/asr-interior-client",
    liveLink: "https://asr-interior.netlify.app/",
  },

  {
    id: "orbitron",
    title: "Orbitron — Real-Time Satellite Visualization",
    category: "Visualization / Real-Time Systems",
    description:
      "A real-time 3D visualization platform rendering live satellite and space debris trajectories.",
    longDescription:
      "Orbitron is a real-time 3D visualization platform that renders thousands of satellites and debris objects on an interactive globe using orbital mechanics and continuous position updates. The system integrates live TLE datasets and optimizes rendering pipelines to maintain smooth interactive frame rates under continuous motion.",
    image: "/projects/orbitron.png",
    imageFit: "contain",
    highlights: [
      "Rendered 1,000+ satellites and debris objects in real time",
      "Integrated CelesTrak TLE datasets for orbital trajectory computation",
      "Optimized render and update loops for stable interactive FPS",
      "Implemented accurate Earth-relative orbital motion",
      "Balanced visual fidelity with real-time performance",
    ],
    techStack: [
      "React",
      "Three.js",
      "WebGL",
      "Orbital Mechanics",
      "Real-Time Rendering",
    ],
    repository: "https://github.com/blaze-centurion/orbitron",
    liveLink: "https://orbitron-hack.netlify.app/",
  },

  {
    id: "recall-ai",
    title: "Recall.Ai — AI Chat Summarization Chrome Extension",
    category: "Browser Extension / Full-Stack Application",
    description:
      "A Chrome extension that intelligently summarizes AI conversations to preserve context and enable cross-platform continuity.",
    longDescription:
      "Recall.Ai is a productivity-focused Chrome extension that enhances AI chat workflows by generating intelligent, human-friendly summaries of technical conversations with assistants like ChatGPT, Claude, and Gemini. The extension captures key discussion points, methods, examples, and technologies, allowing users to resume conversations across platforms or share context seamlessly. The system combines a lightweight React extension UI with a FastAPI backend and Gemini-powered summarization, focusing on privacy, usability, and seamless browser integration.",
    image: "/projects/recall-ai.png",
    highlights: [
      "Built a Chrome extension to capture and summarize AI conversations across multiple platforms",
      "Implemented intelligent summarization using Google Gemini API for technical discussion contexts",
      "Preserved key points, methods, examples, and technologies from long AI chat sessions",
      "Enabled cross-platform continuity by sharing summaries between different AI assistants",
      "Designed a privacy-focused pipeline with secure processing and CORS-protected APIs",
      "Built a clean in-browser UI with real-time feedback and toast-based user notifications",
    ],
    techStack: [
      "React",
      "Vite",
      "TypeScript",
      "Chrome Extension APIs",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "Google Gemini API",
    ],
    repository: "https://github.com/RoshanSharma11/recall.ai",
    liveLink:
      "https://chromewebstore.google.com/detail/igbcfkkcefgkggocdafpnnpkjijoldci?utm_source=item-share-cb",
    //   featured: false
  },

  {
    id: "storm",
    title: "Storm — Collaborative Brainstorming Platform",
    category: "Full-Stack / Real-Time Collaboration",
    description:
      "A real-time collaborative brainstorming platform with graphical idea mapping and AI-powered summaries and suggestions.",
    longDescription:
      "Storm is a real-time collaborative brainstorming platform designed to help teams visually organize ideas using a graphical mind-mapping approach. The application enables multiple users to work simultaneously on a single canvas with live updates, structured annotations, and AI-assisted summaries and suggestions. Built as a single-page collaborative workspace, Storm focuses on frictionless ideation, real-time synchronization, and intelligent agenda organization for teams and creative sessions.",
    image: "/projects/storm.png",
    imageFit: "contain",
    highlights: [
      "Built a fully real-time collaborative workspace with multi-user synchronization",
      "Designed a single-page ideation interface with live graphical annotations and connections",
      "Implemented user allocation and shared editing using Liveblocks and Firebase",
      "Integrated AI-generated summaries, suggestions, and idea resolutions",
      "Enabled instant collaboration without authentication for frictionless onboarding",
      "Implemented structured rich-text editing using Editor.js blocks",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "Firebase",
      "Liveblocks",
      "Editor.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
    repository: "https://github.com/theVedanta/storm",
    liveLink: "",
  },

  {
    id: "scalable-leaderboard",
    title: "Scalable Leaderboard System",
    category: "Backend / Systems Engineering",
    description:
      "A high-performance in-memory leaderboard implementation built in Go, optimized for efficient ranking and real-time updates.",
    longDescription:
      "This project implements a scalable leaderboard engine in Go with a custom high-performance ranking data structure and efficient update/query patterns. Designed from the ground up for speed, the system uses optimized in-memory data structures to support fast score updates, deterministic rankings, and low latency for real-time applications. This implementation demonstrates deep understanding of performance engineering, custom algorithms, and memory-efficient systems design.",
    image: "/projects/scalable-leaderboard.png",
    imageFit: "contain",
    highlights: [
      "Built a high-performance leaderboard engine in Go with custom data structures",
      "Optimized in-memory ranking for efficient update and query latencies",
      "Designed deterministic ordering with tie handling for consistent results",
      "Implemented efficient score insertion and lookup logic",
      "Engine is suitable as a core backend component for real-time competitive applications",
      "Focused on performance, memory efficiency, and concurrency safety",
    ],
    techStack: [
      "Go",
      "In-Memory Data Structures",
      "Algorithms",
      "System Design",
    ],
    repository: "https://github.com/RoshanSharma11/scalable-leaderboard-system",
    liveLink: "https://scalable-leaderboard-system.vercel.app/",
  },

  {
    id: "modelflow",
    title: "ModelFlow – No-Code ML Pipeline Platform",
    category: "Platform / Full-Stack Systems",
    description:
      "A visual no-code platform for building end-to-end machine learning pipelines with secure execution and orchestration.",
    longDescription:
      "ModelFlow is a no-code ML pipeline builder that enables users to design complete machine learning workflows using a drag-and-drop DAG interface. The platform orchestrates containerized microservices for secure dataset processing and model training, allowing reproducible, parallel pipeline execution. The system bridges research and production by generating executable pipelines while enforcing isolation, observability, and resource constraints.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    highlights: [
      "Designed DAG-based pipeline engine for modular ML workflows",
      "Built secure sandboxed execution using Docker and isolated services",
      "Enabled parallel pipeline runs with strict resource isolation",
      "Implemented intelligent pipeline recommendations and code generation",
      "Architected production-grade orchestration and monitoring layers",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Docker",
      "PostgreSQL",
      "Redis",
      "React",
      "Next.js",
    ],
    repository: "https://github.com/RoshanSharma11/modelflow",
    liveLink: "",
  },

  {
    id: "thunder-editor",
    title: "Thunder — Desktop Code Editor",
    category: "Desktop / Systems Engineering",
    description:
      "A lightweight desktop code editor with syntax highlighting and modular editing components.",
    longDescription:
      "Thunder is a lightweight desktop code editor built with JavaFX featuring syntax highlighting, multi-file editing, and extensible editor components. The project focuses on editor performance, clean document handling, and modular UI design suitable for future plugin-based extensions.",
    image: "/projects/thunder-code.png",
    imageFit: "contain",
    highlights: [
      "Implemented syntax highlighting and multi-file editing",
      "Designed modular editor and document management components",
      "Built extensible architecture for future plugin support",
      "Optimized rendering and text handling performance",
      "Integrated file system navigation and project views",
    ],
    techStack: ["Java", "JavaFX", "Desktop UI", "File System APIs"],
    repository: "https://github.com/blaze-centurion/thunder-code-editor-javafx",
    liveLink:
      "https://github.com/blaze-centurion/thunder-code-editor-javafx/blob/master/demo.gif",
  },

  {
    id: "whiteboard",
    title: "Collaborative Whiteboard",
    category: "Full-Stack / Real-Time Systems",
    description:
      "A real-time collaborative whiteboard with multi-user synchronization and persistent canvas state.",
    longDescription:
      "This collaborative whiteboard enables multiple users to draw, annotate, and interact on a shared canvas in real time. The system focuses on low-latency synchronization, efficient state diffing, and conflict-free updates while maintaining persistent canvas state across sessions.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop",
    highlights: [
      "Implemented real-time multi-user canvas synchronization",
      "Designed efficient state diffing and update broadcasting",
      "Built persistent session storage for collaborative state recovery",
      "Added cursor tracking and live interaction indicators",
      "Optimized rendering for smooth low-latency drawing",
    ],
    techStack: ["TypeScript", "React", "Node.js", "WebSockets", "Canvas API"],
    repository: "https://github.com/RoshanSharma11/whiteboard",
    liveLink: "",
  },
];
