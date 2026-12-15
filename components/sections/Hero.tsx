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
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-10 items-end">
        <div>
          <p className="label-mono opacity-70">AI-Driven SEO Engineer · AEO, GEO &amp; AIO</p>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] text-balance">
            SEO that gets you <span className="hl">found on Google</span> and <span className="hl">understood by AI.</span>
          </h1>
          <p className="mt-6 flex items-center gap-2 label-mono opacity-80">
            <span aria-hidden className="block w-2 h-2 rounded-full bg-[color:var(--maroon)]" />
            Ahmedabad, India · Working remotely
          </p>
          <p className="mt-6 text-lg leading-relaxed max-w-xl opacity-85">
            I&apos;m Kunalsinh Chavda, an SEO engineer in Ahmedabad. I pair technical SEO and content strategy with{" "}
            <b>AEO, GEO and AIO</b>, so your site ranks on Google and gets cited by ChatGPT, Gemini and Google AI
            Overviews.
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

        <div className="relative flex items-end justify-center lg:justify-end">
          <div
            aria-hidden
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[88%] aspect-square rounded-full"
            style={{
              background:
                "radial-gradient(closest-side, rgba(207,203,191,0.75), rgba(207,203,191,0) 100%)",
            }}
          />
          <Image
            src="/kunal-cutout.webp"
            alt="Kunalsinh Chavda, SEO Engineer"
            width={900}
            height={1108}
            priority
            className="relative w-full max-w-[26rem] lg:max-w-[32rem] h-auto"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, #000 86%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, #000 86%, transparent 100%)",
            }}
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
