import { EMAIL, whatsappLink } from "@/lib/contact";

const message =
  "Hi Kunalsinh, I found your portfolio and I'd like a short plan for my website. Can we talk?";

export default function CtaBand() {
  return (
    <section className="ed-band" aria-labelledby="cta-band-title">
      <div className="ed-container py-14 md:py-20 grid md:grid-cols-[1.5fr_1fr] gap-8 items-center">
        <div>
          <p className="label-mono opacity-75">Ready when you are</p>
          <h2 id="cta-band-title" className="mt-3 text-4xl md:text-5xl max-w-2xl">
            Send me your website. I&apos;ll reply with a short plan.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed opacity-90">
            Tell me what you sell and what you want the site to achieve. You get a clear first-step plan, not a sales
            pitch.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="ed-btn-light">
            Message on WhatsApp
          </a>
          <a href={`mailto:${EMAIL}`} className="ed-btn-outline-light">
            Send an email
          </a>
        </div>
      </div>
    </section>
  );
}
