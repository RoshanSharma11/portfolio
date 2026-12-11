import Sidebar from "@/components/Sidebar";
import TimelineSection from "@/components/TimelineSection";
import SiteFooter from "@/components/SiteFooter";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { Briefcase, GraduationCap } from "lucide-react";
import { experienceData, educationData } from "@/constants/about";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Roshan Sharma is a software engineer and Computer Science undergraduate at NSUT. Experience includes UpMentor, GenZFit, Hyve, and Matchloop. Open to internships and select contract work.",
  keywords: [
    "About Roshan Sharma",
    "Software Engineer",
    "NSUT",
    "Backend Engineering",
    "System Design",
    "Roshan Sharma Experience",
    "Roshan Sharma Education",
  ],
  alternates: {
    canonical: "https://roshansharma.net/about",
  },
  openGraph: {
    title: "About Roshan Sharma — Software Engineer",
    description:
      "Software engineer and Computer Science undergraduate at NSUT, graduating in 2028. Experience with transactional backends, real-time systems, and production platforms.",
    url: "https://roshansharma.net/about",
  },
};

export default function About() {
  return (
    <div className="flex min-h-screen w-full max-w-[100vw] overflow-x-hidden">
      <Sidebar />

      <main className="ml-0 lg:ml-[270px] min-w-0 flex-1 text-white flex flex-col">
        <section
          id="about"
          className="min-h-screen px-4 sm:px-8 lg:px-16 py-12 sm:py-20"
        >
          <h1 className="animate-hero text-3xl sm:text-4xl font-semibold mb-8 sm:mb-12">
            About Me
          </h1>
          <div className="animate-hero animate-hero-delay-1 mb-8 sm:mb-12 max-w-4xl space-y-6 text-base sm:text-lg text-zinc-300 leading-relaxed">
            <p>
              I&apos;m Roshan Sharma, a software engineer and Computer Science
              undergraduate at Netaji Subhas University of Technology (NSUT),
              graduating in 2028.
            </p>
            <p>
              I enjoy building software that solves real problems, with a
              particular interest in backend engineering, system design, and
              performance-critical systems. My experience spans the complete
              software development lifecycle, from designing APIs and data
              models to developing, testing, and deploying production
              applications.
            </p>
            <p>
              Through my professional engagements with UpMentor and GenZFit,
              I&apos;ve worked on transactional payment systems, subscription
              management, cross-platform applications, and real-time services.
              Working alongside experienced engineers has strengthened my
              understanding of reliability, maintainability, and the trade-offs
              involved in building software for real users.
            </p>
            <p>
              Beyond professional work, I enjoy exploring the fundamentals of
              systems engineering. I&apos;ve worked on Hyve, a hostel management
              platform adopted by 800+ university students, and built Matchloop,
              a high-throughput concurrent matching engine in Go. I&apos;m
              especially interested in concurrency, distributed systems, database
              architecture, and performance optimization.
            </p>
            <p>
              I&apos;m currently based in India and open to software engineering
              internships, remote opportunities, and freelance or contract
              engagements where I can contribute meaningfully and continue
              growing as an engineer.
            </p>
          </div>
          <AnimateOnScroll>
            <div className="flex items-center gap-8 mb-16">
              <div className="flex-1 h-px bg-linear-to-r from-zinc-800 to-transparent" />
            </div>
          </AnimateOnScroll>

          <TimelineSection
            title="Experience"
            items={experienceData}
            icon={Briefcase}
          />

          <TimelineSection
            title="Education"
            items={educationData}
            icon={GraduationCap}
          />
        </section>
        <SiteFooter />
      </main>
    </div>
  );
}
