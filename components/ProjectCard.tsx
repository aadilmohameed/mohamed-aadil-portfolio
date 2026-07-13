import Link from "next/link";
import { ArrowUpRight, TrendingUp, Gauge } from "lucide-react";
import { ProjectCaseStudy } from "@/lib/data";
import Reveal from "./Reveal";
import ProjectCover from "./ProjectCover";

export default function ProjectCard({
  project,
  index
}: {
  project: ProjectCaseStudy;
  index: number;
}) {
  return (
    <Reveal delay={(index % 3) * 0.08}>
      <Link
        href={`/projects/${project.slug}`}
        className="glass-card group flex h-full flex-col overflow-hidden"
      >
        <div className="relative h-44 overflow-hidden border-b border-white/[0.08]">
          <ProjectCover variant={project.cover} />
          <span className="badge absolute right-3 top-3 border-white/15 bg-primary/70 !py-1 text-[10.5px] backdrop-blur-sm">
            <Gauge className="h-3 w-3" />
            {project.complexity}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <span className="badge w-fit border-accent/30 bg-accent/10 text-accent-light">
            {project.category}
          </span>
          <h3 className="mt-4 font-display text-lg font-semibold text-white">{project.title}</h3>
          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-gray-400">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 3).map((t) => (
              <span key={t} className="badge !py-1 text-[10.5px]">
                {t}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="badge !py-1 text-[10.5px] text-gray-500">
                +{project.technologies.length - 3} more
              </span>
            )}
          </div>

          <div className="mt-4 flex items-start gap-2 border-t border-white/[0.08] pt-4 text-[12.5px] text-gray-400">
            <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
            {project.businessImpact}
          </div>

          <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-accent-light">
            Read Case Study
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
