import { Briefcase, MapPin } from "lucide-react";
import { ExperienceItem } from "@/lib/data";
import Reveal from "./Reveal";
import { ChevronRight } from "lucide-react";

export default function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent" />
      <div className="space-y-10">
        {items.map((item, i) => (
          <Reveal key={item.role + item.company} delay={i * 0.1}>
            <div className="relative pl-12">
              <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-primary shadow-glow-sm">
                <Briefcase className="h-4 w-4 text-accent-light" />
              </div>
              <div className="glass-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">{item.role}</h3>
                  <span className="badge">{item.period}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-accent-light">{item.company}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                  <MapPin className="h-3.5 w-3.5" />
                  {item.location}
                </p>
                <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                  {item.bullets.map((b) => (
                    <li key={b} className="text-[13.5px] leading-relaxed text-gray-400">
                      <span className="mr-2 text-accent-light">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
                {item.subsections?.map((sub) => (
                  <div key={sub.title} className="mt-5 border-t border-white/10 pt-5">
                    <div className="mb-3 flex items-center gap-2">
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-accent-light" />
                      <span className="text-[11.5px] font-semibold uppercase tracking-wider text-accent-light">
                        {sub.title}
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {sub.bullets.map((b) => (
                        <li key={b} className="text-[13.5px] leading-relaxed text-gray-400">
                          <span className="mr-2 text-accent-light">▸</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
