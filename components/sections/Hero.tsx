import Link from "next/link";
import Image from "next/image";

const stats = [
  { n: "30+", l: "Websites optimized" },
  { n: "28+", l: "Clients served" },
  { n: "2.6", l: "Years of experience" },
];

export default function Hero() {
  return (
    <section id="home" className="ed-container pt-10 md:pt-16 pb-6">
      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-14 items-end">
        <div>
          <p className="label-mono opacity-70">SEO engineer &amp; AI search specialist</p>
          <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] text-balance">
            Search that people find. Answers that AI cites.
          </h1>
          <p className="mt-6 flex items-center gap-2 label-mono opacity-80">
            <span aria-hidden className="block w-2 h-2 rounded-full bg-[color:var(--maroon)]" />
            Ahmedabad, India · Working remotely
          </p>
          <p className="mt-6 text-lg leading-relaxed max-w-xl opacity-85">
            I&apos;m Kunalsinh Chavda, an SEO engineer with 2.6 years of experience. I combine technical SEO and
            content strategy with <b>AEO, GEO and AIO</b>, so your site ranks on Google and gets quoted in ChatGPT,
            Gemini and Google AI Overviews.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="ed-btn">
              View my work
            </Link>
            <Link href="/process" className="ed-btn ed-btn-ghost">
              My process
            </Link>
            <Link href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="ed-btn ed-btn-ghost">
              Resume
            </Link>
          </div>
        </div>

        <div className="relative rounded-lg overflow-hidden bg-[#1f2a2e] min-h-[22rem] flex items-end justify-center">
          <div
            aria-hidden
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(rgba(244,240,232,0.55) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />
          <Image
            src="/kunal-cutout.webp"
            alt="Kunalsinh Chavda, SEO Engineer"
            width={900}
            height={1108}
            priority
            className="relative w-full max-w-[22rem] h-auto"
          />
        </div>
      </div>

      <dl className="mt-12 grid grid-cols-3 border-t border-[color:var(--line)]">
        {stats.map((s) => (
          <div key={s.l} className="py-6 pr-4 border-r border-[color:var(--line)] last:border-r-0 pl-4 first:pl-0">
            <dt className="order-2 label-mono opacity-65 mt-1">{s.l}</dt>
            <dd className="font-serif-display text-4xl md:text-5xl">{s.n}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
