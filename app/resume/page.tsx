import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { Download, FileText, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Download Mohamed Aadil's consolidated Cyber Security Specialist resume covering GRC, VAPT, SIEM, PAM, endpoint security and cybersecurity consulting."
};

export default function ResumePage() {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Professional Resume"
            title="One Consolidated Cybersecurity Profile"
            description="A unified overview of my experience across GRC, VAPT, SIEM, PAM, endpoint security, incident response and cybersecurity consulting."
          />
          <Reveal className="mx-auto mt-14 max-w-3xl">
            <div className="glass-card p-8 sm:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent-light">
                  <FileText className="h-7 w-7" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl font-semibold text-white">Mohamed Aadil</h3>
                  <p className="mt-1 text-sm text-accent-light">Cyber Security Specialist | GRC · VAPT · SIEM · PAM</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">
                    Riyadh, Saudi Arabia · Transferable Iqama · 2+ years of experience
                  </p>
                </div>
                <ShieldCheck className="hidden h-7 w-7 text-accent-light sm:block" />
              </div>
              <div className="mt-7 grid gap-3 border-t border-white/10 pt-6 text-sm text-gray-400 sm:grid-cols-2">
                <p>GRC & Saudi regulatory frameworks</p>
                <p>Penetration testing & vulnerability assessment</p>
                <p>Wazuh SIEM & security monitoring</p>
                <p>Wallix Bastion PAM & endpoint security</p>
              </div>
              <a
                href="/resumes/Mohamed_Aadil_Cyber_Security_Specialist.pdf"
                download
                className="btn-primary mt-8 w-full sm:w-auto"
              >
                <Download className="h-4 w-4" />
                Download Consolidated Resume
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
