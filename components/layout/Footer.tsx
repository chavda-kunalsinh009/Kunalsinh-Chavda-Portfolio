import Link from "next/link";
import { Linkedin, Mail, Instagram } from "lucide-react";

const quickLinks = [
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Case studies", href: "/casestudy" },
  { name: "Process", href: "/process" },
  { name: "Experience", href: "/experience" },
  { name: "Technology", href: "/technology" },
  { name: "Contact", href: "/contact" },
  { name: "Resume", href: "/Resume.pdf" },
];

const socialLinks = [
  { name: "Email", icon: Mail, href: "mailto:kunalsinhchavda2001@gmail.com" },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/kunalsinh-chavda-3a567b250/",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/chavda_kunalsinh009",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-[color:var(--line)]">
      <div className="ed-container py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif-display text-3xl leading-tight max-w-sm">
            SEO that gets you found on Google and understood by AI.
          </p>
          <p className="mt-4 text-sm opacity-70 max-w-sm">
            SEO Engineer based in Ahmedabad, India, working with teams in Australia, the USA and beyond.
          </p>
          <Link href="/contact" className="ed-btn mt-6">
            Start a conversation
          </Link>
        </div>

        <div>
          <p className="label-mono opacity-60 mb-4">Pages</p>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  target={l.href.endsWith(".pdf") ? "_blank" : undefined}
                  rel={l.href.endsWith(".pdf") ? "noopener noreferrer" : undefined}
                  className="hover:underline underline-offset-4"
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-mono opacity-60 mb-4">Elsewhere</p>
          <ul className="space-y-2 text-sm">
            {socialLinks.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:underline underline-offset-4"
                  >
                    <Icon className="w-4 h-4" /> {s.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="border-t border-[color:var(--line)]">
        <div className="ed-container py-5 flex flex-wrap justify-between gap-2 label-mono opacity-60">
          <span>&copy; {year} Kunalsinh Chavda</span>
          <span>SEO · AEO · GEO</span>
        </div>
      </div>
    </footer>
  );
}
