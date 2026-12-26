"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, MapPin, ShieldCheck, BriefcaseBusiness } from "lucide-react";
import NetworkBackground from "./NetworkBackground";
import SecurityDashboardPreview from "./SecurityDashboardPreview";
import { site } from "@/lib/site";

const disciplines = [
  "Penetration Testing",
  "SOC & SIEM Engineering",
  "GRC & Compliance",
  "Security Consulting"
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % disciplines.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pb-16 pt-32">
      <NetworkBackground />
      <div className="container-section relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}
              className="section-eyebrow">
              <ShieldCheck className="h-3.5 w-3.5" />
              Independent practice · Riyadh, Saudi Arabia
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-7 font-display text-[2.65rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              Cybersecurity consulting
              <span className="mt-2 block text-gradient">built on technical depth.</span>
            </motion.h1>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 flex min-h-8 items-center gap-2 text-base text-gray-300 sm:text-lg">
              <span className="text-gray-500">Focus:</span>
              <span className="relative inline-flex h-8 items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span key={disciplines[index]} initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -22, opacity: 0 }} transition={{ duration: 0.35 }} className="font-semibold text-accent-light">
                    {disciplines[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-[17px]">
              I work across offensive security, security operations and governance — helping organizations assess exposure, strengthen detection capability, and prepare for regulatory requirements. Open to cybersecurity roles and independent consulting engagements across Saudi Arabia and the GCC.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className="btn-primary">Explore Projects <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/resume" className="btn-secondary"><Download className="h-4 w-4" /> View Resume</Link>
              <Link href="/contact" className="btn-secondary">Contact Me</Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-500">
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-accent-light" /> Riyadh, Saudi Arabia</span>
              <span className="inline-flex items-center gap-2"><BriefcaseBusiness className="h-4 w-4 text-accent-light" /> Roles & consulting</span>
              <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-gray-400 transition hover:text-white"><Linkedin className="h-4 w-4" /></a>
              <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-gray-400 transition hover:text-white"><Github className="h-4 w-4" /></a>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xl lg:mx-0">
            <div className="absolute -inset-5 rounded-[2rem] bg-accent/10 blur-3xl" />
            <div className="relative rounded-[1.6rem] border border-white/10 bg-[#0b1728]/80 p-3 shadow-[0_30px_100px_rgba(0,0,0,.45)] backdrop-blur-xl">
              <div className="mb-3 flex items-center justify-between px-3 pt-2">
                <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400" /><span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">Security operations snapshot</span></div>
                <span className="text-[10px] text-gray-600">Portfolio preview</span>
              </div>
              <SecurityDashboardPreview />
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-white/10 bg-[#101f32] px-4 py-3 shadow-xl sm:block">
              <p className="text-[10px] uppercase tracking-widest text-gray-500">Practice areas</p>
              <p className="mt-1 text-sm font-semibold text-white">Offensive · Defensive · GRC</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
