"use client";

import { motion } from "framer-motion";
import { BookOpen, Youtube, Library, ExternalLink } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import TiltCard from "./three/TiltCard";
import Parallax from "./three/Parallax";

type Publication = {
  icon: React.ComponentType<Record<string, unknown>>;
  tag: string;
  title: string;
  blurb: string;
  href: string;
  cta: string;
};

const PUBLICATIONS: Publication[] = [
  {
    icon: BookOpen,
    tag: "Book 1",
    title: "AI Healthcare Do's and Don'ts",
    blurb: "Practical guardrails for using AI safely in clinical workflows — lessons from a decade of healthcare IT.",
    href: "https://cyberwave407.gumroad.com/l/ai-healthcare-dos-donts",
    cta: "Get on Gumroad",
  },
  {
    icon: BookOpen,
    tag: "Book 2",
    title: "Stop AI From Leaking Patient Data",
    blurb: "A security playbook for protecting patient data as teams adopt AI tools.",
    href: "https://cyberwave407.gumroad.com/l/Stop-AI-From-Leaking-Patient-Data",
    cta: "Get on Gumroad",
  },
  {
    icon: BookOpen,
    tag: "Book 3",
    title: "Healthy AI Implementation Roadmap for Hospitals",
    blurb: "A step-by-step roadmap hospitals can follow to adopt AI responsibly.",
    href: "https://cyberwave407.gumroad.com/l/Healthy_AI_Implementation_Roadmap_for_Hospitals",
    cta: "Get on Gumroad",
  },
  {
    icon: Youtube,
    tag: "YouTube",
    title: "Stick Cat Academy",
    blurb: "Kids' learning adventures — scripted, voiced, rendered and published by a fully automated pipeline.",
    href: "https://www.youtube.com/@StickCatAcademy",
    cta: "Watch channel",
  },
  {
    icon: Youtube,
    tag: "YouTube",
    title: "Future Intelligence",
    blurb: "Daily AI news digest — RSS in, narrated video out, 100% automated.",
    href: "https://www.youtube.com/@FutureIntelligence",
    cta: "Watch channel",
  },
  {
    icon: Library,
    tag: "All books",
    title: "Full library on Gumroad",
    blurb: "Every published title in one place — healthcare AI, security and implementation guides.",
    href: "https://cyberwave407.gumroad.com/",
    cta: "Browse library",
  },
];

export default function Publications() {
  return (
    <section id="publications" className="section-padding bg-offwhite relative overflow-hidden">
      {/* 3D floating background */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute right-[8%] top-[18%] h-20 w-20 rounded-full border border-gold/10"
        />
        <motion.div
          animate={{ y: [0, -24, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[6%] bottom-[22%] h-14 w-14 rounded-xl border border-coral/10"
          style={{ transform: "rotate(30deg)" }}
        />
      </div>

      <div className="container-max">
        <AnimatedSection>
          <p className="label mb-4 text-center text-coral">Writing &amp; Media</p>
          <h2 className="heading-md mb-4 text-center text-charcoal">
            Published books &amp; automated channels
          </h2>
          <p className="body-md mx-auto mb-16 max-w-2xl text-center text-slate-600">
            Three published books on practical AI in healthcare — plus YouTube
            channels that run end-to-end automation, from idea to upload.
          </p>
        </AnimatedSection>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PUBLICATIONS.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.1}>
              <Parallax speed={0.08 * (index + 1)}>
                <TiltCard tiltAmount={10} glare={true} className="h-full">
                  <motion.a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="card group flex h-full flex-col"
                    style={{ perspective: "1000px" }}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-deep/10 transition-colors group-hover:bg-teal-deep">
                        <item.icon
                          size={24}
                          className="text-teal-deep transition-colors group-hover:text-white"
                        />
                      </div>
                      <span className="rounded-full bg-coral/10 px-3 py-1 text-xs font-semibold text-coral">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="heading-sm mb-2 text-charcoal">{item.title}</h3>
                    <p className="body-sm mb-4 text-charcoal/60">{item.blurb}</p>

                    <span className="mt-auto flex items-center gap-1 text-xs font-semibold text-teal-deep transition-colors group-hover:text-coral">
                      {item.cta} <ExternalLink size={12} />
                    </span>
                  </motion.a>
                </TiltCard>
              </Parallax>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
