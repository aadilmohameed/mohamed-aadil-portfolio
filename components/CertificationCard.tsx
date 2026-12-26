import { Icon } from "./IconMap";
import { Certification } from "@/lib/data";
import Reveal from "./Reveal";
import { CheckCircle2, Clock } from "lucide-react";

export default function CertificationCard({
  cert,
  index
}: {
  cert: Certification;
  index: number;
}) {
  const inProgress = cert.status === "In Progress";
  const fundamentals = cert.status === "Fundamentals";
  return (
    <Reveal delay={(index % 4) * 0.08}>
      <div className="glass-card flex h-full flex-col p-6">
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-light">
            <Icon name={cert.icon} className="h-5 w-5" />
          </div>
          <span
            className={`badge ${
              inProgress
                ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                : fundamentals
                  ? "border-white/15 bg-white/5 text-gray-300"
                  : "border-success/30 bg-success/10 text-success"
            }`}
          >
            {inProgress ? <Clock className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
            {cert.status}
          </span>
        </div>
        <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug text-white">
          {cert.name}
        </h3>
        <p className="mt-1.5 text-[13px] font-medium text-accent-light">{cert.issuer}</p>
        <p className="mt-3 border-t border-white/[0.08] pt-3 text-[12.5px] leading-relaxed text-gray-500">
          {cert.focusArea}
        </p>
      </div>
    </Reveal>
  );
}
