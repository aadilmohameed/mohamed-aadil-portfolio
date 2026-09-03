import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/lib/data";
import ProjectCover from "@/components/ProjectCover";
import Reveal from "@/components/Reveal";
import {
  ArrowLeft,
  Target,
  Layers,
  AlertTriangle,
  Hammer,
  TrendingUp,
  Lightbulb,
  ArrowRight,
  Gauge,
  CircleDot,
  Mail
} from "lucide-react";

const phases = ["Discovery", "Architecture Design", "Implementation", "Validation", "Handover"];

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary
  };
}

const sections = [
  { key: "objectives", icon: Target, title: "Objectives" },
  { key: "architecture", icon: Layers, title: "Architecture" },
  { key: "challenges", icon: AlertTriangle, title: "Challenges" },
  { key: "implementation", icon: Hammer, title: "Implementation" },
  { key: "results", icon: TrendingUp, title: "Results" },
  { key: "lessons", icon: Lightbulb, title: "Lessons Learned" }
] as const;

export default function ProjectCaseStudyPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === params.slug);
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="pt-24">
      <section className="relative h-[46vh] min-h-[320px] overflow-hidden border-b border-white/10">
        <ProjectCover variant={project.cover} />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/20" />
        <div className="container-section absolute inset-x-0 bottom-0 pb-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge w-fit border-accent/30 bg-accent/10 text-accent-light">
              {project.category}
            </span>
            <span className="badge w-fit">
              <Gauge className="h-3 w-3" />
              {project.complexity}
            </span>
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-gray-400">{project.summary}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-section grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="space-y-14">
            <Reveal>
              <div className="glass-card flex items-start gap-3 border-success/20 bg-success/[0.05] p-5">
                <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-success">
                    Business Impact
                  </p>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-gray-300">
                    {project.businessImpact}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="font-display text-xl font-semibold text-white">Overview</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-gray-400">{project.overview}</p>
              </div>
            </Reveal>

            {sections.map(({ key, icon: Icon, title }, i) => {
              const content = project[key as keyof typeof project];
              return (
                <Reveal key={key} delay={0.05 + i * 0.04}>
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                        <Icon className="h-[18px] w-[18px]" />
                      </div>
                      <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
                    </div>
                    {Array.isArray(content) ? (
                      <ul className="mt-5 space-y-3">
                        {(content as string[]).map((item) => (
                          <li
                            key={item}
                            className="glass-card flex items-start gap-3 p-4 text-[14px] leading-relaxed text-gray-300"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-4 text-[15px] leading-relaxed text-gray-400">
                        {content as string}
                      </p>
                    )}
                  </div>
                </Reveal>
              );
            })}

            {project.integrations?.map((integration, idx) => (
              <Reveal key={integration.title} delay={0.05 + sections.length * 0.04 + idx * 0.04}>
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                      <Mail className="h-[18px] w-[18px]" />
                    </div>
                    <h2 className="font-display text-xl font-semibold text-white">{integration.title}</h2>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-gray-400">{integration.description}</p>
                  <ul className="mt-5 space-y-3">
                    {integration.keyAchievements.map((item) => (
                      <li
                        key={item}
                        className="glass-card flex items-start gap-3 p-4 text-[14px] leading-relaxed text-gray-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {integration.highlights.map((h) => (
                      <span key={h} className="badge border-success/30 bg-success/[0.05] text-success">
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="glass-card p-6">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gray-400">
                  Technology Stack
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span key={t} className="badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.04}>
              <div className="glass-card mt-6 p-6">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gray-400">
                  Engagement Timeline
                </h3>
                <ul className="mt-4 space-y-3">
                  {phases.map((phase, i) => (
                    <li key={phase} className="flex items-center gap-3">
                      <CircleDot className="h-3.5 w-3.5 shrink-0 text-accent-light" />
                      <span className="text-[13px] text-gray-400">{phase}</span>
                      {i < phases.length - 1 && (
                        <span className="ml-auto h-px flex-1 max-w-6 bg-white/10" />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="glass-card mt-6 p-6">
                <h3 className="font-display text-sm font-semibold text-white">
                  Interested in a similar engagement?
                </h3>
                <p className="mt-2 text-[13.5px] text-gray-400">
                  Let&rsquo;s discuss how this approach could apply to your environment.
                </p>
                <Link href="/contact" className="btn-primary mt-4 w-full !py-2.5 text-[13px]">
                  Start a Conversation
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-10">
        <div className="container-section flex items-center justify-between">
          <span className="text-sm text-gray-500">Next Case Study</span>
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center gap-2 font-display text-base font-semibold text-white"
          >
            {next.title}
            <ArrowRight className="h-4 w-4 text-accent-light transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
