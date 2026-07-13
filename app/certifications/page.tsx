import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CertificationCard from "@/components/CertificationCard";
import { certifications } from "@/lib/data";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Professional certifications including ISC2 Certified in Cybersecurity (CC), CCNA, Fortinet FCF Fundamentals, Sumo Logic Fundamentals, Tenable Nessus Professional, and eJPT (in progress)."
};

export default function CertificationsPage() {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Certifications"
            title="Certifications & Professional Development"
            description="Continuous, verifiable investment in both offensive and defensive security competencies."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c, i) => (
              <CertificationCard key={c.name} cert={c} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
