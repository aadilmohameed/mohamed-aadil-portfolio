import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { services, projects, skillCategories } from "@/lib/data";
import { Icon } from "@/components/IconMap";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Award, Globe2 } from "lucide-react";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <Hero />
      <StatsSection />

      {/* Featured career initiative */}
      <section className="section-padding border-y border-white/10 bg-secondary/30">
        <div className="container-section">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-accent/15 via-secondary to-primary p-7 sm:p-10 lg:p-12">
              <div className="absolute inset-0 grid-overlay opacity-25" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div className="max-w-3xl">
                  <span className="section-eyebrow">Featured initiative · Riyadh, Saudi Arabia</span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-accent-light">44 Days. One Mission. One Opportunity.</p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">GETTING HIRED BEFORE RAMADAN 🇸🇦</h2>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">A personal career initiative to pursue a cybersecurity opportunity in Saudi Arabia through direct company visits, professional networking and consistent action. Follow the journey as it develops.</p>
                </div>
                <Link href="/campaign" className="btn-primary w-fit">Explore the campaign <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust strip */}
      <section className="section-padding border-b border-white/10">
        <div className="container-section">
          <Reveal>
            <div className="glass-panel flex flex-col items-center gap-6 rounded-2xl px-8 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-light">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    Experience across enterprise security environments
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Experience spanning Saudi regulatory frameworks, security assessments, SIEM engineering and compliance evidence reviews.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-gray-500">
                <div className="flex items-center gap-2 text-sm">
                  <Globe2 className="h-4 w-4 text-accent-light" /> Riyadh · GCC
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Award className="h-4 w-4 text-accent-light" /> ISC2 CC · CCNA
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services preview */}
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="What I Do"
            title="Technical Security & Consulting"
            description="A practical mix of offensive security, security operations and governance — supporting both organizational security requirements and hands-on technical delivery."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
          <Reveal delay={0.2} className="mt-10 flex justify-center">
            <Link href="/services" className="btn-secondary">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Specializations */}
      <section className="section-padding border-t border-white/10 bg-secondary/30">
        <div className="container-section">
          <SectionHeading
            eyebrow="Specializations"
            title="Offensive, Defensive & Governance"
            description="Bringing together penetration testing, SIEM engineering and compliance experience to understand security from multiple operational perspectives."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {skillCategories.slice(0, 4).map((cat, i) => (
              <Reveal key={cat.title} delay={i * 0.08}>
                <div className="glass-card h-full p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                    <Icon name={cat.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-[15px] font-semibold text-white">
                    {cat.title}
                  </h3>
                  <ul className="mt-3 space-y-1.5">
                    {cat.skills.slice(0, 4).map((s) => (
                      <li key={s} className="text-[13px] text-gray-500">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Selected Work"
            title="Selected Projects & Engagements"
            description="A selection of security assessments, compliance evidence reviews, SIEM engineering work and independent consulting deliverables."
          />
          <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
          <Reveal delay={0.2} className="mt-10 flex justify-center">
            <Link href="/projects" className="btn-secondary">
              View All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding border-t border-white/10">
        <div className="container-section">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/15 via-secondary to-primary px-8 py-16 text-center sm:px-16">
              <div className="absolute inset-0 grid-overlay opacity-30 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />
              <div className="relative">
                <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
                  Ready to strengthen your security posture?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm text-gray-400 sm:text-base">
                  Whether it&rsquo;s a penetration test, a SIEM deployment, or a compliance assessment
                  — let&rsquo;s discuss how to reduce your organization&rsquo;s real-world risk.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                  <Link href="/contact" className="btn-primary">
                    Let&rsquo;s Connect
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/resume" className="btn-secondary">
                    Download Resume
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
