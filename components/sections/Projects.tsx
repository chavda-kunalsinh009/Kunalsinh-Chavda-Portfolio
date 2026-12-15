"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink, Globe, Bot, BookOpen, Download } from "lucide-react";
import { caseStudies } from "@/lib/caseStudies";

const websites: { name: string; favicon: string; tileBg?: string; url: string; industry: string; region: string; caseSlug?: string }[] = [
  { name: "SG Computers", favicon: "/favicons/sgcomputers.png", url: "https://www.sgcomputers.com/", industry: "Managed IT & Cybersecurity", region: "Massachusetts, USA", caseSlug: "managed-it-cybersecurity-massachusetts" },
  { name: "aMarketForce", favicon: "/favicons/amarketforce.png", url: "https://www.amarketforce.com/", industry: "B2B Lead Generation", region: "Global", caseSlug: "b2b-lead-generation-global" },
  { name: "InsulinHub", favicon: "/favicons/insulinhub.png", url: "https://insulinhub.com/", industry: "Online Pharmacy / eCommerce", region: "USA", caseSlug: "online-pharmacy-ecommerce-usa" },
  { name: "Zolon Hardware", favicon: "/favicons/zolon.png", url: "https://zolonhardware.com/", industry: "Architectural Hardware & Railings", region: "Manufacturing", caseSlug: "architectural-hardware-railings-manufacturing" },
  { name: "Synergy West", favicon: "/favicons/synergywest.png", url: "https://synergywest.com.au/", industry: "NDIS Plan Management", region: "Albany, WA", caseSlug: "ndis-plan-management-albany-wa" },
  { name: "Access Foundation", favicon: "/favicons/accessfoundation.png", url: "https://www.accessfoundation.com.au/", industry: "NDIS Disability Services", region: "Perth, WA", caseSlug: "ndis-disability-services-perth" },
  { name: "Admire Care", favicon: "/favicons/admirecare.ico", url: "https://www.admirecare.net.au/", industry: "NDIS Housing & Support", region: "Perth, WA", caseSlug: "ndis-housing-support-perth" },
  { name: "AF Therapy Services", favicon: "/favicons/aftherapy.ico", url: "https://www.aftherapyservices.com.au/", industry: "NDIS Allied Health & Therapy", region: "Perth, WA", caseSlug: "ndis-allied-health-perth" },
  { name: "A13 Community Care", favicon: "/favicons/a13.png", url: "https://www.a13communitycare.com.au/", industry: "NDIS Support Coordination", region: "Perth, WA", caseSlug: "ndis-support-coordination-perth" },
  { name: "SDA Homes WA", favicon: "/favicons/sdahomes.webp", url: "https://sdahomeswa.com.au/", industry: "Specialist Disability Accommodation", region: "Perth, WA", caseSlug: "specialist-disability-accommodation-perth" },
  { name: "Distil Management", favicon: "/favicons/distil-icon.png", tileBg: "#1e2950", url: "https://www.distilmanagement.com.au/", industry: "NDIS Plan Management", region: "Western Australia", caseSlug: "ndis-plan-management-western-australia" },
  { name: "HempCure", favicon: "/favicons/hempcure.png", url: "https://hempcure.com.au/", industry: "Hemp Skincare & eCommerce", region: "Australia", caseSlug: "hemp-skincare-ecommerce-australia" },
];

type AiProject = {
  name: string;
  description: string;
  tags: string[];
};

