import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Timeline from "@/components/Timeline";
import { experience } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience as a Cybersecurity Engineer and Technical Presales Consultant at Smart Shield Cyber Security Company (Riyadh, KSA), and Junior Cybersecurity Analyst at Besant Technologies (Chennai, India)."
};

export default function ExperiencePage() {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Experience"
            title="Professional Experience"
            description="Hands-on delivery across enterprise penetration testing, SIEM engineering, GRC, privileged access management, and technical presales & solution consulting for clients in Saudi Arabia and India."
          />
          <div className="mt-16">
            <Timeline items={experience} />
          </div>
        </div>
      </section>
    </div>
  );
}
