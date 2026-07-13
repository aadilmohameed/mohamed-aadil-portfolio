"use client";

import { motion } from "framer-motion";
import { Flame, ShieldHalf, Radar, LayoutDashboard, ArrowRight } from "lucide-react";

const stages = [
  { icon: Flame, label: "Firewalls & Switches", sub: "Fortinet · Sophos · Cisco Syslog" },
  { icon: ShieldHalf, label: "Endpoint & Cloud", sub: "Windows · Linux · macOS · M365" },
  { icon: Radar, label: "Wazuh SIEM Core", sub: "Manager · Indexer · Filebeat" },
  { icon: LayoutDashboard, label: "Detection & Reporting", sub: "MITRE-mapped alerts · Dashboards" }
];

export default function ArchitectureFlow() {
  return (
    <div className="glass-card p-6 sm:p-8">
      <p className="mb-6 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
        Representative SIEM Ingestion Architecture
      </p>
      <div className="grid gap-4 sm:grid-cols-4">
        {stages.map((s, i) => (
          <div key={s.label} className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-light"
            >
              <s.icon className="h-5 w-5" />
            </motion.div>
            <div className="sm:mt-3">
              <p className="text-[13.5px] font-semibold text-white">{s.label}</p>
              <p className="mt-0.5 text-[11.5px] text-gray-500">{s.sub}</p>
            </div>
            {i < stages.length - 1 && (
              <ArrowRight className="ml-auto hidden h-4 w-4 text-gray-700 sm:mx-auto sm:mt-4 sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
