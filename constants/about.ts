export interface TimelineItem {
  title: string;
  highlight: string;
  highlightColor: string;
  description: string;
  detailedDescription?: string;
  details?: string[];
  date: string;
  isActive?: boolean;
}

export const experienceData: TimelineItem[] = [
  {
    title: "Software Engineer (Contract)",
    highlight: "UpMentor",
    highlightColor: "text-zinc-300",
    description:
      "Engineered a cross-platform mentorship marketplace with transactional booking, payment processing, financial workflows, and real-time video consultations.",
    details: [
      "Engineered a cross-platform mentorship marketplace across web, admin, iOS, and Android using Next.js, React Native, and Supabase, with Razorpay payments and LiveKit video consultations.",
      "Designed concurrency-safe checkout for up to 3 mentors using PostgreSQL row-level locks, expiring holds, and idempotent Razorpay webhooks to prevent double-booking and duplicate confirmations.",
      "Implemented integer-paise accounting for discounts, commissions, refunds, and payouts, validating financial consistency through SQL integration tests.",
    ],
    date: "Aug 2026 – Nov 2026",
  },
  {
    title: "Software Engineer (Contract)",
    highlight: "GenZFit",
    highlightColor: "text-zinc-300",
    description:
      "Developed hybrid backend architecture, serverless subscription management, and resilient real-time communication systems for a production nutrition platform.",
    details: [
      "Architected a hybrid backend for a production nutrition platform across iOS, Android, and web, using Firebase Firestore for real-time operations and Supabase PostgreSQL as the billing ledger.",
      "Engineered a serverless subscription engine using Firebase Cloud Functions, HMAC-verified Razorpay webhooks, and idempotent activation for stacked renewals and offline subscription grants.",
      "Built a restart-resilient media upload pipeline with a persistent queue, bounded concurrency, and idempotent retries for multimedia chat.",
    ],
    date: "Sep 2025 – Feb 2026",
  },
];

export const educationData: TimelineItem[] = [
  {
    title: "Bachelor of Technology in Computer Science and Engineering ",
    highlight: "8.39/10",
    highlightColor: "text-blue-400",
    description: "Netaji Subhas University of Technology",
    date: "2024 – 2028",
    isActive: true,
  },
  {
    title: "Class XII",
    highlight: "93.2%",
    highlightColor: "text-zinc-300",
    description: "Delhi Public School, Vasant Kunj",
    date: "2024",
  },
  {
    title: "Class X",
    highlight: "93.0%",
    highlightColor: "text-zinc-300",
    description: "Masonic Public School, Vasant Kunj",
    date: "2022",
  },
];
