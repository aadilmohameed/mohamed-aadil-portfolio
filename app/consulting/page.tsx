import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { ArrowRight, ClipboardCheck, Radar, ShieldCheck, Bug, FileSearch, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Independent Consulting",
  description: "Independent cybersecurity consulting across penetration testing, SOC and SIEM planning, GRC, CST compliance evidence reviews, and security solution design in Saudi Arabia."
};

const offerings = [
  { icon: Bug, title: "Penetration Testing & VAPT", text: "Web, network and infrastructure security testing, vulnerability validation, risk prioritization and actionable reporting." },
  { icon: Radar, title: "SOC & SIEM Consulting", text: "Open-source SOC planning, Wazuh SIEM architecture, Suricata network detection, log-source planning and implementation scope." },
  { icon: ClipboardCheck, title: "GRC & Compliance Support", text: "CST CRF, NCA ECC, SAMA CSF and ISO 27001 control reviews, evidence validation, gap tracking and readiness support." },
  { icon: FileSearch, title: "Security Documentation", text: "Policy and procedure review, evidence trackers, audit documentation, corrective-action recommendations and technical reports." },
  { icon: ShieldCheck, title: "Security Solution Consulting", text: "Requirement discovery, solution mapping, technical proposals, statements of work and vendor coordination." },
  { icon: MessageCircle, title: "Engagement Approach", text: "Start with a discovery discussion, confirm scope and assumptions, agree deliverables and timeline, then proceed with documented work." }
];

export default function ConsultingPage() {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading eyebrow="Independent Practice" title="Cybersecurity Consulting" description="Practical security support across offensive testing, security operations and governance. Available for defined consulting assignments as well as full-time cybersecurity opportunities." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {offerings.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <article className="glass-card h-full p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-light"><Icon className="h-5 w-5" /></div>
                    <h2 className="mt-5 font-display text-lg font-semibold text-white">{item.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-gray-400">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 bg-secondary/30 section-padding">
        <div className="container-section">
          <div className="glass-panel rounded-3xl p-8 sm:p-12">
            <p className="section-eyebrow">Discuss a requirement</p>
            <h2 className="mt-5 max-w-2xl font-display text-2xl font-semibold text-white sm:text-3xl">Have a cybersecurity requirement or an opportunity to discuss?</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">Share the business context, environment and expected outcome. I can help clarify the scope and outline practical next steps.</p>
            <Link href="/contact" className="btn-primary mt-7">Start a Conversation <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
