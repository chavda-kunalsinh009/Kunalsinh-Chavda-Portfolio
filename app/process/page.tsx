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
        <div className="max-w-2xl space-y-6 leading-relaxed opacity-85">
          {processSteps.map((s) => (
            <div key={s.n}>
              <h3 className="text-2xl">
                {s.n}. {s.title}
              </h3>
              <p className="mt-1">{s.body}</p>
            </div>
          ))}
          <p>
            Every recommendation is a draft for you to review, and every strategy is white-hat. I do not promise
            rankings; I show what changed and why.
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
