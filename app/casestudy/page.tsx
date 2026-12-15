import { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { caseStudies } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: "Case Studies - Kunalsinh Chavda",
  description:
    "SEO and AI-search case studies and scope overviews from NDIS providers, an eCommerce store and other sites: what the data showed, what was done and what is still open.",
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <section className="ed-container pt-12 md:pt-20 pb-6">
        <p className="label-mono opacity-70">Case studies</p>
        <h1 className="mt-4 text-5xl md:text-6xl max-w-3xl text-balance">
          What the data showed, and what I did about it.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-85">
          Client names are kept private. Each case study starts from real Search Console and audit data, lists the work
          and marks what is live on the site and what was handed over as a draft. I do not claim ranking or traffic
          results that have not been measured. Pages marked as an overview describe the scope of work for that kind of
          site, not specific changes or results.
        </p>
      </section>

      <section className="ed-container pb-8">
        <ul className="border-t border-[color:var(--line)]">
          {caseStudies.map((c, i) => (
            <li
              key={c.slug}
              className={i === 0 ? "ed-band rounded-lg my-6 px-5 md:px-8" : "border-b border-[color:var(--line)]"}
            >
              <Link
                href={`/casestudy/${c.slug}`}
                className="grid md:grid-cols-[4rem_1.2fr_1fr_auto] gap-3 md:gap-8 py-7 items-start group"
              >
                <span
                  className={`label-mono pt-2 ${i === 0 ? "opacity-80" : ""}`}
                  style={i === 0 ? undefined : { color: "var(--maroon)" }}
                >
                  {i === 0 ? "Featured" : String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-2xl md:text-3xl group-hover:underline underline-offset-4">{c.title}</h2>
                  <p className="mt-2 text-sm opacity-75 max-w-xl">{c.summary}</p>
                </div>
                <div className="label-mono opacity-70 leading-relaxed">
                  {c.sector}
                  <br />
                  {[c.region, c.period].filter(Boolean).join(" · ")}
                </div>
                <span className="label-mono pt-2" style={i === 0 ? undefined : { color: "var(--maroon)" }}>
                  Read →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Footer />
    </main>
  );
}
