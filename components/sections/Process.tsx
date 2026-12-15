import Link from "next/link";

export const processSteps = [
  {
    n: "01",
    title: "Audit with real data",
    body: "I start in Google Search Console, GA4, Semrush, Ahrefs and Screaming Frog to find what is actually holding the site back, instead of working from a template.",
  },
  {
    n: "02",
    title: "Fix in order of impact",
    body: "Crawlability and speed first, then structured data, then intent-matched content and trusted links. The biggest blockers get fixed before the nice-to-haves.",
  },
  {
    n: "03",
    title: "Write for people and for AI",
    body: "Pages get a clear answer up front, sensible headings and proof of experience, so they work for readers and are easy for AI answers to quote.",
  },
  {
    n: "04",
    title: "Measure and report",
    body: "Find the cause, test a fix, measure the result. You get plain-language reports built from your own Search Console and analytics numbers.",
  },
];

export default function Process({ compact = true }: { compact?: boolean }) {
  return (
    <section id="process" className="ed-container py-16 md:py-24">
      <p className="label-mono opacity-70">How I work</p>
      <h2 className="mt-3 text-4xl md:text-5xl max-w-2xl">A simple loop: find the cause, fix it, measure it.</h2>
      <ol className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 border-t border-[color:var(--line)]">
        {processSteps.map((s) => (
          <li
            key={s.n}
            className="py-6 md:px-6 lg:first:pl-0 lg:last:pr-0 md:border-r border-[color:var(--line)] last:border-r-0 border-b md:border-b-0"
          >
            <span className="label-mono opacity-60">{s.n}</span>
            <h3 className="mt-2 text-2xl">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed opacity-80">{s.body}</p>
          </li>
        ))}
      </ol>
      {compact && (
        <Link href="/process" className="inline-block mt-8 label-mono underline underline-offset-4">
          More about my process →
        </Link>
      )}
    </section>
  );
}
