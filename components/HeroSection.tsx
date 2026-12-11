import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

const highlights = [
  {
    value: "800+",
    label: "Students reached",
    detail: "Hyve campus platform",
    href: "/projects/hyve",
  },
  {
    value: "2.5M+",
    label: "Intents/sec",
    detail: "Matchloop benchmark",
    href: "/projects/matchloop",
  },
  {
    value: "500+",
    label: "Concurrent participants",
    detail: "Live coding contests",
    href: "/projects/one-line-one-shot",
  },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="w-full min-w-0 px-4 sm:px-8 lg:px-16 pt-20 pb-8"
    >
      <div className="w-full max-w-4xl">
        <h1 className="animate-hero text-3xl sm:text-4xl md:text-5xl font-semibold mb-3">
          Hi, I&apos;m Roshan Sharma.
        </h1>
        <p className="animate-hero animate-hero-delay-1 text-lg sm:text-xl font-medium text-zinc-100 mb-1">
          Software Engineer
        </p>
        <p className="animate-hero animate-hero-delay-1 text-sm sm:text-base text-zinc-300 mb-6">
          Backend Engineering · Systems Design · Product Engineering
        </p>
        <p className="animate-hero animate-hero-delay-2 text-base sm:text-lg text-zinc-300 leading-relaxed mb-4 max-w-3xl">
          I build reliable software, from transactional backend systems and
          real-time applications to production web and mobile platforms. I&apos;m
          particularly interested in system design, concurrency, and engineering
          products that perform well beyond the prototype stage.
        </p>
        <p className="animate-hero animate-hero-delay-2 text-base sm:text-lg text-zinc-300 leading-relaxed mb-8 max-w-3xl">
          Computer Science undergraduate at NSUT, graduating in 2028. Open to
          software engineering internships and select freelance and contract
          opportunities.
        </p>
        <div className="animate-hero animate-hero-delay-3 flex flex-wrap items-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
            aria-label="View Roshan Sharma's engineering work"
          >
            View My Work
            <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-600 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-400 hover:bg-white/5"
            aria-label="View Roshan Sharma's resume"
          >
            <FileText size={16} strokeWidth={1.75} />
            View Resume
          </a>
        </div>

        <dl className="animate-hero animate-hero-delay-4 mt-12 grid grid-cols-1 gap-6 border-t border-zinc-800 pt-8 sm:grid-cols-3 sm:gap-8">
          {highlights.map((item) => (
            <div key={item.href}>
              <Link href={item.href} className="group block">
                <dt className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {item.value}
                </dt>
                <dd className="mt-2 text-sm font-medium text-zinc-100 group-hover:text-blue-400 transition-colors">
                  {item.label}
                </dd>
                <dd className="mt-0.5 text-sm text-zinc-400">{item.detail}</dd>
              </Link>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
