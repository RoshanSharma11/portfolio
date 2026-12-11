export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "What kind of software engineering work do you do?",
    answer:
      "I build transactional backends, real-time applications, and production web and mobile platforms. Recent work includes UpMentor's checkout and payments, GenZFit's subscription systems, Hyve for 800+ hostel students, Matchloop at 2.5M+ intents/sec, and One Line One Shot for 500+ concurrent contest participants.",
  },
  {
    question: "What are your notable projects?",
    answer:
      "UpMentor, a mentorship marketplace with concurrency-safe checkout and video consultations. Matchloop, a Go matching engine benchmarked at 2.5M+ intents/sec with about 274 µs P99 matching latency. Hyve, the NSUT hostel platform used by 800+ students. GenZFit, a production nutrition platform with a hybrid billing backend. One Line One Shot, a contest platform for 500+ concurrent participants. Case studies are at roshansharma.net/projects.",
  },
  {
    question: "Are you available for internships or contract work?",
    answer:
      "Yes. I'm a Computer Science undergraduate at NSUT, graduating in 2028, and I'm open to software engineering internships, remote roles, and select freelance or contract engagements. I'm based in India.",
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "Go for concurrent systems and latency work, TypeScript for web and mobile, Node.js for APIs and serverless workflows, PostgreSQL for transactional data, Redis for caching and rate limiting, and Next.js for production web apps. I also use React, React Native, Python, and Docker.",
  },
  {
    question: "What types of projects are a good fit?",
    answer:
      "Products that need reliable data, concurrent access, or a path from a working prototype to something people actually use. That includes marketplaces, subscription systems, campus and internal tools, and performance-sensitive backends.",
  },
  {
    question: "How do you typically work with clients?",
    answer:
      "I start by understanding the problem, constraints, and what has to be correct under failure. From there I write down the approach, share progress in small increments, and keep the data model and APIs explicit enough that someone else can maintain them.",
  },
  {
    question: "Do you work remotely?",
    answer:
      "Yes. Remote is how I've shipped production software with the teams I've worked with, and I'm comfortable with async updates across time zones.",
  },
  {
    question: "How can I get in touch?",
    answer:
      "Use the contact form at roshansharma.net/contact or message me on LinkedIn. I respond to internship and project inquiries within 1–2 business days.",
  },
];
