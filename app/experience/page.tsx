import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Timeline from "@/components/Timeline";
import { experience } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Independent cybersecurity consulting and previous professional experience across penetration testing, SIEM engineering, GRC, compliance evidence reviews and technical presales."
};

export default function ExperiencePage() {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Experience"
            title="Professional Experience"
            description="Independent consulting work alongside previous employment experience in penetration testing, SIEM engineering, GRC, privileged access management and technical solution consulting."
          />
          <div className="mt-16">
            <Timeline items={experience} />
          </div>
        </div>
      </section>
    </div>
  );
}
