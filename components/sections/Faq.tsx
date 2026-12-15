export const faqs = [
  {
    q: "What does an SEO engineer do?",
    a: "I work on the technical health of a website (crawling, indexing, speed, structured data), the content on it, and the signals that tell Google and AI assistants who you are. The goal is more qualified organic visits, not just more rankings.",
  },
  {
    q: "What are AEO, GEO and AIO?",
    a: "AEO (Answer Engine Optimization) structures content so it wins featured snippets and voice answers. GEO (Generative Engine Optimization) makes a brand easy for tools like ChatGPT, Gemini and Perplexity to understand and cite. AIO focuses on earning a place in Google AI Overviews.",
  },
  {
    q: "Can you guarantee rankings or AI citations?",
    a: "No, and be careful with anyone who does. Search engines and AI tools change constantly. I can show you what is holding your site back, fix it in order of impact, and report honestly on what moves.",
  },
  {
    q: "Which industries have you worked in?",
    a: "Clients in Australia and the USA across NDIS and disability services, managed IT and cybersecurity, B2B lead generation, online pharmacy eCommerce, architectural hardware and skincare eCommerce.",
  },
  {
    q: "How do we start working together?",
    a: "Message me on WhatsApp or email with your website, what you sell and your goals. I will reply with a short plan for what to look at first.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="ed-container py-16 md:py-24">
      <div className="grid md:grid-cols-[1fr_2fr] gap-8 md:gap-14">
        <div>
          <p className="label-mono opacity-70">FAQ</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Common questions.</h2>
        </div>
        <div className="border-t border-[color:var(--line)]">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-[color:var(--line)] py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif-display text-xl md:text-2xl">
                {f.q}
                <span aria-hidden className="label-mono text-lg group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 leading-relaxed opacity-80 max-w-2xl">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
