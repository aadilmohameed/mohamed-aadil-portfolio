"use client";

import Link from "next/link";
import { ShieldCheck, Linkedin, Github, Mail, MapPin, ArrowUp } from "lucide-react";
import { services, projects } from "@/lib/data";
import { site as siteInfo } from "@/lib/site";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/[0.08] bg-secondary/70">
      <div className="container-section grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-gradient">
              <ShieldCheck className="h-5 w-5 text-white" />
            </span>
            <span className="font-display text-[15px] font-semibold text-white">
              Mohamed Aadil
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
            {siteInfo.description}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={siteInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-gray-300 transition-colors hover:border-accent/50 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={siteInfo.github}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-gray-300 transition-colors hover:border-accent/50 hover:text-white"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${siteInfo.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-gray-300 transition-colors hover:border-accent/50 hover:text-white"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">Services</h4>
          <ul className="mt-4 space-y-2.5">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/contact?service=${s.slug}`}
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">Projects</h4>
          <ul className="mt-4 space-y-2.5">
            {projects.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Get in Touch
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-accent-light" /> {siteInfo.email}
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
              {siteInfo.location}
            </li>
          </ul>
          <Link href="/contact" className="btn-secondary mt-5 !py-2.5 text-[13px]">
            Start a Conversation
          </Link>
        </div>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="container-section flex flex-col items-center justify-between gap-3 py-6 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Mohamed Aadil. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>Built with Next.js, TypeScript &amp; Tailwind CSS — Deployed on Netlify.</p>
            <button
              onClick={scrollTop}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-accent/50 hover:text-white"
              aria-label="Back to top"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
