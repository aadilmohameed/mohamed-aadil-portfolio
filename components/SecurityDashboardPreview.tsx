"use client";

import { motion } from "framer-motion";
import { Activity, ShieldAlert, Radar, Server } from "lucide-react";

const tactics = [
  "Recon", "Access", "Exec", "Persist", "Privilege", "Evasion", "Lateral", "Exfil"
];

// Deterministic pseudo-coverage values purely for illustrative visual density —
// not a representation of any real client's detection metrics.
const heat = [3, 4, 2, 4, 3, 1, 4, 2, 2, 3, 4, 3, 1, 2, 3, 4, 3, 2, 1, 4, 2, 3, 4, 2, 3, 1, 2, 4, 3, 2, 4, 3];

const heatColor = (v: number) =>
  v === 4 ? "bg-accent" : v === 3 ? "bg-accent/60" : v === 2 ? "bg-accent/30" : "bg-white/[0.06]";

const events = [
  { label: "Auth anomaly — Windows Server fleet", severity: "Medium", time: "2m ago" },
  { label: "Outbound IOC match via VirusTotal enrich", severity: "High", time: "14m ago" },
  { label: "Config drift — Sophos Firewall policy", severity: "Low", time: "41m ago" },
  { label: "Privileged session — Wallix Bastion", severity: "Info", time: "1h ago" }
];

const severityColor: Record<string, string> = {
  High: "bg-red-500/15 text-red-400 border-red-500/30",
  Medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  Low: "bg-accent/15 text-accent-light border-accent/30",
  Info: "bg-white/[0.06] text-gray-400 border-white/10"
};

export default function SecurityDashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card mx-auto w-full max-w-3xl overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
            <Radar className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[13px] font-semibold text-white">Security Operations Snapshot</p>
            <p className="text-[11px] text-gray-500">Illustrative preview · Wazuh-based detection stack</p>
          </div>
        </div>
        <span className="badge border-success/30 bg-success/10 text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-node-pulse" />
          Monitoring
        </span>
      </div>

      <div className="grid gap-px bg-white/[0.06] sm:grid-cols-5">
        <div className="col-span-3 space-y-4 bg-card p-6">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
              MITRE ATT&amp;CK Coverage Heatmap
            </p>
            <Activity className="h-3.5 w-3.5 text-gray-600" />
          </div>
          <div className="grid grid-cols-8 gap-1.5">
            {heat.map((v, i) => (
              <div key={i} className={`h-4 rounded-[3px] ${heatColor(v)}`} />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
            {tactics.map((t) => (
              <span key={t} className="text-[10px] text-gray-600">
                {t}
              </span>
            ))}
          </div>

          <div className="border-t border-white/[0.06] pt-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
              Security Event Timeline
            </p>
            <ul className="space-y-2">
              {events.map((e) => (
                <li key={e.label} className="flex items-center justify-between gap-3 text-[12px]">
                  <span className="truncate text-gray-400">{e.label}</span>
                  <span className={`badge shrink-0 !py-0.5 ${severityColor[e.severity]}`}>
                    {e.severity}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-span-2 space-y-4 bg-card p-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
              Integrated Sources
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Fortinet", "Sophos", "Cisco Syslog", "Microsoft 365", "Sysmon", "VirusTotal"].map((s) => (
                <span key={s} className="badge !py-1 text-[10.5px]">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-white/[0.06] pt-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
              Fleet Coverage
            </p>
            <div className="mt-3 space-y-2.5">
              {[
                { label: "Windows Servers", pct: 100 },
                { label: "Linux Servers", pct: 100 },
                { label: "macOS Endpoints", pct: 82 }
              ].map((r) => (
                <div key={r.label}>
                  <div className="mb-1 flex items-center justify-between text-[11px] text-gray-500">
                    <span>{r.label}</span>
                    <span className="text-gray-400">{r.pct}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${r.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-white/[0.06] pt-4 text-[11px] text-gray-500">
            <Server className="h-3.5 w-3.5 text-accent-light" />
            VMware ESXi · Proxmox · Ubuntu 22.04 LTS
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-white/[0.08] bg-white/[0.02] px-6 py-3 text-[11px] text-gray-500">
        <ShieldAlert className="h-3.5 w-3.5 text-accent-light" />
        Representative of engagement architecture — not live client telemetry.
      </div>
    </motion.div>
  );
}
