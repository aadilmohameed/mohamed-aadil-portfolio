import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import SkillCategoryCard from "@/components/SkillCategoryCard";
import { skillCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skill set spanning offensive security, blue team detection engineering, GRC frameworks, privileged access management, security tools, infrastructure, cloud, and programming."
};

export default function SkillsPage() {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Skills"
            title="Technical Skill Set"
            description="A categorized view of the tools, frameworks, and technologies I use across offensive security, detection engineering, governance, and enterprise infrastructure."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat, i) => (
              <SkillCategoryCard key={cat.title} category={cat} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
