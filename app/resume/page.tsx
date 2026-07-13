import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { resumes } from "@/lib/data";
import { Download, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Download Mohamed Aadil's Cyber Security Consultant, Penetration Tester, and SIEM Engineer resumes — each tailored for a specific cybersecurity specialization."
};

export default function ResumePage() {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Resume"
            title="Download a Role-Specific Resume"
            description="Three tailored resumes drawing from the same professional history — choose the one that matches the conversation you want to have."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {resumes.map((r, i) => (
              <Reveal key={r.file} delay={i * 0.1}>
                <div className="glass-card flex h-full flex-col p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-light">
                    <FileText className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-white">{r.label}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-gray-400">{r.description}</p>
                  <a href={r.file} download className="btn-primary mt-6 w-full">
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
