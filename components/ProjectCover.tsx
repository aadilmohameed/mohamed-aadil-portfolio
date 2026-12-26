import { Radar, KeyRound, Network, Globe, GraduationCap, ShieldCheck, Handshake, ClipboardCheck } from "lucide-react";

const variants: Record<string, { icon: JSX.Element; gradient: string }> = {
  wazuh: {
    icon: <Radar className="h-10 w-10" />,
    gradient: "from-blue-600/30 via-blue-900/10 to-transparent"
  },
  wallix: {
    icon: <KeyRound className="h-10 w-10" />,
    gradient: "from-emerald-600/25 via-emerald-900/10 to-transparent"
  },
  "network-pentest": {
    icon: <Network className="h-10 w-10" />,
    gradient: "from-indigo-600/30 via-indigo-900/10 to-transparent"
  },
  "webapp-pentest": {
    icon: <Globe className="h-10 w-10" />,
    gradient: "from-sky-600/30 via-sky-900/10 to-transparent"
  },
  "awareness-platform": {
    icon: <GraduationCap className="h-10 w-10" />,
    gradient: "from-violet-600/25 via-violet-900/10 to-transparent"
  },
  "presales-consulting": {
    icon: <Handshake className="h-10 w-10" />,
    gradient: "from-teal-600/30 via-teal-900/10 to-transparent"
  },
  compliance: {
    icon: <ClipboardCheck className="h-10 w-10" />,
    gradient: "from-cyan-600/30 via-cyan-900/10 to-transparent"
  }
};

export default function ProjectCover({ variant }: { variant: string }) {
  const v = variants[variant] || {
    icon: <ShieldCheck className="h-10 w-10" />,
    gradient: "from-accent/25 via-accent/5 to-transparent"
  };

  return (
    <div className={`relative h-full w-full bg-gradient-to-br ${v.gradient} bg-secondary`}>
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <div className="absolute inset-0 flex items-center justify-center text-accent-light/70">
        {v.icon}
      </div>
    </div>
  );
}
