import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Enterprise cybersecurity project portfolio — Wazuh SIEM deployment, Wallix Bastion PAM implementation, network and web application penetration testing, and a cybersecurity awareness platform."
};

export default function ProjectsPage() {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Projects"
            title="Enterprise Security Projects"
            description="Each engagement below reflects real deployment and testing work — architecture decisions, challenges encountered, and measurable outcomes, without exposing client-confidential details."
          />
          <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
