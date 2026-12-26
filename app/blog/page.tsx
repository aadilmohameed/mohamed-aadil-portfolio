import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { blogPosts } from "@/lib/data";
import { Clock, ArrowUpRight, Flag, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical writing on Wazuh SIEM deployment, Sysmon and VirusTotal integration, MITRE ATT&CK, OWASP Top 10, penetration testing methodology, and Saudi Arabia cybersecurity compliance frameworks."
};

export default function BlogPage() {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container-section">
          <SectionHeading
            eyebrow="Blog"
            title="Technical Writing & Field Notes"
            description="Practical write-ups on SIEM engineering, detection content, penetration testing methodology, and cybersecurity compliance frameworks in Saudi Arabia. New articles publishing soon."
          />
          <Reveal>
            <Link href="/campaign" className="glass-card group mt-12 block p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="badge border-accent/30 bg-accent/10 text-accent-light"><Flag className="h-3 w-3" /> Featured campaign</span>
                <span className="text-xs text-gray-500">Launched 26 December 2026</span>
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">GETTING HIRED BEFORE RAMADAN 🇸🇦</h2>
              <p className="mt-2 text-sm font-medium text-accent-light">44 Days. One Mission. One Opportunity.</p>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-gray-400">A personal, public-facing career initiative documenting a proactive search for a cybersecurity opportunity in Saudi Arabia through company visits, networking and targeted applications.</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">Explore the campaign <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.08}>
                <div className="glass-card group flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="badge border-accent/30 bg-accent/10 text-accent-light">
                      {post.tag}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug text-white">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 flex-1 text-[13.5px] leading-relaxed text-gray-400">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-gray-500">
                    Coming Soon
                    <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