const aiProjects: AiProject[] = [
  {
    name: "Project Management Dashboard",
    description:
      "Business and project management dashboard. Google Sheets as the database, Apps Script as the backend and a Vercel front end, with an admin panel.",
    tags: ["Google Sheets", "Apps Script", "Vercel"],
  },
  {
    name: "Employee Attendance App",
    description:
      "Employee attendance app with PIN and GPS-radius check-in, late and half-day rules, an admin dashboard, leave management and monthly CSV reports.",
    tags: ["Apps Script", "Google Sheets", "GPS"],
  },
  {
    name: "AI Sales Agent",
    description:
      "Cold-email sales agent set up for outbound: ICP research, personalised drafts powered by Claude, email verification and a human approval step before sending.",
    tags: ["Python", "Claude", "Automation"],
  },
  {
    name: "AI Visibility Toolkit",
    description:
      "Claude Code skills that find AI-search visibility gaps, score opportunities, write briefs and answer blocks, and produce weekly AI-visibility digests.",
    tags: ["AEO", "GEO", "Claude Code"],
  },
  {
    name: "AI Explainer Video Series",
    description:
      "Hinglish explainer Shorts and Reels series on AI, produced with an automated pipeline: scripts, voice-over, animated visuals and captions.",
    tags: ["YouTube", "Instagram", "HyperFrames"],
  },
  {
    name: "AI Video Generator",
    description:
      "Automated short-video generator that turns a script into a finished vertical video with subtitles, voice-over and background footage.",
    tags: ["MoneyPrinterTurbo", "Gemini", "Edge TTS"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/10 to-black"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.2 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/90 text-sm md:text-base font-medium mb-6">
            PROJECTS
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
            Work I&apos;ve Done
          </h2>
          <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Sites I&apos;ve optimized for search and AI visibility, and the AI tools and automations I&apos;ve built.
          </p>
        </motion.div>

        {/* Websites */}
        <h3 className="flex items-center gap-2 text-2xl font-bold text-white mb-6">
          <Globe className="w-6 h-6 text-blue-400" /> Websites Optimized
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-16">
          {websites.map((site, i) => (
            // Client names, logos and URLs are intentionally not shown (kept in the data above for reference only).
            <motion.div
              key={site.url}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2, delay: (i % 3) * 0.05 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col"
            >
              <div className="flex items-center gap-3">
                <span className="shrink-0 w-10 h-10 rounded-lg bg-blue-500/10 border border-white/10 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-blue-400" />
                </span>
                <h4 className="text-lg font-bold text-white flex-1">{site.industry}</h4>
              </div>
              <p className="text-purple-300 text-sm mt-3">{site.region}</p>
              {(() => {
                const cs = caseStudies.find((c) => c.slug === site.caseSlug);
                if (!cs) return null;
                return (
                  <>
                    <ul className="mt-4 space-y-1.5 text-sm text-white/80">
                      {cs.cardHighlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span aria-hidden className="mt-2 block w-1.5 h-1.5 shrink-0 rounded-full bg-purple-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/casestudy/${cs.slug}`}
                      className="mt-5 inline-block label-mono underline underline-offset-4 text-purple-300"
                    >
                      {cs.overview ? "Read overview" : "Read case study"} →
                    </Link>
                  </>
                );
              })()}
            </motion.div>
          ))}
        </div>

        {/* AI software */}
        <h3 className="flex items-center gap-2 text-2xl font-bold text-white mb-6">
          <Bot className="w-6 h-6 text-purple-400" /> AI Software &amp; Automation
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {aiProjects.map((p, i) => {
            return (
              <motion.div
                key={p.name}
                className="block bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: (i % 3) * 0.05 }}
              >
                <h4 className="text-lg font-bold text-white mb-2">{p.name}</h4>
                <p className="text-white/70 text-sm leading-relaxed mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-white/80 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Book */}
        <h3 className="flex items-center gap-2 text-2xl font-bold text-white mt-16 mb-6">
          <BookOpen className="w-6 h-6 text-amber-400" /> Book
        </h3>
        <motion.a
          href="/book"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.2 }}
          className="group flex flex-col sm:flex-row sm:items-center gap-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/30 transition-all duration-200"
        >
          <Image
            src="/karm-aur-kalam-cover.webp"
            alt="Book cover of कर्म और कलम by कलमकार कुनाल"
            width={640}
            height={941}
            className="shrink-0 w-28 sm:w-32 h-auto rounded-md shadow-[0_10px_24px_rgba(37,40,32,0.28)] group-hover:-translate-y-1 transition-transform duration-200"
          />
          <span className="flex-1">
            <span className="flex items-center gap-2">
              <span className="text-lg font-bold text-white">कर्म और कलम</span>
              <ExternalLink className="w-4 h-4 text-white/50 group-hover:text-white shrink-0" />
            </span>
            <span className="block text-white/70 text-sm leading-relaxed mt-2">
              A collection of 98 poems in Hindi, Gujarati, Roman Hindi and English. Read it online as a page-turning
              e-book, with search, bookmarks and adjustable text size.
            </span>
            <span className="flex flex-wrap gap-2 mt-4">
              {["Poetry", "Hindi", "Gujarati", "E-book"].map((t) => (
                <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-white/80 text-xs">
                  {t}
                </span>
              ))}
            </span>
          </span>
        </motion.a>
        <a
          href="/karm-aur-kalam.pdf"
          download="Karm-aur-Kalam.pdf"
          className="inline-flex items-center gap-2 mt-4 px-5 min-h-11 bg-white/5 border border-white/20 rounded-xl text-white/90 text-sm font-medium hover:bg-white/10 hover:border-white/40 transition-all duration-200"
        >
          <Download className="w-4 h-4" /> Download PDF (A5, about 18 MB)
        </a>
      </div>
    </section>
  );
}
