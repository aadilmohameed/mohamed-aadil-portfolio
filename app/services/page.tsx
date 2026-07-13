import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import ArchitectureFlow from "@/components/ArchitectureFlow";
import Link from "next/link";
import { services } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Enterprise cybersecurity consulting services — Penetration Testing, SIEM Engineering, SOC Consulting, Detection Engineering, GRC Consulting, Compliance Assessment, PAM Implementation, and Security Architecture."
};

export default function ServicesPage() {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Services"
            title="Enterprise Cybersecurity Consulting Services"
            description="A full-spectrum practice spanning offensive testing, blue-team engineering, and governance — structured to give your organization one accountable partner across the security lifecycle."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>

          <div className="mt-14">
            <Reveal>
              <ArchitectureFlow />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-white/10 bg-secondary/30">
        <div className="container-section">
          <Reveal>
            <div className="glass-panel flex flex-col items-center gap-6 rounded-2xl px-8 py-12 text-center sm:flex-row sm:justify-between sm:text-left">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Not sure which service fits your need?
                </h3>
                <p className="mt-2 max-w-lg text-sm text-gray-400">
                  Most engagements begin with a short discovery conversation to scope the right mix of
                  testing, engineering, or compliance work.
                </p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0">
                Book a Discovery Call
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
