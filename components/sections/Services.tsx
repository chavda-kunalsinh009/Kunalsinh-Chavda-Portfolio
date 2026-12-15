const services = [
  {
    n: "01",
    title: "Technical & on-page SEO",
    body: "Crawlability, indexing, site speed and Core Web Vitals, plus titles, headings, content and internal links matched to what people actually search for.",
  },
  {
    n: "02",
    title: "AI search: AEO, GEO & AIO",
    body: "Clear direct answers, FAQ blocks and strong E-E-A-T signals, so ChatGPT, Gemini, Perplexity and Google AI Overviews can understand and cite your brand.",
  },
  {
    n: "03",
    title: "Content, entity & schema",
    body: "Keyword research, topic clusters and briefs, with JSON-LD structured data and consistent brand signals so search engines know exactly who you are.",
  },
  {
    n: "04",
    title: "Links & AI-driven workflows",
    body: "White-hat outreach, citations and mentions, and Claude-based workflows that speed up audits, SERP analysis and reporting.",
  },
];

export default function Services() {
  return (
    <section id="services" className="ed-container py-16 md:py-24">
      <div className="grid md:grid-cols-[1fr_2fr] gap-8 md:gap-14">
        <div>
          <p className="label-mono opacity-70">What I do</p>
          <h2 className="mt-3 text-4xl md:text-5xl">What I work on, from crawl to citation.</h2>
        </div>
        <ul className="divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]">
          {services.map((s) => (
            <li key={s.n} className="py-6 grid grid-cols-[3rem_1fr] gap-4">
              <span className="label-mono pt-2" style={{ color: "var(--maroon)" }}>{s.n}</span>
              <div>
                <h3 className="text-2xl md:text-3xl">{s.title}</h3>
                <p className="mt-2 opacity-80 leading-relaxed max-w-2xl">{s.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
