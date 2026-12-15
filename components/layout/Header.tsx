"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Case studies", href: "/casestudy" },
  { name: "Process", href: "/process" },
  { name: "Experience", href: "/experience" },
  { name: "Technology", href: "/technology" },
  { name: "Certificates", href: "/certifications" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[#f4f0e8]/95 backdrop-blur-sm border-b border-[color:var(--line)]">
      <div className="ed-container flex items-center justify-between h-16">
        <Link
          href="/"
          className="font-serif-display text-xl tracking-tight text-[color:var(--ink)]"
          onClick={() => {
            setOpen(false);
            if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Kunalsinh Chavda
        </Link>

        <nav aria-label="Primary" className="hidden xl:flex items-center gap-6">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`label-mono transition-colors ${
                  active ? "text-[color:var(--maroon)]" : "text-[color:var(--ink)] hover:text-[color:var(--maroon)]"
                }`}
                style={active ? { color: "var(--maroon)" } : undefined}
              >
                {item.name}
              </Link>
            );
          })}
          <Link href="/contact" className="ed-btn !py-2 !px-4 !text-xs">
            Hire me
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="xl:hidden label-mono border border-[color:var(--line)] rounded px-3 py-1.5"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="xl:hidden border-t border-[color:var(--line)] bg-[#f4f0e8]">
          <div className="ed-container py-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 border-b border-[color:var(--line)] last:border-b-0 font-serif-display text-2xl"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
