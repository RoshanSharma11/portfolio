export interface Skill {
  name: string;
  category: string;
  icon: string;
  bgColor: string;
}

export const mainSkills: Skill[] = [
  {
    name: "Go",
    category:
      "Concurrent systems, event-loop architectures, throughput optimization and latency benchmarking.",
    icon: "/icons/golang-2.png",
    bgColor: "bg-cyan-500",
  },
  {
    name: "TypeScript",
    category:
      "Type-safe web and mobile applications with shared validation and maintainable architecture.",
    icon: "/icons/typescript.png",
    bgColor: "bg-blue-500",
  },
  {
    name: "Node.js",
    category:
      "Backend services, REST APIs, webhooks and serverless workflows.",
    icon: "/icons/nodejs.png",
    bgColor: "bg-green-600",
  },
  {
    name: "PostgreSQL",
    category:
      "Transactional data modeling, concurrency control, row-level security and financial systems.",
    icon: "/icons/postgressql.jpeg",
    bgColor: "bg-blue-700",
  },
  {
    name: "Redis",
    category:
      "Caching, rate limiting and performance-sensitive backend services.",
    icon: "/icons/redis.png",
    bgColor: "bg-red-600",
  },
  {
    name: "Next.js",
    category:
      "Production web applications, server-side rendering and integrated backend services.",
    icon: "/icons/nextjs.png",
    bgColor: "bg-black",
  },
];

export const additionalSkills: Skill[] = [
  {
    name: "React",
    category:
      "Interactive, component-driven interfaces for production web applications.",
    icon: "/icons/reactjs.png",
    bgColor: "bg-cyan-400",
  },
  {
    name: "React Native",
    category:
      "Cross-platform iOS and Android apps, including UpMentor and GenZFit.",
    icon: "/icons/reactjs.png",
    bgColor: "bg-cyan-400",
  },
  {
    name: "Python",
    category:
      "Backend services, data pipelines, and automation scripts.",
    icon: "/icons/python.png",
    bgColor: "bg-blue-600",
  },
  {
    name: "Docker",
    category:
      "Containerized backend services and isolated runtimes for reproducible deployments.",
    icon: "/icons/docker.webp",
    bgColor: "bg-blue-500",
  },
  {
    name: "MongoDB",
    category:
      "Flexible data models for real-time and event-driven applications.",
    icon: "/icons/mongodb.png",
    bgColor: "bg-green-500",
  },
  {
    name: "Apache Kafka",
    category:
      "Event-driven pipelines using topics, producers, and consumers for asynchronous processing.",
    icon: "/icons/kafka.png",
    bgColor: "bg-black",
  },
  {
    name: "GraphQL",
    category:
      "Flexible APIs with efficient query resolution and role-based access patterns.",
    icon: "/icons/graphql.png",
    bgColor: "bg-pink-600",
  },
  {
    name: "Kubernetes",
    category:
      "Containerized services using pods, deployments, and services.",
    icon: "/icons/kubernetes.png",
    bgColor: "bg-blue-600",
  },
  {
    name: "System Design & Architecture",
    category:
      "Service boundaries, data models, and communication patterns for concurrent systems.",
    icon: "/icons/system-design.png",
    bgColor: "bg-zinc-700",
  },
];
