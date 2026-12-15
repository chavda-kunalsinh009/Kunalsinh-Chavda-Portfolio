"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/contact";

const questions = [
  "Do your key pages open with a direct answer in one or two sentences?",
  "Do you have FAQ sections that answer real questions your customers ask?",
  "Is structured data (schema) added and validated on your important pages?",
  "Are your business name, services and details described the same way across your site and online profiles?",
  "Can search engines crawl and index your important pages, with no accidental blocks?",
  "Do your pages cite official or trusted sources for factual claims?",
  "Do you check how your brand appears in ChatGPT, Gemini or Google AI Overviews?",
];

function verdict(score: number) {
  if (score <= 2) {
    return "Plenty of room to improve. A short audit would show you where to start.";
  }
  if (score <= 5) {
    return "A solid base with some gaps. A few targeted fixes can make your pages easier to understand and quote.";
  }
  return "You have most of the basics in place. It is worth checking the details, such as how each page is structured.";
}

export default function AiReadiness() {
  const [checked, setChecked] = useState<boolean[]>(() => questions.map(() => false));
  const score = checked.filter(Boolean).length;

  const toggle = (i: number) =>
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  const message = `Hi Kunalsinh, I ticked ${score} of ${questions.length} on the AI-readiness checklist on your site. Can we talk?`;

  return (
    <section id="ai-check" className="ed-container py-16 md:py-24">
      <div className="grid md:grid-cols-[1fr_1.6fr] gap-8 md:gap-14">
        <div>
          <p className="label-mono opacity-70">Quick self-check</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Is your site ready for AI answers?</h2>
          <p className="mt-4 leading-relaxed opacity-85 max-w-sm">
            Tick what is already true for your website. It takes a minute and shows where AI assistants may struggle to
            understand or quote you.
          </p>
          <p className="mt-3 text-sm opacity-65 max-w-sm">
            A simple self-check, not an audit. It does not predict rankings or citations.
          </p>
        </div>

        <div>
          <div className="border-t border-[color:var(--line)]">
            {questions.map((q, i) => (
              <label key={q} className="check-row">
                <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} />
                <span className="leading-relaxed">{q}</span>
              </label>
            ))}
          </div>

          <div
            className={`mt-6 p-5 md:p-6 rounded-lg border transition-colors ${
              score > 0 ? "ed-band border-transparent" : "border-[color:var(--line)] bg-[color:var(--paper)]"
            }`}
            aria-live="polite"
          >
            <p className="label-mono opacity-70">Your result</p>
            <p className="mt-2 font-serif-display text-4xl md:text-5xl">
              {score} <span className="text-2xl opacity-60">of {questions.length}</span>
            </p>
            <p className="mt-3 leading-relaxed opacity-85">{verdict(score)}</p>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${score > 0 ? "ed-btn-light" : "ed-btn"} mt-5`}
            >
              Talk through your result
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
