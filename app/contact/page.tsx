import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { services } from "@/lib/data";
import { Mail, Linkedin, Github, MapPin, Clock, CircleDot, MessageSquare, CalendarCheck, FileCheck2, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mohamed Aadil for penetration testing, SIEM engineering, GRC consulting, or PAM implementation engagements across Saudi Arabia and India."
};

const details = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "mohamed-aadil-206411267", href: site.linkedin },
  { icon: Github, label: "GitHub", value: "github.com/mohamedaadil", href: site.github },
  { icon: MapPin, label: "Location", value: site.location, href: undefined },
  ...(site.whatsappNumber
    ? [{ icon: MessageCircle, label: "WhatsApp", value: "Message me on WhatsApp", href: `https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}` }]
    : [])
];

const process = [
  {
    icon: MessageSquare,
    title: "Send a message",
    text: "Outline the engagement — penetration test, SIEM deployment, GRC assessment, or something else."
  },
  {
    icon: CalendarCheck,
    title: "Discovery conversation",
    text: "A short call to align on scope, environment, timeline, and compliance requirements."
  },
  {
    icon: FileCheck2,
    title: "Proposal & kickoff",
    text: "A clear scope of work and timeline before any engagement begins."
  }
];

export default function ContactPage({
  searchParams
}: {
  searchParams: { service?: string };
}) {
  const matchedService = services.find((s) => s.slug === searchParams.service);
  const defaultSubject = matchedService
    ? `Inquiry: ${matchedService.title}`
    : "";

  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Discuss Your Security Requirement"
            description="For recruiters, hiring teams and organizations seeking cybersecurity consulting support across penetration testing, SOC and SIEM, or regulatory compliance — share a little about your requirement and I will respond with next steps."
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <Reveal>
                <div className="glass-card p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-white">Contact Details</h3>
                    <span className="badge border-success/30 bg-success/10 text-success">
                      <CircleDot className="h-3 w-3 animate-node-pulse" />
                      Open to new engagements
                    </span>
                  </div>
                  <ul className="mt-6 space-y-5">
                    {details.map((d) => (
                      <li key={d.label} className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                          <d.icon className="h-[18px] w-[18px]" />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wider text-gray-500">{d.label}</p>
                          {d.href ? (
                            <a
                              href={d.href}
                              target={d.href.startsWith("http") ? "_blank" : undefined}
                              rel="noreferrer"
                              className="text-sm font-medium text-white hover:text-accent-light"
                            >
                              {d.value}
                            </a>
                          ) : (
                            <p className="text-sm font-medium text-white">{d.value}</p>
                          )}
                        </div>
                      </li>
                    ))}
                    <li className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                        <Clock className="h-[18px] w-[18px]" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-gray-500">Response Time</p>
                        <p className="text-sm font-medium text-white">Within 24–48 hours</p>
                      </div>
                    </li>
                  </ul>
                  <p className="mt-6 border-t border-white/[0.08] pt-5 text-[13px] leading-relaxed text-gray-500">
                    Prefer a scheduled call? Mention a couple of time slots that work for you (with
                    timezone) in the message, and I&rsquo;ll confirm one directly by email.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="glass-card p-7 sm:p-8">
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gray-400">
                    How an Engagement Starts
                  </h3>
                  <ul className="mt-5 space-y-5">
                    {process.map((p, i) => (
                      <li key={p.title} className="flex gap-3.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                          <p.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-[13.5px] font-semibold text-white">
                            {i + 1}. {p.title}
                          </p>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-gray-500">{p.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <ContactForm defaultSubject={defaultSubject} />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
