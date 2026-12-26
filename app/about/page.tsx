import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import NetworkBackground from "@/components/NetworkBackground";
import { Target, Eye, Compass, ShieldCheck, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Mohamed Aadil, a cybersecurity consultant and security engineer based in Riyadh, with experience in penetration testing, SOC and SIEM engineering, GRC, CST compliance and technical solution consulting."
};

const values = [
  {
    icon: Target,
    title: "Evidence Over Assumption",
    text: "Every finding is validated through manual testing before it reaches a client report — no false positives, no guesswork."
  },
  {
    icon: Eye,
    title: "Business Context First",
    text: "Technical risk only matters in relation to business impact. Every engagement is scoped around what actually matters to the client."
  },
  {
    icon: Compass,
    title: "Clarity in Communication",
    text: "Executive stakeholders and technical teams both deserve reporting they can act on immediately — no jargon walls."
  },
  {
    icon: ShieldCheck,
    title: "Compliance as a Foundation",
    text: "Security controls are only durable when anchored to a governance framework — ISO 27001, NCA ECC, SAMA CSF, or Aramco CCC."
  }
];

const timeline = [
  {
    year: "2021 – 2025",
    title: "B.Tech, Computer Science & Engineering (Cyber Security)",
    text: "Built a foundation in networking, systems, and security fundamentals at B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai."
  },
  {
    year: "May 2024 – Jan 2025",
    title: "Junior Cybersecurity Analyst, Besant Technologies",
    text: "Cut teeth on SIEM-based monitoring, incident response, firewall administration, and hands-on ethical exploitation in lab environments."
  },
  {
    year: "Apr 2025 – Aug 2026",
    title: "Penetration Tester, Smart Shield Cybersecurity",
    text: "Worked across VAPT, SIEM engineering, GRC, PAM and technical presales, supporting security assessments, solution discovery, vendor coordination and technical proposals."
  },
  {
    year: "Sep 2026 – Present",
    title: "Independent Cybersecurity Consultant",
    text: "Providing independent support for CST compliance evidence reviews, audit readiness, security gap assessments and open-source SOC solution planning using Wazuh and Suricata."
  }
];

export default function AboutPage() {
  return (
    <div className="pt-28">
      <section className="relative overflow-hidden section-padding">
        <NetworkBackground />
        <div className="container-section relative">
          <SectionHeading
            eyebrow="About Me"
            title="A Consultant Who Builds, Breaks, Governs, and Sells Security"
            description="I operate across the full security lifecycle — as an attacker probing for weaknesses, an engineer deploying detection capability, a compliance advisor, and a technical presales consultant helping organizations identify and select the right cybersecurity solutions."
          />
        </div>
      </section>

      <section className="section-padding border-t border-white/10">
        <div className="container-section grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="glass-card p-8 sm:p-10">
              <h3 className="font-display text-xl font-semibold text-white">My Story</h3>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-gray-400">
                <p>
                  My path into cybersecurity started with a simple curiosity: how do systems actually
                  fail? That question took me from a Computer Science &amp; Engineering degree
                  specialized in Cyber Security into hands-on labs with Kali Linux, and eventually into
                  live enterprise environments across Chennai and Riyadh.
                </p>
                <p>
                  As a Junior Cybersecurity Analyst, I learned the discipline of the blue side —
                  monitoring, log correlation, and the patience required for proper incident response.
                  That grounding now shapes how I approach offensive testing: I don&rsquo;t just find
                  vulnerabilities, I understand how a defending SOC would actually see (or miss) the
                  exploitation attempt.
                </p>
                <p>
                  My professional experience spans penetration testing, SIEM engineering, GRC and technical
                  solution consulting. I have worked on security assessments, Wazuh SIEM and Wallix
                  Bastion PAM activities, and compliance requirements including Saudi Aramco CCC,
                  NCA ECC, SAMA CSF and CST CRF. I now undertake independent consulting assignments,
                  including CST evidence reviews and open-source SOC solution planning using Wazuh
                  and Suricata, while remaining open to cybersecurity roles across Saudi Arabia and
                  the wider GCC.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-5">
              <div className="glass-card p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                    <Target className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-base font-semibold text-white">Mission</h4>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  To help organizations across Saudi Arabia and India build security programs that are
                  not just compliant on paper, but genuinely resilient against real-world adversary
                  behavior.
                </p>
              </div>
              <div className="glass-card p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-base font-semibold text-white">Vision</h4>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  To become a trusted end-to-end security partner for enterprises and critical
                  infrastructure operators — bridging offensive testing, detection engineering, and
                  governance under one accountable practice.
                </p>
              </div>
              <div className="glass-card p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-base font-semibold text-white">Education</h4>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  B.Tech, Computer Science &amp; Engineering (Cyber Security) — B.S. Abdur Rahman
                  Crescent Institute of Science and Technology, Chennai, India (2021 – 2025).
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding border-t border-white/10 bg-secondary/30">
        <div className="container-section">
          <SectionHeading eyebrow="Core Values" title="What Guides My Work" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="glass-card h-full p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-light">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-display text-[15px] font-semibold text-white">{v.title}</h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-400">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-white/10">
        <div className="container-section">
          <SectionHeading eyebrow="Career Journey" title="Professional Timeline" />
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent" />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.1}>
                  <div className="relative pl-12">
                    <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-primary shadow-glow-sm">
                      <div className="h-2.5 w-2.5 rounded-full bg-accent" />
                    </div>
                    <div className="glass-card p-6">
                      <span className="badge">{t.year}</span>
                      <h4 className="mt-3 font-display text-base font-semibold text-white">
                        {t.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-gray-400">{t.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
