import Link from "next/link";
import { Icon } from "./IconMap";
import { Check, ArrowRight } from "lucide-react";
import { Service } from "@/lib/data";
import Reveal from "./Reveal";

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Reveal delay={(index % 4) * 0.08}>
      <div className="glass-card group flex h-full flex-col p-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-light transition-colors group-hover:bg-accent/20">
          <Icon name={service.icon} className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-lg font-semibold text-white">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-gray-400">{service.summary}</p>

        <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
          {service.points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-[13px] text-gray-300">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
              {p}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-5">
          {service.technologies.map((t) => (
            <span key={t} className="badge !py-1 text-[10.5px]">
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/contact?service=${service.slug}`}
          className="mt-6 flex items-center gap-1.5 text-sm font-medium text-accent-light transition-colors hover:text-accent-light/80"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </Reveal>
  );
}
