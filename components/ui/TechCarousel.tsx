"use client";

import Image from "next/image";
import type { ComponentType } from "react";
import {
  TrendingUp,
  Link2,
  Search,
  Monitor,
  Bot,
  FileText,
  Map,
  Network,
  Gauge,
  Smartphone,
  Wrench,
  ClipboardCheck,
  PenLine,
  Link as LinkIcon,
  Sparkles,
  Compass,
  Layers,
  BarChart3,
  Target,
  FileCheck,
  Globe,
  Cpu,
  Code2,
} from "lucide-react";
import {
  SiGoogletagmanager,
  SiNextdotjs,
  SiVercel,
  SiGooglesheets,
  SiGoogleappsscript,
  SiHtml5,
  SiJavascript,
} from "react-icons/si";

type Item = {
  name: string;
  img?: string; // real logo in /public/favicons
  Icon?: ComponentType<{ className?: string }>; // brand or concept icon
};

const items: Item[] = [
  { name: "Google Analytics 4", img: "/favicons/ga4.svg" },
  { name: "Google Search Console", img: "/favicons/gsc.png" },
  { name: "SEMrush", img: "/favicons/semrush.png" },
  { name: "Ahrefs", img: "/favicons/ahrefs.svg" },
  { name: "Screaming Frog", img: "/favicons/screamingfrog.ico" },
  { name: "Yoast SEO", img: "/favicons/yoast.ico" },
  { name: "Rank Tracker", Icon: TrendingUp },
  { name: "Canonical Tags", Icon: Link2 },
  { name: "Schema Markup", img: "/favicons/schema.png" },
  { name: "Keyword Research", Icon: Search },
  { name: "Ubersuggest", img: "/favicons/ubersuggest.png" },
  { name: "ChatGPT (Atlas)", img: "/favicons/chatgpt.png" },
  { name: "Emergent", img: "/favicons/emergent.png" },
  { name: "Blackbox AI", img: "/favicons/blackbox.ico" },
  { name: "ComputerX", Icon: Monitor },
  { name: "Google Tag Manager", Icon: SiGoogletagmanager },
  { name: "Microsoft Clarity", img: "/favicons/clarity.png" },
  { name: "Google My Business", img: "/favicons/gmb.png" },
  { name: "llms.txt", Icon: Bot },
  { name: "robots.txt", Icon: FileText },
  { name: "sitemap.xml", Icon: Map },
  { name: "Indexification & Crawling", Icon: Network },
  { name: "Google PageSpeed Insights", img: "/favicons/pagespeed.png" },
  { name: "GTmetrix", Icon: Gauge },
  { name: "Bing Webmaster Tools", img: "/favicons/bing.png" },
  { name: "Schema Markup Validator", Icon: FileCheck },
  { name: "Robots.txt Tester", Icon: Wrench },
  { name: "Core Web Vitals", img: "/favicons/cwv.png" },
  { name: "Mobile-First Indexing", Icon: Smartphone },
  { name: "On-Page SEO", Icon: ClipboardCheck },
  { name: "Technical SEO", Icon: Cpu },
  { name: "SEO Auditing", Icon: Compass },
  { name: "Content Optimization", Icon: PenLine },
  { name: "Link Building", Icon: LinkIcon },
  { name: "AEO", Icon: Target },
  { name: "GEO", Icon: Globe },
  { name: "AIO", Icon: Sparkles },
  { name: "SXO", Icon: Layers },
  { name: "Gemini", img: "/favicons/gemini.png" },
  { name: "Claude", img: "/favicons/claude.ico" },
  { name: "Claude Code", img: "/favicons/claude.ico" },
  { name: "Claude Cowork", img: "/favicons/claude.ico" },
  { name: "ElevenLabs", img: "/favicons/elevenlabs.ico" },
  { name: "HyperFrames", img: "/favicons/heygen.ico" },
  { name: "Data Analysis", Icon: BarChart3 },
  { name: "Conversion Optimization", Icon: TrendingUp },
  { name: "Reporting & Dashboards", Icon: BarChart3 },
  { name: "HTML/CSS", Icon: SiHtml5 },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Website Architecture", Icon: Code2 },
  { name: "Google Apps Script", Icon: SiGoogleappsscript },
  { name: "Google Sheets", Icon: SiGooglesheets },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Vercel", Icon: SiVercel },
];

const half = Math.ceil(items.length / 2);
const rows = [items.slice(0, half), items.slice(half)];

function Pill({ item }: { item: Item }) {
  const { name, img, Icon } = item;
  return (
    <div className="shrink-0 flex items-center gap-3 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 hover:border-white/30 transition-colors">
      <span
        className={`w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden ${
          img ? "bg-white p-1" : "bg-white/10"
        }`}
      >
        {img ? (
          <Image
            src={img}
            alt=""
            width={32}
            height={32}
            className="w-full h-full object-contain"
          />
        ) : Icon ? (
          <Icon className="w-4 h-4 text-white" />
        ) : null}
      </span>
      <span className="text-sm md:text-base font-medium whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export default function TechCarousel() {
  return (
    <div className="tech-marquee space-y-4" aria-label="Technologies I work with">
      {rows.map((row, r) => (
        <div key={r} className="tech-marquee-mask overflow-hidden">
          <div
            className={`tech-marquee-track flex gap-4 w-max ${
              r % 2 ? "tech-marquee-reverse" : ""
            }`}
          >
            {[...row, ...row].map((item, i) => (
              <div key={`${item.name}-${i}`} aria-hidden={i >= row.length}>
                <Pill item={item} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
