import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: `${c.title} - Case Study | Kunalsinh Chavda`,
    description: c.summary,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const idx = caseStudies.findIndex((x) => x.slug === slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <main className="min-h-screen">
      <Header />
      <article className="ed-container pt-10 md:pt-16">
        <Link href="/casestudy" className="label-mono underline underline-offset-4 opacity-80">
          ← All case studies
        </Link>
        <p className="mt-8 label-mono opacity-70">
          {[c.sector, c.region, c.period].filter(Boolean).join(" · ")}
        </p>
        <h1 className="mt-4 text-4xl md:text-6xl max-w-4xl text-balance">{c.title}</h1>
        <p className="mt-6 text-lg md:text-xl leading-relaxed max-w-3xl opacity-85">{c.summary}</p>


        <section className="mt-14 grid md:grid-cols-[1fr_2fr] gap-6 md:gap-14">
          <h2 className="text-3xl md:text-4xl">{c.overview ? "What this kind of site needs" : "The problem"}</h2>
          <p className="text-lg leading-relaxed opacity-85 max-w-2xl">{c.problem}</p>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl md:text-4xl">{c.overview ? "Scope of work" : "What I did"}</h2>
          {c.overview ? (
            <p className="mt-3 text-sm opacity-70 max-w-2xl">
              The type of work I do for this kind of site. It is not a list of specific changes made for one client.
            </p>
          ) : (
          <p className="mt-3 text-sm opacity-70 flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="block w-2.5 h-2.5 rounded-full" style={{ background: "var(--maroon)" }} />
              Live and checked on the site
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden
                className="block w-2.5 h-2.5 rounded-full border"
                style={{ borderColor: "var(--ink)" }}
              />
              Delivered as a draft for review
            </span>
          </p>
          )}
          <div className="mt-8 grid gap-10">
            {c.groups.map((g) => (
              <div key={g.title} className="grid md:grid-cols-[1fr_2fr] gap-4 md:gap-14 border-t border-[color:var(--line)] pt-6">
                <h3 className="text-2xl">{g.title}</h3>
                <ul className="space-y-3 max-w-2xl">
                  {g.items.map((it) => (
                    <li key={it.text} className="flex gap-3 leading-relaxed">
                      <span
                        aria-hidden
                        className={c.overview ? "mt-2.5 block shrink-0 w-1.5 h-1.5 rounded-full" : "mt-2 block shrink-0 w-2.5 h-2.5 rounded-full border"}
                        style={
                          c.overview
                            ? { background: "var(--maroon)" }
                            : it.status === "live"
                            ? { background: "var(--maroon)", borderColor: "var(--maroon)" }
                            : { borderColor: "var(--ink)" }
                        }
                      />
                      <span className="opacity-90">{it.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-[color:var(--line)] pt-8 grid md:grid-cols-[1fr_2fr] gap-6 md:gap-14">
          <h2 className="text-3xl md:text-4xl">{c.overview ? "Details" : "Results so far"}</h2>
          <p className="text-lg leading-relaxed opacity-85 max-w-2xl">{c.honestNote}</p>
        </section>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--line)] pt-8">
          <Link href="/contact" className="ed-btn">
            Talk about your site
          </Link>
          <Link href={`/casestudy/${next.slug}`} className="label-mono underline underline-offset-4">
            Next: {next.title} →
          </Link>
        </div>
      </article>
      <Footer />
    </main>
  );
}
