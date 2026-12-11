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
              undergraduate at Netaji Subhas University of Technology (NSUT).
            </p>
            <p>
              I enjoy building software and understanding how systems work under
              the hood. My interests lie in backend engineering, distributed
              systems, concurrency, and performance optimization.{" "}
            </p>
            <p>
              Through my work with UpMentor and GenZFit, I&apos;ve gained
              hands-on experience building production applications, designing
              backend architectures, and solving challenges around payments,
              data consistency, and real-time communication.{" "}
            </p>
            <p>
              Outside of professional work, I enjoy experimenting with new
              technologies and building projects that challenge my engineering
              skills. From developing a campus platform used by 800+ students to
              benchmarking a high-throughput matching engine in Go, I enjoy
              turning ideas into working software.{" "}
            </p>
            <p>
              I&apos;m always looking for opportunities to solve interesting
              problems, collaborate with talented engineers, and grow as a
              software engineer.{" "}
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
