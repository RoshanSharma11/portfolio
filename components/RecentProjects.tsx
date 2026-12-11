import Image from "next/image";
import Link from "next/link";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { projects } from "@/constants/projects";
import { getShortName } from "@/libs/project-themes";

const featuredWork = [
  {
    id: "upmentor",
    eyebrow: "Transactional Systems",
    summary:
      "Cross-platform mentorship marketplace with concurrency-safe checkout, payments and video consultations.",
  },
  {
    id: "matchloop",
    eyebrow: "Backend & Systems",
    summary:
      "High-throughput concurrent matching engine built in Go, benchmarked at 2.5M+ intents/sec.",
  },
  {
    id: "hyve",
    eyebrow: "Production Platform",
    summary:
      "Secure, multi-tenant hostel management platform adopted by 800+ NSUT students.",
  },
  {
    id: "genzfit",
    eyebrow: "Mobile & Backend",
    summary:
      "Production nutrition platform with hybrid database architecture and subscription management.",
  },
];

export default function RecentProjects() {
  const cards = featuredWork.flatMap((item) => {
    const project = projects.find((entry) => entry.id === item.id);
    return project ? [{ ...item, project }] : [];
  });

  return (
    <section className="px-4 sm:px-8 lg:px-16 pt-10 pb-5">
      <AnimateOnScroll>
        <h2 className="text-3xl font-semibold mb-8 sm:mb-12">Featured Work</h2>
      </AnimateOnScroll>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8">
        {cards.map(({ id, eyebrow, summary, project }, index) => (
          <AnimateOnScroll key={id} delay={index * 120} variant="scale-in">
            <Link href={`/projects/${project.id}`} className="group block">
              <article className="overflow-hidden rounded-2xl border border-zinc-800/40 bg-zinc-950 transition-all duration-500 hover:border-zinc-600/60 hover:shadow-xl hover:shadow-black/30">
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${getShortName(project.title)} — ${summary}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, calc((100vw - 270px) / 2)"
                    priority={index < 2}
                    className={
                      project.imageFit === "contain"
                        ? "object-contain p-6 opacity-90 transition-all duration-500 group-hover:opacity-100 group-hover:scale-[1.02]"
                        : "object-cover opacity-80 transition-all duration-500 group-hover:opacity-100 group-hover:scale-[1.03]"
                    }
                  />
                </div>
                <div className="px-5 py-5 sm:px-6 sm:py-6">
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-blue-400">
                    {eyebrow}
                  </p>
                  <h3 className="text-xl font-semibold text-white transition-colors duration-300 group-hover:text-blue-400">
                    {getShortName(project.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {summary}
                  </p>
                </div>
              </article>
            </Link>
          </AnimateOnScroll>
        ))}
      </div>
      <AnimateOnScroll delay={240}>
        <div className="flex items-center justify-center gap-8 mt-8">
          <div className="flex-1 h-px bg-linear-to-r from-transparent via-zinc-800 to-transparent max-w-3xl" />
          <Link
            href="/projects"
            className="px-6 py-2.5 text-sm border border-zinc-700 rounded-md hover:bg-zinc-950 hover:border-zinc-500 transition-all whitespace-nowrap text-zinc-100"
            aria-label="View all projects by Roshan Sharma"
          >
            View All Projects →
          </Link>
          <div className="flex-1 h-px bg-linear-to-r from-zinc-800 to-transparent max-w-3xl" />
        </div>
      </AnimateOnScroll>
    </section>
  );
}
