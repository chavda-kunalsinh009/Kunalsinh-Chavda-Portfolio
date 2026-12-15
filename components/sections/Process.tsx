import Link from "next/link";

export const processSteps = [
  {
    n: "01",
    title: "Audit with real data",
    body: "Before I change anything, I find out what is actually holding the site back. I work from your Search Console, GA4 and crawl data, not from a template or a checklist.",
    what: [
      "Crawl the site with Screaming Frog and compare it with what Google has indexed",
      "Read Search Console to see which searches already earn impressions but few clicks",
      "Check titles, headings, schema, speed and mobile on the pages that matter most",
      "Review the results that outrank you to see what they do better",
    ],
    you: "A plain-language audit that ranks every issue by impact and effort, so you can see what matters first.",
  },
  {
    n: "02",
    title: "Fix in order of impact",
    body: "The biggest blockers go first. Crawling, indexing and speed come before polish, because a great page that Google cannot reach never gets a chance to rank.",
    what: [
      "Remove crawl and indexing blockers, broken links and duplicate pages",
      "Improve speed and Core Web Vitals on the templates that carry the most traffic",
      "Add and validate structured data (JSON-LD) so search engines and AI know who you are",
      "Rewrite titles and meta descriptions around what people actually search for",
    ],
    you: "A prioritised fix list with the exact change for each page, ready for your developer or your CMS.",
  },
  {
    n: "03",
    title: "Write for people and for AI",
    body: "Each page opens with a clear answer, then backs it up. That is what a reader wants, and it is also what an AI assistant needs in order to quote you accurately.",
    what: [
      "Choose topics from real search demand and intent, not guesswork",
      "Draft content with a direct answer first, clear headings and FAQ blocks",
      "Add proof of experience and cite official sources for every factual claim",
      "Link related pages together so the site reads as one connected body of work",
    ],
    you: "Content briefs and drafts for you to review. Nothing goes live without your approval.",
  },
  {
    n: "04",
    title: "Measure and report",
    body: "Every change is tracked against your own numbers. You see what moved, what did not, and what I would do next.",
    what: [
      "Track impressions, clicks, average position and conversions in Search Console and GA4",
      "Check how your brand shows up in AI answers to the questions your customers ask",
      "Compare each change with the period before it",
      "Flag what worked, what did not and what to try next",
    ],
    you: "A plain-language report built from your own data, ending with clear next steps.",
  },
];

export default function Process({ compact = true }: { compact?: boolean }) {
  return (
    <section id="process" className="ed-container py-16 md:py-24">
      <p className="label-mono opacity-70">How I work</p>
      <h2 className="mt-3 text-4xl md:text-5xl max-w-2xl">A simple loop: find the cause, fix it, measure it.</h2>
      {!compact && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed opacity-85">
          Four steps, in this order, on every project. You always know what I am looking at, why it matters and what
          changes next.
        </p>
      )}
      <ol className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 border-t border-[color:var(--line)]">
        {processSteps.map((s) => (
          <li
            key={s.n}
            className="py-6 md:px-6 lg:first:pl-0 lg:last:pr-0 md:border-r border-[color:var(--line)] last:border-r-0 border-b md:border-b-0"
          >
            <span className="label-mono" style={{ color: "var(--maroon)" }}>{s.n}</span>
            <h3 className="mt-2 text-2xl">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed opacity-80">{s.body}</p>
          </li>
        ))}
      </ol>
      {compact && (
        <Link href="/process" className="inline-block mt-8 label-mono underline underline-offset-4">
          See each step in detail →
        </Link>
      )}
    </section>
  );
}
