import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { campaign } from "@/lib/campaign";
import { ArrowRight, CalendarDays, MapPin, Target, Footprints, Users, Briefcase, Linkedin, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Getting Hired Before Ramadan | Career Campaign",
  description: "Follow a 44-day personal career initiative to pursue a cybersecurity opportunity in Riyadh, Saudi Arabia before Ramadan 2027."
};

const icons = [Footprints, Users, ShieldCheck, Briefcase, Linkedin, Target];

export default function CampaignPage() {
  return (
    <div className="pt-28">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 grid-overlay opacity-40" />
        <div className="container-section relative py-20 sm:py-28">
          <Reveal>
            <span className="section-eyebrow">Personal career initiative · Riyadh, Saudi Arabia</span>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-accent-light">44 Days. One Mission. One Opportunity.</p>
            <h1 className="mt-4 max-w-5xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">GETTING HIRED <span className="text-gradient">BEFORE RAMADAN</span> 🇸🇦</h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">A proactive, documented journey to secure a cybersecurity opportunity in Saudi Arabia before Ramadan 2027 — through direct company visits, professional networking and meaningful conversations.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Connect about an opportunity <ArrowRight className="h-4 w-4" /></Link>
              <Link href="https://linkedin.com/in/mohamed-aadil-206411267" target="_blank" rel="noreferrer" className="btn-secondary">Follow on LinkedIn <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {[{ icon: CalendarDays, label: "Campaign launched", value: campaign.launchDate }, { icon: MapPin, label: "Campaign location", value: campaign.location }, { icon: Target, label: "Mission", value: campaign.duration }].map((item) => {
              const Icon = item.icon;
              return <div key={item.label} className="glass-panel rounded-2xl p-5"><Icon className="h-5 w-5 text-accent-light" /><p className="mt-4 text-xs uppercase tracking-wider text-gray-500">{item.label}</p><p className="mt-1 font-display text-base font-semibold text-white">{item.value}</p></div>;
            })}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-section grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div><SectionHeading align="left" eyebrow="The reason behind the initiative" title="Taking the search beyond the screen." description="A personal decision to approach the job search with initiative, consistency and direct professional engagement." /></div>
          <Reveal><div className="glass-card p-7 sm:p-9"><span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">The campaign story</span><div className="mt-5 space-y-4">{campaign.story.map((paragraph, i) => <p key={i} className={`leading-relaxed ${i === 0 ? "font-display text-xl font-semibold text-white sm:text-2xl" : "text-sm text-gray-400 sm:text-base"}`}>{paragraph}</p>)}</div></div></Reveal>
        </div>
      </section>

      <section className="section-padding border-y border-white/10 bg-secondary/30">
        <div className="container-section">
          <SectionHeading eyebrow="How I plan to approach it" title="A deliberate, people-first strategy" description="The campaign combines in-person outreach with targeted applications and a transparent public record of progress." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {campaign.approach.map((item, i) => { const Icon = icons[i]; return <Reveal key={item.title} delay={i * 0.05}><div className="glass-card h-full p-6"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-light"><Icon className="h-5 w-5" /></div><h3 className="mt-5 font-display text-lg font-semibold text-white">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-gray-400">{item.description}</p></div></Reveal>; })}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-section">
          <SectionHeading eyebrow="The 44-day plan" title="A roadmap for consistent action" description="A planned sequence of focus areas. These are campaign phases, not claims that the activities have already taken place." />
          <div className="mx-auto mt-14 max-w-4xl space-y-4">
            {campaign.roadmap.map((phase, i) => <Reveal key={phase.phase} delay={i * 0.06}><div className="glass-panel flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-start"><div className="min-w-28"><span className="badge border-accent/30 bg-accent/10 text-accent-light">{phase.phase}</span></div><div><h3 className="font-display text-lg font-semibold text-white">{phase.title}</h3><p className="mt-2 text-sm leading-relaxed text-gray-400">{phase.description}</p></div></div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-white/10 bg-secondary/30">
        <div className="container-section">
          <SectionHeading eyebrow="Campaign journal" title="The journey, documented as it happens" description="This timeline will grow with verified updates. Future visits, meetings and interviews will only be added after they happen." />
          <div className="mx-auto mt-12 max-w-3xl"><div className="glass-card p-6 sm:p-8"><div className="flex flex-wrap items-center justify-between gap-3"><span className="badge border-accent/30 bg-accent/10 text-accent-light">{campaign.firstEntry.status}</span><span className="text-xs text-gray-500">{campaign.firstEntry.date}</span></div><h3 className="mt-5 font-display text-xl font-semibold text-white">{campaign.firstEntry.title}</h3><p className="mt-2 text-sm leading-relaxed text-gray-400">{campaign.firstEntry.description}</p><p className="mt-5 text-xs text-gray-500">The first planned company visits are scheduled to begin on {campaign.firstVisitDate}.</p></div></div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-section"><Reveal><div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/15 via-secondary to-primary px-7 py-14 text-center sm:px-14"><div className="absolute inset-0 grid-overlay opacity-25" /><div className="relative"><span className="section-eyebrow">For recruiters & cybersecurity teams</span><h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-semibold text-white sm:text-4xl">Know an opportunity where I can contribute?</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">I welcome conversations with Saudi organisations seeking cybersecurity talent across GRC, VAPT, SIEM, EDR, PAM and security engineering.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/contact" className="btn-primary">Contact me <ArrowRight className="h-4 w-4" /></Link><Link href="/resume" className="btn-secondary">View my resume</Link></div></div></div></Reveal></div>
      </section>
    </div>
  );
}
