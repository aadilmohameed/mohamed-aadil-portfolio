"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, ShieldCheck } from "lucide-react";
import NetworkBackground from "./NetworkBackground";
import SecurityDashboardPreview from "./SecurityDashboardPreview";
import { site } from "@/lib/site";

const disciplines = [
  "Penetration Testing",
  "SIEM Engineering",
  "Technical Presales & Consulting",
  "Detection Engineering",
  "Governance, Risk & Compliance",
  "Privileged Access Management"
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % disciplines.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-[94vh] flex-col justify-center overflow-hidden pb-16 pt-32">
      <NetworkBackground />

      <div className="container-section relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-eyebrow mx-auto"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Enterprise Cybersecurity Consulting — Saudi Arabia &amp; India
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-7 font-display text-[2.5rem] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Enterprise Cybersecurity Solutions
            <br className="hidden sm:block" /> for Critical Infrastructure
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 flex h-8 items-center justify-center text-lg text-gray-400 sm:text-xl"
          >
            <span className="mr-2 text-gray-500">Protecting organizations through</span>
            <span className="relative inline-flex h-8 items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={disciplines[index]}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="text-gradient font-semibold"
                >
                  {disciplines[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg"
          >
            I design and operate enterprise security capability end-to-end — adversary-perspective
            testing, production SIEM deployment, and governance aligned with Saudi Aramco CCC, NCA
            ECC, SAMA CSF, and ISO/IEC 27001 — for organizations that cannot afford to get security
            wrong.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link href="/resume" className="btn-primary">
              <Download className="h-4 w-4" />
              Download Resume
            </Link>
            <Link href="/projects" className="btn-secondary">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Let&rsquo;s Connect
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 flex items-center justify-center gap-4"
          >
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-gray-300 transition-colors hover:border-accent/50 hover:text-white"
              aria-label="GitHub"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-gray-300 transition-colors hover:border-accent/50 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-[18px] w-[18px]" />
            </a>
          </motion.div>
        </div>

        <div className="mt-16 px-4 sm:mt-20">
          <SecurityDashboardPreview />
        </div>
      </div>
    </section>
  );
}
