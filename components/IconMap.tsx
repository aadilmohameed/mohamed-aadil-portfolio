import {
  Bug,
  Radar,
  MonitorCheck,
  ShieldAlert,
  ScrollText,
  ClipboardCheck,
  KeyRound,
  Network,
  Crosshair,
  ShieldHalf,
  Landmark,
  Wrench,
  Server,
  Cloud,
  Code2,
  ShieldCheck,
  Target,
  BarChart3,
  Flame,
  ScanSearch,
  Handshake,
  LucideIcon
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Bug,
  Radar,
  MonitorCheck,
  ShieldAlert,
  ScrollText,
  ClipboardCheck,
  KeyRound,
  Network,
  Crosshair,
  ShieldHalf,
  Landmark,
  Wrench,
  Server,
  Cloud,
  Code2,
  ShieldCheck,
  Target,
  BarChart3,
  Flame,
  ScanSearch,
  Handshake
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = iconMap[name] || ShieldCheck;
  return <Cmp className={className} strokeWidth={1.75} />;
}
