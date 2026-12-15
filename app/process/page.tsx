import { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Process, { processSteps } from "@/components/sections/Process";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Process - Kunalsinh Chavda",
  description:
    "How Kunalsinh Chavda runs an SEO project: audit with real data, fix in order of impact, write for people and AI, then measure and report.",
};

export default function ProcessPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Process compact={false} />

      <section className="ed-container pb-8">
        <p className="label-mono opacity-70">Step by step</p>
        <h2 className="mt-3 text-3xl md:text-4xl max-w-2xl">What happens in each step, and what you get.</h2>
        <div className="mt-8 border-t border-[color:var(--line)]">
          {processSteps.map((s) => (
            <article
              key={s.n}
              className="grid md:grid-cols-[4rem_1fr] gap-4 md:gap-8 py-10 border-b border-[color:var(--line)]"
            >
              <span className="label-mono pt-2" style={{ color: "var(--maroon)" }}>{s.n}</span>
              <div>
                <h3 className="text-3xl md:text-4xl">{s.title}</h3>
                <p className="mt-3 text-lg leading-relaxed opacity-85 max-w-2xl">{s.body}</p>
                <div className="mt-6 grid md:grid-cols-[1.4fr_1fr] gap-8">
                  <div>
                    <p className="label-mono opacity-70">What I do</p>
                    <ul className="mt-3 space-y-2.5 leading-relaxed">
                      {s.what.map((w) => (
                        <li key={w} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-2.5 w-1.5 h-1.5 shrink-0 rounded-full bg-[color:var(--maroon)]"
                          />
                          <span className="opacity-85">{w}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:border-l md:pl-8 border-[color:var(--line)]">
                    <p className="label-mono opacity-70">What you get</p>
                    <p className="mt-3 leading-relaxed">{s.you}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-4xl">How I keep it honest.</h2>
          <ul className="space-y-3 leading-relaxed opacity-85">
            <li>Every recommendation is a draft for you to review before it goes anywhere near your live site.</li>
            <li>Every strategy is white-hat. No paid links, no shortcuts that put your site at risk.</li>
            <li>
              I do not promise rankings, traffic or AI citations. Search engines and AI tools change constantly. I show
              you what changed and why.
            </li>
          </ul>
          <p className="text-lg leading-relaxed">
            To start, send me your website and what you want it to achieve. I will reply with a short plan for what to
            look at first.
          </p>
          <Link href="/contact" className="ed-btn">
            Talk about your site
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
